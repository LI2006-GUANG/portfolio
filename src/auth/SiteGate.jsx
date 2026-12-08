import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';

const AUTH_KEY = 'cy-site-auth-v1';
const AUTH_SALT = 'cy-site-gate';
const SiteAuthContext = createContext(null);

/** 优先使用 config.json 的 site.password，没有配置时回退到 Vite 环境变量。 */
export function resolveSitePassword(config) {
  const configured = typeof config?.site?.password === 'string' ? config.site.password.trim() : '';
  if (configured) return configured;
  return typeof import.meta.env.VITE_SITE_PASSWORD === 'string'
    ? import.meta.env.VITE_SITE_PASSWORD.trim()
    : '';
}

/** Web Crypto 不可用时使用 FNV-1a；只用于同浏览器登录状态比较，不作为安全哈希。 */
function fallbackHash(value) {
  let hash = 2166136261;
  const input = `${AUTH_SALT}:${value}`;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a-${(hash >>> 0).toString(16)}`;
}

async function hashPassword(value) {
  if (globalThis.crypto?.subtle && globalThis.TextEncoder) {
    const data = new TextEncoder().encode(`${AUTH_SALT}:${value}`);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  return fallbackHash(value);
}

function readToken() {
  try {
    return window.localStorage.getItem(AUTH_KEY);
  } catch {
    return null;
  }
}

function writeToken(value) {
  try {
    window.localStorage.setItem(AUTH_KEY, value);
  } catch {
    /* 隐私模式下可能不可写，登录状态只在当前页面有效 */
  }
}

function clearToken() {
  try {
    window.localStorage.removeItem(AUTH_KEY);
  } catch {
    /* ignore */
  }
}

function GateFrame({ children }) {
  return (
    <section className="site-gate" aria-label="站点访问验证">
      <div className="site-gate__glow site-gate__glow--a" aria-hidden="true" />
      <div className="site-gate__glow site-gate__glow--b" aria-hidden="true" />
      <div className="site-gate__grid" aria-hidden="true" />
      <div className="site-gate__card">
        <span className="site-gate__mark" aria-hidden="true">
          <i />
          <i />
        </span>
        <p className="site-gate__eyebrow">PRIVATE PORTFOLIO · ACCESS</p>
        <h1 className="site-gate__title">进入作品集</h1>
        <p className="site-gate__desc">这是一个需要访问密码的私人作品集。</p>
        {children}
      </div>
    </section>
  );
}

export function SiteGate({ children }) {
  const { config, loaded } = useConfig();
  const password = useMemo(() => resolveSitePassword(config), [config]);
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    let alive = true;
    if (!loaded) {
      setStatus('checking');
      return () => {
        alive = false;
      };
    }
    if (!password) {
      setStatus('unset');
      setError('');
      return () => {
        alive = false;
      };
    }

    setStatus('checking');
    (async () => {
      const expected = await hashPassword(password);
      if (!alive) return;
      if (readToken() === expected) {
        setStatus('unlocked');
        setError('');
      } else {
        clearToken();
        setStatus('locked');
        setError('');
      }
    })();

    return () => {
      alive = false;
    };
  }, [loaded, password]);

  useEffect(() => {
    if (status === 'locked') window.setTimeout(() => inputRef.current?.focus(), 60);
  }, [status]);

  const unlock = useCallback(async (value) => {
    if (value !== password) {
      setError('密码错误，请重新输入。');
      inputRef.current?.select();
      return;
    }
    const token = await hashPassword(password);
    writeToken(token);
    setStatus('unlocked');
    setError('');
  }, [password]);

  const logout = useCallback(() => {
    clearToken();
    setStatus('locked');
    setError('');
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    await unlock(inputRef.current?.value ?? '');
    setBusy(false);
  };

  if (!loaded || status === 'checking') {
    return (
      <GateFrame>
        <div className="site-gate__loading" role="status">
          <span />
          正在读取访问配置…
        </div>
      </GateFrame>
    );
  }

  if (status === 'unset') {
    return (
      <GateFrame>
        <p className="site-gate__error" role="alert">
          站点密码尚未配置，暂时无法进入。
        </p>
        <p className="site-gate__hint">
          请在 <code>public/config.json</code> 的 <code>site.password</code>，或 Vercel 环境变量
          <code>VITE_SITE_PASSWORD</code> 中设置密码。
        </p>
      </GateFrame>
    );
  }

  if (status === 'locked') {
    return (
      <GateFrame>
        <form className="site-gate__form" onSubmit={handleSubmit}>
          <label className="site-gate__field" htmlFor="site-password">
            <span className="site-gate__label">访问密码</span>
            <input
              ref={inputRef}
              id="site-password"
              className="site-gate__input"
              type="password"
              autoComplete="current-password"
              autoFocus
              spellCheck="false"
              onChange={() => {
                if (error) setError('');
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'site-password-error' : undefined}
              disabled={busy}
            />
          </label>
          {error ? (
            <p className="site-gate__error" id="site-password-error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="site-gate__submit" disabled={busy}>
            {busy ? '验证中…' : '进入作品集'}
          </button>
        </form>
        <p className="site-gate__hint">密码仅用于前端访问校验，不会发送到服务器。</p>
      </GateFrame>
    );
  }

  return (
    <SiteAuthContext.Provider value={{ logout }}>
      {children}
    </SiteAuthContext.Provider>
  );
}

export function useSiteAuth() {
  return useContext(SiteAuthContext) ?? { logout: () => {} };
}
