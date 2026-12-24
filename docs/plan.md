# my-blog 方案规划（基础版）

> **版本** 1.5（2026-12-25 修订；1.0–1.4 为 2026-12-24 / 2026-12-25）
> **维护者** 策划者（architect）。执行者按文档实现，不直接改本文件；需要调整时回报 pm，由策划者更新。
> **协作文档** 视觉与交互规范见 [`docs/design.md`](./design.md) 与 [`docs/design-tokens.css`](./design-tokens.css)（美术策划维护；`docs/design.md` v1.5 已按本文件对齐：首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停待恢复；项目 2 个；GitHub 入口 4 处（Hero、首页项目区、`/projects/`、关于页页首）；页眉页脚无 GitHub 入口、无 RSS；UI 与动效 / token 不变，详见 3.4）。
> **状态** 按主人 2026-12-25 最新指示（D10）修订：**文章模块暂时下线 / 暂停（待主人构思）**。当前站点只保留「个人作品集」：首页（个人 Hero → 个人简介摘要 → 项目）、`/projects/`、`/about/`、`/404.html`（+ 深色模式、响应式、UI 与动效）；不再显示任何文章 UI（首页「最近写作」已移除、导航无「文章」、无文章卡片 / 链接），不再生成文章公开路由（`/posts/`、`/posts/<slug>/`、`/tags/`、`/archive/`、`/rss.xml` 均不生成）；文章源文件、posts 最小 schema、`src/lib/posts.ts`、`PostCard.astro` 等保留在仓库作为「待恢复资产」（见第 13 节）。M1.5 最小版已于 2026-12-25 上线（`http://123.56.119.236/`，commit `dea325e`，旧版含文章入口，作为历史）；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404），合并 `main` 与正式验收在 pm 侧进行。

**两份文档的分工与冲突处理**

- 本文件负责：目标与范围、信息架构、路由、内容模型、数据规则、技术选型、目录与命名、组件契约、SEO / 可访问性 / 性能基线、里程碑与验收标准（DoD）、部署草案。
- `docs/design.md` 负责：视觉方向、设计 token、字体字号、栅格与间距、组件与页面视觉规范、响应式、交互与可访问性细节。
- 冲突时：**页面清单、路由、数据结构、技术约束以本文件为准；纯视觉与版式细节以 `docs/design.md` 为准**；无法自行判断时升级给 pm。

---

## 0. 定位与待确认的假设

### 0.1 主人已确认（2026-12-24；2026-12-25 更新见 D8–D10）

| 编号 | 决定 | 内容 | 影响面 |
|---|---|---|---|
| D1 | 站名 / 作者 / 简介 | 暂用占位默认：站名「我的博客」、作者「站长」、简介占位；主人暂未定稿 | `SITE.title` / `SITE.profile.name` / `SITE.description` |
| D2 | 定位与目标读者（2026-12-24；v1.4 已由 D8 / D9 更新） | **「一人简介」小项目 = 个人主页 + 博客**：主要写进简历给招聘方 / 同行看，也可以给朋友玩。首页要一眼看清「我是谁 + 一句话简介」，再展示最近文章；关于页是核心页面之一（一人简介、在做的事、联系入口）。文章保留（技术 + 生活随笔），但服务于个人展示，不是纯技术博客 | 全站文案、首页、关于页、数据模型 |
| D3 | 视觉气质 | 同意默认方向：编辑杂志感 / 纸张质感、暖纸底 + 陶土红、暖黑深色，先出一版；视觉细节由 `docs/design.md` 负责 | 全部视觉 |
| D4 | 域名 | 暂无；先用占位 site URL `https://example.com` | canonical、OG、RSS 绝对链接 |
| D5 | 标签 + 按年归档（2026-12-24；**v1.5 随文章模块暂停，见 D10**） | 原决定：保留；归档为导航独立页面（`/archive/`，按年份分组全部文章）；标签用于主题聚合（标签索引 `/tags/` + 标签页 `/tags/<tag>/`）。v1.5 起随文章模块暂停，不生成页面 | 内容模型、路由、导航 |
| D6 | 联系入口策略 | 字段可配置；未配置时整块隐藏，不显示占位、不编造账号 / 假链接 | `SITE.contact`、首页 CTA、关于页、页脚 |
| D7 | `bots/` 移出公开仓库（2026-12-24 主人决定） | `bots/` 不保留在公开仓库：执行 `git rm -r --cached bots`（只从 Git 索引移除，保留本地磁盘上的 `bots/` 供 Orca 使用）并在 `.gitignore` 追加 `bots/`；不改写历史、不 force push，初始提交 `faeaba9` 中仍留有 `bots/` 记录；当前及后续提交不再包含 `bots/` | 仓库内容、本地 Orca 模板、`.gitignore` |
| D8 | 定位调整为「个人简介为主 + GitHub 项目展示、文章为辅」（2026-12-25 主人指示） | 主人原话：「希望这个博客更多的是介绍我这个人，类似个人简介，然后可以把我 GitHub 上的项目通过超链接直接点击进入对应 GitHub 仓库，我不是主要发文章这些」。站点改为：**首页先介绍主人（姓名 / 一句话简介 / 简介摘要 / 技能或关注方向），紧接着展示 GitHub 项目（点击卡片直达仓库），文章退居次要**（保留文章列表 / 详情 / Markdown / 标签 / 归档 / RSS，但弱化入口与篇幅，首页「最近写作」最多 2 篇）；新增 `/projects/` 项目页；导航为 **首页 / 项目 / 文章 / 关于**（归档、标签保留为文章子页面，入口在 `/posts/` 页头与文章详情）；关于页保留为更详细的一人简介 | 全站定位、首页、导航、页面清单、内容模型、M2 任务与验收 |
| D9 | 2026-12-25 主人补充答复：**个人作品集展示网页（portfolio showcase）** | ① 定位更明确：介绍自己 + 展示作品（GitHub 项目），配上喜欢的 UI 与动效；文章继续保留但更次要。② 显示名继续占位「**站长**」；身份 / 一句话简介用「**26 届 · 数学与计算机**」（2026 届，数学与计算机专业）；其余简介内容用占位。③ 项目只展示 **2 个**：`cpp-snake-game` 与 `my-blog`，**不放 StudyHub**；默认描述与关键词从各自 README 提炼（见 4.3）。④ 动效政策：解除「无动效 / 无滚动动画」限制——**动效由 `docs/design.md` 规范**，尊重 `prefers-reduced-motion`，不得阻塞内容 / 影响可读性与性能，不自动播放音视频。⑤ 首页「最近写作」更次要：原采用最多 **2 篇**（`homeLatestCount: 2`），位于项目之后（v1.5 首页「最近写作」已整体移除，见 D10）。 | 定位、Hero 文案、项目数据、动效规范、首页文章区、验收与待确认问题 |
| D10 | 2026-12-25 主人最新指示：**暂时关闭文章界面（文章模块暂停，待主人构思）** | 主人原话：「这个可以把那个文章的界面关掉，我大概率不太需要……还有这个，先这样，后面等我构思一下」（指首页「最近写作」区与「查看全部文章」）。处置：**当前站点只保留个人作品集**——首页（Hero → 简介摘要 → 项目）、`/projects/`、`/about/`、`/404.html`；**不再显示任何文章 UI**（移除首页「最近写作」、「查看全部文章」入口、导航「文章」、文章卡片 / 链接；页脚移除 RSS 链接）；**不再生成文章公开路由**（`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml` 均不生成，Nginx 由自定义 404 承接）；**文章源文件与组件保留仓库作为「待恢复资产」**（`src/content/posts/hello-world.md`、posts 最小 schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro` 等）；标签、归档、RSS 一并标为暂停。恢复时机由主人构思后另行指示（见第 13 节） | 范围、信息架构、导航、首页、页脚、路由、组件 / 内容资产、任务与验收、待确认问题 |

**仓库与协作现状（2026-12-24，以 `git ls-files` 为准）**：远程 `origin = git@github.com:hjh20260630/my-blog.git`；本地 `main` 与 `origin/main` 在初始提交 `faeaba9`（chore: initial commit - blog plan, design docs and bot templates）同步，该历史提交仍包含 `.gitignore`、`README.md`、`docs/` 与 `bots/`（未改写历史）。**`bots/` 已按主人决定移出仓库**：从 Git 索引移除（`git rm -r --cached bots`），由 `.gitignore` 忽略，仅保留在本地供 Orca 使用；当前分支及后续提交不再跟踪 `bots/`。`.gitignore` 覆盖 `node_modules/`、`.pnpm-store/`、`dist/`、`.astro/`、`.output/`、`coverage/`、`.env`、`.env.*`、`*.log`、`.cache/`、`.turbo/`、`.vscode/`、`.idea/`、`.DS_Store`、`Thumbs.db`、`bots/`。GitHub 协作流程见 10.1 与 README「协作与提交规范」。

### 0.2 仍为假设（待主人确认）

| 编号 | 假设 | 当前取值 | 影响面 |
|---|---|---|---|
| A1 | 站点描述（SEO；恢复 RSS 时同时用于 RSS） | 「个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。」 | `SITE.description`、meta description（RSS 恢复后含 RSS） |
| A2 | 个人资料内容 | `profile.name`「站长」（占位）；`profile.headline`「**26 届 · 数学与计算机**」（2026 届，数学与计算机专业；主人已确认，身份 / 一句话简介）；`profile.bio` 2 段占位、`profile.focus` 3 个占位标签、`profile.github` = `https://github.com/hjh20260630`（是否展示待确认）；`doing` 1 条占位；`interests` 3 条占位 | 首页 Hero / 简介摘要、关于页 |
| A3 | 文章类型【暂停】 | 随文章模块暂停（保留在 posts schema 中备恢复）：可选 `category` 字段表达文章类型；当前不生成页面、不参与构建 | 内容模型（待恢复） |
| A4 | 深色模式默认 | 默认跟随系统；手动切换后记住选择 | 主题脚本 |
| A5 | 示例内容 | `src/content/posts/hello-world.md` 等示例文章随文章模块暂停，保留为待恢复资产（不生成页面）；当前仅占位关于页（`about.md`）用于验证 | 构建验证、验收（文章恢复时再启用示例验证） |
| A6 | 项目列表 | 默认 2 个公开仓库：`cpp-snake-game` 与 `my-blog`（**不放 StudyHub**）；默认描述与关键词从各自 README 提炼（见 4.3）；首页展示前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部 | 首页项目区、`/projects/`、`src/config/projects.ts` |
| A7 | 首页文章位置与数量【暂停 / 已移除】 | 首页不再展示「最近写作」；`homeLatestCount` 从 `SITE` 移除（原默认 2；恢复文章模块时按第 13 节恢复） | 首页、`SITE` 配置 |

**主人已确认的基础版需求（原始范围）**：首页、文章列表、文章详情（Markdown 写作）、关于页、404；深色模式、RSS、响应式（手机可读）；有个人风格和设计感、不模板化；静态站（Astro + Nginx 方向）。
**当前生效范围（2026-12-25 起，按 D8–D10）**：个人作品集展示网页（portfolio showcase）——首页（Hero → 简介摘要 → 项目）、`/projects/`、`/about/`、`/404.html`、深色模式、响应式、UI 与动效、SEO / 可访问性 / 性能；**文章列表、文章详情、标签、归档、RSS 全部暂停**（待主人构思，见第 13 节）。

---

## 1. 项目目标与非目标

### 1.1 目标

1. **个人作品集展示网页（portfolio showcase）**：主要给招聘方、同行看，也给朋友玩。访客打开首页 30 秒内看清「我是谁（`profile.name`）+ 身份 / 一句话简介（`profile.headline`）+ 简介摘要 / 关注方向」，并能一步进入关于页。
2. **GitHub 项目直达 + 喜欢的 UI 与动效**：首页紧接着展示 GitHub 项目（默认 `cpp-snake-game`、`my-blog` 两个；`ProjectCard` 整卡点击直达对应 GitHub 仓库，新标签打开）；`/projects/` 汇总全部项目并提供 GitHub 主页入口；项目用静态配置维护，不引入后端或第三方 API；UI 与动效由 `docs/design.md` 规范，让页面有个人风格与体验感。
3. **快、轻、可读、可访问**：纯静态 HTML；客户端 JS 仅主题切换 + 可选轻量原生动效脚本（无框架运行时）；动效尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能；手机优先可读；浅色 / 深色都舒适；有可用的 OG 卡片。
4. **依赖极少、可迁移、可验收**：运行时依赖只有 `astro`（与暂停保留的 `@astrojs/rss`，当前不生成 RSS）；纯文本内容 + 标准 frontmatter + TS 配置；每个里程碑都有可检查的 DoD（命令通过、产物存在、页面表现符合设计）。

> **文章模块暂停（2026-12-25，D10）**：原「文章为辅」目标（文章列表 / 详情 / 标签 / 归档 / RSS）随文章界面关闭而暂停，当前站点只做个人作品集（简介 + GitHub 项目）；恢复约定见第 13 节。

### 1.2 非目标（基础版明确不做）

- 评论、站内搜索、访问统计 / 分析、多语言（i18n）、用户登录、在线后台 / CMS、Newsletter。
- 【暂停】文章模块全量（文章列表 / 详情 / 标签 / 归档 / RSS、列表分页、全文输出 RSS）随 D10 暂停，当前不做；恢复时机由主人构思后另行指示（见第 13 节）；`sitemap.xml`、JSON-LD 结构化数据仍为后续不做。
- 构建期调用 GitHub API 自动同步项目数据（基础版用 `src/config/projects.ts` 静态配置；后续可选增强）。
- 前端框架运行时（React / Vue / Svelte）、客户端路由、SSR / 服务端渲染；重型动画 / 3D 库（GSAP、Three.js 等）除非主人明确要求并确认性能预算。
- 自动播放的音视频 / 背景音乐（动效允许，但以不打扰阅读、不影响性能为前提）。
- 搜索引擎主动提交、CDN、OSS 图床、CI/CD 自动部署、自动备份。
- 以上均放入「后续版本池」（见 12.2 Q10），不阻塞基础版。

### 1.3 成功标准

- [ ] 当前需求逐项可演示：首页（个人 Hero + 简介摘要 + 2 个 GitHub 项目）、`/projects/`、`/about/`、404、深色模式、UI 与动效、375px 手机可读；**不出现任何文章 UI**（首页无「最近写作」、导航无「文章」、无文章卡片 / 链接、页脚无 RSS），构建产物不含 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`。
- [ ] **30 秒走查（招聘方 / 同行视角）**：375px 首屏不滚动即可看到「我是谁（`profile.name` = 站长）+ 身份 / 一句话简介（`profile.headline` = 26 届 · 数学与计算机）+ GitHub 主页 / 关于我入口」；首屏之后依次是个人简介摘要（`profile.bio` + `profile.focus`）与 GitHub 项目卡片（默认 `cpp-snake-game`、`my-blog`）；点击任一项目卡片新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）；首页不出现文章区；未配置的联系入口 / GitHub 链接不出现空按钮或假链接。
- [ ] **UI 与动效（按更新后的 `docs/design.md`）**：页面有个人风格的 UI 与动效（Hero / 简介 / 项目卡片 / 滚动或入场动效等由 `design.md` 规范）；尊重 `prefers-reduced-motion`（reduce 时减弱或关闭非必要动效）；首屏内容不依赖动效出现，动效失败或无 JS 时内容与导航仍完整可用；不自动播放音视频；不造成闪烁或阅读干扰。
- [ ] **M1.5 最小版已上线（历史旧版）**：`http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`）为旧版（含首页「最近写作」、`/posts/` 与一篇文章）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5，只保留 `/`、`/projects/`、`/about/`、`/404.html`，文章相关路径由自定义 404 承接；合并 `main` 与正式验收在 pm 侧进行。
- [ ] `pnpm check` 与 `pnpm build` 零错误；`dist/` 只包含 9.4 节列出的当前入口（不含任何文章相关页面与 `/rss.xml`）。
- [ ] Lighthouse（移动端、`pnpm preview` 本地）首页、`/projects/` 与 `/about/`：Performance / Accessibility / Best Practices / SEO 均 ≥ 95（动效不拉低底线）。
- [ ] 客户端 JS：主题切换脚本 + 可选轻量动效脚本（原生 JS，无框架运行时；总 JS 目标 ≤ 10 KB gzip）；无第三方网络请求（字体、统计、CDN 均无）。
- [ ] 美术策划按 `docs/design.md` v1.5（首页三块、导航 3 项、无文章界面、文章规范暂停待恢复）第 11 节验收通过；pm 对照本文件验收通过。
- [ ] 理解并遵守限制：**部署 / 更新发布不执行**，直到主人明确确认（见第 11 节）；文章模块暂停期间不新增文章功能、不生成文章路由。

---

## 2. 用户与场景

- **招聘方 / 同行（主要访客）**：从简历或社交资料点进来，停留几十秒到几分钟。这是**个人作品集展示网页（portfolio showcase）**：先判断「这个人是谁、做过什么项目、如何联系」，最关心能否从项目卡片**直接点进 GitHub 仓库**；有兴趣再点「关于我」看更完整的简介。
- **朋友**：来逛作品集，看简介、GitHub 项目与近况（关于页「最近在做」）；当前站点**不显示任何文章界面**（文章模块暂停，待主人构思，见第 13 节）。
- **作者（主人）**：改 `src/config/site.ts` 更新个人资料与 GitHub 主页，改 `src/config/projects.ts` 增删项目 / 改描述 / 调顺序（默认 2 个：`cpp-snake-game`、`my-blog`），改 `src/content/pages/about.md` 写更完整的简介；`pnpm dev` 预览、`pnpm build` 产出静态文件后按部署流程手动发布。文章源文件与相关模块保留在仓库中作为「待恢复资产」（当前不生成页面、不出现在任何界面）。
- 【暂停】技术读者：原通过搜索、分享或 RSS 进入某篇文章、读正文与代码块、再点标签看同主题文章的路径随文章模块暂停（D10）。

| 场景 | 用户路径 | 涉及页面 |
|---|---|---|
| 招聘方 / 同行第一次打开 | 首页首屏看到「我是谁 + 一句话简介 + GitHub 主页 / 关于我」→ 紧接着看到个人简介摘要与项目卡片 → 点击项目卡片在新标签打开对应 GitHub 仓库 →（可选）点「关于我」看完整简介、最近在做与联系入口 | `/` → GitHub 仓库（外链）；`/` → `/about/`（→ `/about/#contact`） |
| 想看全部项目 | 首页项目区「查看全部项目 →」或导航「项目」→ 项目页列出全部项目 → 点卡片进 GitHub 仓库，或点「在 GitHub 看全部项目 ↗」进 GitHub 主页 | `/` → `/projects/` → GitHub（外链） |
| 朋友来逛 | 首页简介与项目 → 关于页（完整简介、最近在做、联系入口） | `/` → `/about/` |
| 手机 / 夜间浏览 | 375px 宽度单列浏览；默认跟随系统深色，或点按钮手动切换并记住 | 全站 |
| 访问失效链接（含旧文章地址） | 打开不存在的地址或已暂停的文章 / 标签 / 归档 / RSS 地址 → 404 提示与「回到首页 / 查看项目」两个出口 | `/404.html` |
| 【暂停】从分享 / 搜索进入一篇文章 | 原路径：直接打开文章页 → 读正文、看目录与代码块 → 点标签看同主题文章；当前不生成页面 | `/posts/<slug>/` → `/tags/<tag>/`（暂停，不生成） |
| 【暂停】看文章 / 按主题 / 按时间 | 原路径：首页「查看全部文章」或导航「文章」→ 文章列表 → 标签页或归档页；当前无入口、不生成页面 | `/posts/` → `/tags/`、`/tags/<tag>/`、`/archive/`（暂停，不生成） |
| 【暂停】订阅文章更新 | 原路径：页脚 RSS 链接或阅读器里输入站点地址自动发现 `/rss.xml`；当前页脚无 RSS 链接、不生成订阅源 | `/rss.xml`（暂停，不生成） |

**体验原则**：首页先回答「我是谁、做过什么项目」，并给出 GitHub 主页 / 关于我入口；项目卡片整卡可点、新标签直达 GitHub 仓库；个人简介与项目是当前站点的全部主体（文章模块暂停，界面不出现任何文章入口），配上喜欢的 UI 与动效（由 `docs/design.md` 规范，尊重 `prefers-reduced-motion`、不阻塞内容与可读性）；联系入口与 GitHub 链接未配置就不显示；无 JS 时内容与导航仍完整可用。

---

## 3. 信息架构与页面清单

### 3.1 站点地图

```text
/                       首页（个人 Hero → 个人简介摘要 → GitHub 项目）
├─ /projects/           项目列表（全部项目 + GitHub 主页入口）
├─ /about/              关于（更完整的一人简介、最近在做、联系）
├─ /robots.txt          抓取规则
└─ /404.html            404 页面（Nginx error_page 使用此静态文件；出口：回到首页 / 查看项目）
```

**暂停（不生成页面 / 路由，由自定义 404 承接，见第 13 节）**：`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`（文章模块暂停，D10）。

**主导航**（`SITE.nav`，3 项）：首页 `/`、项目 `/projects/`、关于 `/about/`（右侧主题切换；页眉 / 页脚均不设 GitHub 入口）。文章、标签、归档、RSS 不占主导航且当前不生成页面。

**URL 规范**

- 页面型 URL 一律以 `/` 结尾（`trailingSlash: 'always'`、`build.format: 'directory'`）；首页为 `/`。
- 带扩展名的端点不带尾斜杠：`/robots.txt`（Astro 6+ 规则）；`/rss.xml` 随文章模块暂停（恢复时保留该约定）。
- 站内链接统一写成规范形式（尾斜杠）；文章 / 标签链接函数（`getPostHref()`、`getTagHref()`）保留在 `src/lib/posts.ts` 待恢复，当前不被任何生效页面引用。
- 文章 slug 规则（小写英文 kebab-case）与标签 URL 段规则（标签展示名中文百分号编码）随文章模块暂停，见第 13 节。

### 3.2 路由与源文件对照表

| 页面 | 路由（构建产物） | 源文件 | 数据来源 |
|---|---|---|---|
| 首页 | `/` → `dist/index.html` | `src/pages/index.astro` | `SITE.profile`（`name` / `headline` / `bio` / `focus` / `github`）、`contactAvailable()`、`hasGithub()`；`getHomeProjects()`（`PROJECTS` 前 `homeProjectCount` 个） |
| 项目列表 | `/projects/` → `dist/projects/index.html` | `src/pages/projects/index.astro` | `getAllProjects()`（全部 `PROJECTS`）、`SITE.profile.github`（`hasGithub()`） |
| 关于 | `/about/` → `dist/about/index.html` | `src/pages/about.astro` | `getEntry('pages', 'about')` + `render()`；`SITE.profile`（含 `github` 链接）、`SITE.doing`、`SITE.interests`、`SITE.contact` |
| 404 | `/404.html` → `dist/404.html` | `src/pages/404.astro` | 静态文案（出口：回到首页 `/`、查看项目 `/projects/`） |
| 抓取规则 | `/robots.txt` → `dist/robots.txt` | `public/robots.txt` | 静态文件 |

**暂停（不生成，原路由文件需移出 `src/pages/` 保留待恢复；位置由执行者定，如 `src/parked/`，见第 13 节）**

| 原页面 | 原路由（当前不产出） | 原路由源文件 | 原数据来源（保留在 `src/lib/` 待恢复） |
|---|---|---|---|
| 文章列表 | `/posts/` | `posts/index.astro` | `getPublishedPosts()`（平铺倒序）、`getAllTags()` |
| 文章详情 | `/posts/<slug>/` | `posts/[id].astro` | `getCollection('posts')` + `render(post)`、`getAdjacentPosts()` |
| 标签索引 | `/tags/` | `tags/index.astro` | `getAllTags()` |
| 标签页 | `/tags/<tag>/` | `tags/[tag].astro` | `getAllTags()`、`getPostsByTag()`（平铺倒序） |
| 归档 | `/archive/` | `archive/index.astro` | `getArchive()`（按年分组全部文章） |
| RSS | `/rss.xml` | `rss.xml.ts` | `getPublishedPosts()`、`SITE`（文章订阅源） |

### 3.3 页面内容与交互

**全站外壳（`BaseLayout.astro`）**

- `<head>`：charset、viewport、title、description、canonical、Open Graph / Twitter（8.1）、`<meta name="color-scheme" content="light dark">`、浅 / 深 `theme-color`、主题初始化内联脚本（7.1）、全局样式；**不输出 RSS 自动发现**（`<link rel="alternate" type="application/rss+xml">` 随文章模块暂停，恢复时再加）。
- **页眉**（`SiteHeader.astro`）：站点标记（28×28 `M` 方框，按 design.md）+ 站名（链接 `/`）；主导航来自 `SITE.nav`，**3 项：首页 / 项目 / 关于**（无「文章」入口）；右侧主题切换按钮，**无 GitHub 入口**。当前栏目用 `aria-current="page"` + 非纯色提示：`/` 首页、`/projects/*` 项目、`/about/*` 关于。手机端按 design.md：单行标记 + 短站名，导航可换行或使用纯 CSS 折叠菜单，不依赖 hover，全部入口可点。
- **页脚**（`SiteFooter.astro`）：左侧 `© {startYear}–{当前年} {SITE.profile.name}`（同一年只显示一个年份）+ `footerNote`（默认「个人简介与项目」，可留空隐藏）；右侧已验证配置的联系入口（`SITE.contact.email` / `SITE.contact.social`，经 `ContactLinks` 渲染；未配置不渲染）；**无 RSS 链接、无 GitHub 入口**。
- **跳转链接**：「跳到正文」`href="#main"`，键盘首次 Tab 时可见并直达 `<main id="main">`。
- **UI 与动效**：由 `docs/design.md` v1.5 的 UI 与动效规范统一约束（可包含入场 / 滚动触发 / 悬停微交互 / Hero、简介摘要与项目卡片的区域动效等，体现个人风格与作品集质感）；必须尊重 `prefers-reduced-motion`（减弱或关闭非必要动效）、不阻塞内容渲染、不影响可读性与性能（首屏内容不依赖动效出现，JS 关闭或动效失败时内容仍完整可读）；不自动播放音视频；不使用全屏弹层。

**首页 `/`（个人作品集：简介 + GitHub 项目；无任何文章 UI）**

区块顺序固定为：**Hero → 个人简介摘要 → 项目**（v1.5 已移除「最近写作」区块与「查看全部文章」入口，D10）。UI 与动效按 `docs/design.md` v1.5 的规范执行（已对齐本文件 v1.5；尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能；首屏文字与入口在动效开始前即可读可用）。

- **个人 Hero**（`ProfileHero`，首屏，按 `docs/design.md` v1.5 首页）：
  - 顶部小行：站点标记 + 站名（`SITE.title`，不是 `h1`）；
  - `h1`：`SITE.profile.name`（我是谁，占位「站长」）；
  - 身份行（Hero 身份行 = `SITE.profile.headline`，当前「26 届 · 数学与计算机」——2026 届，数学与计算机专业）；
  - 入口：主按钮「关于我 →」`/about/`；「GitHub 主页 ↗」→ `SITE.profile.github`（仅 `hasGithub()` 为真时渲染，`target="_blank" rel="noopener noreferrer"`）；「联系」→ `/about/#contact` 仅 `contactAvailable()` 为真时渲染；未配置不显示、不留空位；
  - 不使用大图 / 头像占位 / 虚构数据；375px 首屏不滚动即可看到姓名、一句话简介与「关于我」/ GitHub 入口。
- **个人简介摘要**（`ProfileSummary`，`h2`「关于我」或「简介」+「更多 →」`/about/`）：
  - `SITE.profile.bio` 逐条渲染为段落 / 要点（默认 2 段占位，可多段，垂直排版，≤ 672px 阅读宽度）；
  - `SITE.profile.focus` 展示为**不可点击**的关注方向 / 技能标签（如 `C++`、`Web`；空数组隐藏）；
  - `bio` 与 `focus` 都为空时整块（含标题）隐藏；不虚构经历或技能。
- **项目**（`h2`「项目」+「查看全部项目 →」`/projects/` +「在 GitHub 看全部项目 ↗」`SITE.profile.github`，后者仅 `hasGithub()`）：
  - 用 `ProjectCard` 展示 `getHomeProjects()`（`PROJECTS` 前 `SITE.homeProjectCount` 个，默认 2；当前为 `cpp-snake-game`、`my-blog`），按 `PROJECTS` 数组顺序；
  - 每张卡片：项目名（标题）、`description`、`language`（若有）、`tags`（若有，不可点击胶囊）、「在 GitHub 查看 ↗」提示；**整卡是单个外链** `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`（无嵌套链接），点击在新标签打开对应 GitHub 仓库；可访问名称包含项目名并说明在新窗口打开；
  - `PROJECTS` 为空时整块（含标题与两个链接）隐藏；375px 单列可读、触控目标 ≥ 44×44px。
- **不再展示任何文章区**：首页无「最近写作」区块、无「查看全部文章」入口、无 `PostCard` / 文章链接 / 文章标签，也不展示「按主题阅读」主题区（`homeTopicCount` 已移除）；首页数据不读取 `posts` 集合，`homeLatestCount` 从 `SITE` 移除（恢复约定见第 13 节）。首页区块到项目区结束（项目区之后直接是页脚）。

**项目列表 `/projects/`**

- `h1`「项目」+ 副标题（示例文案：「写过的项目与练习，点击卡片直达 GitHub 仓库」；最终文案由 `design.md` 定）。
- 全部项目以 `ProjectCard` 列出（`getAllProjects()`，按 `PROJECTS` 顺序；默认 2 个：`cpp-snake-game`、`my-blog`；`headingLevel="h2"`）；卡片规则同首页（整卡外链、新标签打开、`target="_blank" rel="noopener noreferrer"`、无嵌套链接）；卡片可带由 `design.md` 规范的轻量动效（不阻塞内容、尊重 `prefers-reduced-motion`）。
- 「在 GitHub 看全部项目 ↗」→ `SITE.profile.github`（仅 `hasGithub()` 时显示；位置由 `design.md` 定，页首或页尾）。
- `PROJECTS` 为空时显示空状态「还没有添加项目。」；布局按 `design.md`（375px 单列、不横向溢出）。

**【暂停（不生成）】文章列表 `/posts/`**

> 随文章模块暂停（D10）：当前不生成页面、无任何入口；以下为待恢复规范（见第 13 节）。

- `h1`「文章」+ 副标题（design.md v1.4 文案：「最近写作」；恢复时按当时的 design.md 调整）。
- **文章子页面入口**：页头提供文字链接「按年归档 →」`/archive/` 与「全部标签 →」`/tags/`（归档 / 标签不占主导航，入口在这里与文章详情标签）。
- **筛选胶囊**（`FilterPills`）：`全部` + 全部标签，按 `getAllTags()` 排序；`全部` 当前（`aria-current="page"`，强调面样式）；标签胶囊链接到 `/tags/<tag>/`。这是**静态链接筛选**，不写客户端筛选 JS。
- **平铺倒序列表**（按 design.md：跨年的完整分组由归档页承担）：按 `pubDate` 倒序渲染全部已发布文章，不按年份分组；每条 `PostCard`（`headingLevel="h2"`：列表页没有年份分组标题，卡片标题紧跟 `h1` 不跳级），元信息用含年份的完整日期（避免跨年歧义；归档页组内才用短日期），复用文章列表条目样式（日期、可选类型、标题、摘要、最多 3 个标签）。
- **不分页**：列出全部已发布文章（个人博客文章数少；超过 30 篇再评估分页，见后续版本池）。
- 空状态：「还没有文章。」；有文章但无标签时只显示「全部」胶囊。

**【暂停（不生成）】标签索引 `/tags/`**

> 随文章模块暂停（D10）：当前不生成页面、无入口；以下为待恢复规范。

- `h1`「标签」；全部标签以描边胶囊（或普通列表）展示，每个显示篇数并链接到 `/tags/<tag>/`，按 `getAllTags()` 排序；不做词云或字号映射。
- 无标签时显示空状态「还没有标签。」。
- 入口：`/posts/` 页头「全部标签 →」、文章页标签、标签页顶部胶囊；不占主导航。

**【暂停（不生成）】标签页 `/tags/<tag>/`**

> 随文章模块暂停（D10）：当前不生成页面、无入口；以下为待恢复规范。

- 标题 `h1`「标签：<tag>」+ 匹配文章数（如「共 3 篇」）。
- 顶部复用 `FilterPills`（当前标签高亮）；下方复用文章列表的**平铺倒序列表**与 `PostCard`（`headingLevel="h2"`、含年份的完整日期），数据为 `getPostsByTag(posts, tag)`。
- 只生成已发布文章中出现过的标签页；未知标签无路由，由 404 承接；空标签不生成。

**【暂停（不生成）】归档 `/archive/`**

> 随文章模块暂停（D10）：当前不生成页面、无入口；以下为待恢复规范。

- 文章相关入口（不占主导航）：从 `/posts/` 页头「按年归档 →」进入；`h1`「归档」+ 副标题（design.md 文案：「按时间回看所有文章」）。
- 按年份倒序分组：年份 `h2`（格式 `2026 · 3 篇`，篇数只在实际有数据时显示）；组内按 `pubDate` 倒序，每条复用文章列表条目的日期、标题和标签样式：短日期 `MM 月 DD 日`、可选类型、标题链接（`PostCard`，`headingLevel="h3"`）、标签。
- 空状态：「还没有文章。」。

**【暂停（不生成）】文章详情 `/posts/[slug]/`**

> 随文章模块暂停（D10）：当前不生成页面、无入口；以下为待恢复规范。

- 顶部期号式元信息：`<category> · YYYY / MM`（无 `category` 时仅 `YYYY / MM`）。
- `h1` 标题；`description` 摘要（存在才显示）。
- 元信息行：发布日期（`<time datetime="YYYY-MM-DD">`）、更新日期（仅当 `updatedDate` 晚于 `pubDate`，显示「更新于 …」）、阅读时长（「约 N 分钟」）、标签（`TagList`，全部显示）。
- 正文 `<article class="prose">` 渲染 `<Content />`：标题、段落、列表、引用、表格（窄屏自身横向滚动）、图片（响应式、必须有 alt）、代码块（Shiki + design token，长行横向滚动）。
- **目录（TOC）**：取 `render(post)` 返回的 `headings` 中 `depth` 为 2 或 3 的项；**条目 ≥ 2 才显示**（否则不输出任何目录结构）；≥ 900px 时显示 220px 粘性侧栏（正文仍 ≤ 672px）；< 900px 收为原生 `<details><summary>目录</summary>…</details>` 放在正文前，默认不展开；标题设置 `scroll-margin-top` 防止锚点被粘性页眉遮挡。
- **上一篇 / 下一篇**：按 `pubDate` 倒序列表中，「上一篇」= 发布时间更早的一篇，「下一篇」= 发布时间更晚的一篇；无对应文章时隐藏该侧。
- 底部「相关标签」：本文全部标签（`TagList`）。
- 草稿 `draft: true` 不生成页面；`pnpm dev` 仍可预览（7.5 / 4.4）。

**关于 `/about/`（更完整的一人简介；首页已完成「介绍我 + 项目」主任务）**

数据来源：`src/content/pages/about.md`（一人简介长文）+ `SITE.profile`（我是谁、一句话简介、`github` 主页链接）+ `SITE.doing`（最近在做）+ `SITE.interests`（写作与兴趣，可选）+ `SITE.contact`（联系入口，可选）。信息顺序按 `design.md`：先自我介绍，再最近在做，再可选写作与兴趣，最后联系方式。关于页保留为深入了解入口，可链接回 `/projects/`（可选）。

- **页首**：`h1` 来自 `about.md` 的 `title`（默认「关于我」）；下方显示 `SITE.profile.name`（我是谁）+ `SITE.profile.headline`（一句话简介）；「GitHub 主页 ↗」→ `SITE.profile.github`（仅 `hasGithub()` 时显示，`target="_blank" rel="noopener noreferrer"`）；`updatedDate` 存在时显示。页首不设 RSS 或其他文章入口。
- **一人简介**：`about.md` 正文（`.prose`），写经历、关注方向、个人特点；由主人替换，占位文案明确标注可替换。
- **最近在做**：`h2`「最近在做」+ `DoingList` 渲染 `SITE.doing`（每项 `title` + `detail`；有 `href` 时标题为链接，外链加 `rel="noopener noreferrer"`）；`doing` 为空数组时**整块（含标题）隐藏**。
- **写作与兴趣（可选）**：`h2` + `SITE.interests` 列表（如「技术文章 · 生活记录 · 一点个人趣味」）；`interests` 为空数组时整块隐藏。
- **联系**（`h2`，区块 `id="contact"`）：`ContactLinks` 渲染 `SITE.contact.email`（`mailto:` 链接）与 `SITE.contact.social`（`{ label, href }`）；两者皆空时**整块（含标题与 `#contact` 锚点）隐藏**，不显示占位邮箱、不编造账号。首页「联系」按钮与页脚联系入口使用同一判定 `contactAvailable()`。
- 不虚构社交账号、技能进度条或大头像占位；个人照片仅在主人提供素材后加入（后续）。

**404 `/404.html`**

- `h1`「404」/ 大字错误编号、文案「这页没有找到。可能链接已移动，或地址写错了。」；两个出口按钮：回到首页（`/`）、查看项目（`/projects/`）。
- `noindex`；不放假搜索框；无需 JS；使用全站外壳。
- 本地验证：`pnpm preview` 后访问任意不存在的路径；生产由 Nginx `error_page 404 /404.html` 承接。

**【暂停（不生成）】RSS `/rss.xml`**

> 随文章模块暂停（D10）：当前不生成 `dist/rss.xml`，页脚与 `<head>` 均无 RSS 链接 / 自动发现；以下为待恢复规范（见 7.2）。

### 3.4 与 `docs/design.md` 的对齐结论

- **已对齐（v1.5）**：`docs/design.md` v1.5 已按本文件对齐：定位为个人作品集展示网页（portfolio showcase）；首页三块固定顺序 Hero → 个人简介摘要 → 项目（无「最近写作」）；导航 3 项（首页 / 项目 / 关于）+ 主题切换；无文章界面，文章列表 / 详情 / 标签 / 归档 / RSS 标为暂停待恢复；项目只展示 2 个（`cpp-snake-game`、`my-blog`，`homeProjectCount: 2`）；Hero 身份行即 `profile.headline`（「26 届 · 数学与计算机」）；**页眉与页脚均不设 GitHub 入口**；GitHub 入口位于 Hero、首页项目区、`/projects/` 与关于页页首（仅 `hasGithub()` 时显示，共 4 处）；页脚仅版权 + `footerNote` + 已配置的联系入口（无 RSS、无 GitHub 入口）；包含 UI 与动效规范（尊重 `prefers-reduced-motion` 降级、不阻塞内容、性能与 JS 预算约束；动效 / token 不变）。冲突时页面清单 / 路由 / 数据 / 技术约束以本文件为准，视觉排版以 `docs/design.md` v1.5 为准。
- **首页**：Hero（站点标记 + 站名 + `profile.name`「站长」+ `profile.headline`「26 届 · 数学与计算机」+ 关于我 / GitHub 主页（已配置）/ 联系（已配置））→ 个人简介摘要（`profile.bio` + `profile.focus`）→ 项目（`ProjectCard`，`getHomeProjects()` 默认 2 个：`cpp-snake-game`、`my-blog`；查看全部项目 / 在 GitHub 看全部项目）→ 页脚；**无「最近写作」区块、无任何文章卡片或链接**；无精选 / 置顶区，内容模型**不设** `featured` 字段；不放主题区（`homeTopicCount` 已移除，`homeLatestCount` 已从 `SITE` 移除）。
- **UI 与动效**：由 `docs/design.md` v1.5 的 UI 与动效规范约束个人风格的 UI 与动效；必须尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能（见 8.2 / 8.3）。
- **项目页**：`/projects/` 列出全部项目 + GitHub 主页链接；项目卡片新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）。
- **关于页**：保留为更完整的一人简介，由「页首（关于我 / 站长 / 一句话简介 / GitHub 主页链接）→ 一人简介（`about.md`）→ 最近在做（`SITE.doing`）→ 写作与兴趣（`SITE.interests`，可选）→ 联系（`SITE.contact`，可选）」组成；未配置的区块连同标题整体隐藏。
- **【暂停】文章**：v1.4 的 `/posts/`、标签页、归档与首页「最近写作」规范随 D10 暂停；当前不生成页面、不显示任何文章 UI，原规范保留在 3.3 标注暂停的小节与第 13 节。
- **【暂停】非分组列表的日期**：`/posts/`、标签页、首页文章区的含年份完整日期与归档页的短日期规则随文章模块暂停（仍由 `src/lib/format.ts` 保留待恢复）。
- **【暂停】文章类型**：`category` 可选字段保留在 posts schema 中备恢复（建议「技术 / 生活」），当前不参与构建与展示。
- **【暂停】文章详情的目录、阅读时长、上一篇 / 下一篇、相关标签**：对应数据规则保留在 4.4 与 `src/lib/posts.ts`，不引入额外依赖。
- **【暂停】列表筛选胶囊**：指向标签页的静态链接方案保留待恢复；当前不做客户端筛选 JS。
- 设计 token 以 `docs/design-tokens.css` 为唯一来源，直接并入 `src/styles/global.css`（7.1）；组件只引用语义变量。
- 断点、字号、间距、圆角、动效、焦点环、触控目标等数值一律引用 `docs/design.md` / `docs/design-tokens.css`，本文件不重复定义；v1.5 按已对齐的 `docs/design.md` v1.5 验收。

---

## 4. 内容模型

### 4.1 文章集合 `posts`【暂停 / 待恢复资产】

> **随文章模块暂停（D10）**：`src/content/posts/hello-world.md` 与以下 posts 最小 schema **保留在仓库作为「待恢复资产」**，不删文件、不删集合定义；当前不生成任何文章页面、不被导航 / 首页 / 页脚 / 构建入口引用；恢复约定见第 13 节。

- 目录：`src/content/posts/**/*.md`；loader：`glob({ pattern: '**/*.md', base: './src/content/posts' })`；`entry.id` = 相对路径去扩展名 = URL slug。
- Schema（`src/content.config.ts`，`z` 从 `astro/zod` 导入）：

```ts
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(1).max(80),
    description: z.string().max(200).optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().max(20).optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});
```

| 字段 | 类型 / 格式 | 必填 | 默认 | 用途与规则 |
|---|---|---|---|---|
| `title` | string，1–80 字符 | 是 | — | 文章标题；卡片、详情 `h1`、`<title>`、RSS |
| `description` | string，≤ 200 字符 | 否 | 自动摘要 | 卡片摘要、meta description、RSS description；建议 30–120 字 |
| `pubDate` | `YYYY-MM-DD` | 是 | — | 发布日；排序、归档、期号、`<time>`、RSS `pubDate` |
| `updatedDate` | `YYYY-MM-DD` | 否 | — | 更新日；仅晚于 `pubDate` 时显示「更新于」 |
| `category` | string，≤ 20 字符 | 否 | — | 文章类型，建议「技术 / 生活」；用于卡片与详情页期号式元信息；缺失则不显示类型 |
| `tags` | string[] | 否 | `[]` | 标签：展示名即 URL 段；保存时 trim、去空、去重；**禁止包含 `/`、`?`、`#`、`%` 及空白字符** |
| `draft` | boolean | 否 | `false` | 草稿：`pnpm dev` 可见；生产构建不生成页面，不进入列表 / RSS / 标签 / 归档 |
| `cover` | string（站内路径） | 否 | — | 封面 / 分享图，如 `/images/posts/<slug>/cover.webp` |
| `coverAlt` | string | 否（有 `cover` 时必填） | — | 封面替代文字；约定有 `cover` 必写 `coverAlt`（builder 可在 schema 用 `refine` 强制） |

### 4.2 页面集合 `pages`

- 目录：`src/content/pages/about.md`；loader：`glob({ pattern: '**/*.md', base: './src/content/pages' })`。

```ts
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().min(1).max(40),
    description: z.string().max(200).optional(),
    updatedDate: z.coerce.date().optional(),
  }),
});
```

- `about.md` frontmatter 示例：`title: 关于我`（默认）、`description: 站长的一人简介`、`updatedDate: 2026-12-24`；正文是「一人简介」长文（经历、关注方向、个人特点），用标准 Markdown 与 `.prose` 渲染。
- 「最近在做」「写作与兴趣」「联系入口」不写进 `about.md`，分别来自 `SITE.doing`、`SITE.interests`、`SITE.contact`（4.3），由关于页模板按 3.3 的顺序渲染；这样同一份资料可在页脚 / 首页复用，也能在未配置时整块隐藏。

### 4.3 站点、个人资料与项目配置（`src/config/site.ts`、`src/config/projects.ts`）

站点、个人资料与项目列表的唯一来源（占位值对应 D1、A1、A2、A6、A7、D4、D6）。`astro.config.mjs` 从 `site.ts` 导入 `SITE.url` 作为 `site`；页面与组件只从这两个文件与 `src/lib/projects.ts` 读数据，不在模板里硬编码项目或简介。

**`src/config/site.ts`**

```ts
export const SITE = {
  title: '我的博客',                         // 站名（占位）
  description: '个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。',
  url: 'https://example.com',               // 站点根地址（占位，无尾斜杠）
  lang: 'zh-CN',
  startYear: 2026,                          // 页脚版权起始年份
  profile: {
    name: '站长',                           // 我是谁（显示名；页脚版权 / 首页 Hero / 关于页）
    headline: '26 届 · 数学与计算机',          // 身份 / 一句话简介（首页 Hero / 关于页；主人已确认）
    bio: [                                  // 个人简介摘要（首页正文段落 / 要点；空数组则隐藏简介区块）
      '简介占位：第一段，介绍你的经历与关注方向。',
      '简介占位：第二段，写你在做的事或擅长的事。',
    ],
    focus: ['C++', 'Web', '工具'],           // 技能 / 关注方向关键词（首页不可点击标签；空数组隐藏）
    github: 'https://github.com/hjh20260630', // GitHub 主页（留空则隐藏所有 GitHub 链接与入口）
  },
  doing: [                                  // 最近在做（关于页；空数组则整块隐藏）
    { title: '正在做的事（占位）', detail: '当前项目、工作方向或正在探索的事，待主人替换。' },
  ],
  interests: ['技术文章', '生活记录', '一点个人趣味'], // 写作与兴趣（关于页，可选；空数组隐藏）
  contact: {
    email: '',                              // 留空则隐藏
    social: [] as { label: string; href: string }[], // 为空则隐藏；只放主人确认过的链接
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '项目', href: '/projects/' },
    { label: '关于', href: '/about/' },
  ],
  footerNote: '个人简介与项目',              // 页脚短语；留空则不显示
  homeProjectCount: 2,                      // 首页项目区最多项目数（/projects/ 始终展示全部）
} as const;
```

> **v1.5 变更**：`nav` 改为 3 项（移除「文章」`/posts/`）；`homeLatestCount` 从 `SITE` 移除（原默认 2，恢复文章模块时按第 13 节恢复）；其余字段不变。

| 字段 | 说明 |
|---|---|
| `title` / `description` | 站名、站点描述；用于页眉、`<title>`、meta description（RSS 恢复后同时用于 RSS；占位，待主人定稿） |
| `url` | 站点根地址（`https://` 开头、无尾斜杠）；用于 `site`、canonical、OG 绝对链接（RSS 恢复后同时用于 RSS） |
| `lang` | 页面语言（RSS 恢复后同时用于 `<language>`），默认 `zh-CN` |
| `startYear` | 页脚版权起始年份；当前年份在构建时用 `new Date().getUTCFullYear()` |
| `profile.name` | 「我是谁」显示名；首页 Hero `h1`、关于页页首、页脚版权；占位「站长」 |
| `profile.headline` | 身份 / 一句话简介；首页 Hero 与关于页页首；当前取值「26 届 · 数学与计算机」（2026 届，数学与计算机专业；主人已确认） |
| `profile.bio[]` | 个人简介摘要，按数组顺序逐条渲染为段落 / 要点（首页「个人简介摘要」）；建议 2–4 条、每条 1–2 句；空数组且 `focus` 也为空时首页简介区块整块隐藏 |
| `profile.focus[]` | 技能 / 关注方向关键词；首页展示为不可点击胶囊（非链接、非筛选）；空数组隐藏；不虚构技能 |
| `profile.github` | GitHub 主页 URL（默认 `https://github.com/hjh20260630`）；非空时 `hasGithub()` 为真，在首页 Hero、首页项目区、`/projects/`、关于页页首显示 GitHub 入口（新标签打开）；留空则全部隐藏 |
| `doing[]` | 「最近在做」列表：`{ title, detail, href? }`；关于页渲染，首页不展示；空数组时整块隐藏；当前 1 条占位 |
| `interests[]` | 「写作与兴趣」字符串列表；关于页渲染；空数组时整块隐藏 |
| `contact.email` / `contact.social[]` | 联系入口；任一非空时 `contactAvailable()` 为真（首页「联系」按钮、关于页联系区块、页脚联系入口才显示）；未配置时不显示、不编造；`social` 项为 `{ label, href }` |
| `nav` | 主导航数组 `{ label, href }`，固定 **3 项**（v1.5）：首页 `/`、项目 `/projects/`、关于 `/about/`（文章、归档、标签不占主导航且当前不生成页面） |
| `footerNote` | 页脚短语，默认「个人简介与项目」；留空隐藏 |
| `homeProjectCount` | 首页项目区最多项目数（默认 2）；`/projects/` 始终展示全部项目。`homeLatestCount` 已随文章模块暂停从 `SITE` 移除（原默认 2；恢复时加回，见第 13 节） |

**`src/config/projects.ts`（项目数据）**

```ts
export interface Project {
  name: string;         // 项目名（显示名）
  description: string;  // 一句话描述（1–2 句）
  repoUrl: string;      // GitHub 仓库地址，必须以 https://github.com/ 开头
  language?: string;    // 主要语言（可选，如 C++、Astro）
  tags?: string[];      // 关键词 / 主题标签（可选；仅展示，不链接到文章标签页）
}

// 数组顺序即展示顺序：首页取前 SITE.homeProjectCount 个，/projects/ 展示全部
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

| 字段 | 必填 | 说明 |
|---|---|---|
| `name` | 是 | 项目显示名（通常与 GitHub 仓库名一致） |
| `description` | 是 | 一句话描述（1–2 句）；默认数据从各自仓库 README 提炼 |
| `repoUrl` | 是 | GitHub 仓库地址；约定以 `https://github.com/` 开头，由 `getAllProjects()` 构建期校验，不合法则构建失败 |
| `language` | 否 | 主要语言，展示为卡片元信息（`cpp-snake-game` 为 `C++`；`my-blog` 暂不填） |
| `tags` | 否 | 关键词 / 主题标签，展示为不可点击胶囊（可换行）；与文章标签无关，不链接到 `/tags/`；默认数据从各自 README 提炼 |

- **展示顺序与数量**：`PROJECTS` 数组顺序即展示顺序；默认只展示 **2 个项目**（`cpp-snake-game`、`my-blog`；**不含 `StudyHub`**）；首页展示 `getHomeProjects()`（前 `SITE.homeProjectCount` 个，默认 2），`/projects/` 展示全部。
- **数据来源**：主人提供的 2 个公开 GitHub 仓库（`cpp-snake-game`、`my-blog`）；默认描述与关键词由 pm 从各自 README 提炼（2026-12-25）；不调用 GitHub API（见 ADR-013）。
- **标签展示**：`tags` 在卡片上全部展示为不可点击小标签（允许换行，375px 不溢出）；数量以 README 关键词为准（当前 `cpp-snake-game` 8 个、`my-blog` 7 个，视觉样式按 `docs/design.md` v1.5）。
- **外链安全属性**：所有项目链接与 GitHub 主页链接一律 `target="_blank" rel="noopener noreferrer"`，并在可访问名称或可见提示中说明前往 GitHub / 新窗口打开；不使用 iframe 内嵌。
- **增删项目**：只改 `src/config/projects.ts`（加 / 删条目、改描述、调整顺序）；`repoUrl` 必须指向公开仓库，不把私有仓库或非 GitHub 链接写进列表。

### 4.4 派生数据规则（`src/lib/posts.ts`、`src/lib/format.ts`、`src/lib/projects.ts`）

**当前生效规则（v1.5）**

| 规则 | 定义 |
|---|---|
| 联系入口可用性 | `contactAvailable()`：`SITE.contact.email` 去空白后非空，或 `SITE.contact.social.length > 0`，任一成立即为真；首页「联系」按钮、关于页「联系」区块（含 `#contact` 锚点）、页脚联系入口统一用该判定；为假时三处都不渲染。注意：`profile.github` 不计入 `contactAvailable()` |
| 项目数据 | `getAllProjects()`：返回 `PROJECTS` 原顺序；构建期校验每个 `repoUrl` 为 `https://github.com/` 开头的合法 URL，不合法则抛错使构建失败；`getHomeProjects()`：取 `PROJECTS` 前 `SITE.homeProjectCount`（默认 2）个；`PROJECTS` 为空时返回空数组（首页项目区整块隐藏，`/projects/` 显示空状态） |
| GitHub 入口可用性 | `hasGithub()`：`SITE.profile.github.trim()` 非空；为真时显示首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首 GitHub 链接（均 `target="_blank" rel="noopener noreferrer"`）；为假时全部隐藏，不留空位 |

**【暂停 / 待恢复】文章相关规则**（保留在 `src/lib/posts.ts`、`src/lib/format.ts` 中，当前不被任何生效页面引用；恢复时启用，见第 13 节）

| 规则 | 定义 |
|---|---|
| 已发布集合 | `getPublishedPosts()`：读取 `posts`；**生产构建**（`import.meta.env.PROD`）过滤 `draft !== true`，**开发模式**保留草稿预览；按 `pubDate` 降序；`pubDate` 相同按 `id` 升序，保证构建稳定 |
| 文章链接 | `getPostHref(post)` → `` `/posts/${post.id}/` `` |
| 标签聚合 | `getAllTags(posts)`：遍历已发布文章的 `tags`，trim、去空、去重计数；返回 `{ name, count }[]`，按 `count` 降序，再按 `name.localeCompare(name, 'zh-CN')` 升序 |
| 标签链接 | `getTagHref(tag)` → `` `/tags/${encodeURIComponent(tag)}/` ``；模板内一律用它生成 `href`；`getStaticPaths` 的 `params.tag` 用原始展示名 |
| 标签文章 | `getPostsByTag(posts, tag)`：已发布文章中含该标签的文章，保持倒序 |
| 摘要 | `getExcerpt(post, maxLength = 120)`：`description` 存在则直接用；否则从 `post.body` 去掉围栏代码块、图片、链接语法、标题 / 引用标记与 HTML 标签，压缩空白后取前 `maxLength` 字符，截断时补 `…` |
| 阅读时长 | `getReadingTime(body)`：CJK 字符数 ÷ 400 + 拉丁单词数 ÷ 200，`Math.ceil`，最小 1 分钟；显示为「约 N 分钟」 |
| 归档 | `getArchive(posts)`：按 `pubDate` 的 **UTC 年份**分组；年份降序；组内 `pubDate` 降序；返回 `{ year, posts }[]` |
| 上一篇 / 下一篇 | `getAdjacentPosts(posts, id)`：倒序列表中，`older` = 索引 +1（发布更早），`newer` = 索引 −1（发布更晚）；模板「上一篇」= `older`，「下一篇」= `newer`；不存在为 `null` |
| 日期格式化 | 一律按 UTC 取年月日，避免时区偏移：完整日期 `YYYY 年 MM 月 DD 日`；短日期 `MM 月 DD 日`；期号 `YYYY / MM`；`<time datetime="YYYY-MM-DD">` |

### 4.5 内容写作与图片约定（文章部分【暂停 / 待恢复】）

- 【暂停】**文件名即 slug**：`src/content/posts/<slug>.md`；`<slug>` 匹配 `^[a-z0-9]+(?:-[a-z0-9]+)*$`，2–60 字符，全小写英文 / 数字 / 连字符（中文标题用英文或拼音）。发布后不要改名（URL、RSS、外链会失效）。当前不生成文章页面，以下约定保留供恢复时使用。
- 【暂停】**图片**：放在 `public/images/posts/<slug>/`，Markdown 中用站内绝对路径引用：`![替代文字](/images/posts/<slug>/<name>.webp)`；建议宽 ≤ 1600px、单张 ≤ 300KB、优先 WebP / AVIF；**必须写 alt**；封面为同目录 `cover.webp`，配 `cover` + `coverAlt`。
- 【暂停】**草稿**：`draft: true`；注意 `public/` 下文件总会复制到 `dist/`，需要保密的草稿图片先不要放进 `public/`。
- **个人资料**：显示名、一句话简介、简介摘要（`bio` / `focus`）、GitHub 主页、最近在做、写作与兴趣、联系入口一律来自 `src/config/site.ts`（4.3）；关于页正文 `about.md` 里不要重复写联系方式，避免两处不一致。
- **项目列表**：增删项目、改描述 / 关键词、调整顺序只改 `src/config/projects.ts`；默认仅 2 个项目（`cpp-snake-game`、`my-blog`；不含 `StudyHub`），描述与关键词从各自 README 提炼；只列公开的 GitHub 仓库，`repoUrl` 用 `https://github.com/<owner>/<repo>`。
- **文章撰写步骤、frontmatter 示例与检查命令**【暂停】：保留在 `README.md`「文章模块暂停（待恢复）」一节供以后恢复参考（当前不生成页面）；项目维护见 `README.md`「如何修改项目列表」。恢复清单见第 13 节。

---

## 5. 目录结构与命名约定

### 5.1 目录结构（目标态）

```text
my-blog/
├─ .gitignore                     # 已存在：node_modules/、.pnpm-store/、dist/、.astro/、.output/、coverage/、.env*、*.log、.cache/、.turbo/、.vscode/、.idea/、.DS_Store、Thumbs.db，以及移出仓库后追加的 bots/
├─ .nvmrc                         # 24
├─ README.md                      # 开工文档（策划者维护）
├─ package.json                   # scripts、依赖、packageManager、engines
├─ pnpm-lock.yaml
├─ astro.config.mjs               # site 来自 SITE.url；trailingSlash、shiki、build 等
├─ tsconfig.json                  # extends "astro/tsconfigs/strict"
├─ docs/
│  ├─ plan.md                     # 本文件（策划者维护，v1.5）
│  ├─ design.md                   # 视觉与体验规范（美术策划维护；v1.5 已按本文件对齐：首页三块、导航 3 项、无文章界面、文章规范暂停待恢复）
│  └─ design-tokens.css           # 设计 token 源（美术策划维护；被 global.css 引入）
├─ AGENTS.md                      # 开工入口（一页）：必读文档、角色边界、验证命令、禁止事项（策划者维护）
├─ public/
│  ├─ favicon.svg                 # 站点图标（按 design 的 M 标记）
│  ├─ og-default.png              # 可选：默认分享图 1200×630；未提供不输出 og:image
│  ├─ robots.txt
│  └─ images/posts/<slug>/…       # 【暂停 / 待恢复】文章图片
├─ src/
│  ├─ config/
│  │  ├─ site.ts                  # 站点与个人资料唯一来源（4.3；nav 3 项、已移除 homeLatestCount）
│  │  └─ projects.ts              # GitHub 项目列表（name / description / repoUrl / language? / tags?；4.3）
│  ├─ content.config.ts           # pages schema（生效）+ posts 最小 schema（待恢复资产）
│  ├─ content/
│  │  ├─ posts/*.md               # 【暂停 / 待恢复资产】文章源文件（如 hello-world.md；不生成页面、不被引用）
│  │  └─ pages/about.md           # 关于页一人简介正文
│  ├─ lib/
│  │  ├─ posts.ts                 # 【暂停 / 待恢复资产】查询、排序、标签、归档、相邻文章、摘要、阅读时长
│  │  ├─ projects.ts              # 项目数据读取与校验（getAllProjects / getHomeProjects）
│  │  └─ format.ts                # 【暂停 / 待恢复资产】UTC 日期格式化
│  ├─ layouts/
│  │  └─ BaseLayout.astro         # html/head/body、skip link、页眉、页脚
│  ├─ components/
│  │  ├─ BaseHead.astro           # title/description/canonical/OG/主题脚本（无 RSS 自动发现）
│  │  ├─ SiteHeader.astro         # 3 项导航（首页 / 项目 / 关于）+ 主题切换
│  │  ├─ SiteFooter.astro         # 版权 + footerNote + 已配置联系入口（无 RSS）
│  │  ├─ ThemeToggle.astro        # 主题切换按钮 + 脚本（7.1）
│  │  ├─ ProfileHero.astro        # 首页个人 Hero：我是谁 + 一句话简介 + 关于我 / GitHub 主页 / 联系（3.3、4.3）
│  │  ├─ ProfileSummary.astro     # 首页个人简介摘要：profile.bio 段落 + profile.focus 标签（3.3、7.6）
│  │  ├─ ProjectCard.astro        # 项目卡片：整卡外链新标签打开 GitHub 仓库（3.3、7.6）
│  │  ├─ DoingList.astro          # 关于页「最近在做」列表（SITE.doing）
│  │  ├─ ContactLinks.astro       # 联系入口（关于页区块 / 页脚；SITE.contact）
│  │  ├─ PostCard.astro           # 【待恢复资产】文章条目（当前不被任何生效页面引用）
│  │  ├─ TagList.astro            # 【待恢复资产】文章标签胶囊（链接）
│  │  ├─ FilterPills.astro        # 【待恢复资产】列表页筛选胶囊（全部 + 各标签）
│  │  └─ TableOfContents.astro    # 【待恢复资产】文章目录（7.4）
│  ├─ pages/
│  │  ├─ index.astro              # 首页（Hero → 简介摘要 → 项目）
│  │  ├─ projects/index.astro     # /projects/ 全部项目 + GitHub 主页入口
│  │  ├─ about.astro              # /about/
│  │  └─ 404.astro                # /404.html
│  ├─ parked/                     # 【暂停 / 待恢复】从 src/pages/ 移出的文章路由源文件（不参与路由；也可用执行者确定的其他目录名）
│  │  ├─ posts/index.astro
│  │  ├─ posts/[id].astro
│  │  ├─ tags/index.astro
│  │  ├─ tags/[tag].astro
│  │  ├─ archive/index.astro
│  │  └─ rss.xml.ts
│  └─ styles/
│     ├─ global.css               # @import ../../docs/design-tokens.css + reset / base / .prose / 代码块 / 辅助类
│     └─ shiki-theme.json         # 【待恢复】Shiki 主题：scope → var(--color-code-*)（7.3；文章暂停时保留）
├─ bots/                          # 本地 Orca Bot 角色模板（10 个文件）；已从 Git 跟踪移除并由 .gitignore 忽略，仅保留在本地供 Orca 使用（历史提交 faeaba9 中仍有记录，未改写历史）
└─ dist/                          # 构建产物（gitignore）
```

> **v1.5 资产处置**：`src/pages/` 下只保留生效路由（`index.astro`、`projects/index.astro`、`about.astro`、`404.astro`）；原文章 / 标签 / 归档路由源文件（含 M1.5 已上线的 `/posts/`、`/posts/hello-world/` 对应文件）从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者决定），不参与路由。`src/content/posts/`、posts schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 均保留为「待恢复资产」，不删除、不被导航 / 首页 / 页脚引用。恢复约定见第 13 节。

### 5.2 命名约定

| 对象 | 约定 | 示例 |
|---|---|---|
| 页面 / 布局 / 组件 | PascalCase `.astro` | `BaseLayout.astro`、`ProjectCard.astro`（文章组件 `PostCard.astro` 保留待恢复） |
| 路由文件 | 小写 kebab；动态段用 `[id]`、`[tag]`（文章动态路由随模块暂停移出 `src/pages/`） | `src/pages/projects/index.astro`；待恢复示例 `src/parked/posts/[id].astro` |
| TS 模块 | camelCase `.ts`，具名导出 | `src/lib/projects.ts`、`getHomeProjects`（文章模块 `src/lib/posts.ts` 保留待恢复） |
| 文章文件【暂停】 | 小写 kebab `.md`，即 URL slug | `astro-blog-notes.md`（待恢复） |
| 图片 | 小写 kebab，按文章 slug 分目录 | `public/images/posts/astro-blog-notes/diagram.webp`（文章图片暂停） |
| CSS | 组件样式写在组件 `<style>`（scoped）；全局只有 `global.css`；颜色 / 字号 / 间距 / 圆角 / 动效一律引用设计 token，不写裸值 | `var(--color-accent)` |
| 导入 | 相对路径，不配置额外路径别名 | `import { SITE } from '../config/site'` |
| 语言 | 代码标识符英文；注释与文档中文；TS 严格模式，不用 `any` | — |

**不可改动**：`docs/design.md`、`docs/design-tokens.css` 由美术策划维护（`design.md` v1.5 已按本文件对齐，执行者不自行修改）；`bots/` 是本地 Orca Bot 模板（已移出仓库、由 `.gitignore` 忽略，仅保留在本地供 Orca 使用），不属于站点代码，执行者不改动本地 `bots/` 文件，也不在仓库中重新跟踪它；`docs/plan.md` 由策划者维护。执行者需要调整时先回报 pm。

---

## 6. 技术选型与理由

### 6.1 选型总表

| 层 | 选择 | 版本（写作时，以安装时最新 7.x 稳定版为准并锁定） | 说明 |
|---|---|---|---|
| 框架 | Astro 静态输出 | `astro ^7.5.3`（7.5.x） | `output: 'static'`（默认），不装适配器 |
| 内容 | Content Collections（Content Layer，`glob` loader）+ Zod | 随 Astro | `z` 来自 `astro/zod`；配置在 `src/content.config.ts`；`pages` 生效，`posts` 最小 schema 保留待恢复 |
| 语言 | TypeScript（strict） | `typescript ^6` | 见 6.3 的 peer 注意事项 |
| 样式 | 原生 CSS + `docs/design-tokens.css` + 组件 scoped style | 浏览器标准 | 不用 Tailwind / CSS-in-JS / UI 组件库 |
| 客户端 JS | 主题切换（head 内联初始化 + 小模块脚本）+ 可选轻量动效脚本（原生 JS / CSS 优先） | 原生 | 无框架运行时；总 JS 目标 ≤ 10 KB gzip |
| Markdown | Astro 内置（Astro 7 默认 Sätteri） | 随 Astro | 不装 remark / rehype 插件；当前用于 `about.md`（文章恢复后用于 posts） |
| 代码高亮【暂停 / 待恢复】 | Shiki（构建期） | 随 Astro | 自定义变量主题保留（7.3）；文章模块暂停期间无文章页可渲染 |
| RSS【暂停 / 待恢复】 | `@astrojs/rss` | `^4.0.20` | 保留依赖；当前不生成 `/rss.xml`、无页脚 / head 入口 |
| 类型检查 | `@astrojs/check` | `^0.9.12` | `pnpm check` → `astro check` |
| 包管理 | pnpm | 12.x（`packageManager: pnpm@12.5.1`） | 锁文件 `pnpm-lock.yaml` 入库 |
| Node.js | 24 LTS（最低 22.23.4） | `.nvmrc` = `24` | Astro 7.4.2+ 要求 Node ≥ 22.23.4 |
| 部署 | 本地构建 + 静态文件上传 ECS + Nginx | Ubuntu 24.04 | 见第 11 节（草案，不执行） |

### 6.2 关键决策与备选

**ADR-001 框架：Astro 7 静态输出 + 零框架运行时**

- 理由：站点是「个人作品集展示（个人简介 + GitHub 项目）」：个人资料用 `SITE` 集中配置、项目用 `PROJECTS` 静态配置、关于页长文用 Markdown（文章模块暂停，posts 与相关工具保留待恢复）；Astro 的 content collections 提供 schema 校验、类型提示与按文件生成路由；默认输出纯 HTML / CSS，客户端 JS 极少（主题切换 + 可选轻量动效），满足招聘方对加载速度与移动端的要求；RSS、代码高亮、404 都是可随时恢复的一等能力（当前保留配置与依赖）；静态产物可直接放到 Nginx，不需要 Node 常驻。
- 备选：
  - **SPA（Vite + React / Vue）**：首屏要下载并执行 JS，SEO 需额外预渲染，对个人简介 + 项目外链站没有收益 → 不选。
  - **Next.js / Nuxt 等重型框架**：SSR / 路由 / 数据层能力用不上，依赖与构建复杂度高，Node 运行时维护成本高 → 不选。
  - **Hugo / Hexo 等模板生成器**：Hugo 快但模板语言与前端工具链割裂；Hexo 插件生态偏旧；两者定制设计 token 与组件不如 Astro 直接 → 不选。
  - **现成主题**：与「有个人风格、不要模板化」冲突，改造现成主题的成本高于按设计稿自建 → 不选。
  - **纯手写 HTML + 脚本**：缺内容集合与类型校验，标签 / 归档 / RSS 都要手写 → 不选。

**ADR-002 样式：原生 CSS + 设计 token + 组件 scoped style**

- 理由：站点页面少、设计规范完整（`docs/design-tokens.css`），原生 CSS 变量足以表达浅 / 深主题；零额外依赖、零构建插件、CSS 体积可控；组件 scoped 样式避免命名冲突。
- 备选：Tailwind（引入一套工具类体系与设计规范重复、样式可读性差，需额外配置）、CSS-in-JS（引入运行时或构建依赖）、UI 组件库（视觉模板化且体积大）→ 均不选。

**ADR-003 内容：Markdown + Content Collections（`glob` loader）**

- 理由：纯文本可在任意编辑器写、可 diff、可迁移；Zod schema 在构建期拦截 frontmatter 错误；`entry.id` 即 slug，直接生成静态路由；关于页走 `pages` 集合，写作体验一致。**v1.5**：`pages`（`about.md`）继续生效；`posts` 最小 schema 与 `src/content/posts/hello-world.md` 保留为待恢复资产（见第 13 节）。
- 备选：MDX（基础版不需要组件嵌入，且依赖更重；后续需要时再加）、无头 CMS / 数据库（引入外部服务与成本，违背纯静态优先）、手工 `import.meta.glob`（缺 schema 校验）→ 不选。

**ADR-004 客户端 JS 最小化与动效边界（v1.4 更新）**

- 理由：基础交互只需主题切换与移动端菜单；主题用约 30 行原生脚本即可完成。主人希望「配上喜欢的 UI 与动效」——动效由 `docs/design.md` 规范，实现上**优先 CSS**（transition / animation / `@media (prefers-reduced-motion)`），需要脚本时只加少量原生 JS（不引入前端框架或重型动画库）；首屏内容不依赖动效出现，JS 关闭或动效失败时内容、导航与项目卡片仍完整可用（文章模块暂停，当前无文章界面）。
- 备选：引入岛屿框架 / 客户端路由（体积与复杂度不值）、GSAP / Three.js 等重型动画库（除非主人明确要求并确认性能预算）、客户端标签筛选（原静态标签页随文章模块暂停）→ 不选。

**ADR-005 深色模式：跟随系统 + 手动切换持久化**

- 详见 7.1。备选：纯 CSS `prefers-color-scheme` 零 JS（无法手动切换）、三态菜单（多一个控件与状态，design.md 只要求日 / 月切换按钮）→ 不选。

**ADR-006 RSS：`@astrojs/rss` 静态端点，摘要输出【暂停 / 待恢复】**

- 理由：官方包，几行代码即可读取同一套 `getPublishedPosts()`，自动生成合法 RSS；走 `context.site` 生成绝对链接；`trailingSlash` 默认与站点一致。**v1.5 随文章模块暂停**：保留依赖与实现约定（如 `rss.xml.ts` 已移入待恢复目录），当前不生成 `/rss.xml`、无页脚与 head 入口。
- 备选：手写 XML（无必要）、第三方插件（多依赖）、全文 RSS（要处理图片相对路径与 HTML 清理，基础版不做，列入后续）→ 不选。

**ADR-007 部署：本地构建 + release 目录 + symlink + Nginx**

- 理由：只有一台 ECS、更新频率低；本地构建简单可控；release 目录 + 软链切换可原子发布并秒级回滚；Windows 上用 `scp` / `tar` 不依赖 `rsync`。
- 备选：CI/CD 自动部署（后续版本）、Vercel / Netlify 等海外托管（访问速度与备案 / 账号成本待评估）、OSS + CDN（后续版本）、在 ECS 上直接 `git pull && build`（需在服务器装 Node 与依赖，维护成本高）→ 基础版不选。

**ADR-008 图片：`public/` 直出 + 标准 Markdown 图片【文章图片暂停 / 待恢复】**

- 理由：写法简单、路径稳定、零构建处理；个人博客图片量小，上传前手动压缩即可；避免 `src/assets` 与 content 相对路径带来的理解成本。当前文章模块暂停（`public/images/posts/` 约定保留待恢复）；关于页等若后续加图沿用 `public/` 直出与显式尺寸。
- 备选：Astro `<Image />` + `src/assets` 构建期优化（后续流量增长后可迁移）、图床 / OSS（后续）→ 基础版不选。
- 约束：显式尺寸 / `aspect-ratio` 防 CLS、非首屏 `loading="lazy" decoding="async"`、封面建议 ≤ 200KB。

**ADR-009 URL：目录式尾斜杠 + 文件名即 slug**

- 理由：静态托管最稳（每个页面一个 `index.html`），Nginx 无需 rewrite；`/posts/<slug>/` 不含日期，未来改日期不影响链接；slug 与文件名一致，写作时无需填额外字段。**v1.5**：生效页面 `/`、`/projects/`、`/about/`、`/404.html` 仍遵守目录式尾斜杠；文章路由 `/posts/<slug>/` 暂停，恢复时沿用该约定（slug 仍=文件名，不含日期）。
- 备选：`/YYYY/MM/slug/` 日期路径（迁移或改日期易断链）、`.html` 后缀（美观与迁移性差）→ 不选。

**ADR-010 代码高亮：构建期 Shiki + 设计 token 变量主题【暂停 / 待恢复】**

- 理由：零客户端 JS、首屏即有高亮、颜色随 `data-theme` 自动切换；满足 `design.md` 的语义代码色。**v1.5 随文章模块暂停**：`shiki-theme.json` 与配置保留待恢复，当前不渲染任何文章代码块。
- 备选：Prism（需额外样式体系）、客户端高亮库（增加 JS 与闪烁）、Expressive Code（额外依赖，功能过剩；复制按钮可在后续版本再加）→ 不选。

**ADR-011 列表筛选：静态标签页链接【暂停 / 待恢复】**

- 理由：`/posts/` 与 `/tags/<tag>/` 共用平铺倒序列表，胶囊即链接；无客户端筛选 JS、可被直接分享与抓取。**v1.5 随文章模块暂停**：`FilterPills`、`TagList` 与标签路由文件保留待恢复，当前不生成任何列表 / 标签页。
- 备选：客户端 JS 隐藏/显示条目（增加脚本、不可分享筛选状态、与标签页重复）→ 不选。

**ADR-012 包管理与运行时：pnpm + Node 24 LTS**

- 理由：当前环境已装 pnpm 12.5.1 / Node v24.21.0；pnpm 锁文件严格、安装快；`packageManager` 固定版本，避免多人环境漂移。
- 备选：npm（可接受但安装慢、锁文件较松）、yarn（多一套工具）→ 不选；不混用。

**ADR-013 个人作品集定位、项目展示与动效政策（v1.4，v1.5 暂停文章模块，2026-12-25）**

- 决策：站点定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效。项目数据用 `src/config/projects.ts` 静态数组手动维护（`name` / `description` / `repoUrl` / 可选 `language`、`tags`），默认仅 `cpp-snake-game`、`my-blog` 2 个项目（**不放 StudyHub**），描述与关键词从各自 README 提炼；首页展示前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部；项目卡片整卡外链，新标签直达 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）。**v1.5（D10）**：主人指示暂时关闭文章界面，文章模块整体暂停——首页不再展示「最近写作」，导航 3 项（首页 / 项目 / 关于），不生成 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 等路由，文章源文件、schema、工具与组件保留为待恢复资产（见第 13 节）。动效由 `docs/design.md` 规范（CSS 优先、必要的轻量原生 JS），尊重 `prefers-reduced-motion`，不阻塞内容、不影响可读性与性能，不自动播放音视频。
- 理由：主人明确「这个是个人作品集展示网页，介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动画，不主要发文章」；静态数组零依赖、离线可构建、顺序与文案完全可控；动效纳入设计规范与性能 / 可访问性底线，避免为动效牺牲加载与可读性。
- 备选：构建期调用 GitHub API 自动拉取仓库（需网络 / 可能限流与需 token，构建不稳定，且描述仍需人工润色 → 后续可选增强，基础版不选）；内嵌 GitHub 卡片 iframe / 第三方 widget（引入外部请求与样式不可控 → 不选）；用 Markdown 文件维护项目（结构校验弱、首页/项目页读取繁琐 → 不选）；重型动画库 / 全屏 WebGL（超出个人作品集需要、影响性能 → 除非主人明确要求并确认性能预算，不选）。

### 6.3 依赖清单与版本注意

```json
{
  "name": "my-blog",
  "private": true,
  "type": "module",
  "engines": { "node": ">=22.23.4" },
  "packageManager": "pnpm@12.5.1",
  "dependencies": {
    "astro": "^7.5.3",
    "@astrojs/rss": "^4.0.20"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.12",
    "typescript": "^6"
  }
}
```

- 安装命令（builder 在 T1.1 执行，以安装时最新兼容版本为准并锁定到 `pnpm-lock.yaml`）：

```bash
pnpm add astro@^7.5.3 @astrojs/rss@^4.0.20
pnpm add -D @astrojs/check@^0.9.12 typescript@^6
```

- **注意**：写作时 npm 上 `typescript` 最新已是 7.x，而 `@astrojs/check@0.9.x` 的 peer 只接受 `^5 || ^6`，因此固定 `typescript@^6`，不要盲目装 `typescript@latest`；安装后以 pnpm 的 peer 提示为准。
- `@astrojs/sitemap` 暂不安装：域名确定后再纳入（后续 P2）。

### 6.4 Astro 7 实现注意（避免旧教程差异）

- Rust 编译器更严格：未闭合标签直接构建失败；不合法的 HTML 嵌套（如 `<p>` 内放块级元素）不再被自动修正——模板必须写合法 HTML。
- `compressHTML` 默认 `'jsx'`：内联元素之间的空白可能被去掉；需要空格时显式写 `{" "}`。
- 默认 Markdown 处理器是 Sätteri：不安装 `@astrojs/markdown-remark`，不写 remark / rehype 插件；基础版不需要插件。
- 仅支持 Content Layer API：集合必须写 `loader`；旧的 `entry.slug` / `entry.render()` 已移除，使用 `entry.id` 与 `render(entry)`。
- `src/fetch.ts` 是保留文件名（高级路由）；本项目不创建该文件。
- 带扩展名的端点（`rss.xml`）不能带尾斜杠。
- 以 Astro 7 官方文档为准：<https://docs.astro.build/en/guides/upgrade-to/v7/>

---

## 7. 关键实现方案

### 7.1 深色模式与首屏防闪烁

与 `docs/design.md` 第 9 节、`docs/design-tokens.css` 对齐：

- **状态约定**：`<html data-theme="light">` 或 `data-theme="dark"` 表示用户手动选择；**无 `data-theme` 属性 = 跟随系统**（由 `design-tokens.css` 的 `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]):not([data-theme="dark"]) }` 提供深色 token）。
- **持久化**：`localStorage['theme']` 取值 `'light' | 'dark'`；无值 / 非法值 / 被清除 → 跟随系统。
- **首屏内联脚本**（`BaseHead.astro` 中，`is:inline`，放在样式与正文之前，避免先闪浅色再变深色）：

```html
<script is:inline>
  try {
    const t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

  脚本失败或无 JS 时不写 `data-theme`，CSS 系统偏好回退仍然生效。

- `<meta name="color-scheme" content="light dark">`；token 文件中 `:root` / `[data-theme="dark"]` 已声明对应的 `color-scheme`，表单控件与滚动条随主题变化。
- **`ThemeToggle.astro`**：
  - 标记：`<button type="button" class="theme-toggle" hidden aria-label="切换主题">` + 日 / 月 SVG 图标（图标 `aria-hidden="true"`）；视觉样式按 design.md（触控目标 ≥ 44×44px）。
  - 脚本（Astro `<script>`，打包为一个极小模块）：
    - 计算当前生效主题：`document.documentElement.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')`；
    - 点击：取反得到下一主题，写入 `document.documentElement.dataset.theme` 与 `localStorage.setItem('theme', next)`（try/catch），更新 `aria-label`（「切换到深色模式」/「切换到浅色模式」）、标题与图标显示状态；
    - 初始化后移除 `hidden`；监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件：仅在无 `data-theme`（跟随系统）时更新图标与 `aria-label`；
    - **无 JS**：无 `data-theme`，CSS 仍按系统偏好显示深 / 浅色，内容完整可用；按钮保持 `hidden`，不出现无效控件。
- 组件只引用语义变量（`--color-bg`、`--color-text`、`--color-accent`、`--color-focus` 等）；主题切换不写两套组件样式、不写主题专属覆盖样式（除必要的 `[data-theme="dark"]` 专属装饰由 design.md 规定外）。
- **验收**：系统深色下首次进入即深色且首帧不闪浅色；手动切换后刷新保持；清空 `localStorage` 后恢复跟随系统；无 JS 时跟随系统且无无效按钮；`prefers-reduced-motion` 下减弱或关闭非必要动效（主题切换等必要状态变化仍可用）；键盘可聚焦并触发，`aria-label` 描述切换目标。

### 7.2 RSS【暂停 / 待恢复】

> 随文章模块暂停（D10）：当前不生成 `/rss.xml`，页脚与 `<head>` 均无 RSS 入口；以下实现保留待恢复（`src/parked/rss.xml.ts`，恢复时移回 `src/pages/`）。

- 文件：`src/pages/rss.xml.ts`（原构建为 `dist/rss.xml`；v1.5 移出 `src/pages/` 保留为待恢复文件）。

```ts
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config/site';
import { getPublishedPosts, getExcerpt, getPostHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description ?? getExcerpt(post),
      link: getPostHref(post),
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
```

- 链接带尾斜杠（`@astrojs/rss` 默认行为，与站点 URL 规范一致）；`site` 在 `astro.config.mjs` 中为 `SITE.url`。
- 范围：全部已发布文章（倒序，草稿不计）；基础版输出**摘要**，不输出全文（避免相对图片 / 链接与 HTML 清理问题；全文 RSS 列入后续）。
- `<head>` 自动发现（`BaseHead.astro` 统一输出）：

```html
<link rel="alternate" type="application/rss+xml" title={SITE.title} href={new URL('rss.xml', Astro.site)} />
```

- 站内入口（待恢复）：页脚 RSS 链接（`/rss.xml`）；恢复时 RSS 与页脚链接同批验收（原 T3.1 恢复项），在此之前不得出现指向不存在地址的 RSS 链接或自动发现标签。
- **验收（恢复时）**：`pnpm build` 产出 `dist/rss.xml`；`pnpm preview` 访问 `/rss.xml` 返回合法 XML；标题、简介、`language` 正确；包含全部已发布文章，每项 `title` / `link`（绝对地址）/ `pubDate` / `description` 非空；草稿不出现；`<head>` 含自动发现标签；页脚链接可点。

### 7.3 代码高亮（Shiki + 设计 token）【暂停 / 待恢复】

> 随文章模块暂停（D10）：当前不渲染任何文章代码块；`shiki-theme.json` 与 `astro.config.mjs` 的 Shiki 配置保留待恢复。

- 目标：构建期高亮、零客户端 JS；语法色使用 `docs/design.md` 的 `--color-code*` token，浅 / 深自动切换。
- **首选实现**：`src/styles/shiki-theme.json` 定义自定义 Shiki 主题，token 颜色直接写 CSS 变量（Shiki 支持 `var(...)` 作为颜色值），在 `astro.config.mjs` 中引入：

```js
import shikiTheme from './src/styles/shiki-theme.json';
// defineConfig({ markdown: { shikiConfig: { theme: shikiTheme, wrap: false } } })
```

  作用域到 token 的映射建议：

| TextMate scope 类别 | 颜色变量 |
|---|---|
| 默认文本、标点、运算符 | `var(--color-code)` |
| 注释（comment, punctuation.definition.comment） | `var(--color-code-comment)` |
| 关键字、存储类型、控制流、标签名（keyword, storage, entity.name.tag） | `var(--color-code-keyword)` |
| 字符串（string, punctuation.definition.string） | `var(--color-code-string)` |
| 数字与内置常量（constant.numeric, constant.language） | `var(--color-code-number)` |
| 函数、方法、属性名（entity.name.function, support.function, variable.function） | `var(--color-code-function)` |

- `src/styles/global.css` 中的代码块容器按 design.md：背景 `var(--color-surface-muted)`、1px `var(--color-border)`、`border-radius: var(--radius-md)`、内距 `var(--space-4)`、字体 `var(--font-mono)` / 字号 `var(--text-code)` / 行高 `var(--leading-code)`、`overflow-x: auto`；行内代码用 `var(--color-code)` + 浅表面底。
- **备选**（若自定义变量颜色与当前 Astro 7 / Shiki 4 不兼容）：改用 Shiki 的 `css-variables` 变量主题或双主题（`github-light` / `github-dark`），在 `global.css` 中把 Shiki 输出的 CSS 变量映射到 `--color-code-*`。两种方案都以设计 token 为准；如实际效果与 `design.md` 有偏差，写入 builder 报告由 designer 验收。
- **验收**：含 `js` / `ts` / `astro` / `bash` / `json` / `html` 代码块的文章，在浅 / 深模式下关键字、字符串、注释、数字、函数颜色来自对应 token（DevTools 核对）；长行横向滚动不撑破页面；无 JS 时文本仍清晰可读。

### 7.4 目录（TOC）与标题锚点【暂停 / 待恢复】

> 随文章模块暂停（D10）：当前不生成文章详情页；`TableOfContents.astro` 保留待恢复，以下规范供恢复时使用。

- 来源：`const { Content, headings } = await render(post)`；过滤 `headings.filter((h) => h.depth === 2 || h.depth === 3)`。
- 阈值：**≥ 2 条才渲染**目录（不足 2 条时桌面侧栏与移动端 `<details>` 都不输出，避免空壳）。
- 布局（design.md）：≥ 900px 时文章两栏——正文 `max-width: var(--reading-max)`（672px），右侧 220px 目录粘性定位（顶部留出页眉高度 + 间距）；< 900px 时以原生 `<details><summary>目录</summary>…</details>` 放在正文前，默认不展开。
- 锚点：使用 Astro 为 Markdown 标题生成的 `id`，目录链接 `href="#<slug>"`；`.prose` 标题设置 `scroll-margin-top`（页眉高度 + 间距），避免锚点被粘性页眉遮挡。
- 不引入客户端滚动高亮脚本（后续可选）。
- **验收**：多级标题文章在 375 / 900 / 1280px 下符合 design；无 h2 / h3 或只有 1 个时无目录；`<details>` 与目录链接键盘可操作。

### 7.5 标签与列表筛选（静态方案）【暂停 / 待恢复】

> 随文章模块暂停（D10）：当前不生成 `/posts/`、`/tags/`、`/tags/<tag>/`，`FilterPills` / `TagList` 保留待恢复；中文标签 URL 验证随恢复任务再做。

- `/posts/` 与 `/tags/<tag>/` 共用「平铺倒序列表 + `FilterPills`」布局：胶囊 = `全部`（→ `/posts/`）+ 全部标签（→ `getTagHref(tag)`）；当前项 `aria-current="page"` + 强调面样式；不写客户端筛选 JS。
- `/tags/[tag].astro` 的 `getStaticPaths`：从 `getAllTags(await getPublishedPosts())` 生成，param 使用原始展示名 `{ params: { tag: name } }`；页面内用 `Astro.params.tag` 查询 `getPostsByTag()`。
- **中文标签 URL 验证（T2.5 第一步）**：确认 `pnpm build` 生成 `dist/tags/<tag>/index.html`，`pnpm preview` 下访问 `/tags/技术/` 与百分号编码形式均可用，站内链接（`getTagHref` → `/tags/%E6%8A%80%E6%9C%AF/`）可正常跳转；若 Astro 7 对非 ASCII 路由参数存在兼容问题，**停止该任务并回报 pm**（备选方案：标签增加 ASCII slug 字段，需先更新内容模型再实施）。
- 无标签：`/tags/` 显示空状态；列表页只显示「全部」；首页不再展示主题区（`homeTopicCount` 移除），不受影响。
- **验收**：全部标签索引 / 标签页可访问且篇数正确；草稿文章的标签不参与聚合；未知标签返回 404；空标签不生成页面。

### 7.6 组件清单与接口契约

| 组件 / 模块 | 职责 | Props / 接口（约定） |
|---|---|---|
| `src/layouts/BaseLayout.astro` | 页面骨架：`<BaseHead>`、skip link、`SiteHeader`、`<main id="main">`、`SiteFooter`、主题脚本槽位 | `title?: string`、`description?: string`、`image?: string`、`type?: 'website' \| 'article'`、`publishedTime?: Date`、`modifiedTime?: Date`、`noindex?: boolean`；默认 slot 为页面内容 |
| `src/components/BaseHead.astro` | `<head>` 内全部元信息与主题初始化脚本 | 同 `BaseLayout` 的 head 相关 props；title / description 规则见 8.1；canonical 由 `Astro.url.pathname` + `Astro.site` 生成 |
| `src/components/SiteHeader.astro` | 站点标记、站名、主导航（3 项：首页 / 项目 / 关于）、当前项高亮、主题切换；无文章入口、无 GitHub 入口 | 无 props；读 `SITE`；当前路径归属规则见 3.3 |
| `src/components/ThemeToggle.astro` | 主题切换按钮 + 脚本 | 无 props；行为见 7.1 |
| `src/components/SiteFooter.astro` | 版权（`profile.name`）、`footerNote`、已配置的联系入口（无 RSS 链接、无 GitHub 入口） | 无 props；读 `SITE`，联系入口经 `ContactLinks`（`inline`）并受 `contactAvailable()` 控制 |
| `src/components/ProfileHero.astro` | 首页个人 Hero：我是谁、一句话简介、入口按钮 | 无 props；读 `SITE.profile`、`SITE.title`、`contactAvailable()`、`hasGithub()`；`h1` = `profile.name`；`headline`；「关于我 →」`/about/`；「GitHub 主页 ↗」→ `profile.github` 仅 `hasGithub()` 为真时渲染（`target="_blank" rel="noopener noreferrer"`）；「联系」`/about/#contact` 仅 `contactAvailable()` 为真时渲染；未配置不留空位 |
| `src/components/ProfileSummary.astro` | 首页个人简介摘要：`profile.bio` 段落 / 要点 + `profile.focus` 不可点击标签 | 无 props（读 `SITE.profile.bio`、`SITE.profile.focus`）；两者皆空时不渲染；`bio` 每条渲染为 `<p>`（或列表项，按 design）；`focus` 为非交互 `<span>`/`<li>` 胶囊，不与文章标签混用链接样式 |
| `src/components/ProjectCard.astro` | 项目卡片：整卡外链新标签打开 GitHub 仓库 | `project: Project`；`headingLevel?: 'h2' \| 'h3'`（默认 `'h3'`；首页项目区 `h3`，`/projects/` `h2`）；整卡为单个 `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`（无嵌套链接，语言 / 标签为非交互文本），可访问名称含项目名 + 新窗口说明；展示 `name`、`description`、`language?`、`tags?`（全部展示为不可点击小标签，可换行）与「GitHub ↗」提示 |
| `src/components/DoingList.astro` | 关于页「最近在做」列表 | `items?: { title: string; detail: string; href?: string }[]`（默认 `SITE.doing`）；`href` 存在时标题为链接并带 `rel="noopener noreferrer"`（新窗口配 `target="_blank"`）；空数组不输出内容（由关于页隐藏整个区块） |
| `src/components/ContactLinks.astro` | 联系入口：邮箱 + 社交链接 | `variant?: 'full' \| 'inline'`（关于页 `full`，页脚 `inline`）；读 `SITE.contact`；`contactAvailable()` 为假时不渲染 |
| `src/components/PostCard.astro`【暂停 / 待恢复资产】 | 文章条目：元信息、标题链接、摘要、最多 3 个标签（v1.5 起不被任何生效页面引用） | `post: CollectionEntry<'posts'>`；`headingLevel?: 'h2' \| 'h3'`（默认 `'h3'`；原首页 / 归档用 `h3`，`/posts/` 与标签页用 `h2`）；`compact?: boolean`（归档等紧凑场景可选） |
| `src/components/TagList.astro`【暂停 / 待恢复资产】 | 文章标签胶囊列表（链接到标签页） | `tags: string[]`；`max?: number`（不传 = 全部） |
| `src/components/FilterPills.astro`【暂停 / 待恢复资产】 | 列表页筛选胶囊：全部 + 各标签 | `tags: { name: string; count: number }[]`；`current?: string`（省略 = 全部当前） |
| `src/components/TableOfContents.astro`【暂停 / 待恢复资产】 | 文章目录（桌面侧栏 + 移动端折叠） | `headings: { depth: number; slug: string; text: string }[]`；内部过滤 2 / 3 级并判断 ≥ 2 条 |
| `src/styles/global.css` | 引入 `docs/design-tokens.css`；reset、基础排版、`.prose`（关于正文；文章恢复后用于详情）、代码块容器（保留样式）、跳过链接、辅助类 | `.prose` 当前作用于关于页正文容器（文章详情恢复后再用于 `<Content />`） |

> 约定：组件内不重新定义 token 数值；生效页面只调用 `src/lib/projects.ts` 的 `getAllProjects` / `getHomeProjects` 与 `hasGithub()` / `contactAvailable()`，不各自写排序 / 过滤逻辑；`src/lib/posts.ts` 导出的函数名在 4.4 中固定，文章恢复时继续使用。

### 7.7 内链、外链与 404 约定

- 站内链接一律以 `/` 开头并遵守尾斜杠规范；生效内部链接只有 `/`、`/projects/`、`/about/`（及 `#main`、`#contact` 等锚点），`/projects/`、`/about/` 等静态路径统一带尾斜杠。文章 / 标签链接函数（`getPostHref()`、`getTagHref()`）保留待恢复，当前不被任何生效页面引用；不出现指向已暂停路由（`/posts/`、`/tags/`、`/archive/`、`/rss.xml`）的链接。
- 项目外链：由 `project.repoUrl` 渲染，统一 `target="_blank" rel="noopener noreferrer"`；卡片可访问名称包含项目名并提示在新窗口打开；`SITE.profile.github` 的 GitHub 主页链接同样属性；不内嵌 iframe。
- 其他外部链接（已配置的社交入口、`DoingList` 的 `href`）：统一 `rel="noopener noreferrer"`，需要新窗口时配 `target="_blank"`。
- 404 页面带 `noindex`，出口为「回到首页 `/`」与「查看项目 `/projects/`」；页眉页脚与外链照常可用；旧文章 / 标签 / 归档 / RSS 地址统一由自定义 404 承接（Nginx `error_page 404 /404.html`）。

---

## 8. SEO / 可访问性 / 性能基础项

### 8.1 SEO

| 项目 | 要求 | 验收方式 |
|---|---|---|
| `<title>` | 首页：`{SITE.title} — {SITE.description}`（过长则只用 `SITE.title`）；其他页面：`{页面标题} · {SITE.title}`；404：`404 · {SITE.title}`（【暂停】文章页 `{post.title} · {SITE.title}` 随文章模块暂停） | 构建后查看各页面 `<title>` |
| meta description | 页面 `description` 优先，否则 `SITE.description`；关于页用 `about.md` 的 `description`，缺失时用 `profile.headline`（【暂停】文章用 `data.description` / 自动摘要，≤ 160 字符） | 同上 |
| canonical | 每页输出绝对地址 `new URL(Astro.url.pathname, Astro.site)`；不带查询参数；404 不输出 canonical 并 `noindex` | 抽查各页 |
| Open Graph | `og:site_name`、`og:title`、`og:description`、`og:type`（生效页面均为 `website`）、`og:url`、`og:locale`（`zh_CN`）；`og:image`：`/og-default.png`（存在时）转绝对地址；【暂停】文章 `og:type="article"`、`article:published_time`、`article:modified_time` 与 `cover` 逻辑保留待恢复 | 查看 head |
| Twitter Card | `twitter:card` = `summary_large_image`（有图）或 `summary`；`twitter:title`、`twitter:description` | 查看 head |
| RSS 自动发现【暂停】 | v1.5 起**不输出** `<link rel="alternate" type="application/rss+xml">`（随文章模块暂停）；恢复时再加 | 查看 head（应无此标签） |
| robots | `public/robots.txt`：`User-agent: *`、`Allow: /`；域名确定后再加 `Sitemap:` 行并启用 `@astrojs/sitemap`（后续） | 访问 `/robots.txt` |
| 语义与语言 | `<html lang="zh-CN">`；每页唯一 `h1`；`header / nav / main / footer`（关于页正文用 `article` 亦可）；`<meta name="generator" content={Astro.generator}>`；`time[datetime]` 仅在有日期时输出 | 源码抽查 |
| theme-color | `<meta name="theme-color" media="(prefers-color-scheme: light)" content="#F7F4ED">` 与 dark `#1F201E`（与 token 一致） | 查看 head |
| 404 | `noindex`；不在站点地图 / 导航中出现 | 查看源码 |
| 外链 | 项目卡片、GitHub 主页与已配置社交链接带 `target="_blank" rel="noopener noreferrer"`（新窗口时），锚文本语义明确（项目名或动作文字，不裸写 URL）；首页 `<title>` / description 体现「个人简介 + 项目」定位 | 源码抽查 |

### 8.2 可访问性（基线 WCAG 2.1 AA）

| 项目 | 要求 | 验收方式 |
|---|---|---|
| 对比度 | 正文对其实际背景 ≥ 4.5:1；大字与 UI 边界 ≥ 3:1；浅 / 深两套均实测（design 负责色值，builder 抽查新增组合） | 对比度工具 / DevTools |
| 键盘 | 「跳到正文」为首个可聚焦元素；导航、项目卡片（整卡外链）、按钮、主题切换均可 Tab 到达并操作；`:focus-visible` 使用 `--color-focus`、2px、偏移 3px；不出现 `outline: none` 无替代；项目卡片 / GitHub 外链的焦点态清晰可见（【暂停】标签、`<details>`、目录、上下篇的键盘要求随文章恢复） | 纯键盘走查全站 |
| 主题切换 | 原生 `<button>`；`aria-label` 说明切换目标；图标 `aria-hidden="true"`；无 JS 时按钮 `hidden`；状态不只靠颜色或图标 | 源码 + 键盘 + 读屏名称检查 |
| 语义与地标 | `header / nav / main / footer`；`<nav aria-label="主导航">`；当前项 `aria-current="page"`；标题层级连贯（首页 `h1` 人名 → 简介 / 项目 `h2` → 项目卡片 `h3`；`/projects/` `h1` → 卡片 `h2`；关于页 `h1` → 区块 `h2`；404 `h1`；【暂停】原文章列表 / 标签页 `h1` → 卡片 `h2`、归档年 `h2` → 卡片 `h3` 随文章恢复） | 源码抽查 |
| 触控目标 | 导航项、按钮、主题切换、项目卡片（整卡链接）等交互元素 ≥ 44×44px（视觉不足时用外层 padding 扩展命中区；【暂停】文章标签胶囊随恢复） | 375px 手机模拟测量 |
| 图片与替代文本 | 正文图片 alt 必填（关于页等如有图片）；纯装饰图 `alt=""`；【暂停】文章封面 `coverAlt` 待恢复 | 抽查页面 |
| 滚动区域 | 正文表格等的横向滚动不导致整页横向滚动；必要时给滚动容器 `tabindex="0"` 与可访问名称（【暂停】代码块横向滚动随文章恢复） | 375px 实测 |
| 动效 | 由 `docs/design.md` 规范（允许展示性动效 / 微交互）；`prefers-reduced-motion: reduce` 时减弱或关闭非必要动效（tokens 动效时长可归零）；不自动播放音视频；不闪烁、不遮挡或干扰阅读；关键内容与入口不依赖动效出现（动效失败或 JS 关闭时仍可读可用） | DevTools 模拟 reduced-motion + 关闭 JS 走查 |
| 缩放与窄屏 | 文字缩放 200% 不截断；320px 宽度无页面级横向滚动（设计验证从 375px 起，额外覆盖 320px） | 浏览器缩放 / 设备模拟 |
| 空状态与错误 | 无项目有清楚说明（「还没有添加项目。」）；404 给两个出口（回到首页 / 查看项目）；`profile.bio` 与 `profile.focus` 均为空时隐藏简介区块（不留空壳或残缺标题）；未配置 GitHub / 联系入口时不出现空标题或假链接 | `PROJECTS = []` 时构建验证 + 手动清空配置验证 |

### 8.3 性能

| 项目 | 目标 / 要求 | 验收方式 |
|---|---|---|
| 渲染模式 | 全站静态预渲染，无 SSR、无边缘函数 | 产物检查 |
| 客户端 JS | 主题切换（head 内联初始化 + 小模块脚本，≈ 1–2 KB gzip）+ 可选轻量动效脚本（原生 JS，CSS 优先）；**总客户端 JS 目标 ≤ 10 KB gzip**（design.md 若需更多须先经 pm 确认并更新本表）；无框架运行时、无统计、无第三方域名请求 | `dist/_astro/*.js` 实际大小；Network 面板 |
| CSS | 单一入口 `global.css` + 组件 scoped 样式合并（含动效样式）；不引入未用样式库；记录首屏 CSS 体积（目标 ≤ 30 KB gzip） | 构建产物统计 |
| 字体 | 系统字体栈，零字体请求（design.md） | Network 面板 |
| 图片 | 显式 `width/height` 或 `aspect-ratio` 防 CLS；非首屏 `loading="lazy" decoding="async"`；正文图 ≤ 1600px 宽（【暂停】文章封面建议 ≤ 200KB；当前站点可无图片） | 抽查 + Lighthouse |
| 动画 | 动效优先 CSS（transform / opacity / transition / animation），需要脚本时用少量原生 JS 且不阻塞主线程；不引入 GSAP / Three.js 等重型动画库（除非主人明确要求并确认性能预算）；首屏内容首帧可见、不依赖动效出现；尊重 `prefers-reduced-motion` | 源码抽查 + Performance 面板 |
| Lighthouse | `pnpm preview` 移动端：首页、`/projects/` 与 `/about/` Performance / Accessibility / Best Practices / SEO 均 ≥ 95 | 保存分数截图或数值到完成报告 |
| 运行质量 | 无 console error / 404 资源；站内链接无死链（不出现指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接，`dist/` 不含这些路径） | 浏览器 console + 链接抽查 + 产物清单 |

---

## 9. 本地开发、构建与命令

### 9.1 环境要求

- **Node.js** ≥ 22.23.4（推荐 24 LTS；当前开发机 v24.21.0）；`.nvmrc` 写 `24`。
- **pnpm** 12.x（当前 12.5.1）；`package.json` 的 `packageManager` 固定 `pnpm@12.5.1`；不混用 npm / yarn，不提交其他 lockfile。
- Git；无需全局安装 Astro CLI（用 `pnpm` 脚本或 `pnpm astro`）。
- 首次工程初始化由 builder 在 T1.1 完成（见 6.3 安装命令）；之后任何人 clone 按 9.2 操作即可。

### 9.2 命令表

| 目的 | 命令 | 说明 |
|---|---|---|
| 安装依赖 | `pnpm install` | 使用 `pnpm-lock.yaml`；CI / 首次可加 `--frozen-lockfile` |
| 开发服务器 | `pnpm dev` | `http://localhost:4321/`；热更新；当前预览 `/`、`/projects/`、`/about/`、404（文章模块暂停，文章路由不注册） |
| 类型与内容校验 | `pnpm check` | `astro check`；校验 `.astro` / TS 与 content schema |
| 生产构建 | `pnpm build` | `astro check && astro build`；产物在 `dist/` |
| 预览构建产物 | `pnpm preview` | `http://localhost:4321/`；验证当前页面、404、尾斜杠；确认 `/posts/` 等文章路径不可访问、`dist/` 无文章路由产物 |
| 直接调用 Astro CLI | `pnpm astro -- <参数>` | 如 `pnpm astro sync` |

### 9.3 `package.json` 脚本约定

```json
{
  "scripts": {
    "dev": "astro dev",
    "check": "astro check",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "astro": "astro"
  }
}
```

（`name`、`private`、`type`、`engines`、`packageManager`、依赖见 6.3。）

### 9.4 构建产物预期

`dist/` 至少包含：

```text
dist/
├─ index.html                      # 首页（Hero → 简介摘要 → 项目）
├─ projects/index.html             # 全部项目 + GitHub 主页入口
├─ about/index.html                # 关于页
├─ 404.html                        # 自定义 404（Nginx error_page 承接旧文章地址与任意失效路径）
├─ robots.txt
├─ favicon.svg
├─ images/…                        # public/ 原样复制（如保留文章图片；当前可无）
└─ _astro/…                        # CSS 与轻量 JS（主题切换 + 可选动效）
```

**v1.5 不再产出**（文章模块暂停，D10）：`posts/index.html`、`posts/<slug>/index.html`、`tags/index.html`、`tags/<tag>/index.html`、`archive/index.html`、`rss.xml`。`pnpm build` 后必须核对 `dist/` 不含这些文件 / 目录；出现任一即视为未完成 v1.5 改造（路由源文件仍在 `src/pages/` 未移出，或存在残留）。

### 9.5 `astro.config.mjs` 约定（要点）

- `site: SITE.url`（从 `./src/config/site` 导入）；
- `output: 'static'`（默认，可写可不写）；
- `trailingSlash: 'always'`、`build: { format: 'directory' }`；
- `markdown: { shikiConfig: { theme: shikiTheme, wrap: false } }`（7.3；文章暂停期间保留配置，当前无文章代码块渲染）；
- 不配置 `base`、不装 integrations（RSS 为端点，不是 integration；v1.5 暂停 RSS，保留 `@astrojs/rss` 依赖待恢复）。

---

## 10. 分阶段里程碑与任务拆解

### 10.1 角色与流程

- **主人**：需求与最终确认（域名、站点信息、部署等）；部署（第 11 节，含 M1.5 首次上线与 M4 完整版发布）必须由主人另行明确确认。
- **pm**：统一入口；汇总待确认问题；按 DoD 验收（规划）+ 组织 designer 视觉验收；验收通过后合并 `main` 并推送；向主人汇报；协调文档与任务。
- **策划者（architect）**：维护 `docs/plan.md`、`README.md`（及根目录 `AGENTS.md` 入口）；评审实现是否偏离规划。
- **美术策划（designer）**：维护 `docs/design.md`、`docs/design-tokens.css`；实现后做视觉验收。
- **执行者（builder）**：在独立 worktree 中按文档实现（当前基础版分支 `feat/blog-v1`，独立 worktree 由 pm 分配），按里程碑提交并推送分支；报告「做了什么 / 提交与推送（分支 + 提交哈希）/ 验证命令与结果 / 偏差与待确认」。
- **变更规则**：实现中若发现方案不可行或需改路由 / 字段 / 依赖，先停手并回报 pm，由 pm 协调策划者更新本文件后再做；不擅自扩 scope。

**GitHub 协作流程（2026-12-24 定，仓库现状见 0.1）**

1. **仓库与主线**：`origin = git@github.com:hjh20260630/my-blog.git`；`main` 为稳定主线，初始提交 `faeaba9` 包含 `.gitignore`、`README.md`、`docs/` 与 `bots/` 的历史记录（未改写历史）；`bots/` 已按主人决定移出当前仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，仅保留本地供 Orca 使用）。**不直接推送 `main`、不 force push、不改写历史、不修改 `main` 已有提交**。
2. **开发分支与 worktree**：builder 在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）开发；每个里程碑（M1 / M1.5 / M2 / M3 的批次）完成并自检通过后提交，提交信息用 Conventional Commits（`<type>: <中文摘要>`，见 README），并把分支推送到远程：`git push -u origin feat/blog-v1`。
3. **提交前检查**：`git status` 与 `git diff --staged` 核对改动范围；**不提交** `node_modules/`、`dist/`、`.astro/`、`.env` / `.env.*`、token / 密钥 / 隐私信息、日志或无关文件；`bots/` 已移出仓库并由 `.gitignore` 忽略，不纳入提交，builder 不改动本地 `bots/`。
4. **验收与合并**：builder 推送后由 pm（规划）与 designer（视觉）验收。验收通过后由 **pm** 合并 `main` 并 `git push origin main`（普通推送，不 force）；随后给主人提交 compare / PR 链接：`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。当前本机无 `gh` CLI 且 GitHub 连接器未连接，暂不能由 CLI 建 PR，暂以 compare 链接交付；有条件时优先使用 Pull Request。
5. **合并 ≠ 部署**：合并到 `main` 只代表代码入库；部署（第 11 节）仍需主人明确确认后另行执行。

### 10.2 里程碑总览

| 阶段 | 目标 | 任务 | 出口条件 |
|---|---|---|---|
| M0 规划与视觉 | 方案、视觉、假设就绪 | T0.1–T0.3 | 两份文档评审通过；假设已确认或明确按假设推进；学习验收通过（10.2.1） |
| M1 骨架与外壳 | 工程可跑、可构建，有统一外壳 | T1.1–T1.3 | `pnpm check`、`pnpm build` 通过；占位页带页眉页脚；学习验收通过 |
| **M1.5 上线最小版**（已上线，历史旧版） | **第一个可公开访问的版本（ECS 公网 IP）** | T1.4–T1.6 | 首页、文章列表、一篇文章详情可访问；`http://<ECS_IP>/` 能打开（`<ECS_IP>` = `123.56.119.236`，2026-12-25 已上线，commit `dea325e`）；学习验收按 pm 记录。**后续：v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5），旧版说明保留为历史 |
| M2 个人作品集、项目与关于页（v1.5：文章模块暂停） | 个人作品集（简介 + GitHub 项目）完整页面：首页重构（Hero → 简介摘要 → 项目，移除文章区）、`/projects/`、`/about/`、404、导航 3 项、页脚无 RSS、深色模式、UI 与动效；停用文章界面与路由、保留待恢复资产 | T2.3、T2.7–T2.11（生效）；T2.1、T2.2、T2.4–T2.6 暂停 | `pnpm build` 只产出 `/`、`/projects/`、`/about/`、`/404.html`（+ robots / favicon / 可选图片 / CSS / JS）；首页顺序为 Hero → 简介摘要 → 项目、无任何文章 UI；导航 3 项；项目卡片直达 GitHub 仓库；完整内容、深色模式与动效（含 reduced-motion）符合 `docs/design.md` v1.5；待恢复资产保留；v1.5 实现已部署（`a8f850a`，`RELEASE_ID=20261225-0107`），正式验收与合并 `main` 在 pm 侧进行；学习验收通过 |
| M3 功能与质量 | SEO、可访问性、性能、视觉验收、合并推送（RSS 随文章暂停） | T3.2–T3.6（生效）；T3.1 暂停 | 第 8 节基线通过；构建产物不含文章路由与 RSS；designer 验收通过；pm 验收通过；学习验收通过 |
| M4 完整版发布与域名 | 完整版更新上线（含 v1.5 作品集首页、项目页、关于页；文章模块暂停）、域名、HTTPS、备案（需主人明确确认） | T4.1–T4.3 | 完整版经域名访问正常、回滚验证通过；`/posts/` 等暂停路径由自定义 404 承接；学习验收通过 |

**顺序原则**：M1.5 是第一个可公开访问的版本，只含最小垂直切片（工程初始化、站点外壳、首页、文章列表、一篇文章详情、本地构建、部署到 ECS 用公网 IP 打开）；**v1.5 当前生效范围只做个人作品集（文章模块暂停，文章列表 / 详情完整化 / 标签 / 归档 / RSS 不在 M2 / M3 交付）**；**深色模式、SEO 完善、Lighthouse 优化仍在 M2 / M3 交付**。任何部署 / 更新发布动作（含 M1.5 首次上线与 M4 更新）都必须先取得主人明确确认（第 11 节）。

**当前进度（2026-12-25）**：**v1.5 实现已部署**——`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`；`feat: park article UI and routes; 3-item nav (v1.5)`），已部署 `RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5（首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）。M1.5 最小版（`dea325e`，含首页「站长 + 简介 + 最近写作」、`/posts/`、`/posts/hello-world/`）为历史旧版。`docs/design.md` v1.5 已按本文件对齐（首页三块、导航 3 项、无文章界面、文章规范暂停待恢复）。**合并 `main` 与正式验收（M2 / M3、T3.x）在 pm 侧进行**；域名 / HTTPS / 备案等后续发布须主人确认（M4 T4.2–T4.3）。

### 10.2.1 学习验收（每个里程碑必做）

每个里程碑除技术 DoD 外，还必须通过学习验收：**主人能用自己的话讲清本阶段链路，并亲手完成一个小修改**，该里程碑才算通过（由 pm 在验收时陪同确认，结果记入验收结论）。

| 里程碑 | 主人应能讲清的链路 | 亲手完成的小修改（示例） |
|---|---|---|
| M0 | 「个人作品集（个人简介 + GitHub 项目；v1.5 文章模块暂停）」定位、页面清单，以及 `plan / design / README` 各管什么 | 在文档中改一处占位文案（如一句简介 / 一个项目描述）并说明会影响的页面 |
| M1 | `pnpm install → pnpm dev → pnpm check / build → dist/` 的本地链路与目录职责 | 改 `SITE.title` 或 `SITE.profile.name` 后重新 `pnpm build`，在本地看到变化 |
| M1.5 | 「本地 Markdown → `pnpm build` → `dist/` → 上传 ECS → Nginx 用公网 IP 访问」的首次上线链路（M1.5 旧版含文章，作为历史；v1.5 已部署） | 改一处首页文案或示例文章标题，本地构建后在 `http://<ECS_IP>/` 看到变化（重新发布须先获主人确认） |
| M2 | 「`SITE.profile` + `PROJECTS` → 首页（Hero → 简介摘要 → 项目）与 `/projects/` 项目卡片 → GitHub 仓库；`about.md` → 关于页；导航 3 项 / 页脚 / 404；文章源文件与组件作为待恢复资产隔离、不生成页面」链路，以及深色模式切换原理 | 在 `src/config/projects.ts` 增删一个项目或改一条 `profile.bio` / 项目描述并重新 `pnpm build`，看到首页与 `/projects/` 同步变化；改 `about.md` 看关于页正文变化；核对 `dist/` 无文章页面 |
| M3 | SEO 元信息、深色模式、可访问性与构建产物各自来自哪里；为什么 `dist/` 不含文章 / 标签 / 归档 / RSS | 改一处 `SITE` 资料或 `about.md` 内容后重新构建，核对页面与 `<meta>` 变化；跑一次 `pnpm check`、`pnpm build` |
| M4 | release 目录 → `current` 软链 → Nginx → 域名 / HTTPS 的上线链路与回滚方法 | 按第 11.4 节核对一次发布，或亲手执行一次软链回滚并恢复 |

### 10.3 任务清单

#### M0 规划与视觉

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T0.1 | 方案规划与开工文档 | 策划者 | pm 需求 | 产出 `docs/plan.md`、`README.md`。DoD：覆盖交接要求的全部章节；与 `docs/design.md` 的页面 / 字段 / 组件 / token 对齐；待确认问题列清；未改业务代码、未提交 git |
| T0.2 | 视觉规范与设计 token | designer | pm 需求 | 产出 `docs/design.md`、`docs/design-tokens.css`。DoD：覆盖全部页面与组件、浅 / 深 token、响应式与可访问性；页面清单与路由与 plan 一致（已交付，待 pm 评审） |
| T0.3 | 评审与假设确认 | pm | T0.1、T0.2 | 产出：评审结论 + 主人答复（2026-12-24 已答复定位等 5 项，见 0.1 / 12.2）及剩余问题的处理（按假设推进或继续确认）。DoD：决定记录并同步各角色（含 designer 同步 `design.md`、策划者同步本文件与 README）；未确认项明确标为假设；两文档口径一致 |

#### M1 骨架与外壳

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T1.1 | Astro 7 工程初始化 | builder | T0.3 | 产出：`package.json`、`pnpm-lock.yaml`、`astro.config.mjs`、`tsconfig.json`、`.nvmrc`、`public/robots.txt`、`public/favicon.svg`（`.gitignore` 已存在，本任务只核对并按需补充；开发在分支 `feat/blog-v1`、独立 worktree 由 pm 分配）。DoD：在现有仓库根目录初始化，**不覆盖 `README.md`、`docs/` 与本地 `bots/` 目录**；`pnpm install`、`pnpm check`、`pnpm build` 通过；`pnpm dev` 可打开占位首页；核对现有 `.gitignore` 已覆盖 `node_modules/`、`.pnpm-store/`、`dist/`、`.astro/`、`.output/`、`coverage/`、`.env`、`.env.*`、`*.log`、`.cache/`、`.turbo/`、`.vscode/`、`.idea/`、`.DS_Store`、`Thumbs.db`、`bots/`，缺项按需补充、不删除已有条目；`bots/` 为本地 Orca 模板（已移出 Git 跟踪并由 `.gitignore` 忽略），不修改本地 `bots/`、不把它重新加入 Git 跟踪 |
| T1.2 | 站点配置与全局样式基础 | builder | T1.1、T0.2 | 产出：`src/config/site.ts`（按 4.3）、`src/styles/global.css`（引入 `docs/design-tokens.css`；reset、基础排版、`.prose`、跳转链接、`:focus-visible`、`prefers-reduced-motion` 辅助）。DoD：不重复定义 token 数值；文字 / 背景 / 链接 / 焦点均引用语义变量；`pnpm build` 通过；designer 抽查 token 引用一致 |
| T1.3 | 全站外壳与基础 Head | builder | T1.1、T1.2 | 产出：`BaseLayout.astro`、`BaseHead.astro`（基础 title / description / canonical / lang / color-scheme meta）、`SiteHeader.astro`、`SiteFooter.astro`、skip link。DoD：页面套用外壳；页眉站名与导航按 `SITE.nav` 渲染（M1.5 前只显示已上线入口：首页 / 文章；v1.5 起固定 3 项：首页 / 项目 / 关于，见 T2.8 / T2.10 / T2.11）；页脚版权（`SITE.profile.name`）与已配置联系入口条件渲染（`contactAvailable()`）；「跳到正文」可见可跳转；375px 页眉与导航可用（可换行或纯 CSS 菜单，无 hover 依赖）；无 JS 时导航可用；`pnpm check`、`pnpm build` 通过 |

#### M1.5 上线最小版（首个可公开访问版本，部署须主人明确确认）

范围只含：工程初始化（M1 已完成）、站点外壳、首页、文章列表、一篇文章详情、本地构建通过、部署到 ECS 用公网 IP 能打开。**不含**：标签、归档、RSS、深色模式、SEO 完善、Lighthouse 优化、关于页、404。

**执行现状（2026-12-25）**：M1.5 首次上线已完成（历史旧版）——`http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，`feat/blog-v1` 原提交 `dea325e`；旧版首页「站长 + 简介 + 最近写作」+ `/posts/` + `/posts/hello-world/`）；T1.4–T1.6 视为已完成。后续 **v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，见 10.2 当前进度），线上现为 v1.5；M2 正式验收与合并 `main` 在 pm 侧进行。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T1.4 | 最小内容模型与文章详情页 | builder | T1.2、T1.3 | 产出：`src/content.config.ts` 的 `posts` 最小 schema（`title`、`description?`、`pubDate`、`draft`）、1 篇示例文章 `src/content/posts/hello-world.md`、`src/pages/posts/[id].astro`（标题、日期、正文 Markdown，`.prose` 基础样式）、`src/lib/posts.ts`（最小：已发布过滤 + 倒序）；`src/pages/posts/index.astro` 由 T1.5 交付。DoD：`pnpm check`、`pnpm build` 通过；`/posts/hello-world/` 正确渲染标题、日期与正文；`draft: true` 不出现在生产构建；TOC / 上下篇 / 相关标签 / Shiki 自定义主题 / 完整 schema 延后到 M2 |
| T1.5 | 最小首页、文章列表与导航收敛（历史任务） | builder | T1.3、T1.4 | 产出：`src/pages/index.astro`、`ProfileHero.astro`、`PostCard.astro`、`src/pages/posts/index.astro`。DoD：375px 首屏不滚动即可看清 `profile.name`（我是谁）+ `profile.headline`（一句话简介）；「关于我」「联系」按钮与「按主题阅读」区块在关于页 / 标签页上线前不显示（不留死链，M2 补齐）；最近 `SITE.homeLatestCount` 篇倒序（日期 + 标题 + 摘要）；`/posts/` 平铺倒序列出全部已发布文章（本阶段无筛选胶囊）；导航只显示已上线的「首页 / 文章」入口，无死链；空状态可用；`pnpm check`、`pnpm build`、`pnpm preview` 通过 |
| T1.6 | 首次上线到 ECS（公网 IP） | builder（需主人明确确认） | T1.5、主人确认（ECS 公网 IP、SSH 用户、安全组 80 放行与部署授权） | 产出：按第 11.2–11.3 节完成本地构建、上传 release 目录与 `current` 软链、Nginx 最小站点配置（`server_name <ECS_IP>`、`root /var/www/my-blog/current`、`try_files`；`error_page 404` 待 M2 的 404 页上线后启用）、首次上线验证记录。DoD：**主人明确确认后才执行任何服务器操作**；`http://<ECS_IP>/`、`/posts/`、`/posts/hello-world/` 返回 200 且样式正常；记录部署时间、提交哈希与 `<RELEASE_ID>`；域名 / HTTPS / 备案不在本任务内（归 M4） |

#### M2 个人作品集、项目与关于页（v1.5：文章模块暂停）

> **v1.5 生效任务**：T2.3、T2.7、T2.8、T2.9、T2.10、T2.11。标【暂停 / 待恢复】的任务（T2.1、T2.2、T2.4、T2.5、T2.6）随文章模块暂停，保留编号与原文供恢复时启用；**不计入当前 M2 出口与验收**，当前不得实施或生成对应页面。恢复约定见第 13 节。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T2.1 | 【暂停 / 待恢复】内容集合与数据工具（文章） | builder | T1.2、T1.4（在其最小 schema 上扩展） | 产出：`src/content.config.ts`（posts / pages，按 4.1 / 4.2）、`src/lib/posts.ts`、`src/lib/format.ts`、示例内容（3 篇已发布 + 1 篇草稿 + `src/content/pages/about.md`）。DoD：schema 校验生效；`pnpm check` 通过；4.4 全部规则实现（倒序稳定、草稿仅 PROD 过滤、标签聚合排序、归档分组、摘要 / 阅读时长、上下篇、UTC 日期）；示例覆盖代码块、图片、多标签、跨年，便于后续验证。**v1.5 注**：随文章模块暂停；其中 `pages` schema 与 `about.md` 由生效任务 T2.7 交付，`posts` 最小 schema 保留自 T1.4 |
| T2.2 | 【暂停 / 待恢复】文章详情页完整化（正文、代码块、目录、上下篇） | builder | T1.4、T2.1 | 产出：`src/pages/posts/[id].astro`（在 T1.4 最小详情页上扩展）、`TableOfContents.astro`、`.prose` 完整样式、`src/styles/shiki-theme.json` + `astro.config.mjs` 的 Shiki 配置。DoD：每篇已发布文章产出 `dist/posts/<slug>/index.html`，草稿不产出；期号元信息、标题、摘要、日期、更新日期、阅读时长、标签、正文均正确；代码块按 7.3（浅 / 深 token 色、长行横向滚动）；图片响应式且有 alt；目录按 7.4（≥ 2 项才显示；≥ 900px 粘性侧栏；< 900px `<details>` 默认收起）；上下篇按 4.4；相关标签；375px 无页面横向溢出；`pnpm check`、`pnpm build` 通过。**v1.5 注**：随文章模块暂停；现有文章详情文件移出 `src/pages/` 保留待恢复 |
| T2.3 | 首页重构（个人 Hero + 简介摘要 + 项目，无文章区）（v1.5） | builder | T1.5、T2.10 | 产出：`src/pages/index.astro`（在 T1.5 最小首页上按 v1.5 重构）、`ProfileHero.astro`（更新）、`ProfileSummary.astro`。DoD：区块顺序固定为 **Hero → 个人简介摘要 → 项目**，之后直接页脚；**移除「最近写作」区块、「查看全部文章」入口及任何文章卡片 / 链接 / 标签**，不读取 posts 集合、不依赖 `homeLatestCount`；375px 首屏不滚动即可看到「`profile.name` + `profile.headline` + 关于我 / GitHub 主页入口」；Hero 的「GitHub 主页 ↗」仅 `hasGithub()` 显示（`target="_blank" rel="noopener noreferrer"`）、「联系」仅 `contactAvailable()` 显示；简介摘要渲染 `profile.bio` 段落 + `profile.focus` 不可点击标签，两者皆空时整块隐藏；项目区用 `ProjectCard` 展示 `getHomeProjects()`（默认 2 个：`cpp-snake-game`、`my-blog`），含「查看全部项目 →」`/projects/` 与「在 GitHub 看全部项目 ↗」（仅 `hasGithub()`），`PROJECTS` 为空时整块隐藏；无「按主题阅读」主题区；布局与 UI / 动效符合 `docs/design.md` v1.5（尊重 `prefers-reduced-motion`、不阻塞内容、首屏内容不依赖动效出现）；浅 / 深模式正常；`pnpm check`、`pnpm build` 通过，`dist/index.html` 不含任何文章入口 |
| T2.4 | 【暂停 / 待恢复】文章列表页完整化（筛选胶囊与视觉） | builder | T1.5、T2.3 | 产出：`src/pages/posts/index.astro`（在 T1.5 最小列表上补齐）、`FilterPills.astro`。DoD：`h1`「文章」+ 副标题（文案按 `docs/design.md`）；页头提供「按年归档 →」`/archive/` 与「全部标签 →」`/tags/` 文字链接（归档、标签不占主导航）；筛选胶囊「全部」当前 + 各标签链接（当前项强调样式 + `aria-current`）；**平铺倒序列表**（不按年分组；卡片标题 `h2`、含年份的完整日期）；无标签时只有「全部」；空状态；不分页列出全部；无客户端筛选 JS；375 / 900 / 1280px 符合 `design.md`。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.5 | 【暂停 / 待恢复】标签索引与标签页 | builder | T2.4 | 产出：`src/pages/tags/index.astro`、`src/pages/tags/[tag].astro`。DoD：**先完成 7.5 的中文标签 URL 验证**；`/tags/` 列出全部标签 + 篇数 + 链接，无标签显示空状态；每个标签产出 `/tags/<tag>/index.html`，标题「标签：<tag>」+ 篇数 + 复用平铺倒序列表（卡片标题 `h2`、完整日期）与筛选胶囊（当前标签高亮）；未知标签返回 404；草稿不参与聚合。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.6 | 【暂停 / 待恢复】归档页 `/archive/` | builder | T2.1 | 产出：`src/pages/archive/index.astro`。DoD：文章相关入口（不占主导航；入口为 `/posts/` 页头「按年归档 →」）；`h1`「归档」+ 副标题「按时间回看所有文章」；按年倒序分组，年份 `h2`（`2026 · 3 篇`，篇数有数据才显示）；组内倒序（短日期 `MM 月 DD 日` + 可选类型 + 标题链接 `h3` + 标签）；空状态；链接指向文章详情；布局符合 `design.md`。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.7 | 关于页 `/about/`（更完整的一人简介） | builder | T1.2、T1.4、T2.3 | 产出：`src/content.config.ts` 增加 `pages` 集合 schema（保留 posts 最小 schema 待恢复）、`src/content/pages/about.md`（占位文案）、`src/pages/about.astro`、`DoingList.astro`、`ContactLinks.astro`。DoD：页首 `h1`（`about.md` 的 `title`，默认「关于我」）+ `profile.name` + `profile.headline` + 「GitHub 主页 ↗」（仅 `hasGithub()`，新标签打开）+ `updatedDate`（有则显示）；正文 `.prose` 渲染一人简介；「最近在做」按 `SITE.doing` 渲染（`title` + `detail`，`href` 可选，外链带 `rel="noopener noreferrer"`），空数组整块隐藏；「写作与兴趣」按 `SITE.interests` 渲染，空数组整块隐藏；「联系」（`id="contact"`）仅 `contactAvailable()` 为真时显示 `mailto:` 邮箱与社交链接，未配置整块隐藏且不留空标题，不编造账号；信息顺序为 页首 → 一人简介 → 最近在做 → 写作与兴趣 → 联系；无任何文章 / 标签 / RSS 入口；布局符合 `design.md` |
| T2.8 | 404 页面与导航 3 项（v1.5） | builder | T2.7、T2.10 | 产出：`src/pages/404.astro`；导航按 `SITE.nav` 渲染为 **3 项（首页 / 项目 / 关于）**（`SITE.nav` 在 T2.10 更新）；Nginx `error_page 404 /404.html` 在下次发布时启用。DoD：`dist/404.html` 生成；`h1`「404」、文案「这页没有找到。可能链接已移动，或地址写错了。」、回到首页 `/` 与查看项目 `/projects/` 两个出口；`noindex`；使用全站外壳且无死链；`pnpm preview` 访问不存在路径显示 404 页；导航 3 项（首页 / 项目 / 关于）与当前路径 `aria-current` 正确（`/` 首页、`/projects/*` 项目、`/about/*` 关于；无「文章」项）；首页「关于我」入口可跳转 `/about/`、项目卡片可跳转 GitHub；页面中不出现指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接 |
| T2.9 | 深色模式与主题切换 | builder | T1.2、T1.3 | 产出：`BaseHead.astro` 内联主题脚本、`ThemeToggle.astro`、`<meta name="color-scheme" content="light dark">`。DoD：按 7.1 验收项全部通过：系统深色首帧不闪、手动切换持久化、清存储恢复跟随、无 JS 按钮隐藏且跟随系统、`aria-label` 描述切换目标、键盘可操作、`prefers-reduced-motion` 生效；`pnpm check`、`pnpm build` 通过 |
| T2.10 | 项目数据、SITE 资料扩展与 `/projects/` 项目页（v1.4 / v1.5） | builder | T1.2、T1.3、T1.5 | 产出：`src/config/projects.ts`（`Project` 类型 + 2 个示例项目 `cpp-snake-game`、`my-blog`，含 README 提炼的描述与 `tags` 关键词，不含 StudyHub，按 4.3）、`src/lib/projects.ts`（`getAllProjects()` 含 `repoUrl` 校验、`getHomeProjects()`）、`src/config/site.ts` 更新（`profile.headline`「26 届 · 数学与计算机」/ `profile.bio` / `profile.focus` / `profile.github`、**`nav` 3 项：首页 `/`、项目 `/projects/`、关于 `/about/`**、`footerNote`「个人简介与项目」、`homeProjectCount: 2`；**不含 `homeLatestCount`**，移除 `homeTopicCount`）、`ProjectCard.astro`、`src/pages/projects/index.astro`。DoD：`/projects/` 产出 `dist/projects/index.html`，`h1`「项目」+ 副标题，按 `PROJECTS` 顺序用 `ProjectCard`（`h2`）列出全部 2 个示例项目；**每张卡片整卡为单个外链** `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`，点击在新标签打开对应 GitHub 仓库，无嵌套链接，语言 / 标签展示为不可点击文本；`hasGithub()` 为真时显示「在 GitHub 看全部项目 ↗」→ `profile.github`；`PROJECTS = []` 时显示空状态「还没有添加项目。」；非法 `repoUrl`（非 `https://github.com/`）使构建失败；375px 单列可读、无横向溢出；`pnpm check`、`pnpm build` 通过 |
| T2.11 | 关闭文章界面、停用文章路由与保留待恢复资产（v1.5，D10） | builder | T1.3、T2.3、T2.7、T2.8、T2.10 | 产出：`SiteHeader` / `SiteFooter` / `BaseHead` 去除所有文章与 RSS 入口（导航 3 项、页脚无 RSS、head 无 RSS 自动发现）；把原文章 / 标签 / 归档路由源文件（`posts/index.astro`、`posts/[id].astro`、`tags/index.astro`、`tags/[tag].astro`、`archive/index.astro`、`rss.xml.ts`）从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者定；含 M1.5 已上线的 `/posts/`、`/posts/hello-world/` 路由）；保留 `src/content/posts/hello-world.md`、posts 最小 schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 作为待恢复资产（不删除、不被任何生效页面引用）。DoD：`pnpm check`、`pnpm build` 通过；`dist/` 只含 9.4 节当前入口，**不含 `posts/`、`tags/`、`archive/` 目录与 `rss.xml`**；`dist/index.html`、`/projects/`、`/about/`、`404.html` 中无「最近写作」「查看全部文章」「文章」「RSS」入口或指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接 / 自动发现标签；`pnpm preview` 访问 `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml` 不返回文章内容（本地 preview 返回 404；Nginx 发布后由自定义 404 承接）；待恢复资产仍在仓库且不被引用；`SITE` 中已无 `homeLatestCount`；无死链 |

#### M3 功能与质量

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T3.1 | 【暂停 / 待恢复】RSS 端点与自动发现 | builder | T2.1、T1.3 | 产出：`src/pages/rss.xml.ts`、BaseHead 自动发现 link、页脚 RSS 链接。DoD：按 7.2 验收全部通过（`dist/rss.xml` 合法 XML、全部已发布文章、草稿排除、绝对链接、`language` 正确、自动发现存在、页脚可点）。**v1.5 注**：随文章模块暂停，路由文件移出 `src/pages/` 保留待恢复；当前不生成 `/rss.xml`，页脚与 head 均无 RSS 入口 |
| T3.2 | SEO 元信息完善与 robots | builder | T1.3、T2.3、T2.7、T2.8、T2.10 | 产出：`BaseHead.astro` 完整 OG / Twitter / theme-color、`public/og-default.png`（可选占位）、`public/robots.txt`。DoD：8.1 表逐项在 `/`、`/projects/`、`/about/`、404 上抽查通过；绝对 URL 以 `SITE.url` 开头；404 `noindex`；`<head>` 无 RSS 自动发现、无文章相关元信息（`og:type` 均为 `website`） |
| T3.3 | 可访问性与响应式修正 | builder | M2 生效页面（T2.3、T2.7–T2.11）、T3.2 | 产出：修复与检查记录。DoD：8.2 表逐项通过；键盘走查全站（首页 → 项目 → 关于 → 404、主题切换），项目卡片（整卡外链）可 Tab 聚焦并有清晰焦点态；320 / 375 / 768 / 900 / 1280px 无页面级横向滚动；长标题、长简介、无空格 URL、长项目描述、表格不破版 |
| T3.4 | 性能与构建产物验证、里程碑提交与推送 | builder | T3.2、T3.3 | 产出：验证报告（Lighthouse 分数、JS / CSS 体积、产物清单、console 与死链检查）。DoD：`pnpm check`、`pnpm build` 通过；`dist/` 只含 9.4 全部当前入口且不含任何文章路由 / `rss.xml`；JS 仅主题切换 + 可选轻量动效脚本（原生，总 ≤ 10 KB gzip）；无第三方请求；动效按 8.2 / 8.3 验收（尊重 `prefers-reduced-motion`、不阻塞首屏、不拖慢指标）；Lighthouse 移动端首页 + `/projects/` + `/about/` 四项 ≥ 95；无 console 报错、无失效内链（无 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 链接）；代码按里程碑提交并推送到 `origin/feat/blog-v1`（提交前 `git status` / `git diff --staged` 自查，Conventional Commits，不含 `node_modules/`、`dist/`、`.astro/`、`.env*`、token / 密钥或无关文件，不改动 `bots/`，不 force push） |
| T3.5 | 视觉验收 | designer（主导）+ builder（修复） | T3.3、T3.4、`docs/design.md` v1.5 已按本文件对齐（首页三块、导航 3 项、无文章界面、文章规范暂停待恢复） | 产出：验收结论（通过 / 问题清单）。DoD：按 `docs/design.md`（v1.5）第 11 节覆盖 375px、900px、深色模式、键盘焦点、空状态、长标题、长项目描述、表格横向滚动；重点验收首页区块顺序（Hero → 简介摘要 → 项目，**无「最近写作」与任何文章入口**）、导航 3 项（首页 / 项目 / 关于）、页脚无 RSS 链接与 GitHub 入口、UI 与动效（按 `docs/design.md` v1.5，含 `prefers-reduced-motion` 与无 JS / 动效失败回退、不阻塞内容、不干扰阅读）、项目卡片（整卡可点、新标签直达 GitHub、375px 可读）、`/projects/` 项目页、关于页各区块顺序与空值隐藏、404（出口回到首页 / 查看项目）、未配置联系 / GitHub 时首页 / 关于页 / 页脚均无空标签或假链接；文章相关界面一律不出现；问题清单清零或经 pm 同意延期 |
| T3.6 | 规划一致性、pm 验收与合并推送 | pm（主导）+ 策划者（评审）+ builder（提供分支与报告） | T3.2–T3.5 | 产出：验收结论；GitHub 交付（合并后的 `main` + compare / PR 链接）；文档同步（本文件状态、README 如有变化）。DoD：对照 1.3 成功标准与附录 A 逐项勾选；实现与文档一致（路由 / 字段 / 命令 / 配置；确认 v1.5 无文章界面、无文章路由产物、待恢复资产保留且未被引用）；分支 `feat/blog-v1` 已推送且提交符合 README / 10.1（不 force push、无密钥 / `.env` / token、`bots/` 未被跟踪 / 未提交（已移出仓库并由 `.gitignore` 忽略，仅保留本地））；pm 验收通过后合并 `main` 并 `git push origin main`，给主人 compare / PR 链接（`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`）；向主人汇报；M2 / M3 完成后不自动部署，完整版重新发布与域名 / HTTPS / 备案见 M4（均需主人确认） |

#### M4 完整版发布、域名与 HTTPS（需主人明确确认）

M1.5 已用公网 IP 上线最小版；本阶段在 M2 / M3 完成后把完整版更新上线，并接入域名、HTTPS 与备案。所有步骤均须主人另行明确确认。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T4.1 | 完整版更新发布（重新构建并更新 ECS） | builder（需主人确认） | T3.6、主人确认 | 产出：按第 11.2–11.3 节重新构建并发布新的 `<RELEASE_ID>` 到 ECS，切换 `current` 软链并保留上一版本。DoD：v1.5 生效路由（`/`、`/projects/`、`/about/`、`/404.html` 与 robots / CSS / JS）在 `http://<ECS_IP>/` 正常；`/posts/`、`/tags/`、`/archive/`、`/rss.xml` 等暂停路径返回 HTTP 404 并展示自定义 404 页面；第 11.4 清单通过；完成一次软链回滚演练并恢复 |
| T4.2 | 域名解析与切换 | 主人 + builder | T4.1、主人提供已备案域名 | 产出：DNS A 记录指向 `<ECS_IP>`；Nginx `server_name` 改为 `<DOMAIN>`（按需 `www` 301）；把 `SITE.url` 改为真实域名并重新构建发布。DoD：`http://<DOMAIN>/` 正常，canonical / OG 使用真实域名（RSS 随文章模块暂停） |
| T4.3 | HTTPS 与备案收尾 | 主人 + builder | T4.2 | 产出：HTTPS 证书生效（certbot 或阿里云证书，待主人选）、可选 80 → 443 跳转；备案按大陆地域要求完成。DoD：`https://<DOMAIN>/` 正常、证书自动续期（如 certbot）、验证记录齐全 |

### 10.4 验收总表（对应主人需求）

> **v1.5 当前验收范围**：只列当前生效的作品集范围；暂停项（文章列表 / 详情 / 标签 / 归档 / RSS，对应 T2.1、T2.2、T2.4–T2.6、T3.1）**不列入当前验收**，恢复约定见第 13 节。

| 需求 | 规划位置 | 实现任务 | 验收任务 |
|---|---|---|---|
| 最小版上线（M1.5 旧版：首页 / 列表 / 一篇文章，ECS 公网 IP 可访问） | 10.2、10.3 M1.5、第 11 节 | T1.1–T1.6（已完成） | 已上线 `http://123.56.119.236/`（commit `dea325e`，2026-12-25） |
| 定位：个人作品集展示网页（portfolio showcase；个人简介 + GitHub 项目；v1.5 文章模块暂停） | 0.1 D8–D10、1.1–1.3、3.3、4.3 | T2.3、T2.10、T2.11 | T3.5、T3.6 |
| 项目展示（首页项目区 + `/projects/`，默认 2 个项目：`cpp-snake-game`、`my-blog`，卡片整卡点击直达 GitHub 仓库） | 3.3、4.3、7.6、7.7 | T2.10（数据与项目页）、T2.3（首页项目区） | T3.3、T3.5、T3.6 |
| 首页（个人 Hero + 简介摘要 + 项目；无任何文章 UI） | 3.3、4.3、`docs/design.md` v1.5 | T1.3、T1.5（历史最小旧版）、T2.3（v1.5 重构）、T2.11 | T3.5、T3.6 |
| UI 与动效（按 `design.md`；尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能） | 1.1、3.3、8.2、8.3、`design.md` | T2.3、T2.10、T3.4 | T3.4、T3.5 |
| 关于页（更完整的一人简介、最近在做、写作与兴趣、联系入口、GitHub 链接） | 3.3、4.2、4.3 | T2.7 | T3.5、T3.6 |
| 404（出口：回到首页 / 查看项目；旧文章地址由自定义 404 承接） | 3.3、7.7 | T2.8 | T3.3、T3.6 |
| 导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、关闭文章界面与路由（保留待恢复资产，构建产物不含文章） | 3.1、3.3、4.3、5.1、9.4、第 13 节 | T2.10、T2.11、T2.8 | T3.4、T3.5、T3.6 |
| 联系入口 / GitHub 链接未配置时隐藏、不编造账号 | 4.3、4.4、7.6 | T1.3、T2.3、T2.7、T2.10 | T3.3、T3.5 |
| 深色模式 | 7.1、`design.md` §9 | T1.2、T2.9 | T3.5、T3.6 |
| SEO / 可访问性 / 性能基线（不含 RSS / 文章页） | 第 8 节 | T3.2、T3.3、T3.4 | T3.4、T3.5 |
| 响应式（手机可读） | `design.md` §7、3.3 | T1.3、M1.5 / M2 各页面、T3.3 | T3.5 |
| 个人风格、不模板化 | `docs/design.md` v1.5 全文 | T1.2–T3.5 | T3.5 |
| 静态站、完整版上线（含 v1.5 首页 / 项目页 / 关于页；域名 / HTTPS / 备案） | 第 11 节、10.3 M4 | T1.1、T1.6、T3.4、T4.1–T4.3 | T4.1–T4.3（须主人确认） |
| 学习验收（每个里程碑） | 10.2.1 | 全部里程碑 | pm 逐里程碑记录主人讲清链路 + 亲手小修改 |

---

## 11. 部署流程草案（ECS + Nginx）

> **状态：M1.5 首次上线已于 2026-12-25 执行（`http://123.56.119.236/`，commit `dea325e`，历史旧版含文章）；v1.5 实现已部署（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5）；合并 `main` 与正式验收在 pm 侧进行；后续域名 / HTTPS / 备案与更新发布均须主人明确确认后另行安排。** 本节 11.2–11.4 覆盖两个受控时点：**M1.5 的 T1.6 首次上线最小版（ECS 公网 IP，已完成，历史旧版含文章）** 与 **v1.5 部署（`a8f850a` / `RELEASE_ID=20261225-0107`）/ M4 的 T4.1–T4.3 完整版发布（v1.5：作品集首页 / `/projects/` / `/about/`，文章模块暂停，不生成文章路由）、域名、HTTPS、备案（须主人确认）**；11.5 为日常更新与回滚流程。以下 `<...>` 为占位符，**新确认前不得把真实值写入仓库**（`<ECS_IP>` = `123.56.119.236` 已用于 M1.5 上线与 v1.5 部署）。

### 11.1 前置条件（待主人确认）

- M1.5 首次上线已完成（2026-12-25，历史旧版）：使用公网 IP `123.56.119.236`（`<ECS_IP>`）、提交 `dea325e`。**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）；合并 `main` 与正式验收在 pm 侧进行。域名 `<DOMAIN>`、HTTPS 方式、备案情况与后续 M4 发布仍须主人明确确认（T4.1–T4.3）。
- 阿里云 ECS：Ubuntu 24.04；公网 IP `<ECS_IP>`；SSH 登录用户 `<DEPLOY_USER>`（建议低权限用户 + 仅站点目录写权限或 sudo；**不把密钥、密码写入仓库或文档**）。
- 本地 Windows 具备 OpenSSH 客户端（`ssh` / `scp`，Windows 10+ 自带）；若在 Git Bash / WSL 中操作可用 `rsync`。
- 域名 `<DOMAIN>`（可选；基础版可先用 IP 访问验证）。中国大陆地域 ECS 绑定域名对外提供 80 / 443 Web 服务通常需先完成 ICP 备案 `<是否已备案>`。
- 安全组 / 服务器防火墙放行：22（SSH）、80（HTTP）、443（HTTPS，如启用）。
- 服务器当前无其他服务占用 80 / 443（当前状态：Nginx 未安装）。

### 11.2 本地构建与打包

```powershell
pnpm install --frozen-lockfile
pnpm build
# 确认产物
Get-ChildItem .\dist
```

可选打包（Windows 上比 rsync 更稳）：

```powershell
tar -czf my-blog-dist.tar.gz -C dist .
```

### 11.3 部署步骤（M1.5 已完成；v1.5 已部署 `RELEASE_ID=20261225-0107`；后续更新沿用 11.2 + 11.5）

M1.5 首次上线已于 2026-12-25 按本节完成（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`，历史旧版含文章）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`，切换 `current` 软链并保留上一版本；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 等暂停路径由 `error_page 404 /404.html` 返回自定义 404 页。合并 `main` 与正式验收在 pm 侧进行；后续更新发布按 11.2 构建 + 11.5 发布新 `<RELEASE_ID>` 执行，仍须主人明确确认。

1. **服务器初始化（一次性）**

```bash
sudo apt update && sudo apt install -y nginx
sudo systemctl enable --now nginx
sudo mkdir -p /var/www/my-blog/releases/<RELEASE_ID>
```

`<RELEASE_ID>` 建议用时间戳，如 `20261224-1200`。

2. **上传产物到 release 目录**

方式 A（直接 `scp`，本地 PowerShell）：

```powershell
scp -r .\dist\* <DEPLOY_USER>@<ECS_IP>:/var/www/my-blog/releases/<RELEASE_ID>/
```

方式 B（`tar` 上传，权限更统一）：

```powershell
scp .\my-blog-dist.tar.gz <DEPLOY_USER>@<ECS_IP>:/tmp/
```

```bash
sudo mkdir -p /var/www/my-blog/releases/<RELEASE_ID>
sudo tar -xzf /tmp/my-blog-dist.tar.gz -C /var/www/my-blog/releases/<RELEASE_ID>/
sudo chown -R www-data:www-data /var/www/my-blog/releases/<RELEASE_ID>
```

3. **切换当前版本（原子，可回滚）**

```bash
sudo ln -sfn /var/www/my-blog/releases/<RELEASE_ID> /var/www/my-blog/current
```

4. **Nginx 站点配置**：新建 `/etc/nginx/sites-available/my-blog`（草案，需按实际域名 / IP 调整）：

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name <DOMAIN_OR_ECS_IP>;

    root /var/www/my-blog/current;
    index index.html;

    # 安全响应头（location 内不另写 add_header，避免覆盖继承；如需改为 expires 以外的方式，请使用 snippet 复用这些头）
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;

    # Astro 带哈希的构建产物：长缓存
    location ^~ /_astro/ {
        expires 1y;
        try_files $uri =404;
    }

    # 其他静态资源（图片、favicon 等，文件名无哈希）：中等缓存
    location ~* \.(?:css|js|woff2|svg|png|jpe?g|webp|avif|ico)$ {
        expires 7d;
        try_files $uri =404;
    }

    # HTML（与恢复后的 XML）：协商缓存，发布后尽快生效
    location ~* \.(?:html|xml)$ {
        expires -1;
        try_files $uri =404;
    }

    gzip on;
    gzip_comp_level 5;
    gzip_min_length 1024;
    gzip_types text/css application/javascript application/xml application/rss+xml image/svg+xml text/plain;
}
```

启用并重载：

```bash
sudo ln -sfn /etc/nginx/sites-available/my-blog /etc/nginx/sites-enabled/my-blog
sudo nginx -t && sudo systemctl reload nginx
# 如默认站点占用 80 端口造成干扰，可在确认后移除：sudo rm /etc/nginx/sites-enabled/default
```

5. **验证**

```bash
curl -I http://<DOMAIN_OR_ECS_IP>/
curl -I http://<DOMAIN_OR_ECS_IP>/projects/
curl -I http://<DOMAIN_OR_ECS_IP>/about/
curl -I http://<DOMAIN_OR_ECS_IP>/posts/     # v1.5 期望 404（自定义 404 页面）
curl -I http://<DOMAIN_OR_ECS_IP>/rss.xml    # v1.5 期望 404
curl -I http://<DOMAIN_OR_ECS_IP>/not-exist  # 期望 404 且返回自定义 404 页面
curl -s http://<DOMAIN_OR_ECS_IP>/ | head -n 20
```

浏览器检查：首页（Hero → 简介摘要 → 项目，无文章区）、`/projects/`、`/about/`、不存在地址的 404 页面、375px 手机宽度、深色模式；确认导航 3 项、页脚无 RSS；访问 `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml` 展示自定义 404；查看 `/var/log/nginx/access.log` 与 `error.log` 无异常。

### 11.4 部署验收清单（v1.5）

- [ ] `http://<DOMAIN_OR_ECS_IP>/` 返回 200，样式与本地 `pnpm preview` 一致。
- [ ] `/projects/`、`/about/` 返回 200。
- [ ] `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml` 等暂停路径返回 404 状态码并展示自定义 404 页面。
- [ ] 首页按顺序显示 Hero → 简介摘要 → 项目（无「最近写作」、无任何文章入口）；导航 3 项（首页 / 项目 / 关于）+ 主题切换；页脚仅版权 + `footerNote` + 已配置联系入口（无 RSS）；点击项目卡片在新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）；`/projects/` 列出全部项目并可在 `hasGithub()` 时跳转 GitHub 主页；UI 与动效按 `docs/design.md`（v1.5）生效且尊重 `prefers-reduced-motion`、不阻塞内容。
- [ ] 不存在路径返回 404 状态码并展示自定义 404 页面（出口：回到首页 / 查看项目）。
- [ ] 响应头：`_astro/` 长缓存、HTML 为 `no-cache`（`expires -1`）、gzip 生效（`curl -I -H 'Accept-Encoding: gzip' …` 查 `Content-Encoding`）。
- [ ] 手机网络与深色模式下页面正常。
- [ ] 回滚演练：把 `current` 指回上一个 release 后页面恢复（首次部署可跳过，第二次发布时验证）。

### 11.5 日常更新与回滚

- 更新：本地 `pnpm build` → 上传到新的 `<RELEASE_ID>` 目录 → `sudo ln -sfn ... /var/www/my-blog/current` → 抽查；保留最近 3 个 release（清理旧目录前先确认路径，如 `ls -1dt /var/www/my-blog/releases/* | tail -n +4`）。v1.5 实现已按本节部署（`a8f850a`，`RELEASE_ID=20261225-0107`）；后续发布（含域名 / HTTPS 后的 M4）按本节执行，须主人明确确认。
- 回滚：`sudo ln -sfn /var/www/my-blog/releases/<上一个RELEASE_ID> /var/www/my-blog/current`，无需重新构建。
- 域名确定后：把 `SITE.url` 改为真实域名（如 `https://blog.example.com`）并重新构建发布（影响 canonical、OG 绝对链接；RSS 随文章模块暂停）。

### 11.6 域名、HTTPS 与备案（后续，需确认）

- DNS：A 记录 `@` 与 `www` 指向 `<ECS_IP>`（如启用 `www`，另一域名 301 到主域名）。
- HTTPS（二选一，待主人定）：
  - 方案 A：`sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d <DOMAIN>`（Let's Encrypt，自动续期）。
  - 方案 B：使用阿里云 SSL 证书，配置 443 server 块并把 80 端口 301 到 HTTPS。
- 大陆地域绑定域名需 ICP 备案；备案完成前可先用 IP 访问验证。
- 基础版不做 CDN / OSS / 自动部署；后续版本池见 12.2 Q10。

---

## 12. 风险与待确认问题

### 12.1 风险与应对

| 风险 | 影响 | 应对 |
|---|---|---|
| design.md 与 plan 后续变更不同步（当前 v1.5 已对齐） | 后续若 plan 再变更（如恢复文章模块）而视觉未同步，会引发视觉验收与实现冲突、返工 | **现状（2026-12-25）**：`docs/design.md` v1.5 已按本文件对齐（首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停待恢复；项目 2 个；GitHub 入口 4 处；页眉页脚无 GitHub 入口、无 RSS；动效 / token 不变），当前无未同步项；后续 plan 若再变更，由 pm 通知 designer 先同步 `docs/design.md` 再实施与验收 |
| 文章界面 / 路由关闭不彻底，或待恢复资产被误删 | 访客仍看到文章入口、旧文章路径被生成，或主人构思后难以恢复 | T2.11 明确移出 `src/pages/` 路由文件并保留全部待恢复资产；`dist/` 核对无 `posts/`、`tags/`、`archive/`、`rss.xml`；T3.4 / T3.5 / T3.6 验收把关 |
| 中文标签 URL 在 Astro 7 静态路由 / 编码上的兼容性未实测【暂停】 | 标签页 404（恢复文章后） | 随文章模块暂停；恢复时 T2.5 第一步验证（构建产物 + preview 访问 + 编码链接）；不通过则停手回报 pm，改用 ASCII slug 方案（需先改内容模型） |
| Astro 7 为新主版本，与网上旧教程存在差异（Sätteri、Rust 编译器、`compressHTML` 等） | 照旧教程写出错 | 以 Astro 7 官方文档为准；遵守 6.4；`pnpm check` / `pnpm build` 尽早跑通 |
| `@astrojs/check` 与最新 TypeScript 7 的 peer 不兼容 | 安装警告或类型检查失败 | 固定 `typescript@^6`（6.3）；以 pnpm peer 提示为准 |
| Shiki 自定义 CSS 变量主题与 Astro 7 / Shiki 4 的兼容性【暂停】 | 代码块无色或颜色不是 token（恢复文章后） | 7.3 首选 + 备选保留；恢复时 T2.2 尽早验证；偏差报 designer 验收 |
| `global.css` 直接 `@import` `docs/design-tokens.css` | docs 改动直接影响构建 | 这是有意的单一来源；builder 不修改该文件；若跨目录引入在某工具链下不便，可复制为 `src/styles/tokens.css` 并在文件头注明来源与同步规则，同时更新 README |
| 主人尚未提供完整真实个人资料（简介摘要 `bio` / 技能或关注方向 `focus` / 最近在做 / 写作与兴趣 / 头像 / 联系方式）与域名 | 占位内容上线显得未完成或空白 | 显示名「站长」与身份 / 一句话简介「26 届 · 数学与计算机」已确认；其余占位集中在 `src/config/site.ts` 与 `about.md`；未配置的联系方式 / GitHub 链接整体隐藏、不编造；通过 12.2 Q1 / Q2 / Q7 / Q12 集中确认，替换只改配置与 `about.md` |
| 项目卡片指向的 GitHub 仓库改名 / 不可访问或描述写错 | 访客点开 404 或误解项目 | `repoUrl` 由 `getAllProjects()` 构建期校验为 `https://github.com/` 开头；项目数据集中在 `src/config/projects.ts`，描述与关键词来自各自 README 并随仓库更新；外链统一 `target="_blank" rel="noopener noreferrer"`；上线前逐一核对 2 个仓库链接 |
| 文章模块暂停期间又出现文章 UI / 入口，或误以为文章已永久删除 | 偏离主人「暂时关闭文章界面，后面再构思」的指示 | 首页固定 Hero → 简介摘要 → 项目；导航 3 项（首页 / 项目 / 关于）；页脚无 RSS；第 13 节记录暂停范围与恢复清单；T2.11 + T3.5 验收把关 |
| 动效过多影响可读性 / 性能 / 无障碍 | 首屏被拖慢、Lighthouse 下降、阅读受干扰 | 动效由 `docs/design.md` 全面规范并遵守 8.2 / 8.3：尊重 `prefers-reduced-motion`、首屏内容不依赖动效出现、JS 总量 ≤ 10 KB gzip 目标、Lighthouse 四项 ≥ 95；designer 与 pm 验收把关 |
| 服务器 / 域名 / 备案 / 证书操作风险 | 服务中断或合规问题 | M1.5 首次上线已按主人确认完成；后续更新发布与域名 / HTTPS / 备案须主人明确确认并另行排期；按第 11 节验证与回滚 |
| 占位关于页 / 占位 `doing` / 占位简介摘要 / 项目占位描述上线前未替换 | 站点为空壳或误导招聘方 | A2 / A5 + Q1 / Q7；T3.6 验收时检查；示例文章保留为待恢复资产、不上线 |

### 12.2 待主人确认的问题（由 pm 汇总询问）

**已确认（2026-12-24 主人答复，详见 0.1）**：站名 / 作者 / 简介暂用占位；定位先后调整为「个人主页 + 博客（一人简介）」；同意默认视觉方向；域名暂无、先用占位 site URL；标签 + 按年归档保留（归档与标签作为文章相关页，不占主导航；**v1.5 随文章模块暂停，见 D5 / D10**）；联系入口字段可配置、未配置隐藏、不编造账号。

**2026-12-25 主人最新指示与补充答复（D8 / D9 / D10）**：① 定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效；② 显示名占位「站长」；身份 / 一句话简介「**26 届 · 数学与计算机**」（2026 届，数学与计算机专业）；③ 项目只展示 **2 个**（`cpp-snake-game`、`my-blog`），**不放 StudyHub**，默认描述与关键词从各自 README 提炼；④ 动效由 `docs/design.md` 规范（尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频）；⑤ **D10 最新指示：暂时关闭文章界面，文章模块暂停（待主人构思）**——首页移除「最近写作」与「查看全部文章」入口、导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、不生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`；文章源文件、schema、工具与组件保留为待恢复资产（第 13 节）；原「首页最近写作最多 2 篇（`homeLatestCount: 2`）」及 Q4 的最近写作部分随之暂停（`homeLatestCount` 移除），`homeProjectCount: 2` 不变；Q3 / Q5 / Q6 随文章暂停。已知主人 GitHub 主页 `https://github.com/hjh20260630` 与 2 个公开仓库；M1.5 最小版已于 2026-12-25 上线（`http://123.56.119.236/`，commit `dea325e`，历史旧版含文章入口）；`docs/design.md` v1.5 已按本文件对齐；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5），合并 `main` 与正式验收在 pm 侧进行。

**Q9（已由主人决定，2026-12-24，不再待确认）**：`bots/` 移出公开仓库——已执行 `git rm -r --cached bots`（只从 Git 索引移除，本地磁盘保留 `bots/` 10 个文件供 Orca 使用）并在 `.gitignore` 追加 `bots/`；不改写历史、不 force push，初始提交 `faeaba9` 中仍留有 `bots/` 记录；当前版本及后续提交不再包含 `bots/`。

**仍待主人确认（未回复时按「默认执行方式」推进；Q3、Q5、Q6 随文章模块暂停，待主人构思）：**

| 编号 | 问题 | 影响 | 默认执行方式 |
|---|---|---|---|
| Q1 | 其余真实个人资料：简介摘要（`profile.bio`，可多段 / 要点）、技能或关注方向（`profile.focus`）、最近在做（`doing`）、写作与兴趣（`interests`）、头像等；何时提供并替换占位？（显示名「站长」与身份 / 一句话简介「26 届 · 数学与计算机」已确认） | 首页简介摘要、关于页 | 先用 4.3 的占位值，集中可改 |
| Q2 | 是否展示联系入口及具体值：邮箱、社交链接（只放主人确认过的）？ | 首页「联系」按钮、关于页联系区块、页脚 | 默认空 → 都不显示 |
| Q3 | 【暂停（待主人构思）】是否保留可选 `category` 字段（建议「技术 / 生活」）？技术 / 生活是否同时作为标签参与筛选？ | 文章卡片「日期 · 类型」与详情期号式元信息、筛选胶囊（当前不生成文章页面） | 随文章模块暂停；恢复时再确认（原默认：保留为可选字段，可留空；「技术」「生活」同时作为标签） |
| Q5 | 【暂停（待主人构思）】文章可选信息：阅读时长、目录（TOC）、上一篇 / 下一篇、封面图（`cover`）是否都保留？ | 文章详情页与字段（当前不生成） | 随文章模块暂停；恢复时再确认（原默认：全部保留，`cover` 为可选字段） |
| Q6 | 【暂停（待主人构思）】RSS 输出摘要可以吗？还是希望输出全文？ | RSS 实现（当前不生成 `/rss.xml`） | 随文章模块暂停；恢复时再确认（原默认：摘要输出） |
| Q7 | 关于页长文（`about.md`）、`doing` / `interests` 占位，上线前由谁定稿 / 是否删除？（示例文章 `hello-world.md` 已作为待恢复资产保留，不上线、不参与当前界面） | 上线内容 | 先占位；上线前由主人定稿或明确按占位发布 |
| Q8 | 部署与后续发布：M1.5 旧版已上线（历史，`dea325e`）；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上现为 v1.5：Hero → 简介摘要 → 项目、`/projects/`、`/about/`、404，文章模块暂停、无文章界面与路由；`/posts/` 等返回自定义 404 页），合并 `main` 与正式验收在 pm 侧进行。后续域名、HTTPS 方式（certbot 或阿里云证书）、大陆 ECS 是否已备案与发布授权？ | 后续域名 / HTTPS / 备案与更新发布方式 | 不自动进行域名 / HTTPS / 备案变更；待主人明确确认（可按现状暂缓） |
| Q10 | 后续版本池中优先做哪些：评论、站内搜索、访问统计、多语言、列表分页、`sitemap.xml`、全文 RSS、CI/CD 自动部署、图片构建期优化、Person JSON-LD、GitHub API 自动同步项目？ | 后续排期 | 全部暂缓，基础版不做 |
| Q12 | GitHub 主页入口是否展示（默认 `https://github.com/hjh20260630` 显示在首页 Hero、首页项目区、`/projects/` 与关于页，点击新标签打开）？是否还要加到 `contact.social`？ | GitHub 入口位置与 `profile.github` | `profile.github` 默认填 `https://github.com/hjh20260630` 并展示；不重复放入 `contact.social` |

---

## 13. 暂停 / 待恢复：文章模块（D10，2026-12-25）

> 主人原话：「这个可以把那个文章的界面关掉，我大概率不太需要……还有这个，先这样，后面等我构思一下」（指首页「最近写作」区与「查看全部文章」入口）。**恢复时机与形态由主人构思后另行指示**；在此之前不得新增文章功能、不得生成文章路由或显示任何文章入口，也不得删除待恢复资产。

### 13.1 暂停范围（当前不生效）

- **界面**：首页「最近写作」区块、首页「查看全部文章」入口、导航「文章」、任何文章卡片 / 链接 / 标签、页脚 RSS 链接、`<head>` RSS 自动发现、关于页 / 页脚的任何文章入口。
- **路由（不生成，Nginx 由自定义 404 承接）**：`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`。
- **任务**（保留编号与原文，暂停不计入当前验收）：T2.1、T2.2、T2.4、T2.5、T2.6、T3.1。
- **规范**：3.3 标注【暂停（不生成）】的文章列表 / 标签索引 / 标签页 / 归档 / 文章详情 / RSS 小节；4.1 posts 集合（保留最小 schema）、4.4 文章相关派生规则、4.5 文章写作与图片约定、6.2 ADR-006 / 008 / 010 / 011 中的文章部分、7.2–7.5、8.x 中文章相关项——均仅为恢复约定。
- **待确认**：Q3（`category`）、Q5（文章可选信息）、Q6（RSS 摘要 / 全文）随文章模块暂停（待主人构思）。

### 13.2 保留的待恢复资产（不删除、不被生效页面引用）

- **内容与 schema**：`src/content/posts/hello-world.md` 等示例文章；`src/content.config.ts` 中的 **posts 最小 schema**（`title`、`description?`、`pubDate`、`draft`；完整 schema 扩展随 T2.1 恢复）。
- **工具**：`src/lib/posts.ts`、`src/lib/format.ts`（函数名按 4.4 保留）。
- **组件**：`src/components/PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`。
- **路由源文件**：原 `src/pages/posts/index.astro`、`posts/[id].astro`、`tags/index.astro`、`tags/[tag].astro`、`archive/index.astro`、`rss.xml.ts` 从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者决定；不参与 Astro 路由；M1.5 已上线的 `/posts/`、`/posts/hello-world/` 路由源文件同样处理）。
- **样式与配置**：`src/styles/shiki-theme.json`、`astro.config.mjs` 的 Shiki 配置、`package.json` 的 `@astrojs/rss` 依赖、`public/images/posts/` 约定与已有图片。
- **记录**：v1.4 规则（首页「最近写作」最多 2 篇等）保留在本文件 3.3 / 4.4 标注暂停的小节与附录 B 历史版本中。

### 13.3 恢复清单（主人明确指示后，由 pm 派单）

1. **策划者**更新本文件（新版本）：恢复范围、首页是否放回「最近写作」及篇数、`homeLatestCount` 是否恢复（原默认 2）、导航是否加回「文章」、页脚 / `<head>` 是否恢复 RSS；同步 §12.2 相关待确认（Q3 / Q5 / Q6）。
2. **designer** 同步 `docs/design.md`：文章列表 / 详情 / 标签 / 归档 / 首页最近写作区 / 导航 / 页脚 RSS 等视觉。
3. **builder**：
   - 将 `src/parked/`（或实际存放处）的文章 / 标签 / 归档 / RSS 路由源文件移回 `src/pages/`；
   - 恢复 `SITE.nav` 的「文章」入口与 `homeLatestCount`（如恢复，默认 2）；按 3.1 / 3.3 恢复首页「最近写作 ≤ 2」区块、页脚 RSS 链接与 `<head>` 自动发现；
   - 按 4.1 / 4.4 / T2.1 / T2.2 / T2.4–T2.6 / T3.1 完成完整 posts schema、示例内容、文章详情（正文、代码高亮、TOC、上下篇）、`/posts/` 列表（筛选胶囊、归档 / 标签入口）、标签索引 / 标签页、归档页、RSS；
   - 恢复 `PostCard` / `TagList` / `FilterPills` / `TableOfContents` 的引用，按需启用 `shiki-theme.json`；
   - 更新构建产物核对（9.4 恢复为含文章路由）与验收表，运行 `pnpm check`、`pnpm build`。
4. **恢复验收**：按届时最新版 plan 与 `docs/design.md` 执行（T2.x / T3.x 原验收项恢复）；12.2 的 Q3 / Q5 / Q6 重新确认。
5. **上线**：恢复后仍不自动部署；更新发布须主人确认（第 11 节）。

---

## 附录 A：需求 → 任务 → 验收对照

| 需求 / 约束 | 规划位置 | 实现任务 | 验收 |
|---|---|---|---|
| 最小版上线（M1.5 旧版：工程 + 外壳 + 首页 + 列表 + 一篇文章，ECS 公网 IP） | 10.2、10.3 M1.5、第 11 节 | T1.1–T1.6（已完成） | 已上线 `http://123.56.119.236/`（commit `dea325e`） |
| 定位：个人作品集展示网页（portfolio showcase；个人简介 + GitHub 项目；v1.5 文章模块暂停） | 0.1 D8–D10、1.1–1.3、3.3、4.3 | T2.3、T2.10、T2.11 | T3.5、T3.6 |
| 首页（个人 Hero + 简介摘要 + 项目；无任何文章 UI） | 3.3、4.3、`docs/design.md` v1.5 | T1.3、T1.5（历史最小旧版）、T2.3（v1.5 重构）、T2.11 | T3.5、T3.6 |
| UI 与动效（按 `docs/design.md`；尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能） | 1.1、3.3、8.2、8.3、`design.md` | T2.3、T2.10、T3.4 | T3.4、T3.5 |
| 项目展示（首页项目区 + `/projects/`，默认 2 个项目 `cpp-snake-game`、`my-blog`，整卡点击新标签直达 GitHub 仓库） | 3.3、4.3、7.6、7.7 | T2.10、T2.3 | T3.3、T3.5、T3.6 |
| 简介摘要（`profile.bio` + `profile.focus`）与 GitHub 主页入口（`profile.github`，未配置隐藏） | 3.3、4.3、4.4 | T2.10、T2.3 | T3.5、T3.6 |
| 关于页（更完整的一人简介、最近在做、写作与兴趣、联系入口、GitHub 链接） | 3.3、4.2、4.3 | T2.7 | T3.5、T3.6 |
| 导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、关闭文章界面与路由（保留待恢复资产，构建产物不含文章） | 3.1、3.3、4.3、5.1、9.4、第 13 节 | T2.10、T2.11、T2.8 | T3.4、T3.5、T3.6 |
| 联系入口 / GitHub 链接未配置时隐藏、不编造账号 | 0.1 D6、4.3、4.4、7.6 | T1.3、T2.3、T2.7、T2.10 | T3.3、T3.5 |
| 404（出口：回到首页 / 查看项目；旧文章地址由自定义 404 承接） | 3.3、7.7、11.3 | T2.8 | T3.3、T3.6 |
| 深色模式（跟随系统 + 手动切换 + 防闪烁） | 7.1、`design.md` §9 | T1.2、T2.9 | T3.5、T3.6 |
| SEO / 可访问性 / 性能基线（不含 RSS / 文章页） | 第 8 节 | T3.2、T3.3、T3.4 | T3.4、T3.5 |
| 响应式（手机可读） | `design.md` §7、3.3 | T1.3、M1.5 / M2 各页、T3.3 | T3.5 |
| 个人风格、不模板化 | `docs/design.md` v1.5 全文 | T1.2–T3.5 | T3.5 |
| 静态站 + 完整版上线（含 v1.5 首页 / 项目页 / 关于页；域名 / HTTPS / 备案） | 6.1–6.2、第 11 节 | T1.1、T1.6、T3.4、T4.1–T4.3 | T3.6、T4.1–T4.3 |
| 学习验收（每个里程碑） | 10.2.1 | 全部里程碑 | pm 逐里程碑记录 |
| 只用文档、不动业务代码 / 不部署 | — | 本文件由策划者只写文档 | pm 核对 |

> 暂停项（文章列表 / 详情 / 标签 / 归档 / RSS，对应 T2.1、T2.2、T2.4–T2.6、T3.1）不列入当前验收；恢复见第 13 节。

## 附录 B：变更记录

| 日期 | 版本 | 变更 | 作者 |
|---|---|---|---|
| 2026-12-24 | 1.0 | 初版：假设与范围、信息架构与页面清单、内容模型、目录与命名、技术选型与 ADR、深色模式 / RSS / 代码高亮 / 目录 / 标签方案、SEO / 可访问性 / 性能基线、命令、M0–M4 任务与 DoD、ECS + Nginx 部署草案、待确认问题 | 策划者 |
| 2026-12-24 | 1.1 | 按主人 2026-12-24 答复修订：定位改为「个人主页 + 博客（一人简介）」；首页新增个人 Hero（我是谁 + 一句话简介 + 关于我 / 联系）；关于页明确为一人简介核心页并新增 `SITE.profile` / `doing` / `interests` / `contact` 字段与 `ProfileHero` / `DoingList` / `ContactLinks` 组件；`/posts/` 改为平铺倒序、跨年分组交给 `/archive/`；更新任务、验收、风险与待确认问题（Q1–Q10） | 策划者 |
| 2026-12-24 | 1.2 | 记录 Q9 与 `bots/` 相关表述，并同步 5.1 目录树、5.2 不可改动说明、T1.1、T3.6 与 README（其中与仓库事实不符的 `bots/` 表述已在 v1.3 更正） | 策划者 |
| 2026-12-24 | 1.3 | 按总管审查意见、仓库事实与主人决定修正：按主人决定将 `bots/` 移出仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，本地保留；历史提交 `faeaba9` 未改写）；更正 `bots/` 口径并清除文档中的本地路径与 repo id；补充 GitHub 协作流程（`feat/blog-v1` 分支、里程碑提交推送、pm 验收后合并 `main`、compare / PR 链接、不 force push、不提交密钥）；新增根目录 `AGENTS.md` 入口；新增 M1.5 上线最小版与每个里程碑的学习验收；统一验证命令为 `pnpm check` / `pnpm build`；本地 `bots/` 模板（`builder/SOUL.md`、各角色 `MEMORY.md`、`README.md`、`SKILLS.md`）同步更新为 pnpm 与当前状态（仅保留本地，不进入仓库） | 策划者 |
| 2026-12-25 | 1.4 | 按主人 2026-12-25 两轮指示修订：定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效，文章更次要；显示名占位「站长」、身份 / 一句话简介「26 届 · 数学与计算机」；项目只展示 2 个（`cpp-snake-game`、`my-blog`，不放 StudyHub），默认描述与关键词从各自 README 提炼；新增 `PROJECTS` 数据（`name` / `description` / `repoUrl` / `language?` / `tags?`）、`getAllProjects` / `getHomeProjects`、`ProjectCard`、`ProfileSummary`、`/projects/` 项目页；解除过严的无动效限制，动效由 `docs/design.md` 规范（尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频；JS 目标 ≤ 10 KB gzip、Lighthouse 四项 ≥ 95 底线不变）；首页顺序 Hero → 简介摘要 → 项目 → 最近写作（≤ 2 篇）；导航 首页 / 项目 / 文章 / 关于；`homeLatestCount: 2`、`homeProjectCount: 2`，移除 `homeTopicCount`；404 出口改为首页 / 项目；记录 M1.5 已上线（`http://123.56.119.236/`，commit `dea325e`）；更新 M2 任务（新增 T2.10、重构 T2.3 等）、验收表、Q4 / Q11 已定与 Q12 保留、README；`docs/design.md` v1.4 已按本文件对齐（含 UI 与动效规范、页眉页脚无 GitHub 入口、Hero 身份行等） | 策划者 |
| 2026-12-25 | 1.5 | 按主人最新指示（D10：**暂时关闭文章界面，文章模块暂停，待主人构思**）修订：当前站点只保留个人作品集——首页固定 Hero → 简介摘要 → 项目（移除「最近写作」「查看全部文章」与任何文章 UI）；主导航 3 项（首页 / 项目 / 关于）+ 主题切换；页脚仅版权 + `footerNote` + 已配置联系入口（移除 RSS 链接）、`<head>` 移除 RSS 自动发现；不再生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`（Nginx 由自定义 404 承接），原路由文件从 `src/pages/` 移出保留（如 `src/parked/`）；文章源文件、posts 最小 schema、`src/lib/posts.ts` / `format.ts`、`PostCard` / `TagList` / `FilterPills` / `TableOfContents`、`shiki-theme.json` 保留为「待恢复资产」；`SITE.nav` 3 项、移除 `homeLatestCount`（获取默认 2、恢复时加回）、保留 `homeProjectCount: 2`；新增 M2 任务 T2.11（关闭文章界面与路由）并调整 T2.3 / T2.7 / T2.8 / T2.10 / T3.2–T3.5 / T4.1；文章相关任务（T2.1、T2.2、T2.4–T2.6、T3.1）与 Q3 / Q5 / Q6 标为暂停，保留编号与原文；验收表与附录 A 改为只列当前作品集范围；§9.4 构建产物只列当前入口；§11 部署验收更新（暂停路径返回自定义 404）；新增第 13 节「暂停 / 待恢复：文章模块」（范围、保留资产、恢复清单）；记录 `docs/design.md` 当时待按 v1.5 同步（后续 v1.5 已对齐，见下一行） | 策划者 |
| 2026-12-25 | 1.5（现状同步） | 按 pm 复核更新事实：`docs/design.md` v1.5 已按本文件对齐（首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停待恢复；2 个项目；GitHub 入口 4 处；页眉页脚无 GitHub 入口、无 RSS；动效 / token 不变）——头部、3.4、5.1、5.2、10.4、附录 A / B 的旧「未同步」表述改为已对齐现状，12.1 风险行改为后续不同步风险并记载现状；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，含 `ea369e4` 合并 main `2f2039f`；`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）——更新头部状态、1.3、10.2 当前进度 / M1.5 历史注记、11.1 / 11.3 / 11.5、12.2（Q8）与 README 对应表述；M1.5 旧版说明保留为历史；合并 `main` 与正式验收在 pm 侧进行；T2.11 待恢复资产「移出并保留」口径不变（执行者B 将恢复的路由源文件放到 `src/parked/posts/`，不参与构建） | 策划者 |
