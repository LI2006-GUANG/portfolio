import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useConfig } from '../config/ConfigContext.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { ArrowUpRight } from './Icons.jsx';
import Lightbox from './Lightbox.jsx';

const FILTER_KEYS = ['all', 'portrait', 'landscape', 'city', 'film'];

export default function Gallery() {
  const { config } = useConfig();
  const photos = config.photos;
  const section = config.sections.gallery;
  const labelOf = (key) => section.filters[key] ?? key;
  const [filter, setFilter] = useState('all');
  const [shifting, setShifting] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shiftTimer = useRef(0);

  const filtered = useMemo(
    () => (filter === 'all' ? photos : photos.filter((photo) => photo.category === filter)),
    [filter, photos],
  );

  const changeFilter = (key) => {
    if (key === filter) return;
    setShifting(true);
    window.clearTimeout(shiftTimer.current);
    shiftTimer.current = window.setTimeout(() => {
      setFilter(key);
      shiftTimer.current = window.setTimeout(() => setShifting(false), 40);
    }, 160);
  };

  useEffect(() => () => window.clearTimeout(shiftTimer.current), []);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          desc={section.desc}
          aside={
            <div className="gallery-count">
              <strong>{String(filtered.length).padStart(2, '0')}</strong>
              <span>{section.framesLabel}</span>
            </div>
          }
        />

        <Reveal className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="摄影分类筛选">
            {FILTER_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={`filter-tab ${filter === key ? 'is-active' : ''}`}
                onClick={() => changeFilter(key)}
              >
                {labelOf(key)}
                <span>
                  {key === 'all' ? photos.length : photos.filter((photo) => photo.category === key).length}
                </span>
              </button>
            ))}
          </div>
          <p className="filter-bar__hint">{section.hint}</p>
        </Reveal>

        <div className={`gallery-grid ${shifting ? 'is-shifting' : ''}`}>
          {filtered.map((photo, index) => (
            <Reveal className="gallery-item" delay={(index % 3) * 60} key={photo.id}>
              <button
                type="button"
                className="photo-card"
                onClick={() => setLightboxIndex(index)}
                aria-label={`查看作品：${photo.title}`}
              >
                <span className="photo-card__media">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-card__shade" aria-hidden="true" />
                  <span className="photo-card__open" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </span>
                <span className="photo-card__meta">
                  <span className="photo-card__title">{photo.title}</span>
                  <span className="photo-card__sub">
                    {labelOf(photo.category)}
                    <i aria-hidden="true" />
                    {photo.location}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {lightboxIndex !== null
        ? createPortal(
            <Lightbox
              photos={filtered}
              index={lightboxIndex}
              onClose={() => setLightboxIndex(null)}
              onIndexChange={setLightboxIndex}
            />,
            document.body,
          )
        : null}
    </section>
  );
}
