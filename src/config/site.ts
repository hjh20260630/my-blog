export const SITE = {
  title: '刘黄的作品集',
  description: '汕头大学计科大一，正在把自己往 AI 全栈方向推。蓝桥杯 C/C++ 组备赛中，喜欢把学到的东西做成能跑的作品。',
  url: 'https://example.com',
  lang: 'zh-CN',
  startYear: 2026,
  profile: {
    name: '刘黄',
    headline: '汕头大学计算机科学与技术大一 · 往 AI 全栈走',
    bio: [
      '汕头大学计科大一，正在把自己往 AI 全栈方向推。蓝桥杯 C/C++ 组备赛中，喜欢把学到的东西做成能跑的作品。',
    ],
    focus: ['C++', 'AI 全栈', 'Agent 工程化'],
    github: 'https://github.com/hjh20260630',
  },
  doing: [
    { title: '备战 2027 蓝桥杯', detail: '迭代个人作品集' },
  ],
  interests: ['健身', '开源项目', '折腾服务器'],
  contact: {
    email: '',
    social: [] as { label: string; href: string }[],
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '关于', href: '/about/' },
  ],
  footerNote: '个人作品集',
  homeProjectCount: 2,
} as const;

export function hasGithub(): boolean {
  return SITE.profile.github.trim().length > 0;
}

export function contactAvailable(): boolean {
  const { email, social } = SITE.contact;
  return email.trim().length > 0 || social.length > 0;
}
