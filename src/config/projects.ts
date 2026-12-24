export interface Project {
  name: string;
  description: string;
  repoUrl: string;
  language?: string;
  tags?: string[];
}

export const PROJECTS: Project[] = [
  {
    name: 'cpp-snake-game',
    description:
      'C++ 初学者的首个图形化项目：用 EasyX 在 Windows 上实现的经典贪吃蛇；记录踩过的坑与 bug 修复——bug 也是学习的一部分。',
    repoUrl: 'https://github.com/hjh20260630/cpp-snake-game',
    language: 'C++',
    tags: [
      'EasyX 图形库',
      '贪吃蛇',
      'WASD / 方向键',
      '格子地图 30×24',
      '帧率与输入解耦（100ms / 20ms）',
      '撞墙 / 撞自己判定',
      '已知 Bug 记录与修复',
      'MIT',
    ],
  },
  {
    name: 'my-blog',
    description:
      '这个作品集 / 博客本身：Astro 7 静态站，Markdown 写作、原生 CSS + 设计 token、深色模式与 RSS。',
    repoUrl: 'https://github.com/hjh20260630/my-blog',
    tags: [
      'Astro 7',
      'Markdown',
      '原生 CSS',
      'Design Tokens',
      '深色模式',
      'RSS',
      'GitHub Actions / 静态部署',
    ],
  },
];
