import { useMemo } from 'react';
import { useConfig } from '../config/ConfigContext.jsx';
import { GlassFolder } from './leibox/glass-folder/GlassFolder.tsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { ArrowUpRight } from './Icons.jsx';

const scrollToSection = (id) => {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.replaceState(null, '', `#${id}`);
};

function FolderCard({ folder, index, enterLabel, onOpen }) {
  const openTarget = (target) => {
    const next = target || 'gallery';
    if (onOpen) onOpen(next);
    else scrollToSection(next);
  };

  const options = useMemo(
    () => ({
      folder: {
        ...folder,
        tone: folder.tone || 'light',
        art: folder.art || 'aurora',
        seed: folder.seed ?? 3,
        action: folder.action || 'more',
      },
      height: 360,
      onSelect: (item) => openTarget(item.target || folder.target || 'gallery'),
    }),
    [folder, onOpen],
  );

  return (
    <Reveal className="folder-card" delay={index * 90}>
      <div className="folder-card__stage">
        <GlassFolder options={options} className="folder-card__mount" />
      </div>
      <div className="folder-card__body">
        <p className="folder-card__en">{folder.en}</p>
        <h3>{folder.label}</h3>
        <p>{folder.desc}</p>
        <button type="button" className="text-link" onClick={() => openTarget(folder.target)}>
          {enterLabel}
          <ArrowUpRight />
        </button>
      </div>
    </Reveal>
  );
}

export default function CategoryFolders({ onOpen }) {
  const { config } = useConfig();
  const section = config.sections.categories;

  return (
    <section id="categories" className="section categories">
      <div className="container">
        <SectionHeading
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          desc={section.desc}
          aside={
            <p className="section-heading__hint">
              <span className="hint-dot" aria-hidden="true" />
              {section.hint}
            </p>
          }
        />

        <div className="folder-grid">
          {config.folders.map((folder, index) => (
            <FolderCard
              key={folder.key || index}
              folder={folder}
              index={index}
              enterLabel={folder.enterLabel || `${config.buttons.enterFolderPrefix}${folder.label}`}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
