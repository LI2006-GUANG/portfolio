import { useEffect, useRef, useState } from 'react';
import { PREVIEW_STORAGE_KEY, useConfig } from '../config/ConfigContext.jsx';
import { useSiteAuth } from '../auth/SiteGate.jsx';
import { cloneConfig, defaultConfig, mergeConfig } from '../config/defaultConfig.js';
import { setAtPath } from './path.js';
import ConfigForm from './ConfigForm.jsx';
import AdminPreview from './AdminPreview.jsx';
import JsonEditor from './JsonEditor.jsx';
import '../styles/admin.css';

const DRAFT_KEY = 'cy-admin-draft';

const FORM_TABS = [
  { id: 'admin-basic', label: '基本信息' },
  { id: 'admin-password', label: '密码设置' },
  { id: 'admin-nav', label: '导航与按钮' },
  { id: 'admin-sections', label: '板块文案' },
  { id: 'admin-stats', label: '首页数据' },
  { id: 'admin-categories', label: '作品分类' },
  { id: 'admin-contact', label: '联系方式' },
];

export default function AdminPage() {
  const { config, loaded, source } = useConfig();
  const { logout } = useSiteAuth();
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState('form');
  const [activeGroup, setActiveGroup] = useState('admin-basic');
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(null);
  const initialRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (loaded && config && !initialRef.current) {
      let next = cloneConfig(config);
      let restored = false;
      try {
        const saved = window.localStorage.getItem(DRAFT_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            next = mergeConfig(defaultConfig, parsed);
            restored = true;
          }
        }
      } catch {
        /* ignore broken local draft */
      }
      initialRef.current = cloneConfig(config);
      setDraft(next);
      setJsonText(JSON.stringify(next, null, 2));
      if (restored) {
        setStatus({ type: 'ok', text: '已恢复上次未导出的本地草稿；导出并替换 config.json 后才会全站生效。' });
      }
    }
  }, [loaded, config]);

  useEffect(() => {
    document.title = '配置后台 · 深空影像';
    let meta = document.querySelector('meta[name="robots"]');
    const previous = meta?.getAttribute('content');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'noindex,nofollow');
    return () => {
      if (previous == null) meta.remove();
      else meta.setAttribute('content', previous);
    };
  }, []);

  if (!loaded || !draft) return <AdminLoading />;

  const dirty = JSON.stringify(draft) !== JSON.stringify(initialRef.current);

  const persistDraft = (next) => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
  };

  const update = (path, value) => {
    setDraft((previous) => {
      const next = setAtPath(previous, path, value);
      persistDraft(next);
      return next;
    });
    setStatus(null);
  };

  const exportConfig = async () => {
    const content = `${JSON.stringify(draft, null, 2)}\n`;

    // Edge / Chrome：直接弹出「另存为」，可直接覆盖 public/config.json，
    // 避免浏览器把下载文件放到临时 GUID 路径。
    if (typeof window.showSaveFilePicker === 'function') {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: 'config.json',
          types: [{ description: 'JSON 配置文件', accept: { 'application/json': ['.json'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();
        setStatus({
          type: 'ok',
          text: '已保存 config.json。若保存到 public/config.json，刷新页面即可全站生效。',
        });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
        // 浏览器不支持或写入失败时回退到普通下载
      }
    }

    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'config.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    setStatus({
      type: 'ok',
      text: '已导出 config.json（见浏览器下载目录）。替换 public/config.json 后刷新页面即可全站生效。',
    });
  };

  const importConfig = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('配置文件必须是 JSON 对象');
      }
      const merged = mergeConfig(defaultConfig, parsed);
      setDraft(merged);
      persistDraft(merged);
      setJsonText(JSON.stringify(merged, null, 2));
      setStatus({ type: 'ok', text: `已加载 ${file.name}，可在右侧预览后导出替换。` });
    } catch (error) {
      setStatus({ type: 'error', text: `导入失败：${error.message}` });
    } finally {
      event.target.value = '';
    }
  };

  const resetConfig = () => {
    if (!window.confirm('恢复内置默认配置？当前未导出的修改会丢失。')) return;
    const next = cloneConfig(defaultConfig);
    setDraft(next);
    persistDraft(next);
    setJsonText(JSON.stringify(next, null, 2));
    setStatus({ type: 'ok', text: '已恢复内置默认配置。' });
  };

  const clearDraft = () => {
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    const next = cloneConfig(config);
    setDraft(next);
    setJsonText(JSON.stringify(next, null, 2));
    setStatus({ type: 'ok', text: '已清除本地草稿，恢复为 config.json 当前内容。' });
  };

  const previewSite = () => {
    try {
      window.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(draft));
      window.open(`${import.meta.env.BASE_URL}?preview=1`, '_blank', 'noopener');
      setStatus({ type: 'ok', text: '已在新标签打开草稿预览，配置文件本身未被修改。' });
    } catch {
      setStatus({ type: 'error', text: '浏览器阻止了预览窗口，请允许弹窗后重试。' });
    }
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setStatus({ type: 'ok', text: '完整 JSON 已复制到剪贴板。' });
    } catch {
      setStatus({ type: 'error', text: '复制失败，请检查浏览器剪贴板权限。' });
    }
  };

  const switchTab = (next) => {
    if (next === 'json') setJsonText(JSON.stringify(draft, null, 2));
    setTab(next);
  };

  const applyJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('JSON 顶层必须是对象');
      }
      const merged = mergeConfig(defaultConfig, parsed);
      setDraft(merged);
      persistDraft(merged);
      setStatus({ type: 'ok', text: 'JSON 已应用到当前草稿。' });
    } catch (error) {
      setStatus({ type: 'error', text: `JSON 解析失败：${error.message}` });
    }
  };

  const scrollToGroup = (id) => {
    switchTab('form');
    setActiveGroup(id);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 20);
  };

  return (
    <div className="admin">
      <div className="site-backdrop" aria-hidden="true">
        <span className="site-backdrop__glow site-backdrop__glow--a" />
        <span className="site-backdrop__glow site-backdrop__glow--b" />
        <span className="site-backdrop__grid" />
        <span className="site-backdrop__grain" />
      </div>

      <header className="admin__top">
        <div className="admin__top-inner">
          <a className="admin__back" href={import.meta.env.BASE_URL}>← 返回前台</a>
          <div className="admin__title">
            <span>CONFIG STUDIO</span>
            <strong>站点配置后台</strong>
          </div>
          <div className="admin__actions">
            <button type="button" className="admin-btn admin-btn--ghost" onClick={previewSite}>
              预览前台
            </button>
            <button type="button" className="admin-btn admin-btn--ghost" onClick={() => fileRef.current?.click()}>
              导入配置
            </button>
            <button type="button" className="admin-btn admin-btn--primary" onClick={exportConfig}>
              导出 config.json
            </button>
            <button type="button" className="admin-btn admin-btn--ghost" onClick={logout}>
              退出登录
            </button>
          </div>
        </div>

        <div className="admin__statusbar">
          <span className={`admin__source admin__source--${source}`}>
            {source === 'file'
              ? '已读取 public/config.json'
              : source === 'preview'
                ? '草稿预览模式'
                : '使用内置默认配置'}
          </span>
          <span className={`admin__dirty ${dirty ? 'is-dirty' : ''}`}>
            {dirty ? '有未导出的修改' : '与当前配置一致'}
          </span>
          <span className="admin__status-text">
            编辑会自动暂存到本机；导出并替换 <code>public/config.json</code> 后才全站生效。
          </span>
        </div>
      </header>

      <main className="admin__body">
        <nav className="admin__tabs" aria-label="配置分组">
          {FORM_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === 'form' && activeGroup === item.id ? 'is-active' : ''}
              onClick={() => scrollToGroup(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className={tab === 'json' ? 'is-active' : ''} onClick={() => switchTab('json')}>
            高级 JSON
          </button>
        </nav>

        {status ? (
          <p className={`admin-alert admin-alert--${status.type}`} role="status">
            {status.text}
          </p>
        ) : null}

        <div className="admin__grid">
          <div className="admin__formcol">
            {tab === 'form' ? (
              <>
                <ConfigForm draft={draft} onChange={update} />
                <div className="admin__form-actions">
                  <button type="button" className="admin-btn admin-btn--ghost" onClick={clearDraft}>
                    清除本地草稿
                  </button>
                  <button type="button" className="admin-btn admin-btn--ghost" onClick={resetConfig}>
                    恢复默认配置
                  </button>
                  <button type="button" className="admin-btn admin-btn--ghost" onClick={copyJson}>
                    复制 JSON
                  </button>
                  <button type="button" className="admin-btn admin-btn--primary" onClick={exportConfig}>
                    导出 config.json
                  </button>
                </div>
              </>
            ) : (
              <JsonEditor
                jsonText={jsonText}
                onChange={setJsonText}
                onApply={applyJson}
                onCopy={copyJson}
                onExport={exportConfig}
              />
            )}
          </div>

          <AdminPreview draft={draft} />
        </div>
      </main>

      <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importConfig} />
    </div>
  );
}

function AdminLoading() {
  return (
    <div className="admin admin--loading">
      <div className="admin-loading">
        <span className="admin-loading__dot" />
        <p>正在读取配置…</p>
      </div>
    </div>
  );
}
