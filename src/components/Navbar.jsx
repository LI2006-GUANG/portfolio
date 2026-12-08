import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';
import { useSiteAuth } from '../auth/SiteGate.jsx';
import { ArrowUpRight, Close, Download, LogOut, Menu } from './Icons.jsx';

// LeiBox 玻璃折射导航：作为桌面端导航条的折射玻璃底层（懒加载，移动端不加载）
const NavGlassLayer = lazy(() => import('./LeiBoxNavBackdrop.jsx'));

export default function Navbar({ activeView = 'home' }) {
  const { config } = useConfig();
  const { logout } = useSiteAuth();
  const site = config.site;
  const nav = config.nav;
  const navItems = nav.items;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showGlass, setShowGlass] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActive(activeView === 'home' ? 'home' : activeView);
  }, [activeView]);

  useEffect(() => {
    // 二级页面（摄影画廊 / 视频作品）不参与首页滚动高亮
    if (activeView !== 'home') return undefined;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [navItems, activeView]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1200px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!media.matches || reduced.matches) return undefined;

    // 首屏内容优先：等页面空闲后再加载 1.2MB 的 WebGL 折射层
    let timer = 0;
    let idle = 0;
    const mount = () => {
      idle = window.setTimeout(() => setShowGlass(true), 900);
    };
    timer = window.setTimeout(mount, 900);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(idle);
    };
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-nav__inner">
          <a className="brand" href="#home" aria-label={`${site.name} 首页`}>
            <span className="brand__mark" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="brand__text">
              <strong>{site.name}</strong>
              <span>{site.latinName}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="主导航">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-nav__actions">
            <a className="nav-resume" href="/download/resume.pdf" download>
              <Download />
              <span>{nav.resumeLabel}</span>
            </a>
            <button type="button" className="nav-logout" onClick={logout} aria-label="退出登录">
              <LogOut />
              <span>退出</span>
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="nav-burger"
              aria-label={menuOpen ? nav.closeLabel : nav.openLabel}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {showGlass ? (
          <div className="site-nav__refraction" aria-hidden="true">
            <Suspense fallback={null}>
              <NavGlassLayer />
            </Suspense>
          </div>
        ) : null}
      </header>

      <div
        className={`mobile-scrim ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        aria-label="移动端导航"
      >
        <div className="mobile-menu__head">
          <span className="mobile-menu__label">{nav.menuLabel}</span>
          <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label={nav.closeLabel}>
            <Close />
          </button>
        </div>

        <nav className="mobile-menu__links" aria-label="移动端主导航">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-menu__index">0{index + 1}</span>
              <span>{item.label}</span>
              <ArrowUpRight />
            </a>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location}</span>
          <button type="button" className="mobile-menu__logout" onClick={logout}>
            <LogOut />
            退出登录
          </button>
        </div>
      </aside>
    </>
  );
}
