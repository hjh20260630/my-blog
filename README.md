# my-blog

**个人作品集展示网页（portfolio showcase）**：介绍自己（显示名占位「站长」、身份 / 一句话简介「26 届 · 数学与计算机」）+ 展示 GitHub 项目（默认 `cpp-snake-game`、`my-blog` 两个，点击卡片直达 GitHub 仓库），配上喜欢的 UI 与动效。**文章模块自 v1.5（2026-12-25）起暂停（待主人构思）**：当前站点不显示任何文章界面、不生成文章路由，文章源文件与组件保留为待恢复资产。基于 **Astro** 的纯静态站点，原生 CSS + 设计 token、无框架运行时 JS；本地构建后以静态文件部署到阿里云 ECS + Nginx（更新发布须主人确认）。

- **GitHub 仓库**：<https://github.com/hjh20260630/my-blog>（`origin = git@github.com:hjh20260630/my-blog.git`）
- **主人 GitHub**：<https://github.com/hjh20260630>（站点展示的项目来自此账号的公开仓库）
- **当前分支流程**：`main` 为稳定主线；基础版开发在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配），由执行者按里程碑提交并推送，pm 验收后合并 `main` 并推送；给主人的 compare / PR 链接形如 `https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。

> **当前阶段（v1.5，2026-12-25）**：按主人最新指示（`docs/plan.md` D10）**暂停文章模块 / 暂时关闭文章界面**——当前站点只保留个人作品集：首页 Hero → 简介摘要 → 项目、`/projects/`、`/about/`、404、深色模式、响应式、UI 与动效；导航 3 项（首页 / 项目 / 关于），页脚无 RSS，不再生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`；文章源文件、posts 最小 schema、`src/lib/posts.ts`、`PostCard.astro` 等保留为「待恢复资产」（详见 `docs/plan.md` 第 13 节）。**M1.5 最小版已上线（历史旧版）**：`http://123.56.119.236/`（commit `dea325e`，旧版含文章入口，作为历史）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`；`feat: park article UI and routes; 3-item nav (v1.5)`），`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5（首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）。`docs/design.md` v1.5 已按 `docs/plan.md` 对齐（首页三块、导航 3 项、无文章界面、文章规范暂停待恢复；2 个项目、GitHub 入口 4 处、页眉页脚无 GitHub 入口 / 无 RSS、动效与 token 不变）。合并 `main` 与正式验收（M2 / M3、T3.x）在 pm 侧进行；后续域名 / HTTPS / 备案与更新发布须主人确认（M4）。每个里程碑含学习验收（`docs/plan.md` 10.2、10.2.1）。
> 显示名「站长」、简介摘要 / 关注方向 / 关于页内容目前为占位，身份 / 一句话简介为「26 届 · 数学与计算机」，域名用占位 `https://example.com`，详见 `docs/plan.md` 第 0 节；`bots/` 已移出仓库（`.gitignore` 忽略，仅保留本地）；文章源文件保留为待恢复资产、当前不生成页面；v1.5 已部署（`a8f850a` / `RELEASE_ID=20261225-0107`），后续域名 / HTTPS / 备案与更新发布须主人明确确认。

## 文档索引

| 文档 | 内容 | 维护者 |
|---|---|---|
| [`docs/plan.md`](docs/plan.md) | **方案规划（权威）**：目标与范围、信息架构、路由、内容模型、技术选型与 ADR、关键实现方案、质量基线、任务拆解与 DoD、部署草案、待确认问题 | 策划者（architect） |
| [`docs/design.md`](docs/design.md) | 视觉与体验规范：设计方向、颜色 / 字体 / 间距 / 断点、页面与组件视觉规范、响应式、可访问性、深色模式与防闪烁（**v1.5 已按 plan 对齐**：首页三块 Hero → 个人简介摘要 → 项目；导航 3 项（首页 / 项目 / 关于）+ 主题切换；无文章界面，文章列表 / 详情 / 标签 / 归档 / RSS 标为暂停待恢复；2 个项目；GitHub 入口 4 处；页眉 / 页脚无 GitHub 入口、无 RSS；含 UI 与动效规范与 `prefers-reduced-motion`；动效与 token 不变） | 美术策划（designer） |
| [`docs/design-tokens.css`](docs/design-tokens.css) | 设计 token 源文件（浅 / 深色、字体字号、间距、圆角、动效），被站点全局样式直接引入 | 美术策划（designer） |
| [`AGENTS.md`](AGENTS.md) | 开工入口（一页）：必读文档与冲突规则、角色边界、验证命令、禁止事项、交付格式 | 策划者（architect） |
| `bots/` | Orca Bot 角色模板（pm / architect / designer / builder，10 个文件）；已按主人决定移出仓库，由 `.gitignore` 忽略，仅保留在本地供 Orca 使用（历史提交 `faeaba9` 中仍有记录，未改写历史）；**不属于站点代码，请勿在仓库中重新跟踪或修改** | — |

两份文档冲突时：页面清单、路由、数据结构、技术约束以 `docs/plan.md` 为准；纯视觉与版式细节以 `docs/design.md` 为准；无法判断时交给 pm。

## 技术栈

- **框架**：Astro 7 静态输出（`output: 'static'`），无适配器、无 SSR。
- **内容**：站点与个人资料集中在 `src/config/site.ts`（`profile` / `doing` / `interests` / `contact`；`nav` 3 项；无 `homeLatestCount`），GitHub 项目列表集中在 `src/config/projects.ts`（`PROJECTS`，默认 2 个）；关于页 = `about.md`（`pages` 集合）+ `site.ts` 里的个人资料。`src/content/posts/`、posts 最小 schema、`src/lib/posts.ts`、`PostCard` 等保留为待恢复资产，当前不生成页面、不被生效页面引用。
- **样式**：原生 CSS + `docs/design-tokens.css` 自定义属性 + 组件 scoped `<style>`；不用 Tailwind / CSS-in-JS / UI 库。
- **客户端 JS**：主题切换（内联 head 初始化 + 小模块脚本，≈ 1–2 KB gzip）+ 可选轻量动效脚本（原生 JS，CSS 优先；总 JS 目标 ≤ 10 KB gzip；无框架运行时）；深色默认跟随系统，手动切换后记住选择。
- **UI 与动效**：按 `docs/design.md` v1.5 的 UI 与动效规范；允许展示性动效与微交互，但必须尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频（边界见 `docs/plan.md` 8.2 / 8.3）。
- **代码高亮【暂停 / 待恢复】**：构建期 Shiki，自定义主题映射设计 token（`src/styles/shiki-theme.json` 保留；文章暂停期间不渲染代码块）。
- **RSS【暂停 / 待恢复】**：`@astrojs/rss` 静态端点 `/rss.xml`（保留依赖；当前不生成、无页脚 / `<head>` 入口）。
- **包管理**：pnpm；**部署**：本地构建 + 静态文件上传 ECS（Ubuntu 24.04）+ Nginx。M1.5 最小版已上线（历史旧版：`http://123.56.119.236/`，commit `dea325e`，旧版含文章）；**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上 `http://123.56.119.236/` 现为 v1.5（作品集首页、`/projects/`、`/about/`、404；文章模块暂停，暂停路径由自定义 404 承接）。合并 `main` 与正式验收在 pm 侧进行；后续域名 / HTTPS / 备案在 M4，见 `docs/plan.md` 第 11 节，须主人明确确认。

## 环境要求

| 工具 | 版本 | 说明 |
|---|---|---|
| Node.js | ≥ 22.23.4，推荐 24 LTS | Astro 7.4.2+ 的最低要求；`.nvmrc` 为 `24`（当前开发机 v24.21.0） |
| pnpm | 12.x | `package.json` 的 `packageManager` 固定为 `pnpm@12.5.1`；不要与 npm / yarn 混用，不提交其他 lockfile |
| Git | 任意较新版本 | 分支与提交规范见下文 |

## 本地开发、构建与预览

> 以下命令在工程初始化（M1）后可用；初始化由执行者按 `docs/plan.md` 完成。

```bash
pnpm install        # 安装依赖（使用 pnpm-lock.yaml；首次/CI 可加 --frozen-lockfile）
pnpm dev            # 开发服务器 http://localhost:4321/（热更新；当前预览 /、/projects/、/about/、404）
pnpm check          # 类型与内容校验（astro check）
pnpm build          # 校验 + 生产构建，输出到 dist/
pnpm preview        # 本地预览 dist/（http://localhost:4321/），验证当前页面、404、尾斜杠
```

- 页面 URL 统一带尾斜杠（如 `/projects/`、`/about/`、`/about/#contact`）；`/robots.txt` 带扩展名不带尾斜杠；文章路由 `/posts/` 等随文章模块暂停不生成（恢复时 `/posts/<slug>/` 沿用尾斜杠，`/rss.xml` 不带尾斜杠）。
- 构建产物在 `dist/`（已 gitignore）：当前只含 `/`、`/projects/`、`/about/`、`/404.html`（+ `robots.txt`、`favicon.svg`、`_astro/`、可选 `images/`）；**不含** `/posts/`、`/tags/`、`/archive/`、`/rss.xml`。`dist/404.html` 为自定义 404 页面（Nginx `error_page` 承接旧文章地址与失效路径）。
- 本机环境（写作时）：Node v24.21.0、pnpm 12.5.1。

## 目录结构（目标态）

```text
my-blog/
├─ README.md                      # 本文件（开工文档，策划者维护）
├─ AGENTS.md                      # 开工入口（必读文档 / 角色边界 / 验证命令 / 禁止事项）
├─ docs/
│  ├─ plan.md                     # 方案规划（v1.5）
│  ├─ design.md                   # 视觉与体验规范（v1.5 已按 plan 对齐：首页三块、导航 3 项、无文章界面、文章规范暂停待恢复）
│  └─ design-tokens.css           # 设计 token 源
├─ public/
│  ├─ favicon.svg
│  ├─ og-default.png              # 可选：默认分享图 1200×630
│  ├─ robots.txt
│  └─ images/posts/<slug>/…       # 【暂停 / 待恢复】文章图片
├─ src/
│  ├─ config/
│  │  ├─ site.ts                  # 站点与个人资料唯一来源（profile.bio/focus/github、doing/interests/contact、nav 3 项、homeProjectCount；无 homeLatestCount）
│  │  └─ projects.ts              # GitHub 项目列表（name / description / repoUrl / language? / tags?；数组顺序即展示顺序）
│  ├─ content.config.ts           # pages 集合（生效）+ posts 最小 schema（待恢复资产）
│  ├─ content/
│  │  ├─ posts/<slug>.md          # 【暂停 / 待恢复资产】文章（如 hello-world.md；不生成页面）
│  │  └─ pages/about.md           # 关于页一人简介正文
│  ├─ lib/
│  │  ├─ posts.ts                 # 【暂停 / 待恢复资产】排序、草稿过滤、标签聚合、归档、上下篇、摘要、阅读时长
│  │  ├─ projects.ts              # 项目数据读取与校验（getAllProjects / getHomeProjects）
│  │  └─ format.ts                # 【暂停 / 待恢复资产】UTC 日期格式化
│  ├─ layouts/BaseLayout.astro
│  ├─ components/
│  │  ├─ BaseHead.astro           # title/description/canonical/OG/主题脚本（无 RSS 自动发现）
│  │  ├─ SiteHeader.astro / SiteFooter.astro / ThemeToggle.astro  # 导航 3 项（首页 / 项目 / 关于）；页脚无 RSS
│  │  ├─ ProfileHero.astro        # 首页个人 Hero：我是谁 + 一句话简介 + 关于我 / GitHub 主页 / 联系（按配置显示）
│  │  ├─ ProfileSummary.astro     # 首页个人简介摘要：profile.bio 段落 + profile.focus 标签
│  │  ├─ ProjectCard.astro        # 项目卡片：整卡外链新标签打开 GitHub 仓库
│  │  ├─ DoingList.astro          # 关于页「最近在做」列表（SITE.doing）
│  │  ├─ ContactLinks.astro       # 联系入口（关于页 / 页脚；SITE.contact）
│  │  ├─ PostCard.astro / TagList.astro / FilterPills.astro / TableOfContents.astro  # 【暂停 / 待恢复资产】文章组件（不被引用）
│  ├─ pages/
│  │  ├─ index.astro              # /（Hero → 简介摘要 → 项目；无「最近写作」）
│  │  ├─ projects/index.astro     # /projects/ 全部项目 + GitHub 主页入口
│  │  ├─ about.astro              # /about/
│  │  └─ 404.astro                # /404.html（出口：回到首页 / 查看项目）
│  ├─ parked/                     # 【暂停 / 待恢复】从 src/pages/ 移出的文章路由源文件（不参与路由；目录名由执行者定）
│  │  ├─ posts/index.astro / posts/[id].astro
│  │  ├─ tags/index.astro / tags/[tag].astro
│  │  ├─ archive/index.astro
│  │  └─ rss.xml.ts
│  └─ styles/
│     ├─ global.css               # 引入 docs/design-tokens.css + reset/base/.prose/代码块
│     └─ shiki-theme.json         # 【暂停 / 待恢复】Shiki 主题：scope → var(--color-code-*)
├─ astro.config.mjs               # site（来自 SITE.url）、trailingSlash、shiki 等
├─ package.json / pnpm-lock.yaml / tsconfig.json / .nvmrc / .gitignore  # .gitignore 忽略 node_modules/、.pnpm-store/、dist/、.astro/、.output/、coverage/、.env*、*.log、.cache/、.turbo/、.vscode/、.idea/、.DS_Store、Thumbs.db、bots/
├─ bots/                          # 本地 Orca Bot 模板（10 个文件）；已移出仓库、由 .gitignore 忽略，仅保留本地供 Orca 使用（不进入仓库；历史提交 faeaba9 中仍有记录）
└─ dist/                          # 构建产物（gitignore）
```

更完整的职责说明、组件契约与命名约定见 `docs/plan.md` 第 5、7.6 节；文章模块的暂停范围、保留资产与恢复清单见 `docs/plan.md` 第 13 节。

## 文章模块暂停（待恢复）

> **v1.5（2026-12-25，D10）起文章模块暂停（待主人构思）**：当前站点只展示个人作品集，**不显示任何文章界面**（首页无「最近写作」、导航无「文章」、无文章卡片 / 链接、页脚无 RSS），**不生成文章路由**（`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml` 均不产出，Nginx 由自定义 404 承接）。文章源文件（`src/content/posts/hello-world.md`）、posts 最小 schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 与移出 `src/pages/` 的文章路由文件（如 `src/parked/`）**保留为待恢复资产，请勿删除、勿引用到生效页面**；恢复清单见 `docs/plan.md` 第 13 节。
>
> 以下写作约定**当前不生效、不生成页面**，保留供主人构思后恢复参考（字段与规则如 `category`、`cover`、标签、RSS 等，以恢复时的 `docs/plan.md` 为准；Q3 / Q5 / Q6 目前待主人构思）。恢复时先更新 `docs/plan.md` 与 `docs/design.md`，再把路由文件移回 `src/pages/` 并按此操作。

### 恢复后如何写一篇新文章

> （恢复后）文章是本站的次要内容：首页最多展示最新 2 篇「最近写作」（位于简介与项目之后），完整文章列表在 `/posts/`（页头有「按年归档」「全部标签」入口）。

#### 1. 新建文件并命名

新建 `src/content/posts/<slug>.md`。

- `<slug>` 即文章 URL，规则：`^[a-z0-9]+(?:-[a-z0-9]+)*$`（小写英文、数字、连字符，2–60 字符）；中文标题用英文或拼音，例如 `astro-blog-notes.md` → `/posts/astro-blog-notes/`。
- **发布后不要改名**：旧链接、RSS 与外部分享会失效。

#### 2. 写 frontmatter 与正文

```markdown
---
title: 用 Astro 搭一个安静的博客
description: 记录从零搭建这个静态博客的过程与取舍。
pubDate: 2026-12-24
updatedDate: 2027-01-05            # 可选：晚于 pubDate 时才显示「更新于」
category: 技术                     # 可选：建议「技术」或「生活」
tags:
  - 技术
  - Astro
draft: false                       # true 时仅 pnpm dev 可见，生产构建不产出
# cover: /images/posts/astro-blog-notes/cover.webp   # 可选：封面 / 分享图
# coverAlt: 桌面上的笔记本与一杯茶                    # 有 cover 时必填
---

正文从这里开始，使用标准 Markdown（标题、列表、引用、表格、代码块、图片）。
```

| 字段 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `title` | 是 | — | 1–80 字符；卡片、详情 `h1`、`<title>`、RSS |
| `description` | 否 | 自动摘要 | ≤ 200 字符，建议 30–120 字；卡片摘要、meta description、RSS |
| `pubDate` | 是 | — | `YYYY-MM-DD`；排序、归档、期号、`<time>`、RSS |
| `updatedDate` | 否 | — | `YYYY-MM-DD`；仅晚于 `pubDate` 时显示「更新于」 |
| `category` | 否 | — | 文章类型，≤ 20 字符，建议「技术 / 生活」；缺失时元信息不显示类型 |
| `tags` | 否 | `[]` | 标签数组；展示名即标签页 URL 段（如 `/tags/技术/`）；不要包含 `/ ? # %` 或空白字符 |
| `draft` | 否 | `false` | 草稿：`pnpm dev` 可见；`pnpm build` 不生成页面、不进列表 / 标签 / 归档 / RSS |
| `cover` | 否 | — | 封面 / 分享图站内路径，如 `/images/posts/<slug>/cover.webp` |
| `coverAlt` | 有 `cover` 时必填 | — | 封面替代文字（无障碍与分享卡片） |

补充约定：

- 标签在保存时自动 trim、去重、去空；草稿文章的标签不参与标签聚合。
- 新标签首次出现在已发布文章中时，自动生成对应标签页。
- 标题为页面唯一 `h1`；正文里的小节从 `##`（`h2`）开始，最多用到 `####`（`h4`）；有 ≥ 2 个 `h2` / `h3` 时文章页会自动出现目录。

#### 3. 图片放哪

- 放在 `public/images/posts/<slug>/`，文中用站内绝对路径引用：

```markdown
![架构示意图](/images/posts/astro-blog-notes/architecture.webp)
```

- 文件名用小写英文 / 数字 / 连字符；建议 **WebP / AVIF**、宽度 ≤ 1600px、单张 ≤ 300KB（基础版不做构建期图片压缩，上传前自行压缩）；**alt 必须写**。
- 封面放同目录 `cover.webp`，并在 frontmatter 填 `cover` 与 `coverAlt`。
- `public/` 下的文件总会复制到 `dist/`：草稿文章若不想让图片被提前访问，先不要放进 `public/`。

#### 4. 恢复后在本地检查再交付

```bash
pnpm check
pnpm build
pnpm preview
```

- 打开 `/posts/<slug>/` 检查标题、日期、目录、代码块、图片；打开 `/posts/`、`/tags/`、`/archive/` 确认收录；确认 `draft: true` 的文章未出现在 `dist/`。
- 跑 `pnpm build` 时 schema 会校验 frontmatter，字段错误会直接构建失败，按报错修正即可。
- **当前暂停期间**：不要执行上述写作流程产出页面；改动文章文件不会生成路由，但请保持待恢复资产不被引用、不被删除。

## 配置在哪里改

> `src/config/site.ts`、`src/config/projects.ts` 等实现文件在 M1 / M1.5 / M2 / M3 由执行者创建；下表的字段、默认值与职责是约定。

| 想改什么 | 改哪里 | 说明 |
|---|---|---|
| 站名 / 站点描述 / 页脚短语 | `src/config/site.ts` → `title` / `description` / `footerNote` | 全站唯一来源；`footerNote` 默认「个人简介与项目」，留空则页脚不显示短语；改完重新 `pnpm build` |
| 首页「我是谁」+ 身份 / 一句话简介 | `src/config/site.ts` → `profile.name` / `profile.headline` | 首页 Hero 的 `h1` 与副标题；`profile.name` 占位「站长」，`profile.headline` 当前为「26 届 · 数学与计算机」；同时用于关于页页首与页脚版权（`profile.name`） |
| 个人简介摘要（首页正文多段 / 要点） | `src/config/site.ts` → `profile.bio` | 字符串数组，逐条渲染为段落 / 要点；与 `profile.focus` 都为空时首页简介区块整块隐藏 |
| 关注方向 / 技能标签 | `src/config/site.ts` → `profile.focus` | 字符串数组，展示为不可点击胶囊；空数组 `[]` 隐藏；不虚构技能 |
| GitHub 主页入口 | `src/config/site.ts` → `profile.github` | 默认 `https://github.com/hjh20260630`；有值时首页 Hero、首页项目区、`/projects/`、关于页页首显示 GitHub 链接（新标签打开）；留空 `''` 则全部隐藏 |
| 项目列表（增删 / 描述 / 顺序） | `src/config/projects.ts` → `PROJECTS` | 数组顺序即展示顺序；默认 2 个项目（`cpp-snake-game`、`my-blog`，不放 StudyHub）；首页只取前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部；详见下节「如何修改项目列表」 |
| 最近在做（关于页） | `src/config/site.ts` → `doing` | 数组，每项 `{ title, detail, href? }`；空数组 `[]` → 关于页整块隐藏 |
| 写作与兴趣（关于页，可选） | `src/config/site.ts` → `interests` | 字符串数组；空数组 `[]` → 整块隐藏 |
| 联系入口（邮箱 / 社交） | `src/config/site.ts` → `contact.email` / `contact.social` | 任一有值时才显示（首页「联系」按钮、关于页联系区块、页脚）；都为空则三处都隐藏；只放主人确认过的信息，不要编造账号（GitHub 主页放 `profile.github`，不重复放这里） |
| 站点域名（canonical / OG 绝对链接） | `src/config/site.ts` → `url` | `https://` 开头、无尾斜杠；`astro.config.mjs` 的 `site` 自动引用它；改后重新构建（RSS 随文章模块暂停） |
| 主导航 | `src/config/site.ts` → `nav` | 固定 **3 项**：首页 `/`、项目 `/projects/`、关于 `/about/`（右侧主题切换；无「文章」项；页眉 / 页脚均无 GitHub 入口） |
| 首页项目数 | `src/config/site.ts` → `homeProjectCount` | 默认 2；首页项目区最多展示的项目数（`/projects/` 始终展示全部）；首页不再有主题区（无 `homeTopicCount`）；`homeLatestCount` 已随文章模块暂停从 `SITE` 移除（原默认 2，恢复时加回，见 `docs/plan.md` 第 13 节） |
| 关于页一人简介正文（经历 / 关注方向 / 个人特点） | `src/content/pages/about.md` | Markdown；frontmatter：`title`（默认「关于我」）/ `description?` / `updatedDate?`；「最近在做」「联系」不写这里 |
| 文章【暂停 / 待恢复】 | `src/content/posts/<slug>.md` | 当前不生成页面、无任何入口；源文件、posts 最小 schema 与相关组件保留为待恢复资产（见上节与 `docs/plan.md` 第 13 节） |
| 视觉规范与 token（颜色 / 字号 / 间距 / 断点 / 动效） | 先改 `docs/design.md` + `docs/design-tokens.css`（美术策划） | 组件只引用语义变量（如 `var(--color-accent)`），不写裸值；`src/styles/global.css` 通过 `@import "../../docs/design-tokens.css"` 直接引入 |
| 全局样式与正文排版 | `src/styles/global.css` | reset、基础排版、`.prose`、代码块容器、辅助类 |
| 代码高亮映射【暂停 / 待恢复】 | `src/styles/shiki-theme.json` | TextMate scope → `var(--color-code-*)`（见 `docs/plan.md` 7.3；文章暂停时保留、不渲染代码块） |
| 默认分享图 | `public/og-default.png` | 可选，1200×630；未提供时不输出 `og:image` |
| 站点图标 | `public/favicon.svg` | 按 design 的 `M` 标记 |
| 抓取规则 | `public/robots.txt` | 域名确定后再加 `Sitemap:` 行 |
| 构建 / 尾斜杠 / Shiki 配置 | `astro.config.mjs` | 一般不需要改；`site` 来自 `SITE.url`；`trailingSlash: 'always'`、`build.format: 'directory'` |

`src/config/site.ts` 目标内容（占位值对应 `docs/plan.md` 第 0 节；真实资料由主人后续替换）：

```ts
export const SITE = {
  title: '我的博客',                         // 站名（占位）
  description: '个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。',
  url: 'https://example.com',               // 无尾斜杠
  lang: 'zh-CN',
  startYear: 2026,
  profile: {
    name: '站长',                           // 我是谁（占位）
    headline: '26 届 · 数学与计算机',         // 身份 / 一句话简介（2026 届，数学与计算机专业）
    bio: [                                  // 首页个人简介摘要（多段 / 要点；空数组 [] 则隐藏简介区块）
      '简介占位：第一段，介绍你的经历与关注方向。',
      '简介占位：第二段，写你在做的事或擅长的事。',
    ],
    focus: ['C++', 'Web', '工具'],           // 关注方向 / 技能关键词（不可点击标签；[] 隐藏）
    github: 'https://github.com/hjh20260630', // GitHub 主页；留空 '' 则隐藏所有 GitHub 链接
  },
  doing: [                                  // 最近在做（关于页）；[] 则整块隐藏
    { title: '正在做的事（占位）', detail: '当前项目、工作方向或正在探索的事，待主人替换。' },
  ],
  interests: ['技术文章', '生活记录', '一点个人趣味'], // 写作与兴趣（关于页）；[] 则整块隐藏
  contact: {
    email: '',                              // 留空则隐藏
    social: [] as { label: string; href: string }[], // 为空则隐藏
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '关于', href: '/about/' },
  ],
  footerNote: '个人简介与项目',              // 留空则隐藏
  homeProjectCount: 2,                      // 首页项目区最多项目数（/projects/ 展示全部）
} as const;
```

> **v1.5 变更**：`nav` 为 3 项（移除「文章」`/posts/`）；`homeLatestCount` 已从 `SITE` 移除（原默认 2；恢复文章模块时加回，见 `docs/plan.md` 第 13 节）。

### 个人资料（作品集简介）怎么改

- **首页 Hero**：`profile.name`（我是谁，占位「站长」）+ `profile.headline`（身份 / 一句话简介，当前「26 届 · 数学与计算机」）+「关于我」按钮 +「GitHub 主页 ↗」（`profile.github` 非空时）；「联系」按钮在 `contact` 至少配置一项后才出现。
- **首页个人简介摘要**：`profile.bio` 每条渲染为一段 / 一个要点 + `profile.focus` 不可点击标签；两者都为空时整块隐藏。
- **关于页**：`about.md`（更详细的一人简介长文）→「最近在做」（`SITE.doing`）→「写作与兴趣」（`SITE.interests`）→「联系」（`SITE.contact`，区块 `id="contact"`，首页「联系」按钮指向 `/about/#contact`）；页首显示「GitHub 主页 ↗」（`profile.github` 非空时）。
- **隐藏规则**：`bio` / `focus` / `doing` / `interests` / `contact` 为空数组或空值时，对应区块连同标题整体隐藏；`profile.github` 为空时首页 Hero、项目区、`/projects/` 与关于页的 GitHub 入口全部隐藏；不会留下空壳或假链接。
- 目前仍为占位的文案：`profile.bio`（2 段）、`profile.focus`（3 个关键词）、`doing`、`interests`、`about.md` 正文；上线前由主人替换为真实内容。

## 如何修改项目列表

项目在 `src/config/projects.ts` 维护（数组顺序即展示顺序；默认 **2 个**项目 `cpp-snake-game`、`my-blog`，**不含 StudyHub**；首页取前 `homeProjectCount` 个，默认 2；`/projects/` 展示全部）：

```ts
export interface Project {
  name: string;         // 项目名
  description: string;  // 一句话描述（1–2 句）
  repoUrl: string;      // GitHub 仓库地址，必须以 https://github.com/ 开头
  language?: string;    // 主要语言（可选，如 C++）
  tags?: string[];      // 关键词 / 主题标签（可选，仅展示，不链接到文章标签页）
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
```

- **默认 2 个项目**：`cpp-snake-game` 与 `my-blog`；**不放 StudyHub**（主人 2026-12-25 确认）。默认描述与 `tags` 关键词已从各自 README 提炼，`language` 仅 `cpp-snake-game` 填 `C++`。
- **加项目**：在 `PROJECTS` 数组里增加一条（`name`、`description`、`repoUrl` 必填；`language`、`tags` 可选），位置即展示顺序；只放公开的 GitHub 仓库。
- **删项目 / 隐藏**：删除对应条目即可；`PROJECTS = []` 时首页项目区整块隐藏、`/projects/` 显示「还没有添加项目。」。
- **改描述 / 调顺序**：直接编辑条目或移动数组位置；`tags` 在卡片上全部展示为不可点击小标签（可换行，375px 不溢出）。
- **校验**：`repoUrl` 必须以 `https://github.com/` 开头且为合法 URL，否则 `pnpm build` 会失败；卡片统一在新标签打开（`target="_blank" rel="noopener noreferrer"`）。

## 协作与提交规范

### 角色与流程

```text
主人 → pm（统一入口、派活、验收、合并）
         ├─ 策划者（architect）：docs/plan.md、README.md
         ├─ 美术策划（designer）：docs/design.md、docs/design-tokens.css
         └─ 执行者（builder）：feat/blog-v1 分支 / 独立 worktree 实现 → 构建 / 自查 → 里程碑提交并推送 → 汇报
               └─ designer 视觉验收 + pm 规划验收 → pm 合并 main 并推送 → compare / PR 链接给主人 →（另行授权）部署
```

- 执行者负责 `src/`、`public/`、`astro.config.mjs`、`package.json`、`tsconfig.json` 等实现文件；**不修改** `docs/plan.md`、`docs/design.md`、`docs/design-tokens.css` 与本地 `bots/` 模板。发现方案或视觉需要调整 → 先回报 pm，由对应负责人改文档。
- 每个任务对照 `docs/plan.md` 第 10 节的 DoD；完成后汇报：**做了什么 / 提交与推送（分支 + 提交哈希）/ 验证命令与结果 / 偏差与待确认**。
- **当前验收范围（v1.5）**：对照 `docs/plan.md` 1.3 成功标准与附录 A（只列作品集生效范围：首页 Hero → 简介摘要 → 项目、`/projects/`、`/about/`、404、深色模式、UI 与动效、SEO / 可访问性 / 性能）；构建产物只含 `/`、`/projects/`、`/about/`、`/404.html`（+ robots / favicon / `_astro/`），不含 `/posts/`、`/tags/`、`/archive/`、`/rss.xml`，页面无任何文章入口；暂停项（T2.1、T2.2、T2.4–T2.6、T3.1 与 Q3 / Q5 / Q6）不计入当前验收（恢复见 `docs/plan.md` 第 13 节）；`docs/design.md` v1.5 已按 plan 对齐（首页三块、导航 3 项、无文章界面、文章规范暂停待恢复）。v1.5 实现已部署（`a8f850a`，`RELEASE_ID=20261225-0107`）；合并 `main` 与正式验收在 pm 侧进行。
- 视觉问题由 designer 判定并给具体修改意见；规划 / 路由 / 字段问题由策划者判定。

### GitHub 协作流程

- **仓库**：<https://github.com/hjh20260630/my-blog>，`origin = git@github.com:hjh20260630/my-blog.git`；`main` 为稳定主线，初始提交 `faeaba9` 含 `.gitignore`、`README.md`、`docs/` 与 `bots/` 的历史记录（未改写历史）；`bots/` 已按主人决定移出当前仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，仅保留本地供 Orca 使用）。
- **开发分支与 worktree**：基础版开发在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）。执行者按里程碑（M1 / M1.5 / M2 / M3 批次）完成并自检后提交，然后推送分支：`git push -u origin feat/blog-v1`。
- **提交前自查**：`git status` 与 `git diff --staged` 核对改动范围；确认不含 `node_modules/`、`dist/`、`.astro/`、`.env`、`.env.*`、token / 密钥 / 隐私信息、日志或无关文件；`bots/` 已移出仓库并由 `.gitignore` 忽略，不纳入提交，执行者不改动本地 `bots/`。
- **验收与合并**：执行者推送分支后，由 pm（规划）+ designer（视觉）验收。验收通过后由 **pm** 合并 `main` 并 `git push origin main`（普通推送，不 force），再把 compare / PR 链接交给主人：`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。当前本机没有 `gh` CLI 且 GitHub 连接器未连接，暂不能由 CLI 建 PR，先用 compare 链接；具备条件时优先用 Pull Request。
- **合并 ≠ 部署**：合并到 `main` 只代表代码入库；M1.5 最小版已于 2026-12-25 上线（历史旧版，`http://123.56.119.236/`，commit `dea325e`）；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上现为 v1.5：作品集首页、`/projects/`、`/about/`、404，文章模块暂停、暂停路径由自定义 404 承接）；合并 `main` 与正式验收在 pm 侧进行；后续域名 / HTTPS / 备案（M4）仍需主人明确确认后按 `docs/plan.md` 第 11 节执行。

### 分支

- `main` 为稳定主线：**不直接推送 `main`（仅 pm 验收后合并推送）、不改写 `main` 历史、不 force push**。
- 执行者的开发分支使用小写 kebab-case（当前基础版为 `feat/blog-v1`）；后续任务从最新 `main` 建分支，一个任务一个分支：
  - `feat/<topic>` 新功能（如 `feat/post-detail`）
  - `fix/<topic>` 修复
  - `docs/<topic>` 文档
  - `chore/<topic>` 工程杂项
- 执行者在独立 worktree 中工作（由 pm 分配，位于仓库外的 Orca 工作区）；**合并到 `main` 由 pm 验收确认后执行**，执行者不自行合并、不直接推送 `main`。

### Commit 规范

- 采用 Conventional Commits 风格：`<type>: <简短摘要>`；type 可用 `feat`、`fix`、`docs`、`style`、`refactor`、`chore`、`build`、`test`；摘要可用中文，例如：
  - `feat: 完成文章详情页、目录与上一篇/下一篇`
  - `fix: 修复深色模式下代码块背景对比度`
  - `docs: 补充标签页路由验证记录`
- 一次提交只做一件事，不把无关文件打包进提交；提交前用 `git status` / `git diff --staged` 复核。
- **不要提交**：`node_modules/`、`dist/`、`.astro/`、`.output/`、`.env` / `.env.*`、日志、本地编辑器 / 系统文件；`bots/` 是本地 Orca Bot 模板，已移出仓库并由 `.gitignore` 忽略，不纳入提交，也不要在仓库中重新跟踪它（历史提交 `faeaba9` 中的记录未改写，本地 `bots/` 文件保持原样）。
- 不要提交任何密钥、密码、token、cookie 或隐私信息；示例配置用空值或占位符。

### 禁止事项

- 直接推送 `main`（pm 验收合并除外）、`git push --force`、重写 / 改写 `main` 历史、删除他人分支。
- 提交 `.env`、密钥、密码、token 或其他隐私信息。
- 直接操作服务器 / 域名 / DNS / 证书 / 防火墙；**部署与上线必须由主人明确确认**。
- 未经 pm 确认引入新的运行时依赖、付费服务、外部字体 CDN、统计 / 追踪脚本。
- 修改或删除本地 `bots/`（已移出仓库、由 `.gitignore` 忽略），或在仓库中重新跟踪它；修改其他角色的 `MEMORY.md`。

## 部署（M1.5 旧版已上线；v1.5 已部署；后续发布须主人明确确认）

- 方案见 `docs/plan.md` 第 11 节：本地 `pnpm build` → 产物上传到 ECS（Ubuntu 24.04，Nginx）的 release 目录 → `current` 软链切换 → Nginx 静态服务 + 自定义 404 + 缓存 / gzip；保留最近 release 支持回滚。
- **现状（历史旧版 + v1.5 已部署）**：M1.5 最小版已于 2026-12-25 上线 `http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`，旧版为首页「站长 + 简介 + 最近写作」、`/posts/`、`/posts/hello-world/`，作为历史）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/`、`/tags/`、`/archive/`、`/rss.xml` 返回自定义 404 页；合并 `main` 与正式验收在 pm 侧进行。
- **后续（域名 / HTTPS / 备案等）**：v1.5 已部署；合并 `main` 与正式验收（M2 / M3、T3.x）在 pm 侧进行；域名解析、HTTPS 与备案（M4 T4.2–T4.3）及后续更新发布须主人提供参数并明确确认；发布后仍只保留 `/`、`/projects/`、`/about/`、`/404.html`，文章相关路径由自定义 404 承接。
- 部署 / 更新发布涉及的所有占位符（ECS 公网 IP、SSH 用户、域名、HTTPS 方式、备案）与执行时机均须主人明确确认后另行安排；合并或推送到 GitHub `main` 不等于上线；线上现为 v1.5（文章模块暂停、暂停路径返回自定义 404），后续变更不自动执行。
