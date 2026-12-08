import { useState } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';
import Reveal from './Reveal.jsx';
import { ArrowUpRight, Check, Copy, Mail, resolveSocialIcon } from './Icons.jsx';

export default function Contact() {
  const { config } = useConfig();
  const site = config.site;
  const socials = config.socials;
  const section = config.sections.contact;
  const [copied, setCopied] = useState(false);

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(site.wechat);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <Reveal className="contact__lead">
          <p className="section-heading__eyebrow">
            <span className="section-heading__index">{section.index}</span>
            <span>{section.eyebrow}</span>
          </p>
          <h2>
            {section.titleLine1}
            <br />
            {section.titleLine2}
          </h2>
          <p className="contact__desc">{section.desc}</p>

          <a className="contact__mail" href={`mailto:${site.email}`}>
            <Mail />
            <span>{site.email}</span>
            <ArrowUpRight />
          </a>

          <div className="contact__wechat">
            <span>{section.wechatLabel}</span>
            <code>{site.wechat}</code>
            <button type="button" onClick={copyWechat} aria-label={`${config.buttons.copy}${section.wechatLabel}`}>
              {copied ? <Check /> : <Copy />}
              <span>{copied ? config.buttons.copied : config.buttons.copy}</span>
            </button>
          </div>
        </Reveal>

        <Reveal className="contact__socials" delay={100}>
          <div className="contact__socials-head">
            <span>{section.socialHead}</span>
            <span>{site.location}</span>
          </div>
          {socials.map((social) => {
            const Icon = resolveSocialIcon(social);
            return (
              <a
                key={social.id}
                className="social-row"
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="social-row__icon">
                  <Icon />
                </span>
                <span className="social-row__text">
                  <strong>{social.label}</strong>
                  <span>{social.handle}</span>
                </span>
                <ArrowUpRight />
              </a>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
