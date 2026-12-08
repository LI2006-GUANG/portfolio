import { interpolate } from '../config/ConfigContext.jsx';

const sectionKeys = ['about', 'categories', 'gallery', 'videos', 'downloads', 'contact'];

function previewTitle(draft, key) {
  const section = draft.sections[key];
  if (key === 'contact') return `${section.titleLine1 || ''} ${section.titleLine2 || ''}`.trim();
  return section.title || '';
}

export default function AdminPreview({ draft }) {
  const text = (template) => interpolate(template, draft);

  return (
    <aside className="admin-preview" aria-label="前台实时预览">
      <div className="admin-preview__head">
        <span>LIVE PREVIEW</span>
        <span>深空青蓝</span>
      </div>

      <div className="admin-preview__device">
        <div className="admin-preview__nav">
          <span className="admin-preview__brand">
            <i aria-hidden="true" />
            <strong>{draft.site.name}</strong>
          </span>
          <span className="admin-preview__links">
            {draft.nav.items.map((item) => (
              <span key={item.id}>{item.label}</span>
            ))}
          </span>
        </div>

        <div className="admin-preview__hero">
          <span className="admin-preview__badge">{draft.site.availability}</span>
          <div className="admin-preview__avatar" aria-hidden="true">
            <i />
            <i />
          </div>
          <h1>
            {draft.site.name}
            <span>{draft.site.latinName}</span>
          </h1>
          <p className="admin-preview__role">{draft.site.role}</p>
          <p className="admin-preview__intro">{text(draft.site.intro)}</p>
          <div className="admin-preview__cta">
            <span className="is-primary">{draft.buttons.viewWorks}</span>
            <span>{draft.buttons.downloadResume}</span>
          </div>
          <p className="admin-preview__meta">
            {draft.site.location}
            <i aria-hidden="true" />
            {draft.site.meta}
          </p>
          <div className="admin-preview__stats" aria-label="首页数据预览">
            {draft.stats.map((stat, index) => (
              <div key={`${stat.label}-${index}`}>
                <strong>
                  {stat.value}
                  <em>{stat.unit}</em>
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-preview__sections">
          {sectionKeys.map((key) => (
            <div key={key} className="admin-preview__section">
              <span>{draft.sections[key].index}</span>
              <strong>{previewTitle(draft, key)}</strong>
            </div>
          ))}
        </div>

        <div className="admin-preview__contact">
          <span>{draft.site.email}</span>
          <span>{draft.site.wechat}</span>
        </div>
      </div>

      <p className="admin-preview__note">预览仅展示主要文案，实际页面还包含图片、视频与克制动效。</p>
    </aside>
  );
}
