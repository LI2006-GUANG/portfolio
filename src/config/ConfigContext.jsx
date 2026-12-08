import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import defaultConfig, { mergeConfig } from './defaultConfig.js';

const ConfigContext = createContext(null);

export const PREVIEW_STORAGE_KEY = 'cy-config-preview';

/** 将 {name} / {latinName} / {year} 等占位符替换为当前配置值 */
export function interpolate(template, config) {
  if (typeof template !== 'string') return '';
  const values = {
    year: String(new Date().getFullYear()),
    name: config.site?.name ?? '',
    latinName: config.site?.latinName ?? '',
    role: config.site?.role ?? '',
    location: config.site?.location ?? '',
    email: config.site?.email ?? '',
  };
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
}

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(defaultConfig);
  const [loaded, setLoaded] = useState(false);
  const [source, setSource] = useState('default');

  useEffect(() => {
    let alive = true;
    const params = new URLSearchParams(window.location.search);
    const isPreview = params.get('preview') === '1';

    // 配置后台的「预览前台」：有本地草稿时优先使用草稿；
    // 没有草稿或草稿损坏时继续读取 config.json，而不是显示内置默认内容。
    if (isPreview) {
      let usedDraft = false;
      try {
        const raw = window.localStorage.getItem(PREVIEW_STORAGE_KEY);
        if (raw) {
          setConfig(mergeConfig(defaultConfig, JSON.parse(raw)));
          setSource('preview');
          usedDraft = true;
        }
      } catch {
        usedDraft = false;
      }
      if (usedDraft) {
        setLoaded(true);
        return () => {
          alive = false;
        };
      }
    }

    const url = `${import.meta.env.BASE_URL}config.json`;
    fetch(url, { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error(`config.json ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!alive) return;
        setConfig(mergeConfig(defaultConfig, data));
        setSource('file');
      })
      .catch(() => {
        if (alive) setSource('default');
      })
      .finally(() => {
        if (alive) setLoaded(true);
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    // 配置后台使用自己的标题，避免与前台配置标题互相覆盖
    if (window.location.pathname.replace(/\/+$/, '').toLowerCase().endsWith('/admin')) return;
    const title = config.meta?.title || `${config.site.name} · ${config.site.role}`;
    document.title = title;
    const description = config.meta?.description;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [config]);

  const value = useMemo(
    () => ({
      config,
      loaded,
      source,
      isPreview: source === 'preview',
      format: (template) => interpolate(template, config),
    }),
    [config, loaded, source],
  );

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export function useConfig() {
  const context = useContext(ConfigContext);
  if (!context) throw new Error('useConfig must be used inside ConfigProvider');
  return context;
}
