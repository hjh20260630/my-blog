# my-blog 视觉与体验规范

> **版本：** 1.24（2027-01-02 修订：D27 隐藏终端彩蛋；已与 `docs/plan.md` v1.24 对齐）
> **状态：** 在 v1.5 个人作品集展示网页（portfolio showcase）基础上，新增**首页内嵌复古 CRT 贪吃蛇电视**（首页第四块，位于项目区之后、页脚之前）。本规范 v1.6 已与 `docs/plan.md` v1.6（commit `94f7db1`）对齐：首页固定顺序 **Hero → 个人简介摘要 → 项目 → 复古 CRT 电视**（`SnakeTv.astro` + `src/scripts/snake-tv.ts`；区块 `section#snake-tv`、标题「复古电视机 · 贪吃蛇」）；不新增路由 / 独立游戏页 / iframe，三项导航、`ProjectCard` 与 `/projects/` 不变；电视按 plan v1.6 采用 30×24 网格、`TICK_MS=100`、`SCORE_PER_FOOD=10`、`INPUT_QUEUE_MAX=3`、`START_LENGTH=3`、`localStorage` 最高分（`snakeTv.highScore`）、默认静音、开机可跳过、reduced-motion 与无 JS 回退；首页 JS ≤ 25 KB gzip、Lighthouse ≥ 95。定位仍为个人作品集展示网页（个人简介 + GitHub 项目作品优先）：显示名占位「刘黄」；首页 Hero 上方身份行即 `SITE.profile.headline`，当前取值「汕头大学计算机科学与技术大一 · 往 AI 全栈走」；`profile.bio` 与 `profile.focus` 保持占位；项目严格只展示 `cpp-snake-game` 与 `my-blog` 两个；首页项目区默认最多 2 个项目；文章列表 / 详情 / 标签 / 归档 / RSS 仍**暂停（不默认恢复）**，`PostCard` 等作为待恢复资产保留，不属当前实现与验收。站点沿用暖纸底 / 墨色正文 / 陶土红 / 暖黑、刊物式排版与系统字体；新增电视模块使用独立、不污染站点主题的复古 CRT 色板与 CSS/SVG 几何外壳，不加外部图片、授权字体、外链素材或第三方脚本。
> **适用范围：** Astro 静态站点当前范围：首页（个人 Hero → 个人简介摘要 → 项目 → 复古 CRT 电视贪吃蛇）、项目页 `/projects/`（不含试玩预览、iframe 或游戏入口）、关于页 `/about/`、404、浅色 / 深色模式。文章列表、文章详情、标签、按年归档与 RSS 仍**暂停（不默认恢复）**，不属当前实现与验收；其规范仅作待恢复资产参考。路由、导航项、页面顺序与数据结构以 `docs/plan.md` v1.6（commit `94f7db1`）为准。
> **v1.9（D13）改动：** ① 首页移除「复古电视机 · 贪吃蛇」整块（首页顺序 Hero → 简介摘要 → 项目 → 页脚，项目区为视觉主体）；② `SnakeTv` 改为原生 `<dialog id="snake-tv-dialog">` 弹层：桌面最大宽 620px（电视 ≤540px）、≤639px 全屏 `100dvh` 可滚动；标题「复古电视机 · 贪吃蛇」+ 关闭按钮（`aria-label="关闭贪吃蛇弹层"`，≥44px）；打开时 body 滚动锁（`html.snake-tv-open`）；Esc / 关闭按钮 / 点遮罩退出，焦点回触发按钮；展开动效 200ms 自触发点 `transform-origin`（`prefers-reduced-motion` 跳过）；弹层内电视/CRT/HUD/控制/D-pad/说明文案沿用 v1.6 规范。③ `ProjectCard`：仅 `cpp-snake-game` 卡（首页 `playable`）多一个兄弟按钮 `.tv-launch`（电视小图标 +「▶ 试玩」，≥44px，绝对定位右下角、不嵌进整卡 `<a>`）：精确指针默认隐藏、卡片 hover / `:focus-within` / 按钮 `:focus-visible` 显形；`pointer: coarse` 或 ≤639px 常驻；每张卡 Tab 停靠点：`my-blog` 1 个（整卡链接）、`cpp-snake-game` 2 个（链接 + 试玩按钮）。④ 懒加载：首页 eager 仅小 launcher（`snake-tv-launcher.ts`），点击 / `snake-tv:open` 事件后才动态 import 游戏模块；未触发无游戏 JS 请求；无 JS 时按钮隐藏不出现死控件。
>
> **v1.10（D14）改动（刘黄拍板、小智确认；`docs/task-snake-crt-fullscreen.md` + 返工 `docs/review-snake-v110-rework.md` + 刘黄参考图）：** ① 转场：点击「▶ 试玩」→ `crt-power-on` 单动作（650ms / 窄屏 540ms，亮线停顿 ~200ms → 过冲 → 稳定，`cubic-bezier(0.23,1,0.32,1)`，transform-origin center，只动 transform/filter）；旧 dive 元素与 `tv-boot-*`/`tv-snow-*`/1360ms boot 全删；关机 `crt-power-off` ~450ms（亮线→光点）。② 全屏 `100vw×100dvh` 无边框深绿 CRT 氛围：网格地面（径向 mask）、中央径向绿辉光、RGB 1px 竖条纹 screen、扫描线、暗角、玻璃反光、7s 滚动亮带、四角 L 形取景框。③ **待机封面**：顶部居中 `SNAKE` 霓虹标题 + 下方 `LIUHUANG ARCADE · 2026`；右上 `✕ EXIT` 圆角描边按钮（≥44px）；左侧竖排 `SCORE` + 大号数值、`HI-SCORE` + 大号数值（等宽 tabular 发光；待机 0000 / 真实最高分）；右侧 ♥♥♥（琥珀色，待机/游玩满格、GAME OVER 空心）；**中央大型内联 SVG 霓虹盘绕大蛇**（翠绿渐变+外发光+内高光、7 处琥珀方块鳞纹、双眼带高光、红分叉信子、尾渐细；桌面 ~388×370，375/320 自适应不溢出）；底部居中 `PRESS SPACE TO START` 闪烁（可点按/触屏，≥44px 命中）；最底 `WASD / 方向键移动 · P 暂停 · Esc 退出`；待机隐藏棋盘/小蛇/绿色 PRESS START 按钮。④ 开始/游戏：Space/Enter/点击 PRESS SPACE TO START/点大蛇或画面直接开始（无 boot 等待）→ playing 显示实际 30×24 棋盘、蛇/食物 Canvas、同款 HUD/EXIT、D-pad 48px、暂停/重新开始/声音 ≥44px、玩法说明、底部提示；GAME OVER/暂停覆盖层保留；重开回到封面待机。⑤ `prefers-reduced-motion`：无开关机动画/无闪烁/无亮带直接显示封面并可玩；无 JS 按钮 hidden；`snake-tv:open`、Esc/EXIT 关机→焦点回归、滚动锁、375·320 无横滚、深浅色保持；懒加载首页初始 JS 2236B gzip、游戏 chunk 5399B gzip 点击后才 import；Lighthouse 移动端首页 100/100/100/100 与 v1.9 持平；零第三方库。r6（执行者B 接手）：按刘黄参考图原文件高保真重绘待机封面（内联 SVG 大蛇：青绿→薄荷→尾端淡蓝紫渐变、7 枚黄色鳞纹、黑椭圆眼+白高光、品红二分叉信子、头部凹口；顶部衬线感 `SNAKE` + `LIUHUANG ARCADE · 2026`、左侧 SCORE/HI-SCORE 衬线大数字真实值、右侧 ♥♥♥、右上 ✕ EXIT、无 HUD 横线、弱化网格/辉光、全屏细扫描线 + 暗角 + 玻璃反光 + 7s 亮带、四角低调角标、底部闪烁可点按 `PRESS SPACE TO START`、最底操作提示）；r7 按主人要求删除外边框（仅保留低调四角 L 角标），蛇头（朝左吻部/张嘴/后脑勺圆弧）、蛇尾（底部向右渐细成尖尾、去紫绿硬接）与舌头（短二分叉深粉信子）对照参考图放大重绘（624×680 1:1 叠图仅 1px 级差异）；r8：开机/关机 CRT 音效（纯 WebAudio 合成零文件：打开同步开机音 ~0.64s、Esc/EXIT 关机音 ~0.45s；音效代码在懒加载 chunk，首页初始 JS 仍 2236B gzip，未点击前不创建 AudioContext；用户手势下播放，自动播放被拦静默失败；reduced-motion 仍播；游戏内原静音逻辑不变）；`crt-power-on` 亮线 brightness(10)+绿色辉光、强制 reflow 确保每次点击/`snake-tv:open`/再开都播放，关机 `crt-power-off` 450ms 保留；修复待机首帧空白与直接开始渲染时序；与参考图并排/叠图对比基本一致（扁平青绿→淡蓝紫渐变、6 颗黄点鳞纹、黑椭圆眼+白高光、品红分叉信子、无 HUD 横线、弱化网格/辉光、全屏细扫描线）；加视口内侧 8–12px 的 1px 霓虹绿外边框 `.arcade-frame`（保留低调四角 L 角标）；`crt-power-on` 亮线 brightness(10)+绿色 drop-shadow、`animation-fill-mode: backwards`，launcher 在 `showModal()` 后强制 reflow 再添加 `is-powering-on`，确保每次触发都稳定播放。
> **v1.11（D15）改动（刘黄 2026-12-29 选定倾斜手感）：** ① 项目卡片倾斜（仅 `(hover: hover) and (pointer: fine)` + 非 reduced-motion 时由 `motion.ts` 加 `html.tilt-ready`）：`perspective(900px) rotateX/rotateY` 最大 ±6.5°，跟随 90ms linear；离开/取消/滚动/失焦 420ms `cubic-bezier(0.16,1,0.3,1)` 回正；悬浮 `translateY(-3px) scale(1.008)` + 阴影层 opacity 加深；`::after` 随鼠标位置高光（`--shine-x/y` 百分比，浅色暖陶土光/深色柔白+暖光，320ms 淡入淡出，位于文字标签下 `isolation:isolate` + `overflow:hidden`）；倾斜作用于 `.project-item`，不改变整卡 `<a>` + 兄弟 `.tv-launch` 结构。② 首页简介区/项目区（及 `/projects/` 卡片）入场：`IntersectionObserver` 一次性，`opacity 0→1` + `translate 0 14px→0`、520ms `cubic-bezier(0.16,1,0.3,1)`、卡片 70ms stagger；首屏立即显示；隐藏态仅由 `html.motion-js` + `.reveal-pending`（JS 添加），无 JS 默认可见；移除原 CSS `animation-timeline: view()` reveal。③ `prefers-reduced-motion: reduce` 全部禁用（无 `motion-js`/`tilt-ready`、无变换/过渡/阴影层、内容直接可见）；浅/深色高光经调校；375/320/900/1280 `scrollWidth == innerWidth`。④ 不新增图片/字体/外链/库；首页初始 JS 3318B gzip（+1081B vs v1.9 2237B）；Lighthouse 首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 持平；`pnpm check` 29 files 0 errors、`pnpm build` 4 页。
> **v1.12（D16）改动（刘黄 2026-12-29 拍板 C 版 + 追加棋盘边界）：** ① 首页首次加载幕布：深墨绿全屏（`#030a07` 系，`aria-hidden`），中央等宽 `LIUHUANG`（`--font-mono`、字距约 .42em、浅色微光，字上一条 36px 细线），停顿 900ms → 上滑 800ms `cubic-bezier(.76,0,.24,1)`（`translateY(0 → -100%)`）；`html.curtain-armed` 锁滚动并 `scrollbar-gutter: stable`；`sessionStorage['lh-curtain']` 只播一次（同会话刷新不重播，try/catch）；JS 异常时纯 CSS 仍滑出清理；reduced-motion / 无 JS 不注入幕布、内容直接可见；② 内容阶梯（仅首次伴随幕布，`motion.ts` WAAPI）：Hero 小标+身份 / Hero 标题+按钮 / 简介 / 项目标题+卡片 四级，起始 0.90 / 1.02 / 1.14 / 1.26s（每级 +0.12s，卡片再 +70ms stagger），opacity 0→1 + translate 20px→0、500ms `cubic-bezier(.16,1,.3,1)`；视口外仍走 IntersectionObserver 一次性 14px/520ms；③ 微光背景 `body::before` fixed 双 radial（蓝 56 189 248 600px 左上、紫 168 85 247 560px 右上；深色 14%/12%，浅色 7%/6%；无图无动画不挡内容，全站生效）；④ 卡片 `::after` 单层弱白光 `rgb(255 255 255 / .10)` 220px 径向（保留 `--shine-x/y`、倾斜 ±6.5°、阴影、回正）；⑤ 棋盘边界：canvas 渐变描边（primaryStrong 40% → primary 14% @38% → 透明，~1.5 CSS px）；focus-visible 环由 2px `--arcade-focus` 实线改 1.5px 浅薄荷渐变环（mask exclude），playing/paused/focus 一致；不改玩法；⑥ 首页初始 JS 4042B gzip（+724B vs v1.11）；Lighthouse 首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 持平；check 29 files 0 errors、build 4 页。
> **v1.13/v1.14（D17）改动（刘黄 2026-12-30）：** 幕布退场由「上滑」改为**粒子消散**（Canvas 2D，零库）。停顿 **450ms** → 消散 **800ms**：`LIUHUANG` 文字采样成粒子（桌面目标 540 / 移动 230，约 v1.13 30%）+ 尘埃（桌面 240–480 / 移动 180–250，减半），合计硬上限 **桌面 1200 / 移动 600**（实测首帧 985/434/398）；DPR ≤1.5；粒子按 8 色（天蓝/紫/薄荷/浅白，与微光同色系）分组批量 `fillRect`，TypedArray 预分配零分配 rAF；无拖尾（每帧清屏只画当前点）、无 twinkle 闪烁、无 shadowBlur；粒子朝两光源（左上蓝/右上紫）短漂移（桌面 26–74px、移动 16–46px 贝塞尔微弧）并 `alpha0·(1-e)` 单调淡出；幕布底 `curtain-release` 740ms+30ms、微光 `body::before` 在 `curtain-armed` 下 opacity 0 → `curtain-release` 800ms 同缓动渐入正常（非武装/无 JS/reduced-motion 正常 opacity 1）；内容阶梯 t0+600/680/760/840ms（消散开始后 150ms 起，级差 **80ms**），每级 WAAPI 760ms + `cubic-bezier(0.33,1,0.68,1)`（与 JS `easeOutCubic` 同函数）；清理 canvas/幕布实测 t0+1253–1256ms，硬停 1370ms / inline 兜底 1600ms；`sessionStorage['lh-curtain']` 只播一次、无 JS/reduced-motion 直接可见、Canvas/rAF 异常与 visibilitychange 兜底、锁滚 `padding-right` gutter 防跳；桌面 1280/375/320 消散窗 60.0fps、p95≤16.8ms、掉帧 0；首页初始 JS 6921B gzip；Lighthouse 首页 100/100/100/100（FCP 0.9/LCP 1.2/CLS 0/TBT 0/SI 2.0）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100。
> **v1.15（D18）改动（刘黄 2026-12-30）：** 幕布入场改两段式。待机态（最多 4.5s）：深色幕布 + `LIUHUANG` + 上方细线 + 提示 `.curtain-hint`（中文「点击或滚动进入」+ 英文 `CLICK OR SCROLL TO ENTER`，absolute `bottom: clamp(44px,12vh,130px)` 居中、sans 0.82–0.95rem/字距 .34em 浅绿、EN mono 0.58–0.66rem/字距 .32em 浅绿 64%、上方 1×16px 细线、2.8s 呼吸 opacity .62↔1）+ 待机粒子微动 IdleField（桌面 170 / 移动 100，微光同色系薄荷/天蓝/紫/白、alpha .14–.42、size .85–2.0、上浮 5–16px/s + 轻摆 ±4–15px + alpha 呼吸、Float32Array 零分配、按色分组批量 fillRect、与消散共用 canvas、DPR≤1.5）；触发：点击/触摸任意处、滚轮/触摸滑动（capture passive:false + preventDefault 防滚页）、除 Esc 外按键、4.5s 无操作 `setTimeout` 自动；触发后清定时/解绑只一次，立即切换消散场（idle 粒子被 clearRect 清掉），沿用 D17 v1.14 指标（消散 800ms、文字 30% 采样、上限 1200/600、短漂移朝蓝/紫光源 `alpha0·f³` 淡出、微光 800ms 渐入、内容阶梯 t1+150/230/310/390 级差 80ms、每级 760ms、`cubic-bezier(.33,1,.68,1)`/easeOutCubic、清理 t1+~810ms、hardStop t1+920、inline 兜底 5600ms）；提示 release 时 120ms 淡出；模块失败 CSS 兜底 delay 4500ms 淡出/渐入微光并清理；sessionStorage 在幕布注入时写、只播一次；无 JS/reduced-motion 不注入直接可见；修复 early-return TDZ；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT60ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 7886B gzip；桌面/375/320 待机与消散均 60.0fps/p95≤16.8ms/掉帧 0。
> **v1.16（D19）改动（刘黄 2026-12-30）：** 幕布改为三阶段共用同一批粒子（`CurtainField`，只采样一次；19 个 Float32Array+groupStart；8 色分组批量 fillRect；rAF 零分配；DPR≤1.5；粒子数桌面 569 / 375 244，硬上限 1200/600）：① 聚合 900ms（t0 起）：散布起点在中心椭圆内随机，带弧度二次贝塞尔汇聚到文字采样落位点（桌面 540/移动 230 ≈30% 解稀 + 环境尘埃桌面36/移动22），easeOutCubic，alpha .25→1 渐入；DOM `.curtain-word` 首帧 opacity 0，粒子呈现 LIUHUANG（读完 rAF 失效时 DOM 字静态兜底）；聚合期间点击/滚轮忽略；② 待机（聚合完成后起，≤4.5s）：粒子固定落位点仅极慢呼吸，**彻底删除 `.curtain-hint` 及中英文提示**；交互（点击/触摸、滚轮/触摸滑动 preventDefault、除 Esc 按键）与 4.5s 自动定时从待机开始挂载（自动触发实测 t0+5403–5411ms）；③ 消散 **1400ms**（t1 起）：同一批粒子从落位点朝左上天蓝/右上紫光源短漂移（26–74px×scale，小弧）并 `alpha0·(1−u)^3` easeOutCubic 单调淡出；幕布底 1340ms+40ms delay、微光 1400ms 同缓动渐入；内容 t1+150/230/310/390ms 起升（级差 80ms、760ms、`cubic-bezier(.33,1,.68,1)`）；清理 t1+1400ms（实测 1409–1417ms）；自动路径总清理 t0+6816–6827ms；inline 兜底 7800ms、CSS fallback delay 5400ms（glow/幕布 1.4s/1.34s）；无拖尾/twinkle/残影；check 29 files 0 errors、build 4 页；首页初始 JS 7824B gzip；三段 60.0fps 无掉帧；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT40ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100。
> **v1.17（D20）改动（刘黄 2026-12-30）：** 待机段文字更清晰、周围环境尘埃动态化。① 文字采样 30%→62%，字形粒子放大（桌面 1.8–2.75px / 移动 1.55–2.4px）且 alpha=1.0，待机位置冻结不动；预算优先保字：总上限桌面 1800 / 移动 900（先算尘埃 textMax=cap−dust），实测文字 1203/582/483 + 尘埃 536/277/250（尘埃占 30.8%/32.2%/34.1%）；② 尘埃 72% 全屏均匀（含四角）+28% 中心加权，微光同色系；待机持续缓慢上浮（−4..−14px/s）+侧移（±5px/s）+轻摆（ampX 5–15/ampY 4–12px，周期 5.5–16s）+ wrap 22px 淡出 + alpha 呼吸 0.68±0.32（~6.3s）+ size 呼吸 ±14%（~8.4s）；不闪不盖字；③ 同批粒子（同一 CurtainField 扩为 26 Float32Array + flags，跨聚合/待机/消散复用；消散首帧把尘埃当前位置烘焙进 tx/ty 无跳变）；rAF 零分配/8色分组/无 shadowBlur/无拖尾/DPR≤1.5；④ 其余同 D19（聚合 900ms、待机≤4.5s、无提示文案、点击/滚轮/按键触发、4.5s 自动、消散 1400ms、内容 t1+150/230/310/390 起升 760ms、清理 t1+~1.4s、兜底 7800/5400ms、sessionStorage 一次、无 JS/reduced 直接可见）；三段（聚合/待机/消散）桌面 1280·375·320 均 60.0fps/p95≤16.8ms/掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT50ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 8355B gzip（motion 5353B）。
> **v1.18（D21）改动（刘黄 2026-12-30）：** ① 去文字上方多余粒子：采样 mask 删除 LIUHUANG 上方装饰细线（只采 textRect±8px 字形）；字区 keep-out 矩形（左右外扩26px、顶部覆盖原细线区、底部+16px），尘埃落位重采样到 keep-out 外 10px，绘制时区内不画/区外 18px 柔和淡出；实测 aboveStripPx=0，桌面/375/320 放大裁剪干净锐利；② 待机文字微律动/呼吸：统一相位（原点文字中心）scale `1±0.015·sin(1.396t)`（周期 4.5s，±1.5%）、lift `−1.6·sin(1.142t)`px（周期 5.5s）、alpha `0.97±0.03·cos(1.396t)`（0.94–1.0）；tS=0 offset 0/alpha 1；无逐粒子 jitter/blur；实测宽 314→318→314→310、cy 458.5→457→457.5→459；消散首帧烘焙当前字形（scale+lift）与尘埃（漂移/wrap 后）位置再漂移淡出无跳变；③ 取消 4.5s 自动进入：删除 IDLE_MS/autoTimer，无操作时幕布无限期待机；仅点击/触摸、滚轮/触摸滑动、除 Esc 外按键触发；live 加 `curtain-live curtain-managed`，inline 7800ms 遇 managed 直接 return 不误清；模块失败/无 managed 时 CSS 兜底 5.4s 淡出 + inline 7.8s 清理；实测 6s/8.3s/10s 仍待机、10.9s 点击后 t1+1413ms 清理；④ 其余同 D20（粒子数 桌面 1221+536=1757/375 573+277=850/320 490+250=740；上限 1800/900；三段 60fps 掉帧0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 8615B gzip；motion 5477B）。
> **v1.19（D22）改动（刘黄 2026-12-30）：** ① 消散延长为 **2000ms**（t1 起）：短漂移加大（文字 34–96px×scale、尘埃 24–72px×scale，微弧 ±3–13px×scale），位置 easeOutCubic，透明度 `alpha0·(1−u)^1.35`（u=0.5→0.39/0.7→0.20/0.85→0.078/0.945→0.02 停画）；文字粒子绘制到 t1+1880ms（114 帧）、尘埃到 ~1.6–1.8s，`finish()` t1+2000ms（实测 2013–2017ms）；幕布底 1940ms+60ms delay、微光 2000ms 渐入；内容仍 t1+150/230/310/390ms 每级 760ms 同缓动；CSS fallback 5.4s 起 0.94s/2.0s、deferredCleanup t0+7480、fallback t1+2080、hardStop t1+2120、inline 7800ms 仅无 managed；无自动进入（无限待机）；② 待机字形心跳：周期 **2.8s**，`pulse(p,c,w)=cos²(π/2·(p−c)/w)` 叠加 Lub 主搏（t≈0.30s，宽≈0.21s，scale +0.030，314px 宽边缘每侧≈+4.7px）、Dub 次搏（t≈0.44s，合成 ≈+0.0195）、Recoil 回弹（t≈0.62s，−0.006，scale 0.994）后静止；lift −1.8/−0.9/+0.5px；alpha 0.93–1.00（主搏 0.93、dub≈0.954、基线 1.0）；统一相位/文字中心、零分配、tS=0 基线/速度0、触发首帧烘焙字形+尘埃位置无跳变；实测宽 314→322→320→312→314、cy 458.5→456.5→459、周期 2.79s、aboveStripPx=0；③ 其余同 D21（粒子数 1757/850/740；三段 60.0fps 掉帧0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 8757B gzip；motion 5612B）。
> **v1.20（D23）改动（刘黄 2026-12-30）：** ① 消散 **2000ms 向四周 360° 飞出屏幕外**：每粒子预存方向（55% 自字心径向 ±25–45°、45% 随机 0–2π）+ 弧（±5–14% 文字/±4–12% 尘埃），触发首帧按当前待机位置沿方向求到视口边缘出界距离+余量 70–220px 为终点（二次贝塞尔）；进度 `e=u^1.25` 轻微加速、透明度 `(1−u)^1.35`、`a<0.02` 停画（绘制到≈1878ms、114 帧），每帧 clearRect、无拖尾/残影/闪烁；幕布底 1940+60ms/微光 2000ms/内容 t1+150/230/310/390 每级 760ms/清理 2000ms（实测 2014–2016ms）/兜底同 D22；实测文字 bbox T=0 311×28 → 300ms 429×133 → 600ms 606×304（8 扇区全非零）→ 1000ms 876×564 → 1400ms 1182×844（四角 76px）→ 1800ms 1532×1169、89% 出屏、屏内分布四边/四角；尘埃 1400ms 已出屏 206。② **呼吸改为粒子间隙内部移动**：删除整字 `gScale/gLift`；每字形粒子固定随机单位方向+幅度（桌面 1.2–2.6px/移动 0.9–2.0px），按到 ink bbox 边缘距离/8px 钳制 0.25–1 分轴阻尼（最外缘 ≤~0.6px），±0.028 周期相位错位；共享 2.8s 心跳包络 `env=pulse(p,LUB)+0.45·pulse(p,DUB)−0.55·pulse(p,REC)`（lub t≈0.30s=1.0、dub t≈0.44s 0.45、recoil t≈0.62s −0.55）；`pos=(tx+vx·ampX·env, ty+vy·ampY·env)`；字形 alpha 0.93–1.0 轻呼吸；零分配无逐帧随机；tS=0 偏移 0/速度 0；触发首帧烘焙当前偏移。实测：整字 bbox 31 采样恒 313×30@(641,458.5)、aboveStripPx=0；亮像素 2752→3084（+12.1%）@0.32s→2962@0.46s→2873@0.63s→2752@0.90s，周期 2.8s；字区像素差 lub 峰 2336px（4.38%）/recoil 1007px（1.89%）；放大裁剪字位置大小不变、粒子间隙在动、字清晰。③ 其余同 D22：粒子数 1742（1206+536，30.8%）/796（519+277，34.8%）/739（489+250，33.8%）、上限 1800/900、`textMax` 加 `floor(dust*2.3)` 守尘埃≥30%；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP1.2/CLS0/TBT0ms/SI0.9）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 9186B gzip（motion 6040B gzip）。
> **v1.21（D24）改动（刘黄 2026-12-30 v1.20 反馈：太紧密没松弛感）：** ① 待机无限期（无自动计时，`curtain-managed` 不被 inline 7800/CSS 5.4s 误清；仅点击/触摸/滚轮滑动/除 Esc 键触发）；恢复提示文字「点击或滚动进入 / CLICK OR SCROLL TO ENTER」（底部居中，聚合隐藏，待机 0→0.35 淡入后 2.2s 呼吸 0.35↔0.90，触发读 opacity 180ms 淡出至 0，清理一并移除）。② 字号加大一档：`.curtain-word` `clamp(1.75rem,7.5vw,3.2rem)`（桌面 51.2px）+ weight 600；墨迹 桌面 388×38（+24%）、375 214.5×21.3、320 213.3×21.3。轮廓=实心像素 8 邻域非实心（~1.5px 边），按字形列 run 求 8 字母中心；预算 `dustTarget=round(cap*0.37)`、`textMax=cap−dustTarget`、`rate=min(1,textMax/(O+0.5I))`、轮廓 `O*rate` 优先、内部 `I*rate*0.5`；轮廓更大更亮（2.1–2.9/1.8–2.5px，alpha 1）、内部更小更淡（1.75–2.3/1.5–2.0px，alpha 0.84–0.89）；粒子 桌面 1200=408 轮廓+348 内部+444 环境（37.0%）、375 600=283+95+222、320 600=288+90+222。③ 去同步星群呼吸：每粒子固定随机方向+相位+幅度=峰值 50–100%（桌面 1.0–2.0px、移动 0.75–1.5px），周期 3.2s，`off=amp*(sin(ωt+phase)−sin(phase))`，bbox±0.3px 夹紧；无整字缩放/跳动/全局 alpha 脉冲/逐帧随机；实测整字 bbox w387–388/h38–40、8 列质心各异、周期 3.2s（像素差 0）。④ 环境 37.0% 更稀更淡更慢：alpha 基 0.176–0.374×慢呼吸 0.55–1.0（5.2–9s，峰值 ≤0.374）、尺寸 0.9–1.65px、漂移 vx±3.2/vy−1.4..−5.6、轻摆 3–8/2.4–6.2px、keep-out。⑤ 消散 1200ms：字形按各字母中心径向±25°（尘埃按字心）、错峰 0–180ms、durD=(1200−delayD)×0.84–1.0、终点出界距离+24–110px、弧线 dbow 0.10–0.26/0.09–0.24、`e=u²`、`fade=q^0.75`、clearRect、a<0.02 停画；实测 T=0 384×35→T=150 391×50（仅松动）→T=500 610×317→T=800 1004×718→T=1120 1418×1049、84% 出屏/完成、清理 1213–1219ms；内容 t1+150/230/310/390 每级 760ms 同缓动；幕布 1140+60ms/微光 1200ms；兜底 CSS 1.14/1.2s、deferred t0+6680、fallback t1+1280、hardStop t1+1320、watchdog t1+320、inline 7800 仅无 managed。⑥ 聚合 900ms、DPR≤1.5、上限 1200/600、reduced/noJS 直接进内容、sessionStorage 一次；三段 60fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9，LCP `.curtain-word`）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 9845B gzip（motion 6592B gzip）。
> **v1.22（D25）改动（刘黄 2026-12-30 v1.21 反馈：粒子乱动改过头了）：** ① 字形呼吸：删除每粒子独立方向/相位星群微动，改全体共享相位 `k_i(t)=A_i·0.015·(sin(2πt/3.0+φ_i)−sin(φ_i))`、`pos=T+(T−C)·k_i`（C=LIUHUANG 墨迹包围盒中心），正弦 ±1.5%、周期 3s，间隙同步一张一合；个体差异仅 φ_i∈±0.15 周期、A_i∈0.85–1.0；tS=0 偏移 0；alpha/尺寸/颜色不变；触发首帧烘焙当前偏移。实测 670 粒子：A 0.849–1.000、φ −0.153..+0.146 周期、正交分量≈0；整字粒子 bbox 宽 380.55–390.83（±1.33%）；canvas 墨迹 387→393→384×37，周期 3.03s；0.39s 670/670 外扩、2.56/2.92s 670/670 内收。② 环境粒子独立慢漂移不参与字形呼吸（meanR 变 0.15px；cy −3.5px/s 上漂），444（37.0%），keep-out/明暗呼吸不变。③ 消散保持 v1.21，仅扰动 ±25°→±35°：实测 T=0 390×35→T=150 398×49（松动）→T=500 621×313→T=800 1024×739→T=1120 1381×1027、88.9% 出屏/完成、8 扇区均非零；清理 1210–1217ms；内容 t1+150/230/310/390 每级 760ms 同缓动；幕布 1140+60/微光 1200ms；兜底同 D24。④ 其余同 D24（提示呼吸 2.2s 0.352↔0.898、6/8.3/10s 长待机、字号 51.2px/墨迹 388×38、轮廓 408+内部 348+环境 444 / 移动 600、complement 上限 1200/600、聚合 0.9s、DPR≤1.5、reduced/noJS、sessionStorage 一次）；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9，LCP `.curtain-word`）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 9776B gzip（motion 6523B gzip）。
> **v1.23（D26）改动（刘黄 2026-12-30 v1.22 反馈：字体太马赛克乱、消散不够强烈、主界面切换割裂）：** **A 星尘描边去马赛克**：10 档柔边圆点 sprite（32×32 径向渐变外缘 30% 柔化）+ 中心柔光 sprite，全部 drawImage（无方块 fillRect/无 shadowBlur）；颜色按落位 x 连续扫色 rgb(56,189,248)→rgb(214,244,255)→rgb(168,85,247)（10 桶批量），实测 5 带 RGB [76,196,249]→[150,222,252]→[203,231,254]→[196,183,252]→[175,110,248]；轮廓 415（2.43–2.97px/移动 2.07–2.53、alpha 1）、内部 353（1.95–2.38=0.8×/移动 1.66–2.02、alpha 0.501–0.678）、环境 432（36.0%，1.15–2.66px、alpha 0.098–0.313）；桌面 1200/375 600=287+97+216/320 600=293+91+216；字号 51.2px、墨迹静息 387×37/呼吸峰 394×38；aboveStripPx=0。**B 强烈消散**：充能 0–120ms 字形 alpha→1（内部→1）、半径 ×1.12–1.20，中心 glow（2.4×墨迹宽）alpha 0→0.30→0 /380ms（T60 .092/T100 .265/T120 .295/T300 .103/T500 0）；飞行 e=u^1.8、fade=q^0.55–0.65、半径+10–15%、余量 40–160px、弧线 0.14–0.34/0.12–0.30、错峰 0–150ms、durD 0.58–0.96、±35°、尘同外飞；文字 cloud T=0 390×35→100 407×55→150 435×90→300 563×251→500 889×593→800 1383×1028（出屏 38.8%）→1000 84.6% 出屏→1150 99.9%；cleanup 1208–1216ms、绘制 70 帧至 1139–1148ms。**C 连贯过渡**：veil inline `(1−vu)^1.6`（vu=(t−40)/1100，t1+40→1140；72 帧单调违例 0，300ms .66/600 .33/900 .09/1145 0）；内容 t1+150 起、级差 70ms（150/220/290/360）、900ms、cubic-bezier(0.22,1,0.36,1)、opacity 0→1 + translate 24px→0 + scale 0.992→1（hero .164@213→.497@296→.883@496→1@995）；body::before 微光 0→1 1200ms 同缓动；cleanup 前 veil 0、main rect 不变 [0,73,1280,1232.52]、sw=cw、滚轮解锁；深色 veil rgb(32,33,30)/(25,26,23)/(19,20,17)；CSS fallback 用 `.curtain-veil-fallback`。**D 回归**：同步呼吸 A 0.848–0.999/φ ±0.15/宽 ±1.29%；环境不参与（meanR 变 0.5px）；提示/待机无限/触发/兜底/reduced/noJS/同会话一次/回归通过；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP1.2/LCP1.2/CLS0/TBT50ms/SI1.2）、projects 100/95/100/100、about 100/100/100/100；首页初始 JS 10419B gzip（motion 7165B gzip）。
> **v1.24（D27）改动（刘黄 2027-01-02 指示隐藏终端彩蛋，执行者A）：** 概念「站长留的后门」——底部居中呼出的迷你 TTY（原生 dialog + showModal，桌面 680×414 底部 20px；≤639px 宽 calc(100vw−24px)/底部 12px、约 48vh；深色玻璃 rgb(9 15 13/94%) + 薄荷/天蓝/柔白等宽字 + 1px 低透明描边 + 圆角 14px + backdrop rgb(6 9 8/45%) blur(2px)；标题栏 `LIUHUANG://terminal` + 44px 关闭 ×；开场两行提示；180ms/120ms 开关，reduced-motion 无动画）。入口：反引号 `` ` ``（排除修饰键/输入焦点/幕布/蛇 TV）、页脚右下 `>_` 小按钮（常态 0.55、hover/focus 浅色 #0284c7/深色 #7dd3fc，44px 命中，hidden 由 JS 启用、aria-label/haspopup/expanded）、`#terminal` hash。命令：help/whoami/ls|projects/open/theme（同步主题）/snake（dispatch snake-tv:open）/curtain（清 lh-curtain reload）/date/echo/clear/exit/quit/sudo/未知；输出 textContent 防注入；↑↓ 历史 50 条；最近 60 行；`html.terminal-open` 锁滚 + gutter stable；焦点回到触发前元素。工程：launcher eager 679B gzip + terminal-core 懒加载 3058B gzip；首页初始 JS 11363B gzip（+855B）、非首页 +1.6KB；无新依赖/图片/字体；check 32 files 0 errors；Lighthouse 首页 100/100/100/100（FCP/LCP 0.9/TBT 30ms/SI 0.9）、projects 100/95/100/100、about 100/100/100/100；375/320 无横滚；无 JS/ reduced / 回归通过。
>
> **规范依赖：** 本规范 v1.8 已与 `docs/plan.md` v1.8 对齐（文案 = 主人 2026-12-28 确认版：站名「刘黄的作品集」、显示名「刘黄」、身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、bio / focus / doing / interests / 项目描述 / 页脚「© 2026 刘黄 · 个人作品集」；联系入口留空不显示）（沿用 v1.5 个人作品集基线），关键对齐点见 §13：首页固定四块「Hero → 个人简介摘要 → 项目 → 复古 CRT 电视」；主导航仍仅 3 项「首页 / 项目 / 关于」+ 主题切换，页眉 / 页脚均无 GitHub 入口；页脚仅版权 / `footerNote` 与配置后的联系入口（RSS 入口随文章界面暂停）；首页项目区默认最多 2 个项目（`homeProjectCount: 2`，当前为 `cpp-snake-game`、`my-blog`），不要求文章条数（`homeLatestCount` 不属当前范围）；GitHub 入口仍仅 4 处（首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」，由 `hasGithub()` 控制，均 `target="_blank" rel="noopener noreferrer"`）；`ProjectCard` 整卡仍为单个 GitHub 外链（`repoUrl`），不加试玩入口或嵌套交互元素。文章列表 / 详情 / 标签 / 归档 / RSS 规范暂停（不默认恢复），`PostCard` 等为待恢复资产，不属当前实现与验收。页面清单、路由、数据与组件职责以 `docs/plan.md` v1.6（`94f7db1`）为准，视觉与版式以本规范为准；本规范不自行新增路由或依赖。

## 1. 设计方向

### 已确认方向与待定内容

- **项目定位：** **个人作品集**（个人作品集展示网页 portfolio showcase，**不是博客**）：主人定位——**汕头大学计算机科学与技术大一、往 AI 全栈方向走**的个人作品集；观众是**招聘方与同行**，**30 秒扫清「他是谁、做过什么」**（也给朋友看）。访客先知道「我是谁」，再读简短个人简介，紧接着看到作为视觉主角的 GitHub 项目并可直接点进仓库；项目区之后、页脚之前是一台内嵌复古 CRT 电视（贪吃蛇彩蛋，位于项目之后）；关于页是更完整的个人简介。文章界面与 RSS 暂停、**不默认恢复**（主人不写博客文章）。
- **品牌气质：** 编辑杂志感、纸张质感、安静但有个人判断；在暖纸 / 墨色 / 陶土红的既有色板上允许适度大胆、有记忆点（大号衬线项目编号、几何装饰线与克制的动效），兼顾轻松、亲和与一点朋友间的小趣味，不做冷峻的作品集模板，也不做通用 SaaS 页面。v1.6 的复古 CRT 电视是放在暖纸作品集末尾的一台实体物件：奶油色 / 木纹机壳与深绿荧光屏幕形成受控反差，不把全站改成霓虹街机。
- **站点与个人文案【已确认 2026-12-28】：** 站名「刘黄的作品集」；显示名「刘黄」；Hero 身份行 / 一句话简介「汕头大学计算机科学与技术大一 · 往 AI 全栈走」；`profile.bio`「汕头大学计科大一，正在把自己往 AI 全栈方向推。蓝桥杯 C/C++ 组备赛中，喜欢把学到的东西做成能跑的作品。」；`profile.focus` C++ / AI 全栈 / Agent 工程化；`doing` 备战 2027 蓝桥杯 · 迭代个人作品集；`interests` 健身 / 开源项目 / 折腾服务器；关于页 `about.md` 按 bio 扩写（写清学校专业、方向、正在做的事：蓝桥杯、作品集、AI 全栈学习；不编造经历）；项目描述 `cpp-snake-game`「C++ 贪吃蛇，数据结构课之外自己动手的第一件作品」、`my-blog`「Astro 个人作品集，部署在自己的阿里云服务器上」；页脚「© 2026 刘黄 · 个人作品集」；联系入口留空不显示（域名 + HTTPS 完成后再公开）。
- **内容主题：** 个人简介、GitHub 项目作品（严格只展示 `cpp-snake-game` 与 `my-blog` 两个项目）、正在做的事，以及首页末尾的复古 CRT 贪吃蛇小游戏。文章界面（文章列表 / 详情 / 标签 / 归档）与 RSS 暂停（不默认恢复），不属当前实现与验收；`PostCard` 等保留为待恢复资产。
- **视觉隐喻：** 一本个人作品集 / 作品目录：姓名与身份像扉页，「汕头大学计算机科学与技术大一 · 往 AI 全栈走」是扉页题记，个人简介摘要是简介页，大尺寸 ProjectCard 是作品目录主角（可配 01 / 02 编号）。目录之后是一台摆在纸面上的 70/80 年代复古 CRT 电视：奶油塑料外壳、木纹饰边、厚边圆角玻璃、天线 / 旋钮 / 扬声器 / 铭牌 / 指示灯，屏幕里是荧光绿贪吃蛇游戏——像作品集末尾的一件可玩藏品。当前页面不设文章附册；原文章分类与期号式元信息规范仅作暂停资产参考。装饰线与几何字符只承担识别与节奏，不遮挡内容。
- **主色：** 站点沿用暖白纸底与墨色正文、陶土红作为唯一主强调色；深色模式使用暖黑与浅陶土色。站点色板与 `docs/design-tokens.css` 既有 token 保持不变；本版仅在 `docs/design-tokens.css` 新增**作用域限定在 `[data-arcade="snake"]`** 的独立复古 CRT 色板、机壳色与电视动效 token，不写入 `:root` / `[data-theme]`，不污染站点浅 / 深主题（见第 2、4 节）。
- **字体：** 站点仍只使用操作系统已有的衬线、无衬线和等宽字体，不依赖外部字体服务，不添加外部图片；电视屏幕 HUD / `SNAKE // 198X` 使用既有 `--font-mono` 与系统无衬线，不下载像素 / 街机字体。
- **参考取向：** 印刷编辑物的标题层次、边注、大号页码与留白；**参考学长站（continueyn.site、qqhamburger.top）的形态：个人简介 + 项目展示，带互动感与小彩蛋——借鉴思路，不照搬其设计 / 配色 / 版式 / 素材**；电视模块参考 70 / 80 年代家用 CRT 电视与早期街机终端的实体造型（奶油塑料、木纹、旋钮、扬声器格栅、兔耳天线、厚边圆玻璃），全部用 CSS / SVG 几何重绘，不绑定某个具体网站或贴图素材。
- **域名与链接：** 暂无域名。无域名时不在页面上编造 URL；GitHub 主页、项目仓库链接只来自配置的真实地址（`SITE.profile.github`、`PROJECTS[].repoUrl`），不写死、不猜测、不补全为看似真实的链接；未配置时不渲染入口或按钮。
- **精力顺序（D12，主人 2026-12-28）：** ① 占位替换为真实简介（站名、显示名、`profile.bio`、`profile.focus`、`doing`、`interests`、`about`；文案等主人确认，不编造）② 项目卡片做精 ③ 互动与彩蛋（卡片倾斜 + 滚动入场、隐藏终端等——任务说明主人另行下发，届时再补充视觉与动效规范并实现）④ 域名 + HTTPS（主人确认域名后再动）。

### 做什么

- 用清晰的个人身份、Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）、个人简介摘要与入口，让招聘方 / 同行在 375px 首屏内快速认识刘黄，并能一步进入关于页或 GitHub 主页。
- 首页按「个人 Hero → 个人简介摘要（`profile.bio` + `profile.focus`）→ 项目（ProjectCard 网格）→ 复古 CRT 电视（贪吃蛇）」固定四块排序；项目紧跟简介，并以更大卡片、大号项目编号、陶土色细节与受控微动效保持视觉主角地位；电视位于项目之后、页脚之前，是互动收尾彩蛋，不在 375px 首屏抢主体；首页不设最近写作区，不新增路由或独立游戏页。
- 用 ProjectCard 展示真实项目：严格只包含 `cpp-snake-game` 与 `my-blog` 两个项目（不放其他项目），卡片文案与关键词按主人 2026-12-25 给定内容；整张卡片是单个 GitHub 仓库外链，点击在新标签打开仓库；缺什么字段就隐藏什么，不编造内容。
- 关于页继续承担完整个人简介、最近在做、写作与兴趣与联系入口；首页只放短简介摘要，两者分工明确不重复堆叠。
- 当前范围不实现文章列表、文章详情、标签、归档与 RSS；相关规范标为暂停（不默认恢复），`PostCard`、`FilterPills` 等保留为待恢复资产，不属当前实现与验收。
- 外链（项目卡片、GitHub 入口）统一新标签打开并带 `rel="noopener noreferrer"`，具备明确的外链语义、键盘焦点与触控命中区域，不依赖 hover。
- 沿用暖纸、墨色、陶土红与刊物式细节；所有装饰保持轻量，不增加外部字体、图片或脚本依赖。v1.6 在首页项目区之后、页脚之前新增一台纯 CSS / SVG 几何的 70 / 80 年代复古 CRT 电视：奶油色 / 木纹机壳、厚边圆玻璃、旋钮 / 按键 / 扬声器 / 天线 / 铭牌 / 指示灯 / 底座；屏幕内直接可玩 30×24 贪吃蛇，使用作用域限定的独立 CRT 色板，不污染站点主题。
- 动效仅作入场节奏与操作反馈：Hero 入场、滚动 reveal、项目卡悬停微动、外链箭头位移、主题切换过渡与装饰线 / 几何字符动效都必须克制、不阻塞阅读、不影响首屏可读性与性能；默认内容完整可见，无 JS 不丢内容，`prefers-reduced-motion: reduce` 全部关闭。电视的开机 / 穿越动效只由用户显式激活触发（约 1–1.6s、任意键 / 点击可跳过，不自动播放），待机与游戏反馈克制、无高频闪烁；遵守 reduced-motion、性能降级与第 4 节规范。

### 不做什么

- 不使用紫色渐变、玻璃拟态、荧光色随意铺满页面、随机装饰卡片或“AI 仪表盘”式组件；电视屏幕内虽用高对比 CRT 荧光色，也必须被限制在深色屏幕矩形内，不溢出到暖纸页面、导航或项目卡片。
- 不把首页做成全屏大图 Hero、头像占位大图或堆满徽章的简历墙；没有真实素材时不用插画或占位图片填空。
- 不为内容条目套独立的大色块（文章条目属暂停资产）；不以标签云、计数徽章或重复说明挤占阅读空间。
- 不用全大写字母、过度追踪字距的小型标签作为页面的主要叙述方式（电视屏幕内的短 HUD 文案 `SCORE` / `PRESS START` / `GAME OVER` 属控件 / 游戏 HUD，不用于正文或标题段落）。
- 不用颜色单独表达状态；不引入滚动劫持、视差、自动播放、连续闪烁或阻塞阅读的滚动动画；动效不做大位移、模糊、旋转弹跳或阻塞交互。电视不得自动开机 / 自动播放音频、不得高频闪烁或频闪（> 3 Hz）、不得用全屏白闪或持续 glitch；开机动画可跳过，reduced-motion 下直接跳过。
- 电视不使用外部图片 / 贴图 / 视频 / 音频文件、授权或外链字体、第三方游戏库 / 动画库 / 框架 / WebGL；不显示无功能的假按钮或可聚焦装饰旋钮，不要求投币 / 支付或外部账号；不因电视改动三项主导航、ProjectCard、`/projects/`、关于页或 404，不新增路由 / 独立游戏页 / iframe 预览，不在首屏抢占 Hero 与项目主体。
- 不编造项目仓库 URL、GitHub 用户名、项目描述、语言 / 标签、项目状态或 star / fork 等统计数字；不在项目区展示主人清单之外的项目；plan v1.5 当前项目数据没有独立状态字段，不在视觉规范中自造「开发中 / 已完成」等标签。

**取舍：** 优先保证招聘方和同行在移动端首屏快速识别个人与 GitHub 入口，其次用大卡片、编号与陶土色细节让项目成为视觉主角、个人简介清晰、加载轻量；首页末尾的复古电视作为轻量互动彩蛋位于项目之后，不改变主体层级、不阻塞首屏。个性来自刊物式编排、陶土色细节、克制的几何装饰与微动效，以及这台与暖纸形成和谐反差的奶油 / 木纹 CRT 电视；当前页面不含文章界面。

## 2. 色彩系统

色值和对应 CSS 变量均定义在 [`design-tokens.css`](./design-tokens.css)。组件应引用语义变量，不直接散落写色值。正文文字对其实际背景的对比度至少为 **4.5:1**；大字号标题至少为 **3:1**；非文本控件边界与图形至少 **3:1**。实现前应使用最终渲染值复核对比度。站点浅 / 深主题色板与既有 `--color-*` token **保持不变**；本版仅在 `docs/design-tokens.css` 新增作用域限定在 `[data-arcade="snake"]` 的独立 CRT 屏幕色板、电视硬件色板与电视动效 token，不写入 `:root` / `[data-theme]`。ProjectCard、简介标签与 GitHub 入口继续复用下表的站点语义色，不使用任何 `--arcade-*` / `--tv-*`。

| 语义 | 浅色 | 深色 | 用途 |
|---|---|---|---|
| 页面底色 `--color-bg` | `#F7F4ED` | `#1F201E` | 全局纸面 / 暖黑背景 |
| 主表面 `--color-surface` | `#FFFDFA` | `#272825` | 导航浮层、表单、ProjectCard 卡片表面 |
| 次表面 `--color-surface-muted` | `#EEEAE1` | `#30312D` | 代码块、引用、悬停底色、项目语言 / 技术标签底色 |
| 正文 `--color-text` | `#292721` | `#EEEAE3` | 正文与主要标题 |
| 次级文字 `--color-text-muted` | `#625F57` | `#B9B3A8` | 日期、说明、次级元信息、项目描述 |
| 弱化文字 `--color-text-subtle` | `#6A665D` | `#A29C91` | 非关键辅助信息；不用于小号正文 |
| 强调色 `--color-accent` | `#A44732` | `#E39A7D` | 链接、当前项、关键装饰、项目卡片悬停标题与外链箭头 |
| 强调悬停 `--color-accent-hover` | `#843925` | `#F0B098` | 链接和主要动作悬停 / 按下 |
| 强调面 `--color-accent-soft` | `#F1E2D9` | `#3A2C27` | 轻量强调底、项目卡片装饰编号底色、当前项状态（筛选胶囊属暂停文章资产） |
| 强调文字 `--color-on-accent` | `#FFFDFA` | `#211F1C` | 强调色实心按钮上的文字 |
| 边框 `--color-border` | `#D9D3C7` | `#454640` | 分隔线、输入框、ProjectCard 默认边界 |
| 强边框 `--color-border-strong` | `#AAA397` | `#706D64` | 聚焦以外需明确的边界、ProjectCard 悬停边界 |
| 焦点环 `--color-focus` | `#176B68` | `#80C8BF` | 键盘焦点；同时配合轮廓线 |
| 选中文本底色 `--color-selection` | `#E9C9B8` | `#584037` | 文本选区 |
| 代码文字 `--color-code` | `#713D2D` | `#E4A58A` | 行内代码 |
| 代码注释 `--color-code-comment` | `#625F57` | `#B9B3A8` | 代码注释 |
| 代码关键字 `--color-code-keyword` | `#7D3E76` | `#D5A5D1` | 语法高亮 |
| 代码字符串 `--color-code-string` | `#466B3E` | `#A9CB91` | 语法高亮 |
| 代码数字 `--color-code-number` | `#285C82` | `#9CC5E3` | 语法高亮 |
| 代码函数 `--color-code-function` | `#805B16` | `#E2C27B` | 语法高亮 |
| 危险提示 `--color-danger` | `#A1372E` | `#F09B91` | 错误文字与错误边界 |
| 危险底色 `--color-danger-soft` | `#F7E5E1` | `#402B29` | 错误提示区域 |

状态色仅用于相应状态，不扩展为第二套品牌强调色。项目卡片不使用彩色状态徽章；筛选胶囊当前项（属暂停文章资产，待恢复时）用 `--color-accent-soft` 底 + 强调色文字 + 边框 / `aria-current`，不只靠颜色。成功和警告状态优先用带标题的提示块表达；如实现状态提示，需同时有图标或文字说明并验证对比度。

### 复古 CRT 电视独立色板（仅首页电视模块）

以下 token **只声明在 `docs/design-tokens.css` 的 `[data-arcade="snake"]` 作用域内**，挂载于首页电视模块根节点（`<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`）；不得写入 `:root`、`[data-theme=light]`、`[data-theme=dark]` 或 `@media (prefers-color-scheme)`，也不得切换站点主题时重算。`--arcade-*` 只用于 CRT 屏幕内的画布 / HUD / 状态面板 / 屏幕内控件；`--tv-*` 只用于屏幕外的机壳、铭牌、物理感控件、底座与其焦点环。站点 `--color-*` 不进入 CRT 屏幕，`--arcade-*` / `--tv-*` 不用于页眉、导航、Hero、ProjectCard、`/projects/`、关于页、页脚或文章界面。电视为固定深 CRT 屏幕 + 固定奶油 / 木纹机壳（浅色与深色站点主题下机壳值相同；靠木纹 / 边线与投影在暖纸、暖黑上都保持可辨轮廓），不跟随站点主题反色。

**CRT 屏幕色板（`[data-arcade="snake"]` 内）**

| Token | 值 | 用途 | 对比度（对 `--arcade-bg` `#06120E` / 对 `--arcade-surface` `#0B1F18`） |
|---|---|---|---|
| `--arcade-bg` | `#06120E` | CRT 屏幕最底层、30×24 棋盘底 | — |
| `--arcade-surface` | `#0B1F18` | HUD 底条、暂停 / GAME OVER 不透明面板底 | — |
| `--arcade-surface-raised` | `#102B22` | 面板内分组、屏幕内按钮底 | — |
| `--arcade-border` | `#44826D` | 面板 / 屏幕内控件边界、HUD 分隔线 | 4.23 / 3.81（对 raised 3.35） |
| `--arcade-grid` | `#3A7460` | 30×24 棋盘 1px 网格线、屏幕内框线 | 3.50（对 surface 3.14） |
| `--arcade-text` | `#DDFBEA` | HUD 主要文字、状态正文、得分 / 最高分数字 | 17.32 / 15.58 |
| `--arcade-text-muted` | `#9ACBB4` | 次级说明、按键提示、装饰标签 | 10.52 / 9.46 |
| `--arcade-primary` | `#6FF2B6` | 主要动作、屏幕内控件强调色、蛇身周边点缀 | 13.68 / 12.30 |
| `--arcade-primary-strong` | `#B9FFD9` | 标题 / 开机白线、得分脉冲高亮、关键数字 | 16.69 / 15.01 |
| `--arcade-on-primary` | `#04130D` | 强调色实心按钮 / 食物上的深色文字或眼睛 | 对 primary 13.63（对 food 10.79） |
| `--arcade-snake` | `#72F0B4` | 蛇身圆角分段 | 13.48 / 12.13 |
| `--arcade-snake-head` | `#E8FFF2` | 蛇头与高光；眼睛用 `--arcade-bg` / `--arcade-on-primary` | 18.19 / 16.36 |
| `--arcade-food` | `#FFB454` | 食物（菱形 / 像素星形），非仅靠绿 / 琥珀色区分 | 10.82 / 9.73 |
| `--arcade-danger` | `#FF8C7A` | `GAME OVER` 标题与危险状态文字（必配文字，不只靠颜色） | 8.44 / 7.59 |
| `--arcade-focus` | `#FFE08A` | 屏幕内键盘焦点环（2px 实线 + 3px 外偏移） | 14.79 / 13.31 |
| `--arcade-overlay` | `rgb(6 18 14 / 86%)` | 暂停 / 结束状态的屏幕遮罩；面板本体用不透明 `--arcade-surface` | —（仅遮罩，文字不在半透明层上承载） |
| `--arcade-glow` | `rgb(111 242 182 / 24%)` | 蛇头 / 食物周围可选静态或慢速发光（纯装饰） | — |
| `--arcade-scanline` | `rgb(223 251 234 / 7%)` | 固定扫描线叠加 / 暗角装饰（≤ 7% 不透明度，`pointer-events: none`） | — |

**电视硬件色板（同一 `[data-arcade="snake"]` 作用域内）**

| Token | 值 | 用途 | 对比度 / 备注 |
|---|---|---|---|
| `--tv-shell` | `#E8D8B8` | 奶油色机壳正面 | 与暖黑 `#1F201E` 11.64:1（深色模式轮廓） |
| `--tv-shell-light` | `#F5EAD4` | 机壳高光、铭牌底 | 优先承载深色标签 |
| `--tv-shell-edge` | `#C2B08D` | 机壳倒角 / 接缝阴影 | 仅装饰 / 分面；不承载小号正文 |
| `--tv-wood` | `#8A5A36` | 木纹外框、底座主色 | 与暖纸 `#F7F4ED` 5.32:1 |
| `--tv-wood-light` | `#A9754B` | 木纹浅纹（CSS 渐变 / SVG 几何） | 装饰 |
| `--tv-wood-dark` | `#5C3A22` | 木纹深纹、机壳外描边、接缝 | 与暖纸 9.18:1（浅色模式轮廓） |
| `--tv-metal` | `#B8AD95` | 旋钮环、扬声器格栅、天线杆 / 铭牌金属边 | 装饰；其上文字用 `--tv-ink`（6.20:1） |
| `--tv-ink` | `#3A2C1C` | 机壳 / 铭牌 / 金属上的标签与铭文 | 对 shell 9.60:1、对 shell-light 11.31:1、对 metal 6.20:1 |
| `--tv-ink-muted` | `#6B5A43` | 机壳上的次级丝印 / 刻度文字 | 仅放在 `--tv-shell`（4.72:1）/ `--tv-shell-light`（5.56:1），不放 `--tv-shell-edge` |
| `--tv-focus` | `#0E4E46` | 机壳 / 屏幕外控件的键盘焦点环 | 对 shell 6.80:1；屏幕内控件改用 `--arcade-focus` |
| `--tv-led` | `#C94F2E` | 电源指示灯亮起（同时必须有状态文字 / 屏显，不只靠灯色） | 对 shell 3.22:1 |
| `--tv-led-off` | `#827358` | 电源指示灯熄灭 | 对 shell 3.29:1 |
| `--tv-shadow` | `0 20px 44px rgb(32 24 14 / 22%)` | 电视落在暖纸上的静态投影（不改用大阴影，不动画） | 与木纹外描边 / 底座共同定义轮廓，不只靠阴影 |

**隔离与使用规则：**

- 所有游戏 / 机壳颜色只经 `--arcade-*` / `--tv-*` 引用；站点 `--color-*` 不用于 CRT 屏幕内部，电视 token 不用于站点其他组件。`docs/design-tokens.css` 中电视作用域不覆盖 `:root` 或主题变量。
- CRT 屏幕内固定 `color-scheme: dark`；站点切到浅色或深色时屏幕颜色、对比关系与 `[data-theme]` 无关。站点主题切换仍作用于页面纸面与其余组件，不影响正在进行的游戏状态。
- 状态（待机 / 开机 / 就绪 / 进行中 / 暂停 / 结束、开机指示灯、得分变化）必须同时用文字或形状表达，不只用颜色；红 / 绿 / 琥珀色不单独承载语义。
- 以上对比度为设计阶段按最终色值计算（正文 ≥ 4.5:1、大字 / 非文本 ≥ 3:1）；实现后仍以最终渲染值复核，`--arcade-overlay` 上的文字不得直接压在半透明遮罩与高频图案上。
- `--arcade-*` / `--tv-*` 不引入任何外部图片、纹理或字体：雪花、木纹、格栅、扫描线、发光均以 CSS 渐变 / 几何或内联 SVG 绘制。

## 3. 字体与字号

不下载或请求第三方字体。以下均为常见系统字体；如操作系统没有首选字体，按栈内顺序回退。

| Token | 字体栈 | 用途 |
|---|---|---|
| `--font-serif` | `Iowan Old Style, "Palatino Linotype", "Book Antiqua", "Noto Serif", "Songti SC", SimSun, serif` | 站名、页面标题、首页姓名、项目名、引用（文章标题属暂停资产） |
| `--font-sans` | `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", "PingFang SC", "Microsoft YaHei", sans-serif` | 正文 UI、导航、说明、中文正文、按钮 |
| `--font-mono` | `ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", "Noto Sans Mono", monospace` | 行内代码、代码块、项目语言 / 技术标签（可选） |

中文正文字体会自然回退到系统中文字体；衬线标题优先使用系统自带衬线字形。不得用外链字体阻塞首屏。

| 层级 | Token / CSS 字号 | 字重 | 行高 | 建议用途 |
|---|---:|---:|---:|---|
| 展示标题 | `--text-display` / `clamp(2.5rem, 5vw, 4rem)` | 600 | 1.12 | 首页个人姓名（Hero `h1`）；375px 仍保持可读，长姓名允许换行 |
| 页面标题 | `--text-h1` / `2.5rem` | 600 | 1.2 | 项目页、关于页标题（文章列表、归档页标题属暂停资产） |
| 文章标题（暂停资产） | `--text-article-title` / `clamp(2rem, 4vw, 3.25rem)` | 600 | 1.18 | 文章详情标题参考，保持阅读舒适但不再放大装饰 |
| 二级标题 | `--text-h2` / `1.75rem` | 600 | 1.3 | 首页分区（简介 / 项目）、ProjectCard 项目名（桌面）、关于页分区（文章小节属暂停资产） |
| 三级标题 | `--text-h3` / `1.375rem` | 600 | 1.35 | ProjectCard 项目名（375px 可降到此规格；`/projects/` 语义为 `h2` 但视觉可同规格）、关于页三级小标题（文章子节与首页最近写作标题属暂停资产） |
| 正文 | `--text-body` / `1.125rem` | 400 | 1.8 | 关于页长文正文与文章正文（暂停资产）；窄屏保持不小于此值 |
| 列表摘要 | `--text-summary` / `1rem` | 400 | 1.7 | 卡片摘要、个人简介摘要段落、关于页说明 |
| UI 正文 | `--text-ui` / `0.9375rem` | 450 | 1.5 | 导航、按钮、ProjectCard 描述与操作提示、一般控件 |
| 小号元信息 | `--text-meta` / `0.8125rem` | 500 | 1.5 | 项目语言 / 标签、简介关注方向、次级元信息（日期、类型属暂停文章资产）；不能承担唯一关键信息 |
| 代码 | `--text-code` / `0.875rem` | 400 | 1.65 | 代码块与行内代码 |

标题使用 `--font-serif`，正文与控件使用 `--font-sans`。Hero 上方身份行（`profile.headline`，当前「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）使用 `--text-ui`（字重 500，可配等宽 / 小型元信息感），与陶土色短竖线或小圆点组成扉页题记，**不替代 `h1` 姓名**。首页姓名使用展示标题但左对齐、按容器定宽，不做超大居中字；ProjectCard 项目名使用衬线（桌面 `--text-h2`，375px 可降至 `--text-h3`，视觉明显大于次级说明文字），长英文名允许自然换行并设置 `overflow-wrap: anywhere`；卡片装饰编号 `01` / `02` 可用大号衬线或等宽数字（`--text-display` 级别、低透明度 / 描边 / 陶土色），`aria-hidden="true"` 纯装饰。个人简介摘要使用 `--text-summary`，正文不使用负字距；中文阅读区使用指定最大宽度。

电视模块字体：机壳 / 屏幕内短标签（`SNAKE // 198X`、`SCORE`、`HI-SCORE`、`PRESS START`、`PAUSED`、`GAME OVER`、`TIMEWARP`、`INSERT COIN`、年份数字）使用系统等宽 `--font-mono` 与小号 `--text-meta` / `--text-ui`（375px 屏幕内不低于 `0.75rem` / 12px，数字用等宽 / `font-variant-numeric: tabular-nums` 防跳动），中文说明、玩法文字与屏幕外控件使用 `--font-sans`；`SNAKE // 198X` 可用 `--text-ui` 加适度字距作屏幕标题，不下载像素 / 街机字体，不用全大写长句；09 / 05 等小节标题、分区标题仍用站点 `--font-serif` / `--font-sans` 规范。

## 4. 尺度与视觉基础

### 间距

采用 4px 基础节奏，间距变量：`--space-1: 4px`、`--space-2: 8px`、`--space-3: 12px`、`--space-4: 16px`、`--space-6: 24px`、`--space-8: 32px`、`--space-12: 48px`、`--space-16: 64px`、`--space-20: 80px`。组件内优先用 8/16/24px；页面主要分区用 48/64/80px。375px 首页 Hero 的上下留白收紧到 24–32px，确保首屏优先容纳身份、简介与入口。

### 栅格与容器

- 页面最大容器：`--layout-max: 1152px`；桌面两侧自动留白。
- 主阅读栏：`--reading-max: 672px`；个人简介摘要、关于页长文与长内容不超过此宽度（文章正文属暂停资产）。首页 Hero 文案同样控制在 672px 内，避免超长行。
- 页面边距：桌面 `--page-gutter: 40px`，平板 `32px`，手机 `20px`。
- 桌面使用 12 列概念网格、列间距 `24px`。ProjectCard 网格按第 6 / 7 节使用各自栏宽；文章详情目录属暂停资产，不计入当前布局。
- ProjectCard 使用规则网格（见第 6 节），不使用瀑布流或错落拼贴；文章列表（暂停资产）原为单列编辑式条目，不属当前布局。
- 本版不新增间距、布局或断点 token；ProjectCard 网格复用现有变量与断点。电视外壳几何（粗边框、旋钮、扬声器格栅、天线、底座）使用组件内相对尺寸 / `clamp()` 与现有间距变量派生，不新增通用布局 token。

### 圆角、边框与阴影

- 圆角：`--radius-sm: 2px`（细微控件）、`--radius-md: 6px`（按钮、代码块、ProjectCard 卡片）、`--radius-lg: 12px`（少量浮层）；标签为 `--radius-pill: 999px`。电视的厚边圆 CRT、奶油机壳与独立按钮可在组件内使用更圆润的局部几何（约 16–36px 的屏幕 / 机壳圆角，由相对尺寸派生），不新增全局圆角 token。
- 边框宽度：默认 `1px`；焦点轮廓 `2px`，外偏移 `3px`；电视木纹外框 / CRT 内框可加厚至几何装饰级，但控件焦点环与可点边界仍保持清晰。
- 阴影仅用于浮层：`--shadow-popover: 0 8px 24px rgb(41 39 33 / 10%)`。深色主题对应 `0 8px 24px rgb(0 0 0 / 28%)`。ProjectCard 与内容分区使用边框、轻微位移与陶土色细节表达层次，不靠阴影堆叠；不改用大阴影。电视模块仅使用作用域限定的静态 `--tv-shadow` 落在纸面，不随动效变化，也不用于站点其他卡片。

### 动效与渐进增强

站点既有动效 token（v1.5）保持不变；v1.6 在 `docs/design-tokens.css` 的动效区新增仅首页电视使用的 `--motion-tv-*` / `--ease-tv-step` token，并新增作用域限定在 `[data-arcade="snake"]` 的色板（见第 2 节）。动效让作品集有节奏与记忆点，电视提供克制的开机穿越与游戏反馈，但必须服从阅读、可访问性与性能：**内容默认可见，动效只是增强，不是显示前提**；电视开机只在用户显式激活后播放一次，绝不自动播放。

| 动效 Token | 值 | 用途 |
|---|---|---|
| `--motion-fast` | `140ms` | 外链箭头位移、颜色 / 边框微反馈 |
| `--motion-normal` | `200ms` | ProjectCard 悬停微动、主题切换过渡 |
| `--motion-enter` | `480ms` | Hero 入场单项时长 |
| `--motion-reveal` | `560ms` | 滚动 reveal（简介 / 项目） |
| `--motion-stagger` | `70ms` | Hero 各项、项目卡片之间的入场 / reveal 延迟步进 |
| `--motion-line` | `520ms` | 装饰短线展开、几何线条绘制 |
| `--motion-ambient` | `12s` | 纯装饰几何字符的极慢环境浮动（可选） |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | 状态变化、主题过渡、悬停微动 |
| `--ease-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero 入场、滚动 reveal、装饰线展开 |
| `--motion-reveal-offset` | `16px` | reveal / 入场的垂直位移距离 |
| `--motion-card-lift` | `-3px` | ProjectCard hover 上移距离 |
| `--motion-arrow-shift` | `3px` | 外链箭头 `↗` hover / focus 位移距离 |

**电视 / 贪吃蛇新增动效 token（仅 `[data-arcade="snake"]` 作用域内使用；站点动效不变）**

| 动效 Token | 值 | 用途 |
|---|---|---|
| `--motion-tv-boot` | `1360ms` | 开机穿越总时长上限 / 时间线总长（约 1.36s，位于 1–1.6s 要求内） |
| `--motion-tv-line` | `240ms` | 阶段 1：CRT 白线横向展开 |
| `--motion-tv-static` | `320ms` | 阶段 2：雪花噪点 / 频道切换（steps 分帧） |
| `--motion-tv-year` | `380ms` | 阶段 3：年代数字滚动 / `TIMEWARP` 字样 |
| `--motion-tv-aberration` | `240ms` | 阶段 4：轻色差 + 单次扫描带 |
| `--motion-tv-screen-on` | `180ms` | 阶段 5：亮屏 / 进入可玩界面 |
| `--motion-tv-pulse` | `1200ms` | 食物慢速脉冲（0.83 Hz，非闪烁） |
| `--motion-tv-score` | `280ms` | 得分单次脉冲 |
| `--motion-tv-glitch` | `420ms` | GAME OVER 单次克制 glitch（不循环） |
| `--motion-tv-glitch-shift` | `2px` | glitch / 轻色差最大位移幅度 |
| `--ease-tv-step` | `steps(2, end)` | 雪花 / 频道切换 / 一次性 glitch 的分帧缓动；其余沿用 `--ease-standard` / `--ease-enter` |

各阶段时长之和 `240 + 320 + 380 + 240 + 180 = 1360ms`；不额外叠加超过 `--motion-tv-boot` 的延迟。

#### 动效总则

- **克制、不阻塞：** 动效只用于入场节奏、层级引导与操作反馈；不延迟内容可读、不遮挡正文与导航、不劫持滚动、不自动播放媒体、不做全屏遮罩 / 模糊 / 旋转弹跳。首屏文案与入口在动效期间始终可点、可读屏。电视开机 / 穿越只在用户点击 / 键盘 / 触屏显式激活电视控件后播放一次，限电视屏幕区域，不覆盖页面或滚动；任意键 / 点击 / 触摸可立即跳过（`Tab`、系统组合键与浏览器快捷键不被拦截 / 不算跳过），跳过直接进入可玩状态；不自动开机、不在滚动进入视口时播放。
- **性能友好：** 几乎只动画 `transform` 与 `opacity`（辅以 `color` / `background-color` / `border-color`）；不动画 `width`、`height`、`top`、`left`、`box-shadow`，不使用重 `filter` / `blur`；`will-change` 仅在确有需要时短暂使用；不引入第三方动效库；字体、图片仍为零外部请求。电视的开机叠层仅动画屏幕内的 `transform` / `opacity`；木纹、扬声器格栅、天线、底座为静态 CSS / 内联 SVG 几何；不使用会随每帧重绘的大面积 `filter` / `drop-shadow` / 背景模糊。
- **默认可见（无 JS 完整可见）：** 所有内容在基础 CSS 中默认可见，不以「先隐藏、等 JS 显示」作为初始状态。滚动 reveal 仅用纯 CSS 滚动驱动动画（`animation-timeline: view()`）并在 `@supports` + `prefers-reduced-motion: no-preference` 内渐进启用；不支持的浏览器、禁用动画或脚本环境直接显示完整内容。本规范不要求新增 `IntersectionObserver` / 滚动监听脚本，Hero 入场为纯 CSS `@keyframes`；客户端 JS 按 `docs/plan.md` v1.6（`94f7db1`）控制总量（主题切换 + 可选轻量原生动效脚本 + `src/scripts/snake-tv.ts`；**不新增第三方库**；首页总 JS ≤ 25 KB gzip（含 TV 脚本），`/projects/`、`/about/` 仍 ≤ 10 KB gzip），任何增强状态（例如 `html.has-motion`）若启用，必须在增强脚本失败时保持 / 恢复全部可见，且无 JS 时完全不受影响。电视模块在无 JS / 脚本未初始化时于屏幕内显示「开启 JavaScript 可玩贪吃蛇」及完整玩法文字，不隐藏、不空白，也不影响站点其他链接与主题切换。
- **首屏可读性与性能：** Hero 入场仅作用于 Hero 内容元素，首帧即开始，单项 `--motion-enter`（480ms）、总时长（含 stagger）不超过约 700ms；不使用大于 `--motion-reveal-offset` 的位移；不改变布局尺寸，CLS 保持 0，不阻塞 LCP；动效开始前不显示大面积空白。主题初始化仍先于首屏绘制，主题切换过渡不得造成颜色闪烁或布局跳动。电视位于项目区之后、页脚之前，**不在首屏，不参与首屏入场，不阻塞 LCP / 首屏绘制**；其外壳与静态待机屏幕只用 HTML / CSS / SVG 占位（固定 `aspect-ratio` 预留高度，CLS 为 0），游戏脚本与 Canvas 仅在用户激活电视后按需初始化 / 绘制，开机全部动效不早于激活事件。
- **减少动效：** `prefers-reduced-motion: reduce` 时，`docs/design-tokens.css` 将全部动效时长（含 `--motion-tv-*`）与位移 / 幅度 token（含 `--motion-tv-glitch-shift`）归零，组件同时显式关闭非必要 `animation` / `transition`（不能只依赖 0ms token：无限循环类动画必须 `animation: none`，否则 0ms 会变成高频循环），取消平滑滚动；reveal / 入场直接呈现最终状态，装饰几何字符静止。电视直接显示静态待机 / 就绪界面，激活后直接进入可玩状态，不播放白线 / 雪花 / 年份滚动 / 色差扫描 / 亮屏，不播放食物脉冲 / 得分脉冲 / GAME OVER glitch；屏幕保持静态可见与可玩，不隐藏任何内容。
- **降级顺序：** 无 JS → 全部内容可见（CSS 入场若支持仍可播放，但不依赖 JS）；电视显示「开启 JavaScript 可玩贪吃蛇」与完整玩法、控制说明，按钮不假装可用；无滚动驱动支持 → 区块静态完整显示；减少动效 → 零动画零位移，电视跳过开机直接待机 / 可玩，无闪烁无 glitch；不支持 `transform` / 动画 → 最终视觉不变；无 Canvas / 初始化失败 → 屏幕显示文字降级（如「电视暂时没有信号」/ 开启 JS 提示）且站点其余部分不受影响。
- **无高频闪烁（全站约束）：** 不做每秒超过 3 次的闪烁、全屏黑白反转、持续频闪或循环 glitch；电视食物脉冲仅 0.83 Hz 的缓慢亮度 / 缩放变化且只作用于食物小图形；得分脉冲单次 280ms；GAME OVER glitch 单次 420ms（最多 2–3 次 1–2px 位移 / 分帧，面板始终可读，不循环、不全屏反色）；雪花 / 频道切换只在开机 ≤ 320ms 内以 `steps(2, end)` 最多 2 次分帧，且非高对比全屏闪白；静态扫描线为固定低透明度叠层，不作动态频闪。
- **电视游戏性能与低性能降级：** 游戏以 **原生 Canvas 2D + CSS** 实现，无第三方库、无 WebGL、无外部纹理 / 字体 / 音频文件；只绘制 30×24 逻辑格，设备像素比上限 2x（低性能设备可 1x），每 tick 重绘一格 / 状态变化而非空转 60fps；待机、暂停、GAME OVER、页面不可见（`visibilitychange`）或电视滚出视口时停止循环 / 不绘制（可用 IntersectionObserver，不支持时至少按可见性 / 暂停状态停）；`prefers-reduced-motion` 取消所有脉冲 / glitch；若帧耗时过高，先关闭可选 `--arcade-glow`、色差与食物脉冲，保留文字、网格、蛇 / 食物形状与玩法可辨；任何可选装饰失效不影响可玩性、状态文字或对比度。

#### 具体动效规范

| 场景 | 触发 | 表现 | 时长 / 缓动 | 降级与边界 |
|---|---|---|---|---|
| **Hero 入场** | 首屏加载 | 首页 Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）→ 姓名 `h1` → 入口按钮依次淡入并轻微上移（`--motion-reveal-offset` → 0），每项间隔 `--motion-stagger`；不逐字跳动、不缩放 | 单项 `--motion-enter` / `--ease-enter`，`animation-fill-mode: both`，总时长 ≤ ~700ms | 纯 CSS；无 JS 仍可见；减少动效直接显示；不阻塞点击与读屏；顶部页眉不参与入场以免导航闪烁；不使用全屏遮罩 |
| **滚动 reveal** | 区块进入视口（纯 CSS `view()` 时间线；`animation-range` 覆盖进入区间） | 首屏之后的分区（个人简介摘要、项目标题 / 卡片）由下向上 `--motion-reveal-offset` → 0 并淡入；同一组卡片按 `--motion-stagger` 依次进入；只做一次，不随滚动反复播放 | `--motion-reveal` / `--ease-enter` | 仅 `@supports (animation-timeline: view())` 且 `prefers-reduced-motion: no-preference` 时启用；基础状态为完全可见；不用于文章正文（暂停资产）段落逐段出现，不劫持滚动；无 JS 依赖 |
| **项目卡悬停微动** | 指针悬停 / 键盘 `:focus-visible`（焦点只用边框 / 焦点环反馈，不依赖位移） | 整张 ProjectCard 上移 `--motion-card-lift`（-3px），边框加深为 `--color-border-strong`（可叠陶土色顶线 / 角标），项目名变 `--color-accent` 并加下划线，底部箭头按箭头规则位移；按下时回到 0 并加深文字色；不缩放、不旋转、不弹跳、无大阴影 | `--motion-normal` / `--ease-standard`，只过渡 `transform` / 颜色 / 边框色 | 触摸设备无 hover 也信息完整；减少动效时取消位移与过渡；焦点环不被裁切；卡片内无嵌套交互元素 |
| **外链箭头位移** | 外链链接 / ProjectCard 的 hover、`:focus-visible`、active | 可见 `↗`（`aria-hidden="true"`）向右上位移 `--motion-arrow-shift`（`translate(3px, -3px)`）；箭头位移不改变布局占位，链接文字下划线不消失；卡片内与首页 Hero、首页项目区 / `/projects/`、关于页页首的 GitHub 外链一致 | `--motion-fast` / `--ease-standard` | `transform` 实现，避免重排；减少动效时箭头静止；箭头本身不是唯一的外链提示（仍需文字 / 可访问名称说明新标签打开） |
| **主题切换过渡** | 用户点击主题切换按钮 / 切换 `data-theme` | 页面底色、表面、正文、次级文字、边框与卡片表面的 `color` / `background-color` / `border-color` 在 `--motion-normal` 内平滑过渡；不移动、不闪烁、不延迟新主题生效；首屏主题初始化脚本仍在绘制前应用，无渐变闪白 | `--motion-normal` / `--ease-standard` | 不用 `*` 通配过渡，只列关键表面与文字元素；减少动效时 0ms 即时切换；无 JS 时按钮隐藏并跟随系统（见第 9 节） |
| **装饰线与几何字符动效** | 区块进入 / 卡片悬停 / 常驻环境（可选） | ① 分区标题旁 24px 陶土色短线在 reveal 时从左向右展开（`scaleX(0.2)` → 1，`transform-origin: left`）；② 项目卡片的装饰编号 `01` / `02`、大号几何字符（如 `+`、`○`、`↗`、斜线，纯 CSS 文本 / 边框，不用图片）可随悬停轻微平移或颜色加深；③ 背景 / 页角的低透明度几何字符可做极慢环境浮动（±4px / ±3°，`--motion-ambient` alternate infinite），`aria-hidden="true"`、`pointer-events: none`，始终位于内容之下 | 线条展开 `--motion-line` / `--ease-enter`；悬停微动 `--motion-normal`；环境浮动 `--motion-ambient` / `linear` | 纯装饰、不承载信息；不得遮挡或干扰文字对比度，不覆盖导航 / 按钮 / 表单，不放在文章正文阅读区（文章正文属暂停资产）；375px 首屏若拥挤可完全隐藏背景字符；减少动效时全部静止；不做频闪（≤ 3 Hz）或持续高频循环 |
| **电视开机 / 穿越进入** | 用户点击 / 触摸电视屏幕的 `PRESS START` 原生按钮或按 Enter / Space 激活电源后**单次**触发；不在页面加载、滚动进入视口、hover 时触发 | 仅作用于 CRT 屏幕内，按顺序播放：① **白线展开**：屏幕中心 2px `--arcade-primary-strong` 水平线 `scaleX(0→1)` 展开；② **雪花 / 频道切换**：低透明度 CSS 雪花纹 + 水平撕裂条，`steps` 分帧至多 2–3 帧，不做全屏高对比闪白；③ **年代数字 / TIMEWARP**：等宽 `tabular-nums` 年份快速滚动至 `198X`，显示 `TIMEWARP` 小字（`aria-hidden="true"` 装饰，不播报每个数字）；④ **轻色差扫描**：标题 / 边线 1–2px 红青错位 + 一条扫描带自上而下扫过一次（不用全屏 `filter`）；⑤ **亮屏**：屏幕 `opacity` / 亮度提升，进入就绪可玩画面（`SNAKE // 198X`、`SCORE` / `HI-SCORE`、棋盘与蛇 / 食物） | 总长 `--motion-tv-boot`（1360ms，满足 1–1.6s）：阶段依次 `--motion-tv-line` 240ms `--ease-standard` → `--motion-tv-static` 320ms `--ease-tv-step` → `--motion-tv-year` 380ms `--ease-standard` → `--motion-tv-aberration` 240ms `--ease-standard` → `--motion-tv-screen-on` 180ms `--ease-enter`；一次性、不循环 | 任意键 / 点击 / 触摸立即跳到第 5 阶段后的就绪可玩状态（`prefers-reduced-motion: reduce` 时直接显示就绪状态，跳过全部阶段）；`Tab` / 系统快捷键不拦截；不在页面加载 / 滚动时播放；不阻断其他页面交互、不遮挡导航、不劫持滚动；`aria-live` 只播报「正在开机」→「已开机，按方向键或 WASD 开始」，不逐帧播报 |
| **电视食物脉冲** | 游戏中食物存在期间；待机 / 暂停 / GAME OVER / 页面隐藏 / 减少动效时停 | 只作用于单个食物图形（琥珀色菱形 / 像素星）：`scale(1 ↔ 1.06)` + 光晕 / 亮度轻微呼吸（`--arcade-glow` 辅助），不做整屏亮度变化、不闪白；轮廓在缩放最小时仍清晰 | `--motion-tv-pulse`（1200ms，约 0.83 Hz）`alternate` + `ease-in-out` | `prefers-reduced-motion: reduce` 时 `animation: none`（静态食物保持形状 + 位置 + 颜色）；低性能降级先停脉冲；不依靠脉冲表达食物位置 / 可吃性；不是闪烁（< 1 Hz） |
| **电视得分脉冲** | 吃到食物、SCORE 增加的瞬间（以及 HI-SCORE 被刷新时） | `SCORE`（及可选的 `HI-SCORE`）数字轻微放大 `scale(1→1.08→1)` / 颜色闪到 `--arcade-primary-strong` 后回落，盒子尺寸与基线不变；不做重复跳动或闪屏；同步更新 DOM 数字，供读屏读取 | `--motion-tv-score`（280ms）/ `--ease-standard`，单次；不循环 | 减少动效时无缩放 / 颜色闪动，仅静默更新数字；数字等宽避免水平跳动；不用颜色唯一提示（分数数字本身 + 状态文本）；不会阻塞输入 |
| **电视 GAME OVER 一次性 glitch** | 撞墙 / 撞到自己进入结束状态时一次；不循环、不在重开时重复闪烁 | 屏幕内结束面板（`--arcade-surface` 不透明底）：`GAME OVER`（`--arcade-danger` + 文字 / 暂停式图形）与最终 `SCORE` / `HI-SCORE`；对标题 / 面板边线做一次 1–2px 水平错位 + 极轻 RGB 分色（≤ `--motion-tv-glitch-shift`），至多 2–3 个分帧后立刻静止；面板文字全程可读，不变暗到不可读、不做全屏反色 / 白闪；随后提供 `R` / 重新开始按钮 | `--motion-tv-glitch`（420ms）/ `--ease-tv-step`，单次；之后保持静止，直到用户重开 | 减少动效时完全跳过 glitch，直接显示结束面板与可访问状态播报；不自动重开；不靠颜色表达失败（文字 + 形状 + 面板）；低性能降级可完全禁用错位 / 分色，仅保留面板出现（或立即出现）；无高频循环 |

## 5. 页面布局与线框

页面清单、路由、导航与首页区块顺序以 `docs/plan.md` v1.6（`94f7db1`）为准（v1.5 个人作品集基线 + v1.6 首页电视补充，见 §13）：当前页面仍仅首页、项目页 `/projects/`、关于页 `/about/` 与 404，不新增路由 / 独立游戏页 / iframe；主导航仍 3 项「首页 / 项目 / 关于」+ 主题切换；首页固定四块「Hero → 个人简介摘要 → 项目 → 复古 CRT 电视（贪吃蛇）」；无文章界面，文章列表 / 详情 / 标签 / 归档与 RSS 规范暂停（不默认恢复），不属当前实现与验收。

### 全站框架

```text
┌────────────────────── 页面容器 1152px ──────────────────────┐
│  [M·] 刘黄的作品集        首页 项目 关于  ◐                     │
│  ─────────────────────────────────────────────────────────── │
│                                                              │
│                      当前页面内容                            │
│                                                              │
│  ─────────────────────────────────────────────────────────── │
│  © 2026 刘黄 · 个人作品集            联系方式（配置后）   │
└──────────────────────────────────────────────────────────────┘
```

- 主导航按 plan v1.5 的 `SITE.nav` 渲染 3 项：**首页 `/`、项目 `/projects/`、关于 `/about/`**。当前项映射：`/projects/*` 归属「项目」，`/about/*` 归属「关于」，`/` 归属「首页」；当前项用 `aria-current="page"`。页眉右侧只有主题切换按钮，不设 GitHub 入口；无「文章」导航项。
- **GitHub 入口（仅 4 处）：** 按 plan v1.5，GitHub 入口只出现在首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」；均由 `SITE.profile.github` 与 `hasGithub()` 控制，未配置时整项隐藏，均 `target="_blank" rel="noopener noreferrer"`。页眉导航仅「首页 / 项目 / 关于」+ 主题切换，页脚仅版权 / `footerNote` 与配置后的联系入口（RSS 随文章界面暂停）；导航与页脚不设 GitHub 入口。
- 页脚左侧版权年份区间与 `footerNote`、右侧入口顺序与空值隐藏见第 6 节页脚规范；全站不展示未配置的入口。

### 首页

```text
[页眉导航]
┌──────────────── 主内容：Hero 最大 672px ────────────────┐
│ [M] 刘黄的作品集（小行，SITE.title，不是 h1）                │
│ 汕头大学计算机科学与技术大一 · 往 AI 全栈走（Hero 上方身份行 = profile.headline）│
│ 刘黄（profile.name，h1）                                 │
│ [关于我 →]  [GitHub 主页 ↗]  联系（配置后显示）          │
└─────────────────────────────────────────────────────────┘

简介                                      更多 →
profile.bio 第 1 段……（占位，最大 672px）
profile.bio 第 2 段……（占位，可多段）
[关注方向 / 技能标签（不可点击，占位，可为空）]

项目            查看全部项目 →    在 GitHub 看全部项目 ↗
┌───────────────────────────┐ ┌───────────────────────────┐
│ 01                        │ │ 02                        │
│ cpp-snake-game            │ │ my-blog                   │
│ C++ 初学者的首个图形化项目：│ │ 这个作品集 / 博客本身：      │
│ 用 EasyX 在 Windows 上实现 │ │ Astro 7 静态站，Markdown 写作、│
│ 的经典贪吃蛇，记录踩坑与  │ │ 原生 CSS + 设计 token、深色模式│
│ bug 修复                   │ │ 与 RSS。                    │
│ C++ · EasyX · 贪吃蛇 · …   │ │ Astro 7 · Markdown · …    │
│ 在 GitHub 查看 ↗           │ │ 在 GitHub 查看 ↗          │
└───────────────────────────┘ └───────────────────────────┘

复古电视机 · 贪吃蛇
一台放在作品集末尾的复古电视，屏幕里可以直接玩。
        ┌──────────── 复古 CRT 电视（居中，最大约 720px）────────────┐
        │            （兔耳天线 / 木纹顶边 / 奶油色机壳）              │
        │   ┌────────────────── CRT 屏幕 ──────────────────┐          │
        │   │ SNAKE // 198X        SCORE 0000  HI-SCORE 0000│          │
        │   │ ┌───────────────────────────────────────────┐ │          │
        │   │ │  30×24 网格：蛇头 / 圆角分段蛇身 / 食物      │ │          │
        │   │ │  待机雪花 + 点击开机 / PRESS START          │ │          │
        │   │ │  （可选 INSERT COIN；暂停 / GAME OVER 面板）│ │          │
        │   │ └───────────────────────────────────────────┘ │          │
        │   └───────────────────────────────────────────────┘          │
        │   扬声器格栅 · 旋钮 · 指示灯 · 铭牌（装饰 / 真实电源 / 静音键） │
        │   木纹底座 / 脚垫 · 静态投影                                 │
        └──────────────────────────────────────────────────────────────┘
         [触屏方向键（≥44px，不遮屏幕）]  [暂停] [重新开始] [声音：关]
         键盘：WASD / 方向键移动 · P 或 Space 暂停 · R 重开 · Enter / Space 开机
[页脚]
```

- **区块顺序：** 固定为四块「个人 Hero → 个人简介摘要 → 项目 → 复古 CRT 电视（贪吃蛇）」，页脚紧随电视之后；首页完全移除「最近写作」区，不设文章或标签区，不要求文章条数（`homeLatestCount` 不属当前范围；`homeTopicCount` 已移除）。项目区仍是页面视觉主角（大卡片、大号项目编号、陶土色细节、受控动效）；电视是项目区之后的互动彩蛋 / 收尾，不进入 375px 首屏、不与项目卡片抢视觉重心。文章列表 / 详情 / 标签 / 归档与 RSS 暂停（不默认恢复），不属当前实现与验收。
- **个人 Hero**（`ProfileHero`）：
  - 顶部小行：站点标记 + 站名 `SITE.title`（不是 `h1`，`--text-meta` / UI 次级层级）。
  - **Hero 上方身份行：** 顶部小行下方、`h1` 上方显示 `SITE.profile.headline`（当前「**汕头大学计算机科学与技术大一 · 往 AI 全栈走**」，2026 届，数学与计算机专业；由主人确认）。`profile.headline` 就是身份 / 一句话简介，Hero 上方身份行直接渲染该既有字段，不新增额外字段；`--text-ui` 字重 500，配陶土色短竖线 / 小圆点或几何记号，形成扉页题记；不使用图片，不替代 `h1`，375px 首屏必须可见。
  - `h1`：`SITE.profile.name`（「刘黄」为占位），使用衬线展示标题 `--text-display`，左对齐；可叠放大号装饰几何字符 / 页码式记号（纯 CSS 文本、`aria-hidden`、低透明度、位于文字层下，375px 若拥挤可隐藏）。
  - 入口：主按钮「关于我 →」链接 `/about/`（强调色实心）；次按钮「GitHub 主页 ↗」链接 `SITE.profile.github`（次要描边，仅 `hasGithub()` 为真时渲染，`target="_blank" rel="noopener noreferrer"`）；「联系」文字链接指向 `/about/#contact`，仅 `contactAvailable()` 为真时渲染。未配置的入口整项不渲染、不留空位或假按钮。
  - Hero 不放简介正文、项目卡片或大图 / 头像占位 / 虚构数据；个人简介摘要紧随其后单独成区。375px 首屏不滚动即可看到 Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）、姓名、「关于我」与 GitHub 入口（配置时）；「联系」有配置时同样优先在首屏可见，空间不足时可与 GitHub 换行。
- **个人简介摘要**（`ProfileSummary`）：
  - 分区标题 `h2`「简介」，右侧文字链接「更多 →」到 `/about/`；标题旁 24px 陶土色短线在 reveal 时展开（见第 4 节）。
  - `SITE.profile.bio` 逐条渲染为段落 / 要点（默认 2 段占位，可多段；`profile.bio` 与 `profile.focus` 保持占位，不编造经历），垂直排版，`--text-summary`、最大宽度 672px，段落间用留白而非卡片。
  - `SITE.profile.focus` 展示为**不可点击**的关注方向 / 技能标签（占位，如 `C++`、`Web`），使用 `--text-meta`、轻描边或次表面底、`--radius-pill`，不使用强调色链接样式、无 hover / focus 态、不可 Tab 聚焦；`focus` 空数组时隐藏该行。
  - `bio` 与 `focus` 都为空时整块（含 `h2` 与「更多 →」）隐藏，不在首页留空壳；不虚构经历或技能。
- **项目区**（`h2`「项目」，视觉主角）：
  - 标题行左侧 `h2`「项目」，右侧两个文字链接：「查看全部项目 →」→ `/projects/`；「在 GitHub 看全部项目 ↗」→ `SITE.profile.github`（仅 `hasGithub()` 时显示，外链新标签 + `rel="noopener noreferrer"`）。375px 下两个链接可换到标题下方一行，不挤成图标。
  - 使用 `ProjectCard` 展示 `getHomeProjects()`（`PROJECTS` 前 `SITE.homeProjectCount` 个，**默认最多 2 个**；当前 `PROJECTS` 为 2 个：`cpp-snake-game`、`my-blog`，首页展示全部 2 个），按 `PROJECTS` 数组顺序；**当前严格只展示 `cpp-snake-game` 与 `my-blog` 两个项目，不放清单之外的任何项目**，项目文案与关键词按主人 2026-12-25 给定内容（并与 plan v1.5 4.3 对齐）写入设计 / 配置，不编造仓库 URL 或额外项目。
  - 两张卡片采用大尺寸双列网格（见第 6 节），编号 `01` / `02` 为纯装饰，卡片内项目名、描述、语言 / 关键词与「在 GitHub 查看 ↗」构成项目区主角与首页视觉重心。
  - `PROJECTS` 为空时整个项目区（含 `h2`、两个链接与网格位置）隐藏，不显示空标题或假卡片。
- **复古 CRT 电视（首页贪吃蛇，`[data-arcade="snake"]`）**：
  - 位于项目区之后、页脚之前，作为首页第四块；与页面容器同宽对齐、在容器内水平居中（最大宽度见第 7 节），不新增路由、无独立游戏页、无 iframe、不修改 `/projects/`、三项导航、`ProjectCard` 或关于页。组件结构、机壳几何、屏幕状态、键盘 / 触屏 / 声音与降级详规见第 6 节「复古电视机 · 贪吃蛇」。
  - 分区语义为 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，含可见 `<h2 id="snake-tv-heading">复古电视机 · 贪吃蛇</h2>` 与一句短说明（`--text-summary` / `--color-text-muted`，如「一台放在作品集末尾的复古电视，屏幕里可以直接玩。」）；下方是纯 CSS / SVG 几何机壳的电视与屏幕内直接可玩的 30×24 贪吃蛇，屏幕外保留完整玩法说明、键盘提示与触屏控制。
  - 首屏不渲染开机动画：初次加载为**静态待机**，屏幕显示雪花纹理、`SNAKE // 198X`、原生按钮「点击开机 / PRESS START」与可选 `INSERT COIN`；用户点击 / 触摸 / 键盘 Enter 或 Space 激活后播放约 1.36s（要求 1–1.6s，可任意键 / 点击跳过）的穿越 / 开机序列，然后进入可玩 / 就绪状态。开机前不自动播放声音，不自动开机；无 JS 时屏幕显示「开启 JavaScript 可玩贪吃蛇」与完整玩法文字（见第 6 节）。
  - 键盘：原生开机按钮可 Tab 聚焦、Enter / Space 开机；就绪 / 游戏中 WASD / 方向键移动，P / Space 暂停，R 重开（详见第 6 节）；触屏提供屏幕外方向键（每个 ≥44×44px，目标 48px）与暂停 / 重开 / 静音按钮，位于屏幕下方不遮挡画面；声音默认静音、可选开启，按钮切换。
  - 独立游戏色板 `[data-arcade="snake"]` 不污染站点主题；电视屏幕 / 机壳为固定奶油 / 木纹，屏幕固定为深 CRT 色板；切换站点浅 / 深色时电视外观不变、游戏不中断。外壳无外部图片 / 字体 / 音频 / 第三方库；游戏脚本仅在激活后按需初始化，不阻塞首屏。
  - 电视为独立彩蛋模块，不读取 `SITE` / `PROJECTS` / 内容集合（已与 `docs/plan.md` v1.6（`94f7db1`）对齐）；`PROJECTS` 为空时首页项目区隐藏，电视仍按首页顺序保留。
- **最近写作已移除：** 首页不渲染「最近写作」区、不显示「查看全部文章 →」、不引用 `homeLatestCount`、不显示「还没有文章。」空状态，也不要求任何写作条数；`PostCard` 作为待恢复资产保留在第 6 节，不属当前首页实现与验收。
- **空状态 / 降级状态（当前范围）：** `bio` 与 `focus` 都为空时首页简介整块隐藏；`PROJECTS` 为空时首页项目区整块隐藏；不出现空壳、假卡片或文章空状态。电视无 JS 时在屏幕内显示「开启 JavaScript 可玩贪吃蛇」与完整静态玩法说明，保持机壳、屏幕与说明可见；Canvas 不可用 / 初始化失败显示文字降级（「当前浏览器无法运行贪吃蛇」或「开启 JavaScript 可玩贪吃蛇」），控制按钮不呈现为可用假按钮；不影响其他区块、导航、链接与主题切换。
- **首屏轻量：** 首页不依赖头像、大图、背景插画或外部字体；首屏从页眉下方自然开始，不用 `min-height: 100vh` 垂直居中撑高，不把个人简介摘要、项目或电视硬塞进首屏；电视位于项目之后（375×667 首屏之外），不改变首屏主体与入口；页面无最近写作区，首屏不涉及文章条数。电视静态机壳 / 屏幕 / 说明随 HTML / CSS / SVG 渲染，脚本不阻塞首屏；固定尺寸槽位预留高度（`aspect-ratio`），LCP / CLS 不受影响。

### 项目页 `/projects/`

```text
[页眉导航（项目为当前项）]
项目                                    在 GitHub 看全部项目 ↗
写过的项目与练习，点击卡片直达 GitHub 仓库。
┌───────────────────────────┐ ┌───────────────────────────┐
│ 01  cpp-snake-game        │ │ 02  my-blog               │
│ ProjectCard               │ │ ProjectCard               │
└───────────────────────────┘ └───────────────────────────┘
（空状态：还没有添加项目。）
[页脚]
```

- 路由与导航按 plan v1.5：`/projects/` 是主导航「项目」的落点；页面 `h1`「项目」，副标题采用最终文案「**写过的项目与练习，点击卡片直达 GitHub 仓库。**」（`--text-summary` / 次级文字色，≤ 672px）。
- 「在 GitHub 看全部项目 ↗」→ `SITE.profile.github`，仅 `hasGithub()` 时显示；桌面放页首标题行右侧，375px 放在副标题下方一行左对齐，外链新标签 + `rel="noopener noreferrer"`。不在页尾重复同一入口。
- 全部项目按 `PROJECTS` 顺序以 `ProjectCard` 大尺寸双列网格列出（`headingLevel="h2"`），当前仅 `cpp-snake-game` 与 `my-blog`；卡片规则与首页完全一致（整卡单个外链、新标签、无嵌套链接、不编造 URL）；列数、间距、状态与空状态见第 6 / 7 节。
- 空状态：`PROJECTS` 为空时网格位置显示「还没有添加项目。」（plan v1.5 文案），`page` 仍保留 `h1`、副标题与已配置的 GitHub 主页入口；不显示空卡片或假按钮。本版不新增项目详情页路由。
- **v1.6 不变：** `/projects/` 与项目卡片完整保持 v1.5——不添加电视、试玩预览、iframe、键位说明块或额外「试玩」链接 / 按钮；`ProjectCard` 仍为整卡单个 GitHub 外链、无嵌套交互元素；不新增项目详情页或游戏路由；复古 CRT 电视只在首页项目区之后出现。

### 文章列表 `/posts/` —— 暂停（不默认恢复）

> **暂停（不默认恢复）：** 文章列表、文章详情、标签、归档与 RSS 均不属 my-blog 当前实现与验收范围；以下规范仅作为待恢复资产参考保留。当前站点无文章界面，主导航无「文章」，首页无「最近写作」与文章空状态；恢复时需按主人构思重新确认并同步修订本规范。

```text
[页眉导航]
文章
最近写作                         按年归档 →    全部标签 →
[全部] [技术] [生活] …（静态链接筛选胶囊，暂停前 plan v1.4 口径）
2026 年 03 月 12 日   [技术] 文章标题
               一到两行摘要（可选）……  [标签] [标签]
────────────────────────────────────────────
2026 年 02 月 04 日   [生活] 文章标题
               摘要……
[页脚]
```

- 文章列表定位为辅助内容：`h1`「文章」+ 副标题「最近写作」（暂停前文案）；顶部另提供「按年归档 →」→ `/archive/` 与「全部标签 →」→ `/tags/` 文字链接（归档与标签不占主导航）。整体较旧版更紧凑，不配大型展示标题或 Hero。
- 筛选胶囊（`FilterPills`，暂停资产）位于标题下方：`全部` + 全部标签，均为静态链接（`全部` → `/posts/`，标签 → `/tags/<tag>/`），不写客户端筛选 JS；当前项 `aria-current="page"`，使用 `--color-accent-soft` 底 + 强调色文字 + 边框标识，不只靠颜色；「全部」为复位入口。无标签时只显示「全部」。
- 列表按 `pubDate` 倒序平铺（跨年不分组），每条 `PostCard`（`headingLevel="h2"`）：含年份完整日期（如「2026 年 03 月 12 日」）、可选类型、标题、摘要（可选）与最多 3 个标签；标签弱化为次级样式。条目视觉权重低于项目卡片：单列、无大阴影、以细线分隔。
- 空状态：「还没有文章。」（暂停前文案）；不分页。
- 标签页 `/tags/<tag>/` 复用同一 `FilterPills` + 列表布局：`h1`「标签：<tag>」+ 匹配文章数（如「共 3 篇」，仅实际统计可用时出现），列表 `PostCard`（`headingLevel="h2"`、含年份完整日期），当前标签高亮；未知标签由 404 承接。

### 文章详情 —— 暂停（不默认恢复）

> **暂停（不默认恢复）：** 本页不属当前实现与验收，以下规范仅作待恢复资产参考。

```text
[页眉导航]
技术 · 2026 / 03（轻量元信息，小号次级文字）
文章标题（最多 3 行）
摘要（description，存在时显示）
发布日期 · 更新日期（如有） · 阅读时间（如可计算） · 标签
──────────────────────
正文 672px                 目录 220px（宽屏可选）
正文段落 / 标题 / 图片 / 代码 / 引用
……
──────────────────────
上一篇 ←              下一篇 →
相关标签
[页脚]
```

- 文章正文保持舒适阅读：`672px` 阅读栏、`--text-body` 正文、系统字体与现有代码块规范不变。这是暂停前文章的「次要化」参考，不属当前实现与验收。
- 顶部保留期号式元信息 `<category> · YYYY / MM`（无 `category` 时仅 `YYYY / MM`，如「技术 · 2026 / 03」），但以 `--text-meta` / 小号次级文字呈现，不放大、不加底色块、不抢占标题视线；日期 / 更新日期 / 阅读时长与标签使用一行小号元信息。
- `h1` 为文章标题，`description` 存在时显示摘要；正文以 Markdown 语义结构为准，章节标题用于目录锚点。
- 桌面目录可粘性定位（≥ 900px、目录条目 ≥ 2 时才出现），不遮挡正文；手机目录收为原生 `<details>` 折叠目录，放在正文前，默认不展开。上一篇 / 下一篇与「相关标签」保持次级层级，不新增无关模块。
- 图片按正文宽度响应式缩放，需有替代文字；长代码块可横向滚动且不撑破视口。

### 关于页

```text
[页眉导航]
关于我（about.md title，h1）
刘黄 · 身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」（profile.name + profile.headline）  [GitHub 主页 ↗]  [更新于 …]
────────────────────────────────────
一人简介（about.md 正文，完整经历、关注方向、个人特点）
────────────────────────────────────
最近在做（SITE.doing，配置后显示）
当前项目 / 工作方向 / 正在探索的事
────────────────────────────────────
写作与兴趣（SITE.interests，可选）
技术文章 · 生活记录 · 一点个人趣味
────────────────────────────────────
联系（#contact，仅配置后显示）
邮箱 / 社交链接（仅展示已配置项目）
[页脚]
```

- 关于页是完整个人简介核心页：顺序为「页首（标题 / 姓名 / `profile.headline` 身份行）→ 一人简介长文 → 最近在做 → 写作与兴趣（可选）→ 联系（可选）」，与 plan v1.5 一致；未配置的区块连同标题整体隐藏。
- **信息分工：** 首页 Hero 只放姓名、`profile.headline` 身份行与入口；首页「简介」区使用 `SITE.profile.bio` 的短摘要 + `SITE.profile.focus` 关注方向（两者保持占位）；关于页承载 `about.md` 的完整长文（经历、关注方向、个人特点）与 `SITE.doing` / `interests` / `contact`，两者不整段互相复制。项目卡片、语言 / 技术标签与仓库外链只出现在首页项目区与 `/projects/`，关于页不重复整组 ProjectCard；如需项目入口，使用页首资料行的「GitHub 主页 ↗」（仅配置 `profile.github` 时显示）即可。文章界面与 RSS 暂停（不默认恢复），关于页不罗列文章。
- 单栏阅读宽度 `672px`；使用少量小标题组织信息，不做技能进度条、虚构社交账号或大头像占位。`updatedDate` 存在时在页首以小号次级文字显示。联系方式按配置逐项显示；未配置时隐藏整项及空标题。
- 个人照片仅在主人提供可用素材后加入；否则以站点标记和文字为主。

### 归档页 —— 暂停（不默认恢复）

> **暂停（不默认恢复）：** 本页不属当前实现与验收，以下规范仅作待恢复资产参考。

```text
[页眉导航]
归档
按时间回看所有文章
2026 · 3 篇
03 月 12 日   [技术] 文章标题
02 月 04 日   [生活] 文章标题
……
2025 · 2 篇
……
[页脚]
```

- 「归档」是文章子页面，不占主导航；入口在 `/posts/` 页头「按年归档 →」与文章详情。按年分组展示全部文章，年份倒序、每年内按发布时间倒序，组内短日期 `MM 月 DD 日`；文章数只在确有数据时展示。
- 年份用 `h2`、条目用 `PostCard`（`headingLevel="h3"`，紧凑样式）；复用文章列表的日期、标题和标签样式；没有文章时显示空状态「还没有文章。」。路由按暂停前 plan 口径保留，恢复时重定。

### 404

```text
[页眉导航]
404
这页没有找到。
可能链接已移动，或地址写错了。
[回到首页]   [查看项目]
[页脚]
```

- 语气平和，不责怪用户；不显示虚假的搜索框（基础版无搜索）。错误编号可用衬线大字呈现。
- 出口与 plan v1.5 对齐：主按钮「回到首页」`/`；次按钮「查看项目」`/projects/`（共两个出口，不出现死链）。`noindex`，使用全站外壳。

### 标签索引与标签页 —— 暂停（不默认恢复）

> **暂停（不默认恢复）：** 本页不属当前实现与验收，以下规范仅作待恢复资产参考。

- 标签索引 `/tags/`：`h1`「标签」；全部标签以描边胶囊或普通列表展示，每个显示篇数并链接到 `/tags/<tag>/`，按 `getAllTags()` 排序；不做词云或字号映射；无标签时显示空状态「还没有标签。」。
- 标签页 `/tags/<tag>/`：标题 `h1`「标签：<tag>」+ 匹配文章数（如「共 3 篇」）；顶部复用筛选胶囊，下方复用文章列表平铺倒序列表与 `PostCard`。
- 标签入口在 `/posts/` 页头「全部标签 →」、文章详情标签与标签页顶部胶囊；不占主导航，不做首页标签区。

### RSS —— 暂停（不默认恢复）

> **暂停（不默认恢复）：** RSS 不属当前实现与验收，以下规范仅作待恢复资产参考。

- RSS 订阅源 `/rss.xml`、页脚 RSS 入口与订阅相关规范随文章界面一并暂停，不属当前实现与验收，不默认恢复（主人日后明确要求时再按 §13 / plan 第 13 节处理）；当前页脚不显示 RSS 入口。

## 6. 组件规范

### 导航与站点标记

- 桌面页眉高约 `72px`，内容容器对齐；左侧站点标记（28×28px 方形细边框内 `M` 或简洁印章点）+ 短陶土色竖线 + 站名（`--font-serif`，链接 `/`）。
- 主导航按 `SITE.nav` 渲染 3 项：**首页 / 项目 / 关于**；当前项映射 `/` 首页、`/projects/*` 项目、`/about/*` 关于，用底部短线或 `aria-current="page"` 对应的强调色 + 非纯色提示。右侧只有主题切换按钮；页眉导航不放 GitHub 入口、文章入口或其他额外项目。
- **手机页眉：** 375px 保持轻量：首行放站点标记 + 短站名 + 主题切换；3 项主导航放在可换行的紧凑行或纯 CSS `<details>` 折叠菜单中，全部入口不依赖 hover、无需 JS 即可访问。页眉总高度尽量控制在 112px 内，以免挤占首页首屏；所有链接 / 按钮命中区至少 44×44px。当前项在折叠菜单中仍需有非颜色标识。
- 站点标记为 28×28px 方形细边框，内放字母 `M` 或简洁印章点；无图片素材依赖。标记旁可用一条短陶土色竖线，避免额外图形 logo。
- 主题切换使用按钮，名称 / `aria-label` 表明切换目标；图标采用日 / 月的简洁线性符号，按钮目标至少 44×44px。

### 页脚

- 顶部用细边框分隔；左侧版权 `© {startYear}–{当前年} {SITE.profile.name}`（同一年只显示一个年份）+ `footerNote`（默认「个人作品集」，留空隐藏）；右侧只有已确认的联系入口（经 `ContactLinks`，未配置不渲染）。RSS 入口随文章界面暂停（见暂停章节），不计入当前页脚。
- 页脚不设 GitHub 入口；GitHub 链接仅出现在首页 Hero、首页项目区 / `/projects/` 与关于页页首（见第 5 节全站框架）。
- 不展示未配置的邮箱、社交账号、版权声明或虚构域名；375px 下各项可换行排列，不被截断或覆盖。

### 个人简介摘要（ProfileSummary）

- 与首页 Hero 分开成区：`h2`「简介」+ 右侧「更多 →」`/about/`；标题旁可加 24px 陶土色短线，不重复装饰每段。
- `SITE.profile.bio` 段落使用 `--text-summary`、正文色、行高 `--leading-summary`，最大宽度 `--reading-max`（672px）；多段垂直留白 `--space-3` / `--space-4`，不使用卡片底色。
- `SITE.profile.focus` 使用不可点击的静态标签：`--text-meta`、1px `--color-border` 描边或 `--color-surface-muted` 底、`--radius-pill`、左右内距 12px、上下内距 4–6px；不使用强调色链接样式，无 hover / focus 态，不进入 Tab 顺序。空间不足允许换行。
- `bio` 与 `focus` 都为空时整块隐藏；只有 `bio` 时正常显示，只有 `focus` 时隐藏空的段落区仅显示标签行。

### ProjectCard（项目卡片）

- **用途：** 首页项目区与 `/projects/` 网格的统一大卡片，是作品集页面的**视觉主角**。当前严格只包含 2 个项目：`cpp-snake-game` 与 `my-blog`；不放其他项目。只展示配置的真实数据，不补造仓库地址、语言、关键词 / 标签、状态或统计数字。
- **项目文案与关键词（以主人 2026-12-25 给定内容为准，写入配置后由卡片渲染）：**
  - `cpp-snake-game` — 描述：「C++ 初学者的首个图形化项目：用 EasyX 在 Windows 上实现的经典贪吃蛇，记录踩坑与 bug 修复」；关键词：`C++`、`EasyX`、`贪吃蛇`、`WASD/方向键`、`节点地图 30×24`、`帧率与输入解耦`、`已知 Bug 修复`、`MIT`。
  - `my-blog` — 描述：「这个作品集 / 博客本身：Astro 7 静态站，Markdown 写作、原生 CSS + 设计 token、深色模式与 RSS。」；关键词：`Astro 7`、`Markdown`、`原生 CSS`、`Design Tokens`、`深色模式`、`RSS`、`GitHub Actions / 静态部署`。
  - 两项目文案与关键词完整展示，不自行改写、不截断成「+N」、不额外添加未提供的技术词；仓库 URL 只来自配置，禁止在文档或页面写死 / 编造 URL。
- **整卡单个外链：** 按 plan v1.5，每张卡片整体是**单个** `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`，卡片内部**不允许任何嵌套的链接、按钮、表单控件或可聚焦元素**。点击卡片任意位置都在新标签打开对应 GitHub 仓库；不另设「源码 / 演示」等多个链接，也不显示「查看详情」等无目标按钮。
- **卡片内容（按此顺序，缺项则隐藏整行，不留空壳）：**
  1. 装饰编号（`01` / `02`，按数组顺序，`aria-hidden="true"`，纯装饰）：大号衬线或等宽数字（`--text-display` 级、低透明度 / 描边 / `--color-accent-soft` 或陶土色细线），置于卡片顶部或右上角，为作品集建立目录感；不进入可访问名称，不遮挡标题与焦点环。
  2. 项目名（标题）：首页卡片语义标题 `h3`，`/projects/` 卡片 `h2`；视觉 `--font-serif`、桌面 `--text-h2`（1.75rem）、375px 可保持 `--text-h2` 或降至 `--text-h3`（1.375rem）、`--color-text`；长英文名允许自然换行，`overflow-wrap: anywhere`。
  3. `description`：完整给定描述，`--text-summary`、`--color-text-muted`，最多 2–4 行（中文自然换行）；为空时隐藏。
  4. `language`（可选）：`--text-meta` 或等宽小标签，展示配置语言；与关键词重复时只渲染一次。
  5. 关键词 / `tags`（可选）：**全部配置关键词**均为不可点击的静态胶囊（`--text-meta`、描边或 `--color-surface-muted` 底、`--radius-pill`），允许换行 2–3 行；不截断、不出现链接 / 焦点态。`cpp-snake-game` 的 8 个关键词与 `my-blog` 的 7 个关键词均需可见。
  6. 底部操作提示：固定文案「在 GitHub 查看 ↗」（`--text-ui`、强调色文字或深色强调色；箭头 `aria-hidden="true"`），作为整卡链接的视觉提示；箭头随悬停 / 焦点位移（见第 4 节），不单独成为第二个链接。
- **网格：** CSS Grid，等宽双列大卡片、同一行卡片等高（`align-items: stretch`），卡片内部纵向排列、底部「在 GitHub 查看 ↗」对齐；两张卡片在 ≥640px 并排占满一行（不做三列留空位），卡片最小高度可容纳标题、描述、关键词与底部提示，内容少时自然收缩但同行等高。列数按第 7 节：375–639px 单列；640–899px 两列；900–1199px 两列；1200px 及以上两列。列 / 行间距：640–899px 与 375px 单列 `--space-4`（16px）；900–1199px `--space-6`（24px）；≥1200px `--space-8`（32px）；无瀑布流、无横向滚动。若未来 plan 增加更多项目则自动换行左对齐；当前严格只展示 2 个项目。
- **卡片外观：** 表面 `--color-surface`，1px `--color-border` 边框，圆角 `--radius-md`（6px），内距：≥1200px `--space-8`（32px）、900–1199px `--space-6`（24px）、640–899px `--space-6`（24px）、375–639px `--space-4`（16px），默认无阴影。卡片顶部可用 1px 边框或 48px 陶土色短线、大号编号 `01` / `02` 与几何字符形成“作品页”记忆点；不在每张卡堆叠无意义装饰。深色模式沿用相同语义变量，边界清晰可见。
- **状态与微动效：**
  - 默认：`--color-surface` 表面、`--color-border` 边框、正文色项目名、次级色描述与关键词。
  - 悬停（hover，仅作增强）：整卡上移 `--motion-card-lift`（-3px），边框变 `--color-border-strong`（可加陶土色顶线 / 角标），项目名变 `--color-accent` 并加下划线，「在 GitHub 查看 ↗」变 `--color-accent` 且箭头按外链箭头规则位移；过渡 `--motion-normal` / `--ease-standard`，只动画 `transform` / 颜色 / 边框色，不缩放、不旋转、不弹跳、无大阴影；触屏与键盘用户不依赖 hover 获取信息。
  - 键盘焦点（`:focus-visible`）：整张卡片（`<a>`）显示 `2px` 实线 `--color-focus` 轮廓、外偏移 `3px`；卡片圆角与周围布局不得裁掉焦点环（必要时通过内边距 / `outline-offset` 调整）；焦点态不依赖上移，可用边框强调 + 焦点环，项目名可加下划线。每张卡片只有一个 Tab 停靠点，按 Enter 激活。
  - 按下（active）：卡片回到原位（lift 0），项目名与操作提示变为 `--color-accent-hover`，保持下划线；无额外位移。
  - 访问过（visited）：不另设明显不同颜色，保持同一识别体系。
  - 不可用 / 数据缺失：项目必须配置真实 `repoUrl` 才渲染为链接卡；不生成 `href="#"`、空 `href` 或假外链。缺 `description` / `language` / `tags` 时仅隐藏对应元素，卡片仍保持整卡链接与对齐；不编造内容。
  - 空状态：首页 `PROJECTS` 为空时整个项目区（含标题与两个链接）隐藏；`/projects/` 为空时显示「还没有添加项目。」（保留页面标题、副标题与已配置的 GitHub 主页入口）。不渲染空卡片；不显示清单之外的项目卡片或占位卡片。
  - 减少动效：`prefers-reduced-motion: reduce` 时取消上移、箭头位移与过渡（token 归零），只保留边框 / 颜色 / 下划线的即时状态；不隐藏任何内容。
- **可访问名与语义：** 卡片为原生 `<a>`（不用 `div onclick`），可访问名称必须包含项目名并说明在新标签页打开（例如 `aria-labelledby` 关联项目名标题 + 视觉隐藏的「（在新标签页打开）」文本，或自然名称包含项目名并在末尾附加视觉隐藏提示；装饰编号 `01` / `02` 设 `aria-hidden="true"`，不要只写「在 GitHub 查看」导致多个卡片同名）。视觉隐藏文字使用标准 `.sr-only`，不得 `display: none`。项目名标题按页面标题层级使用 `h3`（首页）/ `h2`（`/projects/`）；卡片网格用 `<ul>` / `<li>` 或 `<article>` 语义组织，所属分区用 `<section>` + 标题关联。
- **触控：** 整卡命中区即整个卡片表面（远大于 44×44px），相邻卡片间距 ≥ 16px；触控设备不依赖 hover，所有提示默认可见；无嵌套交互元素造成误触或焦点歧义。

### 文章条目 / 卡片（PostCard）——暂停（不默认恢复），待恢复资产

- **暂停说明：** PostCard 当前不用于任何页面（首页已完全移除「最近写作」，文章列表 / 详情 / 标签 / 归档暂停），仅作为待恢复资产保留以下视觉规范，不属当前实现与验收。
- 采用无大块阴影的列表条目：元信息在标题上方或左侧，标题使用衬线字体；摘要控制在 2 行；底部轻分隔线；hover 时标题变强调色并加下划线，链接可点击区域清楚，不包裹无关的标签控件。
- 元信息使用日期和文章类型（可选），标签最多展示 3 个，均为链接到标签页的胶囊；触控目标至少 44×44px。
- 标题层级（待恢复参考）：原首页「最近写作」与归档用 `h3`（上方有分区 / 年份 `h2`），`/posts/` 与标签页用 `h2`（紧跟 `h1`）。日期：`/posts/`、标签页、原首页用含年份完整日期；归档页组内用短日期 `MM 月 DD 日`。
- 原首页「最近写作」规范作为待恢复资产保留：最多 2 条（默认 `homeLatestCount: 2`）、位于项目之后、更紧凑的行距 / 留白等；当前首页不展示「最近写作」、不要求写作条数、不显示文章空状态。

### 标签与筛选胶囊

- **当前范围：** 标签相关文章界面（文章标签链接、`FilterPills` 筛选胶囊、标签页）暂停（不默认恢复），下列可点击标签 / 筛选胶囊规则仅作待恢复资产参考，不属当前实现与验收；当前只使用项目卡片 `tags` 与个人简介 `focus` 的不可点击静态展示。
- **待恢复资产参考：** 标签是链接或筛选按钮，不混用两种语义；默认描边 `1px`、圆角 `999px`、左右内距 `12px`、上下内距 `6px`。
- **待恢复资产参考：** 标签文字 `0.8125rem`，行高 `1.5`。选中态使用强调面与强调色文字，并有边框 / 状态标记 + `aria-current="page"`。
- **待恢复资产参考：** 可点击目标至少 44×44px；视觉胶囊不足时用外层 padding 扩展命中区域。
- 项目卡片内的 `tags`、个人简介的 `focus` 是不可点击的静态展示，使用更轻的描边 / 次表面样式，不具备 hover / 焦点 / 指针变化，与可点击标签视觉区分。

### 链接与按钮

- 正文链接使用强调色和持续可辨的下划线；悬停颜色加深（浅色）或变亮（深色），下划线不消失。
- 主要按钮为强调色实心底、对比文字；次要按钮为透明底与边框。圆角 6px，水平内距 16px、垂直内距 10px；所有按钮 / 链接文字保持可读对比度。
- **外链统一规范：** 外部链接（ProjectCard 整卡、首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」、`SITE.doing` 的外链、已配置的联系 / 社交外链等）统一 `target="_blank" rel="noopener noreferrer"`；可见文本（或图标旁）带 `↗`（`aria-hidden="true"`），并提供「在新标签页打开」的可访问提示（视觉隐藏文本或 `aria-label`）。站内链接（首页、项目、关于、关于我、查看全部项目等）一律不加 `target="_blank"`；文章、标签相关站内链接属暂停文章资产。不使用 `javascript:`、`#` 占位链接或空 `href`。
- **外链语义与键盘：** 外链使用原生 `<a href>`，不用可点击 `div` / `span`；Enter 可激活，Tab 顺序与阅读顺序一致；`:focus-visible` 使用 2px 实线焦点环 + 3px 外偏移，不被容器裁切；链接文案说明目的地与动作（如「GitHub 主页 ↗」「在 GitHub 查看 ↗」），同一页面多个外链的可访问名称可区分（如含项目名）。打开新标签的提示不能只靠箭头图标或颜色；箭头需配可访问文字。
- **外链触控：** 所有外链命中区至少 44×44px；纯文字外链通过内距或伪元素扩展垂直命中区，不改变视觉行高；相邻外链之间至少 8px，避免误触。手机端不依赖 hover 展示链接文案或目的地。
- 所有控件需有 hover、focus-visible、active、disabled 状态；disabled 除降低不透明度外须保留可辨边界和文字。
- 链接点击范围尽可能覆盖文字上下至少 8px；按钮触控目标至少 44×44px。

### 正文 Markdown

- 段落间距 1em 左右；连续段落不额外加卡片底色。
- 标题层级严格使用 `h2`–`h4`，前后留白清晰；目录锚点应保留足够滚动顶部空间。
- 列表缩进与项目符号清楚；表格在窄屏外层横向滚动，不能使整页超宽。
- 图片默认 `max-width: 100%`、高度自动；说明文字小一档且保持对比度。
- 行内代码使用浅表面底色和等宽字体；不得用颜色单独区分代码与普通文本。

### 代码块

- 使用次表面背景、1px 边框和 6px 圆角；内距 16px；字体 `0.875rem`、行高 `1.65`。
- 高亮色来自语义代码 token；即使语法高亮不可用，文本仍须清晰可读。
- 代码块设 `overflow-x: auto`，换行策略依内容类型决定；长行可横向滚动，不导致全页面溢出。
- 复制按钮可选；若提供，须有可访问名称、键盘焦点态和复制成功反馈，不显示无功能的装饰按钮。

### 引用与目录

- 引用块左侧 3px 强调色边线，左右内距 20px；衬线正文或斜体只作轻强调，文字仍保持可读对比度。
- 目录使用正文级字号或 `0.9375rem`，层级缩进不超过 16px；当前章节用色彩加粗 / 边线指示。
- 目录链接点击后保留浏览器历史和可分享锚点；键盘操作可到达，不覆盖焦点。

### 复古电视机 · 贪吃蛇（首页；`SnakeTv.astro` + `src/scripts/snake-tv.ts`）

#### 定位、语义与范围

- **仅首页**：位于项目区之后、页脚之前的第四块；不新增路由、无独立游戏页、无 iframe、不嵌入 `/projects/`、不改三项导航 / `ProjectCard` / 项目卡内容 / 关于页 / 404 / 文章暂停状态。
- **HTML 语义**：`<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，含可见 `<h2 id="snake-tv-heading">复古电视机 · 贪吃蛇</h2>`（左侧对齐，可配 24px 陶土色短线，沿用站点标题字族与尺寸；可略小于项目标题）与一句 `--text-summary` / `--color-text-muted` 短说明（「一台放在作品集末尾的复古电视，屏幕里可以直接玩。」）；其中电视机身为装饰性图形容器（装饰层 `aria-hidden="true"`），真正的可访问名称、玩法说明与状态文字放在屏幕 DOM 与控制区，不塞进图片或 Canvas 像素。
- 电视是首页自包含彩蛋，不读取 `SITE` / `PROJECTS` / 内容集合（按 `docs/plan.md` v1.6（`94f7db1`））；`PROJECTS` 为空只隐藏项目区，电视仍按首页顺序保留。
- 机壳 / 屏幕 / 木纹 / 天线 / 扬声器 / 雪花 / 扫描线全部由 HTML + CSS 渐变 / 边框 / 伪元素与内联 SVG 几何构成；**零外部图片、贴图、照片、图标包、字体、音频文件、第三方脚本 / 游戏库 / 动画库 / WebGL**。

#### 机壳、尺寸、居中与底座

- 尺寸与居中：`section` 全宽走站点容器（最大 1152px）；电视外壳在容器内**水平居中**，`width: min(100%, 720px)`，使用 `margin-inline: auto`，不设固定像素宽度；内部全部百分比 / `clamp()` / 相对单位，整体等比缩放，任何视口不产生横向滚动。建议容器宽度：375–639px 为 `width: 100%`（375px 下可用 335px，占满 20px 页面边距之间）；640–899px 最大约 560px；900–1199px 最大约 660px；≥1200px 最大 720px。上下留白用既有间距：桌面约 `--space-12`–`--space-16`，375px 约 `--space-8`–`--space-12`，不加 `min-height: 100vh`。
- 机身分层（由内到外）：
  1. **CRT 玻璃屏**：居中偏上，建议占机壳宽度约 86–90%；`aspect-ratio` 由 HUD + 5:4 画布共同决定（画布本身严格 `30 / 24 = 5:4`），圆角大而厚实（相对尺寸，约 `clamp(16px, 3.4vw, 36px)`）；外圈厚边 CRT 面框用 `--tv-shell-edge` / `--tv-wood-dark` 细线做内凹倒角与静态内阴影，玻璃边缘可见轻微暗角。
  2. **奶油色正面机壳**：`--tv-shell` → `--tv-shell-light` 的静态渐变 / 高光，厚边圆润，不使用纯白或霓虹塑料感；机壳与屏幕之间为深色缝隙（`--arcade-bg` / `--tv-wood-dark` 1–2px）。
  3. **木纹外框 / 顶边 / 侧饰条**：`--tv-wood` 底 + `--tv-wood-dark` / `--tv-wood-light` 的 CSS 重复渐变或内联 SVG 细线表示木纹；外轮廓 1px `--tv-wood-dark`，不依赖真实木纹图片。木纹面积克制，奶油为主、木质为框，避免变成一整块深木柜。
  4. **兔耳天线**：机顶后方的两根细金属杆（内联 SVG 线段 + 端点小圆，`--tv-metal` / `--tv-wood-dark`），位于为天线预留的顶部空间内，`aria-hidden="true"`、不可聚焦、不响应点击；不伸出电视容器导致横向滚动（375px 同样收在视口内）。
  5. **扬声器格栅**：机壳下部左侧 / 右下，CSS 重复径向点阵或 SVG 水平槽几何，`--tv-metal` / `--tv-wood-dark`，`aria-hidden="true"`。
  6. **装饰旋钮**：1–2 个圆形 CSS / SVG 旋钮（`--tv-shell-edge` / `--tv-metal` 圆环 + `--tv-wood-dark` 刻度 / 指针），**纯装饰、非 `<button>`、不可聚焦、`aria-hidden="true"`**，不伪装成可操作控件。
  7. **真实按键 / 控制区**：屏幕下方机壳或紧邻电视的纸面控制条内放置**原生 `<button type="button">`**：`暂停 / 继续`、`重新开始`、`声音：关 / 开`（均为真实功能，不显示假按钮）。下方另设玩法说明文字与触屏方向键区（见后）。
  8. **铭牌**：小面积金属 / 奶油铭牌，读作 `SNAKE // 198X`（`--tv-ink`，等宽 `--font-mono`，小号字）；与屏幕标题呼应，可 `aria-hidden="true"` 避免读屏重复（屏幕文字已有 `SNAKE // 198X`）。
  9. **指示灯**：小圆形 LED，待机 / 关机为 `--tv-led-off`，开机后为 `--tv-led`；带轻微静态或 ≤ `--motion-tv-score` 的状态变化即可，不做呼吸闪烁；`aria-hidden="true"`，因为电源 / 暂停 / 结束状态由文字与 `aria-live` 表达，不只靠灯色。
  10. **底座 / 脚垫 / 阴影**：底部两只短脚或木质底座（`--tv-wood` / `--tv-wood-dark`），机身落在暖纸上使用静态 `--tv-shadow`；不悬浮、不做大阴影或动态阴影；阴影 / 脚垫均在容器宽度内，不撑出横向滚动条。
- 机壳轮廓在浅色纸面靠 `--tv-wood-dark` 外轮廓（与 `#F7F4ED` 9.18:1）与 `--tv-shadow`，在深色纸面靠 `--tv-shell` 奶油机壳（与 `#1F201E` 11.64:1）与浅高光；不靠单一颜色或阴影定义边界。机壳上的文字 / 图标一律 `--tv-ink` 或 `--tv-ink-muted`（仅 `--tv-shell` / `--tv-shell-light` 上），按钮 ≥44×44px 命中区。
- 375px：电视本体、天线、脚垫、旋钮、格栅按比例缩小，仍可见机壳 / 厚边圆 CRT / 旋钮 / 扬声器 / 天线 / 铭牌 / 指示灯；机壳内距与边框用 `clamp()` 收紧，屏幕内可玩画布仍保持 5:4 与 30×24 可辨（约 275–300px 宽，单格约 9–10px），HUD 折为两行，不截断 `SCORE` / `HI-SCORE`；控制条与 D-pad 在屏幕外换行，不覆盖屏幕；无障碍 / 无 JS 文案不得被压缩出屏。

#### CRT 屏幕、30×24 网格与造型

- **屏幕结构**：屏幕深色玻璃容器内垂直分两层：① 顶部 HUD（DOM 文字，不压画布）：`SNAKE // 198X`（左，`--font-mono`，`--text-ui` / 375px 不低于 12px）、`SCORE 0000` 与 `HI-SCORE 0000`（右，等宽 `tabular-nums`，至少 4 位、位数按实现增长且固定槽位不跳动；示例为 4 位）；375px 空间不足时折为两行（第一行 `SNAKE // 198X`，第二行 `SCORE` + `HI-SCORE`），不得截断标签或数字。② 画布 `<canvas>`：逻辑 30 列 × 24 行，CSS 宽 100%、`aspect-ratio: 5 / 4`；内部像素尺寸按 DPR 缩放、上限 2x（低性能设备可降 1x），每格整数对齐；`width` / `height` 属性与逻辑比例一致，不拉伸变形。HUD 或状态面板不遮住整个可玩网格；暂停 / 结束面板可盖在屏幕中央，但文字内容与重开提示完整可见。
- **棋盘**：底色 `--arcade-bg`；每格 / 间隔用 1px `--arcade-grid` 网格线（对 bg 3.50:1，非装饰到不可见），外圈可用 `--arcade-border` 1–2px 框线；网格线不压过蛇与食物的亮度；不做彩虹、渐变格子或移动背景。
- **蛇身**：每个身体段占 1 格内的圆角方块（每格内缩约 8–12%，圆角约 28–32%，段与段之间留清晰缝隙以读作「分段」而非一整条粗线）；填充 `--arcade-snake`，叠加低透明度 `--arcade-primary-strong` / `--arcade-glow` 的顶部 / 左上高光；可对相邻段做极轻微明度交替与尾部微缩，但轮廓始终是圆角方块，不用纯色仅靠颜色区分。
- **蛇头**：同方向较亮的圆角块，填充 `--arcade-snake-head`，带可选静态 `--arcade-glow` 光晕；**两只深色眼睛**（`--arcade-bg` 或 `--arcade-on-primary`，约 0.16–0.2 格大小、375px 下不小于 2 CSS px）画在朝向运动方向的前侧（上 / 下 / 左 / 右），让方向与头部身份不依赖颜色或尺寸；头部可略大于身体段；不画外部图片 / emoji。
- **食物**：占 1 格的**菱形 / 像素四角星**（与蛇的圆角方块明显不同形状），`--arcade-food` 琥珀色填充，中心小高光（`--arcade-primary-strong` 低透明度或 `--arcade-glow` 光晕），无文字；只出现 1 个，位于空格；灰阶 / 色弱模式下仍可由菱形 / 星形轮廓 + 位置 + 脉冲区分。脉冲仅 `--motion-tv-pulse` 1200ms 的极慢缩放 / 光晕呼吸（见第 4 节），reduced-motion 完全静态。
- **屏幕视觉层**：静态扫描线叠层（重复线性渐变，`--arcade-scanline` ≤ 7% 不透明度，固定不闪；`pointer-events: none`）与轻微 CRT 暗角（径向渐变或内阴影，静态）；轻色差 / 扫描带只在开机阶段或一次性 glitch 短暂出现，且限定在屏幕内（`--motion-tv-glitch-shift` = 2px 上限）；不在正文 / HUD 常态上做全屏 `filter` / `blur` / 频闪，不改页面其他部分。
- **不变量**：30×24 始终完整逻辑网格（撞墙 / 撞自己判定与玩法按游戏实现 / plan；视觉上不以裁切替代撞墙）；蛇 / 食物按格对齐，不溢出玻璃屏；缩放不改变网格比例；不画未定义状态 / 假分数。

#### 状态机与界面文案

| 状态 | 触发 / 进入 | 屏幕表现（视觉） | 可访问状态与文案 |
|---|---|---|---|
| **待机 `standby`** | 初次加载且 JS 初始化成功 | 静态雪花纹理（CSS / 内联 SVG 几何噪点，不持续抖动）+ `SNAKE // 198X` + 可选 `INSERT COIN` 小字 + 原生 `<button>`「点击开机」与大字 `PRESS START`（`--arcade-primary-strong` / 等宽）；指示灯 `--tv-led-off` | 按钮可访问名「开机：开始贪吃蛇」；说明文字「点击或按 Enter / 空格开机」；只读状态「待机」；无 JS 时此层不渲染为可点控件，改为降级层（见下） |
| **开机 / 穿越 `boot`** | 用户点击 / 触摸待机按钮，或聚焦后按 Enter / Space | 仅在屏幕内按 §4 顺序播放 5 阶段（白线 240ms → 雪花 / 频道 320ms → 年份滚动 / `TIMEWARP` 380ms → 轻色差扫描 240ms → 亮屏 180ms，总 1.36s）；`TIMEWARP` / 年份数字 `aria-hidden="true"`；不自动出声 | 状态区播报「正在开机」；任意普通键 / 点击 / 触摸跳过至就绪（Tab 与系统快捷键不拦截）；`prefers-reduced-motion` 直接跳过；焦点保持 / 完成时移至游戏舞台（仅当焦点仍在电视内） |
| **就绪 `ready`** | 开机完成或被跳过 | 显示 `SNAKE // 198X`、`SCORE` / `HI-SCORE`、棋盘、初始蛇（静止，头朝右）与食物；提示「按方向键 / WASD 开始」（可配 `PRESS START` 小字）；指示灯 `--tv-led` | 状态文字「就绪」；游戏舞台可聚焦，`aria-describedby` 指向玩法文字；首方向键 / `WASD` / `Enter` / `Space` / 触屏方向键 / 滑动开始移动；不自动移动，避免开机后猝死 |
| **进行中 `playing`** | 就绪态开始移动 | 按 tick 移动；蛇身圆角分段 / 有眼蛇头 / 食物慢速脉冲；HUD 分数实时更新；吃到食物得分脉冲 280ms、刷新最高分时 `HI-SCORE` 同步更新与轻脉冲 | 操作说明常驻；得分仅在变化时更新并节流播报（勿每帧刷屏）；状态「进行中」；焦点在舞台时 WASD / 方向键移动、`P` / `Space` 暂停、`R` 重开 |
| **暂停 `paused`** | 进行中按 `P` / `Space` 或「暂停」按钮 | 游戏 / 计时 / 食物脉冲冻结；屏幕中央显示 `--arcade-overlay` 遮罩 + 不透明 `--arcade-surface` 面板：`PAUSED // 已暂停`、`按 P / 空格或「继续」恢复`、可带两条暂停竖条形状；无闪烁 / 呼吸动画；按钮文案切换为「继续」 | 状态区播报「已暂停」；不靠颜色 / 暗色遮罩单独表达（文字 + 面板 + 图标）；再按 `P` / `Space` 或按钮恢复；分数与棋盘保留；无循环动画；焦点不丢失、不困住 |
| **结束 `game over`** | 撞墙或撞到自己 | 冻结游戏；屏幕压暗 + 不透明 `--arcade-surface` 面板：`GAME OVER`（`--arcade-danger` + 文字 / 形状，非仅红色）、`SCORE` 与 `HI-SCORE` 最终值、若刷新最高分可显示 `NEW HI-SCORE` 文字 / 星形标记、提示 `按 R 重新开始` + 可点「重新开始」按钮；一次性 `--motion-tv-glitch` 420ms（面板 / 标题 1–2px 错位 + 极轻色差，2–3 步内静止；不循环） | 状态区播报「游戏结束，得分 N，最高分 M，按 R 重新开始」；面板文字全程可读；焦点保留在游戏舞台或原按钮，不强制弹窗；`R` / 重新开始按钮回到就绪（分数清零重开，或按玩法约定保留分数清零），不自动重开 |
| **声音切换（正交状态）** | 用户点击「声音：关 / 开」按钮 | 按钮文案 / 图标与 `aria-pressed` 同步；开启时仅在吃到食物 / 结束等事件播放极短合成提示音（Web Audio 生成，无音频文件），默认**关 / 静音**；无自动播放、无背景音乐 | 原生按钮、可见文字（不只用图标 / 颜色）；可访问名「开启声音」/「静音」；`aria-pressed` 同步；Web Audio 不可用时隐藏或不显示该按钮，不呈现无功能假按钮；无声音也能完整玩与读状态 |

- **最高分与分数**：`SCORE` 从 `0000` 起（等宽 / 补零，位数按实现，至少 4 位，固定槽位不跳动）；`HI-SCORE` 初始 `0000`，只来自本机当前会话或可用的本地存储（存不可用则退化为当前会话）；不联网、不预填虚构分数、不改写站点 localStorage 其他键。
- **`INSERT COIN`**：可选装饰 / 气氛文字（小号 `--arcade-text-muted`，`aria-hidden="true"`）；不是投币要求、不是按钮、不遮住 `PRESS START`，不加付费 / 支付 / 跳转；待机或就绪可显示，开机后可不显示。
- **文案语言**：`SNAKE // 198X`、`PRESS START`、`SCORE`、`HI-SCORE`、`PAUSED`、`GAME OVER`、`TIMEWARP`、`INSERT COIN` 为屏幕内短标签；主要操作与状态说明配中文（`点击或按 Enter / 空格开机`、`按方向键 / WASD 开始`、`已暂停`、`按 R 重新开始`、`声音：关` 等），不要求用户理解英文俚语。

#### 键盘、触屏与焦点

- **可聚焦控件**：优先原生 `<button type="button">`；开机按钮为屏幕内待机主按钮（真实语义、可 Tab、Enter/Space 触发原生 click，不靠 `div onclick`）；游戏舞台为 `div role="application" tabindex="0"`（仅舞台自身，不给整个页面加 `role="application"`），带 `aria-label` 与 `aria-describedby`，可用方向键 / WASD；暂停 / 继续、重新开始、声音按钮与触屏方向键全部为原生 `<button>`。装饰旋钮 / 铭牌 / 天线 / 扬声器 / 指示灯 `aria-hidden="true"` 且不进入 Tab 顺序。
- **焦点顺序**：与视觉 / DOM 顺序一致：分区标题 `h2#snake-tv-heading`「复古电视机 · 贪吃蛇」（不可聚焦）→ 屏幕开机按钮（待机 / 开机阶段）→ 游戏舞台（开机后可就绪）→ 触屏方向键（可见时）→ 暂停 / 继续 → 重新开始 → 声音；Tab 可正常离开电视到页脚，不设置焦点陷阱、不 `autofocus`、不在滚动进入视口时抢焦点。开机完成 / 跳过后，仅当焦点仍在电视模块内时移到游戏舞台并播报「已开机，按方向键或 WASD 开始」；若用户已 Tab 走，不抢回焦点。游戏结束 / 暂停不强制弹窗、不丢焦点。
- **键盘映射**（事件只绑定在电视模块内；焦点不在电视模块时不响应，不劫持全站按键）：

| 按键 | 生效状态 / 条件 | 行为 |
|---|---|---|
| `Tab` / `Shift+Tab` | 任意 / 页面焦点在电视内 | 正常移动焦点，永不拦截、不当作跳过开机，焦点环完整可见 |
| `Enter` / `Space` | 焦点在原生开机按钮（待机）；或焦点在游戏舞台（就绪 / 局末的重新开始按钮） | 原生按钮点击开机 / 重新开始；就绪态 `Enter` / `Space` 可作为开始；不重复触发 `click` 与全局监听（按钮激活时不重复处理暂停） |
| 任意普通键 / 点击 / 触摸 | 开机穿越 1.36s 期间 | 立即跳过至就绪；`Tab`、带 Ctrl / Meta / Alt 的浏览器 / 系统快捷键不拦截、不算跳过；纯修饰键不触发 |
| `WASD` 与 `↑ ↓ ← →` | 焦点在电视模块内且状态为就绪 / 进行中；在游戏舞台或非表单控件上 | 就绪态开始移动并设定方向；进行中改变方向（忽略 180° 反向或按游戏规则处理）；就绪 / 进行中调用 `preventDefault()` **防止页面滚动**；暂停 / 结束 / 待机不拦截方向键滚动；不拦截 Tab |
| `P` | 焦点在电视模块内且状态为进行中 / 暂停 | 暂停 / 继续切换；其他状态忽略；不响应浏览器快捷键组合 |
| `Space` | 焦点在游戏舞台且状态为进行中 / 暂停（非原生按钮目标） | 暂停 / 继续；焦点在原生按钮上时保留按钮默认激活语义，不双重触发暂停 |
| `R` | 焦点在电视模块内且已开机（就绪 / 进行中 / 暂停 / 结束） | 立即重新开始一局（分数清零、蛇与食物重置、状态到就绪 / 进行中）；待机 / 开机中不响应（开机中任意键先按跳过处理） |

- 焦点环：屏幕内控件与游戏舞台使用 `2px solid --arcade-focus`、外偏移 `3px`（可用内缩 / 留白保证不被圆角玻璃 `overflow` 裁切）；机壳 / 控制条按钮使用 `2px solid --tv-focus`、外偏移 `3px`；`outline: none` 仅在同时提供等效可见替代时允许，不依赖 hover / 颜色。焦点环不得被屏幕圆角、木框、按钮容器裁掉。
- **触屏**：
  - 屏幕下方控制区提供原生方向键：4 个 ≥ **44×44px** 的按钮（设计目标 48×48px，间距 ≥8px）十字排列（上 / 左 / 下 / 右），各带可见箭头与 `aria-label`「向上 / 向左 / 向下 / 向右」；位于电视下方，**不覆盖屏幕 / 游戏画面 / HUD**，不依赖 hover；在 `(any-pointer: coarse)` 设备或 ≤899px 视口显示，宽屏精确指针设备可隐藏（隐藏时不进入焦点顺序）。
  - 可选滑动：支持在画布上滑动（阈值约 24px，取主轴方向）改变方向；`touch-action: none` 只作用于游戏画布本身，页面其余区域可正常纵向滚动；D-pad 始终是最低保障，滑动不是唯一控制方式；滑动不误触页面滚动 / 缩放；页面缩放（双指 / 浏览器缩放）不被全局禁用。
  - 暂停 / 继续、重新开始与声音按钮在触屏同样可见、可点、命中区 ≥44×44px；`touch-action: manipulation` 只用于按钮，不禁用页面缩放；按钮按下态用边框 / 位移 / 文案变化（不只颜色）。
- 触控目标：D-pad 48×48px，其余按钮最小 44×44px（含内边距），相邻 ≥8px；375px 下控制条可换行，不与屏幕或页脚重叠。

#### Canvas 可访问性、无 JS 与真实状态

- **名称 + 玩法说明**：`<div role="application" tabindex="0" aria-label="贪吃蛇游戏区域" aria-describedby="snake-tv-help snake-tv-status">` 内放 `<canvas role="img" aria-label="贪吃蛇游戏画面：30×24 格网格，包含蛇和食物" aria-describedby="snake-tv-help">`；可见的 `<p id="snake-tv-help">` 在屏幕下方 / 电视下方完整写明玩法：「玩法：用 WASD 或方向键控制蛇在 30×24 格中移动，吃到食物得分；撞墙或撞到自己游戏结束。P 或空格暂停，R 重新开始。待机时点击或按 Enter / 空格开机；触屏可用屏幕下方方向键或滑动；声音默认静音，可开启。」（文案可润色但信息不得缺失；无 JS 时同样可见）。
- **状态文字**：`<p id="snake-tv-status" role="status" aria-live="polite" aria-atomic="true">`（或等效状态区）只播报状态变化（待机 / 正在开机 / 就绪 / 已暂停 / 继续 / 游戏结束 + 最终得分与最高分 / 重新开始），不逐帧 / 每格播报；HUD 分数 / 最高分用 DOM 文本输出，Canvas 只是画面增强，不把关键数值只画在像素里。
- **颜色不唯一**：蛇身圆角分段 vs 蛇头（有两只深色眼睛 + 更亮 + 朝前）+ 菱形 / 星形食物；暂停面板有 `PAUSED // 已暂停` 文字 + 暂停形状，结束有 `GAME OVER` 文字 + 形状 + 分数面板，按键有边框 / 文案 / `aria-pressed`，焦点有实线轮廓；指示灯状态由屏幕文字 / `aria-live` 重复表达；不靠色相或亮度单独传达任何状态。
- **无 JS / 脚本失败**：
  - 初始 HTML 的屏幕内保留**降级层**：可见文案「**开启 JavaScript 可玩贪吃蛇**」+ 静态电视外壳 / 屏幕（纯 CSS / 内联 SVG）与完整玩法说明；不靠 JS 才显示降级文字、不隐藏它、不出现空白屏幕。
  - 仅当电视脚本成功初始化后，才在模块根节点加状态（如 `data-snake-ready`）切换为待机可交互层并显示原生开机按钮；JS 被禁用、脚本加载失败或初始化抛错时降级层持续可见，不出现可聚焦的死按钮 / 假控件；电视错误隔离，不影响站点其他链接、导航、主题切换或首屏。
  - 无 Canvas 2D / 初始化失败：保留静态外壳与说明，降级文案改为「当前浏览器无法运行贪吃蛇（需要 Canvas）」或保留「开启 JavaScript 可玩贪吃蛇」；声音不可用不影响游戏。
- **主题隔离**：`[data-arcade="snake"]` 内所有屏幕 / 机壳颜色来自第 2 节独立 token；屏幕外标题 / 说明 / 控制条文字使用站点 `--color-*`；切换站点 `data-theme` 不改变 CRT 屏幕色、机壳色、分数、当前游戏状态，也不重置游戏或闪屏；`color-scheme: dark` 只作用于电视模块 / 屏幕；站点 `--color-*` 不进入屏幕，`--arcade-*` / `--tv-*` 不溢出模块。

#### 声音（可选、默认静音）

- 声音是可选增强：**默认关闭 / 静音**，不自动播放，不在页面加载、滚动进入或开机动画期间未经允许出声；通过原生按钮「声音：关 / 开」切换，`aria-pressed` 与可见文字 / 图标同步，按钮命中区 ≥44×44px。
- 仅在用户主动开启后，用 Web Audio 合成极短、音量克制的提示音（例如吃到食物 / 游戏结束）；不加载 / 不请求任何音频文件，不播背景音乐；静音时完全无声。
- 不使用声音作为唯一反馈：得分、暂停、结束、最高分始终有文字 / 形状 / 状态区提示；不支持 Web Audio 时隐藏或禁用声音按钮（不显示可聚焦的无效控件），游戏仍可静音完整游玩。

#### 性能与降级

- 静态机壳、屏幕、木纹、格栅、天线、雪花、说明文字全部为 HTML / CSS / 内联 SVG，不发起网络请求；电视游戏脚本使用原生 JS + Canvas 2D，无第三方库 / 框架 / WebGL / 外链字体 / 图片 / 音频。脚本 `defer` / 非阻塞，游戏逻辑与绘制在用户激活后按需初始化；首屏（Hero / 简介 / 项目）不依赖电视脚本，LCP / CLS 不被影响；为电视模块预留固定 `aspect-ratio` 槽位避免脚本初始化时跳动。
- 渲染：逻辑网格固定 30×24；每 tick 或状态变化才重绘，不空转 60fps；待机 / 开机动画结束 / 暂停 / 结束 / 页面不可见（`visibilitychange`）或电视滚出视口时停止循环与绘制（可用 IntersectionObserver，不支持则至少按 visibility / 暂停停）；DPR 上限 2（低性能设备 1）；Canvas 不逐帧使用 `shadowBlur` / CSS `filter` / 大面积模糊；扫描线 / 暗角是静态叠加层；可选 `--arcade-glow` 用低透明度形状 / 渐变预览而非重滤镜。
- 降级顺序（低性能 / 弱设备）：关闭可选光晕 → 关闭食物脉冲 / 轻色差扫描带 → 保留静态扫描线（或降透明度）→ 保留棋盘网格、蛇身 / 蛇头形状、食物形状、HUD 数字、状态文字与全部控制；任何降级不隐藏状态、不禁用操作、不降低对比度到阈值以下。`prefers-reduced-motion: reduce` 直接采用无动画静态版本（跳过开机、无脉冲 / 得分缩放 / glitch / 色差扫描），游戏仍可完整游玩。
- 性能预算：不引入新运行时依赖；按 `docs/plan.md` v1.6（`94f7db1`）首页总 JS ≤ 25 KB gzip（含 TV 脚本），`/projects/`、`/about/` 仍 ≤ 10 KB gzip；首页 Lighthouse 移动端 Performance / Accessibility / Best Practices / SEO 仍 ≥ 95（见第 11 节）。

## 7. 响应式规则

断点 token：`--breakpoint-sm: 640px`、`--breakpoint-md: 900px`、`--breakpoint-lg: 1200px`。

| 视口 | 规则 |
|---|---|
| `375–639px` 手机 | 页面左右边距 20px；全站单列；标题按可用宽度缩放；正文宽度 100%；页眉紧凑可换行 / 纯 CSS 折叠，页眉总高尽量 ≤112px；首页 Hero 上内距 24–28px，375×667 首屏可见 Hero 上方身份行 `profile.headline`「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、姓名、「关于我」与已配置的 GitHub / 联系入口；个人简介摘要单列最大 672px，`focus` 标签可换行；ProjectCard 单列、内距 16px、间距 16px，整卡可点，编号 `01` / `02` 与关键词完整换行；首页固定四块 Hero → 简介 → 项目 → 复古 CRT 电视，电视在项目区之后、页脚之前，**不进入 375×667 首屏**；电视宽度 100%（375px 视口下约 335px）等比缩放不溢出，屏幕内 30×24 棋盘约 275–300px 宽、HUD 折成 2 行，屏幕外触屏方向键每个 ≥44×44px（目标 48px）、间距 ≥8px 且不遮挡屏幕，暂停 / 重开 / 静音按钮同样 ≥44px；无最近写作区、不要求写作条数；按钮、主题切换与 GitHub（Hero / 项目区入口）命中区至少 44×44px。 |
| `640–899px` 大屏手机 / 小平板 | 页面左右边距 32px；首页 Hero 与简介保持单列；ProjectCard 两列、间距 16px，两张卡片并排占满一行，内距 24px；关于页单列长文；页眉简洁，导航可换行；电视居中最大宽度约 560px，屏幕 / 机壳等比缩放；粗指针设备显示触屏方向键与屏幕外按钮（≥44px）。 |
| `900–1199px` 桌面 | 页面左右边距 40px；ProjectCard 两列、间距 24px，两张卡片并排占满一行，内距 24px；首页 Hero 与简介单列、文案最大 672px；关于页长文最大宽度 672px；电视居中最大宽度约 660px，位于项目之后、页脚之前，完整机壳细节与键盘提示可见，精指针桌面可隐藏 D-pad 但保留暂停 / 重开 / 静音按钮；无文章界面。 |
| `1200px 及以上` 宽屏 | 容器最大宽度 1152px 并居中；ProjectCard 两列、间距 32px，两张卡片并排占满一行（每张约 560px）、内距 32px，以大卡片、大号编号 `01` / `02` 与陶土色细节突出项目主角地位；Hero 与简介文案仍限 672px，不因空间增加而拉长行宽；关于页长文保持 672px；电视居中最大宽度约 **720px**（屏幕内 30×24 棋盘约 600px 宽 / 逐格约 18–20px），与项目区之间留 `--space-12`–`--space-20` 呼吸空间，不放大成通栏背景或首屏主角；可增加分区留白。 |

### 375px 首屏与移动端验证

- 以 `375×667 CSS px` 为手机首屏基准：不滚动即可看清 Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）、`profile.name`（`h1`）、主按钮「关于我 →」，以及「GitHub 主页 ↗」（`hasGithub()` 为真时）；配置了联系时「联系」入口同样优先可见或紧贴其下换行。个人简介摘要与项目区按正常文档流紧随 Hero 之后，不要求塞进首屏，但 Hero 应紧凑，让「简介」标题或首张项目卡片在首屏底部附近可露出，形成继续滚动提示。首页固定四块（Hero → 简介 → 项目 → 复古 CRT 电视），电视位于项目区之后、页脚之前，**不在 375×667 首屏内**、不占用首屏主体；无最近写作区，不要求写作条数或文章空状态。
- **375px 电视与触屏验证：** 电视在滚动经过项目区之后出现，宽度 ≤ 页面可用宽度（约 335px），机壳 / 兔耳天线 / 旋钮 / 扬声器 / 铭牌 / 底座 / 静态阴影全部等比缩小且不超出视口，无横向滚动；屏幕内 30×24 棋盘（5:4）约 275–300px 宽、单格约 9–10px，蛇头双眼仍可辨、网格 / 蛇分段 / 食物菱形可区分；HUD `SNAKE // 198X` / `SCORE 0000` / `HI-SCORE 0000` 自动折成两行、不截断不溢出，字号不低于 12px；屏幕下方触屏方向键每个 ≥44×44px（目标 48×48）、间距 ≥8px，不遮挡屏幕 / HUD / 棋盘；暂停 / 重新开始 / 声音按钮 ≥44×44px；屏幕外玩法说明与按键提示完整可读（`开启 JavaScript 可玩贪吃蛇` 降级文案在 375px 同样完整不截断）；可选滑动不锁页面其他区域滚动。375px 首屏规则、Hero 入口与项目卡片阅读顺序不被电视改变。
- **1280px 电视验证：** 电视在项目区之后居中，最大宽度约 720px，机壳厚边圆 CRT、木纹外框、兔耳天线、旋钮 / 扬声器格栅 / 铭牌 / 指示灯 / 底座 / 静态投影完整显示，不溢出容器；屏幕内 30×24 棋盘约 600px 宽，`SCORE` / `HI-SCORE` / `SNAKE // 198X` 一行可读，键盘提示与屏幕外控制按钮（暂停 / 重开 / 静音，≥44px）齐全；与项目区之间留白清楚，不与 ProjectCard 抢视觉层级；1280px 下 `/projects/` 仍保持 v1.5 双列无电视 / iframe。
- Hero 不使用 `min-height: 100vh` 或垂直居中撑高；内容从页眉下方自然开始，375px 下不预留大头像 / 大图区域，不以省略号截断 Hero 身份行、姓名或入口文字。空间紧张时优先收紧 Hero 上下留白、按钮间距与页眉高度，或隐藏纯装饰几何字符，不移动身份行 / 入口到首屏之外。
- Hero 入场动效只做短促淡入 + 轻微上移（纯 CSS），在 375px 上不阻塞文字阅读与按钮点击；减少动效 / 无 JS 环境内容直接完整可见；滚动 reveal 不导致首屏内容空白。
- 手机规则从 375px 起验证；更窄屏幕使用流式缩放和换行，不出现水平页面滚动。代码与表格允许自身局部横向滚动。交互不能依赖 hover；长标题、中文标签、项目英文名 `cpp-snake-game` / `my-blog`、无空格 URL 和超长代码均需测试。
- `cpp-snake-game` 的 8 个关键词与 `my-blog` 的 7 个关键词在 375px 卡片内必须全部可见、自然换行且不溢出卡片 / 视口；整卡仍只有一个链接与一个焦点目标，触控区覆盖整张卡片。

## 8. 可访问性与真实状态

- 正文文字对背景对比度至少 4.5:1；大字号标题至少 3:1；最终组合须实际测量，不能仅按色板推定。ProjectCard 描述 / 语言 / 标签、个人简介标签、外链箭头与次级元信息在浅 / 深色下均需达到对应对比度（小号正文优先用 `--color-text-muted` 而非 `--color-text-subtle`）。
- 所有交互元素具有键盘可见焦点：`2px` 实线焦点环、外偏移 `3px`；使用 `:focus-visible`，不可 `outline: none` 后不补替代样式。ProjectCard 容器的圆角 / 布局不得裁掉卡片焦点环。电视屏幕内控件 / 游戏舞台用 `--arcade-focus`、机壳与控制条按钮用 `--tv-focus`，圆角玻璃 / 木框不得裁切焦点环；焦点顺序与视觉顺序一致，Tab 可随时离开，无键盘陷阱。
- 触控目标至少 44×44px；图标按钮提供名称；语义使用正确的 `<nav>`、`<main>`、`<article>`、标题层级、列表和 `<time datetime>`。ProjectCard 每张卡片是一个原生外链 `<a>`，只有一个 Tab 停靠点、无嵌套交互元素；可访问名称包含项目名并说明新标签打开；项目卡片网格以列表 / 卡片语义组织，分区标题与网格关联。电视触屏方向键至少 44×44px（目标 48px）、间距 ≥8px、位于屏幕外不遮挡画面；暂停 / 重开 / 静音按钮同样 ≥44×44px；可选滑动不是唯一控制方式；页面缩放不被禁用。
- 页面有唯一 `h1`（首页为 `profile.name`，项目页为「项目」，关于页为 `about.md` 的 `title`，404 为错误标题；文章列表为「文章」属暂停资产），跳过导航链接可直达主内容；图片有有意义的替代文字，纯装饰图 / 装饰箭头用空 `alt` 或 `aria-hidden="true"`。
- **外链可访问性：** 外链一律原生 `<a>` 且 `target="_blank" rel="noopener noreferrer"`；可见文案说明目的地，带可访问的「在新标签页打开」提示；同一页面多个外链的可访问名称可区分（项目卡片含项目名，GitHub 入口为「GitHub 主页」等）；键盘 Tab 顺序与视觉顺序一致，焦点环不被裁切。不要仅靠图标或颜色表示「这是外链」；新标签提示不能只靠一个 `aria-hidden` 的箭头。
- **电视键盘 / 触屏 / 焦点：** 「复古电视机 · 贪吃蛇」（`section#snake-tv` / `h2#snake-tv-heading`）的电视开机、触屏方向键、暂停 / 继续、重新开始、声音开关均为原生 `<button>` 或具备合适 role 的可聚焦控件（不得只给不可聚焦 `<canvas>` 监听全局键盘）；可 Tab 到开机按钮，Enter / Space 开机，开机后焦点进入可聚焦游戏舞台；WASD / 方向键移动，P / Space 暂停，R 重开；仅当焦点位于游戏舞台 / 电视控件且游戏进行中（必要时暂停态）拦截方向键与 Space 默认滚动，绝不全局劫持、不困住 Tab（见第 6 节）。屏幕内焦点环用 `--arcade-focus`、机壳 / 屏幕外控件用 `--tv-focus`（2px 实线 + 3px 外偏移）；触屏方向键每个 ≥44×44px（目标 48px）、间距 ≥8px，位于屏幕外不遮挡游戏；暂停 / 重开 / 静音按钮 ≥44×44px；可在屏幕滑动作为补充输入，不锁页面其他区域滚动。开机动效任意普通键 / 点击可跳过，不拦截 Tab / 系统快捷键，无焦点陷阱。
- **电视屏幕 / Canvas 可访问性：** 可聚焦游戏舞台使用合适 role（如 `role="application"`）与可访问名称，`aria-describedby` 指向可见玩法说明 `snake-tv-help` 与状态区 `snake-tv-status`；`<canvas role="img" aria-label="贪吃蛇游戏画面：30×24 网格" aria-describedby="...">` 有名称与玩法说明；玩法文字在无 JS 时也完整可见（不 `display:none`）。状态区 `role="status" aria-live="polite"` 播报开机 / 就绪 / 暂停 / 继续 / 结束及得分 / 最高分 / R 重开，不逐帧或每次移动刷屏；HUD `SCORE` / `HI-SCORE` 是 Canvas 外真实 DOM 文本。
- **电视不只靠颜色 / 无高频闪烁：** 蛇身分段与蛇头眼睛朝向、食物菱形 / 星形与蛇方块形状不同、暂停 / 结束面板文字 + 图形、按钮边框 / 按下形状、焦点环、得分数字与文字状态共同表达语义，不只用颜色；指示灯为辅助且有屏幕文字 / `aria-pressed`；无 JS / Canvas 失败有文字降级。严格避免每秒超过 3 次闪烁、持续频闪、全屏反色与循环 glitch：开机雪花 / 频道切换仅 320ms 内 ≤ 2–3 帧，食物脉冲 0.83 Hz 局部小图形，得分脉冲单次 280ms，GAME OVER glitch 单次 420ms 不循环，静态扫描线不闪；`prefers-reduced-motion` 全部取消（见第 4 / 6 节）。
- **电视声音：** 默认静音 / 关闭，不自动播放；声音为可选，由原生按钮「声音：关 / 开」+ `aria-pressed`（≥44×44px、可见焦点）控制；无外部音频文件，可由 Web Audio 合成短音，失败 / 不支持时静默降级且不显示假按钮；视觉与文字状态在静音时仍完整，不依赖声音。
- **状态不靠颜色：** 当前导航项（首页 / 项目 / 关于）、hover / focus / active 与空状态都有文字、边框、下划线或形状辅助；hover 不是获取信息的唯一方式，触屏设备上信息默认可见。plan v1.5 项目数据无独立状态字段，不显示自造状态标签。筛选胶囊选中态（属暂停文章资产）保留非颜色辅助规则。电视屏幕状态、蛇 / 食物、按钮与 LED 另按第 2 / 6 节非颜色规则执行。
- **减少动效与降级：** `prefers-reduced-motion: reduce` 时全部动效时长与位移 token（含 `--motion-tv-*` / `--motion-tv-glitch-shift`）归零，取消非必要 `animation` / `transition` 与平滑滚动；Hero 入场、滚动 reveal、项目卡上移、外链箭头位移、装饰线展开与环境浮动全部关闭，元素直接显示最终状态，不隐藏任何内容。电视开机序列直接跳过进入就绪可玩，无白线 / 雪花 / 年份滚动 / 色差 / 亮屏 / 食物脉冲 / 得分脉冲 / GAME OVER glitch，静态雪花 / 网格 / 文字仍可见且可正常游玩（无限循环动画必须显式 `animation: none`，不能只把时长设为 0ms）。无 JS 时页面内容、导航、电视玩法说明与「开启 JavaScript 可玩贪吃蛇」降级文案完整可用，游戏控件不以可用按钮出现、不影响站点其他链接与主题切换；滚动 reveal 仅使用纯 CSS 渐进增强，不支持时所有区块静态完整显示；主题脚本失败时仍按系统偏好显示。
- 主题变化需更新 `color-scheme`，并保证表单控件、滚动条、ProjectCard 表面与代码区域可读。电视屏幕 / 机壳使用作用域固定色板，不随主题变化；切换主题不改变 `--arcade-*` / `--tv-*`，也不重置或打断游戏。
- **真实数据与空状态：** `SITE.profile.github` 未配置时首页 Hero / 首页项目区 / `/projects/` / 关于页页首的 GitHub 入口全部不渲染；联系未配置时 Hero / 关于页 / 页脚均不出现空标签或假链接；`bio` 与 `focus` 都为空时首页简介整块隐藏；`PROJECTS` 为空时首页项目区整块隐藏、`/projects/` 显示「还没有添加项目。」（电视独立保留并保持降级 / 可玩状态）。当前首页无最近写作区，不显示「还没有文章。」、不要求写作条数；文章列表 / 标签索引的无文章 / 无标签空状态属暂停（不默认恢复）资产，不属当前验收。电视无 JS / 脚本失败 / Canvas 不可用显示「开启 JavaScript 可玩贪吃蛇」或等价文字降级，不空白、不留死按钮；`HI-SCORE` 无记录为 `0000`，不编造历史分数。不得出现空壳、`href="#"`、假按钮或占位卡片；长代码、长项目名、长标题及超长列表保持可用。

## 9. 深色模式与首屏防闪烁

- 默认跟随系统 `prefers-color-scheme`；用户主动切换后持久化其选择（例如 `localStorage`），手动选择优先于系统设置。
- `<html>` 使用 `data-theme="light"` 或 `data-theme="dark"`。CSS 变量以 `:root` 为浅色默认、`[data-theme="dark"]` 为显式深色；另用媒体查询实现未指定主题时的系统深色默认。完整实现见 token CSS。
- 首屏绘制前读取并应用有效的用户主题，避免先闪白再变暗。建议将极短、无外部依赖的主题初始化脚本置于 `<head>`，并设置 `<meta name="color-scheme" content="light dark">`；脚本失败时仍有系统偏好 CSS 回退。
- 切换控件应更新 `data-theme` 和持久化值；若用户清除存储，重新跟随系统。不得在服务端静态 HTML 中写死一个与系统偏好冲突的强制主题。
- 主题切换时按第 4 节仅对关键表面与文字元素的 `color` / `background-color` / `border-color` 做 `--motion-normal` 过渡，不延迟新主题生效、不造成布局跳动；`prefers-reduced-motion: reduce` 时 0ms 即时切换。
- 深色模式下 ProjectCard 使用 `--color-surface` 表面与 `--color-border` 边界，悬停边界、上移微动与强调色文字保持可辨；个人简介标签与关于页长文使用既有深色 token，不新增深色专用色值；文章区域属暂停资产，恢复时沿用既有深色 token。
- **复古 CRT 电视的主题隔离：** `[data-arcade="snake"]` 内 CRT 屏幕色板（`--arcade-*`）与奶油 / 木纹机壳（`--tv-*`）为固定值，**不随**站点浅 / 深主题重算；屏幕内始终 `color-scheme: dark`（作用域仅限电视模块，不扩散到页面）。站点切换主题时仅纸面、导航、文字等站点 token 按既有 `--motion-normal` 过渡，电视外观不变、不闪屏、不重置游戏或焦点；浅色模式下木纹外框 / 底座与静态阴影界定奶油机壳，深色模式下奶油机壳在暖黑纸面上自然显轮廓。`--arcade-*` / `--tv-*` 不写入主题选择器，也不被 `[data-theme]` 覆盖；站点 `--color-*` 不进入屏幕。

## 10. 个人风格细节

- **刊物式页眉：** 28px 方框 `M` 标记、短陶土色竖线、衬线站名，形成可复用的文字型识别。
- **扉页式 Hero：** Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）、大号衬线姓名、入口与陶土色短线构成个人作品集扉页；可配低透明度几何字符 / 页码式记号作背景，不放头像占位图或装饰插画，靠排版、留白与少量几何细节建立识别。
- **作品集主角：** 项目区是页面视觉重心：两张大尺寸 ProjectCard 并排（手机单列），带大号装饰编号 `01` / `02`、清晰的项目名、完整描述、全部关键词与「在 GitHub 查看 ↗」；大号编号、陶土色短线、边框与克制的悬停微动共同形成记忆点，不靠彩色大图标、缩略图或状态徽章。
- **适度大胆的编辑感：** 在暖纸 / 墨色 / 陶土红基础上，允许大号衬线页码 / 项目编号、几何字符（`+`、`○`、`↗`、斜线）、较粗的陶土色短线与更明显的卡片层级；所有装饰必须 `aria-hidden`、低对比干扰、不压正文、不影响 375px 首屏。
- **分隔线：** 使用 1px 语义边框；分区标题旁 24px 陶土色短线在 reveal 时展开，不重复装饰每个段落。
- **有节奏但克制的动效：** Hero 扉页依次入场、项目卡进入时轻微 reveal、悬停微动与外链箭头位移统一使用第 4 节 token 与缓动；动画只强调层级与反馈，不抢占阅读，不在正文段落逐段出现。电视开机 / 穿越与游戏反馈使用第 4 节作用域动效，只由用户激活触发且可跳过。
- **复古电视机 · 贪吃蛇（首页收尾）：** 项目区之后、页脚之前放一台奶油色 / 木纹机壳、厚边圆玻璃、兔耳天线、旋钮、扬声器格栅、铭牌与指示灯的 70 / 80 年代复古电视，屏幕内是独立绿 / 琥珀 CRT 色板的 30×24 贪吃蛇；与暖纸、墨色、陶土红形成温馨反差而非全页霓虹街机。电视是项目主角之后的互动收尾，不进入首屏、不抢项目层级，纯 CSS / SVG 几何 + 原生 Canvas，不加外链素材或字体。
- **边注感（待恢复资产）：** 宽屏文章目录作为轻量侧栏、窄屏折叠进正文前的规范随文章详情暂停（不默认恢复），仅作待恢复资产保留，不属当前实现与验收。
- **留白：** 让首页 Hero、简介、项目与电视之间保持清楚的节奏；项目区可更舒展，电视作为最后一块在其后自然出现；375px 首屏优先身份与入口完整，不把留白堆到入口之前，也不因电视把首屏撑高。
- **文章资产（暂停，不默认恢复）：** 期号式元信息、文章标签、归档与 `PostCard` 的编辑感规范作为待恢复资产保留，不属当前实现与验收；不进入项目卡片、首页 Hero 或当前导航；当前首页不设「最近写作」。

## 11. 实现交接

执行时直接引入 [`design-tokens.css`](./design-tokens.css) 与新增作用域 token：站点既有 `--color-*`、既有动效 token 与 v1.5 规则保持不变；v1.6 仅新增 `[data-arcade="snake"]` 作用域内的 `--arcade-*` / `--tv-*` 色板与 `--motion-tv-*` / `--ease-tv-step` 动效 token（定义见 `design-tokens.css`，说明见 §2 / §4）。样式引用语义变量，不重复定义颜色、字号、间距、圆角、断点与动效值；电视屏幕 / 机壳颜色仅用 `--arcade-*` / `--tv-*`，站点其他部分只用 `--color-*`；实现不写裸时长 / 缓动 / 位移值。本规范 v1.6 已与 `docs/plan.md` v1.6（commit `94f7db1`）对齐：首页固定四块「Hero → 个人简介摘要 → 项目 → 复古 CRT 电视（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，`section#snake-tv` / `h2#snake-tv-heading`「复古电视机 · 贪吃蛇」）」；无新增路由 / 独立游戏页 / iframe / 项目页预览，三项导航、`ProjectCard` 与 `/projects/` 不变；电视采用 30×24 网格、`TICK_MS=100`、`SCORE_PER_FOOD=10`、`INPUT_QUEUE_MAX=3`、`START_LENGTH=3`、`localStorage` 最高分（`snakeTv.highScore`）、默认静音、开机可跳过、reduced-motion 与无 JS 回退；首页总 JS ≤ 25 KB gzip（含 TV 脚本；`/projects/`、`/about/` 仍 ≤ 10 KB gzip）、Lighthouse 移动端首页（含 TV）四项 ≥ 95。无文章界面、文章暂停（不默认恢复）、`ProfileSummary`、`ProjectCard`、`/projects/`、`SITE.profile.headline/bio/focus/github`、`hasGithub()`、`PROJECTS`（默认 2 个：`cpp-snake-game`、`my-blog`）与 `homeProjectCount: 2` 均沿用 v1.5 个人作品集基线并在 plan v1.6 中保持；`homeLatestCount` 不属当前范围。实现不自行增补路由、字段或状态；文章数据、摘要长度、分页与 RSS 生成属暂停（不默认恢复）资产，恢复时再定；本规范不包含业务逻辑或部署配置；不添加外部字体、外部图片、外部音频或第三方脚本 / 动效库。

### 对齐状态

本规范 v1.6 已与 `docs/plan.md` v1.6（`94f7db1`）对齐：首页固定四块 Hero → 简介 → 项目 → 复古 CRT 电视（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，`section#snake-tv` / `h2#snake-tv-heading`「复古电视机 · 贪吃蛇」）、无新增路由 / iframe、三项导航与 `ProjectCard` 不变、文章暂停（不默认恢复）及既有 v1.5 页面范围均保持；电视按 plan v1.6 对齐 30×24、`TICK_MS=100`、`SCORE_PER_FOOD=10`、`INPUT_QUEUE_MAX=3`、`START_LENGTH=3`、`localStorage` 最高分、默认静音、开机可跳过、reduced-motion 与无 JS 回退、首页 JS ≤ 25 KB gzip 与 Lighthouse ≥ 95；关键对齐点见 §13。

实现后验收至少覆盖：

- 375px（`375×667`）首页首屏：Hero 上方身份行 `profile.headline`（「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）、姓名「刘黄」、「关于我 →」与 GitHub（配置时）可见；页面无横向滚动；首页固定四块 Hero → 简介 → 项目 → 复古 CRT 电视（`section#snake-tv` / `h2#snake-tv-heading`「复古电视机 · 贪吃蛇」，电视在项目区之后、页脚之前，**不在 375×667 首屏内**）；无最近写作区、不要求写作条数；简介区 `bio` / `focus` 占位与项目卡片单列可读；电视 375px 宽约 335px 内等比缩放，机壳 / 天线 / 底座 / 控制条不溢出，屏幕内 30×24 棋盘 ~275–300px 宽可辨，触屏方向键与暂停 / 重开 / 静音按钮 ≥44×44px 且不遮屏幕。
- 首页区块顺序固定为 Hero → 简介 → 项目 → 复古 CRT 电视（四块，电视之后紧接页脚）；完全无「最近写作」区、无文章条数要求、无文章空状态、无标签区；项目区仍是视觉主角，电视为项目之后的互动收尾，不在首屏抢占主体。
- 电视外观与资源：纯 CSS / SVG 几何机壳（奶油色 / 木纹、厚边圆 CRT、兔耳天线、旋钮 / 按键、扬声器格栅、铭牌、指示灯、底座 / 静态阴影），**零外部图片 / 贴图 / 字体 / 音频 / 第三方库**；电视居中、最大约 720px（1280px），375px 等比缩小不溢出；深 CRT 与暖纸反差按第 2 / 6 节；屏幕独立 `[data-arcade="snake"]` 色板不写入 `:root` / 主题选择器，站点浅 / 深切换不改变屏幕 / 机壳颜色、不重置游戏、不闪屏，`--arcade-*` / `--tv-*` 不外泄到导航 / 项目卡 / 页脚。
- 电视画面与状态：屏幕 `30×24` 网格（5:4）不变形；蛇身圆角分段、蛇头两只深色眼睛指示方向、食物菱形 / 像素星慢脉冲、网格、`SCORE` / `HI-SCORE`（等宽不跳动）、`SNAKE // 198X`；待机静态雪花 / `点击开机 / PRESS START` / 可选 `INSERT COIN`（仅装饰）；点击 / 键盘激活后播放 1–1.6s 穿越（白线 240ms → 雪花 / 频道 320ms → 年份滚动 / `TIMEWARP` 380ms → 轻色差扫描 240ms → 亮屏 180ms，总 1360ms），任意普通键 / 点击 / 触摸可跳过，不自动播放；就绪后首次方向 / WASD / Enter / Space / 触屏方向开始；进行中 P / Space 暂停（面板 `PAUSED // 已暂停`）、R 重开；GAME OVER 面板显示最终 `SCORE` / `HI-SCORE` + `按 R 重新开始`；`HI-SCORE` 无记录为 `0000`、不编造、不联网；得分脉冲 280ms、食物脉冲 0.83 Hz、GAME OVER glitch 单次 420ms、扫描线静态；无高频闪烁（< 3 Hz，实际无持续闪烁）。
- 电视键盘与焦点：焦点顺序 跳过链接 → 主导航 → 主题切换 → Hero 入口 → 简介「更多 →」→ 项目区链接 / 每张卡片 → 电视开机按钮（待机）→ 游戏舞台 / 控制按钮（就绪后；可见触屏方向键时含方向键）→ 页脚（已配置联系）；`Enter` / `Space` 开机，开机后焦点进入可聚焦游戏舞台（`aria-label` + `aria-describedby`），`WASD` / 方向键移动、`P` / `Space` 暂停、`R` 重开；仅焦点在游戏舞台 / 电视模块且游戏进行中时拦截方向键与 Space 防页面滚动，不全局劫持、不困住 Tab、不抢滚动焦点；焦点环 2px + 3px 外偏移（屏幕内 `--arcade-focus`，机壳 / 控制条 `--tv-focus`），不被圆角 / 容器裁切；无焦点陷阱。
- 电视触屏 / 可访问性 / 声音：屏幕外方向键 ≥44×44px（目标 48px）、间距 ≥8px、不遮挡屏幕，可选滑动不锁页面其余滚动、不禁用缩放；暂停 / 重开 / 声音按钮 ≥44px 且都有可见文字 / 名称；`<canvas role="img" aria-label="贪吃蛇游戏画面：30×24 网格" aria-describedby="…">` 有名称与玩法说明，舞台可聚焦合适 role，状态区 `aria-live="polite"` 只播报状态 / 结束 / 重开、不刷屏；所有状态由文字 + 形状 + 颜色（颜色非唯一）表达；声音默认静音，按钮带 `aria-pressed`，Web Audio 不支持的降级不显示假按钮；`prefers-reduced-motion: reduce` 下无开机 / 雪花动效 / 脉冲 / 得分缩放 / glitch / 色差，直接静态待机 / 可玩，无限循环显式关闭；无 JS 时静态 TV 屏幕与说明完整显示「开启 JavaScript 可玩贪吃蛇」+ 玩法 / 控制文字，无死按钮，其他链接、导航与主题切换不受影响；Canvas 不可用 / 初始化失败显示文字降级。
- 电视性能与降级：纯原生 CSS / SVG / Canvas 2D，无第三方库 / WebGL / 外链资源；位于项目区之后不进入首屏、不参与 Hero 入场，固定尺寸槽位避免 CLS，不阻塞 LCP；游戏脚本 deferred / 激活后按需初始化，待机 / 暂停 / 结束 / 页面隐藏 / 滚出视口不运行循环或绘制；DPR ≤ 2（低性能可 1x），帧耗时高时依次关闭光晕、色差 / 扫描带、脉冲，保留网格 / 蛇 / 食物 / 文字 / 输入；JS 体积按 plan v1.6（94f7db1）首页总 JS ≤ 25 KB gzip（含 TV 脚本；`/projects/`、`/about/` 仍 ≤ 10 KB gzip）；Lighthouse 移动端首页 Performance / Accessibility / Best Practices / SEO ≥ 95（`/projects/`、`/about/` 仍按原基线 ≥ 95）。
- 项目内容严格为 `cpp-snake-game` 与 `my-blog` 两张卡片：描述与全部关键词逐项核对第 6 节文案，不出现清单之外的第三个项目，不出现编造的仓库 URL / 语言 / 标签；`ProjectCard` 与 `/projects/` 保持 v1.5（整卡单个 GitHub 外链、无嵌套交互元素、无试玩预览 / iframe / 电视 / 额外 CTA、不新增详情页或游戏路由）。
- 900px 与 1280px：ProjectCard 两列布局、两卡并排等高、底部「在 GitHub 查看 ↗」对齐；1280px 大卡片内距与大号编号 `01` / `02` 符合第 6 / 7 节；字段缺失时正常降级。
- 每张 ProjectCard 为单个外链：源码检查 `target="_blank"` 与 `rel="noopener noreferrer"`，无嵌套交互元素，整卡点击命中，可访问名称包含项目名并说明新标签打开。
- 深色模式：Hero、个人简介、ProjectCard 边界与文字、关于页与外链对比度可读（文章区域属暂停资产，不属当前验收）；主题切换颜色过渡平滑无闪烁；电视 `[data-arcade="snake"]` 色板 / 机壳色不随站点浅 / 深主题变化、不污染 `:root` / `[data-theme]`，切换主题不重置或闪动游戏屏幕。
- 外壳核对：主导航仅「首页 / 项目 / 关于」+ 主题切换，当前项映射 `/` 首页、`/projects/*` 项目、`/about/*` 关于；无文章入口，无文章界面；页脚仅版权 / `footerNote` 与已配置联系入口（无 RSS）；页眉 / 页脚均无 GitHub 入口；GitHub 入口仅出现在首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」，未配置 `profile.github` 时全部隐藏。
- 键盘走查：跳过链接 → 主导航（首页 / 项目 / 关于）→ 主题切换 → Hero 入口 → 简介「更多 →」→ 项目区链接与每张卡片（每卡一个 Tab 停靠点）→ 「复古电视机 · 贪吃蛇」分区（`section#snake-tv` / `h2#snake-tv-heading`：开机按钮 → 开机 / 就绪后游戏舞台 → 触屏方向键（可见时）→ 暂停 / 继续 → 重新开始 → 声音）→ 页脚（已配置联系）；焦点可见且不被裁切；外链均带 `target="_blank"`、`rel="noopener noreferrer"` 与新标签提示；Tab 永不被电视困住；无文章导航、最近写作、RSS 入口或独立游戏入口。
- 状态与空态：`bio` / `focus` 均为空、项目为空 / 部分字段缺失、GitHub 未配置、联系未配置；首页无文章空状态、不要求写作条数；不出现空壳、假按钮或假链接（文章 / 标签空状态属暂停资产）；电视无 JS 显示「开启 JavaScript 可玩贪吃蛇」与完整玩法 / 控制说明、无死按钮；无 Canvas / 初始化失败显示文字降级；`HI-SCORE` 无记录为 0000；声音默认静音、可选开启，不支持 Web Audio 时不显示假按钮。
- 动效验收：Hero 入场按顺序且总时长 ≤ ~700ms；滚动 reveal 仅在支持环境渐进出现且只播一次，文章正文（暂停资产）不逐段出现；ProjectCard 悬停上移不超过 3px 且无缩放 / 弹跳；外链箭头悬停位移不引起重排；主题切换无布局跳动；装饰线与几何字符不遮挡内容；电视开机仅由用户激活触发，按 白线 240ms → 雪花 / 频道 320ms → 年份 / TIMEWARP 380ms → 轻色差扫描 240ms → 亮屏 180ms 顺序播放，总长 1.36s（要求 1–1.6s，对应 token），任意普通键 / 点击 / 点击屏幕可跳过，不自动播放、不循环；游戏反馈无高频闪烁 / 频闪（≤3 Hz 约束且设计无重复闪），食物脉冲 0.83 Hz、得分脉冲单次 280ms、GAME OVER glitch 单次 420ms 不循环；开启 `prefers-reduced-motion: reduce` 后站点既有动效与电视开机 / 脉冲 / 得分缩放 / glitch 全部关闭（无限动画 `animation: none`），电视直接进入待机 / 就绪可玩且内容完整可见；禁用 JS 后所有内容（含 reveal 区域与电视降级文案 / 说明）完整可见；动效以纯 CSS 为主、不强制新增 JS（若实现可选轻量原生增强脚本，按 `docs/plan.md` v1.6（`94f7db1`）：首页 JS ≤ 25 KB gzip、`/projects/` 与 `/about/` ≤ 10 KB gzip、无第三方动效库）、CLS 为 0、Lighthouse 移动端 ≥ 95。
- 关于页顺序与信息分工正确（关于我标题、姓名 + `profile.headline` 身份行、一人简介、最近在做、写作与兴趣、联系）；404 保留「回到首页」`/` 与「查看项目」`/projects/` 两个出口；文章列表 / 详情 / 标签 / 归档 / RSS 不属当前验收（暂停，不默认恢复）。

## 12. 修订记录

| 版本 | 日期 | 修订内容 | 维护 |
|---|---|---|---|
| 1.6 | 2026-12-25 | 按负责人 2026-12-25 范围纠正（D11），在 v1.5 个人作品集规范基础上新增**首页项目区之后、页脚之前的复古电视机 · 贪吃蛇区块**（首页固定四块 Hero → 个人简介摘要 → 项目 → 电视）：奶油 / 木纹机壳、厚边圆 CRT、兔耳天线、旋钮 / 扬声器格栅 / 铭牌 / 指示灯 / 底座 / 静态阴影全部纯 CSS / SVG 几何，无外部图片 / 字体 / 音频 / 第三方库；新增作用域限定在 `[data-arcade="snake"]` 的独立 CRT 色板与 `--tv-*` 硬件色（不写入 `:root` / `[data-theme]`，不污染站点主题）以及 `--motion-tv-*` / `--ease-tv-step` 动效 token；屏幕 30×24 网格（5:4）、圆角分段蛇身 / 有眼方向蛇头 / 高光、菱形或星形食物慢脉冲、`SCORE` / `HI-SCORE` / `SNAKE // 198X`，待机（静态雪花 / 点击开机 / `PRESS START` / 可选 `INSERT COIN`）、1–1.6s 五阶段开机穿越（白线展开 → 雪花 / 频道切换 → 年份数字 / `TIMEWARP` → 轻色差扫描 → 亮屏，任意普通键 / 点击 / 触摸可跳过）、就绪、进行中、暂停、GAME OVER（分数 / 最高分 / R / 按钮重开），默认静音可选声音；无高频闪烁、reduced-motion 直接待机 / 可玩且无 glitch / 脉冲，低性能 CSS / Canvas 降级；键盘 Enter / Space 开机、WASD / 方向键移动、P / Space 暂停、R 重开并在游戏时拦截方向键防页面滚动，触屏方向键 ≥44px（目标 48px）不挡屏幕或滑动补充，canvas 有可访问名称 + 玩法说明、状态文字 / 形状不只靠颜色，无 JS 显示「开启 JavaScript 可玩贪吃蛇」且不影响其他站点链接 / 主题切换；更新首页线框、组件规范、响应式 375px / 1280px、可访问性、深色隔离、§11 验收与 §13；**不新增路由 / 独立游戏页 / iframe / 项目页预览，不改三项导航 / ProjectCard / `/projects/`**；已与 `docs/plan.md` v1.6（`94f7db1`）对齐。 | 产品与设计负责人（pm） |
| 1.5 | 2026-12-25 | 按负责人 2026-12-25 需求与 `docs/plan.md` v1.5 对齐：当前范围收窄为个人作品集展示网页（首页 Hero → 个人简介摘要 → 项目、项目页 `/projects/`、关于页 `/about/`、404）；主导航改为三项「首页 / 项目 / 关于」+ 主题切换，当前项映射 `/` 首页、`/projects/*` 项目、`/about/*` 关于，页眉 / 页脚均无 GitHub 入口；首页完全移除「最近写作」，移除文章条数（`homeLatestCount`）与首页文章 / 标签空状态要求，更新首屏与 375px 验收；文章列表 / 详情 / 标签 / 归档 / RSS 规范标记「暂停（不默认恢复）」，`PostCard` 等保留为待恢复资产，不属当前实现与验收；清除组件 / 响应式 / 可访问性 / 深色 / 风格 / 验收 / 键盘走查中的文章导航与最近写作当前要求；`ProjectCard` 及既有动效 / 无 JS / `prefers-reduced-motion` / 动效 token 规则保持不变，不改 `docs/design-tokens.css`。 | 产品与设计负责人（pm） |
| 1.4 | 2026-12-25 | 按已上线实现与 `docs/plan.md` v1.4 4.3 同步 `my-blog` 项目描述与 7 个关键词，补齐 `GitHub Actions / 静态部署`；`cpp-snake-game` 的 8 个关键词与 `language: C++` 保持不变。 | 产品与设计负责人（pm） |
| 1.4 | 2026-12-25 | 按负责人 2026-12-25 两轮需求修订并与 `docs/plan.md` v1.4（commit `c91252d`）对齐：定位为个人作品集展示网页；显示名占位「刘黄」，Hero 上方身份行即 `profile.headline`「汕头大学计算机科学与技术大一 · 往 AI 全栈走」，`profile.bio` / `profile.focus` 保持占位；首页固定顺序 Hero → 个人简介摘要 → 项目（视觉主角）→ 最近写作（最多 2 篇）；项目严格只展示 `cpp-snake-game` 与 `my-blog`（默认 / 最多 2 个），写入给定描述与全部关键词，不编造 URL；ProjectCard 两列大卡片、整卡单个 GitHub 外链、大号装饰编号、响应式、状态、空状态与可访问名规范；新增 `/projects/` 页面规范；主导航仅首页 / 项目 / 文章 / 关于 + 主题切换，页脚仅版权 / `footerNote`、RSS、配置后联系，GitHub 入口仅首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」；外链新标签与 `rel="noopener noreferrer"`、外链语义 / 键盘 / 触控；新增受控动效规范（Hero 入场、纯 CSS 滚动 reveal、项目卡悬停微动、外链箭头位移、主题切换过渡、装饰线与几何字符动效）及 `prefers-reduced-motion`、无 JS、性能约束，并在 `docs/design-tokens.css` 增加动效 token；明确关于页信息分工与文章列表 / 详情次要化；视觉沿用既有暖纸 / 墨色 / 陶土红 / 暖黑色板、刊物式排版与系统字体，不新增颜色 token、外部字体或图片。 | 产品与设计负责人（pm） |
| 1.0 | 2026-12-24 | 基础版视觉规范初稿（含同日「个人主页 + 博客」定位更新）。 | 产品与设计负责人（pm） |

## 13. 与 docs/plan.md v1.6（94f7db1）对齐结论

本规范 v1.6 已与 `docs/plan.md` v1.6（commit `94f7db1`）对齐（沿用 v1.5 个人作品集基线）；页面清单、路由、数据、技术约束与性能预算均以该文件为准，关键对齐点：

- **定位与当前范围：** 仍为个人作品集展示网页（portfolio showcase）；页面仍仅首页、`/projects/`、`/about/` 与 404（无新增游戏路由）；文章列表 / 详情 / 标签 / 归档 / RSS 仍暂停（不默认恢复），`PostCard` 等为待恢复资产；显示名占位「刘黄」；Hero 上方身份行即 `profile.headline`，当前「汕头大学计算机科学与技术大一 · 往 AI 全栈走」（2026 届，数学与计算机专业）；`profile.bio` / `profile.focus` 保持占位；不编造经历、技能或数据。
- **首页四块与组件：** 固定顺序 **Hero → 个人简介摘要 → 项目 → 复古 CRT 电视（复古电视机 · 贪吃蛇）**，电视之后紧接页脚；区块为 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，含 `<h2 id="snake-tv-heading">复古电视机 · 贪吃蛇</h2>`；组件为 `SnakeTv.astro` + `src/scripts/snake-tv.ts`，位于项目区之后、页脚之前；不新增路由 / 独立游戏页 / iframe / `/projects/` 试玩预览，三项导航与 `ProjectCard` 不变；首页仍完全移除「最近写作」，不要求文章条数（`homeLatestCount` 不属当前范围）、不显示文章空状态；项目区仍是视觉主角与作品集主重心，首页项目区默认最多 2 个项目（`homeProjectCount: 2`）；电视是项目之后的互动彩蛋，不进入 375×667 首屏、不与项目抢层级；首页不设主题标签区。
- **电视（v1.6 新增，仅首页）：** 纯 CSS / SVG 几何机壳（奶油色 / 木纹、厚边圆 CRT、兔耳天线、旋钮 / 扬声器格栅 / 铭牌 / 指示灯 / 底座 / 静态阴影）；屏幕使用独立 `[data-arcade="snake"]` 色板（`--arcade-*`）与电视硬件色（`--tv-*`），不写入站点主题、不随浅 / 深模式变化、不污染导航 / 卡片 / 页脚；按 plan v1.6 使用 30×24 网格（5:4）、`TICK_MS=100`、`SCORE_PER_FOOD=10`、`INPUT_QUEUE_MAX=3`、`START_LENGTH=3`、`localStorage['snakeTv.highScore']` 最高分（异常降级本次会话内存）、默认静音、开机可跳过（五阶段穿越总 1360ms，位于 1–1.6s）、reduced-motion 与无 JS 回退；圆角分段蛇身 / 有眼方向蛇头 / 高光、菱形或星形食物慢脉冲、`SCORE` / `HI-SCORE` / `SNAKE // 198X`；待机静态雪花 + 点击开机 / `PRESS START` / 可选 `INSERT COIN`；用户激活后单次五阶段穿越（白线 → 雪花 / 频道 → 年份 / `TIMEWARP` → 轻色差扫描 → 亮屏，总 1360ms，任意普通键 / 点击 / 触摸跳过，不自动播放 / 不循环）；就绪、进行中、暂停、GAME OVER（分数 / 最高分 / R / 按钮重开）；无高频闪烁（< 3 Hz，实际无重复闪烁）、低性能 CSS / Canvas 降级；无外部图片 / 字体 / 音频 / 第三方库，脚本按需初始化不阻塞首屏。
- **电视可访问性 / 输入：** 原生按钮或合适 role 可聚焦；Enter / Space 开机，WASD / 方向键移动，P / Space 暂停，R 重开；仅游戏控件聚焦且游戏进行中时拦截方向键 / Space 防页面滚动，Tab / 系统快捷键不拦截；不可仅给不可聚焦 canvas 绑定全局键盘；触屏方向键每个 ≥44×44px（目标 48px）、位于屏幕外不挡屏幕，可选滑动补充；焦点环 `--arcade-focus`（屏幕内）/ `--tv-focus`（机壳 / 控制条）不被裁切；canvas 具可访问名称 + 玩法说明，状态区 `aria-live="polite"` 只播报状态；状态不只用颜色，蛇头眼睛朝向 / 食物造型 / 文字面板 / 焦点轮廓辅助；无 JS 显示「开启 JavaScript 可玩贪吃蛇」+ 完整玩法 / 控制说明、无死按钮，不影响站点其他链接与主题切换。
- **项目与 `/projects/`：** 仅 `cpp-snake-game` 与 `my-blog` 两个项目；两项目描述与全部关键词按主人 2026-12-25 给定内容并与 `docs/plan.md` v1.6（`94f7db1`）一致；ProjectCard 仍整卡单个 `<a href={project.repoUrl} target="_blank" rel="noopener noreferrer">`，无嵌套链接 / 按钮 / iframe / 预览，语言 / 标签为不可点击文本；`/projects/` 列出全部 2 个项目并提供「在 GitHub 看全部项目 ↗」，保持 v1.5 不添加电视 / 试玩内容。
- **外壳与导航：** 主导航仅 3 项「首页 `/`、项目 `/projects/`、关于 `/about/`」+ 主题切换；当前项映射 `/` 首页、`/projects/*` 项目、`/about/*` 关于；无文章入口；页眉 / 页脚均无 GitHub 入口；页脚仅版权（`© startYear–当前年 profile.name`）+ `footerNote` 与配置后的联系入口（RSS 入口随文章界面暂停）；电视不加入导航。
- **GitHub 入口：** 仍仅 4 处——首页 Hero「GitHub 主页 ↗」、首页项目区与 `/projects/`「在 GitHub 看全部项目 ↗」、关于页页首「GitHub 主页 ↗」；均由 `hasGithub()` 控制，`target="_blank" rel="noopener noreferrer"`；页眉导航与页脚不设 GitHub 入口。
- **关于页、暂停文章与 404：** 关于页顺序为页首（标题 / 姓名 / `profile.headline` / GitHub 主页链接 / 更新日期）→ 一人简介 → 最近在做 → 写作与兴趣（可选）→ 联系（可选）；文章列表 / 详情 / 标签 / 归档 / RSS 规范暂停（不默认恢复），不属当前实现与验收；404 出口为「回到首页」`/` 与「查看项目」`/projects/`。
- **性能与预算：** 首页总 JS ≤ 25 KB gzip（含 TV 脚本 `src/scripts/snake-tv.ts`；`/projects/`、`/about/` 仍 ≤ 10 KB gzip）；Lighthouse 移动端首页（含 TV）Performance / Accessibility / Best Practices / SEO ≥ 95，`/projects/` 与 `/about/` 仍 ≥ 95；无第三方依赖 / 无外链请求，CLS 0、不阻塞首屏。
- **动效与 token 政策：** 站点既有动效 token / 规则不变；v1.6 新增 `--motion-tv-*`（boot 1360ms 等）与 `--ease-tv-step`，仅在 `[data-arcade="snake"]` 内使用；电视动效仅用户激活触发且可跳过；`prefers-reduced-motion: reduce` 下所有站点与电视动效 / 位移归零、无限动画显式关闭，电视直接待机 / 就绪可玩且无闪烁 / glitch；不自动播放音视频 / 声音，无 JS 内容完整可见。
- **文档分工：** 本规范 v1.6 已与 `docs/plan.md` v1.6（`94f7db1`）对齐；页面清单、路由、数据、技术约束与 JS 预算以 `docs/plan.md` v1.6 为准，纯视觉与版式细节以本规范为准。`docs/design.md` 与 `docs/design-tokens.css` 已包含电视色板与动效 token；本次仅文档修订，不改动代码 / plan / README / AGENTS / bots，不新增路由或依赖。
