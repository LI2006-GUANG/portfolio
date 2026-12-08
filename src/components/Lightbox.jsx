import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';

// 化尘查看器只在打开灯箱时加载，避免首屏承担 WebGL 体积
const DustViewer = lazy(() =>
  import('./leibox/image-dust-disintegration/ImageDustDisintegration.tsx').then((module) => ({
    default: module.ImageDustDisintegration,
  })),
);

export default function Lightbox({ photos: list, index, onClose, onIndexChange }) {
  const { config } = useConfig();
  const filters = config.sections.gallery.filters;
  const labels = config.lightbox;
  const labelOf = (key) => filters[key] ?? key;
  const photo = list[index];
  const [viewKey, setViewKey] = useState(0);
  const pendingRef = useRef(null);
  const fallbackTimer = useRef(0);
  const hostRef = useRef(null);
  const closeRef = useRef(null);

  const commit = (next) => {
    pendingRef.current = null;
    window.clearTimeout(fallbackTimer.current);
    onIndexChange(next);
    setViewKey((key) => key + 1);
  };

  const go = (direction) => {
    if (list.length < 2 || pendingRef.current !== null) return;
    const next = (index + direction + list.length) % list.length;
    pendingRef.current = next;

    const surface = hostRef.current?.querySelector('[data-motion-surface]');
    const deleteButton = surface?.shadowRoot?.getElementById('btnDelete');
    if (deleteButton && !deleteButton.disabled) {
      // 复用组件的删除化尘：化尘结束后再切到下一张
      deleteButton.click();
      fallbackTimer.current = window.setTimeout(() => {
        if (pendingRef.current !== null) commit(pendingRef.current);
      }, 1600);
    } else {
      commit(next);
    }
  };

  const onPhaseChange = (phase) => {
    if (phase === 'gone' && pendingRef.current !== null) {
      commit(pendingRef.current);
    }
  };

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  useEffect(() => () => window.clearTimeout(fallbackTimer.current), []);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.title} 大图浏览`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__panel">
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label={config.buttons.close}>
          <span aria-hidden="true">✕</span>
        </button>

        <div className="lightbox__viewer">
          <div className="lightbox__stage" ref={hostRef}>
            <Suspense
              fallback={
                <div className="lightbox__fallback">
                  <img src={photo.src} alt={photo.title} />
                  <span>{labels.loading}</span>
                </div>
              }
            >
              <DustViewer
                key={`${photo.id}-${viewKey}`}
                options={{
                  src: photo.src,
                  alt: photo.title,
                  phase: 'ready',
                  height: 640,
                  onPhaseChange,
                }}
              />
            </Suspense>
          </div>

          <div className="lightbox__nav">
            <button type="button" onClick={() => go(-1)} aria-label={config.buttons.prev}>
              ←
            </button>
            <span>
              {String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => go(1)} aria-label={config.buttons.next}>
              →
            </button>
          </div>
        </div>

        <div className="lightbox__info">
          <p className="lightbox__eyebrow">
            {labelOf(photo.category)} · {photo.location}
          </p>
          <h3>{photo.title}</h3>
          <p className="lightbox__note">{photo.note}</p>

          <dl className="lightbox__data">
            <div>
              <dt>{labels.categoryLabel}</dt>
              <dd>{labelOf(photo.category)}</dd>
            </div>
            <div>
              <dt>{labels.sizeLabel}</dt>
              <dd>
                {photo.width} × {photo.height}
              </dd>
            </div>
            <div>
              <dt>{labels.idLabel}</dt>
              <dd>
                {labels.idPrefix}
                {photo.id.slice(1).padStart(3, '0')}
              </dd>
            </div>
          </dl>

          <a className="btn btn--ghost btn--sm" href={photo.src} download>
            {config.buttons.downloadOriginal}
          </a>
          <p className="lightbox__hint">{labels.hint}</p>
        </div>
      </div>
    </div>
  );
}
