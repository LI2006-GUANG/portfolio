import { useConfig } from '../config/ConfigContext.jsx';
import { scrollPageTop } from '../utils/pageScroll.js';
import { ArrowUp } from './Icons.jsx';

export default function Footer() {
  const { config, format } = useConfig();
  const site = config.site;
  const footer = config.sections.footer;

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollPageTop(reduced ? 'auto' : 'smooth');
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand__mark" aria-hidden="true">
            <i />
            <i />
          </span>
          <div>
            <strong>
              {site.name} · {site.latinName}
            </strong>
            <span>{footer.tagline}</span>
          </div>
        </div>

        <p className="footer__copy">
          {format(footer.copyright)}
          <span>{footer.rights}</span>
        </p>

        <button type="button" className="to-top" onClick={toTop}>
          <span>{config.buttons.backToTop}</span>
          <ArrowUp />
        </button>
      </div>
    </footer>
  );
}
