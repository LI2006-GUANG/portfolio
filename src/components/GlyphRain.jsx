import { useEffect, useRef } from 'react';

/**
 * 字符雨（LeiBox `glyph-rain` 为上游参考组件，本站按同一视觉语言做的轻量实现）
 * - 低透明度、低速度，只作首屏氛围底
 * - 手机端列数减半、速度降低，并限制 DPR
 * - 离开视口 / 页面隐藏时暂停；respect prefers-reduced-motion
 */
const GLYPHS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>/\\[]{}:=+*·';

export default function GlyphRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const columnGap = mobile ? 34 : 22;
    const baseSpeed = mobile ? 0.18 : 0.32;
    const fontSize = mobile ? 12 : 14;
    let dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6);

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let raf = 0;
    let last = 0;
    let visible = true;

    const seedColumns = () => {
      columns = Math.ceil(width / columnGap);
      drops = Array.from({ length: columns }, () => ({
        y: Math.random() * -height,
        speed: baseSpeed * (0.55 + Math.random() * 0.9),
        alpha: 0.18 + Math.random() * 0.34,
        tick: Math.random() * 100,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedColumns();
      ctx.clearRect(0, 0, width, height);
      if (reduced) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px "SFMono-Regular", "Cascadia Code", Consolas, monospace`;
      for (let i = 0; i < columns; i += 2) {
        const x = i * columnGap + 4;
        for (let j = 1; j < 6; j += 1) {
          ctx.fillStyle = `rgba(56, 189, 248, ${0.05 + j * 0.014})`;
          ctx.fillText(GLYPHS[(i * 7 + j * 3) % GLYPHS.length], x, (j * height) / 7);
        }
      }
    };

    const draw = (time) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const delta = Math.min(48, time - (last || time));
      last = time;

      // 用 destination-out 做透明拖尾，保留首屏环境光
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      ctx.font = `${fontSize}px "SFMono-Regular", "Cascadia Code", Consolas, monospace`;
      for (let i = 0; i < columns; i += 1) {
        const drop = drops[i];
        if (!drop) continue;
        const x = i * columnGap + 4;
        const y = drop.y;
        drop.tick += 1;

        // 垂落的字符流：头部亮、尾部暗
        for (let t = 0; t < 4; t += 1) {
          const cy = y - t * (fontSize + 4);
          if (cy < -20 || cy > height + 20) continue;
          const glyph = GLYPHS[(i * 13 + Math.floor(drop.tick / 6) + t * 5) % GLYPHS.length];
          const fade = (1 - t / 4) * drop.alpha;
          ctx.fillStyle = t === 0 ? `rgba(125, 211, 252, ${fade})` : `rgba(14, 165, 233, ${fade * 0.55})`;
          ctx.fillText(glyph, x, cy);
        }

        drop.y += drop.speed * (delta / 16.67);
        if (drop.y > height + 120) {
          drop.y = Math.random() * -160;
          drop.alpha = 0.16 + Math.random() * 0.3;
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else {
        schedule();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) schedule();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    resize();
    if (!reduced) schedule();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="glyph-rain" aria-hidden="true" />;
}
