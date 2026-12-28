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
    description: 'C++ 贪吃蛇，数据结构课之外自己动手的第一件作品',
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
    description: 'Astro 个人作品集，部署在自己的阿里云服务器上',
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
