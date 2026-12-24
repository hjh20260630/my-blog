export const SITE = {
  title: '我的博客',
  description: '简介占位：个人主页与博客，记录技术、生活与正在做的事。',
  url: 'https://example.com',
  lang: 'zh-CN',
  startYear: 2026,
  profile: {
    name: '站长',
    headline: '简介占位：一句话说明我是谁、关注什么。',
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
    { label: '文章', href: '/posts/' },
    { label: '归档', href: '/archive/' },
    { label: '关于', href: '/about/' },
  ],
  footerNote: '个人主页与写作',
  homeLatestCount: 5,
  homeTopicCount: 8,
} as const;

export function contactAvailable(): boolean {
  const { email, social } = SITE.contact;
  return email.trim().length > 0 || social.length > 0;
}
