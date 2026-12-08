import { useConfig } from '../config/ConfigContext.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { Download, Play } from './Icons.jsx';

const playerUrl = (bvid) =>
  `https://player.bilibili.com/player.html?bvid=${bvid}&page=1&high_quality=1&danmaku=0&autoplay=0`;

export default function Videos() {
  const { config } = useConfig();
  const videos = config.videos;
  const section = config.sections.videos;

  return (
    <section id="videos" className="section videos">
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

        <div className="video-list">
          {videos.map((video, index) => (
            <Reveal className="video-item" key={video.id} delay={index * 80}>
              <div className="video-frame">
                <iframe
                  /* ← 替换视频：修改 public/config.json 的 videos[].bvid 即可 */
                  src={playerUrl(video.bvid)}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <span className="video-frame__badge">
                  <Play />
                  BILIBILI
                </span>
              </div>

              <div className="video-info">
                <p className="video-info__index">FILM 0{index + 1}</p>
                <h3>{video.title}</h3>
                <p className="video-info__meta">{video.meta}</p>
                <p className="video-info__desc">{video.desc}</p>

                <div className="video-info__actions">
                  <a className="btn btn--primary btn--sm" href={video.download} download>
                    <Download />
                    {config.buttons.downloadVideo}
                  </a>
                  <a
                    className="btn btn--ghost btn--sm"
                    href={`https://www.bilibili.com/video/${video.bvid}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {config.buttons.watchBilibili}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
