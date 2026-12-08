/** 统一的线性图标集合（内联 SVG，避免额外图标依赖与网络请求） */
const base = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const ArrowUpRight = (p) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowDown = (p) => (
  <svg {...base} {...p}>
    <path d="M12 4v16M6 14l6 6 6-6" />
  </svg>
);

export const ArrowUp = (p) => (
  <svg {...base} {...p}>
    <path d="M12 20V4M6 10l6-6 6 6" />
  </svg>
);

export const LogOut = (p) => (
  <svg {...base} {...p}>
    <path d="M10 5H6.5A2.5 2.5 0 0 0 4 7.5v9A2.5 2.5 0 0 0 6.5 19H10" />
    <path d="M14 8l4 4-4 4M8 12h10" />
  </svg>
);

export const Menu = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const Close = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ChevronLeft = (p) => (
  <svg {...base} {...p}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);

export const ChevronRight = (p) => (
  <svg {...base} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const Download = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v12M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Copy = (p) => (
  <svg {...base} {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3h-7A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12 4.5 4.5L19 7" />
  </svg>
);

export const Archive = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="18" height="5" rx="1.5" />
    <path d="M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4" />
  </svg>
);

export const FileText = (p) => (
  <svg {...base} {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);

export const Layers = (p) => (
  <svg {...base} {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
  </svg>
);

export const Sparkles = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 13.6 8 18 9.6 13.6 11.2 12 15.7 10.4 11.2 6 9.6 10.4 8 12 3.5zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z" />
  </svg>
);

export const Play = (p) => (
  <svg {...base} {...p}>
    <path d="M9 6.5v11l9-5.5-9-5.5z" />
  </svg>
);

export const MapPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Bilibili = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="7" width="18" height="12" rx="3" />
    <path d="m8 3 3 4M16 3l-3 4M8 12v2M16 12v2" />
  </svg>
);

export const Xiaohongshu = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="6" width="17" height="13" rx="3" />
    <path d="M7 11v4M7 13h3M12 11v4M12 11h2a1.5 1.5 0 0 1 0 3h-2M17 11v4" />
  </svg>
);

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
  </svg>
);

export const Weibo = (p) => (
  <svg {...base} {...p}>
    <path d="M20.5 13.2a8.5 8.5 0 0 0-13.9-8.7M17.8 9.3a4 4 0 0 1 2 2.6" />
    <ellipse cx="10" cy="14.4" rx="6.4" ry="4.6" />
    <ellipse cx="10" cy="14.4" rx="2.6" ry="1.7" />
  </svg>
);

export const Douyin = (p) => (
  <svg {...base} {...p}>
    <path d="M14 4v10.2a4.2 4.2 0 1 1-4.2-4.2" />
    <path d="M14 4c.4 2.6 2.2 4.4 5 4.7" />
  </svg>
);

export const Xinpianchang = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M10 9.2 15.2 12 10 14.8z" />
  </svg>
);

export const socialIcons = {
  bilibili: Bilibili,
  xiaohongshu: Xiaohongshu,
  instagram: Instagram,
  weibo: Weibo,
  douyin: Douyin,
  xinpianchang: Xinpianchang,
};

/** 兼容后台修改平台名称但保留原 id 的情况 */
export function resolveSocialIcon(social) {
  const label = (social.label || '').toLowerCase();
  if (label.includes('抖音')) return Douyin;
  if (label.includes('新片场')) return Xinpianchang;
  if (label.includes('小红书')) return Xiaohongshu;
  if (label.includes('bilibili') || label.includes('b站')) return Bilibili;
  if (label.includes('instagram')) return Instagram;
  if (label.includes('微博')) return Weibo;
  return socialIcons[social.id] ?? Mail;
}
