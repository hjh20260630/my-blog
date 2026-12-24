export const SITE = {
  title: '我的博客',
  description: '个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。',
  url: 'https://example.com',
  lang: 'zh-CN',
  startYear: 2026,
  profile: {
    name: '站长',
    headline: '26 届 · 数学与计算机',
    bio: [
      '简介占位：第一段，介绍你的经历与关注方向。',
      '简介占位：第二段，写你在做的事或擅长的事。',
    ],
    focus: ['C++', 'Web', '工具'],
    github: 'https://github.com/hjh20260630',
  },
  doing: [
    { title: '正在做的事（占位）', detail: '当前项目、工作方向或正在探索的事，待主人替换。' },
  ],
  interests: ['技术文章', '生活记录', '一点个人趣味'],
  contact: {
    email: '',
    social: [] as { label: string; href: string }[],
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '文章', href: '/posts/' },
    { label: '关于', href: '/about/' },
  ],
  footerNote: '个人简介与项目',
  homeLatestCount: 2,
  homeProjectCount: 2,
} as const;

export function hasGithub(): boolean {
  return SITE.profile.github.trim().length > 0;
}

export function contactAvailable(): boolean {
  const { email, social } = SITE.contact;
  return email.trim().length > 0 || social.length > 0;
}
