import { useConfig } from '../config/ConfigContext.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { Archive, Download, FileText, Layers, Sparkles } from './Icons.jsx';

const iconMap = {
  archive: Archive,
  file: FileText,
  layers: Layers,
  sparkles: Sparkles,
};

export default function Downloads() {
  const { config } = useConfig();
  const downloads = config.downloads;
  const section = config.sections.downloads;

  return (
    <section id="downloads" className="section downloads">
      <div className="container">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          desc={section.desc}
          aside={<span className="badge-soft">{section.badge}</span>}
        />

        <div className="download-grid">
          {downloads.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Archive;
            return (
              <Reveal className="download-card" key={item.id} delay={(index % 2) * 70}>
                <div className="download-card__head">
                  <span className="download-card__icon">
                    <Icon />
                  </span>
                  <span className="download-card__meta">{item.meta}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a className="download-card__link" href={item.href} download>
                  <span>{item.action}</span>
                  <Download />
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="p" className="download-note">
          {section.note}
        </Reveal>
      </div>
    </section>
  );
}
