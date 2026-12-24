# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

## 项目现状
- 2026-12-24: 定位（主人已确认）：一人简介小项目 = 个人主页 + 博客，主要给招聘方 / 同行看，也给朋友玩；文章（技术 + 生活随笔）服务于个人展示；站名 / 作者 / 简介为占位，域名占位 `https://example.com`。
- 2026-12-24: 仓库为 GitHub 公开仓库 `hjh20260630/my-blog`；`main` 与 `origin/main` 同步于初始提交 `faeaba9`；`bots/` 已随初始提交公开在仓库中，保留与否待主人确认（决定前不改动）；`.gitignore` 已存在，不含 `bots/`；尚未编写业务代码。
- 2026-12-24: 部署目标阿里云 ECS（Ubuntu 24.04，Nginx 未安装）；M1.5 先以公网 IP 上线最小版（须主人确认），完整版发布、域名 / HTTPS / 备案在 M4（须主人确认）。

## 架构决策
- 2026-12-24 ADR-001 框架：Astro 7 静态输出（Node ≥ 22.23.4）+ Markdown Content Collections（glob + Zod）+ 原生 CSS 与 `docs/design-tokens.css`；不做 SPA / 重型框架 / 现成主题 / Tailwind。
- 2026-12-24 ADR-002 内容模型：posts（`title`、`description?`、`pubDate`、`updatedDate?`、`category?`、`tags[]`、`draft`、`cover?`、`coverAlt?`）+ `pages/about.md` 一人简介长文；站点与个人资料集中在 `src/config/site.ts`（`profile` / `doing` / `interests` / `contact` / `nav`）。
- 2026-12-24 ADR-003 深色模式：默认跟随系统 + 手动切换写 `data-theme` 与 `localStorage['theme']`；`<head>` 内联极短脚本防闪烁。
- 2026-12-24 ADR-004 RSS 与高亮：`@astrojs/rss` 静态端点 `/rss.xml`（摘要输出）；Shiki 构建期高亮映射设计 token。
- 2026-12-24 ADR-005 路由：`/`、`/posts/`（平铺倒序 + 筛选胶囊）、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`（按年分组全部文章）、`/about/`、`/rss.xml`、`/404.html`；尾斜杠目录式。
- 2026-12-24 ADR-006 里程碑：M0 规划 → M1 骨架外壳 → M1.5 最小版上线（公网 IP）→ M2 完整页面 / 深色模式 → M3 RSS / SEO / 质量 / 验收 → M4 完整版发布与域名 / HTTPS / 备案；每个里程碑含学习验收。
- 2026-12-24 ADR-007 工程与协作：Node 24 LTS + pnpm 12.x；分支 `feat/blog-v1`（独立 worktree）；按里程碑提交并推送；不 force push、不直接推 `main`，pm 验收后合并；开工入口见根目录 `AGENTS.md`。

## 输出文档
- 2026-12-24: `docs/plan.md` 已修订至 v1.3（定位、内容模型、M1.5 最小上线与学习验收、GitHub 协作、总管审查修正），待 pm 验收。
- 2026-12-24: `README.md` 开工文档已同步至 v1.3；`AGENTS.md` 入口已新增；`docs/design.md` 与 `docs/design-tokens.css` 已由美术策划产出并对齐。

## 待确认问题
- 2026-12-24: 仍待主人确认（详见 `docs/plan.md` 12.2）：Q1 真实个人资料、Q2 联系入口具体值、Q3 `category` 字段、Q4 首页是否加最近在做 / 精选、Q5 阅读时长 / TOC / 上下篇 / cover、Q6 RSS 摘要或全文、Q7 `about.md` 与占位内容上线前去留、Q8 部署参数与授权（M1.5 首次上线 + M4）、Q10 后续版本池优先级。
- 2026-12-24: Q9 `bots/` 去留待主人决定（当前已随仓库公开；决定前不改动）。
