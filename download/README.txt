下载文件放置说明
================

此目录对应站点的「资源下载」区与视频原片下载按钮。

把文件直接放进 public/download/ 后，按下面的文件名替换即可生效：

  portfolio-2026.zip   作品集压缩包
  resume.pdf           个人简历（首屏与导航的「下载简历」也指向这里）
  luts-pack.zip        青蓝调色预设包
  texture-pack.zip     颗粒纹理素材包
  film-tide.mp4        《潮汐线》原片
  film-night.mp4       《城市夜行》原片

文件名需要与 public/config.json 中 downloads[].href / videos[].download 保持一致；
如果改名，请同步修改 config.json（也可在 /admin 的「高级 JSON」中编辑）。
新增下载卡片：把文件放进本目录，再在 config.json 的 downloads 数组追加对象。

说明：
- 浏览器访问路径是 /download/文件名（public 目录不会出现在 URL 中）。
- 所有下载按钮使用原生 <a download>，桌面端与手机端均可直接下载。
- 若暂时没有真实文件，可先放入同名占位文件；不会影响页面加载。
