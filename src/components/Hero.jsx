import { useEffect, useState } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';
import { BotAvatars } from './leibox/bot-avatars/BotAvatars.tsx';
import GlyphRain from './GlyphRain.jsx';
import { ArrowUpRight, Download, MapPin } from './Icons.jsx';

export default function Hero() {
  const { config, format } = useConfig();
  const site = config.site;
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return (
    <section id="home" className="hero">
      <GlyphRain />
      <div className="hero__aurora" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__badge">
          <span className="status-dot" aria-hidden="true" />
          <span>{site.availability}</span>
        </div>

        <div className="hero__avatar">
          <div className="hero__avatar-halo" aria-hidden="true" />
          <div className="hero__avatar-ring" aria-hidden="true" />
          <BotAvatars
            className="hero__avatar-bot"
            options={{
              type: 'ghost',
              state: 'default',
              shading: 'smooth',
              face: 'eyes',
              showControls: false,
              locale: 'zh',
              height: 218,
              reducedMotion: reduced,
            }}
          />
          <span className="hero__avatar-state">{site.avatarState}</span>
        </div>

        <h1 className="hero__name">
          {site.name}
          <span>{site.latinName}</span>
        </h1>
        <p className="hero__role">{site.role}</p>
        <p className="hero__intro">{format(site.intro)}</p>

        <div className="hero__cta">
          <a className="btn btn--primary" href="#gallery">
            {config.buttons.viewWorks}
            <ArrowUpRight />
          </a>
          <a className="btn btn--ghost" href="/download/resume.pdf" download>
            <Download />
            {config.buttons.downloadResume}
          </a>
        </div>

        <div className="hero__meta">
          <span>
            <MapPin />
            {site.location}
          </span>
          <span className="hero__meta-sep" aria-hidden="true" />
          <span>{site.meta}</span>
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="向下滚动到关于我">
        <span>SCROLL</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
