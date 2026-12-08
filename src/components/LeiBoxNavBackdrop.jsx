import { useEffect, useRef } from 'react';
import { LiquidGlassNavigation } from './leibox/liquid-glass-navigation/LiquidGlassNavigation.tsx';

/**
 * 将 LeiBox「玻璃折射导航」组件作为顶部导航的折射玻璃底层：
 * - 保留组件真实的 WebGL2 折射画布与照片素材
 * - 隐藏组件自带的菜单层，导航交互交给站点的五个菜单项
 * - 仅在桌面端懒加载，移动端与 reduced-motion 不加载
 */
export default function LeiBoxNavBackdrop() {
  const hostRef = useRef(null);

  useEffect(() => {
    let tries = 0;
    let timer = 0;

    const inject = () => {
      const surface = hostRef.current?.querySelector('[data-motion-surface]');
      const root = surface?.shadowRoot;
      if (!root) {
        if (tries < 80) {
          tries += 1;
          timer = window.setTimeout(inject, 120);
        }
        return;
      }
      if (root.querySelector('[data-leibox-override="nav-backdrop"]')) return;

      const style = document.createElement('style');
      style.dataset.leiboxOverride = 'nav-backdrop';
      style.textContent = `
        :host { display: block; width: 100%; height: 100%; }
        .glass-navigation {
          width: 100% !important;
          height: var(--motion-height, 72px) !important;
          min-height: 0 !important;
          background: #0b0e12 !important;
        }
        .nav-stage { display: none !important; }
        #gl-canvas {
          opacity: .34;
          filter: blur(14px) saturate(.55) hue-rotate(158deg) brightness(.86);
          transform: scale(1.06);
          transform-origin: 50% 32%;
        }
        .glass-dropdown-overlay { display: none !important; }
        @media (prefers-reduced-motion: reduce) { #gl-canvas { display: none !important; } }
      `;
      root.append(style);
    };

    timer = window.setTimeout(inject, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={hostRef} className="nav-glass-mount">
      <LiquidGlassNavigation options={{ preview: true, paused: true, height: 72 }} />
    </div>
  );
}
