import { useConfig } from '../config/ConfigContext.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  const { config, format } = useConfig();
  const about = config.sections.about;

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index={about.index}
          eyebrow={about.eyebrow}
          title={about.title}
          desc={about.desc}
        />

        <div className="about__grid">
          <div className="about__copy">
            <Reveal as="p" className="about__lead">
              {format(about.lead)}
            </Reveal>
            <Reveal as="p" className="about__text" delay={80}>
              {format(about.text)}
            </Reveal>

            <Reveal className="about__stats" delay={120}>
              {config.stats.map((stat, index) => (
                <div key={`${stat.label}-${index}`} className="stat">
                  <strong>
                    {stat.value}
                    <em>{stat.unit}</em>
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </Reveal>

            <Reveal as="p" className="about__sign" delay={160}>
              <span className="about__sign-line" aria-hidden="true" />
              {format(about.sign)}
            </Reveal>
          </div>

          <Reveal className="about__portrait" delay={80}>
            <img
              src={about.image || '/images/about-portrait.jpg'}
              alt={format(about.imageAlt || '{name} · 工作照')}
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
