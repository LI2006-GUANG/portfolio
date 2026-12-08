import { useState } from 'react';
import { getAtPath } from './path.js';

function Field({ path, label, value, onChange, hint, textarea = false, rows = 3, wide = false, placeholder }) {
  const id = `admin-${path.replace(/\./g, '-')}`;
  return (
    <label className={`admin-field ${wide ? 'admin-field--wide' : ''}`} htmlFor={id}>
      <span className="admin-field__label">{label}</span>
      {textarea ? (
        <textarea
          id={id}
          rows={rows}
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(event) => onChange(path, event.target.value)}
          spellCheck="false"
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(event) => onChange(path, event.target.value)}
          autoComplete="off"
          spellCheck="false"
        />
      )}
      {hint ? <span className="admin-field__hint">{hint}</span> : null}
    </label>
  );
}

function Card({ id, index, title, desc, children }) {
  return (
    <section className="admin-card" id={id}>
      <header className="admin-card__head">
        <span className="admin-card__index">{index}</span>
        <div>
          <h2>{title}</h2>
          {desc ? <p>{desc}</p> : null}
        </div>
      </header>
      <div className="admin-fields">{children}</div>
    </section>
  );
}

function SubCard({ title, description, children, open = false }) {
  const [expanded, setExpanded] = useState(open);
  return (
    <details
      className="admin-subcard"
      open={expanded}
      onToggle={(event) => {
        if (event.currentTarget.open !== expanded) setExpanded(event.currentTarget.open);
      }}
    >
      <summary>
        <span>{title}</span>
        <span className="admin-subcard__meta">{description}</span>
      </summary>
      <div className="admin-fields admin-fields--sub">{children}</div>
    </details>
  );
}

function PasswordSettings({ onChange, hasConfigPassword, hasEnvPassword }) {
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const value = next.trim();
    if (!value) {
      setMessage({ type: 'error', text: '请输入新密码。' });
      return;
    }
    if (value !== confirm.trim()) {
      setMessage({ type: 'error', text: '两次输入的密码不一致，请重新输入。' });
      return;
    }
    onChange('site.password', value);
    setNext('');
    setConfirm('');
    setMessage({
      type: 'ok',
      text: '新密码已写入当前草稿。请导出 config.json 覆盖 public/config.json，重新部署后生效。',
    });
  };

  const source = hasConfigPassword
    ? '当前密码已在 config.json 中配置（表单不回显明文）。'
    : hasEnvPassword
      ? '当前密码来自 VITE_SITE_PASSWORD 环境变量；保存后会优先使用 config.json。'
      : '当前尚未配置密码，请设置后再部署。';

  return (
    <form className="admin-password" onSubmit={submit}>
      <p className="admin-password__note">{source}</p>
      <label className="admin-field" htmlFor="admin-password-new">
        <span className="admin-field__label">新密码</span>
        <input
          id="admin-password-new"
          type="password"
          value={next}
          onChange={(event) => {
            setNext(event.target.value);
            setMessage(null);
          }}
          autoComplete="new-password"
          spellCheck="false"
          placeholder="输入新密码"
        />
        <span className="admin-field__hint">建议使用 8 位以上，仅用于前端访问校验。</span>
      </label>
      <label className="admin-field" htmlFor="admin-password-confirm">
        <span className="admin-field__label">确认新密码</span>
        <input
          id="admin-password-confirm"
          type="password"
          value={confirm}
          onChange={(event) => {
            setConfirm(event.target.value);
            setMessage(null);
          }}
          autoComplete="new-password"
          spellCheck="false"
          placeholder="再次输入新密码"
        />
      </label>
      <div className="admin-password__actions">
        <button type="submit" className="admin-btn admin-btn--primary">
          保存新密码到草稿
        </button>
        <span>保存后仍需「导出 config.json」并覆盖项目文件；导出后旧登录状态需要重新验证。</span>
      </div>
      {message ? (
        <p className={`admin-password__message admin-password__message--${message.type}`} role="status">
          {message.text}
        </p>
      ) : null}
    </form>
  );
}

export default function ConfigForm({ draft, onChange }) {
  const value = (path) => getAtPath(draft, path);
  const field = (path, label, options = {}) => (
    <Field key={path} path={path} label={label} value={value(path)} onChange={onChange} {...options} />
  );

  return (
    <>
      <p className="admin-token-hint">
        文案支持占位符：<code>{'{name}'}</code> 姓名 · <code>{'{latinName}'}</code> 英文名 ·
        <code>{'{year}'}</code> 当前年份。修改后右侧预览即时更新。
      </p>

      <Card id="admin-basic" index="01" title="基本信息" desc="站点识别、首屏介绍与浏览器标题。">
        {field('site.name', '个人姓名（导航 / 首屏）')}
        {field('site.latinName', '英文名 / 站点标识')}
        {field('site.role', '职位')}
        {field('site.location', '所在地')}
        {field('site.intro', '一句话简介', { textarea: true, rows: 3, wide: true })}
        {field('site.availability', '首屏状态标签')}
        {field('site.avatarState', '头像状态文字')}
        {field('site.meta', '首屏标签行', { wide: true, hint: '显示在首屏底部，例如：人像 · 纪实 · 品牌影像' })}
        {field('meta.title', '站点名称 / 浏览器标题', { wide: true })}
        {field('meta.description', '站点描述（SEO）', { textarea: true, rows: 2, wide: true })}
      </Card>

      <Card
        id="admin-password"
        index="02"
        title="密码设置"
        desc="修改网站访问密码。两次输入一致后先写入当前草稿，仍需导出 config.json 并重新部署才会生效。"
      >
        <PasswordSettings
          onChange={onChange}
          hasConfigPassword={Boolean(draft.site?.password?.trim())}
          hasEnvPassword={Boolean(import.meta.env.VITE_SITE_PASSWORD?.trim())}
        />
      </Card>

      <Card id="admin-nav" index="03" title="导航与按钮" desc="菜单文字、简历入口与全站按钮文案。">
        {draft.nav.items.map((item, index) =>
          field(`nav.items.${index}.label`, `导航 ${index + 1}：${item.id}`, {
            hint: index === 0 ? '锚点 id 固定，仅修改显示文字' : undefined,
          }),
        )}
        {field('nav.resumeLabel', '导航简历按钮')}
        {field('nav.menuLabel', '移动端菜单标签')}
        {field('nav.openLabel', '打开菜单 aria 文案')}
        {field('nav.closeLabel', '关闭菜单 aria 文案')}
        {field('buttons.viewWorks', '首屏主按钮')}
        {field('buttons.downloadResume', '下载简历按钮')}
        {field('buttons.downloadOriginal', '灯箱下载原图')}
        {field('buttons.downloadVideo', '视频下载原片')}
        {field('buttons.watchBilibili', 'B 站跳转按钮')}
        {field('buttons.backToTop', '回到顶部')}
        {field('buttons.copy', '复制按钮')}
        {field('buttons.copied', '复制成功')}
        {field('buttons.prev', '上一张 aria')}
        {field('buttons.next', '下一张 aria')}
        {field('buttons.close', '关闭 aria')}
      </Card>

      <Card
        id="admin-sections"
        index="04"
        title="板块文案"
        desc="首屏以下的标题、描述、关于我与页脚文字。展开对应板块编辑。"
      >
        <SubCard title="关于我" description="ABOUT" open>
          {field('sections.about.index', '序号')}
          {field('sections.about.eyebrow', '眉题')}
          {field('sections.about.title', '标题', { wide: true })}
          {field('sections.about.desc', '标题描述', { textarea: true, rows: 2, wide: true })}
          {field('sections.about.lead', '第一段（可使用 {name}）', { textarea: true, rows: 4, wide: true })}
          {field('sections.about.text', '第二段', { textarea: true, rows: 4, wide: true })}
          {field('sections.about.sign', '署名')}
          {field('sections.about.image', '右侧图片地址', {
            wide: true,
            hint: '推荐直接替换 public/images/about-portrait.jpg；也可填写其他路径，例如 /images/portrait-02.jpg',
          })}
          {field('sections.about.imageAlt', '图片替代文字（alt）', {
            wide: true,
            hint: '用于无障碍与图片加载失败时的说明，支持 {name} 占位符',
          })}
        </SubCard>

        <SubCard title="作品分类" description="COLLECTIONS">
          {field('sections.categories.index', '序号')}
          {field('sections.categories.eyebrow', '眉题')}
          {field('sections.categories.title', '标题', { wide: true })}
          {field('sections.categories.desc', '描述', { textarea: true, rows: 2, wide: true })}
          {field('sections.categories.hint', '交互提示', { wide: true })}
        </SubCard>

        <SubCard title="摄影画廊" description="GALLERY">
          {field('sections.gallery.index', '序号')}
          {field('sections.gallery.eyebrow', '眉题')}
          {field('sections.gallery.title', '标题', { wide: true })}
          {field('sections.gallery.desc', '描述', { textarea: true, rows: 2, wide: true })}
          {field('sections.gallery.hint', '筛选栏提示')}
          {field('sections.gallery.framesLabel', '计数单位')}
          {field('sections.gallery.filters.all', '筛选：全部')}
          {field('sections.gallery.filters.portrait', '筛选：人像')}
          {field('sections.gallery.filters.landscape', '筛选：风光')}
          {field('sections.gallery.filters.city', '筛选：城市')}
          {field('sections.gallery.filters.film', '筛选：胶片')}
        </SubCard>

        <SubCard title="视频作品" description="FILM">
          {field('sections.videos.index', '序号')}
          {field('sections.videos.eyebrow', '眉题')}
          {field('sections.videos.title', '标题', { wide: true })}
          {field('sections.videos.desc', '描述', { textarea: true, rows: 2, wide: true })}
          {field('sections.videos.hint', '提示')}
        </SubCard>

        <SubCard title="资源下载" description="RESOURCES">
          {field('sections.downloads.index', '序号')}
          {field('sections.downloads.eyebrow', '眉题')}
          {field('sections.downloads.title', '标题', { wide: true })}
          {field('sections.downloads.desc', '描述', { textarea: true, rows: 2, wide: true })}
          {field('sections.downloads.badge', '右上角标签')}
          {field('sections.downloads.note', '底部文件路径说明', { textarea: true, rows: 2, wide: true })}
        </SubCard>

        <SubCard title="联系方式" description="CONTACT">
          {field('sections.contact.index', '序号')}
          {field('sections.contact.eyebrow', '眉题')}
          {field('sections.contact.titleLine1', '主标题第一行')}
          {field('sections.contact.titleLine2', '主标题第二行')}
          {field('sections.contact.desc', '描述', { textarea: true, rows: 3, wide: true })}
          {field('sections.contact.wechatLabel', '微信标签')}
          {field('sections.contact.socialHead', '社交栏英文标题')}
        </SubCard>

        <SubCard title="页脚" description="FOOTER">
          {field('sections.footer.tagline', '品牌副标题', { wide: true })}
          {field('sections.footer.copyright', '版权第一行（支持 {year}/{latinName}）', { wide: true })}
          {field('sections.footer.rights', '版权第二行', { wide: true })}
        </SubCard>
      </Card>

      <Card
        id="admin-stats"
        index="05"
        title="首页数据"
        desc="关于我底部的三项统计。数值、单位和说明都可以修改，例如把「完成商业项目」改成 7。"
      >
        {draft.stats.map((stat, index) => (
          <SubCard
            key={`stat-${index}`}
            title={`统计 ${index + 1}：${stat.label}`}
            description={`${stat.value}${stat.unit}`}
            open={index === 0}
          >
            {field(`stats.${index}.value`, '数值', {
              hint: '只填数字或简短文字，例如 8、120、7',
            })}
            {field(`stats.${index}.unit`, '单位', {
              hint: '显示在数值后面，例如 年、+、座',
            })}
            {field(`stats.${index}.label`, '说明文字', { wide: true })}
          </SubCard>
        ))}
      </Card>

      <Card
        id="admin-categories"
        index="06"
        title="作品分类"
        desc="三个玻璃文件夹的名称与说明。扇形内的文件名可在高级 JSON 的 folders[i].files 中修改。"
      >
        {draft.folders.map((folder, index) => (
          <SubCard key={folder.key} title={folder.label || `分类 ${index + 1}`} description={folder.en}>
            {field(`folders.${index}.label`, '分类名称')}
            {field(`folders.${index}.en`, '英文名')}
            {field(`folders.${index}.desc`, '分类说明', { textarea: true, rows: 2, wide: true })}
            {field(`folders.${index}.enterLabel`, '入口按钮文案', { wide: true })}
          </SubCard>
        ))}
      </Card>

      <Card
        id="admin-contact"
        index="07"
        title="联系方式"
        desc="邮箱、微信与社交平台。社交条目的图标由 id 固定，文字与链接可编辑。"
      >
        {field('site.email', '邮箱')}
        {field('site.wechat', '微信号')}
        {draft.socials.map((social, index) => (
          <SubCard key={social.id} title={social.label || social.id} description={social.id}>
            {field(`socials.${index}.label`, '平台名称')}
            {field(`socials.${index}.handle`, '账号 / 显示名')}
            {field(`socials.${index}.href`, '主页链接', { wide: true })}
          </SubCard>
        ))}
      </Card>
    </>
  );
}
