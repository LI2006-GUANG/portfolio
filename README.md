# 深空青蓝 · 个人摄影 / 影像作品集

基于 **Vite 7 + React 19** 的摄影 / 视频作品集。深灰黑底、低饱和青蓝、毛玻璃与细描边；动效只做氛围点缀，移动端自动降级。

- 前台：`/`
- 隐藏配置后台：`/admin`
- 访问密码：`site.password`，未配置时回退 `VITE_SITE_PASSWORD`
- 运行时配置：`public/config.json`
- 完整操作说明：[使用说明.md](./使用说明.md)

## 启动与构建

```bash
npm install
npm run dev        # 开发，默认 http://localhost:5173
npm run dev:persistent  # 常驻开发服务（关闭终端后仍运行）
npm run build      # 生产构建，输出 dist/
npm run preview    # 本地预览生产构建
```

如果 5173 被占用，Vite 会自动使用 5174 等后续端口，终端会打印实际地址。

## 访问密码

网站前台和 `/admin` 都先经过前端密码门。

密码读取顺序：

1. `public/config.json` 的 `site.password`
2. 如果 `site.password` 为空，则读取构建时的环境变量 `VITE_SITE_PASSWORD`

本地开发：

```text
.env.example  → 复制为 .env.local
VITE_SITE_PASSWORD=你的本地密码
```

项目已创建本机 `.env.local`，初始密码见该文件。`.env.local` 已被 `.gitignore` 忽略，不会提交。

登录状态保存在浏览器 `localStorage`，同一浏览器刷新不需要重复输入。导航栏和后台顶部都有「退出登录」，点击后清除登录状态并回到密码门。

> 修改密码后，旧登录摘要与新的 `site.password` 不一致，刷新页面会重新要求输入密码。
>
> 这是**纯前端密码门**，`config.json` 本身是公开静态文件，不能替代服务器端鉴权。不要使用邮箱、网银等重要密码。

## 部署

#### Vercel（推荐）

项目已包含根目录 `vercel.json`：

- 构建命令：`npm run build`
- 输出目录：`dist`
- 所有路径回退到 `/index.html`，解决 `/admin`、`/#gallery` 等刷新 404
- `/config.json` 使用 `no-store`，避免部署后读到旧密码配置

导入步骤：

1. 将项目推到 GitHub / GitLab / Bitbucket；
2. 打开 [vercel.com](https://vercel.com)，选择 **Add New → Project**，导入仓库；
3. Framework Preset 选择 **Vite**；
4. Build Command 保持 `npm run build`，Output Directory 保持 `dist`；
5. 在 **Environment Variables** 添加：

```text
Key:   VITE_SITE_PASSWORD
Value: 你的站点访问密码
```

6. 勾选 Production / Preview（开发环境也建议添加）；
7. 点击 **Deploy**。

> Vite 会在**构建时**把 `VITE_SITE_PASSWORD` 写进前端代码。修改环境变量后必须重新部署，单纯保存变量不会更新已上线的构建。
>
> 如果 `config.json` 里已经填写 `site.password`，它会优先于环境变量。

#### 其他静态服务器

1. 执行 `npm run build`。
2. 将 `dist/` 上传到静态服务器（Nginx / Netlify / OSS 均可）。
3. 必须配置 SPA 回退，否则直接访问 `/admin` 会 404。

Nginx：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Netlify：项目已提供 `public/_redirects`：

```text
/* /index.html 200
```

> `/admin` 现在受前端密码门保护，但仍是前端校验；公开部署时如需真正安全，应在 Vercel/服务器层再加访问控制，或不要把后台入口公开。

## 配置系统

### 数据流

```text
public/config.json
  │ fetch（运行时，no-store）
  ▼
src/config/ConfigContext.jsx ──> 全站文案 / 图片 / 视频 / 下载项
  │
  └─ 读取失败时回退 src/config/defaultConfig.js
```

- 前台所有主要文字和媒体列表都从 `public/config.json` 读取。
- `src/config/defaultConfig.js` 是默认值和结构模板；删除后 config.json 读取失败将没有兜底。
- 支持占位符：`{name}`、`{latinName}`、`{year}`。

### 使用 /admin

1. 打开 `/admin`（例如 `http://127.0.0.1:5174/admin`）。
2. 左侧编辑：基本信息、密码设置、导航与按钮、板块文案、首页数据、作品分类、联系方式。
3. 右侧实时预览随输入更新。
4. 「预览前台」会在新标签打开带草稿的完整前台（`?preview=1`）。
5. 「导出 config.json」会弹出另存为窗口，可直接覆盖 `public/config.json`。
6. 也支持「导入配置」「恢复默认配置」「复制 JSON」「高级 JSON」。
7. 编辑会自动暂存到浏览器 `localStorage`，刷新后台可恢复；「清除本地草稿」可回到 config.json 当前内容。

> 后台修改不会直接写入服务器。保存或替换 `public/config.json` 后才会全站生效。若浏览器把下载文件放到临时 GUID 路径，请用「另存为」重新导出，或使用「复制 JSON」。

#### 修改访问密码

1. 打开 `/admin → 密码设置`；
2. 输入「新密码」和「确认新密码」，两次一致后点击「保存新密码到草稿」；
3. 点击「导出 config.json」，覆盖项目的 `public/config.json`；
4. 本地刷新页面；Vercel 需要重新部署（push 触发或手动 Redeploy）；
5. 旧登录状态会因密码摘要不匹配而失效，需要重新输入新密码。

> 密码输入框是 `type="password"`，不会回显现有明文。密码写入 `site.password` 后会覆盖环境变量。

### 关于我图片与首页数据

- 右侧照片：默认 `public/images/about-portrait.jpg`，可直接覆盖；或在 `/admin → 板块文案 → 关于我 → 右侧图片地址` 修改路径。
- 三项统计（如 8 年、120+、16 座）：`/admin → 首页数据`，分别修改数值、单位、说明文字。
- 统计对应 `config.json` 的 `stats` 数组；后台修改后同样需要导出并覆盖 `public/config.json`。

### config.json 主要结构

```jsonc
{
  "meta": { "title": "...", "description": "..." },
  "site": { "name": "...", "latinName": "...", "role": "...", "intro": "...", "email": "...", "wechat": "...", "password": "" },
  "nav": { "items": [{ "id": "gallery", "label": "作品画廊" }] },
  "buttons": { "viewWorks": "查看作品", "downloadResume": "下载简历" },
  "sections": { "about": {}, "gallery": {}, "videos": {}, "downloads": {}, "contact": {}, "footer": {} },
  "stats": [/* 关于我底部的三项统计 */],
  "folders": [/* 三个玻璃文件夹 */],
  "photos": [/* 摄影作品 */],
  "videos": [/* B 站视频 */],
  "downloads": [/* 下载卡片 */],
  "socials": [/* 社交平台 */]
}
```

直接替换整个文件也可以；前台启动时会与默认结构深合并，缺少的字段使用默认值。

## 页面与二级路由

首页顺序：首屏 → 关于我 → 02 作品分类 → 06 联系我。

摄影画廊、视频作品和设计附件都是 02 作品分类下的二级页面：

- 点击「摄影作品」文件夹 / 「进入摄影作品」→ `/#gallery`
- 点击「视频作品」文件夹 / 导航「视频作品」→ `/#videos`
- 点击「设计附件」文件夹 / 「进入资源下载」/ 导航「资源下载」→ `/#downloads`
- 二级页面顶部有「返回作品分类」，回到首页并定位到 02
- 直接访问 `/#gallery`、`/#videos`、`/#downloads` 也会打开对应页面
- 二级页面不重复显示首屏与关于我，只保留导航、内容区和页脚

## 图片替换

图片放在 `public/images/`，URL 为 `/images/文件名`。当前命名：

```text
about-portrait.jpg                                    关于我右侧照片（建议 5:4）
portrait-01.jpg / portrait-02.jpg / portrait-03.jpg   人像（建议 4:5 或 3:4）
landscape-01.jpg / landscape-02.jpg                   风光（建议 3:2）
city-01.jpg / city-02.jpg                             城市（建议 4:5 或 3:4）
film-01.jpg / film-02.jpg                             胶片（建议 4:5 或 3:4）
nav-refraction.jpg                                    导航折射底图（960×720）
```

最简单的替换方式：保持文件名不变，用同名新图覆盖；并确认 `config.json` 中 `photos[].width/height` 与新图比例一致。关于我右侧照片可直接覆盖 `about-portrait.jpg`，或在 `/admin → 板块文案 → 关于我 → 右侧图片地址` 改路径。

新增作品时在 `config.json` 的 `photos` 数组追加：

```json
{
  "id": "p10",
  "title": "作品标题",
  "category": "portrait",
  "src": "/images/portrait-04.jpg",
  "width": 1200,
  "height": 1600,
  "location": "杭州 · 2026",
  "note": "作品说明。"
}
```

- `category` 必须是 `portrait / landscape / city / film` 之一。
- `id` 保持唯一，灯箱编号显示为 `CY-xxx`。
- 画廊为 CSS 多列瀑布流：桌面 3 列、平板 2 列、手机 1 列。

## 视频替换（B 站 ID）

视频配置在 `config.json` 的 `videos` 数组：

```json
{
  "id": "v1",
  "bvid": "BV1xx411c7mD",
  "title": "《潮汐线》品牌概念短片",
  "meta": "2025 · 03:42 · 导演 / 摄影 / 调色",
  "desc": "项目简介。",
  "download": "/download/film-tide.mp4"
}
```

- 修改 B 站 ID：改 `videos[].bvid`，只填 BV 号。
- 前台自动生成 16:9 嵌入地址。
- 新增视频复制对象并修改 `id` / `bvid`。
- 「下载原片」指向 `download` 字段。

## 下载文件

```text
public/download/          实际文件目录（不会出现在 URL 中）
/download/文件名          浏览器访问地址
```

当前占位文件：

```text
portfolio-2026.zip
resume.pdf
luts-pack.zip
texture-pack.zip
film-tide.mp4
film-night.mp4
```

`resume.pdf` 同时用于首屏「下载简历」与导航「简历」按钮。替换真实文件时保持文件名一致。

新增下载卡片：

1. 把文件放进 `public/download/`，例如 `preset-2026.zip`。
2. 在 `config.json` 的 `downloads` 数组追加：

```json
{
  "id": "d5",
  "icon": "layers",
  "title": "2026 新版预设",
  "meta": "ZIP · 80 MB",
  "desc": "说明文字。",
  "href": "/download/preset-2026.zip",
  "action": "下载预设"
}
```

`icon` 可选：`archive` / `file` / `layers` / `sparkles`。所有下载按钮使用原生 `<a download>`，桌面与手机端一致。

## 页面滚动与动效

全站使用原生 `window` 滚动。导航变色、锚点定位、回到顶部和二级页面切换都基于普通文档滚动，没有额外的内部滚动容器。

动效仅保留导航折射、玻璃文件夹、图片化尘等模块，不包含滚动粒子效果。

## 其他 LeiBox 组件

组件源码在 `src/components/leibox/`，版权与设计署名保留：

| 组件 | 用途 |
| --- | --- |
| `liquid-glass-navigation` | 桌面端顶部导航 WebGL2 折射底层（懒加载） |
| `bot-avatars` | 首屏待命状态智能体头像 |
| `glass-folder` | 三个作品分类玻璃文件夹 |
| `image-dust-disintegration` | 大图灯箱与切换化尘 |

## 项目结构

```text
public/
  config.json             全站配置
  images/                 摄影图与导航底图
  download/               下载文件
.env.example              环境变量示例（VITE_SITE_PASSWORD）
vercel.json               Vercel 构建与 SPA 回退配置
src/
  admin/                  隐藏配置后台（独立分包）
  components/             页面组件
  components/leibox/      LeiBox 组件源码
  config/                 ConfigProvider 与默认配置
  styles/                 主站与后台样式
  utils/                  页面滚动工具
  App.jsx                 前台页面结构
  main.jsx                路由入口（/ 与 /admin）
```

完整操作说明见根目录 `使用说明.md`。

## 响应式与性能

- 手机 `< 768px`：单列画廊、汉堡菜单、文件夹纵向、灯箱全屏、后台单列。
- 平板 `768–1200px`：画廊 2 列、视频上下排列、后台单列。
- 桌面 `> 1200px`：3 列瀑布流、左右分栏视频、后台表单 + 粘性预览。
- 配置后台、化尘查看器、导航折射层均为动态 `import()`；移动端不加载导航 WebGL。

## 素材说明

- 摄影占位图来自 picsum.photos，示例 MP4 来自 MDN 的 CC0 视频。
- 上线前替换为原创作品，并保留 README 与组件源码中的版权声明。


