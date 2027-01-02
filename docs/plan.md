# my-blog 方案规划（基础版）

> **版本** 1.24（2027-01-02 修订：D27 隐藏终端彩蛋——底部呼出迷你 TTY，` 键/页脚 >_ / #terminal 入口，命令 help/whoami/ls/open/theme/snake/curtain 等；v1.23 已上线，v1.24 待确认）
> **维护者** 产品与设计负责人（pm）。执行者按文档实现，不直接改本文件；需要调整时回报 pm，由产品与设计负责人（pm）更新。
> **协作文档** 视觉与交互规范见 [`docs/design.md`](./design.md) 与 [`docs/design-tokens.css`](./design-tokens.css)（产品与设计负责人（pm）维护；`docs/design.md` v1.5 已按本文件 v1.5 对齐：首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停（不默认恢复）；项目 2 个；GitHub 入口 4 处（Hero、首页项目区、`/projects/`、关于页页首）；页眉页脚无 GitHub 入口、无 RSS；UI 与动效 / token 见 3.4）。**v1.6 新增首页「复古电视机 · 贪吃蛇」区块**（待机 / 穿越开机 / CRT 屏幕内可玩 / 手机 D-pad），其电视外观、CRT 屏、穿越动效与触屏布局见已按本文件对齐的 `docs/design.md` v1.6（产品与设计负责人（pm） `docs/design-v1.6-snake-arcade` 提交 `1f76507`，基于 main `7bbaf85`：独立作用域 `[data-arcade="snake"]` 色板 `--arcade-*`、电视硬件色 `--tv-*`、`--motion-tv-*` 动效 token（五阶段穿越开机合计 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180；`prefers-reduced-motion` 全 0ms）、待机 / 开机 / 就绪 / 游玩 / 暂停 / GAME OVER 状态、默认可选静音、触屏 D-pad ≥44px、无 JS 静态提示、Canvas 可访问名称、Lighthouse ≥95）；功能、无障碍与性能约束以本文件 3.3 / 7.8 / 8.2 / 8.3 为准（见 3.4）。
> **状态** v1.5 按 D10 暂停文章模块并已上线（`http://123.56.119.236/` 现为 v1.5，`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；M1.5 的 `dea325e` 为历史旧版）；当前站点只保留「个人作品集」：首页（个人 Hero → 个人简介摘要 → 项目）、`/projects/`、`/about/`、`/404.html`（+ 深色模式、响应式、UI 与动效）；不再显示任何文章 UI（首页「最近写作」已移除、导航无「文章」、无文章卡片 / 链接），不再生成文章公开路由（`/posts/`、`/posts/<slug>/`、`/tags/`、`/archive/`、`/rss.xml` 均不生成）；文章源文件、posts 最小 schema、`src/lib/posts.ts`、`PostCard.astro` 等保留在仓库作为「待恢复资产」（见第 13 节）。**v1.6（D11，2026-12-25 主人新想法，pm 澄清后的准确范围）**：① my-blog **首页项目区之后新增「复古电视机 · 贪吃蛇」section**（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，原生 Canvas/CSS/TS，零依赖零外链）：待机屏 → 点击 / 聚焦按 Enter / 空格开机播放约 1.36s（1360ms 五阶段） 七八十年代穿越动效（可跳过）→ 在电视屏幕内直接玩贪吃蛇（30×24 格、WASD / 方向键、手机触控方向键、暂停 / 重开 / 分数 / 最高分、可选合成音效默认静音、reduced-motion / 无 JS 回退）；**不新增路由**（无 `/play/snake/`）、不动 3 项导航、不动项目卡 / `/projects/`、不恢复文章；② 配套 **`hjh20260630/cpp-snake-game` 仓库原版视觉美化**：只改 `lesson1.cpp` 的蛇身绘制与文字规格（修 GAME OVER 位置 bug）并更新 README，玩法逻辑 / 文件结构 / C++ + EasyX 不变、不做 web 版，执行者在 `feat/retro-visuals` 分支提交并 push，pm 验收后合并其 main。**此前误读的 `/play/snake/` 独立页、`/projects/` 试玩 iframe 预览、`PROJECTS.playUrl`、在 cpp-snake-game 新增 `web/` 网页版均作废，不实施、不写入构建。**
> **方向定案（D12，2026-12-28 主人确认；2026-12-25 定案）**：本站是**个人作品集**（个人作品集展示网页），**不是博客**——定位「**汕头大学计算机科学与技术大一、往 AI 全栈方向走**」的个人作品集；观众是**招聘方与同行**，**30 秒扫清「他是谁、做过什么」**；页面 = 首页（简介 + 项目）/ 项目 / 关于；**文章模块继续暂停、不默认恢复**（主人不写博客文章，`src/parked/posts/` 保留不动）；参考学长站（continueyn.site、qqhamburger.top）的形态（个人简介 + 项目展示、互动感与小彩蛋），**借鉴思路、不照搬设计**。**精力顺序**：① 占位替换为真实简介（站名、显示名、bio、focus、doing、interests、about，文案等主人确认，不自行编造）② 项目卡片做精 ③ 互动与彩蛋（卡片倾斜 + 滚动入场、隐藏终端，任务说明主人另行下发）④ 域名 + HTTPS（主人确认域名后再动）。
> **v1.10（D14，2026-12-28，刘黄拍板、小智确认；`docs/task-snake-crt-fullscreen.md`、`docs/review-snake-v110-rework.md` + 刘黄参考界面图）**：贪吃蛇彩蛋改**「CRT 开机」转场 + 全屏丰富版街机界面 + 霓虹大蛇封面待机**（旧 dive 元素与旧 boot/snow 序列全删）。① 点击「▶ 试玩」→ `crt-power-on` 一个动作：亮线 `scale(1,0.005)`+`brightness(8)` 停顿 ~200ms → 过冲 `scale(1.02,1.15)` → 稳定，约 650ms（≤639px ~540ms，≤700ms，`cubic-bezier(0.23,1,0.32,1)`，只动 transform/filter）。② **待机封面（参考图）**：全屏 `100vw×100dvh` 无边框深绿 CRT 氛围（网格地面/径向绿辉光/RGB 条纹/扫描线/暗角/玻璃反光/7s 亮带/四角 L 形取景框）；顶部居中 `SNAKE` 霓虹大标题 + 下方 `LIUHUANG ARCADE · 2026`；右上 `✕ EXIT` 圆角描边按钮（≥44px）；左侧竖排 `SCORE` 标签+大号数值、`HI-SCORE` 标签+大号数值（真实数据，待机 SCORE 0000、HI-SCORE 读 `snakeTv.highScore`）；右侧 ♥♥♥（琥珀色；GAME OVER 空心）；**中央大型内联矢量 SVG 霓虹盘绕大蛇**（翠绿渐变+外发光+内高光、7 处琥珀方块鳞纹、双眼带高光、红色分叉信子、尾渐细，零外链零图片；桌面约 388×370）、底部居中闪烁 `PRESS SPACE TO START`（可点按/触屏）、最底 `WASD / 方向键移动 · P 暂停 · Esc 退出`；**待机不显示棋盘/小蛇预览/绿色 PRESS START 按钮**。③ **开始/游戏**：待机下 Space/Enter/点击 PRESS SPACE TO START/点大蛇或画面（触屏）直接进入游戏（无 boot 等待）；playing 切为实际 30×24 棋盘 + 蛇/食物 Canvas + 同款 HUD/EXIT + D-pad 48px/暂停·重开·声音 ≥44px/玩法说明；玩法参数规则不变（30×24、100ms、+10、队列 3、START_LENGTH 3、防 180°、`snakeTv.highScore`、暂停/重开/声音/失焦暂停、WASD·方向键、触屏滑动/D-pad）。④ 关闭：Esc 或 EXIT 先播 `crt-power-off` ~450ms（亮线→光点消失）→ 关闭/suspend/解滚动锁/焦点回触发按钮。⑤ 不变：v1.9 卡片入口/懒加载（首页初始 JS 2236B gzip；点击后才 `import("./snake-tv")`；游戏 chunk 5399B gzip）、`snake-tv:open`、无 JS 无死按钮、375·320 无横滚、深色·浅色、`prefers-reduced-motion` 无动画·无闪烁·无亮带直接显示封面并可直接可玩；Lighthouse 移动端 100/100/100/100 与 v1.9 持平；零第三方库。实现分支 `feat/blog-v1` = `043a723`（执行者A；基于 `7fbcf73`，已 push，待主人确认合并/部署；线上仍 v1.9）。
> **v1.11（D15，2026-12-29，刘黄已选定倾斜手感）**：① **项目卡片 3D 倾斜流光**：项目卡片跟随鼠标轻微倾斜 `perspective(900px) rotateX/rotateY` 最大 **±6.5°**（要求 6–8°），`requestAnimationFrame` 节流写 CSS 变量 `--tilt-x/y`、`--shine-x/y`；指针位置驱动柔和高光（`::after` 径向渐变随鼠标，浅色陶土暖光/深色柔白+暖光）；悬浮轻微抬起 `translateY(-3px) scale(1.008)` + 阴影层 opacity 加深；离开/取消/滚动/失焦 ~420ms 回正；仅 `(hover: hover) and (pointer: fine)` 启用（`html.tilt-ready`），触屏/粗指针不启用、不影响点击/`▶ 试玩` 按钮/整卡外链/键盘；原生 JS 零第三方库；只动 transform/opacity。② **滚动入场**（首页简介区 `ProfileSummary`、项目区/卡片，`/projects/` 卡片复用）：IntersectionObserver 一次性（`unobserve` 只播一次）淡入 + 上浮 `translate 0 14px → 0`，**520ms** `cubic-bezier(0.16,1,0.3,1)`，卡片 70ms 错峰；首屏内元素立即播放；隐藏初始态只由 JS 添加（`html.motion-js` + `.reveal-pending`），**无 JS 默认全部可见**；替换原 CSS `animation-timeline: view()` 滚动 reveal。③ `prefers-reduced-motion: reduce` 全部禁用（不启用 reveal/tilt、无变换/过渡/阴影层，内容直接可见）；深浅模式正常；375/320 无横滚。实现分支 `feat/card-motion`（执行者B；独立 worktree `my-blog-cards`，基于 main 27bd7f8 后已合并 main 7fa78d2（v1.10）；当前提交 `435c0ff`（含 r1 `4de36de` + sync main），已 push，待主人确认合并 / 部署；线上 v1.10 = 7fa78d2 / RELEASE_ID 20261228-v110）。首页初始 JS：launcher 1751B + inline 507B + motion chunk 1060B gzip = **3318B gzip**（较 v1.9 2237B +1081B，≤1.5KB）；Lighthouse 移动端 首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100（与基线持平）。
> **v1.12（D16，2026-12-29，刘黄拍板 C 版 + 追加棋盘边界）**：与 v1.11 同分支 `feat/card-motion`（当前 `04a6dbe`，已 push；待主人确认合并/部署）。① **幕布揭开入场**（仅首页首次加载）：`sessionStorage['lh-curtain']` 无标记且非 reduced-motion 时，`<body>` 开头 inline 脚本注入 `.curtain`（深墨绿全屏、`aria-hidden='true'`、`html.curtain-armed` 锁滚动 + `scrollbar-gutter: stable` 防位移）；中央等宽 `LIUHUANG`（字距拉宽、浅色微光、上方一条极轻细线）；停 **900ms** → 向上滑出 **800ms** `cubic-bezier(.76,0,.24,1)`（`translateY(0→-100%)`）；2100ms 后清理 class/DOM；**内容阶梯升起**（WAAPI，`motion.ts`）：Hero 小标+身份 → Hero 标题+按钮 → 简介 → 项目标题+卡片，起始延迟 0.90 / 1.02 / 1.14 / 1.26s（每级 **0.12s** 递增，卡片再 70ms stagger），opacity 0→1 + translate 20px→0、500ms；`sessionStorage` 只播一次（同会话刷新不重播）；**无 JS / reduced-motion 无幕布、内容直接可见**；即使 motion 模块加载失败，幕布仍靠纯 CSS 自行滑出并清理（不遮内容、不白屏）；② **微光背景**：`body::before` fixed 双 radial-gradient（左上**天蓝** `rgb(56 189 248)` 600px、右上**紫** `rgb(168 85 247)` 560px），深色 14% / 12%，浅色减半 7% / 6%；纯 CSS 无图片、无动画、不挡内容，全站（BaseLayout）生效；③ **卡片光晕削弱**：`ProjectCard::after` 改单层弱光 `radial-gradient(220px circle at var(--shine-x) var(--shine-y), rgb(255 255 255 / .10), transparent 70%)`；保留倾斜 ±6.5°、阴影、回正、滚动入场；④ **棋盘边界渐变**（刘黄追加）：canvas 边界由亮黄 2px 实线改为渐变描边（primaryStrong 40% → primary 14% @38% → 透明，线宽 ~1.5 CSS px）；`.screen-view` focus-visible 环由 `--arcade-focus` 2px 实线改 1.5px 浅薄荷渐变环（mask exclude），playing/paused/focus 观感一致，不改玩法。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS = launcher 1754 + inline 964 + motion 1309 = **4042B gzip**（v1.11 3318B +724B，其中幕布 inline 457B）；`snake-tv` chunk 5449B gzip 点击后加载、首页不引用；Lighthouse 移动端 首页 100/100/100/100（FCP 0.9s/LCP 0.9s/CLS 0/TBT 0ms）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 与基线持平；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-bg\`。
> **v1.13 + v1.14（D17，2026-12-30，刘黄：幕布退场改粒子消散并优化衔接）**：在 v1.11/v1.12 同一演进线继续（分支 `feat/curtain-dissolve`，worktree `my-blog-curtain`，基于 `feat/card-motion@04a6dbe`；`8e3ccd1` v1.13 → `284d242` v1.14，已 push，待主人实玩确认后合并部署）。① 幕布退场：不再上滑，改为 Canvas 2D 零依赖粒子消散（`LIUHUANG` 文字采样粒子 + 少量尘埃；深色全屏幕布 + 居中等宽 LIUHUANG 字距拉开，停顿 0.45s → 消散 0.8s；幕布底淡出、页面在粒子后浮现；v1.13 初版 0.9s/1.0s 被主人判「衔接不好、不流畅」，v1.14 按指标优化）。② v1.14 时序：停顿 **450ms**、消散 **800ms**、内容在消散开始后 **150ms**（t0+600ms）升起与粒子重叠、阶梯每级延迟 **80ms**（Tier1..4 @t0+600/680/760/840，每级升起 760ms），清理 canvas/幕布 **t0+1250ms**，硬停 1370ms / inline 兜底 1600ms（总 ≤1.6s）。③ 性能：Canvas **DPR ≤1.5**；粒子硬上限 **桌面 1200 / 移动 600**；文字粒子抽稀约 30%（桌面 540 / 移动 230），尘埃减半（桌面 240–480 / 移动 180–250），合计硬 clamp（实测首帧粒子：桌面 985、375 434、320 398）；rAF 循环零分配（TypedArray 结构数组 + Int32Array 分组，按 8 色批量 `fillRect`，无 `new`/无 shadowBlur）；结束立即移除 canvas/清尺寸/清 rAF/定时器。④ 衔接：微光背景 `body::before` 仅幕布激活期间由 0（`curtain-armed`）随消散 800ms 渐入正常（非武装/无 JS/reduced-motion 正常 opacity 1）；粒子用微光同色系（天蓝/紫/薄荷/浅白）短漂移朝两处光源（左上蓝 / 右上紫）散入背景（桌面 26–74px、移动约 16–46px 二次贝塞尔微弧）；内容升起（WAAPI）与消散同缓动 `cubic-bezier(0.33,1,0.68,1)`（JS 同函数 easeOutCubic，透明度 `alpha0·(1-e)` 单调衰减）；⑤ 观感：**去掉粒子拖尾**（每帧清屏只画当前点）、短漂移快速淡出、去 twinkle 不闪烁、结束无残影；保留 `sessionStorage['lh-curtain']` 只播一次、无 JS/reduced-motion 无幕布内容直接可见、Canvas/rAF 失败与 visibilitychange/1600ms 兜底清理、锁滚防跳（gutter padding）、375/320 无横滚、v1.10–v1.12 全部功能。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **6921B gzip**（inline 135+幕布 697+launcher 372+1754+motion 3963；v1.13 6669B、v1.12 4042B）；Lighthouse 首页 100/100/100/100（FCP 0.9/LCP 1.2/CLS 0/TBT 0/SI 2.0）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 不低于 v1.12；实测桌面 1280 消散窗 60.0fps/p95 16.7ms/掉帧 0、375 60.0fps/p95 16.8ms/掉帧 0、320 60fps/掉帧 0；清理实测 1253–1256ms；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-particles-v2\`。
> **v1.15（D18，2026-12-30，刘黄：入场改两段式）**：在 `feat/curtain-dissolve` 继续（`284d242` v1.14 → **`069b18c`**，已 push，待主人实玩确认后合并部署）。① **待机段（最多 4.5s，t0 起）**：深色幕布 + 居中 `LIUHUANG` + 上方细线 + 清晰进入提示「点击或滚动进入」/ 小号 `CLICK OR SCROLL TO ENTER`（底层 `bottom: clamp(44px,12vh,130px)`、呼吸 0.62↔1 2.8s、不抢文字；桌面/375/320 居中不溢出）+ **待机粒子微动**（IdleField：桌面 170 / 移动 100 颗轻粒子，alpha 0.14–0.42、size 0.85–2.0、慢上浮 5–16px/s + 轻摆 + 轻微呼吸，微光同色系；Float32Array 零分配、按色分组批量 fillRect、与消散共用 canvas、DPR≤1.5）。② **触发（首个生效只一次，触发后清定时器/解绑）**：点击/触摸任意处（pointerdown/click/touchstart）、滚轮/触摸滑动（wheel/touchmove capture passive:false + preventDefault 不滚页面）、除 Esc 外任意键；**4.5s 无操作 `setTimeout` 自动触发**（实测 4509–4510ms）。③ **触发后（t1）沿用 v1.14 指标**：消散 800ms（文字 30% 采样 + 尘埃减半，硬上限 1200/600；短漂移朝蓝/紫光源淡出、无拖尾不闪烁）；内容阶梯 t1+150/230/310/390ms（级差 80ms、每级 760ms、同缓动 `cubic-bezier(.33,1,.68,1)`/easeOutCubic）；微光随消散 800ms 渐入；清理 `finish()` t1+~810ms（实测 802–818ms ≤1.6s）；自动路径 t0→清理 ≈5.31–5.32s（≤6.2s）；inline 兜底 5600ms（原 1600 → 适配 4.5s 待机）。④ `sessionStorage['lh-curtain']` 在幕布注入/首次显示时写入，同会话刷新不播；reduced-motion/无 JS 不注入直接可见；模块失败 CSS 4.5s 后自动淡出并清理；canvas/rAF 异常/停摆/visibilitychange/storage 抛错均安全；修复 v1.14 early-return TDZ（`triggersOn` 守卫）。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **7886B gzip**（inline 135 + 幕布 inline 847 + launcher 372+1754 + motion 4778；v1.14 6921B、v1.12 4042B）；Lighthouse 移动端 首页 100/100/100/100（FCP 0.9/LCP 0.9/CLS 0/TBT 60ms/SI 0.9；LCP 仍为幕布下方 0.9s 已绘制的简介段落，真实用户需触发或 4.5s 自动进入）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；性能实测桌面 1280/375/320 待机与消散均 60.0fps、p95≤16.8ms、掉帧 0；粒子实测 idle 169/100/100、dissolve 985/434/398；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-twostage\`。
> **v1.16（D19，2026-12-30，刘黄：进场粒子聚合 + 消散 1.4s + 去提示）**：在 `feat/curtain-dissolve` 继续（`069b18c` v1.15 → **`e63f7de`**，已 push，待主人实玩确认后合并部署）。① **阶段 0 聚合（t0 起 900ms）**：暗幕上散布粒子（中心椭圆范围内随机起点）沿带弧度的二次贝塞尔汇聚落位，拼成粒子版 `LIUHUANG`（文字目标桌面 540 / 移动 230 ≈30% 抽稀；同批附带少量环境尘埃桌面 36/移动 22；总数硬裁上限 1200/600；实测桌面 569 / 375 244）；DOM `.curtain-word` 首帧 opacity 0 由粒子呈现（rAF 失效时 DOM 字留作静态兜底）；easeOutCubic 进度、alpha 渐入；**聚合期间交互不触发**（聚合完成后才挂载交互/自动计时）。② **阶段 1 待机（≤4.5s，聚合完成后起计时）**：粒子固定在落位点保持 LIUHUANG 清晰，仅极轻慢呼吸；**删除 `.curtain-hint` 全部提示文案**（无「点击或滚动进入 / CLICK OR SCROLL TO ENTER」）；点击/触摸、滚轮/触摸滑动（preventDefault）、除 Esc 外按键仍提前触发；4.5s 无操作自动触发（实测 t0+5403–5411ms）。③ **阶段 2 消散 1400ms（t1 起）**：同一批粒子从落位点朝左上蓝/右上紫光源短漂移并 `alpha0·(1−u)^3` 单调淡出（无拖尾/twinkle/残影）；幕布底 1340ms+40ms delay、微光 1400ms 同缓动渐入；内容仍 t1+150ms 起升阶梯 80ms/级（t1+150/230/310/390、760ms、`cubic-bezier(.33,1,.68,1)` 与 JS easeOutCubic 同曲线）；清理 t1+1400ms（实测 cleanupFromTrigger 1409–1417ms）；自动路径总清理 t0+6816–6827ms；inline 兜底 7800ms、模块失败 CSS fallback delay 5400ms；④ **聚合/待机/消散共用同一批粒子**（只采样一次，同一组 Float32Array，19 个数组+groupStart，按 8 色批量 fillRect，rAF 零分配、DPR≤1.5、无 shadowBlur）；⑤ `sessionStorage['lh-curtain']` 只播一次；无 JS/reduced-motion 直接可见；canvas/rAF/visibilitychange/storage/模块拦截兜底通过；回归正常。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **7824B gzip**（inline 135 + 幕布 740 + launcher 372+1754 + motion 4823；v1.15 7886B -62B、v1.14 6921B、v1.12 4042B）；Lighthouse 首页 100/100/100/100（FCP 0.9/LCP 0.9/CLS 0/TBT 40ms/SI 0.9）、projects 100/95/100/100、about 100/100/100/100；实测桌面/375/320 聚合/待机/消散均 60.0fps/p95≤16.8ms/掉帧0；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-assemble\`。
> **v1.17（D20，2026-12-30，刘黄：待机字清晰 + 动态尘埃）**：在 `feat/curtain-dissolve` 继续（`e63f7de` v1.16 → **`83f480f`**，仅改 `src/scripts/motion.ts` +169/-53，已 push，待主人实玩确认后合并部署）。① **文字优先/更清晰**：文字采样 30%→**62%**（60–70%）；总上限提到桌面 **1800** / 移动 **900**，先算尘埃、`textMax = cap − dust`，`pick = min(0.62, textMax/candidates)` 预算优先保字；字形粒子放大（桌面 1.8–2.75px、移动 1.55–2.4px）且 **alpha=1.0**（聚合 0.3→1 渐入、待机恒 1）；待机位置完全冻结不动；实测粒子：桌面 文字 1203 + 尘埃 536 = 1739（尘埃 30.8%）、375 582 + 277 = 859（32.2%）、320 483 + 250 = 733（34.1%）。② **动态环境尘埃**：占总数 30–40%（桌面 536/移动 277·250），分布 72% 全屏均匀含四角 + 28% 中心加权，微光同色系；待机持续缓慢上浮（−4..−14px/s）+侧移（±5px/s）+轻摆（ampX 5–15px/ampY 4–12px，周期 5.5–16s）+ 边缘 wrap 22px 淡出 + alpha 呼吸 0.68±0.32（~6.3s）+ size 呼吸 ±14%（~8.4s），柔和漂移不闪不盖字；与文字仍为同一批粒子（同一 `CurtainField` 扩为 26 个 Float32Array + Uint8 flags，跨聚合/待机/消散复用；消散首帧把尘埃当前位置烘焙进 tx/ty 无跳变）；rAF 零分配、8 色分组批量 fillRect、无 shadowBlur、无拖尾、DPR≤1.5。③ 其余 v1.16 保留（聚合 900ms、待机≤4.5s、点击/触摸/滚轮/滑动/除Esc按键触发、无提示文案、4.5s 自动从待机起（实测 t0+5401–5404ms）、消散 1400ms、内容 t1+150/230/310/390 每级 760ms、清理 t1+1412–1416ms、inline 7800ms/CSS 5400ms 兜底、sessionStorage 只播一次、无 JS/reduced-motion 直接可见、回归正常）。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **8355B gzip**（v1.16 7824B +531B；motion 5353B gzip；v1.12 4042B）；Lighthouse 首页 100/100/100/100（FCP 0.9/LCP 0.9/CLS 0/TBT 50ms/SI 0.9）、projects 100/95/100/100、about 100/100/100/100；桌面/375/320 聚合/待机/消散三段均 60.0fps、p95≤16.8ms、掉帧 0；待机 +0.5s vs +2.5s 逐像素 alpha 差字外 4248px>8（0.38%）/字带仅 124px（尘埃飘过），文字主体 0 位移；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-assemble-v2\`。
> **v1.18（D21，2026-12-30，刘黄：待机文字微律动 + 去上方杂粒 + 取消自动进入）**：在 `feat/curtain-dissolve` 继续（`83f480f` v1.17 → **`1689d6a`**，已 push，待主人实玩确认后合并部署）。① **去掉文字上方多余粒子**：文字采样 mask 删除 LIUHUANG 上方装饰细线（只采字形 `textRect ± 8px`）；新增字区 keep-out 矩形（左右外扩26px、顶部覆盖原细线区、底部+16px），尘埃落位重采样确保在 keep-out 外 10px、待机绘制时区内不画/区外 18px 柔和淡出；字形上方无细线/杂散粒子。② **待机文字轻微律动/呼吸**（不再完全定格）：待机时间 tS 秒，全部字形粒子共享同一相位（原点=文字中心）：scale `1 + 0.015·sin(1.396·tS)`（±1.5%，周期 4.5s，边缘约±2.7px）、lift `−1.6·sin(1.142·tS)`（±1.6px，周期 5.5s）、alpha `0.97 + 0.03·cos(1.396·tS)`（0.94–1.0）；tS=0 时 offset 0/alpha 1；零分配无 jitter 无 blur；实测包围盒宽 314→318→314→310、cy 458.5→457→457.5→459、aboveStripPx=0；触发消散首帧把当前字形（scale+lift）与尘埃（漂移/wrap 后）位置烘焙进 tx/ty 无跳变。③ **取消 4.5s 自动进入**：删除 IDLE_MS/autoTimer；无操作时幕布**一直待机（不限时）**，只有点击/触摸任意处、滚轮/触摸滑动（preventDefault）、除 Esc 外按键触发进入；live 成功后加 `curtain-live curtain-managed`，inline 7800ms 安全定时遇 managed 直接 return（正常待机不被误清）；模块失败/无 managed 时 CSS 兜底仍 5.4s 起淡出、inline 7.8s 清理；live 后 rAF 异常/停摆由点击触发 CSS fallback 清理；实测待机 6s/8.3s（过 inline 7.8s）/10s 均保持待机（curtainOp 1、glow 0），t0+10.9s 点击 → 清理 t1+1413ms；手动触发 cleanupFromTrigger 1413–1417ms。④ 其余 v1.17 保留：文字 62% 采样放大 alpha 1.0（粒子数 桌面 1221+536 尘埃=1757 30.5%、375 573+277=850 32.6%、320 490+250=740 33.8%；上限 1800/900）、尘埃全屏漂移呼吸、聚合 900ms、消散 1400ms 共用同一批粒子、内容 t1+150/230/310/390 每级 760ms、兜底/sessionStorage 一次/无 JS-reduced 直接可见/回归正常。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **8615B gzip**（v1.17 8355B +260B；motion 5477B gzip）；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT 0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；桌面/375/320 聚合/待机/消散均 60.0fps/p95≤16.8ms/掉帧0；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-assemble-v3\`（含 desktop-idle-word-crop/mobile-375-idle-word-crop 放大确认无杂点、idle 6s/10s 长待机）。
> **v1.19（D22，2026-12-30，刘黄：延长消散过程 + 心跳式呼吸）**：在 `feat/curtain-dissolve` 继续（`1689d6a` v1.18 → **`9aac0df`**，已 push，待主人实玩确认后合并部署）。① **消散延长到 2000ms**（原 1400ms；清理实测 `cleanupFromTrigger` 2013–2017ms）：短漂移加大（文字 34–96px×scale、尘埃 24–72px×scale，二次贝塞尔微弧 ±3–13px×scale）；位置 easeOutCubic（与内容同曲线），透明度改 **`alpha0·(1−u)^1.35`**（u=0.5→0.39、0.7→0.20、0.85→0.078、0.945→0.02 停画）→ 文字粒子绘制到 t1+1880ms（114 帧）、dust 到 ~1.6–1.8s，全程可见；幕布底 1940ms+60ms delay、微光 2000ms 渐入；内容仍 t1+150/230/310/390 每级 760ms 同缓动（~1.15s 完成，在粒子消散中渐清晰）；兜底适配（CSS 5.4s 起 1.94s/2.0s；deferredCleanup t0+7480；fallback t1+2080；hardStop t1+2120；inline 7800 仅无 managed）；仍无自动进入（无限待机）。② **心跳式字形呼吸**：周期 **2.8s**，`pulse(p,c,w)=cos²(π/2·(p−c)/w)`（C¹ 平滑，区间外 0）叠加：Lub 主搏（t≈0.30s，宽≈0.21s，scale **+0.030**，314px 宽时边缘每侧 ≈+4.7px）、Dub 次搏（t≈0.44s，+0.14s 后，合成 ≈+0.0195）、Recoil 回弹（t≈0.62s，−0.006，scale 0.994）后回基线静止；lift −1.8/−0.9/+0.5px；alpha 0.93–1.00（主搏 0.93、dub≈0.954、基线 1.0）；统一相位/文字中心、零分配无 jitter；tS=0 时 scale1/lift0/alpha1/速度0；触发首帧按当前心跳变换烘焙字形+尘埃位置无跳变。实测宽 314→322（主搏，bbox +2.55%）→320（dub）→312（回弹）→314，cy 458.5→456.5→459，周期实测 2.79s，`aboveStripPx=0`。③ 其余 v1.18 保留（聚合900ms、无限待机、点击/触摸/滚轮/滑动/除Esc按键触发、无提示、文字62%采样/放大/预算优先保字/上限1800·900/粒子数 1757·850·740、尘埃30–40%全屏漂移、同批粒子、去字上杂粒、兜底/sessionStorage一次/无JS-reduced/回归）。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **8757B gzip**（v1.18 8615B +142B；motion 5612B gzip）；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；三段（聚合/待机/消散 122 帧）桌面/375/320 均 60.0fps/p95≤16.8ms/掉帧0；截图 `C:\Users\hjh\.orca\bots\b\screenshots\curtain-assemble-v4\`（心跳 lub/dub/recoil/rest 裁剪、消散 0/250/500/900/1300/1700/2000ms、移动端、兜底/回归）。
> **v1.20（D23，2026-12-30，刘黄澄清：消散粒子往四周飞出屏幕 + 呼吸是粒子间隙在变不是字体跳动）**：在 `feat/curtain-dissolve` 继续（`9aac0df` v1.19 → **`9278ceb`**，已 push，待主人实玩确认后合并部署；仅改 `src/scripts/motion.ts` +176/-90，CSS/inline/时长/兜底/无限待机同 v1.19）。① **消散 2000ms 向四周 360° 飞出屏幕外**：每个粒子预存方向 `dux,duy`（55% 自字心径向 ±25–45° + 45% 随机 0–2π；文字/尘埃同法）与 `dbow` 弧（±5–14% 文字 / ±4–12% 尘埃），新增 3 个 Float32Array（共 29 个）；触发首帧烘焙当前待机位置（字形=落位+间隙微动偏移；尘埃=漂移/wrap 后），沿方向求到视口边缘出界距离 `tExit` + 余量 70–220px 作为终点（二次贝塞尔弧）；进度 `e=u^1.25` 轻微加速、透明度 `fade=(1−u)^1.35`，`a<0.02` 停画（粒子绘制到 ≈1878ms、114 帧），每帧 clearRect 只画当前点、无拖尾/残影/闪烁；幕布底 1940+60ms、微光 2000ms、内容 t1+150/230/310/390 每级 760ms 同缓动、清理 2014–2016ms、兜底同 v1.19（CSS 5.4s 起 1.94/2.0s、deferred t0+7480、fallback t1+2080、hardStop t1+2120、inline 7800 仅无 managed）；仍无自动进入（无限待机，点击/触摸/滚轮滑动/除Esc按键触发）。实测文字粒子 bbox：T=0 311×28 → 300ms 429×133 → 600ms 606×304（8 扇区均非零）→ 1000ms 876×564 → 1400ms 1182×844（四角 76px）→ 1800ms 1532×1169，1079/1206（89%）已出屏、屏内 127 分布于四边/四角；尘埃 1400ms 时 206 已出屏、四边/四角均有。② **呼吸改为粒子间隙内部移动**（去掉 v1.19 整字 `gScale/gLift`）：每个字形粒子预存固定随机单位方向 `vx,vy` + 幅度（桌面 **1.2–2.6px** / 移动 **0.9–2.0px**），按到 ink bbox 边缘距离/8px 钳制 0.25–1 分轴衰减（最外缘 ≤~0.6px → 字 bbox 稳定），±0.028 周期相位错位；共享 2.8s 心跳包络 `env=pulse(p,LUB)+0.45·pulse(p,DUB)−0.55·pulse(p,REC)`（lub t≈0.30s=1.0、dub t≈0.44s 权重 0.45、recoil t≈0.62s 权重 −0.55，其余 0）；每帧 `pos=(tx+vx·ampX·env, ty+vy·ampY·env)`；字形 alpha 轻呼吸 0.93–1.0；零分配无逐帧随机；tS=0 偏移 0/速度 0；触发首帧烘焙当前偏移后向四周扩散无跳变。实测 31 采样两周期：整字 bbox 恒为 **313×30@(641,458.5)（±0px）**、`aboveStripPx=0`；亮像素数 静息 2752 → 0.32s 3084（+12.1%）→ 0.46s 2962 → 0.63s 2873 → 0.90s 回 2752（周期 2.8s）；字区像素差 lub 峰 2336px（4.38%）/recoil 1007px（1.89%）变化 >20 alpha，放大裁剪字位置大小不变、笔画内粒子与间隙在动、字清晰。③ 其余 v1.19 保留：粒子数 桌面 1206+536=1742（尘埃 30.8%）、375 519+277=796（34.8%）、320 489+250=739（33.8%），上限 1800/900，`textMax` 加 `floor(dustTarget*2.3)` 守尘埃 ≥30%；62% 采样/字形放大/alpha≈1/预算优先；尘埃 30–40% 全屏漂移呼吸+keep-out/去字上杂粒；聚合 900ms；同批粒子；无提示；sessionStorage 一次；无 JS/reduced-motion 直接可见；兜底/回归通过。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **9186B gzip**（v1.19 8757B +429B；motion 6040B gzip）；Lighthouse 首页 100/100/100/100（FCP0.9/LCP1.2/CLS0/TBT0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；三段（聚合/待机/消散 121–122 帧）桌面/375/320 均 60.0fps/p95≤16.8ms/掉帧0；截图 `C:\\Users\\hjh\\.orca\\bots\\b\\screenshots\\curtain-assemble-v5\\`（dissolve 0/300/600/1000/1400/1800/2000ms、心跳 lub/rest 裁剪对比、移动端、兜底/回归）。
> **v1.21（D24，2026-12-30，刘黄对 v1.20 反馈：太紧密、没松弛感）**：在 `feat/curtain-dissolve` 继续（`9278ceb` v1.20 → **`ea5816f`**，已 push，待主人实玩确认后合并部署；改 motion.ts +345/-225、global.css +101/-22、BaseLayout.astro +3/-3；合计 +449/-250）。① **待机无限期 + 提示常驻呼吸**：无自动计时；`curtain-managed` 保正常 live 待机永不被 inline 7800ms/CSS 5.4s 误清；仅点击/触摸（含 touchmove 滑动 preventDefault）/滚轮（preventDefault）/除 Esc 外按键触发；恢复 `<span class="curtain-hint">`（点击或滚动进入 / CLICK OR SCROLL TO ENTER），底部居中 `clamp(48px,12vh,130px)`，聚合期隐藏，待机淡入 0→0.35（500ms/900ms delay）后 `curtain-hint-breathe 2.2s ease-in-out 1400ms infinite` 0.35↔0.90 平滑呼吸（实测周期 2200ms、0.352↔0.898）；触发时读当前 opacity 内联 180ms 过渡淡出（~225ms 到 0），清理时随幕布移除；reduced/noJS 无幕布无提示。② **字号加大 + 轮廓优先/内部抽稀**：`.curtain-word` font-size `clamp(1.75rem,7.5vw,3.2rem)`（桌面 51.2px，原 41.6px）+ weight 600；墨迹桌面 388×38（v1.20 313×28，约 +24%）、375 214.5×21.3、320 213.3×21.3 不溢出；采样 mask alpha>32，**轮廓**=实心像素 8 邻域任一非实心（距边 ~1.5px），按字形列 run 求 8 个字母中心；预算 `dustTarget=round(cap*0.37)`、`textMax=cap-dustTarget`、`rate=min(1,textMax/(O+0.5I))`，轮廓取 `O*rate`（全额优先）、内部取 `I*rate*0.5`（密度=轮廓 50%）；轮廓粒子更大更亮（桌面 2.1–2.9px/移动 1.8–2.5px，alpha 1），内部更小更淡（桌面 1.75–2.3 / 移动 1.5–2.0，alpha 0.84–0.89）；实测粒子数 桌面 **1200**（408 轮廓 + 348 内部 + 444 环境 37.0%）、375 **600**（283+95+222 37.0%）、320 **600**（288+90+222 37.0%）；偏差：新上限 1200/600 下轮廓像素（~1530/866）不能 100% 全采，按「轮廓最高优先级全额配额 + 内部减半」折中（桌面轮廓:内部 54:46）。③ **星群去同步呼吸**（取消 v1.19/v1.20 统一心跳包络与整字缩放/浮动）：每粒子固定随机方向+随机相位+幅度=峰值 50–100%（桌面峰值 2.0px→1.0–2.0px，移动 1.5→0.75–1.5px），周期 **3.2s**，`off=amp*(sin(ωt+phase)−sin(phase))`（tS=0 偏移 0），幅度夹在墨迹 bbox±0.3px 内；无全局 alpha 脉冲、无逐帧随机 jitter；实测 11 采样整字 bbox w 387–388/h 38–40（±1–2px）、aboveStripPx=0；8 列质心方向幅度各异、7–8 列在动；idle+3.28s 与 +0.06s 字区像素差 0（周期 3.2s）。④ **环境粒子 35–40%**：444/222/222（37.0%），更稀更淡更慢——alpha 基 0.176–0.374 × 慢呼吸 0.55–1.0（周期 5.2–9s，峰值 ≤0.374，v1.20 ~0.475）、尺寸 0.9–1.65px + 慢尺寸呼吸、漂移 vx ±3.2 / vy −1.4..−5.6 px/s（v1.20 ±5 / −4..−14）、轻摆 3–8/2.4–6.2px；全屏分布+明暗慢呼吸+边缘淡出/wrap，keep-out 不压字、aboveStripPx=0。⑤ **消散约 1.2s**：`DISSOLVE_MS=1200`；字形粒子沿各自字母中心径向 **±25°**（8 字母中心）、尘埃沿字心径向 ±25°；**错峰** `delayD=0–180ms`（0–15%）、**速度/时长随机** `durD=(1200−delayD)*(0.84–1.0)`；终点=沿方向到视口边界出界距离 + **24–110px** 余量；**弧线** `bow=dbow*dist`（字形 ±0.10–0.26/尘 ±0.09–0.24）；进度 **`e=u²`（初速低、先松动后加速）**、`fade=q^0.75`（到边前可见，a<0.02 停画）；每帧 clearRect 无拖尾/残影/闪烁；触发首帧烘焙当前星群/漂移位置与可见度无跳变；实测文字 T=0 bbox 384×35、T=150 391×50（仅松动）、T=300 453×134、T=500 610×317（8 扇区 [106,51,80,116,133,79,75,116]）、T=800 1004×718、T=1000 1294×972、T=1120 1418×1049；T=1120 出屏/完成 1006/1200（84%），余 194 贴四边四角；`cleanupFromTrigger` 1213–1219ms、绘制 72 帧至 1177–1183ms；内容仍 t1+150/230/310/390 每级 760ms 同缓动（T=300 已半透明上浮重叠）；幕布底 1140+60ms、微光 1200ms；兜底 CSS 5.4s 起 1.14/1.2s、deferredCleanup t0+6680、live fallback t1+1280、hardStop t1+1320、watchdog t1+320、inline 7800 仅无 managed。⑥ 聚合 900ms→待机→消散；DPR ≤1.5；**粒子上限桌面 1200 / 移动 600**；reduced-motion/无 JS 直接进内容；sessionStorage 一次；三段桌面/375/320 均 60.0fps/p95≤16.8ms/掉帧0；兜底/触发/回归通过。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **9845B gzip**（v1.20 9186B +659B；motion 6592B gzip）；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9；LCP 元素 `.curtain-word`）、projects 100/95/100/100、about 100/100/100/100；截图 `C:\\Users\\hjh\\.orca\\bots\\b\\screenshots\\curtain-assemble-v6\\`（待机+提示呼吸+星群 5 帧+放大裁剪、聚合逐帧、消散 0/150/300/500/800/1000/1200ms、375/320、兜底/回归）。
> **v1.22（D25，2026-12-30，刘黄 v1.21 反馈：粒子乱动改过头了）**：在 `feat/curtain-dissolve` 继续（`ea5816f` v1.21 → **`38425b3`**，已 push，待主人实玩确认后合并部署；仅改 `src/scripts/motion.ts` +64/-75；CSS/inline/时间/提示/字号/预算/兜底全部沿用 v1.21）。① **字形呼吸改为同步为主**：删除 v1.21 每粒子独立方向/相位的星群微动；改为全体字形粒子共享同一呼吸相位，`k_i(t)=A_i·0.015·(sin(2πt/3.0+φ_i)−sin(φ_i))`，`pos=T+(T−C)·k_i`（C=`LIUHUANG` 墨迹包围盒中心 `cxW,cyW`；位移=到字形中心距离×呼吸系数，正弦 **±1.5%、周期 3s**，字母间与笔画内间隙同步一张一合）；个体差异只留极小量：每粒子固定 **φ_i∈±0.15 周期**（±0.9425rad）、**A_i∈0.85–1.0**；`tS=0` 偏移恒 0；字形 alpha/尺寸/颜色不变（轮廓 1、内部 0.84–0.89）；触发首帧按 `trigIdleS` 烘焙当前偏移；实测 670 粒子拟合：A min 0.849/mean 0.925/max 1.000（670/670 ∈0.84–1.01）、φ −0.153..+0.146 周期（spread 0.299）、纯径向（正交分量/半径 max 0.0001）；整字粒子 bbox 宽 380.55–390.83（±1.33%）、高 34.06–35.01；canvas 墨迹 静息 387×37 → 0.76s 张开 393×38 → 2.27s 收拢 384×37 → 3.03s 静息 387×37（周期 3.03s）；同步性 t=0.39s 670/670 外扩、t=2.56/2.92s 670/670 内收、t=1.47s 339/321 过零；aboveStripPx=0。② **环境粒子独立、不参与字形呼吸**：尘埃不乘 k，保持 v1.21 慢漂移/明暗呼吸/keep-out；实测尘埃 meanR rest 396.27 → expand 396.24 → contract 396.17（全程 0.15px，若参与 ±1.5% 应 ±5.9px 峰谷 12px）；cy 449.95→437.64 单调上漂 −3.5px/s；444（37.0%）。③ **消散保持 v1.21，仅方向扰动 ±25°→±35°**（字形仍从自身字母中心径向、尘从字心径向）；`DISSOLVE_MS=1200`、错峰 0–180ms、durD 84–100%、余量 24–110px、弧 ±0.10–0.26/±0.09–0.24、`e=u²` 初速低渐进加速、`fade=q^0.75`、clearRect 无拖尾/闪烁/残影；实测文字 T=0 390×35 → T=150 398×49（仅松动）→ T=300 470×133 → T=500 621×313（8 扇区 [95,52,86,117,143,68,70,125]）→ T=800 1024×739（8 扇区 [87,98,89,77,95,101,122,87]）→ T=1000 1305×968（≥331/1200=27.6% 出屏）→ T=1120 1381×1027、**1067/1200=88.9% 出屏/完成**、文字 8 扇区均非零；`cleanupFromTrigger` 1210–1217ms、绘制 72–73 帧至 1178–1192ms；内容 t1+150/230/310/390 每级 760ms 同缓动；幕布 1140+60ms/微光 1200ms；兜底时序不变并复测通过。④ 其余 v1.21 全保留：待机无限（无自动计时，normal live 不被兜底误清，仅点击/触摸/滚轮滑动/除Esc键触发）；提示 2.2s 呼吸 0.35↔0.90（实测 0.352↔0.898、周期 2198ms）+180ms 淡出（0.749→0@223ms），6/8.3/10s 长待机仍呼吸；字号 51.2px/weight600、墨迹约 388×38、375/320 不溢出；轮廓优先/内部抽稀 0.5 密度；粒子数 桌面 1200=408 轮廓+348 内部+444 环境（37.0%）、375 600=283+95+222、320 600=288+90+222；上限 1200/600；聚合 0.9s；DPR≤1.5；reduced/noJS 直接进内容；sessionStorage 一次；三段桌面/375/320 均 60.0fps/p95≤16.8ms/掉帧0；兜底/触发/回归通过。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **9776B gzip**（v1.21 9845B −69B；motion 6523B gzip）；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9，LCP `.curtain-word`）、projects 100/95/100/100、about 100/100/100/100；截图 `C:\\Users\\hjh\\.orca\\bots\\b\\screenshots\\curtain-assemble-v7\\`（breath 多帧+放大裁剪 002/075/150/225/302、hint low/high、dissolve 0/150/300/500/800/1000/1200ms、375/320、兜底/回归）。
> **v1.23（D26，2026-12-30，刘黄 v1.22 反馈：字体太马赛克/乱、消散不够强烈、主界面切换割裂）**：在 `feat/curtain-dissolve` 继续（`38425b3` v1.22 → **`8fb7167`**，已 push，待主人实玩确认后合并部署；改 motion.ts +246/-120、global.css +31/-14；BaseLayout 未改）。**A 字体去马赛克（星尘描边）**：离屏预渲染 10 档柔边圆点 sprite（32×32 径向渐变，外缘约 30% 柔化）+ 1 个中心柔光 sprite，全部改用 `drawImage`（聚合/待机/消散/尘埃统一圆点，无方块 fillRect、无 shadowBlur）；颜色按落位 x 连续扫色 `rgb(56,189,248)→rgb(214,244,255)→rgb(168,85,247)`（10 桶批量），实测 5 等分带 alpha 加权均值 RGB [76,196,249]→[150,222,252]→[203,231,254]→[196,183,252]→[175,110,248] 蓝→薄荷白→紫连贯；层次：轮廓 415（桌面直径 2.43–2.97/移动 2.07–2.53、alpha 1.0）、内部 353（1.95–2.38=轮廓 0.8×/移动 1.66–2.02、alpha 0.501–0.678）、环境 432（**36.0%**，直径 1.15–2.66、alpha 0.098–0.313）→ 桌面 1200、375 600=287+97+216、320 600=293+91+216；字号保持 51.2px/weight600（墨迹静息 387×37、呼吸峰 394×38；375 218.5×20、320 216.7×20）；aboveStripPx=0。**B 消散更强烈**：充能 0–120ms 字形 alpha→1.0（内部 0.50–0.68→1）、半径 ×1.12–1.20，中心 glow sprite（2.4×墨迹宽）alpha 0→**0.30**→0 约 380ms（实测 T60 .092/T100 .265/T120 .295/T150 .293/T300 .103/T500 0；无全屏白闪）；飞行 `e=u^1.8`、`fade=q^0.55–0.65`（每粒子 fadeE）、半径 +10–15%、余量 40–160px、弧线 bow 字形 0.14–0.34/尘 0.12–0.30、错峰 0–150ms、`durD=(1200−delayD)×(0.58–0.96)`、方向 ±35°、尘同外飞；每帧 clearRect 无拖尾/闪烁/残影；实测文字 cloud T=0 390×35 → 100 407×55 → 150 435×90 → **300 563×251** → **500 889×593** → **800 1383×1028、出屏 38.8%** → **1000 出屏 84.6%**（span 1461×1108）→ 1150 出屏 99.9%；cleanupFromTrigger 1208–1216ms、绘制 70 帧至 1139–1148ms。**C 幕布→主界面连贯过渡（夜色化光、粒子散作晨光）**：veil 每帧 inline `(1−vu)^1.6`（vu=clamp((t−40)/1100)，t1+40→t1+1140；72 帧采样单调违例 0、最大帧步 0.024；300ms≈0.66、600≈0.33、900≈0.09、1145=0）；内容仍 t1+150 起升、**级差 70ms**（150/220/290/360）、每级 **900ms**、`cubic-bezier(0.22,1,0.36,1)`、opacity 0→1 + translate 24px→0 + scale 0.992→1；实测 hero .164@213 → .377@263 → .497@296 → .683@363 → .883@496 → 1@995，cards .118@413 → .464@496 → .732@596 → .949@496；`body::before` 微光 0→1 1200ms 同缓动（.291@114 → .718@296 → .976@696）；清理前 veil 已 0，main rect 前后一致 [0,73,1280,1232.52]、sw=cw、无横向跳动、滚轮解锁 250；深色 veil rgb(32,33,30)/(25,26,23)/(19,20,17) 贴近深色页 rgb(31,32,30)；CSS fallback 5.4s 起用 `.curtain-veil-fallback`（rAF 异常兜底，避免覆盖 inline）。**D 保留回归**：同步呼吸 671 粒子 A 0.848–0.999、φ −0.153..+0.145 周期、纯径向；整字宽 381.76–391.72（±1.29%）；环境 meanR 408.17–408.67（不参与）、cy 443.14→435.60 慢漂移；aboveStripPx=0；待机无限+提示 2.2s 呼吸 0.35↔0.90+淡出 0→222ms、6/8.3/10s 长待机；触发/Esc/聚合期忽略/同会话刷新不播；三段桌面/375/320 均 60.0fps/p95≤16.8ms/掉帧0；兜底（模块拦截/getContext null/ rAF 抛错/停摆/hidden/storage）/reduced/noJS/回归（微光、弱光、tilt ±2.86°、棋盘 paused 渐变环、项目入场）通过。验证：`pnpm check` 29 files 0 errors、`pnpm build` 4 页；首页初始 JS **10419B gzip**（v1.22 9776B +643B；motion 7165B gzip）；Lighthouse 首页 100/100/100/100（FCP1.2/LCP1.2/CLS0/TBT50ms/SI1.2，LCP `p.bio-paragraph`）、projects 100/95/100/100、about 100/100/100/100；截图 `C:\\Users\\hjh\\.orca\\bots\\b\\screenshots\\curtain-assemble-v8\\`（idle-word-crop 柔边渐变、dissolve 0/100/150/300/500/800/1000/1150/1200、transition 150/300/500/800/1000/1150、dark、375/320、兜底/回归）。
> **v1.24（D27，2027-01-02，刘黄指示「让执行者A 做隐藏终端彩蛋」）**：在 `main`（v1.23 = `d946518`）上新建 worktree `my-blog-terminal` / 分支 `feat/hidden-terminal`，执行者A 交付 **`2e523be`**（已 push，待主人确认后合并部署；6 文件 +729/-5：新增 `HiddenTerminal.astro`、`terminal-launcher.ts`、`terminal-core.ts`；改 `SiteFooter.astro`、`BaseLayout.astro`、`global.css`）。**构思**：站长留的后门——从屏幕底部呼出的迷你终端（command-palette 尺寸、不占全屏），深色玻璃 + 薄荷/天蓝等宽字 + 细描边/遮罩，与幕布同气质。**入口**：① 任意页按反引号 `` ` ``（不带 Ctrl/Alt/Meta、非 input/textarea/contenteditable、`html.curtain-armed`/`.curtain` 存在或蛇 TV 打开时忽略）；② 页脚右下角极小 `>_` 按钮（`hidden` 由 JS 启用、44×44 命中、低对比、hover/focus 天蓝、`aria-label="打开隐藏终端"` `aria-haspopup=dialog` `aria-expanded`；无 JS 不显示无死控件）；③ `#terminal` hash 打开一次并清 hash（幕布激活期忽略）。**面板**：原生 `<dialog id="secret-terminal">` + showModal；桌面 1280×900 实测 680×414 居中底部 20px，≤639px 宽 calc(100vw−24px)/底部 12px（375→351×320、320→296×273）；背景 rgb(9 15 13 / 94%)、backdrop rgb(6 9 8 / 45%)+blur(2px)、圆角 14px；标题栏 `LIUHUANG://terminal` + 44px 关闭 ×；开场两行 `LIUHUANG://TERMINAL v1.0` / `别找了，这里没有彩蛋 —— 输入 help 看看。`；等宽 13–14px、输出区 role=log aria-live、输入行 `liu@huang:~$` + 透明 input（autocomplete off/spellcheck false）；打开 180ms（opacity+上移 12px）/关闭 120ms，reduced-motion 无动画；`html.terminal-open` 锁滚 + scrollbar-gutter stable；↑↓ 历史（内存 50）；点击面板聚焦输入（关闭按钮除外）。**命令**：`help`（分组：基础/作品导航/外观/彩蛋）、`whoami`、`ls|projects`（01 cpp-snake-game / 02 my-blog）、`open <1|2|cpp-snake-game|my-blog|github|home|projects|about>`（外链 `_blank noopener noreferrer`、站内跳转）、`theme [light|dark]`（与 html[data-theme]/localStorage['theme']/ThemeToggle aria-label/data-effective 完全同步）、`snake`（首页先关终端再 `document.dispatchEvent(new CustomEvent('snake-tv:open'))` 打开蛇 TV；非首页提示回首页）、`curtain`（首页清 `sessionStorage['lh-curtain']` 后 reload 重播幕布；非首页/reduced 提示）、`date`、`echo`、`clear`、`exit|quit`、`sudo ...`（趣味）、未知提示；输出一律 textContent 防 XSS。**工程/体积**：launcher eager 679B gzip + 懒加载 `terminal-core` 3058B gzip（首次打开才请求）；Vite 拆 preload-helper（+178B 开销）；首页初始 JS 11363B gzip（同法基线 10508B，+855B；对 v1.23 引用值 10419B 为 +944B，≤1KB）；非首页新增约 1.6KB gzip（此前无外部模块 JS）。**验证**：`pnpm check` 32 files 0 errors/0 warnings/0 hints、`pnpm build` 4 页；Lighthouse 首页 100/100/100/100（FCP/LCP 0.9/TBT 30ms/SI 0.9）、projects 100/95/100/100、about 100/100/100/100；功能实测全通过（三入口、焦点回归、命令逐条、snake 首页开 TV/非首页提示、curtain 重播、theme 双向同步、XSS 纯文本、幕布激活期不响应且原交互不受影响、无 JS 页脚无按钮、375/320 无横滚、回归 v1.10–v1.23 正常）；截图 `C:\\Users\\hjh\\.orca\\bots\\a\\screenshots\\hidden-terminal\\`。偏差：reduced-motion 下原生 input caret 仍闪（其余动画全关）；输入框内按 ` 作为字符输入（关闭用 Esc/exit/×/遮罩）；幕布待机按 ` 不打开终端但仍按原逻辑触发幕布释放。
> **v1.9（D13，2026-12-28）**：贪吃蛇降级为**项目卡片彩蛋**（不删除）——首页移除「复古电视机 · 贪吃蛇」整块（顺序 Hero → 简介摘要 → 项目 → 页脚）；入口与 `cpp-snake-game` 卡片联动：桌面 hover / 聚焦时右下角浮出「▶ 试玩」（兄弟按钮，不嵌在整卡 `<a>` 内），触屏 / 窄屏常驻可见（≥44px）；点击从卡片位置展开弹层（原生 `<dialog id="snake-tv-dialog">`）直接开玩，Esc 或关闭按钮退出、焦点回触发按钮；**懒加载**（未触发不加载游戏 JS）；保留 v1.6 玩法 / 键盘 / 触控 / 暂停重开 / 最高分 / reduced-motion / 无 JS 无死按钮；预留 `document` 事件 `snake-tv:open` 给未来隐藏终端。实现分支 `feat/blog-v1` = `9b2363c`（已 push，待主人确认合并 / 部署；线上仍 v1.8）。

**两份文档的分工与冲突处理**

- 本文件负责：目标与范围、信息架构、路由、内容模型、数据规则、技术选型、目录与命名、组件契约、SEO / 可访问性 / 性能基线、里程碑与验收标准（DoD）、部署草案。
- `docs/design.md` 负责：视觉方向、设计 token、字体字号、栅格与间距、组件与页面视觉规范、响应式、交互与可访问性细节。
- 冲突时：**页面清单、路由、数据结构、技术约束以本文件为准；纯视觉与版式细节以 `docs/design.md` 为准**；无法自行判断时升级给 pm。

---

## 0. 定位与待确认的假设

### 0.1 主人已确认（2026-12-24；2026-12-25 更新见 D8–D11）

| 编号 | 决定 | 内容 | 影响面 |
|---|---|---|---|
| D1 | 站名 / 显示名 / 简介（2026-12-28 主人确认） | **站名「刘黄的作品集」；显示名「刘黄」；Hero 身份行 / 一句话简介「汕头大学计算机科学与技术大一 · 往 AI 全栈走」**；站点描述用 bio 原文；简介占位已替换为真实内容（见 A1 / A2） | `SITE.title` / `SITE.profile.name` / `SITE.profile.headline` / `SITE.description` |
| D2 | 定位与目标读者（2026-12-24；已由 D8 / D9 / D12 取代，原「一人简介个人主页 + 博客」口径作废） | 最新定位见 D12（个人作品集：汕头大学计算机科学与技术大一、往 AI 全栈方向；招聘方与同行 30 秒扫清「他是谁、做过什么」） | —（历史记录，不再生效） |
| D3 | 视觉气质 | 同意默认方向：编辑杂志感 / 纸张质感、暖纸底 + 陶土红、暖黑深色，先出一版；视觉细节由 `docs/design.md` 负责 | 全部视觉 |
| D4 | 域名 | 暂无；先用占位 site URL `https://example.com` | canonical、OG、RSS 绝对链接 |
| D5 | 标签 + 按年归档（2026-12-24；**v1.5 随文章模块暂停，见 D10**） | 原决定：保留；归档为导航独立页面（`/archive/`，按年份分组全部文章）；标签用于主题聚合（标签索引 `/tags/` + 标签页 `/tags/<tag>/`）。v1.5 起随文章模块暂停，不生成页面 | 内容模型、路由、导航 |
| D6 | 联系入口策略 | 字段可配置；未配置时整块隐藏，不显示占位、不编造账号 / 假链接 | `SITE.contact`、首页 CTA、关于页、页脚 |
| D7 | `bots/` 移出公开仓库（2026-12-24 主人决定） | `bots/` 不保留在公开仓库：执行 `git rm -r --cached bots`（只从 Git 索引移除，保留本地磁盘上的 `bots/` 供 Orca 使用）并在 `.gitignore` 追加 `bots/`；不改写历史、不 force push，初始提交 `faeaba9` 中仍留有 `bots/` 记录；当前及后续提交不再包含 `bots/` | 仓库内容、本地 Orca 模板、`.gitignore` |
| D8 | 定位调整为「个人简介为主 + GitHub 项目展示、文章为辅」（2026-12-25 主人指示） | 主人原话：「希望这个博客更多的是介绍我这个人，类似个人简介，然后可以把我 GitHub 上的项目通过超链接直接点击进入对应 GitHub 仓库，我不是主要发文章这些」。站点改为：**首页先介绍主人（姓名 / 一句话简介 / 简介摘要 / 技能或关注方向），紧接着展示 GitHub 项目（点击卡片直达仓库），文章退居次要**（保留文章列表 / 详情 / Markdown / 标签 / 归档 / RSS，但弱化入口与篇幅，首页「最近写作」最多 2 篇）；新增 `/projects/` 项目页；导航为 **首页 / 项目 / 文章 / 关于**（归档、标签保留为文章子页面，入口在 `/posts/` 页头与文章详情）；关于页保留为更详细的一人简介 | 全站定位、首页、导航、页面清单、内容模型、M2 任务与验收 |
| D9 | 2026-12-25 主人补充答复：**个人作品集展示网页（portfolio showcase）** | ① 定位更明确：介绍自己 + 展示作品（GitHub 项目），配上喜欢的 UI 与动效；文章继续保留但更次要。② 显示名继续占位「**刘黄**」；身份 / 一句话简介用「**汕头大学计算机科学与技术大一 · 往 AI 全栈走**」（2026 届，数学与计算机专业）；其余简介内容用占位。③ 项目只展示 **2 个**：`cpp-snake-game` 与 `my-blog`，**不放 StudyHub**；默认描述与关键词从各自 README 提炼（见 4.3）。④ 动效政策：解除「无动效 / 无滚动动画」限制——**动效由 `docs/design.md` 规范**，尊重 `prefers-reduced-motion`，不得阻塞内容 / 影响可读性与性能，不自动播放音视频。⑤ 首页「最近写作」更次要：原采用最多 **2 篇**（`homeLatestCount: 2`），位于项目之后（v1.5 首页「最近写作」已整体移除，见 D10）。 | 定位、Hero 文案、项目数据、动效规范、首页文章区、验收与待确认问题 |
| D10 | 2026-12-25 主人指示：关闭文章界面（文章模块暂停） | 移除首页「最近写作」「查看全部文章」、导航「文章」、文章卡片 / 链接、页脚 RSS；不再生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`（Nginx 自定义 404 承接）；文章源文件与组件保留为待恢复资产（见第 13 节）；**D12：继续暂停、不默认恢复，主人不写博客文章，`src/parked/posts/` 保留不动** | 范围、信息架构、导航、首页、页脚、路由、组件 / 内容资产 |
| D11 | 2026-12-25 主人新想法（pm 澄清后的准确范围）：**首页复古电视机内可玩贪吃蛇 + cpp-snake-game 原版蛇身 / 文字美化** | 主人原话：「是在这个博客那加一个复古电视机，里面是贪吃蛇，点击就有动效然后可以游玩，贪吃蛇本身那里把蛇身还有文字那些规格弄得美观一点就行」。处置：① **my-blog**：首页项目区之后、页脚之前新增「复古电视机 · 贪吃蛇」section（`SnakeTv.astro` + `src/scripts/snake-tv.ts`）：待机屏（雪花 / 待机 + 「点击开机 / PRESS START」）→ 点击或聚焦后按 Enter / 空格 → 约 1.36s（1360ms 五阶段） 七八十年代穿越风开机动效（可跳过 / 任意键直接开局）→ 电视屏幕内直接游玩（30×24 格、WASD / 方向键、防 180° 掉头基于上次实际移动方向、随机食物、变长 + 计分、撞墙 / 撞自己 GAME OVER、约 100ms / 格、输入缓冲不丢转向、暂停 / 重开、分数 + 最高分 `localStorage['snakeTv.highScore']`、可选合成音效默认静音、手机触控方向键、reduced-motion 降级、无 JS 提示）；**不新增路由**（无 `/play/snake/`）、不动 3 项导航、不动 `/projects/` 项目卡（整卡 GitHub 外链不变）、不恢复文章、不改 `PROJECTS` / `SITE` 结构；② **配套 `hjh20260630/cpp-snake-game` 仓库**（C++/EasyX，独立仓库）：只美化 `lesson1.cpp` 的蛇身绘制（分段 / 圆角 / 渐变或高光、蛇头带朝向眼睛等）与文字规格（分数 / GAME OVER / 重开提示的字体、字号、颜色、居中 / 位置，顺手修正 README 记录的 GAME OVER 位置 bug），并更新其 README；玩法逻辑、文件结构、C++ / EasyX 技术不变；不建 `web/`、不做网页版；执行者克隆该仓库，从 main 建 `feat/retro-visuals` 分支提交并 push，pm 验收后合并其 main。**此前误读的 `/play/snake/` 独立页、`/projects/` 试玩 iframe 预览、`PROJECTS.playUrl`、cpp-snake-game `web/` 网页版全部作废。** | 首页顺序、`SnakeTv`、`src/scripts/snake-tv.ts`、§7.8、`cpp-snake-game` 仓库、任务 / 验收 / 风险 / README |
| D12 | **2026-12-28 方向定案（2026-12-25 定案、2026-12-28 再确认）：博客方向定案为「个人作品集」（不是博客）** | 定位：**汕头大学计算机科学与技术大一、往 AI 全栈方向走**的个人作品集；观众：招聘方与同行，30 秒扫清「他是谁、做过什么」。页面：首页（简介 + 项目）/ 项目 / 关于；文章模块继续暂停、不默认恢复（主人不写博客文章），`src/parked/posts/` 保留不动。参考学长站（continueyn.site、qqhamburger.top）的形态：个人简介 + 项目展示、带互动感和小彩蛋；借鉴思路，不照搬设计。精力顺序：① 占位替换真实简介（站名、显示名、bio、focus、doing、interests、about，等主人确认，不编造）② 项目卡片做精 ③ 互动与彩蛋（卡片倾斜 + 滚动入场、隐藏终端，任务说明主人另行下发）④ 域名 + HTTPS（主人确认域名后再动）。站名 / 标题占位（刘黄的作品集 / 刘黄 / 占位简介）保留并标【待主人确认】，不自行填写个人信息 | 定位、首页 / 关于文案、精力顺序、待确认清单、里程碑与后续任务 |
| D13 | 2026-12-28 主人决定：**贪吃蛇降级为项目卡片彩蛋**（不删除） | 首页移除 SnakeTv 整块展示（项目区只留项目卡片，首页顺序 Hero → 简介摘要 → 项目 → 页脚）；入口与 `cpp-snake-game` 卡片联动：hover/focus 右下角小电视「▶ 试玩」按钮（兄弟元素，不在整卡 `<a>` 内），触屏 / 窄屏常驻 ≥44×44px；点击从卡片位置展开弹层（原生 `<dialog>`）直接开玩；Esc 或关闭按钮退出、焦点回触发按钮；懒加载（未触发不加载游戏 JS；首页初始 JS ≤ v1.8 约 5.25KB gzip；Lighthouse 不低于）；保留 v1.6 玩法 / 键盘 / 触控 / 暂停重开 / 最高分 / reduced-motion / 无 JS 无死按钮；为隐藏终端预留 `document` 事件 `snake-tv:open`；只改呈现与触发、不改玩法逻辑、不引第三方库 | 首页、ProjectCard、SnakeTv（dialog）、懒加载与验收 |
| D14 | 2026-12-28 主人拍板（小智确认；`docs/task-snake-crt-fullscreen.md` + 返工 `docs/review-snake-v110-rework.md` + 刘黄参考图）：**贪吃蛇彩蛋改「CRT 开机」+ 全屏街机界面 + 霓虹大蛇封面待机**（替换被否的 dive 版并删光旧 boot/snow） | 点击试玩仅 `crt-power-on`（~650ms/540ms，≤700ms，easeOutQuint，transform/filter）；全屏 100vw×100dvh 无边框；待机封面按参考图：居中 `SNAKE`+`LIUHUANG ARCADE · 2026`、右上 ✕ EXIT、左竖排 SCORE/HI-SCORE、右 ♥♥♥、中央大型内联 SVG 霓虹盘绕大蛇、底部闪烁 PRESS SPACE TO START、最底操作提示、四角取景框 + 网格/径向辉光/RGB 条纹/扫描线/暗角/反光/亮带；待机不放棋盘/小蛇；Space/Enter/点击开始 → 实际 30×24 棋盘游戏（玩法参数规则不变）；Esc/EXIT 反向关机 ~450ms 后关闭焦点回归；reduced-motion 直接显示；保留 v1.9 卡片入口/懒加载/键盘触控/暂停重开最高分/深色/无 JS；不引库 | 首页彩蛋全屏封面与游戏界面、SnakeTv、snake-tv.ts、launcher、验收 |
| D15 | 2026-12-29 刘黄派活（已选定倾斜手感）：**项目卡片 3D 倾斜流光 + 首页简介/项目区滚动入场** | 卡片跟随鼠标 `rotateX/rotateY` 最大 6–8°（实作 ±6.5°）+ 柔和随光高光（位置随鼠标）+ 阴影变化，离开平滑回正；原生 JS `pointermove` + CSS 变量 + `requestAnimationFrame` 节流，零库；仅细指针设备启用、触屏不倾斜不影响点击；首页简介/项目区进入视口淡入 + 上浮 12–16px（实作 14px）、400–600ms（实作 520ms）、IntersectionObserver 只播一次；无 JS 默认可见；`prefers-reduced-motion` 全禁；深浅正常/375·320 无横滚；只用 transform/opacity、不新增图片字体；Lighthouse 不降 | `ProjectCard`、`ProfileSummary`、首页/`/projects/`、`src/scripts/motion.ts`、`global.css`、验收 |
| D16 | 2026-12-29 刘黄拍板 C 版 + 追加：**幕布揭开入场 + 微光背景 + 卡片光晕削弱 + 棋盘边界渐变** | 首页首次加载深色全屏幕布（居中 `LIUHUANG` 等宽字距拉开），停 0.9s → 上滑 0.8s `cubic-bezier(.76,0,.24,1)`；内容阶梯升起（每级延迟 0.12s）；`sessionStorage` 只播一次；reduced-motion / 无 JS 内容直接可见不白屏；深色底两团微光（左上蓝 14%、右上紫 12%、半径 500–600px，浅色减半 7%/6%，纯 CSS 不漂移）；卡片两层光晕改单层弱白光 ≤10%；棋盘边界/焦点环改浅色渐变（去亮黄实线）；保留倾斜 6–8° 与滚动入场 | `BaseLayout`、首页 `motion.ts`、`global.css`、`ProjectCard`、`SnakeTv`、`snake-tv.ts`、验收 |
| D17 | 2026-12-30 刘黄：幕布退场改**粒子消散**（v1.13）并优化衔接（v1.14） | 深色幕布 0.45s 停顿 → 0.8s 粒子消散（Canvas 2D 零库；无拖尾/短漂移/快淡出/不闪不留残影）；内容消散+150ms 起升阶梯 0.08s/级，总 ≤1.6s；DPR≤1.5、粒子硬上限 1200/600、文字抽稀 30%、尘埃减半、rAF 零分配、结束立即清 canvas；微光随消散渐入、粒子同色系散向光源化入背景、升起与消散同缓动 cubic-bezier(0.33,1,0.68,1)；sessionStorage 只播一次、无 JS/reduced-motion 直接可见、兜底清理；Lighthouse 首页 100/100/100/100 不低于 v1.12、桌面/375 60fps 无掉帧；分支 feat/curtain-dissolve 284d242 待主人实玩确认后合并部署 | `BaseLayout`、`motion.ts`、`global.css`、验收 |
| D18 | 2026-12-30 刘黄：**幕布入场改两段式**（待机粒子微动 + 点击/滚动进入提示 + 4.5s 无操作自动进入） | 待机段 ≤4.5s：深色幕布 + LIUHUANG + 微动粒子（桌面170/移动100、零分配 rAF、60fps）+ 提示「点击或滚动进入 / CLICK OR SCROLL TO ENTER」；点击/触摸、滚轮/触摸滑动（preventDefault）、除 Esc 外按键触发；4.5s 无操作自动触发；触发后沿用 v1.14 消散 800ms + 内容 t1+150ms 起升（阶梯80ms/级、同缓动）+ 清理 ≤1.6s；sessionStorage 只播一次；无 JS/reduced-motion 直接可见；兜底适配 4.5s（inline 5600ms/模块失败 CSS 4.5s 淡出清理）；Lighthouse 100/100/100/100 与 v1.12 持平（LCP 仍取幕布下已绘制简介）；桌面/375/320 60fps 掉帧 0；分支 feat/curtain-dissolve 069b18c 待主人实玩确认后合并部署 | `BaseLayout`、`global.css`、`motion.ts`、验收 |
| D19 | 2026-12-30 刘黄：**进场粒子聚合拼成 LIUHUANG 后待机；消散放慢到 1.4s；聚合与消散共用同一批粒子；去掉进入提示文案** | 阶段0 聚合 900ms（散布粒子汇聚拼字，DOM 字隐藏由粒子呈现，聚合期间不触发）；待机 ≤4.5s（粒子字清晰+微呼吸，无任何提示文案；点击/滚轮滑动/除Esc按键触发；4.5s 无操作自动，从待机起算）；消散 1400ms（同批粒子朝光源短漂移淡出，无拖尾/闪烁/残影；幕布/微光 1.4s 过渡；内容 t1+150ms 起升阶梯80ms/级，清理 t1+1400ms）；同一批粒子（采样1次、同组 Float32Array、30% 抽稀+尘埃36/22、上限1200/600、DPR≤1.5、零分配rAF、8色批量fillRect）；inline兜底7800ms/CSS fallback 5400ms；sessionStorage一次、无JS/reduced-motion直接可见；fcps: 60fps 三段、Lighthouse 100/100/100/100、首页JS 7824B gzip；分支 feat/curtain-dissolve e63f7de 待主人确认后合并部署 | `BaseLayout`、`global.css`、`motion.ts`、验收 |
| D20 | 2026-12-30 刘黄：**待机字定格但清晰 + 周围动态环境尘埃** | 文字采样 60–70%（实作 62%）、字形粒子放大（桌面1.8–2.75px/移动1.55–2.4px）、alpha=1.0、字位冻结；预算优先保字、总上限桌面1800/移动900（实测文字+尘埃：1203+536=1739、582+277=859、483+250=733）；尘埃占 30–40%、全屏分布、待机缓慢上浮/侧移/轻摆+呼吸（不闪不盖字、边缘淡出）、同批粒子复用（26 Float32Array + flags，跨聚合/待机/消散）；消散首帧烘焙尘埃位置无跳变；其余 v1.16 行为全保留；三段 60fps 掉帧0、Lighthouse 100/100/100/100、首页JS 8355B gzip；分支 feat/curtain-dissolve 83f480f 待主人确认后合并部署 | `motion.ts`、`global.css`、`BaseLayout`、验收 |
| D21 | 2026-12-30 刘黄：**待机文字轻微律动/呼吸 + 去掉文字上方多余粒子 + 取消 4.5s 自动进入（一直待机）** | 采样 mask 删除上方细线、字区 keep-out（尘埃避开/淡出），字上方无杂点；待机字形统一相位微动：scale ±1.5%（4.5s）+ lift ±1.6px（5.5s）+ alpha 0.94–1.0（4.5s），零分配无 jitter，tS=0 从 0 起，触发时烘焙当前偏移无跳变；无操作时幕布无限期待机（无 autoTimer），点击/触摸、滚轮/滑动、除Esc按键触发；`curtain-managed` 防 inline 7800ms 误清，模块失败 CSS 5.4s 兜底仍有效；其余 v1.17 保留；三段 60fps 掉帧0、Lighthouse 100/100/100/100（TBT 0ms）、首页JS 8615B gzip；分支 feat/curtain-dissolve 1689d6a 待主人确认后合并部署 | `motion.ts`、`BaseLayout`、`global.css`、验收 |
| D22 | 2026-12-30 刘黄：**消散再延长（感受过程）+ 心跳式呼吸（粒子间隙、有张力）** | DISSOLVE 1400→**2000ms**（短漂移文字34–96/尘埃24–72px，透明度 `(1-u)^1.35` 使粒子绘制到 t1+1880ms，清理 2013–2017ms；幕布1940+60/微光2000ms；内容仍 t1+150/230/310/390 760ms 同缓动；兜底适配；无自动进入）；待机字形改心跳周期 **2.8s**：Lub +3.0%(t0.30s) → Dub 合成 +1.95%(t0.44s) → Recoil −0.6%(t0.62s) → 静止，lift −1.8/−0.9/+0.5px，alpha 0.93–1.0；实测宽 314→322→320→312→314、cy 458.5→456.5→459、周期 2.79s；统一相位零分配、触发烘焙无跳变、字清晰无杂粒；三段60fps掉帧0；Lighthouse首页100/100/100/100（TBT 0ms）、projects 100/95/100/100、about 100/100/100/100；首页JS 8757B gzip；分支 feat/curtain-dissolve 9aac0df 待主人确认后合并部署 | `motion.ts`、`global.css`、`BaseLayout`、验收 |
| D23 | 2026-12-30 刘黄澄清：**消散粒子往四周飞出屏幕外 + 呼吸是粒子间隙内部在变（不是整字跳动）** | 消散 2000ms：每粒子 360° 方向（径向±25–45°/随机）+ 出界距离+余量 70–220px，`e=u^1.25`、`fade=(1−u)^1.35`、画到≈1878ms（114帧）、清理 2014–2016ms、无拖尾/闪烁/残影；实测 600ms 606×304、1400ms 1182×844（四角 76px）、1800ms 89% 出屏、四边/四角均有；去整字 scale/lift，字形粒子内部微动 1.2–2.6px（移动 0.9–2.0）由 2.8s 心跳包络（lub 1.0@0.30s、dub 0.45@0.44s、recoil −0.55@0.62s）驱动，边缘阻尼+相位错位，alpha 0.93–1.0；实测整字 bbox 恒 313×30@(641,458.5)、亮像素 +12.1% 随搏动起伏、字清晰、aboveStripPx=0；150+ 粒子数 1742/796/739（尘埃 30.8/34.8/33.8%）；三段 60fps 掉帧0；Lighthouse 首页 100/100/100/100（TBT 0ms）、projects 100/95/100/100、about 100/100/100/100；首页 JS 9186B gzip；分支 feat/curtain-dissolve 9278ceb 待主人确认后合并部署 | `motion.ts`、验收 |
| D24 | 2026-12-30 刘黄（v1.20 反馈：太紧密没松弛感）：**粒子入场松弛化** | 待机无限期+`curtain-managed` 不被兜底误清，仅点击/触摸/滚轮滑动/除Esc键触发；恢复常驻提示「点击或滚动进入 / CLICK OR SCROLL TO ENTER」2.2s 呼吸 0.35↔0.90，触发 180ms 淡出；字号 41.6→51.2px（墨迹 388×38，+24%）；轮廓优先（实心像素邻域边缘，全额配额）+内部抽稀至轮廓 50%（更小更淡，留白），桌面 1200=408+348+444、375/320 600=283+95+222/288+90+222；去同步星群呼吸（每粒子固定随机相位+50–100% 幅度，±1–2px，周期 3.2s，整字 bbox 稳定 387–388×38–40）；环境 37.0% 更稀更淡更慢（峰值 ≤0.374，漂移 ±3.2/−1.4..−5.6）；消散 1200ms：按字母中心径向±25°+速度随机+错峰 0–180ms+弧线，`e=u²` 先松动后加速，`fade=q^0.75`，T=150 仅松动→T=500 610×317→T=800 1004×718→T=1120 84% 出屏，清理 1213–1219ms，内容 t1+150 起升重叠；三段 60fps 掉帧0；Lighthouse 首页 100/100/100/100（TBT0，LCP `.curtain-word`）、projects 100/95/100/100、about 100/100/100/100；首页 JS 9845B gzip；分支 feat/curtain-dissolve ea5816f 待主人确认后合并部署 | `motion.ts`、`global.css`、`BaseLayout`、验收 |
| D25 | 2026-12-30 刘黄（v1.21 反馈：粒子乱动改过头了）：**呼吸修正——同步为主、微差极小；环境不参与；消散扰动 ±35°** | 删除 v1.21 星群独立方向/相位；全体字形粒子共享相位 `k=A·0.015·(sin(2πt/3+φ)−sinφ)`、`pos=T+(T−C)·k`（C=墨迹中心），±1.5%/周期 3s 同步张合；φ≤±0.15 周期、A 85–100%（实测 670 粒子 A 0.849–1.000、φ −0.153..+0.146、纯径向）；整字墨迹 387→393→384×37（周期 3.03s，±1.33%），670/670 同向外扩/内收；tS=0 偏移 0；环境 444（37%）独立慢漂移不参与（meanR 变 0.15px）；消散保持 v1.21（1.2s、初速低后加速 e=u²、错峰、速度随机、弧线），仅扰动 ±25°→±35°：T=150 仅松动→T=500 621×313→T=800 1024×739→T=1120 88.9% 出屏，清理 1210–1217ms；其余 v1.21 保留；三段 60fps 掉帧0；Lighthouse 首页 100/100/100/100（TBT 0ms）、projects 100/95/100/100、about 100/100/100/100；首页 JS 9776B gzip；分支 feat/curtain-dissolve 38425b3 待主人确认后合并部署 | `motion.ts`、验收 |
| D26 | 2026-12-30 刘黄（v1.22 反馈：字体太马赛克乱、消散不够强烈、主界面切换割裂）：**星尘描边 + 强烈消散 + 连贯过渡** | A：柔边圆点 sprite（drawImage）+ 按 x 蓝→薄荷白→紫连续渐变（10 桶），轮廓 415（2.43–2.97px/alpha1）+内部 353（0.8×/alpha0.50–0.68）+环境 432（36.0%，1.15–2.66px/alpha0.10–0.31），桌面 1200/移动 600，无方块/shadowBlur；B：充能 0–120ms alpha→1、半径×1.12–1.20、中心 glow 0→0.30→0 /380ms；`e=u^1.8`、`fade=q^0.55–0.65`、半径+10–15%、余量40–160px、弧线0.14–0.34/0.12–0.30、错峰0–150ms、durD 0.58–0.96、±35°；实测 T300 563×251、T500 889×593、T800 1383×1028（38.8% 出屏）、T1000 84.6% 出屏、清理 1208–1216ms；C：veil `(1−u)^1.6` t1+40→1140ms 单调（300ms .66/600 .33/900 .09），内容 150/220/290/360 每级 900ms cubic-bezier(0.22,1,0.36,1) 上浮 24px+scale .992→1，微光 1200ms 同缓动，深浅主题一致，cleanup 前 veil 0 无闪无跳；D：同步呼吸/提示/待机无限/环境独立/上限/DPR/reduced/noJS/同会话一次/兜底/回归全通过；三段 60fps 掉帧0；Lighthouse 首页 100/100/100/100（FCP1.2/LCP1.2/TBT50ms）、projects 100/95/100/100、about 100/100/100/100；首页 JS 10419B gzip；分支 feat/curtain-dissolve 8fb7167 待主人确认后合并部署 | `motion.ts`、`global.css`、验收 |
| D27 | 2027-01-02 刘黄：**隐藏终端彩蛋**（执行者A） | 底部呼出迷你 TTY（dialog 680×414/375→351×320/320→296×273，深色玻璃+薄荷/天蓝等宽字）；入口 `` ` `` / 页脚 `>_`（hidden、44px、aria、无 JS 无死按钮）/ `#terminal`；命令 help·whoami·ls|projects·open·theme·snake（首页 dispatch snake-tv:open）·curtain（清 lh-curtain reload）·date·echo·clear·exit·sudo；纯 textContent；eager launcher 679B gzip + 懒加载 core 3058B gzip；首页 JS 11363B gzip（+855B）、非首页 +1.6KB；check 32 files 0 errors；Lighthouse 三页 100/95/100/100 持平；分支 feat/hidden-terminal 2e523be 待主人确认后合并部署 | `HiddenTerminal.astro`、`terminal-launcher.ts`、`terminal-core.ts`、`SiteFooter.astro`、`BaseLayout.astro`、`global.css`、验收 |

**v1.6 范围补充（2026-12-25，D11）**：`cpp-snake-game` 的视觉美化属外部仓库，不进入 my-blog 构建；my-blog 仍为 v1.5 的 3 项导航 / 无文章界面 / 文章暂停；首页增加一个 `SnakeTv` 互动彩蛋，不新增页面或路由。`docs/design.md` v1.5 已按 v1.5 对齐；`docs/design.md` v1.6 已按本文件 v1.6 对齐（`docs/design-v1.6-snake-arcade`，`1f76507`，基于 main `7bbaf85`：首页第四块复古 CRT 电视贪吃蛇、1360ms 五阶段穿越开机、触屏布局等，见 3.4）。

**仓库与协作现状（2026-12-24，以 `git ls-files` 为准）**：远程 `origin = git@github.com:hjh20260630/my-blog.git`；本地 `main` 与 `origin/main` 在初始提交 `faeaba9`（chore: initial commit - blog plan, design docs and bot templates）同步，该历史提交仍包含 `.gitignore`、`README.md`、`docs/` 与 `bots/`（未改写历史）。**`bots/` 已按主人决定移出仓库**：从 Git 索引移除（`git rm -r --cached bots`），由 `.gitignore` 忽略，仅保留在本地供 Orca 使用；当前分支及后续提交不再跟踪 `bots/`。`.gitignore` 覆盖 `node_modules/`、`.pnpm-store/`、`dist/`、`.astro/`、`.output/`、`coverage/`、`.env`、`.env.*`、`*.log`、`.cache/`、`.turbo/`、`.vscode/`、`.idea/`、`.DS_Store`、`Thumbs.db`、`bots/`。GitHub 协作流程见 10.1 与 README「协作与提交规范」。

### 0.2 仍为假设（待主人确认）

| 编号 | 假设 | 当前取值 | 影响面 |
|---|---|---|---|
| A1 | 站点描述（SEO）【已确认 2026-12-28】 | 用主人确认的 bio 原文：「汕头大学计科大一，正在把自己往 AI 全栈方向推。蓝桥杯 C/C++ 组备赛中，喜欢把学到的东西做成能跑的作品。」 | `SITE.description`、meta description |
| A2 | 个人资料内容【已确认 2026-12-28】 | `profile.name`「刘黄」；`profile.headline`「汕头大学计算机科学与技术大一 · 往 AI 全栈走」；`profile.bio` 单段 = bio 原文；`profile.focus` `[C++ / AI 全栈 / Agent 工程化]`；`doing` `[{ title: 备战 2027 蓝桥杯, detail: 迭代个人作品集 }]`；`interests` `[健身 / 开源项目 / 折腾服务器]`；`about.md` 按 bio 扩写（写清学校专业、方向、正在做的事；不编造经历）；`profile.github` = `https://github.com/hjh20260630`；`contact` 留空（`email` 空串、`social` 空数组，留空不显示，域名 + HTTPS 完成后再公开） | 首页 Hero / 简介摘要、关于页 |
| A3 | 文章类型【暂停】 | 随文章模块暂停（保留在 posts schema 中备恢复）：可选 `category` 字段表达文章类型；当前不生成页面、不参与构建 | 内容模型（待恢复） |
| A4 | 深色模式默认 | 默认跟随系统；手动切换后记住选择 | 主题脚本 |
| A5 | 示例内容 | `src/content/posts/hello-world.md` 等示例文章随文章模块暂停，保留为待恢复资产（不生成页面）；`about.md` 已替换为主人确认的真实内容（bio 扩写） | 构建验证、验收 |
| A6 | 项目列表 | 2 个公开仓库：`cpp-snake-game` 与 `my-blog`（**不放 StudyHub**）；描述为主人 2026-12-28 确认文案：`cpp-snake-game`「C++ 贪吃蛇，数据结构课之外自己动手的第一件作品」、`my-blog`「Astro 个人作品集，部署在自己的阿里云服务器上」；关键词 tags 保留；首页展示前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部 | 首页项目区、`/projects/`、`src/config/projects.ts` |
| A7 | 首页文章位置与数量【暂停 / 已移除】 | 首页不再展示「最近写作」；`homeLatestCount` 从 `SITE` 移除（原默认 2；恢复文章模块时按第 13 节恢复） | 首页、`SITE` 配置 |
| A8 | 首页复古电视机小游戏（v1.6） | 30×24 格；约 100ms / 格（`TICK_MS = 100`）；每吃 1 个食物 +10 分（`SCORE_PER_FOOD = 10`）；输入队列最多 3 次转向（`INPUT_QUEUE_MAX = 3`）；穿越开机约 1.36s（design v1.6 五阶段时间线合计 1360ms；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）；最高分 `localStorage['snakeTv.highScore']`；音效默认静音；零第三方依赖 / 零外链资源；不写入 `SITE` / `PROJECTS` | 首页 `SnakeTv` 区块、`src/scripts/snake-tv.ts`、README「首页复古电视机 · 贪吃蛇」 |

**主人已确认的基础版需求（原始范围）**：首页、文章列表、文章详情（Markdown 写作）、关于页、404；深色模式、RSS、响应式（手机可读）；有个人风格和设计感、不模板化；静态站（Astro + Nginx 方向）。
**当前生效范围（2026-12-28 起，按 D8–D12）**：**个人作品集**（D12：汕头大学计算机科学与技术大一、往 AI 全栈方向走；参考学长站思路、不照搬设计）——首页（个人 Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇）、`/projects/`、`/about/`、`/404.html`、深色模式、响应式、UI 与动效、首页可玩复古贪吃蛇彩蛋（v1.6）、SEO / 可访问性 / 性能；**文章列表、文章详情、标签、归档、RSS 继续暂停、不默认恢复**（主人不写博客文章；`src/parked/posts/` 保留不动，见第 13 节）；配套 `cpp-snake-game` 原版视觉美化（外部仓库，v1.6）。

---

## 1. 项目目标与非目标

### 1.1 目标

1. **个人作品集（个人作品集展示网页 portfolio showcase）**：主人定位——**汕头大学计算机科学与技术大一、往 AI 全栈方向走**的个人作品集（不是博客）；受众是招聘方与同行，**30 秒扫清「他是谁、做过什么」**（也给朋友玩）。首页先给「我是谁（`profile.name`）+ 身份 / 一句话简介（`profile.headline`）+ 简介摘要 / 关注方向」，紧接着展示 GitHub 项目（`ProjectCard` 整卡直达仓库），并能一步进入关于页。
2. **GitHub 项目直达 + 喜欢的 UI 与动效**：首页紧接着展示 GitHub 项目（默认 `cpp-snake-game`、`my-blog` 两个；`ProjectCard` 整卡点击直达对应 GitHub 仓库，新标签打开）；`/projects/` 汇总全部项目并提供 GitHub 主页入口；项目用静态配置维护，不引入后端或第三方 API；UI 与动效由 `docs/design.md` 规范，让页面有个人风格与体验感。
3. **快、轻、可读、可访问**：纯静态 HTML；客户端 JS = 主题切换 + 可选轻量原生动效脚本 + **首页复古电视游戏脚本（v1.6，原生 TS / Canvas）**（无框架运行时、零第三方依赖 / 零外链资源；首页总 JS 见 8.3）；动效尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能；手机优先可读；浅色 / 深色都舒适；有可用的 OG 卡片。
4. **依赖极少、可迁移、可验收**：运行时依赖只有 `astro`（与暂停保留的 `@astrojs/rss`，当前不生成 RSS）；纯文本内容 + 标准 frontmatter + TS 配置；每个里程碑都有可检查的 DoD（命令通过、产物存在、页面表现符合设计）。
5. **首页复古电视机 · 可玩贪吃蛇彩蛋（v1.6）**：首页项目区之后、页脚之前放一台复古电视机；访客点击屏幕（或聚焦后按 Enter / 空格）触发约 1.36s（1360ms 五阶段） 的七八十年代穿越开机动画（可跳过），随后直接在 CRT 屏幕内玩贪吃蛇（桌面 WASD / 方向键，手机触控方向键）；支持暂停 / 重开 / 分数 / 最高分（本地 localStorage）/ 可选合成音效（默认静音）；respect reduced-motion、无 JS 时显示静态提示；**不新增路由**、不动导航 / 项目卡 / 文章暂停范围、不拖累首页 Lighthouse。


**精力顺序（D12，优先级从高到低）**
1. **占位替换为真实简介（2026-12-28 已确认并完成替换：分支 `feat/blog-v1` = `d4e053f`，待主人确认合并 / 部署）**：站名「刘黄的作品集」、显示名「刘黄」、身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、`bio` / `focus` / `doing` / `interests`、`about.md`、项目描述、页脚 `© 2026 刘黄 · 个人作品集`；联系入口留空不显示。
2. **项目卡片做精**：文案、关键词、布局、hover / focus 细节与视觉打磨。
3. **互动与彩蛋**：卡片倾斜 + 滚动入场、隐藏终端等——任务说明主人另行下发后细化与实现（当前不实施）。
4. **域名 + HTTPS**：主人确认域名后再动（DNS / 证书 / 备案须主人明确同意）。
> **文章模块暂停（D10；D12 确认：不默认恢复）**：主人不写博客文章；文章列表 / 详情 / 标签 / 归档 / RSS 继续暂停、**不默认恢复**，当前站点只做个人作品集（简介 + GitHub 项目 + 首页复古电视贪吃蛇）；`src/parked/posts/` 与待恢复资产保留不动；仅当主人日后明确要求恢复时参考第 13 节。

### 1.2 非目标（基础版明确不做）

- 评论、站内搜索、访问统计 / 分析、多语言（i18n）、用户登录、在线后台 / CMS、Newsletter。
- **文章模块全量（文章列表 / 详情 / 标签 / 归档 / RSS、列表分页、全文输出 RSS）**：继续暂停、**不默认恢复**（D12：主人不写博客文章；`src/parked/posts/` 保留不动，仅主人日后明确要求时再按第 13 节处理）；`sitemap.xml`、JSON-LD 结构化数据仍为后续不做。
- 构建期调用 GitHub API 自动同步项目数据（基础版用 `src/config/projects.ts` 静态配置；后续可选增强）。
- 前端框架运行时（React / Vue / Svelte）、客户端路由、SSR / 服务端渲染；重型动画 / 3D 库（GSAP、Three.js 等）除非主人明确要求并确认性能预算。
- 自动播放的音视频 / 背景音乐（动效允许，但以不打扰阅读、不影响性能为前提）。
- 【v1.6 明确不做】独立游戏页 / 新路由（如 `/play/snake/`）、`/projects/` 试玩 iframe 预览、`PROJECTS.playUrl` 或其它项目数据字段、在 `cpp-snake-game` 仓库新增 `web/` 网页版（主人澄清后的范围是首页电视彩蛋 + 原版视觉美化）；联网排行榜 / 账号 / 后端分数存储 / 多人对战；第三方游戏引擎、动画或物理库；外部字体 / 图片 / 音频资源；把 C++ / EasyX 程序搬进浏览器运行。
- 搜索引擎主动提交、CDN、OSS 图床、CI/CD 自动部署、自动备份。
- 以上均放入「后续版本池」（见 12.2 Q10），不阻塞基础版。

### 1.3 成功标准

- [ ] 当前需求逐项可演示：首页（个人 Hero + 简介摘要 + 2 个 GitHub 项目 + **复古电视机 · 贪吃蛇**）、`/projects/`、`/about/`、404、深色模式、UI 与动效、375px 手机可读；**不出现任何文章 UI**（首页无「最近写作」、导航无「文章」、无文章卡片 / 链接、页脚无 RSS），构建产物不含 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`。
- [ ] **30 秒走查（招聘方 / 同行视角）**：375px 首屏不滚动即可看到「我是谁（`profile.name` = 刘黄）+ 身份 / 一句话简介（`profile.headline` = 汕头大学计算机科学与技术大一 · 往 AI 全栈走）+ GitHub 主页 / 关于我入口」；首屏之后依次是个人简介摘要（`profile.bio` + `profile.focus`）、GitHub 项目卡片（默认 `cpp-snake-game`、`my-blog`）与「复古电视机 · 贪吃蛇」；点击任一项目卡片新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）；首页不出现文章区；未配置的联系入口 / GitHub 链接不出现空按钮或假链接。
- [ ] **首页复古电视机 · 贪吃蛇（v1.6，D11）**：项目区之后、页脚之前有「复古电视机 · 贪吃蛇」section（`h2`），初始待机显示雪花 / 待机屏 + 「点击开机 / PRESS START」与本机最高分；点击屏幕或聚焦后按 Enter / 空格 → 播放约 1.36s（1360ms 五阶段） 七八十年代穿越开机动画（CRT 通电 / 雪花 / 频道年代数字 / glitch 等，可任意键 / 点击跳过）→ 在电视屏幕内直接游玩；规则与操作：30×24 格、约 100ms / 格（固定不快进）、每食物 +10 分且蛇身变长、随机食物不落在蛇身上、WASD / 方向键转向、基于上次实际移动方向禁止 180° 掉头、方向输入队列缓冲（最多 3）不丢转向、撞墙 / 撞自己 GAME OVER；暂停（按钮 / Space / P）、重开（按钮 / R / GAME OVER 时 Enter）、分数与最高分（`localStorage['snakeTv.highScore']`）、音效默认静音 + 可选开关（若实现）；手机（375px / 320px 无横向溢出）显示触控方向键（4 个按钮 ≥ 44×44px，`touch-action: manipulation`）可玩；`prefers-reduced-motion: reduce` 时跳过 / 弱化穿越动效与闪烁；无 JS 时显示静态提示文字与说明（不出现无效按钮）；焦点离开 TV / 页面隐藏自动暂停；键盘只在电视聚焦时响应，不劫持页面方向键滚动；不新增路由（无 `/play/snake/`）、不改导航 / 项目卡 / `/projects/` / 文章资产。
- [ ] **配套 cpp-snake-game 原版视觉美化（v1.6，D11）**：在 `hjh20260630/cpp-snake-game` 仓库 `feat/retro-visuals` 分支（由 main 切出）只修改 `lesson1.cpp` 与 `README.md`：蛇身分段 / 圆角 / 渐变或高光、蛇头带朝向眼睛、食物更美观；分数 HUD、GAME OVER（修正居中位置 bug）、重开提示的字体 / 字号 / 位置 / 颜色规范清晰；玩法逻辑、文件结构、C++ + EasyX 技术不变、不新建 `web/`、不动控制台版 `snake.cpp`；README 更新视觉说明、已知问题状态（GAME OVER 位置 bug 已修）与作品集在线关系；执行者静态审查（本机无 Windows + EasyX 编译环境时明确说明，请主人 / Windows+EasyX 实机编译验证）并 push 分支，pm 验收后合并其 main。
- [ ] **UI 与动效（按更新后的 `docs/design.md`）**：页面有个人风格的 UI 与动效（Hero / 简介 / 项目卡片 / 首页复古电视机与 CRT / 穿越开机动画等由 `design.md` v1.6 规范）；尊重 `prefers-reduced-motion`（reduce 时减弱或关闭非必要动效）；首屏内容不依赖动效出现，动效失败或无 JS 时内容与导航仍完整可用；不自动播放音视频；不造成闪烁或阅读干扰。
- [ ] **M1.5 最小版已上线（历史旧版）**：`http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`）为旧版（含首页「最近写作」、`/posts/` 与一篇文章）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5，只保留 `/`、`/projects/`、`/about/`、`/404.html`，文章相关路径由自定义 404 承接；合并 `main` 与正式验收在 pm 侧进行。
- [ ] `pnpm check` 与 `pnpm build` 零错误；`dist/` 只包含 9.4 节列出的当前入口（不含任何文章相关页面与 `/rss.xml`；v1.6 不新增 HTML 路由，`dist/index.html` 含 `SnakeTv`，游戏脚本打入 `dist/_astro/`）。
- [ ] Lighthouse（移动端、`pnpm preview` 本地）首页（含 TV 区块）、`/projects/` 与 `/about/`：Performance / Accessibility / Best Practices / SEO 均 ≥ 95（TV 待机与开机动画不拉低底线）。
- [ ] 客户端 JS：主题切换脚本 + 可选轻量动效脚本 + **首页 TV 游戏脚本（`src/scripts/snake-tv.ts`，原生 TS / Canvas，无框架运行时）**；**首页总 JS ≤ 25 KB gzip（含 TV 游戏，v1.6 放宽）**，`/projects/`、`/about/` 仍 ≤ 10 KB gzip；无第三方网络请求（字体、统计、CDN、图片、音频外链均无）。
- [ ] 产品与设计负责人（pm）按 `docs/design.md` v1.6（已对齐，`1f76507`：v1.5 已对齐；v1.6 含复古 CRT 电视机 / CRT 屏幕 / 1360ms 五阶段穿越开机 / 手机 D-pad 布局）第 11 节验收通过；pm 对照本文件验收通过。
- [ ] 理解并遵守限制：**部署 / 更新发布按第 11 节，未经确认不执行**；文章模块暂停期间不新增文章功能、不生成文章路由；不实现已作废的 `/play/snake/`、`/projects/` 试玩嵌入、`PROJECTS.playUrl` 或 cpp-snake-game `web/` 网页版。

---

## 2. 用户与场景

- **招聘方 / 同行（主要访客）**：从简历或社交资料点进来，停留几十秒到几分钟。这是**个人作品集展示网页（portfolio showcase）**：先判断「这个人是谁、做过什么项目、如何联系」，最关心能否从项目卡片**直接点进 GitHub 仓库**；有兴趣再点「关于我」看更完整的简介。
- **朋友**：来逛作品集，看简介、GitHub 项目与近况（关于页「最近在做」）；当前站点**不显示任何文章界面**（文章模块暂停，不默认恢复，见第 13 节）。
- **作者（主人）**：改 `src/config/site.ts` 更新个人资料与 GitHub 主页，改 `src/config/projects.ts` 增删项目 / 改描述 / 调顺序（默认 2 个：`cpp-snake-game`、`my-blog`），改 `src/content/pages/about.md` 写更完整的简介；`pnpm dev` 预览、`pnpm build` 产出静态文件后按部署流程手动发布。文章源文件与相关模块保留在仓库中作为「待恢复资产」（当前不生成页面、不出现在任何界面）。首页复古电视游戏参数在 `src/scripts/snake-tv.ts` 顶部常量（7.8）；配套 `cpp-snake-game` 原版视觉美化在另一仓库走 `feat/retro-visuals` 分支（7.9）。首页复古电视游戏的文案 / 视觉在 `SnakeTv.astro`（视觉按已对齐的 `design.md` v1.6），玩法常量（网格、节拍、分数、存储键）集中在 `src/scripts/snake-tv.ts` 顶部；配套 `cpp-snake-game` 原版视觉美化属另一仓库（分支 `feat/retro-visuals`），不进入 my-blog 构建。
- 【暂停】技术读者：原通过搜索、分享或 RSS 进入某篇文章、读正文与代码块、再点标签看同主题文章的路径随文章模块暂停（D10）。

| 场景 | 用户路径 | 涉及页面 |
|---|---|---|
| 招聘方 / 同行第一次打开 | 首页首屏看到「我是谁 + 一句话简介 + GitHub 主页 / 关于我」→ 紧接着看到个人简介摘要与项目卡片 → 点击项目卡片在新标签打开对应 GitHub 仓库 →（可选）点「关于我」看完整简介、最近在做与联系入口 | `/` → GitHub 仓库（外链）；`/` → `/about/`（→ `/about/#contact`） |
| 想看全部项目 | 首页项目区「查看全部项目 →」或导航「项目」→ 项目页列出全部项目 → 点卡片进 GitHub 仓库，或点「在 GitHub 看全部项目 ↗」进 GitHub 主页 | `/` → `/projects/` → GitHub（外链） |
| 朋友来逛 | 首页简介与项目 → 关于页（完整简介、最近在做、联系入口） | `/` → `/about/` |
| 首页玩复古贪吃蛇（v1.6） | 项目区之后看到「复古电视机 · 贪吃蛇」→ 点击屏幕（或聚焦后按 Enter / 空格）→ 约 1.36s（1360ms 五阶段） 穿越开机动画（任意键 / 点击可跳过）→ 在电视屏幕内游玩：WASD / 方向键（手机触控方向键）、暂停 / 继续、重开、分数与最高分 | `/` 内 `SnakeTv` section（无独立路由） |
| 首页玩复古贪吃蛇（v1.6） | 逛到项目区之后的「复古电视机 · 贪吃蛇」→ 点击电视屏幕（或聚焦后按 Enter / 空格）→ 观看约 1.36s（1360ms 五阶段） 七八十年代穿越开机动画（任意键 / 再点击可跳过直接开局）→ 在电视屏幕内直接游玩：WASD / 方向键移动（手机用屏幕触控方向键）、暂停 / 继续、重开、看分数与最高分；离开电视焦点 / 切到后台自动暂停 | `/` 内 `SnakeTv` section（无独立路由） |
| 手机 / 夜间浏览 | 375px 宽度单列浏览；默认跟随系统深色，或点按钮手动切换并记住 | 全站 |
| 访问失效链接（含旧文章地址） | 打开不存在的地址或已暂停的文章 / 标签 / 归档 / RSS 地址 → 404 提示与「回到首页 / 查看项目」两个出口 | `/404.html` |
| 【暂停】从分享 / 搜索进入一篇文章 | 原路径：直接打开文章页 → 读正文、看目录与代码块 → 点标签看同主题文章；当前不生成页面 | `/posts/<slug>/` → `/tags/<tag>/`（暂停，不生成） |
| 【暂停】看文章 / 按主题 / 按时间 | 原路径：首页「查看全部文章」或导航「文章」→ 文章列表 → 标签页或归档页；当前无入口、不生成页面 | `/posts/` → `/tags/`、`/tags/<tag>/`、`/archive/`（暂停，不生成） |
| 【暂停】订阅文章更新 | 原路径：页脚 RSS 链接或阅读器里输入站点地址自动发现 `/rss.xml`；当前页脚无 RSS 链接、不生成订阅源 | `/rss.xml`（暂停，不生成） |

**体验原则**：首页先回答「我是谁、做过什么项目」，并给出 GitHub 主页 / 关于我入口；项目卡片整卡可点、新标签直达 GitHub 仓库；个人简介与项目是当前站点主体（文章模块暂停，界面不出现任何文章入口），配上喜欢的 UI 与动效（由 `docs/design.md` 规范，尊重 `prefers-reduced-motion`、不阻塞内容与可读性）；**项目之后的复古电视机是首页互动彩蛋（v1.6）**：未开机保持静默待机（无自动声音、不阻塞滚动），点击 / 键盘开机后最多约 1.36s（1360ms 五阶段）穿越动效（可跳过），之后在电视屏幕内游玩；键盘只在电视获得焦点时响应，离焦 / 切后台 / 滚出视口自动暂停，手机用触控方向键可玩；不抢 Hero / 项目主任务；联系入口与 GitHub 链接未配置就不显示；无 JS 时内容、导航与电视静态提示仍完整可读。

---

## 3. 信息架构与页面清单

### 3.1 站点地图

```text
/                       首页（个人 Hero → 个人简介摘要 → GitHub 项目 → 复古电视机 · 贪吃蛇）
├─ /projects/           项目列表（全部项目 + GitHub 主页入口；v1.6 不加试玩预览）
├─ /about/              关于（更完整的一人简介、最近在做、联系）
├─ /robots.txt          抓取规则
└─ /404.html            404 页面（Nginx error_page 使用此静态文件；出口：回到首页 / 查看项目）
```

**不新增路由（v1.6）**：复古电视机是首页 `/` 内的一个 section（`#snake-tv`，`SnakeTv.astro` + `src/scripts/snake-tv.ts`），**不新增 `/play/snake/` 或任何独立游戏页**；`/projects/` 不加 iframe 试玩预览；文章模块继续暂停。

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
| 首页 | `/` → `dist/index.html` | `src/pages/index.astro` | `SITE.profile`（`name` / `headline` / `bio` / `focus` / `github`）、`contactAvailable()`、`hasGithub()`；`getHomeProjects()`（`PROJECTS` 前 `homeProjectCount` 个）；`SnakeTv.astro` + `src/scripts/snake-tv.ts`（v1.6 首页电视区块，不读 `PROJECTS` / `SITE`；最高分读写 `localStorage['snakeTv.highScore']`） |
| 项目列表 | `/projects/` → `dist/projects/index.html` | `src/pages/projects/index.astro` | `getAllProjects()`（全部 `PROJECTS`）、`SITE.profile.github`（`hasGithub()`）；v1.6 不加试玩预览 / iframe |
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
- **UI 与动效**：由 `docs/design.md` v1.5 的 UI 与动效规范统一约束（可包含入场 / 滚动触发 / 悬停微交互 / Hero、简介摘要与项目卡片的区域动效等，体现个人风格与作品集质感）；**v1.6 首页复古电视机与穿越开机 / 触屏布局的视觉规范见已按本文件对齐的 `docs/design.md` v1.6（`1f76507`，见 3.4）**；必须尊重 `prefers-reduced-motion`（减弱或关闭非必要动效）、不阻塞内容渲染、不影响可读性与性能（首屏内容不依赖动效出现，JS 关闭或动效失败时内容仍完整可读）；不自动播放音视频；不使用全屏弹层。

**首页 `/`（个人作品集：简介 + GitHub 项目 + 复古电视机 · 贪吃蛇；无任何文章 UI）**

区块顺序固定为：**Hero → 个人简介摘要 → 项目 → 复古电视机 · 贪吃蛇**（v1.5 已移除「最近写作」区块与「查看全部文章」入口，D10；v1.6 在项目之后、页脚之前新增 TV 区块，D11）。UI 与动效：站点外壳 / Hero / 项目按 `docs/design.md` v1.5；TV 区块按 `docs/design.md` v1.6（已对齐）与本文件 7.8（尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能；首屏文字与入口在动效开始前即可读可用）。

- **个人 Hero**（`ProfileHero`，首屏，按 `docs/design.md` v1.5 首页）：
  - 顶部小行：站点标记 + 站名（`SITE.title`，不是 `h1`）；
  - `h1`：`SITE.profile.name`（我是谁，占位「刘黄」）；
  - 身份行（Hero 身份行 = `SITE.profile.headline`，当前「汕头大学计算机科学与技术大一 · 往 AI 全栈走」——2026 届，数学与计算机专业）；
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
- **不再展示任何文章区**：首页无「最近写作」区块、无「查看全部文章」入口、无 `PostCard` / 文章链接 / 文章标签，也不展示「按主题阅读」主题区（`homeTopicCount` 已移除）；首页数据不读取 `posts` 集合，`homeLatestCount` 从 `SITE` 移除（恢复约定见第 13 节）。项目区之后不再是页脚，而是「复古电视机 · 贪吃蛇」区块（下条）。
- **复古电视机 · 贪吃蛇（`SnakeTv`，v1.6；位于项目区之后、页脚之前，`<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`）**：
  - **标题与说明**：`h2`「复古电视机 · 贪吃蛇」+ 一句简短说明（如「点一下旧电视，在屏幕里玩一局贪吃蛇」；最终文案以已对齐的 `docs/design.md` v1.6 为准）；区块始终渲染（不依赖 `PROJECTS` / `SITE` 数据）；不改导航、项目卡、`/projects/`、`/about/`、文章暂停态。
  - **电视机与屏幕**：CSS 绘制复古 CRT 电视（机壳、屏幕凹槽 / 圆角、旋钮 / 扬声器等装饰，视觉按 `docs/design.md` v1.6）；屏幕内为游戏舞台（Canvas 绘制 30×24 格 + DOM HUD / 覆盖层 / 按钮 + CSS 扫描线、暗角等纯装饰层，装饰层 `aria-hidden="true"` 且 `pointer-events: none`）；无图片 / 字体 / 音频等外部资源请求。
  - **待机 `standby`**：雪花 / 待机屏（CSS 动画可轻微；`prefers-reduced-motion` 下静止或极简）+ 醒目提示「点击开机 / PRESS START」+ 本机最高分；显示操作说明（桌面：`WASD` / 方向键移动，`Space` / `P` 暂停，`R` 重开；手机：屏幕方向键；开机后任意键 / 点击可跳过穿越动画）。
  - **开机与穿越动效 `boot`**：点击屏幕 / 点击开机按钮，或电视聚焦后按 Enter / 空格 → 播放约 **1.36s**（design v1.6 五阶段时间线合计 1360ms：白线 240ms → 雪花/频道 320ms → 年份/TIMEWARP 380ms → 色差扫 240ms → 亮屏 180ms；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）七八十年代「时空穿越」开机动画（CRT 通电白线展开 → 雪花噪点 → 频道 / 年代数字快速切换（如 CH 03 / 198x）→ glitch / 快门扫过 → 游戏画面）；任意键 / 点击 / 轻触可跳过；动画结束或被跳过后**直接进入可玩状态**。
  - **游玩 `playing`**：30×24 格棋盘；初始蛇长 3、居中朝右；固定约 **100ms / 格**（`TICK_MS = 100`，不随分数加速）；WASD / 方向键或触控方向键转向，禁止 180° 掉头（基于**上次实际移动方向**），转向输入进入队列（最多 `INPUT_QUEUE_MAX = 3`，每个 tick 消费一次，快速连按按顺序生效不丢键）；随机食物只生成在空格（不与蛇身重叠）；吃到食物蛇长 +1 且 **+10 分**（`SCORE_PER_FOOD = 10`）；撞墙（越界）或撞到自己 → GAME OVER；HUD 常驻显示 `SCORE` 与 `HI`（最高分，`localStorage['snakeTv.highScore']`）；暂停 / 继续（按钮 + Space / P）、当前局重新开始（按钮 + R）。
  - **暂停与自动暂停 `paused`**：暂停时停止计时并显示「PAUSED / 已暂停 + 继续按钮」；以下情况自动暂停：电视失去焦点（焦点移出组件）、页面 `visibilitychange` 隐藏 / 切后台、TV 区块滚出视口（可选 IntersectionObserver 实现）；回到页面不自动恢复，需用户继续；暂停不丢当前局。
  - **结束 `gameover`**：屏幕显示「GAME OVER」+ 本局分数 / 最高分（新纪录标注 NEW RECORD）；按钮「再来一局」/ Enter / R 重开；重开清零分数、蛇身与食物，不清最高分；最高分仅在超过时写入 localStorage。
  - **移动端**：375px（并覆盖 320px）单列可读、无横向溢出；`(pointer: coarse)` 或宽度 < 640px 时显示电视下方 / 机身内的触控方向键（4 个真实 `<button>`，每键 ≥ 44×44px，`aria-label`「上 / 下 / 左 / 右」，`touch-action: manipulation`），支持长按 / 连点转向（队列缓冲）；暂停 / 重开 / 声音开关按钮同屏可达；不依赖 hover / 滑动，页面可正常滚动（电视外触摸不拦截）。
  - **键盘与焦点**：TV 屏幕容器可聚焦（`tabindex="0"` + `role="group"` 或等价可访问语义 + `aria-describedby` 指向操作说明）；键盘事件只绑定在组件根 / 屏幕（不挂 `document` / `window`），**仅在 TV 内焦点时生效**；对已处理的方向键 / Space 等调用 `preventDefault`，不劫持页面滚动 / 翻页；焦点在按钮上时 Enter / Space 走按钮原生行为（避免双触发）；`:focus-visible` 清晰可见；焦点离开 TV 或切后台自动暂停；不设键盘陷阱（Tab 可离开）。
  - **无 JS / 增强降级**：初始 HTML 含静态提示（如「复古电视机 · 贪吃蛇：启用 JavaScript 后可点击开机游玩；也可在本机用键盘 WASD / 方向键」），`<noscript>` 给出同样说明；不依赖 JS 才显示正文说明；不含无效按钮（需 JS 的控件由脚本初始化后再显示 / 启用）。
  - **动效降级**：`prefers-reduced-motion: reduce` 时跳过开机穿越动画直接进入游戏（或仅 ≤ 150ms 不闪烁淡入）、关闭雪花 / 扫描线闪烁 / glitch / 屏幕抖动；不得快速闪屏（≤ 3 次/秒）；穿越动画只在点击后一次性播放，不自动循环；不自动播放任何声音。
  - **声音（可选）**：若实现，用 WebAudio 合成短音（吃到 / 结束 / 开机），不引入音频文件；**默认静音**，提供「声音」开关按钮（`aria-pressed`），首次开启需用户手势；无自动发声；WebAudio 不可用时静默降级。
  - **性能**：待机不启动游戏循环；仅 `playing` 状态运行 100ms 定时器 + 必要重绘（Canvas 仅按格 / 状态变化绘制，不做 60fps 全屏重绘）；`paused` / `gameover` / 离屏 / 组件不可见时停表；雪花 / 扫描线等 CSS 动效仅限屏幕小块、离屏或 reduced-motion 时暂停（IntersectionObserver 可选）；TV 脚本随首页打包（Astro `<script>` 引入 `src/scripts/snake-tv.ts`，defer），首页总 JS ≤ 25 KB gzip；零第三方依赖、零外链请求；不得拉低首页 Lighthouse。
  - **数据与边界**：最高分键 `localStorage['snakeTv.highScore']`（非负整数；读取 / 写入 try/catch，异常或隐私模式时降级为内存最高分，不报错）；不写入 `SITE` / `PROJECTS`；不参与文章 / RSS / 搜索；不新增路由；不嵌入 `/projects/`；不修改项目卡整卡外链规则。

**项目列表 `/projects/`**

- `h1`「项目」+ 副标题（示例文案：「写过的项目与练习，点击卡片直达 GitHub 仓库」；最终文案由 `design.md` 定）。
- 全部项目以 `ProjectCard` 列出（`getAllProjects()`，按 `PROJECTS` 顺序；默认 2 个：`cpp-snake-game`、`my-blog`；`headingLevel="h2"`）；卡片规则同首页（整卡外链、新标签打开、`target="_blank" rel="noopener noreferrer"`、无嵌套链接）；卡片可带由 `design.md` 规范的轻量动效（不阻塞内容、尊重 `prefers-reduced-motion`）。
- 「在 GitHub 看全部项目 ↗」→ `SITE.profile.github`（仅 `hasGithub()` 时显示；位置由 `design.md` 定，页首或页尾）。
- `PROJECTS` 为空时显示空状态「还没有添加项目。」；布局按 `design.md`（375px 单列、不横向溢出）。
- **v1.6 不改 `/projects/`**：不增加试玩 iframe / 视频 / 嵌入式游戏，不改项目卡整卡外链规则；首页「复古电视机 · 贪吃蛇」是唯一游戏入口（D11）。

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

- **已对齐（v1.5）**：`docs/design.md` v1.5 已按本文件对齐：定位为个人作品集展示网页（portfolio showcase）；首页三块固定顺序 Hero → 个人简介摘要 → 项目（无「最近写作」）；导航 3 项（首页 / 项目 / 关于）+ 主题切换；无文章界面，文章列表 / 详情 / 标签 / 归档 / RSS 标为暂停（不默认恢复）；项目只展示 2 个（`cpp-snake-game`、`my-blog`，`homeProjectCount: 2`）；Hero 身份行即 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）；**页眉与页脚均不设 GitHub 入口**；GitHub 入口位于 Hero、首页项目区、`/projects/` 与关于页页首（仅 `hasGithub()` 时显示，共 4 处）；页脚仅版权 + `footerNote` + 已配置的联系入口（无 RSS、无 GitHub 入口）；包含 UI 与动效规范（尊重 `prefers-reduced-motion` 降级、不阻塞内容、性能与 JS 预算约束；动效 / token 不变）。冲突时页面清单 / 路由 / 数据 / 技术约束以本文件为准，视觉排版以 `docs/design.md` v1.5 为准。
- **已对齐（v1.6，`docs/design.md` v1.6）**：产品与设计负责人（pm）在分支 `docs/design-v1.6-snake-arcade`（提交 `1f76507`，基于 main `7bbaf85`）交付 `docs/design.md` v1.6 并按本文件对齐——v1.6 新增首页「复古电视机 · 贪吃蛇」区块（位于项目区之后、页脚之前，根 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，`<h2 id="snake-tv-heading">` 文案「复古电视机 · 贪吃蛇」）；含独立作用域 `[data-arcade="snake"]` 色板（`--arcade-*`）、电视硬件色（`--tv-*`）、`--motion-tv-*` 动效 token（五阶段穿越开机合计 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180；`prefers-reduced-motion` 全 0ms）、待机 / 开机 / 就绪 / 游玩 / 暂停 / GAME OVER 状态、默认可选静音、触屏 D-pad ≥44px、无 JS 静态提示、Canvas 可访问名称、Lighthouse ≥95；电视外观（机身 / 天线 / 旋钮 / 电源灯）、CRT 屏幕与扫描线 / 暗角、待机雪花、游戏 HUD / 按钮排版、移动端触控方向键与 375 / 320px 布局完整覆盖。功能、交互、数据、无障碍与性能约束以本文件 3.3 / 7.8 / 8.2 / 8.3 为准；视觉排版以已对齐的 `docs/design.md` v1.6 为准；T3.5 视觉验收按 `docs/design.md` v1.5 + v1.6 进行（后续 plan 若再变更，由 pm 通知 pm 先同步 `docs/design.md` 再实施与验收）。
- **首页（v1.6）**：Hero（站点标记 + 站名 + `profile.name`「刘黄」+ `profile.headline`「汕头大学计算机科学与技术大一 · 往 AI 全栈走」+ 关于我 / GitHub 主页（已配置）/ 联系（已配置））→ 个人简介摘要（`profile.bio` + `profile.focus`）→ 项目（`ProjectCard`，`getHomeProjects()` 默认 2 个：`cpp-snake-game`、`my-blog`；查看全部项目 / 在 GitHub 看全部项目）→ **复古电视机 · 贪吃蛇（`SnakeTv`，v1.6，见 3.3 / 7.8）** → 页脚；**无「最近写作」区块、无任何文章卡片或链接**；无精选 / 置顶区，内容模型**不设** `featured` 字段；不放主题区（`homeTopicCount` 已移除，`homeLatestCount` 已从 `SITE` 移除）。
- **UI 与动效**：由 `docs/design.md` v1.5（站点外壳 / Hero / 项目）与 v1.6（TV 区块）的 UI 与动效规范约束个人风格的 UI 与动效；必须尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能（见 8.2 / 8.3）。
- **项目页**：`/projects/` 列出全部项目 + GitHub 主页链接；项目卡片新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）；v1.6 不改项目页 / 不加试玩嵌入。
- **关于页**：保留为更完整的一人简介，由「页首（关于我 / 刘黄 / 一句话简介 / GitHub 主页链接）→ 一人简介（`about.md`）→ 最近在做（`SITE.doing`）→ 写作与兴趣（`SITE.interests`，可选）→ 联系（`SITE.contact`，可选）」组成；未配置的区块连同标题整体隐藏。
- **【暂停】文章**：v1.4 的 `/posts/`、标签页、归档与首页「最近写作」规范随 D10 暂停；当前不生成页面、不显示任何文章 UI，原规范保留在 3.3 标注暂停的小节与第 13 节。
- **【暂停】非分组列表的日期**：`/posts/`、标签页、首页文章区的含年份完整日期与归档页的短日期规则随文章模块暂停（仍由 `src/lib/format.ts` 保留待恢复）。
- **【暂停】文章类型**：`category` 可选字段保留在 posts schema 中备恢复（建议「技术 / 生活」），当前不参与构建与展示。
- **【暂停】文章详情的目录、阅读时长、上一篇 / 下一篇、相关标签**：对应数据规则保留在 4.4 与 `src/lib/posts.ts`，不引入额外依赖。
- **【暂停】列表筛选胶囊**：指向标签页的静态链接方案保留待恢复；当前不做客户端筛选 JS。
- 设计 token 以 `docs/design-tokens.css` 为唯一来源，直接并入 `src/styles/global.css`（7.1）；组件只引用语义变量。
- 断点、字号、间距、圆角、动效、焦点环、触控目标等数值一律引用 `docs/design.md` / `docs/design-tokens.css`，本文件不重复定义；v1.5 按已对齐的 `docs/design.md` v1.5 验收，v1.6 电视区块按已对齐的 `docs/design.md` v1.6 + 本文件 7.8 / 8.2 / 8.3 验收。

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

- `about.md` frontmatter 示例：`title: 关于我`（默认）、`description: 刘黄的一人简介`、`updatedDate: 2026-12-24`；正文是「一人简介」长文（经历、关注方向、个人特点），用标准 Markdown 与 `.prose` 渲染。
- 「最近在做」「写作与兴趣」「联系入口」不写进 `about.md`，分别来自 `SITE.doing`、`SITE.interests`、`SITE.contact`（4.3），由关于页模板按 3.3 的顺序渲染；这样同一份资料可在页脚 / 首页复用，也能在未配置时整块隐藏。

### 4.3 站点、个人资料与项目配置（`src/config/site.ts`、`src/config/projects.ts`）

站点、个人资料与项目列表的唯一来源（占位值对应 D1、A1、A2、A6、A7、D4、D6）。`astro.config.mjs` 从 `site.ts` 导入 `SITE.url` 作为 `site`；页面与组件只从这两个文件与 `src/lib/projects.ts` 读数据，不在模板里硬编码项目或简介。

**`src/config/site.ts`**

```ts
export const SITE = {
  title: '刘黄的作品集',                         // 站名（占位）
  description: '个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。',
  url: 'https://example.com',               // 站点根地址（占位，无尾斜杠）
  lang: 'zh-CN',
  startYear: 2026,                          // 页脚版权起始年份
  profile: {
    name: '刘黄',                           // 我是谁（显示名；页脚版权 / 首页 Hero / 关于页）
    headline: '汕头大学计算机科学与技术大一 · 往 AI 全栈走',          // 身份 / 一句话简介（首页 Hero / 关于页；主人已确认）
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
| `profile.name` | 「我是谁」显示名；首页 Hero `h1`、关于页页首、页脚版权；占位「刘黄」 |
| `profile.headline` | 身份 / 一句话简介；首页 Hero 与关于页页首；当前取值「汕头大学计算机科学与技术大一 · 往 AI 全栈走」（2026 届，数学与计算机专业；主人已确认） |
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
- **v1.6 不改项目数据**：首页复古电视机 · 贪吃蛇是固定的 `SnakeTv` 组件 + 本地脚本，不读取 `PROJECTS` / `SITE`、**不新增 `playUrl` 或 `preview` 字段**，`/projects/` 也不增加试玩预览；项目卡片保持「整卡单个 GitHub 外链」规则。游戏参数 / 存储键见 7.8 与 A8。

### 4.4 派生数据规则（`src/lib/posts.ts`、`src/lib/format.ts`、`src/lib/projects.ts`）

**当前生效规则（v1.5）**

| 规则 | 定义 |
|---|---|
| 联系入口可用性 | `contactAvailable()`：`SITE.contact.email` 去空白后非空，或 `SITE.contact.social.length > 0`，任一成立即为真；首页「联系」按钮、关于页「联系」区块（含 `#contact` 锚点）、页脚联系入口统一用该判定；为假时三处都不渲染。注意：`profile.github` 不计入 `contactAvailable()` |
| 项目数据 | `getAllProjects()`：返回 `PROJECTS` 原顺序；构建期校验每个 `repoUrl` 为 `https://github.com/` 开头的合法 URL，不合法则抛错使构建失败；`getHomeProjects()`：取 `PROJECTS` 前 `SITE.homeProjectCount`（默认 2）个；`PROJECTS` 为空时返回空数组（首页项目区整块隐藏，`/projects/` 显示空状态） |
| GitHub 入口可用性 | `hasGithub()`：`SITE.profile.github.trim()` 非空；为真时显示首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首 GitHub 链接（均 `target="_blank" rel="noopener noreferrer"`）；为假时全部隐藏，不留空位 |
| 首页 TV 游戏（v1.6） | `SnakeTv.astro` + `src/scripts/snake-tv.ts`：不依赖 `SITE` / `PROJECTS` / 内容集合；最高分读写 `localStorage['snakeTv.highScore']`（非负整数，try/catch，异常时仅本次会话内存保存）；游戏常量集中在脚本顶部（见 7.8 / A8）；不参与文章 / RSS / 构建数据规则 |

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
- **首页复古电视小游戏（v1.6）**：游戏常量只在 `src/scripts/snake-tv.ts` 顶部调整（`GRID_COLS=30` / `GRID_ROWS=24` / `TICK_MS=100` / `SCORE_PER_FOOD=10` / `INPUT_QUEUE_MAX=3` / `START_LENGTH=3` / `INTRO_MS=1360`（约 1.36s，五阶段按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内） / `HIGH_SCORE_KEY='snakeTv.highScore'`，实际命名以脚本为准）；文案 / 按钮 / 视觉在 `SnakeTv.astro` 与已对齐的 `docs/design.md` v1.6；不写入 `SITE` / `PROJECTS`；调试与清最高分见 README「首页复古电视机 · 贪吃蛇」。
- **配套 cpp-snake-game 视觉美化（v1.6）**：只改另一仓库 `hjh20260630/cpp-snake-game` 的 `lesson1.cpp`（视觉绘制 / 文字规格）与 `README.md`，不进入 my-blog 构建、不在该仓库建 `web/`；流程见 7.9 / 10.1。
- **文章撰写步骤、frontmatter 示例与检查命令**【暂停】：保留在 `README.md`「文章模块暂停（待恢复）」一节供以后恢复参考（当前不生成页面）；项目维护见 `README.md`「如何修改项目列表」。恢复清单见第 13 节。

---

## 5. 目录结构与命名约定

### 5.1 目录结构（目标态）

```text
my-blog/
├─ .gitignore                     # 已存在：node_modules/、.pnpm-store/、dist/、.astro/、.output/、coverage/、.env*、*.log、.cache/、.turbo/、.vscode/、.idea/、.DS_Store、Thumbs.db，以及移出仓库后追加的 bots/
├─ .nvmrc                         # 24
├─ README.md                      # 开工文档（产品与设计负责人（pm）维护）
├─ package.json                   # scripts、依赖、packageManager、engines
├─ pnpm-lock.yaml
├─ astro.config.mjs               # site 来自 SITE.url；trailingSlash、shiki、build 等
├─ tsconfig.json                  # extends "astro/tsconfigs/strict"
├─ docs/
│  ├─ plan.md                     # 本文件（产品与设计负责人（pm）维护，v1.6）
│  ├─ design.md                   # 视觉与体验规范（产品与设计负责人（pm）维护；v1.5 已按本文件对齐：首页三块、导航 3 项、无文章界面、文章规范暂停（不默认恢复）；v1.6 已按本文件对齐：复古 CRT 电视、`[data-arcade="snake"]` 色板、1360ms 五阶段穿越开机、触屏布局）
│  └─ design-tokens.css           # 设计 token 源（产品与设计负责人（pm）维护；被 global.css 引入）
├─ AGENTS.md                      # 开工入口（一页）：必读文档、角色边界、验证命令、禁止事项（产品与设计负责人（pm）维护）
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
│  │  ├─ SnakeTv.astro            # 【v1.6】首页「复古电视机 · 贪吃蛇」：TV 外壳 / CRT 屏 / Canvas / HUD / 按钮 / D-pad / 无 JS 提示（3.3、7.6、7.8）
│  │  ├─ DoingList.astro          # 关于页「最近在做」列表（SITE.doing）
│  │  ├─ ContactLinks.astro       # 联系入口（关于页区块 / 页脚；SITE.contact）
│  │  ├─ PostCard.astro           # 【待恢复资产】文章条目（当前不被任何生效页面引用）
│  │  ├─ TagList.astro            # 【待恢复资产】文章标签胶囊（链接）
│  │  ├─ FilterPills.astro        # 【待恢复资产】列表页筛选胶囊（全部 + 各标签）
│  │  └─ TableOfContents.astro    # 【待恢复资产】文章目录（7.4）
│  ├─ scripts/
│  │  └─ snake-tv.ts              # 【v1.6】首页 TV 贪吃蛇：原生 TS + Canvas，无依赖（状态机 / 规则 / 输入队列 / 最高分 localStorage / 渲染；7.8）
│  ├─ pages/
│  │  ├─ index.astro              # 首页（Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇）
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

> **v1.6 新增（D11）**：`src/components/SnakeTv.astro` + `src/scripts/snake-tv.ts` 由首页 `index.astro` 在项目区之后、页脚之前渲染；**不新增 `src/pages/` 路由**（无 `/play/snake/` 或任何独立游戏页）、不改 `SITE` / `PROJECTS` 结构、**不新增 `public/` 游戏资源**（TV 图形由 CSS / Canvas 程序化绘制，音效可选且用 WebAudio 合成、不引入音频文件）。电视只是首页互动彩蛋，不嵌入 `/projects/`。

> **v1.5 资产处置**：`src/pages/` 下只保留生效路由（`index.astro`、`projects/index.astro`、`about.astro`、`404.astro`）；原文章 / 标签 / 归档路由源文件（含 M1.5 已上线的 `/posts/`、`/posts/hello-world/` 对应文件）从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者决定），不参与路由。`src/content/posts/`、posts schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 均保留为「待恢复资产」，不删除、不被导航 / 首页 / 页脚引用。恢复约定见第 13 节。

### 5.2 命名约定

| 对象 | 约定 | 示例 |
|---|---|---|
| 页面 / 布局 / 组件 | PascalCase `.astro` | `BaseLayout.astro`、`ProjectCard.astro`、`SnakeTv.astro`（文章组件 `PostCard.astro` 保留待恢复） |
| 路由文件 | 小写 kebab；动态段用 `[id]`、`[tag]`（文章动态路由随模块暂停移出 `src/pages/`） | `src/pages/projects/index.astro`；待恢复示例 `src/parked/posts/[id].astro` |
| TS 模块 | camelCase `.ts`，具名导出 | `src/lib/projects.ts`、`getHomeProjects`、`src/scripts/snake-tv.ts`（文章模块 `src/lib/posts.ts` 保留待恢复） |
| 文章文件【暂停】 | 小写 kebab `.md`，即 URL slug | `astro-blog-notes.md`（待恢复） |
| 图片 | 小写 kebab，按文章 slug 分目录 | `public/images/posts/astro-blog-notes/diagram.webp`（文章图片暂停） |
| CSS | 组件样式写在组件 `<style>`（scoped）；全局只有 `global.css`；颜色 / 字号 / 间距 / 圆角 / 动效一律引用设计 token，不写裸值 | `var(--color-accent)` |
| 导入 | 相对路径，不配置额外路径别名 | `import { SITE } from '../config/site'` |
| 语言 | 代码标识符英文；注释与文档中文；TS 严格模式，不用 `any` | — |

**不可改动**：`docs/design.md`、`docs/design-tokens.css` 由产品与设计负责人（pm）维护（`design.md` v1.5、v1.6 均已按本文件对齐；v1.6 = `docs/design-v1.6-snake-arcade` `1f76507`，含 `[data-arcade="snake"]` 作用域、`--arcade-*` / `--tv-*` / `--motion-tv-*` 与 1360ms 五阶段开机；执行者不自行修改设计文件）；`bots/` 是本地 Orca Bot 模板（已移出仓库、由 `.gitignore` 忽略，仅保留在本地供 Orca 使用），不属于站点代码，执行者不改动本地 `bots/` 文件，也不在仓库中重新跟踪它；`docs/plan.md` 由产品与设计负责人（pm）维护。执行者需要调整时先回报 pm。

---

## 6. 技术选型与理由

### 6.1 选型总表

| 层 | 选择 | 版本（写作时，以安装时最新 7.x 稳定版为准并锁定） | 说明 |
|---|---|---|---|
| 框架 | Astro 静态输出 | `astro ^7.5.3`（7.5.x） | `output: 'static'`（默认），不装适配器 |
| 内容 | Content Collections（Content Layer，`glob` loader）+ Zod | 随 Astro | `z` 来自 `astro/zod`；配置在 `src/content.config.ts`；`pages` 生效，`posts` 最小 schema 保留待恢复 |
| 语言 | TypeScript（strict） | `typescript ^6` | 见 6.3 的 peer 注意事项 |
| 样式 | 原生 CSS + `docs/design-tokens.css` + 组件 scoped style | 浏览器标准 | 不用 Tailwind / CSS-in-JS / UI 组件库 |
| 客户端 JS | 主题切换（head 内联初始化 + 小模块脚本）+ 可选轻量动效脚本（原生 JS / CSS 优先）+ **v1.6 首页 TV 游戏脚本 `src/scripts/snake-tv.ts`（原生 TS / Canvas）** | 原生 | 无框架运行时；**首页总 JS 目标 ≤ 25 KB gzip（含 TV 脚本，v1.6 放宽）；`/projects/`、`/about/` 仍 ≤ 10 KB gzip**；零第三方依赖 / 零外链请求 |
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

**ADR-004 客户端 JS 最小化与动效边界（v1.4 更新；v1.6 放宽首页预算）**

- 理由：基础交互只需主题切换与移动端菜单；主题用约 30 行原生脚本即可完成。主人希望「配上喜欢的 UI 与动效」——动效由 `docs/design.md` 规范，实现上**优先 CSS**（transition / animation / `@media (prefers-reduced-motion)`），需要脚本时只加少量原生 JS（不引入前端框架或重型动画库）；首屏内容不依赖动效出现，JS 关闭或动效失败时内容、导航与项目卡片仍完整可用（文章模块暂停，当前无文章界面）。**v1.6**：首页新增「复古电视机 · 贪吃蛇」原生 Canvas / TS 小游戏（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，零依赖、零外链），首页总 JS 预算放宽至 **≤ 25 KB gzip**（含主题切换 + 可选动效 + TV 游戏）；`/projects/` 与 `/about/` 仍 ≤ 10 KB gzip；游戏只在交互后启动，不阻塞首屏。
- 备选：引入岛屿框架 / 客户端路由（体积与复杂度不值）、GSAP / Three.js 等重型动画库（除非主人明确要求并确认性能预算）、第三方游戏引擎（原生 Canvas 足够）、客户端标签筛选（原静态标签页随文章模块暂停）→ 不选。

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

- 决策：站点定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效。项目数据用 `src/config/projects.ts` 静态数组手动维护（`name` / `description` / `repoUrl` / 可选 `language`、`tags`），默认仅 `cpp-snake-game`、`my-blog` 2 个项目（**不放 StudyHub**），描述与关键词从各自 README 提炼；首页展示前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部；项目卡片整卡外链，新标签直达 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）。**v1.5（D10）**：主人指示暂时关闭文章界面，文章模块整体暂停——首页不再展示「最近写作」，导航 3 项（首页 / 项目 / 关于），不生成 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 等路由，文章源文件、schema、工具与组件保留为待恢复资产（见第 13 节）。动效由 `docs/design.md` 规范（CSS 优先、必要的轻量原生 JS），尊重 `prefers-reduced-motion`，不阻塞内容、不影响可读性与性能，不自动播放音视频。**v1.6（D11）**：首页新增「复古电视机 · 贪吃蛇」section（`SnakeTv` + `snake-tv.ts`，仅首页，不新增路由 / 页面 / `PROJECTS` 字段）；配套 `cpp-snake-game` 仓库仅做原版视觉美化（不改玩法与技术），见 ADR-014。
- 理由：主人明确「这个是个人作品集展示网页，介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动画，不主要发文章」；静态数组零依赖、离线可构建、顺序与文案完全可控；动效纳入设计规范与性能 / 可访问性底线，避免为动效牺牲加载与可读性。
- 备选：构建期调用 GitHub API 自动拉取仓库（需网络 / 可能限流与需 token，构建不稳定，且描述仍需人工润色 → 后续可选增强，基础版不选）；内嵌 GitHub 卡片 iframe / 第三方 widget（引入外部请求与样式不可控 → 不选）；用 Markdown 文件维护项目（结构校验弱、首页/项目页读取繁琐 → 不选）；重型动画库 / 全屏 WebGL（超出个人作品集需要、影响性能 → 除非主人明确要求并确认性能预算，不选）。

**ADR-014 首页复古电视机 · 贪吃蛇 + cpp-snake-game 原版视觉美化（v1.6，2026-12-25，D11）**

- 决策：① **my-blog 首页 `/` 新增「复古电视机 · 贪吃蛇」section**（项目区之后、页脚之前；`src/components/SnakeTv.astro` + `src/scripts/snake-tv.ts`）：CSS 复古电视 + CRT 屏幕内嵌原生 Canvas 贪吃蛇；待机雪花 + 「点击开机 / PRESS START」→ 点击 / Enter / 空格触发约 1.36s（1360ms 五阶段） 七八十年代穿越开机动画（可跳过）→ 屏幕内直接游玩（30×24 格、100ms / 格、WASD / 方向键、手机触控方向键、基于上次实际移动方向防 180° 掉头、输入队列缓冲、每食物 +10 分、撞墙 / 撞自己 GAME OVER、暂停 / 重开、分数 + 最高分 `localStorage['snakeTv.highScore']`、可选合成音效默认静音、reduced-motion 降级、无 JS 提示）；**不新增路由**（无 `/play/snake/`）、不改导航 3 项 / 项目卡 / `/projects/` / `SITE` / `PROJECTS` / 文章暂停资产。② **配套 `hjh20260630/cpp-snake-game`**（独立仓库）：从 `main` 建 `feat/retro-visuals` 分支，只修改 `lesson1.cpp` 的视觉绘制（蛇身分段 / 圆角 / 渐变或高光、蛇头朝向眼睛、食物）与文字规格（分数 HUD、GAME OVER 居中修复、重开提示的字体 / 字号 / 颜色 / 位置）并更新 `README.md`；玩法逻辑、文件结构、C++ / EasyX 技术不变；不建 `web/`、不做网页版；执行者 push 分支，pm 验收后合并其 `main`。
- 理由：主人明确要求「在博客里加一台复古电视机，里面是贪吃蛇，点击就有动效然后可以游玩；贪吃蛇本身把蛇身和文字规格弄得美观一点」。首页单 section 成本低、访客可达、可玩但不过度扩展站点；原生 Canvas / TS 轻量可控、离线可构建、无第三方供应链与隐私风险；C++ 原版保持技术栈与玩法不变，只提升观感，符合「原版视觉美化」而非另做网页版。
- 备选：独立游戏页 `/play/snake/` + `/projects/` iframe 试玩预览 + `PROJECTS.playUrl`（pm 澄清后明确作废：会新增路由与入口，偏离主人「博客里放一台电视」）；在 `cpp-snake-game` 新增 `web/` 网页版（跨仓库重复维护且主人只要求美观美化 → 不选）；第三方游戏引擎 / 动画库（体积与依赖不值）；在线排行榜 / 后端存储（引入服务与隐私成本 → 不选）；在浏览器运行 C++ / EasyX（不现实）；重写 C++ 玩法 / 换文件结构（超出「只美化视觉」→ 不选）。
- 约束与验收：见 3.3、7.8、7.9、8.2、8.3、T2.12 / T2.13；预算：首页总 JS ≤ 25 KB gzip（含游戏脚本）、Lighthouse 首页四项 ≥ 95；EasyX 无法在本机编译验证时按 Q13 处理。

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
- **备选**（若自定义变量颜色与当前 Astro 7 / Shiki 4 不兼容）：改用 Shiki 的 `css-variables` 变量主题或双主题（`github-light` / `github-dark`），在 `global.css` 中把 Shiki 输出的 CSS 变量映射到 `--color-code-*`。两种方案都以设计 token 为准；如实际效果与 `design.md` 有偏差，写入 builder 报告由 pm 验收。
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
| `src/components/SnakeTv.astro`【v1.6】 | 首页「复古电视机 · 贪吃蛇」section：TV 外壳 / CRT 屏 / Canvas / HUD / 开机与暂停 / 重开 / 声音 / 触屏 D-pad / 无 JS 静态提示；放在项目区之后、页脚之前 | 无 props、不读 `SITE` / `PROJECTS`；`<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`；屏幕容器可聚焦（`tabindex="0"`、`role="group"`、`aria-describedby`）并按 `aria-live="polite"` 播报状态；JS 控件初始 `hidden`，由脚本启用；脚本通过 Astro `<script>` 导入 `../scripts/snake-tv.ts`（打包进首页，见 7.8） |
| `src/scripts/snake-tv.ts`【v1.6】 | 原生 TS + Canvas 游戏逻辑：常量、状态机、规则、输入队列、触控方向键、最高分 localStorage、可选 WebAudio 合成音效、Canvas 渲染与无障碍状态同步 | 仅由 `SnakeTv.astro` 导入；零依赖 / 零外链；不导入 `SITE` / `PROJECTS` / 文章模块；`init` 只影响 `#snake-tv` 内元素；规则与常量见 7.8 / A8 |
| `src/components/SnakeTv.astro` + `src/scripts/snake-tv.ts`【v1.6】 | 首页「复古电视机 · 贪吃蛇」：TV 外壳 / CRT 屏、Canvas 棋盘、HUD、覆盖层、暂停 / 重开 / 声音 / D-pad 按钮、无 JS 静态提示；脚本实现待机 → 开机穿越 → 游玩 / 暂停 / 结束状态机、规则、输入、最高分与可选合成音效 | 无 props；不读 `SITE` / `PROJECTS`；根 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`；屏幕可聚焦；按钮按状态显示 / 禁用；`localStorage['snakeTv.highScore']`；详见 7.8。文章暂停资产 `PostCard.astro` 等仍不被引用 |
| `src/components/PostCard.astro`【暂停 / 待恢复资产】 | 文章条目：元信息、标题链接、摘要、最多 3 个标签（v1.5 起不被任何生效页面引用） | `post: CollectionEntry<'posts'>`；`headingLevel?: 'h2' \| 'h3'`（默认 `'h3'`；原首页 / 归档用 `h3`，`/posts/` 与标签页用 `h2`）；`compact?: boolean`（归档等紧凑场景可选） |
| `src/components/TagList.astro`【暂停 / 待恢复资产】 | 文章标签胶囊列表（链接到标签页） | `tags: string[]`；`max?: number`（不传 = 全部） |
| `src/components/FilterPills.astro`【暂停 / 待恢复资产】 | 列表页筛选胶囊：全部 + 各标签 | `tags: { name: string; count: number }[]`；`current?: string`（省略 = 全部当前） |
| `src/components/TableOfContents.astro`【暂停 / 待恢复资产】 | 文章目录（桌面侧栏 + 移动端折叠） | `headings: { depth: number; slug: string; text: string }[]`；内部过滤 2 / 3 级并判断 ≥ 2 条 |
| `src/styles/global.css` | 引入 `docs/design-tokens.css`；reset、基础排版、`.prose`（关于正文；文章恢复后用于详情）、代码块容器（保留样式）、跳过链接、辅助类 | `.prose` 当前作用于关于页正文容器（文章详情恢复后再用于 `<Content />`） |

> 约定：组件内不重新定义 token 数值；生效页面只调用 `src/lib/projects.ts` 的 `getAllProjects` / `getHomeProjects` 与 `hasGithub()` / `contactAvailable()`，不各自写排序 / 过滤逻辑；`src/lib/posts.ts` 导出的函数名在 4.4 中固定，文章恢复时继续使用。`SnakeTv.astro` 是唯一新增的首页区块组件（v1.6），代码常量集中在 `src/scripts/snake-tv.ts` 顶部，不散落魔法数字。**v1.6**：首页 `index.astro` 在项目区之后、页脚之前仅插入 `<SnakeTv />`；`SnakeTv.astro` 自带 `<script>` 引入 `../scripts/snake-tv.ts`（Astro 打包、defer / module），不增加全局脚本。**v1.6**：首页 `index.astro` 在项目区之后、页脚之前仅插入 `<SnakeTv />`；`SnakeTv.astro` 自带 `<script>` 引入 `../scripts/snake-tv.ts`（Astro 打包、defer / module），不增加全局脚本。

### 7.7 内链、外链与 404 约定

- 站内链接一律以 `/` 开头并遵守尾斜杠规范；生效内部链接只有 `/`、`/projects/`、`/about/`（及 `#main`、`#contact` 等锚点），`/projects/`、`/about/` 等静态路径统一带尾斜杠。文章 / 标签链接函数（`getPostHref()`、`getTagHref()`）保留待恢复，当前不被任何生效页面引用；不出现指向已暂停路由（`/posts/`、`/tags/`、`/archive/`、`/rss.xml`）的链接。
- 项目外链：由 `project.repoUrl` 渲染，统一 `target="_blank" rel="noopener noreferrer"`；卡片可访问名称包含项目名并提示在新窗口打开；`SITE.profile.github` 的 GitHub 主页链接同样属性；不内嵌 iframe。
- 其他外部链接（已配置的社交入口、`DoingList` 的 `href`）：统一 `rel="noopener noreferrer"`，需要新窗口时配 `target="_blank"`。
- 404 页面带 `noindex`，出口为「回到首页 `/`」与「查看项目 `/projects/`」；页眉页脚与外链照常可用；旧文章 / 标签 / 归档 / RSS 地址统一由自定义 404 承接（Nginx `error_page 404 /404.html`）。
- **v1.6 首页电视彩蛋**：不新增站内链接 / 路由（无 `/play/snake/`、无 `/games/`）；TV 只是一个 `#snake-tv` 锚点 section，不进入主导航；`/projects/` 不嵌入 iframe、不加游戏链接；页面不出现指向 `/play/snake/` 或任何游戏页面的链接；首页原有外链（GitHub 主页 / 项目卡）规则不变。TV 脚本不发起任何网络请求（无 CDN / 字体 / 图片 / 音频 / 统计），不读写 Cookie。

### 7.8 首页复古电视机 · 贪吃蛇（v1.6，D11）

> 位置：首页 `src/pages/index.astro` 在项目区之后、`BaseLayout` 页脚之前渲染 `<SnakeTv />`；固定顺序 **Hero → 个人简介摘要 → 项目 → 复古电视机 · 贪吃蛇**。不新增路由 / 页面，不改导航 3 项、项目卡整卡外链、`/projects/`、`SITE` / `PROJECTS` / 文章暂停资产。

**A. 文件与渲染**

| 文件 | 职责 |
|---|---|
| `src/components/SnakeTv.astro` | section 语义结构 + CSS 复古电视外壳 / CRT 屏幕 / 装饰层 / 状态覆盖层 / HUD / 按钮 / D-pad / 静态回退；scoped 样式只用设计 token（视觉细节按已对齐的 `docs/design.md` v1.6；根节点带 `data-arcade="snake"` 作用域）；`<script>` 导入 `../scripts/snake-tv.ts` 并初始化 |
| `src/scripts/snake-tv.ts` | 顶部常量（A8）、状态机、蛇 / 食物 / 计分规则、键盘与触控输入、最高分读写、Canvas 渲染、可选 WebAudio 合成音效、reduced-motion 监听、自动暂停与清理；零第三方依赖 |

- Astro `<script>` 由构建工具打包 / 压缩并按 `defer` 语义加载（`type="module"`），脚本随首页产出到 `dist/_astro/`；不写 `is:inline` 大段脚本，不放进 `public/`，不新增图片 / 字体 / 音频文件。
- 组件根 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`；`h2#snake-tv-heading` 文案「复古电视机 · 贪吃蛇」+ 一句简短说明（最终文案 / 视觉按已对齐的 `docs/design.md` v1.6）；`[data-arcade="snake"]` 用于承载 `--arcade-*` 等独立作用域 token。
- 游戏画面为屏幕内一个 `<canvas>`（逻辑 30×24 格，按 CSS 尺寸 × `min(devicePixelRatio, 2)` 设置 backing store，窗口缩放时重算）；屏幕容器承载键盘焦点，`role="group"`、`tabindex="0"`、`aria-label` / `aria-describedby` 关联操作说明。
- 扫描线、暗角、噪点等纯装饰层 `aria-hidden="true"` 且 `pointer-events: none`，不得拦截按钮 / 屏幕点击；所有 JS 依赖按钮初始 `hidden`、由脚本在初始化后移除，避免无 JS 时出现无效控件。

**B. 约定常量（`src/scripts/snake-tv.ts` 顶部；实际命名以实现为准，数值不得偏离）**

| 常量 | 值 | 含义 |
|---|---|---|
| `GRID_COLS` / `GRID_ROWS` | `30` / `24` | 棋盘格数（与 C++ 原版一致） |
| `START_LENGTH` | `3` | 初始蛇长（居中、朝右、不贴墙不重叠） |
| `TICK_MS` | `100` | 固定移动间隔（不随分数加速） |
| `SCORE_PER_FOOD` | `10` | 每吃 1 个食物加分 |
| `INPUT_QUEUE_MAX` | `3` | 待消费转向输入队列上限（满时丢弃最旧或最新一个由实现固定并测试，不得导致卡死 / 反向） |
| `INTRO_MS` | `1360` | 穿越开机总时长约 1.36s（design v1.6 五阶段时间线合计 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180；各阶段按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）；支持跳过 |
| `HIGH_SCORE_KEY` | `'snakeTv.highScore'` | 本机最高分 localStorage key |
| 音效默认 | 静音（`false`） | 可选 WebAudio；首次开启必须由用户手势触发；不使用外部音频 |

**C. 状态机与交互**

| 状态 | 进入 / 触发 | 画面与行为 | 退出 |
|---|---|---|---|
| `standby` 待机 | 页面加载完成（无定时器、无自动音效） | 雪花 / 待机屏 + 「点击开机 / PRESS START」+ 本机最高分 + 操作提示（桌面拖动 / 键盘 / 手机说明）；待机不运行游戏循环 | 点击屏幕 / 开机按钮，或屏幕聚焦后 Enter / 空格 → `boot`（reduced-motion 时直接 `playing`） |
| `boot` 开机穿越 | 用户激活开机 | 约 1.36s（design v1.6 五阶段 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180）七八十年代「时空穿越」动效：CRT 通电白线展开 → 雪花噪点 → 频道 / 年代数字快速切换 → glitch / 快门扫过 → 游戏画面；一次性播放不循环；任意键、点击 / 轻触可立即跳过 | 完成或跳过 → `playing`（已初始化新局 / 从待机首次开局） |
| `playing` 游玩 | 开机完成 / 继续 / 重开 | 每隔 `TICK_MS` 移动一格并判定吃食物 / 撞墙 / 撞自己；绘制蛇、食物、HUD（`SCORE` / `HI-SCORE`）；输入队列生效；仅此时运行游戏计时器 | Space / P 或暂停按钮 → `paused`；撞墙 / 撞自己 → `gameover`；重开 → 新局 `playing` |
| `paused` 暂停 | 手动暂停；失焦 / 切后台 / 滚出视口自动暂停 | 停止计时与移动，显示「PAUSED / 已暂停」+ 继续按钮；保留当前蛇 / 食物 / 分数；不自动恢复 | 继续按钮 / Space / P → `playing`；重开 → 新局 `playing` |
| `gameover` 结束 | 撞墙或撞自己 | 显示「GAME OVER」、本局分数与最高分（新纪录标注 NEW RECORD），提示「再来一局」/ Enter / R 可重开；停止计时 | 重开按钮 / Enter / R → 新局 `playing`（最高分保留） |

- **方向与 180° 规则**：蛇朝 `lastMovedDir`（上次实际移动方向）移动；转向请求只有在**不与该方向相反**时才可入队（例如向右移动时按左被忽略），队列每个 tick 消费一个；消费 / 实际移动时再按 `lastMovedDir` 校验一次。不得仅用「上一次按键方向」判断导致反向自杀。
- **输入队列**：键盘 / 触控方向键 / D-pad 触发转向时，将合法方向放入最多 `INPUT_QUEUE_MAX` 个的队列；连续快速按多个方向不丢失（如 `↑` 后 `←`），每个 tick 消费队首一次；待机 / 开机中按键只用于开机 / 跳过，不进入移动队列。
- **食物与计分**：随机食物只从未被蛇身占用的空格中生成（避免死循环：若无空格则判胜 / 结束，实现需有兜底）；吃到后蛇头前进、不删尾（长度 +1）、分数 +10，并生成新食物；普通移动删尾；撞墙（下一步越界）或撞到自身（不含即将移走的尾格判定由实现固定且与原版语义一致：撞到身体算结束）→ `gameover`。
- **重开**：重新开始按钮 / R（游戏中、暂停、结束）与结束页 Enter 立即重置蛇长 3、居中朝右、分数 0、队列清空、食物重生成并进入 `playing`；不重置最高分；`boot` 期间不响应重开。
- **自动暂停**：`playing` 状态下离开 TV 焦点（`focusout` 且 `relatedTarget` 不在组件内）、页面 `visibilitychange` 为 hidden、或 TV 区块滚出视口（IntersectionObserver）→ 进入 `paused`；回到前台 / 回到视口不自动继续，等待用户继续（防止突然死亡）。`standby` / `gameover` 不因失焦改变。
- **键盘**：`keydown` 监听只绑定在 `#snake-tv` 根（或屏幕容器），**不绑定 `document` / `window`**；仅焦点在组件内生效。游戏键映射：`W/A/S/D` 与 `ArrowUp/Left/Down/Right` 转向；`Space` / `P` 暂停 / 继续；`R` 重开；`Enter` 在待机开机、在 `gameover` 重开；开机中任意键跳过。对已处理的键 `preventDefault()`，避免页面滚动 / 误触；焦点在内部 `<button>` 上且按键为 Enter / Space 时交由按钮原生行为，不重复触发；Tab 可正常进出，不设焦点陷阱。点击屏幕开始时将焦点移到屏幕容器（`focus({ preventScroll: true })`），保证随后键盘可玩。
- **触控**：移动端（`(pointer: coarse)` 或视口 `max-width: 639px`）显示 D-pad（4 个真实 `<button>`，`aria-label` 上 / 下 / 左 / 右，每个 ≥ 44×44px，`touch-action: manipulation`，防双击缩放 / 长按选择）；点击即转向，快速连点进入队列；同时在 375px / 320px 宽度下电视 / 屏幕 / HUD / 暂停 / 重开 / 说明均不溢出。D-pad 不阻挡页面垂直滚动（`touch-action` 仅作用于按钮自身；屏幕外滑动正常滚动页面）；不依赖 hover / 必须滑动。
- **按钮**：开机（备用可达按钮，点击屏幕亦可）、暂停 / 继续、重新开始、音效开关（若实现，默认静音、`aria-pressed`）；所有按钮真实 `<button type="button">`、可见焦点、≥ 44×44px；`aria-label` / 文案清晰。无 JS 时这些按钮均不出现（`hidden` 保留或由 CSS 隐藏）。
- **最高分**：`localStorage['snakeTv.highScore']` 存储非负整数（字符串形式）；读取时 `Number.parseInt` 并校验 `Number.isFinite` 且 ≥ 0，否则按 0；读取 / 写入均在 `try/catch` 内，存储不可用（隐私模式 / 被禁用）时降级为本次页面内存最高分，不抛错；仅当本局分数 > 旧最高分时写回；不参与构建、不发网络请求、不写 Cookie。
- **可选音效**：若实现，首次用户点击开机 / 按「声音」开启时再 `new AudioContext()`（或懒创建），用振荡器 / 包络合成简短提示音（吃食物 / 结束 / 开机），不请求任何音频文件；默认 `muted = true`，不自动播放；AudioContext 不存在 / 被策略阻止时静默忽略，不影响游戏；声音按钮 `aria-pressed` 同步状态，不做自动循环 BGM。
- **Canvas 绘制**：复古像素 / CRT 风格（具体配色、蛇身 / 食物 / 棋盘样式按 `docs/design.md` v1.6）；蛇头可带朝向眼睛等细节与网页版风格一致；高对比、深色 CRT 屏内可读；吃食物 / 结束为状态型重绘，不做持续 rAF 动画。

**D. 无障碍与降级**

- 屏幕容器可聚焦并有可见 `:focus-visible`（2px 焦点环按 design / token）；`aria-describedby` 指向操作说明（桌面 / 移动要点）；Canvas 提供 `role="img"` + `aria-label`（描述贪吃蛇画面）或等价隐藏文本，初始 HTML 含可读的静态说明。
- `aria-live="polite"` 状态区只播报关键事件（开机 / 暂停 / 继续 / GAME OVER + 本局分数 / 新纪录），不逐 tick 播报分数 / 位置；切换状态时更新文本，避免读屏刷屏。D-pad 按钮与屏幕操作均可通过读屏 / 键盘等价完成。
- 对比：CRT 屏内文字 / 蛇 / 食物与其背景满足 8.2（文字 4.5:1、UI 与图形 3:1）；不得只靠颜色区分蛇头 / 食物（形状 / 眼睛 / 高光辅助）；暂停 / 结束覆盖层文字高对比。
- **无 JS**：SSR 输出静态待机画面（CSS 绘制电视与 CRT 屏）和可见回退文案（「复古电视机 · 贪吃蛇：打开 JavaScript 后可点击开机游玩；本机最高分保存在浏览器本地。」之类，最终文案按已对齐的 `docs/design.md` v1.6），`<noscript>` 可补充；不显示无效按钮；页面其余内容与导航完整可用。
- **脚本 / Canvas 失败**：初始化或 `getContext('2d')` 失败时保留静态提示，不抛出未捕获错误、不影响首页其余部分。
- **`prefers-reduced-motion: reduce`**：JS 用 `matchMedia` 检测，开机跳过 `boot` 直接进入 `playing`（或 ≤150ms 无闪烁淡入）；CSS 关闭待机雪花运动、扫描线滚动 / 闪烁、glitch、抖动、快门扫过等；只保留静态 CRT 质感与必要状态切换；任何模式下不出现 >3Hz 的闪烁，且动效不自动循环。
- **自动暂停与焦点**：键盘只在 TV 内焦点时响应，不劫持页面方向键滚动；使用 Tab 离开 TV 后游戏自动暂停；不使用 `autofocus` 抢首屏焦点；音频不自动开始。

**E. 性能与验收**

- 待机不启动 `setInterval` / `rAF`；仅 `playing` 使用 100ms 计时器（按 `performance.now()` 或固定间隔实现，后台节流时不补跑大量步进）；`paused` / `gameover` / 离开视口时清除或暂停计时器；无持续 60fps 循环。Canvas 仅在 tick / 输入 / 状态变化时重绘；DOM 分数文本仅在变化时更新；监听器在页面卸载 / Astro 导航时清理（如 `astro:before-swap`，如站点无 ClientRouter 则以常规加载为准）。
- 待机 CSS 雪花 / 扫描线是仅限屏幕区域的轻量装饰，reduced-motion 或离屏时停止；不引起整页重排（动画限 `transform` / `opacity`，避免大面积 filter 阴影）；不加载位图 / 字体 / 音频。
- 脚本与首页主题切换 + 可选动效合计 **≤ 25 KB gzip**；首页 Lighthouse Performance / Accessibility / Best Practices / SEO 仍 ≥ 95（TV 待机不新增阻塞请求 / 不产生 console error）。
- 验收清单（T2.12 / T3.3–T3.5）：待机 → 点击 / 键盘开机 → 可选跳过 → 直接可玩；WASD 与方向键均可转向、反向键被忽略（含队列中连续转向）、食物不落蛇身、吃食物 +10 且变长、撞墙 / 撞自己结束、暂停 / 继续 / 重开 / 最高分持久化 / 清 localStorage 恢复 / localStorage 抛错不崩溃；320px 与 375px 下 D-pad 4 按钮 ≥ 44px、可玩且无横向溢出；只聚焦 TV 时键盘生效，离开焦点 / 隐藏页面 / 离屏自动暂停；reduced-motion 跳过 / 关闭动效；禁用 JS 显示静态提示且无无效按钮；Network 无第三方请求；`pnpm check` / `pnpm build` 通过；产物无 `/play/snake/` 页面。

### 7.9 配套 `cpp-snake-game` 原版视觉美化（v1.6，外部仓库，D11）

> 仓库：<https://github.com/hjh20260630/cpp-snake-game>（独立仓库，不属 my-blog 工程，不进入 `pnpm build`）；只改 **`lesson1.cpp`** 与 **`README.md`**，不新增 `web/`、不改 `snake.cpp` 控制台版、不改目录结构与构建方式。玩法逻辑、C++ / EasyX 技术栈完全不变。

**A. 范围与分支流程**

| 项 | 约定 |
|---|---|
| 基线 / 分支 | 从 `main` 最新提交切出 `feat/retro-visuals`；在独立 worktree 工作（由 pm 分配） |
| 可改文件 | `lesson1.cpp`（仅绘制与文字排版相关代码）、`README.md`（视觉说明、Bug 状态、与作品集关系）；其他文件不动（含 `snake.cpp`、`.gitignore`、截图 / 资源、编译产物） |
| 禁止 | 不改玩法 / 输入 / 计分 / 碰撞 / 重开逻辑与常量（30×24、20px、100ms / 步、20ms 输入轮询、Q 重开 / ESC 退出）；不新建 `web/`、不引入第三方库 / 字体文件 / 图片 / 音频文件；不直接 push `main`、不 force push；不提交 `*.exe` / `*.o` 等构建产物 |
| 提交 / 交付 | Conventional Commit（例：`style: polish snake rendering and text layout (v1.6)`）→ `git push -u origin feat/retro-visuals`；向 pm 报告提交哈希、diff、静态自查结果与编译验证限制；由 **pm 验收后合并其 `main`** |

**B. 视觉与文字规格（只动 `lesson1.cpp` 绘制 / HUD 部分；配色可按原版风格调整，必须保持高对比）**

| 对象 | 现状（main） | v1.6 美化要求 |
|---|---|---|
| 棋盘 / 背景 | 深色底 + 蛇 / 食物色块（具体以现文件为准） | 可保留简洁深色底；若加细网格 / 边框 / 暗角须低对比不抢眼；不得改变 30×24 格、每格 20px 的坐标映射 |
| 蛇身 | 单色方块串 | **像一条漂亮的小蛇**：圆角分段（相邻节略重叠或留细缝）、同色系渐变（头亮尾深 / 明暗高光）、圆角与小高光；节与节之间不要出现明显断裂或超出格子范围；颜色与背景 / 食物对比 ≥ 3:1 |
| 蛇头 | 与身体同色方块 | 与身体可区分（更亮 / 高光）；**按当前移动方向绘制一对眼睛**（朝上 / 下 / 左 / 右的瞳位，眼白与瞳孔清晰），可加小高光；不得使用会让头部转向与逻辑方向不一致的画法 |
| 食物 | 单色小方块 / 圆 | 更美观（如带高光 / 叶子的苹果或浆果），大小仍在格子内并居中、与蛇身色区分明显 |
| 分数 HUD | `settextstyle(20, 0, "Consolas")`；黄色 (10,10) 附近 | 字体统一（如 Consolas / 系统等宽无衬线）、约 22–24px、`setbkmode(TRANSPARENT)`、高对比强调色；固定在左上角安全边距（约 16px, 12px），显示「SCORE / 分数」语义（保留原文字风格可加分号 / 冒号），不挡棋盘内容 |
| GAME OVER | **Bug #2**：`outtextxy(WIDTH / SIZE / 2, HEIGHT / SIZE / 2, ...)` 把格子数当作像素坐标 → 文字缩到左上角 (16,12) 附近 | **修复居中**：用文字实际像素宽高计算（如 `textwidth` / `textheight` 后 `outtextxy((WIDTH - tw) / 2, (topY), ...)`）或 `drawtext` + `DT_CENTER \| DT_VCENTER \| DT_SINGLELINE` 配合像素 `RECT`；不得再用 `WIDTH / SIZE`、`HEIGHT / SIZE` 当坐标。字体约 52–60px（明显大于 HUD）、高对比暖色，垂直位置在画面中部偏上 / 居中并给分数与提示留空间；加半透明底条可选（不得改变逻辑） |
| 结束时的本局分数 | 无（仅 HUD 保留 / 或按现实现） | 若添加不改变逻辑的最终分数文字，需与 HUD 同字体、约 24–28px、居中位于 GAME OVER 下方；若不添加则保持结束画面仍能看清 HUD 分数；不得新增纪录 / 持久化功能 |
| 重开 / 退出提示 | 40 号 Consolas，位于 (20, 300) | 缩小到约 20–24px（不再抢过 GAME OVER）、居中（按实际宽度）放在 GAME OVER 下方约 40–56px；保留原语义「Press Q to restart, ESC to exit」，高对比辅助色；与 GAME OVER / 分数互不重叠（375px 不需要，窗口固定 640×480） |

- 实现方式：可新增仅用于绘制的 `static` / 匿名命名空间辅助函数（圆角矩形、渐变分段、眼睛、居中文字 helper 等），但不得改动游戏状态变量、输入 / 移动 / 碰撞 / 计分 / 重开 / 退出行为，也不得改变 `sleep` / 帧循环节拍（100ms / 20ms）。若新增绘制导致性能显著下降（每帧大量 `GDI` 对象泄漏 / 卡顿）需改为轻量绘制；`beginBatchDraw` 等原绘制模式保持不变（不改变帧率）。
- 文字编码与编译：沿用原 `lesson1.cpp` 的字符集与 `EasyX` 调用约定（原文件 ASCII 提示可保持英文），不因改中文引入编码 / 字体问题。

**C. README 更新（同一分支）**

- 顶部说明视觉美化（蛇身分段 / 圆角 / 渐变高光、蛇头眼睛随方向、食物、分数 HUD / GAME OVER / 重开提示的字体 / 字号 / 位置）。
- 「已知问题」更新：Bug #1（基于上次实际移动方向防掉头）保持已修；Bug #2（GAME OVER 位置）标为**已修复（v1.6 视觉优化，屏幕像素居中）**；其余已知问题照实保留，不虚构已修。
- 说明玩法 / 操作 / 30×24 / 20px / 100ms / 20ms / 得分规则未变；编译命令沿用 `g++ lesson1.cpp -o lesson1.exe -leasyx`（Windows + MinGW-w64 + EasyX）或原 README 等价命令。
- 说明与在线作品集的关系：本仓库是 C++ / EasyX 原版；`my-blog` 首页「复古电视机 · 贪吃蛇」是同玩法的独立网页彩蛋（原生 Canvas / TS，上线时间以站点发布为准，见 <https://github.com/hjh20260630/my-blog>），两者代码独立、互不包含；不在本仓库新增 `web/`。README 不写密钥 / 令牌 / 私有路径。

**D. 编译与验收**

- **环境限制**：EasyX 仅支持 Windows + Visual Studio / 兼容 MinGW 工具链；若执行者本机没有 Windows 图形环境或 EasyX 头文件 / 库，**不要伪造编译结果**、不要安装大型依赖或改动源码来绕过 EasyX；完成静态审查（diff 范围、括号 / API / 变量使用、玩法代码零改动、无新增文件）后在报告与 README 中注明「未在本机编译，待主人 Windows + EasyX 实机编译确认」（Q13）。
- **实机验证（有环境时 / 主人验收）**：在 `feat/retro-visuals` 运行 `g++ lesson1.cpp -o lesson1.exe -leasyx`（或 README 的等价命令）成功；启动 `lesson1.exe`：蛇身 / 蛇头眼睛随方向 / 食物显示正常，HUD 不挡棋盘，撞墙或撞自己后 `GAME OVER` 真正水平 / 视觉居中，重开提示不重叠，Q 可重开、ESC 可退出；玩法、速度、计分与 main 一致。
- **验收**：`git diff main...feat/retro-visuals --stat` 只显示 `lesson1.cpp` 与 `README.md`；无 `web/` / 新资源文件；PM 对照本表验收（视觉由 pm 一并验收），通过后由 pm 合并该仓库 `main`；不涉及 my-blog 部署。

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
| 外链 | 项目卡片、GitHub 主页与已配置社交链接带 `target="_blank" rel="noopener noreferrer"`（新窗口时），锚文本语义明确（项目名或动作文字，不裸写 URL）；首页 `<title>` / description 仍以「个人简介 + 项目」定位为主（可自然提到可玩贪吃蛇彩蛋，不堆关键词） | 源码抽查 |
| 首页 TV 区块（v1.6） | 不新增路由 / 页面，沿用首页 `<title>` / description / canonical（`https://…/`）；`SnakeTv` 使用真实 `h2`（「复古电视机 · 贪吃蛇」）+ 静态说明文本 / Canvas fallback / `aria-label`，无 JS 仍可读；不参与文章 / RSS；`/play/snake/` 不生成（Nginx 由 404 承接）；不新增 JSON-LD / 分享页 | 构建产物 + 源码抽查 + 查看 head |

### 8.2 可访问性（基线 WCAG 2.1 AA）

| 项目 | 要求 | 验收方式 |
|---|---|---|
| 对比度 | 正文对其实际背景 ≥ 4.5:1；大字与 UI 边界 ≥ 3:1；浅 / 深两套均实测（design 负责色值，builder 抽查新增组合） | 对比度工具 / DevTools |
| 键盘 | 「跳到正文」为首个可聚焦元素；导航、项目卡片（整卡外链）、按钮、主题切换均可 Tab 到达并操作；`:focus-visible` 使用 `--color-focus`、2px、偏移 3px；不出现 `outline: none` 无替代；项目卡片 / GitHub 外链的焦点态清晰可见（【暂停】标签、`<details>`、目录、上下篇的键盘要求随文章恢复）；**v1.6**：首页 TV 可 Tab 聚焦 → Enter / 空格开机（穿越可跳过）→ WASD / 方向键游玩 / 暂停 / 重开；游戏键只在 TV 焦点内处理并仅对已处理按键 `preventDefault()`，不劫持页面滚动；焦点在按钮上时走原生按钮行为；焦点离开 TV 自动暂停；Tab 可离开无陷阱 | 纯键盘走查全站 + 首页 TV 完整一局 |
| 主题切换 | 原生 `<button>`；`aria-label` 说明切换目标；图标 `aria-hidden="true"`；无 JS 时按钮 `hidden`；状态不只靠颜色或图标 | 源码 + 键盘 + 读屏名称检查 |
| 语义与地标 | `header / nav / main / footer`；`<nav aria-label="主导航">`；当前项 `aria-current="page"`；标题层级连贯（首页 `h1` 人名 → 简介 / 项目 / 复古电视机 · 贪吃蛇 `h2` → 项目卡片 `h3`；`/projects/` `h1` → 卡片 `h2`；关于页 `h1` → 区块 `h2`；404 `h1`；【暂停】原文章列表 / 标签页 `h1` → 卡片 `h2`、归档年 `h2` → 卡片 `h3` 随文章恢复）；**v1.6** TV 屏幕与 D-pad 有可访问名称 / 说明，装饰层 `aria-hidden="true"`，状态变化简短 `aria-live="polite"` | 源码抽查 |
| 触控目标 | 导航项、按钮、主题切换、项目卡片（整卡链接）等交互元素 ≥ 44×44px（视觉不足时用外层 padding 扩展命中区；【暂停】文章标签胶囊随恢复）；**v1.6** TV 屏幕、暂停 / 重开 / 声音按钮与 4 个 D-pad 按钮均 ≥ 44×44px；D-pad `touch-action: manipulation`，不阻断页面滚动 | 375px / 320px 手机模拟测量 |
| 图片与替代文本 | 正文图片 alt 必填（关于页等如有图片）；纯装饰图 `alt=""`；【暂停】文章封面 `coverAlt` 待恢复 | 抽查页面 |
| 滚动区域 | 正文表格等的横向滚动不导致整页横向滚动；必要时给滚动容器 `tabindex="0"` 与可访问名称（【暂停】代码块横向滚动随文章恢复） | 375px 实测 |
| 动效 | 由 `docs/design.md` 规范（允许展示性动效 / 微交互）；`prefers-reduced-motion: reduce` 时减弱或关闭非必要动效（tokens 动效时长可归零）；不自动播放音视频；不闪烁、不遮挡或干扰阅读；关键内容与入口不依赖动效出现（动效失败或 JS 关闭时仍可读可用）；**v1.6** TV 穿越 / 雪花 / glitch 为一次性、约 1.36s（design v1.6 五阶段 1360ms，1.0–1.6s 内）、可跳过，不自动循环、无 > 3Hz 闪烁；reduce 时跳过（`--motion-tv-*` 全 0ms）或 ≤150ms 无闪烁淡入并关闭雪花 / 扫描线 / glitch；音效默认静音、仅用户手势后开启 | DevTools 模拟 reduced-motion + 关闭 JS 走查 + 首页 TV |
| 首页 TV 游戏（v1.6） | 屏幕可聚焦并有可访问操作说明；鼠标 / 触控点击可开机 / 跳过，桌面键盘 WASD / 方向键、Space / P、R、Enter 均可玩；手机 4 个触控方向键可玩；无 JS 显示静态提示且无无效按钮；状态 / 分数播报不逐帧刷屏；Canvas fallback 文本可读；失焦 / 切后台自动暂停；最高分 `localStorage['snakeTv.highScore']` 异常降级不报错 | 键盘 + 375 / 320px 触控模拟 + 关闭 JS + reduced-motion + 刷新持久化检查 |
| 缩放与窄屏 | 文字缩放 200% 不截断；320px 宽度无页面级横向滚动（设计验证从 375px 起，额外覆盖 320px） | 浏览器缩放 / 设备模拟 |
| 空状态与错误 | 无项目有清楚说明（「还没有添加项目。」）；404 给两个出口（回到首页 / 查看项目）；`profile.bio` 与 `profile.focus` 均为空时隐藏简介区块（不留空壳或残缺标题）；未配置 GitHub / 联系入口时不出现空标题或假链接 | `PROJECTS = []` 时构建验证 + 手动清空配置验证 |

### 8.3 性能

| 项目 | 目标 / 要求 | 验收方式 |
|---|---|---|
| 渲染模式 | 全站静态预渲染，无 SSR、无边缘函数 | 产物检查 |
| 客户端 JS | 主题切换（head 内联初始化 + 小模块脚本，≈ 1–2 KB gzip）+ 可选轻量动效脚本（原生 JS，CSS 优先）+ **v1.6 首页 TV 游戏脚本（`src/scripts/snake-tv.ts`，原生 TS / Canvas）**；**首页总 JS 目标 ≤ 25 KB gzip（含 TV 脚本；v1.6 放宽），`/projects/` 与 `/about/` 仍 ≤ 10 KB gzip**（超出须先经 pm 确认并更新本表）；无框架运行时、无统计、无第三方域名请求、无音频 / 图片 / 字体外链 | `dist/_astro/*.js` 实际 gzip 大小（首页 / 其他页面分别统计）；Network 面板 |
| CSS | 单一入口 `global.css` + 组件 scoped 样式合并（含动效样式）；不引入未用样式库；记录首屏 CSS 体积（目标 ≤ 30 KB gzip；v1.6 TV 的 CSS 纳入首页统计） | 构建产物统计 |
| 字体 | 系统字体栈，零字体请求（design.md） | Network 面板 |
| 图片 | 显式 `width/height` 或 `aspect-ratio` 防 CLS；非首屏 `loading="lazy" decoding="async"`；正文图 ≤ 1600px 宽（【暂停】文章封面建议 ≤ 200KB；当前站点可无图片） | 抽查 + Lighthouse |
| 动画与 TV 运行时 | 动效优先 CSS（transform / opacity / transition / animation），需要脚本时用少量原生 JS 且不阻塞主线程；不引入 GSAP / Three.js 等重型动画库（除非主人明确要求并确认性能预算）；首屏内容首帧可见、不依赖动效出现；尊重 `prefers-reduced-motion`。**v1.6 TV**：待机 / 暂停 / 结束 / 离屏不跑游戏计时器或 rAF，仅 `playing` 每 100ms 更新 / 重绘一次；开机穿越仅在点击后执行一次（约 1.36s / 1360ms 五阶段，可跳过、不自动循环）；DPR 上限 2；不阻塞首页首屏 / LCP | 源码抽查 + Performance 面板（待机 / 游玩对比） |
| Lighthouse | `pnpm preview` 移动端：首页（含 TV 区块与脚本）、`/projects/` 与 `/about/` Performance / Accessibility / Best Practices / SEO 均 ≥ 95（TV 待机与穿越开机不拉低首页底线） | 保存分数截图或数值到完成报告 |
| 运行质量 | 无 console error / 404 资源；站内链接无死链（不出现指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接，`dist/` 不含这些路径；v1.6 无 `/play/snake/` 或其它游戏路由 / 静态资源目录，无第三方请求、无外链资源） | 浏览器 console + Network + 链接抽查 + 产物清单 |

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
| 开发服务器 | `pnpm dev` | `http://localhost:4321/`；热更新；当前预览 `/`、`/projects/`、`/about/`、404（文章模块暂停，文章路由不注册）；首页滚到项目区之后可调试 `/` 内 `#snake-tv` 电视游戏（v1.6，构建后访问） |
| 类型与内容校验 | `pnpm check` | `astro check`；校验 `.astro` / TS 与 content schema |
| 生产构建 | `pnpm build` | `astro check && astro build`；产物在 `dist/` |
| 预览构建产物 | `pnpm preview` | `http://localhost:4321/`；验证当前页面、404、尾斜杠；确认 `/posts/`、`/play/snake/` 等不存在路径不可访问、`dist/` 无文章路由 / 游戏独立页产物 |
| 直接调用 Astro CLI | `pnpm astro -- <参数>` | 如 `pnpm astro sync` |

**v1.6 首页 TV 游戏本地调试**：`pnpm dev` 或 `pnpm preview` 打开 `http://localhost:4321/` 后滚动至 `#snake-tv`（或直接访问 `http://localhost:4321/#snake-tv`）；清最高分在 DevTools Console 执行 `localStorage.removeItem('snakeTv.highScore')` 后刷新；用 DevTools 模拟 375×667 / 320px 触屏、`prefers-reduced-motion: reduce` 与禁用 JavaScript 分别走查；Network 面板确认无第三方请求 / 音频文件；Console 确认无报错；不要通过新增路由 / 页面来调试。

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
├─ index.html                      # 首页（Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇）
├─ projects/index.html             # 全部项目 + GitHub 主页入口（无试玩预览）
├─ about/index.html                # 关于页
├─ 404.html                        # 自定义 404（Nginx error_page 承接旧文章地址与任意失效路径）
├─ robots.txt
├─ favicon.svg
├─ images/…                        # public/ 原样复制（如保留文章图片；当前可无；不含游戏资源）
└─ _astro/…                        # CSS 与 JS（主题切换 + 可选轻量动效 + v1.6 首页 TV 游戏脚本，带哈希）
```

**v1.5 不再产出**（文章模块暂停，D10）：`posts/index.html`、`posts/<slug>/index.html`、`tags/index.html`、`tags/<tag>/index.html`、`archive/index.html`、`rss.xml`。`pnpm build` 后必须核对 `dist/` 不含这些文件 / 目录；出现任一即视为未完成 v1.5 改造（路由源文件仍在 `src/pages/` 未移出，或存在残留）。

**v1.6 产物说明**：不新增 HTML 路由 / 页面（无 `play/`、`snake/` 等目录，无 `/play/snake/`）；`dist/index.html` 含「复古电视机 · 贪吃蛇」section（`h2` / `#snake-tv`）与加载 TV 脚本的 `<script type="module" ...>`，脚本打包在 `dist/_astro/`（不含内联大段 JS 或外部请求）；`dist/` 无新增游戏图片 / 字体 / 音频资源。

### 9.5 `astro.config.mjs` 约定（要点）

- `site: SITE.url`（从 `./src/config/site` 导入）；
- `output: 'static'`（默认，可写可不写）；
- `trailingSlash: 'always'`、`build: { format: 'directory' }`；
- `markdown: { shikiConfig: { theme: shikiTheme, wrap: false } }`（7.3；文章暂停期间保留配置，当前无文章代码块渲染）；
- 不配置 `base`、不装 integrations（RSS 为端点，不是 integration；v1.5 暂停 RSS，保留 `@astrojs/rss` 依赖待恢复）。
- **v1.6 TV 脚本**：由 `SnakeTv.astro` 内 `<script>` 静态导入 `../scripts/snake-tv.ts`，由 Astro / Vite 打包为首页模块（带哈希输出到 `dist/_astro/`）；不改 `astro.config.mjs`、不新增入口 / 适配器 / 插件 / `public/` 脚本。

---

## 10. 分阶段里程碑与任务拆解

### 10.1 角色与流程

- **主人**：需求与最终确认（域名、站点信息、部署等）；部署（第 11 节，含 M1.5 首次上线与 M4 完整版发布）必须由主人另行明确确认。
- **pm（产品与设计负责人）**：合并原 pm、策划者、美术策划三方职责（2026-12-28 起）——统一入口；汇总待确认问题；产出与维护 `docs/plan.md`、`docs/design.md`、`docs/design-tokens.css`、`README.md`、`AGENTS.md`；按 DoD 验收 + 视觉验收（看构建 / 测试 / 截图）；验收通过后合并 `main` 并推送；向主人汇报、协调文档与任务。
- **执行者（执行者A / 执行者B，builder）**：在独立 worktree 中按文档实现（当前基础版分支 `feat/blog-v1`，独立 worktree 由 pm 分配），按里程碑提交并推送分支；报告「做了什么 / 提交与推送（分支 + 提交哈希）/ 验证命令与结果 / 偏差与待确认」。
- **变更规则**：实现中若发现方案不可行或需改路由 / 字段 / 依赖，先停手并回报 pm，由 pm 更新本文件后再做；不擅自扩 scope。

**GitHub 协作流程（2026-12-24 定，仓库现状见 0.1）**

1. **仓库与主线**：`origin = git@github.com:hjh20260630/my-blog.git`；`main` 为稳定主线，初始提交 `faeaba9` 包含 `.gitignore`、`README.md`、`docs/` 与 `bots/` 的历史记录（未改写历史）；`bots/` 已按主人决定移出当前仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，仅保留本地供 Orca 使用）。**不直接推送 `main`、不 force push、不改写历史、不修改 `main` 已有提交**。
2. **开发分支与 worktree**：builder 在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）开发；每个里程碑（M1 / M1.5 / M2 / M3 的批次）完成并自检通过后提交，提交信息用 Conventional Commits（`<type>: <中文摘要>`，见 README），并把分支推送到远程：`git push -u origin feat/blog-v1`。
3. **提交前检查**：`git status` 与 `git diff --staged` 核对改动范围；**不提交** `node_modules/`、`dist/`、`.astro/`、`.env` / `.env.*`、token / 密钥 / 隐私信息、日志或无关文件；`bots/` 已移出仓库并由 `.gitignore` 忽略，不纳入提交，builder 不改动本地 `bots/`。
4. **验收与合并**：builder 推送后由 pm 验收（规划 + 视觉 + 构建/截图）。验收通过后由 **pm** 合并 `main` 并 `git push origin main`（普通推送，不 force）；随后给主人提交 compare / PR 链接：`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。当前本机无 `gh` CLI 且 GitHub 连接器未连接，暂不能由 CLI 建 PR，暂以 compare 链接交付；有条件时优先使用 Pull Request。
5. **合并 ≠ 部署**：合并到 `main` 只代表代码入库；部署（第 11 节）仍需主人明确确认后另行执行。

**配套仓库 `cpp-snake-game` 协作流程（v1.6，D11，独立于 my-blog）**

1. 仓库：`https://github.com/hjh20260630/cpp-snake-game`（`main` 为基线）；执行者将其 clone 到独立工作目录 / worktree，先读 `README.md`、`lesson1.cpp` 与 `snake.cpp` 现状，从最新 `main` 切 `feat/retro-visuals` 分支。
2. 范围：只改 `lesson1.cpp`（视觉绘制 / 文字规格，含修复 GAME OVER 像素居中 bug）与 `README.md`；**不新建 `web/`、不做网页版、不改 `snake.cpp`、不改玩法逻辑 / 文件结构 / 技术栈 / 构建配置、不添加依赖或资源、不提交 `.exe` 等构建产物**。
3. 提交与推送：自检后按 Conventional Commits 提交，推送分支（`git push -u origin feat/retro-visuals`）；**不直接推 `main`、不 force push**；向 pm 报告分支、提交哈希、diff 文件清单、静态自查与编译验证状态（本机无法 Windows + EasyX 编译时明确注明，Q13）。
4. 验收与合并：pm 对照 7.9 / T2.13 验收（可请 pm 会签视觉）；通过后由 **pm 合并该仓库 `main`**（普通合并 / 推送，不 force），并记录与 my-blog v1.6 的关系；合并不涉及 my-blog 部署；如发现需要改玩法 / 文件结构则停手回报 pm。

### 10.2 里程碑总览

| 阶段 | 目标 | 任务 | 出口条件 |
|---|---|---|---|
| M0 规划与视觉 | 方案、视觉、假设就绪 | T0.1–T0.3 | 两份文档评审通过；假设已确认或明确按假设推进；学习验收通过（10.2.1） |
| M1 骨架与外壳 | 工程可跑、可构建，有统一外壳 | T1.1–T1.3 | `pnpm check`、`pnpm build` 通过；占位页带页眉页脚；学习验收通过 |
| **M1.5 上线最小版**（已上线，历史旧版） | **第一个可公开访问的版本（ECS 公网 IP）** | T1.4–T1.6 | 首页、文章列表、一篇文章详情可访问；`http://<ECS_IP>/` 能打开（`<ECS_IP>` = `123.56.119.236`，2026-12-25 已上线，commit `dea325e`）；学习验收按 pm 记录。**后续：v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5），旧版说明保留为历史 |
| M2 个人作品集、项目、关于页与首页 TV 彩蛋（v1.5 / v1.6） | 个人作品集（简介 + GitHub 项目）完整页面 + v1.6 首页「复古电视机 · 贪吃蛇」互动彩蛋：首页重构（Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇）、`/projects/`、`/about/`、404、导航 3 项、页脚无 RSS、深色模式、UI 与动效；停用文章界面与路由、保留待恢复资产；配套 `cpp-snake-game` 原版视觉美化 | T2.3、T2.7–T2.11（v1.5 生效）；**T2.12（首页 TV，v1.6）、T2.13（cpp-snake-game 视觉美化，v1.6，外部仓库）**；T2.1、T2.2、T2.4–T2.6 暂停 | `pnpm build` 只产出 `/`、`/projects/`、`/about/`、`/404.html`（+ robots / favicon / 可选图片 / CSS / JS；不新增游戏路由）；首页顺序为 Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇、无任何文章 UI；导航 3 项；项目卡片直达 GitHub 仓库；TV 可开机（约 1.36s / 1360ms 五阶段穿越可跳过）并直接可玩、键盘 / 触控 / reduced-motion / 无 JS / 自动暂停 / 最高分可用（7.8）；完整内容、深色模式与动效（含 reduced-motion）符合 `docs/design.md` v1.5 + v1.6；待恢复资产保留；`cpp-snake-game` 的 `feat/retro-visuals` 已 push 且仅改 `lesson1.cpp` + `README.md`（7.9），待 pm 验收合并其 main；v1.5 实现已部署（`a8f850a`，`RELEASE_ID=20261225-0107`）；v1.6 实现已完成（`feat/blog-v1` = `0ef267c`、cpp-snake `feat/retro-visuals` = `75229b1`），待主人确认后合并 / 发布（线上仍 v1.5）；学习验收通过 |
| M3 功能与质量 | SEO、可访问性、性能、视觉验收、合并推送（RSS 随文章暂停） | T3.2–T3.6（生效）；T3.1 暂停 | 第 8 节基线通过（首页 JS ≤ 25 KB gzip，Lighthouse 含 TV 首页 ≥ 95）；构建产物不含文章路由、RSS、`/play/snake/`；pm 验收通过（含 design v1.6）；pm 验收通过；学习验收通过 |
| M4 完整版发布与域名 | 完整版更新上线（含 v1.5 作品集首页、项目页、关于页 + v1.6 首页 TV 彩蛋；文章模块暂停）、域名、HTTPS、备案（需主人明确确认） | T4.1–T4.3 | 完整版经域名访问正常、回滚验证通过；首页 TV 可玩且无 `/play/snake/`；`/posts/` 等暂停路径由自定义 404 承接；学习验收通过 |

**顺序原则**：M1.5 是第一个可公开访问的版本，只含最小垂直切片（工程初始化、站点外壳、首页、文章列表、一篇文章详情、本地构建、部署到 ECS 用公网 IP 打开）；**v1.5 起文章模块暂停，站点只做个人作品集（文章列表 / 详情完整化 / 标签 / 归档 / RSS 不在 M2 / M3 交付）**；**v1.6（D11）在作品集首页追加「复古电视机 · 贪吃蛇」并配套 `cpp-snake-game` 原版视觉美化，不新增路由、不恢复文章**；深色模式、SEO 完善、Lighthouse 优化仍在 M2 / M3 交付。任何部署 / 更新发布动作（含 M1.5 首次上线与 M4 更新）都必须先取得主人明确确认（第 11 节）。

**当前进度（2026-12-28 晚）**：**v1.6 已部署上线**（`main` = `676e82e`：v1.7 方向文档 `7522626` + v1.6 实现 `0ef267c` 合并；线上 `RELEASE_ID=20261228-1311`，首页含 `section#snake-tv`「复古电视机 · 贪吃蛇」，`/projects/`、`/about/` 200，`/posts/`、`/play/snake/` 404）。**v1.8 文案替换已完成（执行者B，分支 `feat/blog-v1` = `d4e053f`，已推送，待主人确认合并 / 部署）**：占位 → 刘黄的作品集 / 刘黄 / 汕头大学计算机科学与技术大一 · 往 AI 全栈走 / bio / focus / doing / interests / about.md / 项目描述 / 页脚「© 2026 刘黄 · 个人作品集」；联系入口留空不显示；`pnpm check` 27 files 0 errors、`pnpm build` 4 pages、`dist` 无旧占位残留；截图见执行者B 报告。配套 cpp-snake-game `feat/retro-visuals` = `75229b1` 已推送，**等主人试玩后再合并其 main**（Q13）。

**v1.9（D13）实现完成（执行者B，分支 `feat/blog-v1` = `9b2363c`，已 push，待主人确认合并 / 部署）**：`SnakeTv.astro` 改为 `<dialog id="snake-tv-dialog">`，`snake-tv.ts` 导出 `initSnakeTv(root)` + `suspend()`（规则未改），新增 `src/scripts/snake-tv-launcher.ts`（首页 eager 小模块：启用 `[data-snake-launch]` 按钮、事件 `snake-tv:open`、动态 `import("./snake-tv")`、弹层开关 / 焦点回归 / 展开动效）；`ProjectCard.astro` 新增 `playable`（仅首页 `cpp-snake-game` 卡传 true，`/projects/` 不传）放置兄弟按钮 `.tv-launch`；`index.astro` 移除整块只渲染隐藏 dialog + launcher `<script>`；`global.css` 加 `html.snake-tv-open` 滚动锁。验证：`pnpm check` 28 files 0 errors、`pnpm build` 4 pages；首页初始 JS 总 gzip **2237 B（2.18 KB）**（v1.8 约 5.25 KB），游戏 chunk 点击后才加载（`snake-tv.CSTJlQZ9.js` 4934 B gzip）；首页无 `id="snake-tv"` 区块、`/projects/`、`/about/` 无试玩按钮；hover/focus 显形、弹层 / Esc / 关闭 / 焦点回归 / `snake-tv:open` / 最高分保留 / 键盘 / 触屏 375+320 / 深色 / reduced-motion / 无 JS 均实测通过；Lighthouse 移动端首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100（与 v1.8 持平）；截图 `C:\Users\hjh\.orca\bots\b\screenshots\v1.9\`（card-hover-1280、modal-standby/playing/gameover-1280、card-375/320、modal-*-375/320、深色）。

### 10.2.1 学习验收（每个里程碑必做）

每个里程碑除技术 DoD 外，还必须通过学习验收：**主人能用自己的话讲清本阶段链路，并亲手完成一个小修改**，该里程碑才算通过（由 pm 在验收时陪同确认，结果记入验收结论）。

| 里程碑 | 主人应能讲清的链路 | 亲手完成的小修改（示例） |
|---|---|---|
| M0 | 「个人作品集（个人简介 + GitHub 项目；v1.5 文章模块暂停）」定位、页面清单，以及 `plan / design / README` 各管什么 | 在文档中改一处占位文案（如一句简介 / 一个项目描述）并说明会影响的页面 |
| M1 | `pnpm install → pnpm dev → pnpm check / build → dist/` 的本地链路与目录职责 | 改 `SITE.title` 或 `SITE.profile.name` 后重新 `pnpm build`，在本地看到变化 |
| M1.5 | 「本地 Markdown → `pnpm build` → `dist/` → 上传 ECS → Nginx 用公网 IP 访问」的首次上线链路（M1.5 旧版含文章，作为历史；v1.5 已部署） | 改一处首页文案或示例文章标题，本地构建后在 `http://<ECS_IP>/` 看到变化（重新发布须先获主人确认） |
| M2 | 「`SITE.profile` + `PROJECTS` → 首页（Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇）与 `/projects/` 项目卡片 → GitHub 仓库；`SnakeTv` + `snake-tv.ts` → 电视小游戏（规则 / 最高分 `snakeTv.highScore`）；`about.md` → 关于页；导航 3 项 / 页脚 / 404；文章源文件与组件作为待恢复资产隔离、不生成页面」链路，以及深色模式切换原理；`cpp-snake-game` 的 `main` → `feat/retro-visuals` → `lesson1.cpp` 绘制 / 文字规格 → 编译运行 / 合并链路（无法本机编译时讲清限制） | 在 `src/config/projects.ts` 增删一个项目或改一条 `profile.bio` / 项目描述并重新 `pnpm build`，看到首页与 `/projects/` 同步变化；改 `about.md` 看关于页正文变化；在 `src/scripts/snake-tv.ts` 顶部改一个视觉或速度常量（如 `TICK_MS` 或配色）重新构建，观察首页 TV 变化；核对 `dist/` 无文章页面 / 无 `/play/snake/`；在 Windows + EasyX 环境改 `lesson1.cpp` 一个颜色或字号常量并重新编译观察（无法编译时由执行者说明静态检查与限制） |
| M3 | SEO 元信息、深色模式、可访问性与构建产物各自来自哪里；为什么 `dist/` 不含文章 / 标签 / 归档 / RSS | 改一处 `SITE` 资料或 `about.md` 内容后重新构建，核对页面与 `<meta>` 变化；跑一次 `pnpm check`、`pnpm build` |
| M4 | release 目录 → `current` 软链 → Nginx → 域名 / HTTPS 的上线链路与回滚方法 | 按第 11.4 节核对一次发布，或亲手执行一次软链回滚并恢复 |

### 10.3 任务清单

#### M0 规划与视觉

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T0.1 | 方案规划与开工文档 | 产品与设计负责人（pm） | pm 需求 | 产出 `docs/plan.md`、`README.md`。DoD：覆盖交接要求的全部章节；与 `docs/design.md` 的页面 / 字段 / 组件 / token 对齐；待确认问题列清；未改业务代码、未提交 git |
| T0.2 | 视觉规范与设计 token | pm | pm 需求 | 产出 `docs/design.md`、`docs/design-tokens.css`。DoD：覆盖全部页面与组件、浅 / 深 token、响应式与可访问性；页面清单与路由与 plan 一致（已交付，待 pm 评审） |
| T0.3 | 评审与假设确认 | pm | T0.1、T0.2 | 产出：评审结论 + 主人答复（2026-12-24 已答复定位等 5 项，见 0.1 / 12.2）及剩余问题的处理（按假设推进或继续确认）。DoD：决定记录并同步各角色（含 pm 同步 `design.md`、产品与设计负责人（pm）同步本文件与 README）；未确认项明确标为假设；两文档口径一致 |

#### M1 骨架与外壳

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T1.1 | Astro 7 工程初始化 | builder | T0.3 | 产出：`package.json`、`pnpm-lock.yaml`、`astro.config.mjs`、`tsconfig.json`、`.nvmrc`、`public/robots.txt`、`public/favicon.svg`（`.gitignore` 已存在，本任务只核对并按需补充；开发在分支 `feat/blog-v1`、独立 worktree 由 pm 分配）。DoD：在现有仓库根目录初始化，**不覆盖 `README.md`、`docs/` 与本地 `bots/` 目录**；`pnpm install`、`pnpm check`、`pnpm build` 通过；`pnpm dev` 可打开占位首页；核对现有 `.gitignore` 已覆盖 `node_modules/`、`.pnpm-store/`、`dist/`、`.astro/`、`.output/`、`coverage/`、`.env`、`.env.*`、`*.log`、`.cache/`、`.turbo/`、`.vscode/`、`.idea/`、`.DS_Store`、`Thumbs.db`、`bots/`，缺项按需补充、不删除已有条目；`bots/` 为本地 Orca 模板（已移出 Git 跟踪并由 `.gitignore` 忽略），不修改本地 `bots/`、不把它重新加入 Git 跟踪 |
| T1.2 | 站点配置与全局样式基础 | builder | T1.1、T0.2 | 产出：`src/config/site.ts`（按 4.3）、`src/styles/global.css`（引入 `docs/design-tokens.css`；reset、基础排版、`.prose`、跳转链接、`:focus-visible`、`prefers-reduced-motion` 辅助）。DoD：不重复定义 token 数值；文字 / 背景 / 链接 / 焦点均引用语义变量；`pnpm build` 通过；pm 抽查 token 引用一致 |
| T1.3 | 全站外壳与基础 Head | builder | T1.1、T1.2 | 产出：`BaseLayout.astro`、`BaseHead.astro`（基础 title / description / canonical / lang / color-scheme meta）、`SiteHeader.astro`、`SiteFooter.astro`、skip link。DoD：页面套用外壳；页眉站名与导航按 `SITE.nav` 渲染（M1.5 前只显示已上线入口：首页 / 文章；v1.5 起固定 3 项：首页 / 项目 / 关于，见 T2.8 / T2.10 / T2.11）；页脚版权（`SITE.profile.name`）与已配置联系入口条件渲染（`contactAvailable()`）；「跳到正文」可见可跳转；375px 页眉与导航可用（可换行或纯 CSS 菜单，无 hover 依赖）；无 JS 时导航可用；`pnpm check`、`pnpm build` 通过 |

#### M1.5 上线最小版（首个可公开访问版本，部署须主人明确确认）

范围只含：工程初始化（M1 已完成）、站点外壳、首页、文章列表、一篇文章详情、本地构建通过、部署到 ECS 用公网 IP 能打开。**不含**：标签、归档、RSS、深色模式、SEO 完善、Lighthouse 优化、关于页、404。

**执行现状（2026-12-25）**：M1.5 首次上线已完成（历史旧版）——`http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，`feat/blog-v1` 原提交 `dea325e`；旧版首页「刘黄 + 简介 + 最近写作」+ `/posts/` + `/posts/hello-world/`）；T1.4–T1.6 视为已完成。后续 **v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，见 10.2 当前进度），线上现为 v1.5；M2 正式验收与合并 `main` 在 pm 侧进行。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T1.4 | 最小内容模型与文章详情页 | builder | T1.2、T1.3 | 产出：`src/content.config.ts` 的 `posts` 最小 schema（`title`、`description?`、`pubDate`、`draft`）、1 篇示例文章 `src/content/posts/hello-world.md`、`src/pages/posts/[id].astro`（标题、日期、正文 Markdown，`.prose` 基础样式）、`src/lib/posts.ts`（最小：已发布过滤 + 倒序）；`src/pages/posts/index.astro` 由 T1.5 交付。DoD：`pnpm check`、`pnpm build` 通过；`/posts/hello-world/` 正确渲染标题、日期与正文；`draft: true` 不出现在生产构建；TOC / 上下篇 / 相关标签 / Shiki 自定义主题 / 完整 schema 延后到 M2 |
| T1.5 | 最小首页、文章列表与导航收敛（历史任务） | builder | T1.3、T1.4 | 产出：`src/pages/index.astro`、`ProfileHero.astro`、`PostCard.astro`、`src/pages/posts/index.astro`。DoD：375px 首屏不滚动即可看清 `profile.name`（我是谁）+ `profile.headline`（一句话简介）；「关于我」「联系」按钮与「按主题阅读」区块在关于页 / 标签页上线前不显示（不留死链，M2 补齐）；最近 `SITE.homeLatestCount` 篇倒序（日期 + 标题 + 摘要）；`/posts/` 平铺倒序列出全部已发布文章（本阶段无筛选胶囊）；导航只显示已上线的「首页 / 文章」入口，无死链；空状态可用；`pnpm check`、`pnpm build`、`pnpm preview` 通过 |
| T1.6 | 首次上线到 ECS（公网 IP） | builder（需主人明确确认） | T1.5、主人确认（ECS 公网 IP、SSH 用户、安全组 80 放行与部署授权） | 产出：按第 11.2–11.3 节完成本地构建、上传 release 目录与 `current` 软链、Nginx 最小站点配置（`server_name <ECS_IP>`、`root /var/www/my-blog/current`、`try_files`；`error_page 404` 待 M2 的 404 页上线后启用）、首次上线验证记录。DoD：**主人明确确认后才执行任何服务器操作**；`http://<ECS_IP>/`、`/posts/`、`/posts/hello-world/` 返回 200 且样式正常；记录部署时间、提交哈希与 `<RELEASE_ID>`；域名 / HTTPS / 备案不在本任务内（归 M4） |

#### M2 个人作品集、项目、关于页与首页 TV 彩蛋（v1.5 生效；v1.6 新增 TV / cpp 视觉）

> **生效任务（my-blog）**：T2.3、T2.7、T2.8、T2.9、T2.10、T2.11、**T2.12（v1.6 首页复古电视 · 贪吃蛇）**；**外部仓库任务**：**T2.13（v1.6 `cpp-snake-game` 视觉美化，不属 my-blog 构建）**。标【暂停 / 待恢复】的任务（T2.1、T2.2、T2.4、T2.5、T2.6）随文章模块暂停，保留编号与原文供恢复时启用；**不计入当前 M2 出口与验收**，当前不得实施或生成对应页面。恢复约定见第 13 节。T2.12 按已对齐的 `docs/design.md` v1.6（`1f76507`）与本文件 3.3 / 7.8 / 8.2 / 8.3 实施；T2.13 在独立仓库 `feat/retro-visuals` 分支交付。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T2.1 | 【暂停 / 待恢复】内容集合与数据工具（文章） | builder | T1.2、T1.4（在其最小 schema 上扩展） | 产出：`src/content.config.ts`（posts / pages，按 4.1 / 4.2）、`src/lib/posts.ts`、`src/lib/format.ts`、示例内容（3 篇已发布 + 1 篇草稿 + `src/content/pages/about.md`）。DoD：schema 校验生效；`pnpm check` 通过；4.4 全部规则实现（倒序稳定、草稿仅 PROD 过滤、标签聚合排序、归档分组、摘要 / 阅读时长、上下篇、UTC 日期）；示例覆盖代码块、图片、多标签、跨年，便于后续验证。**v1.5 注**：随文章模块暂停；其中 `pages` schema 与 `about.md` 由生效任务 T2.7 交付，`posts` 最小 schema 保留自 T1.4 |
| T2.2 | 【暂停 / 待恢复】文章详情页完整化（正文、代码块、目录、上下篇） | builder | T1.4、T2.1 | 产出：`src/pages/posts/[id].astro`（在 T1.4 最小详情页上扩展）、`TableOfContents.astro`、`.prose` 完整样式、`src/styles/shiki-theme.json` + `astro.config.mjs` 的 Shiki 配置。DoD：每篇已发布文章产出 `dist/posts/<slug>/index.html`，草稿不产出；期号元信息、标题、摘要、日期、更新日期、阅读时长、标签、正文均正确；代码块按 7.3（浅 / 深 token 色、长行横向滚动）；图片响应式且有 alt；目录按 7.4（≥ 2 项才显示；≥ 900px 粘性侧栏；< 900px `<details>` 默认收起）；上下篇按 4.4；相关标签；375px 无页面横向溢出；`pnpm check`、`pnpm build` 通过。**v1.5 注**：随文章模块暂停；现有文章详情文件移出 `src/pages/` 保留待恢复 |
| T2.3 | 首页重构（个人 Hero + 简介摘要 + 项目，无文章区）（v1.5） | builder | T1.5、T2.10 | 产出：`src/pages/index.astro`（在 T1.5 最小首页上按 v1.5 重构）、`ProfileHero.astro`（更新）、`ProfileSummary.astro`。DoD：区块顺序固定为 **Hero → 个人简介摘要 → 项目**，之后直接页脚；**移除「最近写作」区块、「查看全部文章」入口及任何文章卡片 / 链接 / 标签**，不读取 posts 集合、不依赖 `homeLatestCount`；375px 首屏不滚动即可看到「`profile.name` + `profile.headline` + 关于我 / GitHub 主页入口」；Hero 的「GitHub 主页 ↗」仅 `hasGithub()` 显示（`target="_blank" rel="noopener noreferrer"`）、「联系」仅 `contactAvailable()` 显示；简介摘要渲染 `profile.bio` 段落 + `profile.focus` 不可点击标签，两者皆空时整块隐藏；项目区用 `ProjectCard` 展示 `getHomeProjects()`（默认 2 个：`cpp-snake-game`、`my-blog`），含「查看全部项目 →」`/projects/` 与「在 GitHub 看全部项目 ↗」（仅 `hasGithub()`），`PROJECTS` 为空时整块隐藏；无「按主题阅读」主题区；布局与 UI / 动效符合 `docs/design.md` v1.5（尊重 `prefers-reduced-motion`、不阻塞内容、首屏内容不依赖动效出现）；浅 / 深模式正常；`pnpm check`、`pnpm build` 通过，`dist/index.html` 不含任何文章入口。**v1.6 注**：首页 TV 区块由 T2.12 追加到项目区之后、页脚之前，不改本任务既有内容与约束 |
| T2.4 | 【暂停 / 待恢复】文章列表页完整化（筛选胶囊与视觉） | builder | T1.5、T2.3 | 产出：`src/pages/posts/index.astro`（在 T1.5 最小列表上补齐）、`FilterPills.astro`。DoD：`h1`「文章」+ 副标题（文案按 `docs/design.md`）；页头提供「按年归档 →」`/archive/` 与「全部标签 →」`/tags/` 文字链接（归档、标签不占主导航）；筛选胶囊「全部」当前 + 各标签链接（当前项强调样式 + `aria-current`）；**平铺倒序列表**（不按年分组；卡片标题 `h2`、含年份的完整日期）；无标签时只有「全部」；空状态；不分页列出全部；无客户端筛选 JS；375 / 900 / 1280px 符合 `design.md`。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.5 | 【暂停 / 待恢复】标签索引与标签页 | builder | T2.4 | 产出：`src/pages/tags/index.astro`、`src/pages/tags/[tag].astro`。DoD：**先完成 7.5 的中文标签 URL 验证**；`/tags/` 列出全部标签 + 篇数 + 链接，无标签显示空状态；每个标签产出 `/tags/<tag>/index.html`，标题「标签：<tag>」+ 篇数 + 复用平铺倒序列表（卡片标题 `h2`、完整日期）与筛选胶囊（当前标签高亮）；未知标签返回 404；草稿不参与聚合。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.6 | 【暂停 / 待恢复】归档页 `/archive/` | builder | T2.1 | 产出：`src/pages/archive/index.astro`。DoD：文章相关入口（不占主导航；入口为 `/posts/` 页头「按年归档 →」）；`h1`「归档」+ 副标题「按时间回看所有文章」；按年倒序分组，年份 `h2`（`2026 · 3 篇`，篇数有数据才显示）；组内倒序（短日期 `MM 月 DD 日` + 可选类型 + 标题链接 `h3` + 标签）；空状态；链接指向文章详情；布局符合 `design.md`。**v1.5 注**：随文章模块暂停；路由文件移出 `src/pages/` 待恢复 |
| T2.7 | 关于页 `/about/`（更完整的一人简介） | builder | T1.2、T1.4、T2.3 | 产出：`src/content.config.ts` 增加 `pages` 集合 schema（保留 posts 最小 schema 待恢复）、`src/content/pages/about.md`（占位文案）、`src/pages/about.astro`、`DoingList.astro`、`ContactLinks.astro`。DoD：页首 `h1`（`about.md` 的 `title`，默认「关于我」）+ `profile.name` + `profile.headline` + 「GitHub 主页 ↗」（仅 `hasGithub()`，新标签打开）+ `updatedDate`（有则显示）；正文 `.prose` 渲染一人简介；「最近在做」按 `SITE.doing` 渲染（`title` + `detail`，`href` 可选，外链带 `rel="noopener noreferrer"`），空数组整块隐藏；「写作与兴趣」按 `SITE.interests` 渲染，空数组整块隐藏；「联系」（`id="contact"`）仅 `contactAvailable()` 为真时显示 `mailto:` 邮箱与社交链接，未配置整块隐藏且不留空标题，不编造账号；信息顺序为 页首 → 一人简介 → 最近在做 → 写作与兴趣 → 联系；无任何文章 / 标签 / RSS 入口；布局符合 `design.md` |
| T2.8 | 404 页面与导航 3 项（v1.5） | builder | T2.7、T2.10 | 产出：`src/pages/404.astro`；导航按 `SITE.nav` 渲染为 **3 项（首页 / 项目 / 关于）**（`SITE.nav` 在 T2.10 更新）；Nginx `error_page 404 /404.html` 在下次发布时启用。DoD：`dist/404.html` 生成；`h1`「404」、文案「这页没有找到。可能链接已移动，或地址写错了。」、回到首页 `/` 与查看项目 `/projects/` 两个出口；`noindex`；使用全站外壳且无死链；`pnpm preview` 访问不存在路径显示 404 页；导航 3 项（首页 / 项目 / 关于）与当前路径 `aria-current` 正确（`/` 首页、`/projects/*` 项目、`/about/*` 关于；无「文章」项）；首页「关于我」入口可跳转 `/about/`、项目卡片可跳转 GitHub；页面中不出现指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接 |
| T2.9 | 深色模式与主题切换 | builder | T1.2、T1.3 | 产出：`BaseHead.astro` 内联主题脚本、`ThemeToggle.astro`、`<meta name="color-scheme" content="light dark">`。DoD：按 7.1 验收项全部通过：系统深色首帧不闪、手动切换持久化、清存储恢复跟随、无 JS 按钮隐藏且跟随系统、`aria-label` 描述切换目标、键盘可操作、`prefers-reduced-motion` 生效；`pnpm check`、`pnpm build` 通过 |
| T2.10 | 项目数据、SITE 资料扩展与 `/projects/` 项目页（v1.4 / v1.5） | builder | T1.2、T1.3、T1.5 | 产出：`src/config/projects.ts`（`Project` 类型 + 2 个示例项目 `cpp-snake-game`、`my-blog`，含 README 提炼的描述与 `tags` 关键词，不含 StudyHub，按 4.3）、`src/lib/projects.ts`（`getAllProjects()` 含 `repoUrl` 校验、`getHomeProjects()`）、`src/config/site.ts` 更新（`profile.headline`「汕头大学计算机科学与技术大一 · 往 AI 全栈走」/ `profile.bio` / `profile.focus` / `profile.github`、**`nav` 3 项：首页 `/`、项目 `/projects/`、关于 `/about/`**、`footerNote`「个人简介与项目」、`homeProjectCount: 2`；**不含 `homeLatestCount`**，移除 `homeTopicCount`）、`ProjectCard.astro`、`src/pages/projects/index.astro`。DoD：`/projects/` 产出 `dist/projects/index.html`，`h1`「项目」+ 副标题，按 `PROJECTS` 顺序用 `ProjectCard`（`h2`）列出全部 2 个示例项目；**每张卡片整卡为单个外链** `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`，点击在新标签打开对应 GitHub 仓库，无嵌套链接，语言 / 标签展示为不可点击文本；`hasGithub()` 为真时显示「在 GitHub 看全部项目 ↗」→ `profile.github`；`PROJECTS = []` 时显示空状态「还没有添加项目。」；非法 `repoUrl`（非 `https://github.com/`）使构建失败；375px 单列可读、无横向溢出；`pnpm check`、`pnpm build` 通过。**v1.6 注**：不改 `/projects/` / 项目数据，不加试玩预览 / iframe / `playUrl`；首页 TV 是唯一游戏入口（T2.12） |
| T2.11 | 关闭文章界面、停用文章路由与保留待恢复资产（v1.5，D10） | builder | T1.3、T2.3、T2.7、T2.8、T2.10 | 产出：`SiteHeader` / `SiteFooter` / `BaseHead` 去除所有文章与 RSS 入口（导航 3 项、页脚无 RSS、head 无 RSS 自动发现）；把原文章 / 标签 / 归档路由源文件（`posts/index.astro`、`posts/[id].astro`、`tags/index.astro`、`tags/[tag].astro`、`archive/index.astro`、`rss.xml.ts`）从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者定；含 M1.5 已上线的 `/posts/`、`/posts/hello-world/` 路由）；保留 `src/content/posts/hello-world.md`、posts 最小 schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 作为待恢复资产（不删除、不被任何生效页面引用）。DoD：`pnpm check`、`pnpm build` 通过；`dist/` 只含 9.4 节当前入口，**不含 `posts/`、`tags/`、`archive/` 目录与 `rss.xml`**；`dist/index.html`、`/projects/`、`/about/`、`404.html` 中无「最近写作」「查看全部文章」「文章」「RSS」入口或指向 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 的链接 / 自动发现标签；`pnpm preview` 访问 `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml` 不返回文章内容（本地 preview 返回 404；Nginx 发布后由自定义 404 承接）；待恢复资产仍在仓库且不被引用；`SITE` 中已无 `homeLatestCount`；无死链 |
| T2.12 | 首页复古电视机 · 贪吃蛇（v1.6，D11） | builder | T2.3、T2.10、T2.11、`docs/design.md` v1.6（已对齐，`1f76507`） | 产出：`src/components/SnakeTv.astro`、`src/scripts/snake-tv.ts`、`src/pages/index.astro`（在项目区之后、页脚之前插入 `<SnakeTv />`），并同步 README「首页复古电视机 · 贪吃蛇」调试说明（如产品与设计负责人（pm）尚未更新则报告）。DoD：按 3.3 / 7.8 / 8.2 / 8.3 及已对齐的 `docs/design.md` v1.6 实现并可演示——区块根 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`、`h2#snake-tv-heading` 文案「复古电视机 · 贪吃蛇」、待机雪花 + 「点击开机 / PRESS START」+ 本机最高分；点击屏幕 / 聚焦按 Enter / 空格 → 约 1.36s（design v1.6 五阶段 1360ms，总时长在 1.0–1.6s 内；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现）七八十年代穿越开机动画（白线 240 / 雪花·频道 320 / 年份·TIMEWARP 380 / 色差扫 240 / 亮屏 180，任意键 / 点击可跳过）→ **直接进入可玩**（无二次确认）；Canvas 30×24 格、初始长 3 居中朝右、100ms / 格固定不加速、随机食物只落空格、每食物 +10 且长 +1、WASD / 方向键转向、防 180° 掉头以**上次实际移动方向**为准、输入队列最多 3 个不丢合法转向、撞墙 / 撞自己 GAME OVER；暂停 / 继续（按钮 / Space / P）、重开（按钮 / R / GAME OVER 时 Enter / 再来一局按钮）、分数 + 最高分 `localStorage['snakeTv.highScore']`（刷新保留、非法 / 异常降级不报错、清 key 归零）；可选 WebAudio 合成音效默认静音 + 开关（如未实现须在报告注明，不自动发声）；手机 D-pad 4 个 `<button>` 每键 ≥44×44px、`touch-action: manipulation`，375px / 320px 可玩无横向溢出且不阻挡页面滚动；键盘 `keydown` 仅绑 TV 组件，只在焦点内处理，已处理键才 `preventDefault`，不劫持页面方向键滚动、不设焦点陷阱，焦点离开 / 页面隐藏 / 滚出视口自动暂停、不自动恢复；`prefers-reduced-motion: reduce` 跳过 / 关闭穿越、雪花、扫描线、glitch 与抖动；无 JS 显示静态提示与说明、无无效按钮、脚本失败不影响首页其余内容；Canvas / 状态 `aria-live="polite"` 不逐帧播报、操作说明与按钮名称可访问；待机 / 暂停 / 结束 / 离屏不跑游戏计时器，仅 `playing` 100ms 更新重绘（无常驻 rAF），DPR 上限 2；零第三方依赖 / 零外链请求 / 不新增 `public/` 资源；**不新增路由（无 `/play/snake/`）、不改 `SITE` / `PROJECTS`（无 `playUrl`）、不动 3 项导航 / 项目卡 / `/projects/` / 文章暂停资产**；`pnpm check`、`pnpm build` 通过，产物无 `play/` / `snake/` 页面，首页总 JS ≤ 25 KB gzip，Lighthouse 移动端首页（含 TV）四项 ≥ 95；提交按里程碑推送到分支；报告含键盘 / 触控 / reduced-motion / 无 JS / 焦点自动暂停验证与体积 / Lighthouse 数值 |
| T2.13 | 配套 `cpp-snake-game` 原版视觉美化（v1.6，D11，外部仓库，不属 my-blog） | builder | pm 分配（可先 clone / 读仓库），与 T2.12 可并行；独立于 my-blog worktree | 产出：`hjh20260630/cpp-snake-game` 从最新 `main` 切 `feat/retro-visuals` 分支并 push；**只改 `lesson1.cpp` 与 `README.md`**。DoD：按 7.9——蛇身分段 / 圆角 / 渐变或高光（像一条漂亮的小蛇）、蛇头与身体区分并带随当前移动方向的眼睛、食物更美观；分数 HUD、GAME OVER、重开提示的字体 / 字号 / 颜色 / 位置统一清晰（Consolas / 系统字体，不动玩法）；**修复 README 记录的 GAME OVER 位置 bug（Bug #2）**：不再用 `WIDTH/SIZE/2`、`HEIGHT/SIZE/2` 格数当像素坐标，改用文本像素宽高或居中 API 在 640×480 窗口中居中且与重开提示不重叠；README 更新视觉说明、已知问题现状（Bug #2 已修复）、玩法 / 操作不变、与 my-blog 首页 TV 彩蛋的关系（独立实现、原版仍 C++ / EasyX、无网页版）、编译方式与验证限制；`snake.cpp` / 玩法逻辑 / 输入轮询 / 计分 / 碰撞 / 重开与退出按键 / 文件结构 / 构建方式 / C++ + EasyX 技术不变，**不新建 `web/`、不做网页版、不引入第三方库 / 外部字体 / 图片 / 音频、不提交 `.exe` 等产物**；`git diff main...feat/retro-visuals --stat` 仅 `lesson1.cpp` + `README.md`；静态审查通过并如实写明编译情况——有 Windows + EasyX 环境按 `g++ lesson1.cpp -o lesson1.exe -leasyx` 编译运行目视验收，否则明确标注「未本机编译，待 Windows + EasyX 实机验证」（Q13），不伪造；报告分支 + 提交哈希 + 静态审查 / 实机结果；**不直接推 `main`、不 force push**，由 pm 验收后合并该仓库 `main`；不改 my-blog 任何文件 |

#### M3 功能与质量

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T3.1 | 【暂停 / 待恢复】RSS 端点与自动发现 | builder | T2.1、T1.3 | 产出：`src/pages/rss.xml.ts`、BaseHead 自动发现 link、页脚 RSS 链接。DoD：按 7.2 验收全部通过（`dist/rss.xml` 合法 XML、全部已发布文章、草稿排除、绝对链接、`language` 正确、自动发现存在、页脚可点）。**v1.5 注**：随文章模块暂停，路由文件移出 `src/pages/` 保留待恢复；当前不生成 `/rss.xml`，页脚与 head 均无 RSS 入口 |
| T3.2 | SEO 元信息完善与 robots | builder | T1.3、T2.3、T2.7、T2.8、T2.10、T2.12 | 产出：`BaseHead.astro` 完整 OG / Twitter / theme-color、`public/og-default.png`（可选占位）、`public/robots.txt`。DoD：8.1 表逐项在 `/`（含 v1.6 TV 区块）、`/projects/`、`/about/`、404 上抽查通过；绝对 URL 以 `SITE.url` 开头；404 `noindex`；`<head>` 无 RSS 自动发现、无文章相关元信息（`og:type` 均为 `website`）；TV 不新增路由 / 不生成 `/play/snake/` / 不新增分享元信息，`h2`、静态说明与 Canvas fallback 可被抓取理解 |
| T3.3 | 可访问性与响应式修正 | builder | M2 生效页面（T2.3、T2.7–T2.12）、T3.2 | 产出：修复与检查记录。DoD：8.2 表逐项通过；键盘走查全站（首页含 v1.6 TV 开机 / 跳过 / 游玩 / 暂停 / 重开、项目 → 关于 → 404、主题切换），项目卡片（整卡外链）与 TV 控件可 Tab 聚焦并有清晰焦点态，TV 焦点 / 失焦自动暂停与非 TV 区域方向键滚动正常；320 / 375 / 768 / 900 / 1280px 无页面级横向滚动（含 375 / 320px TV D-pad 四键 ≥ 44px 可玩、无横向溢出）；无 JS 时首页 TV 显示静态提示无无效按钮；长标题、长简介、无空格 URL、长项目描述、表格不破版 |
| T3.4 | 性能与构建产物验证、里程碑提交与推送 | builder | T3.2、T3.3（及 T2.12） | 产出：验证报告（Lighthouse 分数、JS / CSS 体积分页统计、产物清单、console 与死链检查）。DoD：`pnpm check`、`pnpm build` 通过；`dist/` 只含 9.4 全部当前入口，不含任何文章路由 / `rss.xml` / `/play/snake/` 或其它游戏页面；JS = 主题切换 + 可选轻量动效 + 首页 TV 脚本（原生 TS / Canvas，零第三方），首页总 JS ≤ 25 KB gzip（含 TV），`/projects/` 与 `/about/` ≤ 10 KB gzip；无第三方请求 / 外部音频图片字体；TV 动效按 8.2 / 8.3 验收（待机 / 暂停 / 结束 / 离屏无计时器空转，`prefers-reduced-motion` 降级，不阻塞首屏、不拖慢指标）；Lighthouse 移动端首页（含 TV）+ `/projects/` + `/about/` 四项 ≥ 95；无 console 报错、无失效内链（无 `/posts/`、`/tags/`、`/archive/`、`/rss.xml` 链接；无 `/play/snake/`）；代码按里程碑提交并推送到 `origin/feat/blog-v1`（提交前 `git status` / `git diff --staged` 自查，Conventional Commits，不含 `node_modules/`、`dist/`、`.astro/`、`.env*`、token / 密钥或无关文件，不改动 `bots/`，不 force push） |
| T3.5 | 视觉验收 | pm（主导）+ builder（修复） | T3.3、T3.4、`docs/design.md` v1.6 已按本文件对齐（`1f76507`；v1.5 已对齐：首页三块 / 导航 3 项 / 无文章界面 / 文章规范暂停；v1.6：独立作用域 `[data-arcade="snake"]` 色板 / `--motion-tv-*` 五阶段 1360ms 穿越开机 / TV 外观 / CRT / HUD / D-pad / 375px 布局） | 产出：验收结论（通过 / 问题清单）。DoD：按 `docs/design.md`（v1.5 + v1.6）对应验收节覆盖 375px（含 320px 补充）、900px、深色模式、键盘焦点、空状态、长标题、长项目描述、表格横向滚动；重点验收首页区块顺序（Hero → 简介摘要 → 项目 → **复古电视机 · 贪吃蛇**，无「最近写作」与任何文章入口）、导航 3 项、页脚无 RSS 与 GitHub 入口、UI 与动效（v1.5；v1.6 TV 外观 / 待机 / 穿越可跳过 / 键盘 + 触屏 D-pad / reduced-motion / 无 JS 静态提示，且不阻塞内容、不干扰阅读）、项目卡片（整卡可点、新标签直达 GitHub、375px 可读）、`/projects/` 项目页（无试玩预览）、关于页各区块顺序与空值隐藏、404、未配置联系 / GitHub 时无空标签或假链接；文章相关界面一律不出现；`cpp-snake-game` 视觉由 pm 按 T2.13 / 7.9 验收（pm 可会签）；问题清单清零或经 pm 同意延期 |
| T3.6 | 规划一致性、pm 验收与合并推送 | pm（主导、评审）+ builder（提供分支与报告） | T3.2–T3.5 | 产出：验收结论；GitHub 交付（合并后的 `main` + compare / PR 链接；`cpp-snake-game` 合并后的 `main`）；文档同步（本文件状态、README 如有变化）。DoD：对照 1.3 成功标准与附录 A 逐项勾选（含 v1.6 首页 TV 与 `cpp-snake-game` 视觉）；实现与文档一致（路由 3 页 + 404 + robots + CSS/JS、字段、命令、配置；确认无文章界面与文章路由产物、待恢复资产保留且未被引用；首页 TV 区块与脚本存在且无 `/play/snake/` / `/projects/` 试玩预览 / `playUrl`；`docs/design.md` v1.6 已同步；`cpp-snake-game` 的 `feat/retro-visuals` 已推送且仅改 `lesson1.cpp` + `README.md`，由 pm 验收后合并其 `main`，无 `web/`、玩法未改；编译验证限制如实记录，Q13）；`feat/blog-v1` 已推送且提交符合 README / 10.1（不 force push、无密钥 / `.env` / token、`bots/` 未被跟踪 / 未提交（已移出仓库并由 `.gitignore` 忽略，仅保留本地））；pm 验收通过后合并 my-blog `main` 并 `git push origin main`，给主人 compare / PR 链接（`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`）；向主人汇报；M2 / M3 完成后不自动部署，完整版重新发布与域名 / HTTPS / 备案见 M4（均需主人确认） |

#### M4 完整版发布、域名与 HTTPS（需主人明确确认）

M1.5 已用公网 IP 上线最小版；本阶段在 M2 / M3 完成后把完整版更新上线，并接入域名、HTTPS 与备案。所有步骤均须主人另行明确确认。

| ID | 任务 | 负责人 | 依赖 | 产出与 DoD |
|---|---|---|---|---|
| T4.1 | 完整版更新发布（重新构建并更新 ECS） | builder（需主人确认） | T3.6、主人确认 | 产出：按第 11.2–11.3 节重新构建并发布新的 `<RELEASE_ID>` 到 ECS，切换 `current` 软链并保留上一版本。DoD：v1.6 生效路由（`/` 含首页复古电视机 · 贪吃蛇、`/projects/`、`/about/`、`/404.html` 与 robots / CSS / JS）在 `http://<ECS_IP>/` 正常；TV 待机 / 点击或键盘开机 / 跳过 / 游玩 / 暂停 / 重开 / 最高分在桌面与手机可玩，无外部请求；`/posts/`、`/tags/`、`/archive/`、`/rss.xml`、`/play/snake/` 等暂停 / 不存在路径返回 HTTP 404 并展示自定义 404 页面；第 11.4 清单通过；完成一次软链回滚演练并恢复（`cpp-snake-game` 不在站点发布内） |
| T4.2 | 域名解析与切换 | 主人 + builder | T4.1、主人提供已备案域名 | 产出：DNS A 记录指向 `<ECS_IP>`；Nginx `server_name` 改为 `<DOMAIN>`（按需 `www` 301）；把 `SITE.url` 改为真实域名并重新构建发布。DoD：`http://<DOMAIN>/` 正常，canonical / OG 使用真实域名（RSS 随文章模块暂停） |
| T4.3 | HTTPS 与备案收尾 | 主人 + builder | T4.2 | 产出：HTTPS 证书生效（certbot 或阿里云证书，待主人选）、可选 80 → 443 跳转；备案按大陆地域要求完成。DoD：`https://<DOMAIN>/` 正常、证书自动续期（如 certbot）、验证记录齐全 |

### 10.4 验收总表（对应主人需求）

> **v1.6 当前验收范围**：只列当前生效的作品集范围 + v1.6 首页复古电视彩蛋 + 配套 `cpp-snake-game` 原版视觉美化；暂停项（文章列表 / 详情 / 标签 / 归档 / RSS，对应 T2.1、T2.2、T2.4–T2.6、T3.1）**不列入当前验收**，恢复约定见第 13 节。

| 需求 | 规划位置 | 实现任务 | 验收任务 |
|---|---|---|---|
| 最小版上线（M1.5 旧版：首页 / 列表 / 一篇文章，ECS 公网 IP 可访问） | 10.2、10.3 M1.5、第 11 节 | T1.1–T1.6（已完成） | 已上线 `http://123.56.119.236/`（commit `dea325e`，2026-12-25） |
| 定位：个人作品集展示网页（portfolio showcase；个人简介 + GitHub 项目 + v1.6 首页可玩复古电视彩蛋；v1.5 文章模块暂停） | 0.1 D8–D11、1.1–1.3、3.3、4.3 | T2.3、T2.10、T2.11、T2.12、T2.13 | T3.5、T3.6 |
| 项目展示（首页项目区 + `/projects/`，默认 2 个项目：`cpp-snake-game`、`my-blog`，卡片整卡点击直达 GitHub 仓库；`/projects/` 无试玩预览、无 `playUrl`） | 3.3、4.3、7.6、7.7 | T2.10（数据与项目页）、T2.3（首页项目区） | T3.3、T3.5、T3.6 |
| 首页（个人 Hero + 简介摘要 + 项目 + 复古电视机 · 贪吃蛇；无任何文章 UI） | 3.3、4.3、7.8、`docs/design.md` v1.5 + v1.6 | T1.3、T1.5（历史最小旧版）、T2.3（v1.5 重构）、T2.11、T2.12（v1.6 TV） | T3.5、T3.6 |
| UI 与动效（按 `design.md` v1.5 + v1.6；尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能） | 1.1、3.3、7.8、8.2、8.3、`design.md` | T2.3、T2.10、T2.12、T3.4 | T3.4、T3.5 |
| 首页复古电视机 · 贪吃蛇（v1.6，D11）：待机 → 点击 / Enter / 空格 → 约 1.36s（1360ms 五阶段）穿越可跳过 → 屏幕内可玩；30×24 / 100ms / WASD·方向键 / 防 180°（按上次实际移动方向）/ 输入队列 / 食物 +10 分 / 撞墙·自撞结束 / 暂停·重开 / 最高分 localStorage / 可选合成音效默认静音 / 触控 D-pad ≥44px / reduced-motion / 无 JS 提示；**不新增路由（无 `/play/snake/`）、不改导航 / 项目卡** | 0.1 D11、A8、3.3、7.6、7.8、8.2、8.3、9.2、9.4 | T2.12 | T3.2、T3.3、T3.4、T3.5、T3.6 |
| 配套 `cpp-snake-game` 原版视觉美化（v1.6，D11，外部仓库）：`feat/retro-visuals` 只改 `lesson1.cpp` + `README.md`；蛇身 / 蛇头眼睛 / 食物与文字规格美化；修复 GAME OVER 居中 bug（Bug #2）；玩法逻辑 / 文件结构 / C++ + EasyX 不变、无 `web/`；静态审查 + 编译限制（Q13） | 7.9、10.1 配套仓库流程、12.2 Q13 | T2.13 | pm 验收（T2.13；pm 可会签）；Windows + EasyX 实机验证按 Q13 |
| 关于页（更完整的一人简介、最近在做、写作与兴趣、联系入口、GitHub 链接） | 3.3、4.2、4.3 | T2.7 | T3.5、T3.6 |
| 404（出口：回到首页 / 查看项目；旧文章地址由自定义 404 承接） | 3.3、7.7 | T2.8 | T3.3、T3.6 |
| 导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、关闭文章界面与路由（保留待恢复资产，构建产物不含文章） | 3.1、3.3、4.3、5.1、9.4、第 13 节 | T2.10、T2.11、T2.8 | T3.4、T3.5、T3.6 |
| 联系入口 / GitHub 链接未配置时隐藏、不编造账号 | 4.3、4.4、7.6 | T1.3、T2.3、T2.7、T2.10 | T3.3、T3.5 |
| 深色模式 | 7.1、`design.md` §9 | T1.2、T2.9 | T3.5、T3.6 |
| SEO / 可访问性 / 性能基线（不含 RSS / 文章页；v1.6 含 TV 语义 / 无障碍 / 首页 JS 25 KB gzip / Lighthouse 首页含 TV ≥ 95） | 第 8 节 | T3.2、T3.3、T3.4（及 T2.12） | T3.4、T3.5 |
| 响应式（手机可读） | `design.md` §7、3.3 | T1.3、M1.5 / M2 各页面、T3.3 | T3.5 |
| 个人风格、不模板化 | `docs/design.md` v1.5 + v1.6 全文 | T1.2–T3.5 | T3.5 |
| 静态站、完整版上线（含 v1.6 首页 / 项目页 / 关于页 / 404 + 首页 TV；域名 / HTTPS / 备案；`cpp-snake-game` 不在站点发布内） | 第 11 节、10.3 M4 | T1.1、T1.6、T3.4、T4.1–T4.3 | T4.1–T4.3（须主人确认） |
| 学习验收（每个里程碑） | 10.2.1 | 全部里程碑 | pm 逐里程碑记录主人讲清链路 + 亲手小修改 |

---

## 11. 部署流程草案（ECS + Nginx）

> **状态：M1.5 首次上线已于 2026-12-25 执行（`http://123.56.119.236/`，commit `dea325e`，历史旧版含文章）；v1.5 实现已部署（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5）；v1.6 实现已完成（`0ef267c` / `75229b1`，待主人确认合并 / 发布；ECS 当前不可达，恢复后部署）；合并 `main` 与正式验收在 pm 侧进行；后续域名 / HTTPS / 备案与更新发布均须主人明确确认后另行安排。** 本节 11.2–11.4 覆盖三个受控时点：**M1.5 的 T1.6 首次上线最小版（ECS 公网 IP，已完成，历史旧版含文章）**、**v1.5 部署（`a8f850a` / `RELEASE_ID=20261225-0107`）** 与 **v1.6（首页复古电视 · 贪吃蛇）更新发布 / M4 的 T4.1–T4.3 完整版发布（v1.6：作品集首页 → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇、`/projects/`、`/about/`、404；文章模块暂停，不生成文章路由；`cpp-snake-game` 不在站点发布内）、域名、HTTPS、备案（须主人确认）**；11.5 为日常更新与回滚流程。以下 `<...>` 为占位符，**新确认前不得把真实值写入仓库**（`<ECS_IP>` = `123.56.119.236` 已用于 M1.5 上线与 v1.5 部署）。

### 11.1 前置条件（待主人确认）

- M1.5 首次上线已完成（2026-12-25，历史旧版）：使用公网 IP `123.56.119.236`（`<ECS_IP>`）、提交 `dea325e`。**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）；合并 `main` 与正式验收在 pm 侧进行。**v1.6（首页 TV + cpp-snake-game 视觉）待实施 / 验收；v1.6 更新发布必须另行取得主人明确确认**。域名 `<DOMAIN>`、HTTPS 方式、备案情况与后续 M4 发布仍须主人明确确认（T4.1–T4.3）。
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

### 11.3 部署步骤（M1.5 已完成；v1.5 已部署 `RELEASE_ID=20261225-0107`；v1.6 待验收后按 11.2 + 11.5 另行发布）

M1.5 首次上线已于 2026-12-25 按本节完成（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`，历史旧版含文章）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`，切换 `current` 软链并保留上一版本；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 等暂停路径由 `error_page 404 /404.html` 返回自定义 404 页。合并 `main` 与正式验收在 pm 侧进行；**v1.6（D11 首页 TV + cpp-snake-game 视觉）已实现待合并 / 部署**（`feat/blog-v1` = `0ef267c`、cpp-snake `feat/retro-visuals` = `75229b1`）；ECS 当前不可达，恢复后按 11.2 构建 + 11.5 发布新 `<RELEASE_ID>`，须主人明确确认。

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
curl -I http://<DOMAIN_OR_ECS_IP>/posts/     # v1.5 起期望 404（自定义 404 页面）
curl -I http://<DOMAIN_OR_ECS_IP>/play/snake/ # v1.6 期望 404（不存在的独立游戏页）
curl -I http://<DOMAIN_OR_ECS_IP>/rss.xml    # v1.5 起期望 404
curl -I http://<DOMAIN_OR_ECS_IP>/not-exist  # 期望 404 且返回自定义 404 页面
curl -s http://<DOMAIN_OR_ECS_IP>/ | grep -o 'id="snake-tv"'  # v1.6 发布后应有 1 处（TV 区块）
curl -s http://<DOMAIN_OR_ECS_IP>/ | head -n 20
```

浏览器检查（v1.6 发布后）：首页（Hero → 简介摘要 → 项目 → **复古电视机 · 贪吃蛇**，无文章区）、`/projects/`、`/about/`、不存在地址的 404 页面、375px 与 320px 手机宽度（D-pad 可玩）、深色模式；TV 待机 → 点击 / Enter / 空格开机 → 穿越（可跳过）→ 可直接玩、WASD / 方向键 / 暂停 / 重开 / 最高分保留、reduced-motion / 无 JS 静态提示、失焦自动暂停；确认导航 3 项、页脚无 RSS、无第三方请求；访问 `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml`、`/play/snake/` 展示自定义 404；查看 `/var/log/nginx/access.log` 与 `error.log` 无异常。

### 11.4 部署验收清单（v1.5 已部署；v1.6 更新发布后按清单加验）

- [ ] `http://<DOMAIN_OR_ECS_IP>/` 返回 200，样式与本地 `pnpm preview` 一致。
- [ ] `/projects/`、`/about/` 返回 200。
- [ ] `/posts/`、`/posts/hello-world/`、`/tags/`、`/archive/`、`/rss.xml`、`/play/snake/` 等暂停 / 不存在路径返回 404 状态码并展示自定义 404 页面。
- [ ] 首页按顺序显示 Hero → 简介摘要 → 项目（v1.6 发布后追加 **复古电视机 · 贪吃蛇**；无「最近写作」、无任何文章入口）；导航 3 项（首页 / 项目 / 关于）+ 主题切换；页脚仅版权 + `footerNote` + 已配置联系入口（无 RSS）；点击项目卡片在新标签打开对应 GitHub 仓库（`target="_blank" rel="noopener noreferrer"`）；`/projects/` 列出全部项目并可在 `hasGithub()` 时跳转 GitHub 主页，无试玩预览 / iframe；UI 与动效按 `docs/design.md`（v1.5；v1.6 发布后含 TV 的 v1.6 规范）生效且尊重 `prefers-reduced-motion`、不阻塞内容。
- [ ] **v1.6 发布后**：首页 TV 待机雪花 + 「点击开机 / PRESS START」；点击 / Enter / 空格 → 约 1.36s（1360ms 五阶段）穿越动画可跳过 → 屏幕内直接可玩；WASD / 方向键、Space / P、R / Enter 可玩；手机 375 / 320px D-pad 4 键 ≥44px 可玩；最高分刷新保留；失焦 / 切后台自动暂停；reduced-motion 跳过 / 弱化动效；无 JS 有静态提示无无效按钮；Network 无第三方资源 / 音频；首页总 JS ≤ 25 KB gzip，Lighthouse 移动端四项 ≥ 95；未新增 `/play/snake/` 或其它路由。
- [ ] 不存在路径返回 404 状态码并展示自定义 404 页面（出口：回到首页 / 查看项目）。
- [ ] 响应头：`_astro/` 长缓存、HTML 为 `no-cache`（`expires -1`）、gzip 生效（`curl -I -H 'Accept-Encoding: gzip' …` 查 `Content-Encoding`）。
- [ ] 手机网络与深色模式下页面正常。
- [ ] 回滚演练：把 `current` 指回上一个 release 后页面恢复（首次部署可跳过，第二次发布时验证）。

### 11.5 日常更新与回滚

- 更新：本地 `pnpm build` → 上传到新的 `<RELEASE_ID>` 目录 → `sudo ln -sfn ... /var/www/my-blog/current` → 抽查；保留最近 3 个 release（清理旧目录前先确认路径，如 `ls -1dt /var/www/my-blog/releases/* | tail -n +4`）。v1.5 实现已按本节部署（`a8f850a`，`RELEASE_ID=20261225-0107`）；后续发布（v1.6 更新与域名 / HTTPS 后的 M4）按本节执行，须主人明确确认。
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
| design.md 与 plan 后续变更不同步（v1.5 已对齐；v1.6 已按本文件对齐，`1f76507`） | 视觉验收与实现冲突、返工 | **现状（2026-12-25）**：`docs/design.md` v1.5 已按本文件对齐（首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停（不默认恢复）；项目 2 个；GitHub 入口 4 处；页眉页脚无 GitHub 入口、无 RSS；动效 / token 不变）；**v1.6（D11）**：`docs/design.md` v1.6（`docs/design-v1.6-snake-arcade`，`1f76507`，基于 main `7bbaf85`）已按本文件对齐——首页第四块复古 CRT 电视贪吃蛇（`<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，`<h2 id="snake-tv-heading">` 文案「复古电视机 · 贪吃蛇」）、独立作用域 `[data-arcade="snake"]` 色板 `--arcade-*` 与电视硬件色 `--tv-*`、`--motion-tv-*` 动效 token（五阶段开机合计 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180；`prefers-reduced-motion` 全 0ms）、待机/开机/就绪/游玩/暂停/GAME OVER 状态、默认可选静音、触屏 D-pad ≥44px、无 JS 静态提示、Canvas 可访问名称、Lighthouse ≥95；功能、交互、无障碍与性能约束仍以本文件 3.3 / 7.8 / 8.2 / 8.3 为准；后续 plan 若再变更，由 pm 通知 pm 先同步 `docs/design.md` 再实施与验收 |
| 文章界面 / 路由关闭不彻底，或待恢复资产被误删 | 访客仍看到文章入口、旧文章路径被生成，或主人构思后难以恢复 | T2.11 明确移出 `src/pages/` 路由文件并保留全部待恢复资产；`dist/` 核对无 `posts/`、`tags/`、`archive/`、`rss.xml`；T3.4 / T3.5 / T3.6 验收把关 |
| 中文标签 URL 在 Astro 7 静态路由 / 编码上的兼容性未实测【暂停】 | 标签页 404（恢复文章后） | 随文章模块暂停；恢复时 T2.5 第一步验证（构建产物 + preview 访问 + 编码链接）；不通过则停手回报 pm，改用 ASCII slug 方案（需先改内容模型） |
| Astro 7 为新主版本，与网上旧教程存在差异（Sätteri、Rust 编译器、`compressHTML` 等） | 照旧教程写出错 | 以 Astro 7 官方文档为准；遵守 6.4；`pnpm check` / `pnpm build` 尽早跑通 |
| `@astrojs/check` 与最新 TypeScript 7 的 peer 不兼容 | 安装警告或类型检查失败 | 固定 `typescript@^6`（6.3）；以 pnpm peer 提示为准 |
| Shiki 自定义 CSS 变量主题与 Astro 7 / Shiki 4 的兼容性【暂停】 | 代码块无色或颜色不是 token（恢复文章后） | 7.3 首选 + 备选保留；恢复时 T2.2 尽早验证；偏差报 pm 验收 |
| `global.css` 直接 `@import` `docs/design-tokens.css` | docs 改动直接影响构建 | 这是有意的单一来源；builder 不修改该文件；若跨目录引入在某工具链下不便，可复制为 `src/styles/tokens.css` 并在文件头注明来源与同步规则，同时更新 README |
| 主人尚未提供完整真实个人资料（简介摘要 `bio` / 技能或关注方向 `focus` / 最近在做 / 写作与兴趣 / 头像 / 联系方式）与域名 | 占位内容上线显得未完成或空白 | 显示名「刘黄」与身份 / 一句话简介「汕头大学计算机科学与技术大一 · 往 AI 全栈走」已确认；其余占位集中在 `src/config/site.ts` 与 `about.md`；未配置的联系方式 / GitHub 链接整体隐藏、不编造；通过 12.2 Q1 / Q2 / Q7 / Q12 集中确认，替换只改配置与 `about.md` |
| 项目卡片指向的 GitHub 仓库改名 / 不可访问或描述写错 | 访客点开 404 或误解项目 | `repoUrl` 由 `getAllProjects()` 构建期校验为 `https://github.com/` 开头；项目数据集中在 `src/config/projects.ts`，描述与关键词来自各自 README 并随仓库更新；外链统一 `target="_blank" rel="noopener noreferrer"`；上线前逐一核对 2 个仓库链接 |
| 文章模块暂停期间又出现文章 UI / 入口，或误以为文章已永久删除 | 偏离主人「暂时关闭文章界面，后面再构思」的指示 | 首页固定 Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇（TV 不恢复文章入口）；导航 3 项（首页 / 项目 / 关于）；页脚无 RSS；第 13 节记录暂停范围与恢复清单；T2.11 / T2.12 + T3.5 验收把关 |
| 动效过多影响可读性 / 性能 / 无障碍 | 首屏被拖慢、Lighthouse 下降、阅读受干扰 | 动效由 `docs/design.md` v1.5 + v1.6 规范并遵守 8.2 / 8.3：尊重 `prefers-reduced-motion`、首屏内容不依赖动效出现、**首页 JS ≤ 25 KB gzip（含 TV 脚本；其余页 ≤ 10 KB）**、Lighthouse 首页（含 TV）/ 项目 / 关于四项 ≥ 95；pm 与 pm 验收把关 |
| 首页 TV 脚本 / 待机动效拖累首页加载或 Lighthouse | 首页 LCP / 交互 / JS 预算退化 | 原生 TS / Canvas 打包（零依赖 / 零外链 / 不新增公开资源）；待机不启动游戏定时器 / 无 rAF，仅 `playing` 100ms 更新；CSS 雪花 / 扫描线限屏幕区域；reduced-motion 停止；T3.4 分页统计 gzip 并实测首页 Lighthouse ≥ 95（记录 TV 待机 / 游玩对比） |
| TV 键盘焦点劫持页面滚动 / 方向键、或手机 D-pad 太小 / 挡滚动 | 无障碍与手机可用性差、页面无法正常浏览 | `keydown` 只绑 TV 组件且仅焦点内处理、已处理键才 `preventDefault`，不挂 `document`；Tab 可进出、无焦点陷阱；D-pad 4 个真实按钮 ≥ 44×44px、`touch-action: manipulation`、屏幕外不拦截页面滚动；T3.3 / T3.5 用键盘与 375 / 320px 触控走查 |
| 穿越 / 雪花 / 扫描线闪烁造成不适，或 reduced-motion 失效 | 前庭敏感用户不适、无障碍失败 | 一次性穿越约 1.36s（design v1.6 五阶段 1360ms，1.0–1.6s 内）可跳过、不自动循环、无 > 3Hz 闪烁；`prefers-reduced-motion: reduce` 时 JS + CSS 同时跳过 / 关闭穿越、雪花、扫描线、glitch、抖动（直接进入可玩）；不依赖动效才可玩 |
| TV 最高分读取 / 写入 localStorage 异常（隐私模式 / 配额 / 非法旧值） | 脚本抛错导致游戏失败或首页报错 | `localStorage['snakeTv.highScore']` 读写全程 `try/catch`，非负整数校验、异常按 0 并降级为内存最高分；仅超过时写入；不发网络 / 不写 Cookie；清 key 即归零 |
| 游戏规则实现偏差（180° 掉头 / 输入队列 / 食物重叠 / 暂停丢局） | 玩法不正确、快速操作丢转向或莫名结束 | 防掉头严格基于**上次实际移动方向**；队列最多 3、每 tick 消费一次、消费前复验；食物仅从未占格选；暂停 / 失焦 / 后台停表不丢当前局、不自动恢复；T2.12 自测 + T3.3 / T3.5 全流程走查（含 320px 触控与 reduced-motion / 无 JS） |
| 误按旧误解回归：`/play/snake/` 独立页、`/projects/` iframe 试玩、`PROJECTS.playUrl`、cpp 仓库 `web/` 网页版 | 范围蔓延、破坏导航 / 项目卡 / 数据模型或重复维护 | 以 D11 准确范围为准：TV 仅首页 `SnakeTv` section / 不新增路由 / 不加 `PROJECTS` 字段 / `/projects/` 不变；cpp 只美化 `lesson1.cpp` + `README.md`；T2.12 / T2.13 / T3.4 / T3.5 / T3.6 逐项核对产物与 diff |
| `cpp-snake-game` 本机无 Windows + EasyX 编译环境或误改玩法 | 无法本机运行验证，或超出「只美化视觉」导致回归 | 仅允许改 `lesson1.cpp` + `README.md`、不改逻辑 / 常量 / 结构 / 不加 `web/`；先静态审查，在无环境时如实标注「未本机编译，待 Windows + EasyX 实机验证」（Q13），不伪造；由 pm 验收 + 主人 Windows 环境编译运行确认居中 / 视觉 / 可玩 |
| 服务器 / 域名 / 备案 / 证书操作风险 | 服务中断或合规问题 | M1.5 首次上线已按主人确认完成；后续更新发布与域名 / HTTPS / 备案须主人明确确认并另行排期；按第 11 节验证与回滚 |
| 占位关于页 / 占位 `doing` / 占位简介摘要 / 项目占位描述上线前未替换 | 站点为空壳或误导招聘方 | A2 / A5 + Q1 / Q7；T3.6 验收时检查；示例文章保留为待恢复资产、不上线 |

### 12.2 待主人确认的问题（由 pm 汇总询问）

**已确认（2026-12-24 主人答复，详见 0.1）**：站名 / 作者 / 简介暂用占位；定位先后调整为「个人主页 + 博客（一人简介）」；同意默认视觉方向；域名暂无、先用占位 site URL；标签 + 按年归档保留（归档与标签作为文章相关页，不占主导航；**v1.5 随文章模块暂停，见 D5 / D10**）；联系入口字段可配置、未配置隐藏、不编造账号。

**2026-12-25 主人最新指示与补充答复（D8 / D9 / D10）**：① 定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效；② 显示名占位「刘黄」；身份 / 一句话简介「**汕头大学计算机科学与技术大一 · 往 AI 全栈走**」（2026 届，数学与计算机专业）；③ 项目只展示 **2 个**（`cpp-snake-game`、`my-blog`），**不放 StudyHub**，默认描述与关键词从各自 README 提炼；④ 动效由 `docs/design.md` 规范（尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频）；⑤ **D10 最新指示：暂时关闭文章界面，文章模块暂停（不默认恢复）**——首页移除「最近写作」与「查看全部文章」入口、导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、不生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`；文章源文件、schema、工具与组件保留为待恢复资产（第 13 节）；原「首页最近写作最多 2 篇（`homeLatestCount: 2`）」及 Q4 的最近写作部分随之暂停（`homeLatestCount` 移除），`homeProjectCount: 2` 不变；Q3 / Q5 / Q6 随文章暂停。已知主人 GitHub 主页 `https://github.com/hjh20260630` 与 2 个公开仓库；M1.5 最小版已于 2026-12-25 上线（`http://123.56.119.236/`，commit `dea325e`，历史旧版含文章入口）；`docs/design.md` v1.5 已按本文件对齐；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`；线上现为 v1.5），合并 `main` 与正式验收在 pm 侧进行。

**2026-12-25 v1.6 范围澄清（D11，pm 确认后的准确范围）**：主人原话：「是在这个博客那加一个复古电视机，里面是贪吃蛇，点击就有动效然后可以游玩，贪吃蛇本身那里把蛇身还有文字那些规格弄得美观一点就行」。准确范围：① **my-blog 首页 `/` 项目区之后新增「复古电视机 · 贪吃蛇」section**（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，原生 Canvas / TS，零依赖 / 零外链）：待机 → 点击 / Enter / 空格 → 约 1.36s（1360ms 五阶段）穿越开机（可跳过）→ 屏幕内可玩（30×24、100ms / 格、WASD / 方向键、手机 D-pad ≥44px、基于上次实际移动方向防 180°、输入队列、食物 +10 / 变长、撞墙·撞自己结束、暂停 / 重开、分数 + 最高分 `localStorage['snakeTv.highScore']`、可选合成音效默认静音、reduced-motion / 无 JS 回退）；**不新增路由（无 `/play/snake/`）、不改导航 / 项目卡 / `/projects/` / `SITE` / `PROJECTS` 结构 / 文章暂停范围**。② **配套 `cpp-snake-game` 仓库**（独立仓库，不进入 my-blog 构建）：从 main 建 `feat/retro-visuals`，只改 `lesson1.cpp`（蛇身分段 / 圆角 / 高光、蛇头眼睛、食物、HUD / GAME OVER / 重开提示文字规格并修复 GAME OVER 位置 Bug #2）与 `README.md`；玩法逻辑 / 文件结构 / C++ + EasyX 不变、不建 `web/`；`pnpm build` 无 `/play/snake/` 等路由；**旧误读方案（独立游戏页、`/projects/` iframe 预览、`PROJECTS.playUrl`、cpp 仓库 `web/` 网页版）全部作废、不实施**。**新增待确认**：Q13（C++ / EasyX 无法本机编译时的验收方式）；可选 Q14（首页 TV 默认参数 / 触控布局 / 默认静音偏好的微调）。

**Q9（已由主人决定，2026-12-24，不再待确认）**：`bots/` 移出公开仓库——已执行 `git rm -r --cached bots`（只从 Git 索引移除，本地磁盘保留 `bots/` 10 个文件供 Orca 使用）并在 `.gitignore` 追加 `bots/`；不改写历史、不 force push，初始提交 `faeaba9` 中仍留有 `bots/` 记录；当前版本及后续提交不再包含 `bots/`。

**已确认（2026-12-28 主人给出文案，Q1 / Q7 关闭）**：站名「刘黄的作品集」、显示名「刘黄」、Hero 身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、`bio`「汕头大学计科大一，正在把自己往 AI 全栈方向推。蓝桥杯 C/C++ 组备赛中，喜欢把学到的东西做成能跑的作品。」、`focus` C++ / AI 全栈 / Agent 工程化、`doing` 备战 2027 蓝桥杯 / 迭代个人作品集、`interests` 健身 / 开源项目 / 折腾服务器、`about.md` 按 bio 扩写（不编造）、项目描述（见 A6）、页脚 `© 2026 刘黄 · 个人作品集`、联系入口留空不显示（域名 + HTTPS 完成后公开）。已写入分支 `feat/blog-v1` = `d4e053f`（待确认合并 / 部署）。

**仍待主人确认（未回复时按「默认执行方式」推进；Q3、Q5、Q6 随文章模块暂停，不默认恢复；Q13 为配套仓库编译验收方式；Q14 可选，不阻塞开工）：**

| 编号 | 问题 | 影响 | 默认执行方式 |
|---|---|---|---|
| Q2 | 联系入口：**主人 2026-12-28 确认留空不显示，域名 + HTTPS 完成后再公开**（当前 `contact.email: ''`、`contact.social: []` → 首页无「联系」按钮、关于页无联系区块、页脚无联系入口） | 首页 / 关于页 / 页脚 | 保持留空不显示 |
| Q8 | 部署与后续发布：现线上为 **v1.6**（`RELEASE_ID=20261228-1311`）；**v1.8 文案替换分支 `feat/blog-v1` = `d4e053f` 待确认合并 / 部署**（ECS 连接需绕过 iKuuuVPN TUN：`ssh -b <以太网IP>` / `scp -o BindAddress=<以太网IP>` / `curl --interface <以太网IP>`）；域名 + HTTPS 待主人确认域名后再做（D12 第 ④ 项） | 上线时间与方式 | 不执行，待主人确认；确认后合并 main 并部署 v1.8 |
| Q10 | 后续版本池中优先做哪些：评论、站内搜索、访问统计、多语言、列表分页、`sitemap.xml`、全文 RSS、CI/CD 自动部署、图片构建期优化、Person JSON-LD、GitHub API 自动同步项目？ | 后续排期 | 全部暂缓，基础版不做 |
| Q12 | GitHub 主页入口是否展示（默认 `https://github.com/hjh20260630` 显示在首页 Hero、首页项目区、`/projects/` 与关于页，点击新标签打开）？是否还要加到 `contact.social`？ | GitHub 入口位置与 `profile.github` | `profile.github` 默认填 `https://github.com/hjh20260630` 并展示；不重复放入 `contact.social` |
| Q13 | **`cpp-snake-game`（C++ / EasyX）视觉改动的编译验证**：执行者本机（无 Windows + EasyX 图形库时）无法编译运行，采用「静态审查 + 明确标注未本机编译」，并由 pm 验收后在 Windows + EasyX 环境以 `g++ lesson1.cpp -o lesson1.exe -leasyx` 实机编译、运行确认蛇身 / 蛇头眼睛 / 文字居中（GAME OVER）与玩法？是否指定其他验证环境 / 截图要求？ | `cpp-snake-game` `feat/retro-visuals` 验收（T2.13）与合并；不阻塞 my-blog 的 `pnpm build` | 采用默认：只允许改 `lesson1.cpp` + `README.md`，先静态审查并如实标注「未本机编译」；不引入 `web/` 或额外依赖；pm 验收 + 主人 / Windows + EasyX 实机编译确认后合并（若主人暂无法实机验证，可由 pm 标记为「未实机验证」并决定是否合并，风险已知） |
| Q14（可选） | **首页 TV 游戏默认参数 / 交互偏好**：30×24、100ms / 格（不加速）、每食物 +10 分、输入队列最多 3、开机约 1.36s（1360ms 五阶段，可跳过）、最高分 key `snakeTv.highScore`、音效默认静音；手机 D-pad 布局（四向按钮）——是否调整？ | `SnakeTv` 玩法 / 文案 / 触屏布局及 README 调试说明 | 按 A8 / 7.8 默认实现；如主人希望调整（如速度 / 加分 / 音效默认），在 T2.12 开工前由 pm 转达，产品与设计负责人（pm）更新 A8 / 7.8 / README 后再做 |
| Q15 | **域名与 HTTPS（D12 第 ④ 项）**：是否有域名、选什么域名、HTTPS 方式（certbot / 阿里云证书）与备案情况？主人确认域名后再动 | 域名绑定、HTTPS、canonical / OG 绝对链接 | 暂不动（仅 HTTP + IP）；域名占位 `https://example.com` 保留 |
| Q16 | **互动与彩蛋任务说明（D12 第 ③ 项）**：卡片倾斜 + 滚动入场、隐藏终端等互动 / 彩蛋的具体要求、范围与优先级，待主人另行下发任务说明 | 首页 / 项目卡片动效与交互、设计规范补充 | 当前不实施；等主人下发任务说明后按执行者分配规则派活 |

---

## 13. 文章模块：暂停（不默认恢复）与保留资产

> **D12（2026-12-28）**：文章模块继续暂停、**不默认恢复**——主人不写博客文章；`src/parked/posts/` 与下列待恢复资产保留不动、不删除、不被生效页面引用。仅当主人日后明确要求恢复时，再按下文清单执行。

> 主人原话：「这个可以把那个文章的界面关掉，我大概率不太需要……还有这个，先这样，后面等我构思一下」（指首页「最近写作」区与「查看全部文章」入口）。**恢复时机与形态由主人构思后另行指示**；在此之前不得新增文章功能、不得生成文章路由或显示任何文章入口，也不得删除待恢复资产。

### 13.1 暂停范围（当前不生效）

- **界面**：首页「最近写作」区块、首页「查看全部文章」入口、导航「文章」、任何文章卡片 / 链接 / 标签、页脚 RSS 链接、`<head>` RSS 自动发现、关于页 / 页脚的任何文章入口。
- **路由（不生成，Nginx 由自定义 404 承接）**：`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`。
- **任务**（保留编号与原文，暂停不计入当前验收）：T2.1、T2.2、T2.4、T2.5、T2.6、T3.1。
- **规范**：3.3 标注【暂停（不生成）】的文章列表 / 标签索引 / 标签页 / 归档 / 文章详情 / RSS 小节；4.1 posts 集合（保留最小 schema）、4.4 文章相关派生规则、4.5 文章写作与图片约定、6.2 ADR-006 / 008 / 010 / 011 中的文章部分、7.2–7.5、8.x 中文章相关项——均仅为恢复约定。
- **待确认**：Q3（`category`）、Q5（文章可选信息）、Q6（RSS 摘要 / 全文）随文章模块暂停（不默认恢复）。
- **v1.6 不恢复文章**：首页新增「复古电视机 · 贪吃蛇」仅是当前作品集范围内的互动 section，不读取 `posts`、不给首页 / 导航 / 页脚恢复任何文章入口；`cpp-snake-game` 视觉美化属外部仓库，与文章暂停无关（见 D11）。
- **v1.6（D11）不影响暂停范围**：v1.6 只新增首页 `SnakeTv` 区块（内部 Canvas 游戏）与外部仓库 `cpp-snake-game` 的原版视觉美化，**不恢复任何文章 UI / 路由 / RSS / 搜索入口，也不改动待恢复资产**；恢复文章仍须主人另行指示并按本节流程由 pm 派单。

### 13.2 保留的待恢复资产（不删除、不被生效页面引用）

- **内容与 schema**：`src/content/posts/hello-world.md` 等示例文章；`src/content.config.ts` 中的 **posts 最小 schema**（`title`、`description?`、`pubDate`、`draft`；完整 schema 扩展随 T2.1 恢复）。
- **工具**：`src/lib/posts.ts`、`src/lib/format.ts`（函数名按 4.4 保留）。
- **组件**：`src/components/PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`。
- **路由源文件**：原 `src/pages/posts/index.astro`、`posts/[id].astro`、`tags/index.astro`、`tags/[tag].astro`、`archive/index.astro`、`rss.xml.ts` 从 `src/pages/` 移出并保留（如 `src/parked/`，位置由执行者决定；不参与 Astro 路由；M1.5 已上线的 `/posts/`、`/posts/hello-world/` 路由源文件同样处理）。
- **样式与配置**：`src/styles/shiki-theme.json`、`astro.config.mjs` 的 Shiki 配置、`package.json` 的 `@astrojs/rss` 依赖、`public/images/posts/` 约定与已有图片。
- **记录**：v1.4 规则（首页「最近写作」最多 2 篇等）保留在本文件 3.3 / 4.4 标注暂停的小节与附录 B 历史版本中。

### 13.3 恢复清单（主人明确指示后，由 pm 派单）

1. **pm** 更新本文件（新版本）：恢复范围、首页是否放回「最近写作」及篇数、`homeLatestCount` 是否恢复（原默认 2）、导航是否加回「文章」、页脚 / `<head>` 是否恢复 RSS；同步 §12.2 相关待确认（Q3 / Q5 / Q6）。
2. **pm** 同步 `docs/design.md`：文章列表 / 详情 / 标签 / 归档 / 首页最近写作区 / 导航 / 页脚 RSS 等视觉。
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
| 定位：个人作品集展示网页（portfolio showcase；个人简介 + GitHub 项目；v1.5 文章模块暂停；v1.6 首页电视彩蛋 + cpp 原版美化） | 0.1 D8–D11、1.1–1.3、3.3、4.3 | T2.3、T2.10、T2.11、T2.12、T2.13 | T3.5、T3.6 |
| 首页（个人 Hero + 简介摘要 + 项目 + v1.6 复古电视 · 贪吃蛇；无任何文章 UI） | 3.3、4.3、7.8、`docs/design.md` v1.5 + v1.6 | T1.3、T1.5（历史最小旧版）、T2.3（v1.5 重构）、T2.11、T2.12（v1.6 TV） | T3.5、T3.6 |
| UI 与动效（按 `docs/design.md` v1.5 + v1.6；尊重 `prefers-reduced-motion`、不阻塞内容、不影响性能） | 1.1、3.3、7.8、8.2、8.3、`design.md` | T2.3、T2.10、T2.12、T3.4 | T3.4、T3.5 |
| 首页复古电视机 · 贪吃蛇（v1.6，D11）：待机 → 点击 / Enter / 空格 → 约 1.36s（1360ms 五阶段）穿越可跳过 → 直接可玩；30×24 / 100ms / WASD·方向键 / 防 180°（上次实际移动方向）/ 输入队列 / 食物 +10 / 撞墙·自撞结束 / 暂停·重开 / 最高分 localStorage / 可选合成音效默认静音 / 触控 D-pad ≥44px / reduced-motion / 无 JS 提示 / 无第三方依赖 / 首页 JS ≤ 25 KB gzip；不新增路由、不改导航 / 项目卡 | 0.1 D11、A8、3.3、7.8、8.2、8.3、9.2、9.4 | T2.12 | T3.2、T3.3、T3.4、T3.5、T3.6 |
| 配套 `cpp-snake-game` 原版视觉美化（v1.6，D11，外部仓库）：`feat/retro-visuals` 只改 `lesson1.cpp` + `README.md`；蛇身 / 蛇头眼睛 / 食物与文字规格美化；修 GAME OVER 位置 bug（Bug #2）；玩法 / 文件结构 / C++ + EasyX 不变、无 `web/`；静态审查 + 编译限制（Q13） | 7.9、10.1、12.2 Q13 | T2.13 | pm 验收（T2.13；pm 可会签）；Windows + EasyX 实机验证按 Q13 |
| 项目展示（首页项目区 + `/projects/`，默认 2 个项目 `cpp-snake-game`、`my-blog`，整卡点击新标签直达 GitHub 仓库） | 3.3、4.3、7.6、7.7 | T2.10、T2.3 | T3.3、T3.5、T3.6 |
| 简介摘要（`profile.bio` + `profile.focus`）与 GitHub 主页入口（`profile.github`，未配置隐藏） | 3.3、4.3、4.4 | T2.10、T2.3 | T3.5、T3.6 |
| 关于页（更完整的一人简介、最近在做、写作与兴趣、联系入口、GitHub 链接） | 3.3、4.2、4.3 | T2.7 | T3.5、T3.6 |
| 导航 3 项（首页 / 项目 / 关于）、页脚无 RSS、关闭文章界面与路由（保留待恢复资产，构建产物不含文章） | 3.1、3.3、4.3、5.1、9.4、第 13 节 | T2.10、T2.11、T2.8 | T3.4、T3.5、T3.6 |
| 联系入口 / GitHub 链接未配置时隐藏、不编造账号 | 0.1 D6、4.3、4.4、7.6 | T1.3、T2.3、T2.7、T2.10 | T3.3、T3.5 |
| 404（出口：回到首页 / 查看项目；旧文章地址由自定义 404 承接） | 3.3、7.7、11.3 | T2.8 | T3.3、T3.6 |
| 深色模式（跟随系统 + 手动切换 + 防闪烁） | 7.1、`design.md` §9 | T1.2、T2.9 | T3.5、T3.6 |
| SEO / 可访问性 / 性能基线（不含 RSS / 文章页；v1.6 含 TV 语义 / 无障碍 / 首页 JS 25 KB gzip / Lighthouse 首页含 TV ≥ 95） | 第 8 节 | T3.2、T3.3、T3.4（及 T2.12） | T3.4、T3.5 |
| 响应式（手机可读；v1.6 首页 TV 375 / 320px D-pad ≥44px 可玩、无横向溢出） | `design.md` §7、3.3、7.8 | T1.3、M1.5 / M2 各页、T2.12、T3.3 | T3.5 |
| 个人风格、不模板化 | `docs/design.md` v1.5 + v1.6 全文 | T1.2–T3.5 | T3.5 |
| 静态站 + 完整版上线（含 v1.6 首页 / TV / 项目页 / 关于页；域名 / HTTPS / 备案；`cpp-snake-game` 不在发布内） | 6.1–6.2、第 11 节 | T1.1、T1.6、T3.4、T4.1–T4.3 | T3.6、T4.1–T4.3 |
| 学习验收（每个里程碑） | 10.2.1 | 全部里程碑 | pm 逐里程碑记录 |
| 只用文档、不动业务代码 / 不部署 | — | 本文件由 pm 编写 | pm 核对 |

> 暂停项（文章列表 / 详情 / 标签 / 归档 / RSS，对应 T2.1、T2.2、T2.4–T2.6、T3.1）不列入当前验收；恢复见第 13 节。

## 附录 B：变更记录

| 日期 | 版本 | 变更 | 作者 |
|---|---|---|---|
| 2026-12-24 | 1.0 | 初版：假设与范围、信息架构与页面清单、内容模型、目录与命名、技术选型与 ADR、深色模式 / RSS / 代码高亮 / 目录 / 标签方案、SEO / 可访问性 / 性能基线、命令、M0–M4 任务与 DoD、ECS + Nginx 部署草案、待确认问题 | 产品与设计负责人（pm） |
| 2026-12-24 | 1.1 | 按主人 2026-12-24 答复修订：定位改为「个人主页 + 博客（一人简介）」；首页新增个人 Hero（我是谁 + 一句话简介 + 关于我 / 联系）；关于页明确为一人简介核心页并新增 `SITE.profile` / `doing` / `interests` / `contact` 字段与 `ProfileHero` / `DoingList` / `ContactLinks` 组件；`/posts/` 改为平铺倒序、跨年分组交给 `/archive/`；更新任务、验收、风险与待确认问题（Q1–Q10） | 产品与设计负责人（pm） |
| 2026-12-24 | 1.2 | 记录 Q9 与 `bots/` 相关表述，并同步 5.1 目录树、5.2 不可改动说明、T1.1、T3.6 与 README（其中与仓库事实不符的 `bots/` 表述已在 v1.3 更正） | 产品与设计负责人（pm） |
| 2026-12-24 | 1.3 | 按总管审查意见、仓库事实与主人决定修正：按主人决定将 `bots/` 移出仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，本地保留；历史提交 `faeaba9` 未改写）；更正 `bots/` 口径并清除文档中的本地路径与 repo id；补充 GitHub 协作流程（`feat/blog-v1` 分支、里程碑提交推送、pm 验收后合并 `main`、compare / PR 链接、不 force push、不提交密钥）；新增根目录 `AGENTS.md` 入口；新增 M1.5 上线最小版与每个里程碑的学习验收；统一验证命令为 `pnpm check` / `pnpm build`；本地 `bots/` 模板（`builder/SOUL.md`、各角色 `MEMORY.md`、`README.md`、`SKILLS.md`）同步更新为 pnpm 与当前状态（仅保留本地，不进入仓库） | 产品与设计负责人（pm） |
| 2026-12-25 | 1.4 | 按主人 2026-12-25 两轮指示修订：定位为**个人作品集展示网页（portfolio showcase）**——介绍自己 + 展示 GitHub 项目，配上喜欢的 UI 与动效，文章更次要；显示名占位「刘黄」、身份 / 一句话简介「汕头大学计算机科学与技术大一 · 往 AI 全栈走」；项目只展示 2 个（`cpp-snake-game`、`my-blog`，不放 StudyHub），默认描述与关键词从各自 README 提炼；新增 `PROJECTS` 数据（`name` / `description` / `repoUrl` / `language?` / `tags?`）、`getAllProjects` / `getHomeProjects`、`ProjectCard`、`ProfileSummary`、`/projects/` 项目页；解除过严的无动效限制，动效由 `docs/design.md` 规范（尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频；JS 目标 ≤ 10 KB gzip、Lighthouse 四项 ≥ 95 底线不变）；首页顺序 Hero → 简介摘要 → 项目 → 最近写作（≤ 2 篇）；导航 首页 / 项目 / 文章 / 关于；`homeLatestCount: 2`、`homeProjectCount: 2`，移除 `homeTopicCount`；404 出口改为首页 / 项目；记录 M1.5 已上线（`http://123.56.119.236/`，commit `dea325e`）；更新 M2 任务（新增 T2.10、重构 T2.3 等）、验收表、Q4 / Q11 已定与 Q12 保留、README；`docs/design.md` v1.4 已按本文件对齐（含 UI 与动效规范、页眉页脚无 GitHub 入口、Hero 身份行等） | 产品与设计负责人（pm） |
| 2026-12-25 | 1.5 | 按主人最新指示（D10：**暂时关闭文章界面，文章模块暂停，不默认恢复**）修订：当前站点只保留个人作品集——首页固定 Hero → 简介摘要 → 项目（移除「最近写作」「查看全部文章」与任何文章 UI）；主导航 3 项（首页 / 项目 / 关于）+ 主题切换；页脚仅版权 + `footerNote` + 已配置联系入口（移除 RSS 链接）、`<head>` 移除 RSS 自动发现；不再生成 `/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml`（Nginx 由自定义 404 承接），原路由文件从 `src/pages/` 移出保留（如 `src/parked/`）；文章源文件、posts 最小 schema、`src/lib/posts.ts` / `format.ts`、`PostCard` / `TagList` / `FilterPills` / `TableOfContents`、`shiki-theme.json` 保留为「待恢复资产」；`SITE.nav` 3 项、移除 `homeLatestCount`（获取默认 2、恢复时加回）、保留 `homeProjectCount: 2`；新增 M2 任务 T2.11（关闭文章界面与路由）并调整 T2.3 / T2.7 / T2.8 / T2.10 / T3.2–T3.5 / T4.1；文章相关任务（T2.1、T2.2、T2.4–T2.6、T3.1）与 Q3 / Q5 / Q6 标为暂停，保留编号与原文；验收表与附录 A 改为只列当前作品集范围；§9.4 构建产物只列当前入口；§11 部署验收更新（暂停路径返回自定义 404）；新增第 13 节「暂停 / 待恢复：文章模块」（范围、保留资产、恢复清单）；记录 `docs/design.md` 当时待按 v1.5 同步（后续 v1.5 已对齐，见下一行） | 产品与设计负责人（pm） |
| 2026-12-25 | 1.5（现状同步） | 按 pm 复核更新事实：`docs/design.md` v1.5 已按本文件对齐（首页三块 Hero → 个人简介摘要 → 项目、导航 3 项（首页 / 项目 / 关于）+ 主题切换、无文章界面、文章列表 / 详情 / 标签 / 归档 / RSS 暂停（不默认恢复）；2 个项目；GitHub 入口 4 处；页眉页脚无 GitHub 入口、无 RSS；动效 / token 不变）——头部、3.4、5.1、5.2、10.4、附录 A / B 的旧「未同步」表述改为已对齐现状，12.1 风险行改为后续不同步风险并记载现状；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，含 `ea369e4` 合并 main `2f2039f`；`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/` 返回自定义 404 页）——更新头部状态、1.3、10.2 当前进度 / M1.5 历史注记、11.1 / 11.3 / 11.5、12.2（Q8）与 README 对应表述；M1.5 旧版说明保留为历史；合并 `main` 与正式验收在 pm 侧进行；T2.11 待恢复资产「移出并保留」口径不变（执行者B 将恢复的路由源文件放到 `src/parked/posts/`，不参与构建） | 产品与设计负责人（pm） |
| 2026-12-25 | 1.6 | 按主人 2026-12-25 新想法及 pm 澄清后的准确范围（D11）修订：① **my-blog 首页 `/` 项目区之后、页脚之前新增「复古电视机 · 贪吃蛇」section**（`src/components/SnakeTv.astro` + `src/scripts/snake-tv.ts`，原生 TS / Canvas / CSS，零第三方依赖 / 零外链资源；A8 默认：30×24、100ms / 格、每食物 +10 分、输入队列最多 3、开机约 1.36s（design v1.6 五阶段合计 1360ms）、最高分 `localStorage['snakeTv.highScore']`、可选合成音效默认静音）；待机（雪花 / 点击开机 / PRESS START）→ 点击屏幕或聚焦按 Enter / 空格开机（约 1.36s 穿越动效，可跳过）→ 屏幕内直接可玩（WASD / 方向键、防 180° 基于上次实际移动方向、随机食物、变长计分、撞墙 / 撞自身 GAME OVER、暂停 / 重开、分数 + 最高分）；手机触控 D-pad（4 键 ≥ 44×44px / `touch-action: manipulation`）、reduced-motion 跳过 / 弱化、无 JS 静态提示无无效按钮、仅 TV 焦点内响应键盘 / 不劫持页面滚动 / 离焦或切后台自动暂停、可访问性；**不新增路由（无 `/play/snake/`）、不改 3 项导航 / 项目卡 / `/projects/` / `SITE` / `PROJECTS`（无 `PROJECTS.playUrl`）/ 文章暂停资产**；首页总 JS 预算放宽至 ≤ 25 KB gzip（含 TV 脚本；`/projects/`、`/about/` 仍 ≤ 10 KB gzip），Lighthouse 首页（含 TV）四项 ≥ 95。② **配套 `hjh20260630/cpp-snake-game`（外部仓库，不进入 my-blog 构建）**：执行者从 main 切 `feat/retro-visuals`，**只改 `lesson1.cpp` + `README.md`**，美化蛇身（分段 / 圆角 / 渐变高光、蛇头带方向眼睛、食物）与文字规格（HUD / GAME OVER / 重开提示的字体 / 字号 / 颜色 / 位置），**修复 README 记录的 GAME OVER 位置 bug（Bug #2）**；玩法逻辑 / 文件结构 / C++ + EasyX 技术不变、不建 `web/` / 不做网页版；静态审查 + Windows + EasyX 实机编译限制按 Q13；分支 push 后 pm 验收合并其 main。③ 同步范围 / 目标 / 场景 / IA / 目录 / 组件契约 / ADR-004 + ADR-014 / 新增 7.8、7.9 / SEO / 可访问性 / 性能 / 命令与产物 / 里程碑与任务（新增 T2.12、T2.13；更新 T2.3、T2.10、T3.2–T3.6、T4.1）/ 验收表 / 部署验证（v1.6 待实现，发布须主人确认）/ 风险（TV 性能、焦点劫持、触控、闪烁、存储异常、规则偏差、cpp 编译限制、旧误读回归）/ 待确认（新增 Q13，可选 Q14）/ 附录 A、B，并同步 README「首页复古电视机 · 贪吃蛇」与 cpp-snake-game 配套说明。**此前误读的 `/play/snake/` 独立页、`/projects/` 试玩 iframe 预览、`PROJECTS.playUrl`、cpp-snake-game 新增 `web/` 网页版均作废，不实施、不写入构建。** 当前状态：v1.6 待实现 / 验收，线上仍为 v1.5，`docs/design.md` v1.6 已按本文件对齐（`1f76507`：TV 外观 / CRT / 1360ms 五阶段穿越 / 触屏） | 产品与设计负责人（pm） |
| 2026-12-25 | 1.6（对齐同步） | 按 pm 复核做 v1.6 口径对齐：`docs/design.md` v1.6（`docs/design-v1.6-snake-arcade`，`1f76507`，基于 main `7bbaf85`）已按本文件对齐（首页第四块复古 CRT 电视贪吃蛇、独立作用域 `[data-arcade="snake"]` 色板 `--arcade-*`、电视硬件色 `--tv-*`、`--motion-tv-*` 五阶段穿越开机合计 1360ms、`prefers-reduced-motion` 全 0ms、待机 / 开机 / 就绪 / 游玩 / 暂停 / GAME OVER 状态、默认可选静音、触屏 D-pad ≥44px、无 JS 静态提示、Canvas 可访问名称、Lighthouse ≥95）——头部、D11 / 范围补充、1.3 / 1.4、3.3 / 3.4、5.1 / 5.2、10.2 / 10.3（T2.12 / T3.5）、12.1 风险行与 README 的旧「待补充 / 待同步」表述均改为已对齐；统一区块标识为 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">` + `<h2 id="snake-tv-heading">` 文案「复古电视机 · 贪吃蛇」；统一开机口径为「约 1.36s（design v1.6 五阶段时间线合计 1360ms；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）」（A8 / 7.8 / README 及各处引用同步；`INTRO_MS = 1360`） | 产品与设计负责人（pm） |
| 2026-12-28 | 1.6（团队） | 团队合并：原策划者、美术策划职责并入 pm（产品与设计负责人），文档中的角色/维护者引用同步；无功能与范围变更 | pm |
| 2026-12-28 | 1.7 | **方向定案 D12：个人作品集（不是博客）**——定位「汕头大学计算机科学与技术大一、往 AI 全栈方向走」，受众招聘方与同行、30 秒扫清「他是谁、做过什么」；页面 首页 / 项目 / 关于；文章模块继续暂停、不默认恢复（`src/parked/posts/` 保留不动）；精力顺序 ①占位替换真实简介【待主人确认】②项目卡片做精 ③互动与彩蛋（卡片倾斜 + 滚动入场、隐藏终端，任务说明另行下发）④域名 + HTTPS；占位统一标【待主人确认】；更新当前进度（v1.6 实现完成 `0ef267c`、cpp-snake `75229b1`、ECS 不可达）、Q1/Q7/Q8，新增 Q15/Q16，删除随文章暂停的 Q3/Q5/Q6；参考学长站思路不照搬设计 | pm |
| 2026-12-28 | 1.8 | **占位文案替换为主人确认的真实内容**：站名 刘黄的作品集 / 显示名 刘黄 / 身份行 汕头大学计算机科学与技术大一 · 往 AI 全栈走 / bio / focus / doing / interests / about.md（bio 扩写，不编造）/ 项目描述 / 页脚 © 2026 刘黄 · 个人作品集；联系入口留空不显示；分支 feat/blog-v1 = d4e053f 代办合并/部署；D1/A1/A2/A5/A6、Q2/Q8 更新，Q1/Q7 关闭；进度补 v1.6 已上线（20261228-1311） | pm |
| 2026-12-28 | 1.9 | **D13：贪吃蛇降级为项目卡片彩蛋**——首页移除 SnakeTv 整块；cpp-snake-game 卡片 hover/focus「▶ 试玩」按钮（触屏/窄屏常驻 ≥44px）→ `<dialog>` 弹层直接开玩（Esc/关闭退出、焦点回归、200ms 自触发点展开、reduced-motion 跳过）；懒加载（首页初始 JS 2237B gzip，游戏 chunk 点击后才 import）；预留 `snake-tv:open` 事件；玩法/触控/键盘/最高分/reduced-motion/无 JS 不回退；分支 feat/blog-v1 = 9b2363c 待主人确认合并 / 部署；Lighthouse 首页 100/100/100/100 | pm |
