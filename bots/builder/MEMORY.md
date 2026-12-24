# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

## 项目现状
- 2026-12-24: 仓库为 GitHub 公开仓库 `hjh20260630/my-blog`；规划文档 `docs/plan.md`、`README.md` 已修订至 v1.3（含总管审查修正，待 pm 验收），`docs/design.md` 与 `docs/design-tokens.css` 已产出；尚未写业务代码。
- 2026-12-24: 环境与命令：Node.js 24 LTS（最低 22.23.4）、pnpm 12.x；统一使用 `pnpm install`、`pnpm dev`、`pnpm check`、`pnpm build`、`pnpm preview`。
- 2026-12-24: 定位：个人主页 + 博客（一人简介）；技术栈：Astro 7 静态输出 + Markdown Content Collections + 原生 CSS / design tokens + `@astrojs/rss`。
- 2026-12-24: 部署目标阿里云 ECS（Ubuntu 24.04，Nginx 未安装）；M1.5 先以公网 IP 上线最小版（须主人确认），完整版发布与域名 / HTTPS / 备案在 M4（须主人确认）。
- 2026-12-24: `bots/` 已随初始提交公开在仓库中，保留与否待主人确认；执行者不改动 `bots/`（含其他角色 `MEMORY.md`）；`.gitignore` 已存在，不含 `bots/`。

## 已完成 / 进行中
- 2026-12-24: 规划阶段完成：策划者产出 `docs/plan.md` + `README.md` + `AGENTS.md`，美术策划产出 `docs/design.md` + `docs/design-tokens.css`。
- 2026-12-24: 当前在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）做 M1：T1.1 工程初始化 → T1.2 站点配置与全局样式 → T1.3 全站外壳；开工前先读根目录 `AGENTS.md`。
- 2026-12-24: M1.5 最小版 = T1.4 最小内容模型与文章详情、T1.5 最小首页 / 文章列表 / 导航收敛、T1.6 首次上线到 ECS 公网 IP（须主人明确确认）；标签、归档、RSS、深色模式、SEO 完善、Lighthouse 优化在 M2 / M3。

## 踩坑记录
- 2026-12-24: 模板 / 文档中的旧描述可能与仓库事实不一致；动手前用 `git status`、`git ls-files` 与现有代码核对，不凭记忆假设现状。
- 2026-12-24: 每个里程碑交付后需主人完成学习验收（讲清本阶段链路 + 亲手完成一个小修改）；提交前用 `git status` / `git diff --staged` 自查，不提交 `node_modules/`、`dist/`、`.astro/`、`.env*`、token / 密钥。

## 待办
- [ ] M1：T1.1–T1.3 工程初始化、站点配置与全局样式、全站外壳（提交并推送 `feat/blog-v1`）
- [ ] M1.5：T1.4–T1.6 最小内容与详情、最小首页与列表、首次上线（须主人确认部署）
- [ ] M2：T2.1–T2.9 完整内容模型与页面、标签、归档、关于、404、深色模式
- [ ] M3：T3.1–T3.6 RSS、SEO、可访问性、性能、视觉验收、pm 验收与合并推送
