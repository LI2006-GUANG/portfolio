export default function JsonEditor({ jsonText, onChange, onApply, onCopy, onExport }) {
  return (
    <section className="admin-card admin-json">
      <header className="admin-card__head">
        <span className="admin-card__index">JSON</span>
        <div>
          <h2>完整配置源码</h2>
          <p>包含 photos、videos、downloads、folders 等全部高级字段。应用后会与默认结构合并。</p>
        </div>
      </header>

      <textarea
        value={jsonText}
        onChange={(event) => onChange(event.target.value)}
        spellCheck="false"
        aria-label="config.json 源码"
      />

      <div className="admin-json__actions">
        <button type="button" className="admin-btn admin-btn--primary" onClick={onApply}>
          应用 JSON
        </button>
        <button type="button" className="admin-btn admin-btn--ghost" onClick={onCopy}>
          复制 JSON
        </button>
        <button type="button" className="admin-btn admin-btn--ghost" onClick={onExport}>
          导出文件
        </button>
      </div>

      <p className="admin-json__hint">
        适合编辑作品标题、视频详情、下载项与文件夹内文件名。修改后请先点「应用 JSON」，再导出。
      </p>
    </section>
  );
}
