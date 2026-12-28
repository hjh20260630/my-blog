# AGENTS.md — my-blog 开工入口

本文件只是指针与规矩，不复制方案内容；细节以对应文档为准。

> **方向（D12，2026-12-28）**：本站是**个人作品集**（不是博客）——刘黄，汕头大学计算机科学与技术大一 · 往 AI 全栈走；观众招聘方与同行，30 秒扫清「他是谁、做过什么」。页面：首页（简介 + 项目 + 复古电视贪吃蛇彩蛋）/ 项目 / 关于；文章模块暂停、**不默认恢复**（主人不写博客文章，`src/parked/posts/` 保留不动）；联系入口留空不显示。文案已按主人 2026-12-28 确认版写入（`feat/blog-v1` = `d4e053f`）。精力顺序与细节见 `docs/plan.md` §1.1 / D12。

## 开工前必读

1. [`docs/plan.md`](docs/plan.md)：方案规划（权威）——目标与范围、信息架构、路由、内容模型、组件契约、质量基线、里程碑与 DoD、部署草案。
2. [`docs/design.md`](docs/design.md) 与 [`docs/design-tokens.css`](docs/design-tokens.css)：视觉与体验规范、设计 token。
3. [`README.md`](README.md)：开工文档——环境、命令、写文章、配置位置、协作与提交规范。
4. 用 `git status`、`git ls-files` 和现有代码核对仓库事实，不凭记忆假设现状。

**冲突规则**（`docs/plan.md` 开头、README「文档索引」）：页面清单、路由、数据结构、技术约束以 `docs/plan.md` 为准；纯视觉与版式细节以 `docs/design.md` 为准；无法判断时交给 pm。

## 角色边界

- 产品与设计负责人（pm）：维护 `docs/plan.md`、`docs/design.md`、`docs/design-tokens.css`、`README.md` 与本入口文件（2026-12-28 起原策划者、美术策划职责合并入 pm）。
- 执行者（builder）：只改实现文件（`src/`、`public/`、`astro.config.mjs`、`package.json`、`tsconfig.json` 等）。
- 任何人：不改 `bots/` 下其他角色的 `MEMORY.md`；`bots/` 是本地 Orca 模板（已移出仓库、由 `.gitignore` 忽略，仅保留本地），不改动本地 `bots/`、不在仓库中重新跟踪它（`docs/plan.md` 0.1、5.2）。
- 发现方案不可行或需改路由 / 字段 / 依赖：停手并回报 pm（`docs/plan.md` 10.1）。

## 验证与提交

- 每次交付前运行 `pnpm check`、`pnpm build`（`README.md`「本地开发、构建与预览」）；报告时附上实际执行的命令与结果，未验证不得声称完成。
- 分支与提交：当前开发分支 `feat/blog-v1`（独立 worktree，由 pm 分配）；按里程碑提交并推送分支（`git push -u origin feat/blog-v1`）；提交前用 `git status` / `git diff --staged` 自查；提交信息用 Conventional Commits（`docs/plan.md` 10.1、`README.md`「GitHub 协作流程」「Commit 规范」）。
- 不直接推送 `main`、不 force push、不改写历史；合并 `main` 及合并后的推送由 pm 验收后执行（`docs/plan.md` 10.1）。

## 禁止事项

- 不 force push、不直接在 `main` 开发、不改写 `main` 历史。
- 不部署、不操作服务器 / 域名 / DNS / 证书 / 防火墙；部署须主人明确确认（`docs/plan.md` 第 11 节、`README.md`「部署」）。
- 不提交密钥、密码、token、`.env` / `.env.*`、隐私信息，以及 `node_modules/`、`dist/`、`.astro/`（`README.md`「Commit 规范」「禁止事项」）。
- 未经 pm 确认不引入新的运行时依赖、付费服务、外部字体 CDN、统计脚本（`README.md`「禁止事项」）。
- 不改动本地 `bots/` 下的模板文件，也不在仓库中重新跟踪 `bots/`（已移出仓库、由 `.gitignore` 忽略；`docs/plan.md` 0.1、5.2）。

## 交付格式

完成后报告：**做了什么 / 验证命令与结果 / 偏差与待确认**（`docs/plan.md` 10.1、`README.md`「角色与流程」）。有阻塞或需要主人决定的事项写进「偏差与待确认」，不自行扩大范围。
