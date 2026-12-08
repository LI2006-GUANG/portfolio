import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import CategoryFolders from './components/CategoryFolders.jsx';
import Gallery from './components/Gallery.jsx';
import Videos from './components/Videos.jsx';
import Downloads from './components/Downloads.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { scrollPageToId, scrollPageTop } from './utils/pageScroll.js';
import { PREVIEW_STORAGE_KEY, useConfig } from './config/ConfigContext.jsx';

const SECONDARY_VIEWS = ['gallery', 'videos', 'downloads'];

const viewFromHash = () => {
  const target = window.location.hash.replace(/^#/, '');
  return SECONDARY_VIEWS.includes(target) ? target : 'home';
};

export default function App() {
  const { config, isPreview } = useConfig();
  const [view, setView] = useState(viewFromHash);

  useEffect(() => {
    const applyHash = () => {
      const target = window.location.hash.replace(/^#/, '') || 'home';
      const nextView = SECONDARY_VIEWS.includes(target) ? target : 'home';
      setView(nextView);
      window.setTimeout(() => {
        if (nextView === 'home' && target !== 'home') {
          scrollPageToId(target);
        } else {
          scrollPageTop();
        }
      }, 90);
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const navigate = (target = 'home') => {
    const next = target || 'home';
    if (window.location.hash === `#${next}`) {
      const nextView = SECONDARY_VIEWS.includes(next) ? next : 'home';
      setView(nextView);
      window.setTimeout(() => {
        if (nextView === 'home' && next !== 'home') {
          scrollPageToId(next);
        } else {
          scrollPageTop();
        }
      }, 60);
    } else {
      window.location.hash = next;
    }
  };

  const exitPreview = () => {
    try {
      window.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    window.location.href = import.meta.env.BASE_URL;
  };

  const secondarySection = config.sections[view];
  const secondaryFolder = config.folders.find((folder) => folder.target === view);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>

      <div className="site-backdrop" aria-hidden="true">
        <span className="site-backdrop__glow site-backdrop__glow--a" />
        <span className="site-backdrop__glow site-backdrop__glow--b" />
        <span className="site-backdrop__grid" />
        <span className="site-backdrop__grain" />
      </div>

      <Navbar activeView={view} />

      <main id="main" className={view === 'home' ? 'main' : 'main main--subpage'}>
        {view === 'home' ? (
          <>
            <Hero />
            <About />
            <CategoryFolders onOpen={navigate} />
            <Contact />
          </>
        ) : (
          <div className="subpage-view">
            <div className="container subpage-bar">
              <button type="button" className="subpage-back" onClick={() => navigate('categories')}>
                <span aria-hidden="true">←</span>
                返回作品分类
              </button>
              <p className="subpage-crumb">
                <span>{config.sections.categories.index}</span>
                <span>{config.sections.categories.title}</span>
                <i aria-hidden="true">/</i>
                <span>{secondarySection?.index}</span>
                <span>{secondaryFolder?.label || secondarySection?.title}</span>
              </p>
            </div>

            {view === 'gallery' ? <Gallery /> : view === 'videos' ? <Videos /> : <Downloads />}
          </div>
        )}
      </main>

      <Footer />

      {isPreview ? (
        <div className="preview-banner">
          <span className="preview-banner__dot" aria-hidden="true" />
          <span>配置草稿预览 · 仅本机可见，未写入 config.json</span>
          <a href={`${import.meta.env.BASE_URL}admin`}>返回配置</a>
          <button type="button" onClick={exitPreview}>
            退出预览
          </button>
        </div>
      ) : null}
    </div>
  );
}
