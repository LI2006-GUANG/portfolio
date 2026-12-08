/**
 * 站点默认配置（同时也是 public/config.json 的结构模板）
 * 文本中的 {name} / {latinName} / {year} 会在运行时自动替换。
 * 前台优先读取 public/config.json；读取失败时回退到此默认配置。
 */

export const defaultConfig = {
  version: 1,
  meta: {
    title: '深空影像 · 摄影与视频作品集',
    description: '深空青蓝 · 个人摄影与影像作品集。摄影、剪辑、调色与三维视觉作品展示。',
  },
  site: {
    name: '陈屿',
    latinName: 'CHEN YU',
    role: '摄影师 / 影像创作者',
    intro: '以克制的光影记录城市与旷野，专注人像、纪实与品牌影像。',
    location: '中国 · 杭州',
    email: 'hello@chenyu.studio',
    wechat: 'chenyu_film',
    availability: 'AVAILABLE FOR SELECTED PROJECTS · 2026',
    avatarState: 'IDLE · 待命',
    meta: '人像 · 纪实 · 品牌影像',
    password: '',
  },
  nav: {
    items: [
      { id: 'home', label: '首页' },
      { id: 'gallery', label: '作品画廊' },
      { id: 'videos', label: '视频作品' },
      { id: 'downloads', label: '资源下载' },
      { id: 'contact', label: '联系我' },
    ],
    resumeLabel: '简历',
    menuLabel: 'MENU',
    openLabel: '打开菜单',
    closeLabel: '关闭菜单',
  },
  buttons: {
    viewWorks: '查看作品',
    downloadResume: '下载简历',
    downloadOriginal: '下载原图',
    downloadVideo: '下载原片',
    watchBilibili: '在 B 站观看',
    backToTop: '回到顶部',
    copy: '复制',
    copied: '已复制',
    enterFolderPrefix: '进入',
    prev: '上一张',
    next: '下一张',
    close: '关闭',
  },
  sections: {
    about: {
      index: '01',
      eyebrow: 'ABOUT / 关于我',
      title: '在光线里保持克制，也保持好奇。',
      desc: '从记录一座城市的呼吸，到为品牌建立完整的视觉语气——我关心的始终是画面里的真实情绪。',
      lead: '我是{name}，一名常驻杭州的摄影师与影像创作者。过去八年，我在人像、纪实与商业影像之间来回工作，习惯用自然光和克制的构图，把复杂的叙事收进一个安静的瞬间。',
      text: '合作过服饰、家居与城市文旅品牌，也持续拍摄独立的长期项目。除了拍摄，我负责剪辑、调色与最终的视觉交付，让影像从现场到成片保持同一种语气。',
      sign: '{name} · {latinName}',
      image: '/images/about-portrait.jpg',
      imageAlt: '{name} · 工作照',
    },
    categories: {
      index: '02',
      eyebrow: 'COLLECTIONS / 作品分类',
      title: '按文件夹整理的三条创作线索。',
      desc: '点击文件夹展开扇形预览，再点击任意文件，直接进入对应板块。',
      hint: '交互提示：悬停预览 · 点击展开',
    },
    gallery: {
      index: '03',
      eyebrow: 'PHOTOGRAPHY / 摄影画廊',
      title: '被光线留下的九个瞬间。',
      desc: '人像、风光、城市与胶片。点击任意画面进入大图浏览，左右切换时会触发一次轻微的化尘转场。',
      hint: '瀑布流 · 点击放大',
      framesLabel: 'FRAMES',
      filters: {
        all: '全部',
        portrait: '人像',
        landscape: '风光',
        city: '城市',
        film: '胶片',
      },
    },
    videos: {
      index: '04',
      eyebrow: 'FILM / 视频作品',
      title: '让画面在时间里继续生长。',
      desc: '左侧为 B 站嵌入预览，右侧为项目说明。需要原始素材时，可直接下载本地原片。',
      hint: '16 : 9 · 自适应嵌入',
    },
    downloads: {
      index: '05',
      eyebrow: 'RESOURCES / 资源下载',
      title: '可以带走的素材与文件。',
      desc: '所有文件放在 public/download/ 目录，点击按钮即触发浏览器原生下载，桌面与手机端一致。',
      badge: 'PUBLIC / DOWNLOAD',
      note: '文件路径约定：public/download/ → 访问地址 /download/文件名。替换文件时保持文件名一致，无需改动代码。',
    },
    contact: {
      index: '06',
      eyebrow: 'CONTACT / 联系我',
      titleLine1: '有一个画面',
      titleLine2: '想要一起完成？',
      desc: '接受人像、品牌影像、旅拍纪录与后期调色合作。请简单描述项目类型、时间与交付需求，我通常在 24 小时内回复。',
      wechatLabel: '微信',
      socialHead: 'SOCIAL CHANNELS',
    },
    footer: {
      tagline: '摄影 / 影像 / 视觉叙事',
      copyright: '© {year} {latinName}. All images and films are original works.',
      rights: '保留所有权利 · 未经授权请勿商用',
    },
  },
  lightbox: {
    categoryLabel: '分类',
    sizeLabel: '尺寸',
    idLabel: '编号',
    idPrefix: 'CY-',
    loading: '正在加载化尘查看器…',
    hint: '← → 切换 · Esc 关闭 · 切换时触发一次化尘',
  },
  folders: [
    {
      key: 'photography',
      label: '摄影作品',
      en: 'Photography',
      desc: '人像、风光与城市纪实，共 9 组精选影像。',
      enterLabel: '进入摄影作品',
      tone: 'light',
      art: {
        style: 'streak',
        colors: ['#070b10', '#0e1a24', '#123647', '#1b5a73', '#2b7f9e', '#7dd3fc', '#dbeafe'],
        scale: 0.7,
        warp: 1.5,
        angle: -0.6,
        gloss: 0.2,
        veins: 0,
      },
      seed: 3,
      action: 'more',
      target: 'gallery',
      files: [
        { name: '人像 · 9 组', meta: 'PORTRAIT' },
        { name: '风光 · 6 组', meta: 'LANDSCAPE' },
        { name: '城市 · 5 组', meta: 'CITY' },
      ],
    },
    {
      key: 'video',
      label: '视频作品',
      en: 'Film',
      desc: '品牌短片、旅拍纪录与实验影像，B 站预览 + 原片下载。',
      enterLabel: '进入视频作品',
      tone: 'dark',
      art: {
        style: 'marble',
        colors: ['#06080f', '#0b1224', '#1b2a52', '#334a8c', '#0d6f96', '#38bdf8', '#c7d2fe'],
        scale: 0.68,
        warp: 3,
        angle: -0.7,
        gloss: 0.42,
        veins: 0.4,
      },
      seed: 7,
      action: 'more',
      target: 'videos',
      files: [
        { name: '品牌短片', meta: 'COMMERCIAL' },
        { name: '旅拍纪录', meta: 'DOCUMENTARY' },
        { name: '实验影像', meta: 'EXPERIMENTAL' },
      ],
    },
    {
      key: 'design',
      label: '设计附件',
      en: 'Design',
      desc: '海报、调色 LUT、纹理素材与版式源文件。',
      enterLabel: '进入资源下载',
      tone: 'light',
      art: {
        style: 'streak',
        colors: ['#eef4fa', '#cfe0ef', '#a9c6dd', '#7fa7c4', '#dceaf5', '#ffffff'],
        scale: 0.72,
        warp: 1.4,
        angle: 0.3,
        gloss: 0.22,
        veins: 0,
      },
      seed: 11,
      action: 'more',
      target: 'downloads',
      files: [
        { name: '调色预设', meta: 'LUT · 12' },
        { name: '纹理素材', meta: 'TEXTURE · 24' },
        { name: '版式模板', meta: 'TEMPLATE' },
      ],
    },
  ],
  stats: [
    { value: '8', unit: '年', label: '影像创作经验' },
    { value: '120', unit: '+', label: '完成商业项目' },
    { value: '16', unit: '座', label: '旅拍抵达城市' },
  ],
  socials: [
    { id: 'bilibili', label: 'Bilibili', href: 'https://space.bilibili.com/', handle: '@陈屿的影像' },
    { id: 'xiaohongshu', label: '小红书', href: 'https://www.xiaohongshu.com/', handle: '@陈屿 CHEN YU' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/', handle: '@chenyu.film' },
    { id: 'weibo', label: '微博', href: 'https://weibo.com/', handle: '@陈屿Film' },
  ],
  photos: [
    {
      id: 'p1',
      title: '夜航之前',
      category: 'portrait',
      src: '/images/portrait-01.jpg',
      width: 1200,
      height: 1600,
      location: '杭州 · 2025',
      note: '日落前 12 分钟，天光与城市灯光交叠的瞬间。',
    },
    {
      id: 'p2',
      title: '静默山脊',
      category: 'landscape',
      src: '/images/landscape-01.jpg',
      width: 1600,
      height: 1100,
      location: '川西 · 2025',
      note: '海拔 4200 米，云层在脚下缓慢移动。',
    },
    {
      id: 'p3',
      title: '霓虹背面',
      category: 'city',
      src: '/images/city-01.jpg',
      width: 1200,
      height: 1700,
      location: '上海 · 2024',
      note: '把镜头对准霓虹照不到的街道。',
    },
    {
      id: 'p4',
      title: '潮汐之间',
      category: 'landscape',
      src: '/images/landscape-02.jpg',
      width: 1600,
      height: 1200,
      location: '厦门 · 2025',
      note: '长曝光 8 秒，海水退去留下细密的纹理。',
    },
    {
      id: 'p5',
      title: '蓝色时刻',
      category: 'portrait',
      src: '/images/portrait-02.jpg',
      width: 1200,
      height: 1500,
      location: '杭州 · 2025',
      note: '自然光与一盏 3200K 补灯的冷暖对撞。',
    },
    {
      id: 'p6',
      title: '凌晨四点的便利店',
      category: 'film',
      src: '/images/film-01.jpg',
      width: 1200,
      height: 1600,
      location: '东京 · 2024',
      note: 'Portra 400，手持 1/15 秒。',
    },
    {
      id: 'p7',
      title: '城市褶皱',
      category: 'city',
      src: '/images/city-02.jpg',
      width: 1200,
      height: 1400,
      location: '重庆 · 2025',
      note: '轻轨、旧楼与雾气叠成的三层空间。',
    },
    {
      id: 'p8',
      title: '夏日残影',
      category: 'film',
      src: '/images/film-02.jpg',
      width: 1200,
      height: 1500,
      location: '大理 · 2024',
      note: '过期胶片带来的偏色与颗粒。',
    },
    {
      id: 'p9',
      title: '风经过的地方',
      category: 'portrait',
      src: '/images/portrait-03.jpg',
      width: 1200,
      height: 1750,
      location: '阿那亚 · 2025',
      note: '等待风把衣角吹到合适角度的第 37 张。',
    },
  ],
  videos: [
    {
      id: 'v1',
      bvid: 'BV1xx411c7mD',
      title: '《潮汐线》品牌概念短片',
      meta: '2025 · 03:42 · 导演 / 摄影 / 调色',
      desc: '为独立服饰品牌拍摄的海岸概念片。以潮汐的进退对应面料与身体的呼吸，全片自然光拍摄，DaVinci 完成青蓝冷调统一。',
      download: '/download/film-tide.mp4',
    },
    {
      id: 'v2',
      bvid: 'BV1xx411c7mD',
      title: '《城市夜行》旅拍纪录',
      meta: '2024 · 06:18 · 摄影 / 剪辑',
      desc: '连续七个夜晚记录城市收工后的另一面。手持跟拍与延时段落交替，保留环境声与霓虹的真实质感。',
      download: '/download/film-night.mp4',
    },
  ],
  downloads: [
    {
      id: 'd1',
      icon: 'archive',
      title: '2026 作品集压缩包',
      meta: 'ZIP · 约 180 MB',
      desc: '包含 24 张高分辨率成片与 3 支短片预览，适合快速了解整体风格。',
      href: '/download/portfolio-2026.zip',
      action: '下载压缩包',
    },
    {
      id: 'd2',
      icon: 'file',
      title: '个人简历 PDF',
      meta: 'PDF · 1.2 MB',
      desc: '完整工作经历、合作品牌、设备清单与联系方式。',
      href: '/download/resume.pdf',
      action: '下载简历',
    },
    {
      id: 'd3',
      icon: 'layers',
      title: '青蓝调色预设包',
      meta: 'CUBE · 12 组',
      desc: '适用于 DaVinci Resolve 与 Premiere 的低饱和青蓝 LUT，附使用说明。',
      href: '/download/luts-pack.zip',
      action: '下载预设',
    },
    {
      id: 'd4',
      icon: 'sparkles',
      title: '颗粒纹理素材包',
      meta: 'PNG · 24 张',
      desc: '4K 胶片颗粒、灰尘与漏光叠层，可直接用于后期合成。',
      href: '/download/texture-pack.zip',
      action: '下载素材',
    },
  ],
};

/** 深合并：对象递归合并，数组与标量以导入值为准；缺失字段回退默认值。 */
export function mergeConfig(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (base && typeof base === 'object') {
    const output = { ...base };
    if (override && typeof override === 'object' && !Array.isArray(override)) {
      for (const key of Object.keys(override)) {
        output[key] = key in base ? mergeConfig(base[key], override[key]) : override[key];
      }
    }
    return output;
  }
  return override === undefined || override === null ? base : override;
}

export function cloneConfig(value) {
  return JSON.parse(JSON.stringify(value));
}

export default defaultConfig;
