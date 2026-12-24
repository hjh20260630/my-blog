# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.

## 项目基线
- 2026-12-24: 项目为 GitHub 公开仓库 `hjh20260630/my-blog`；定位（主人已确认）：一人简介小项目 = 个人主页 + 博客，面向招聘方 / 同行与朋友；站名 / 作者 / 简介为占位，域名占位 `https://example.com`。
- 2026-12-24: 技术栈：Astro 7 静态输出 + Markdown Content Collections + 原生 CSS / design tokens + `@astrojs/rss` + pnpm 12.x；部署目标阿里云 ECS（Ubuntu 24.04）+ Nginx。
- 2026-12-24: `bots/` 目录（10 个文件）已随初始提交 `faeaba9` 公开在仓库中；保留还是移出由主人决定（决定前不改动、不删除、不改写历史）；`.gitignore` 已存在，不含 `bots/`。

## 角色与分工
- 2026-12-24: 管理者 = pm；方案规划 = architect（策划者）；美术策划 = designer；执行者 = builder。
- 2026-12-24: 规划文档：`docs/plan.md`、`README.md`、`AGENTS.md`（策划者维护）；视觉：`docs/design.md`、`docs/design-tokens.css`（designer 维护）。
- 2026-12-24: 协作流程：builder 在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）开发并推送；pm + designer 验收；pm 合并 `main` 并 push，给主人 compare / PR 链接；不 force push、不直接推 `main`。

## 决策记录
- 2026-12-24: 定位由「技术博客」调整为「个人主页 + 博客（一人简介）」，首页先回答「我是谁 + 一句话简介」，关于页为核心页；视觉默认方向、域名占位、标签 + 按年归档、联系未配置隐藏均已确认。
- 2026-12-24: 里程碑调整为 M0 → M1 → **M1.5 上线最小版**（首页 / 列表 / 一篇文章，ECS 公网 IP，须主人确认）→ M2 完整页面与深色模式 → M3 RSS / SEO / 质量与验收 → M4 完整版发布、域名 / HTTPS / 备案；每个里程碑含学习验收。
- 2026-12-24: 总管审查修正已并入规划 v1.3（`bots/` 口径、本地路径清除、`AGENTS.md`、M1.5、学习验收、pnpm 统一）。
- 2026-12-24: 部署受两处门禁：M1.5 首次上线与 M4 完整版发布 / 域名 / HTTPS / 备案，均须主人明确确认；合并 `main` 不等于上线。

## 进行中 / 待办
- 2026-12-24: 规划文档 v1.3 修正完成待 pm 验收；执行者在 `feat/blog-v1` 做 M1 初始化；M1.5 首次上线需主人确认部署参数与授权。
- [ ] 主人决定 `bots/` 去留（保留在公开仓库还是移出）
- [ ] 主人确认剩余待定项（见 `docs/plan.md` 12.2：Q1–Q8、Q10）

## 风险与坑
- 2026-12-24: `bots/` 已公开在仓库中（含各角色模板与 MEMORY），不要向其中写入密钥、token、本地路径或隐私信息。
- 2026-12-24: 服务器 / 域名 / DNS / 证书 / 备案操作只能由主人确认后执行，不能由 bot 自行决定。
