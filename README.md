# my-blog

**个人作品集（个人作品集展示网页 portfolio showcase，不是博客）**：定位「**汕头大学计算机科学与技术大一 · 往 AI 全栈走**」——刘黄的个人作品集，观众是招聘方与同行，**30 秒扫清「他是谁、做过什么」**。首页：身份行 + 显示名「刘黄」+ 一句话简介 / 简介摘要 + GitHub 项目（默认 `cpp-snake-game`、`my-blog` 两个，点击卡片直达 GitHub 仓库）+「复古电视机 · 贪吃蛇」可玩彩蛋；关于页一人简介、最近在做、写作与兴趣。**文章模块自 v1.5 起暂停、不默认恢复（主人不写博客文章）**：不显示任何文章界面、不生成文章路由，`src/parked/posts/` 与待恢复资产保留不动。联系入口留空不显示（域名 + HTTPS 完成后再公开）。基于 **Astro** 的纯静态站点，原生 CSS + 设计 token、无框架运行时 JS；本地构建后以静态文件部署到阿里云 ECS + Nginx。参考学长站（continueyn.site、qqhamburger.top）的形态，借鉴思路、不照搬设计。

- **GitHub 仓库**：<https://github.com/hjh20260630/my-blog>（`origin = git@github.com:hjh20260630/my-blog.git`）
- **主人 GitHub**：<https://github.com/hjh20260630>（站点展示的项目来自此账号的公开仓库）
- **当前分支流程**：`main` 为稳定主线；基础版开发在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配），由执行者按里程碑提交并推送，pm 验收后合并 `main` 并推送；给主人的 compare / PR 链接形如 `https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。
- **配套仓库（v1.6）**：[`hjh20260630/cpp-snake-game`](https://github.com/hjh20260630/cpp-snake-game)（C++ / EasyX 原版，独立仓库，不进入 my-blog 构建）；视觉美化在 `feat/retro-visuals` 分支，只改 `lesson1.cpp` + `README.md`，pm 验收后合并其 `main`。

> **当前阶段（v1.8 文档，2026-12-28 晚）**：**线上 = v1.6**（`RELEASE_ID=20261228-1311`，`main` = `676e82e`：首页含「复古电视机 · 贪吃蛇」）。**v1.8 文案替换已完成（分支 `feat/blog-v1` = `d4e053f`，已推送，待主人确认合并 / 部署）**：站名「刘黄的作品集」、显示名「刘黄」、身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、bio / focus / doing / interests / `about.md` / 项目描述 / 页脚「© 2026 刘黄 · 个人作品集」；联系入口留空不显示。**精力顺序（D12）**：① 占位替换（已完成 v1.8）② 项目卡片做精 ③ 互动与彩蛋（卡片倾斜 + 滚动入场、隐藏终端，任务说明另行下发）④ 域名 + HTTPS（主人确认域名后再动）。配套 `cpp-snake-game` `feat/retro-visuals` = `75229b1` 等主人试玩后再合其 main。M1.5（`dea325e`）与 v1.5（`a8f850a`、`RELEASE_ID=20261225-0107`）仅作历史。
> **v1.9（D13，2026-12-28）**：贪吃蛇降级为 `cpp-snake-game` 卡片彩蛋——首页移除整块「复古电视机 · 贪吃蛇」；卡片 hover / 聚焦右下角浮出「▶ 试玩」按钮（触屏 / 窄屏常驻 ≥44px），点击从卡片位置展开 `<dialog>` 弹层直接开玩（Esc / 关闭退出，焦点回按钮）；懒加载（首页初始 JS 2237B gzip，游戏 chunk 点击后才加载）；预留 `snake-tv:open` 事件给隐藏终端。实现分支 `feat/blog-v1` = `9b2363c`（已 push，待主人确认合并 / 部署）；线上仍 v1.8。
> **v1.10（D14，2026-12-28，刘黄拍板、小智确认；`docs/task-snake-crt-fullscreen.md` + 返工 `docs/review-snake-v110-rework.md` + 刘黄参考图）**：贪吃蛇彩蛋改「CRT 开机」+ 全屏街机界面 + 霓虹大蛇封面待机：点击「▶ 试玩」只播 `crt-power-on`（~650ms/540ms，亮线停顿→过冲→稳定）→ 待机封面按参考图：顶部居中 `SNAKE` + `LIUHUANG ARCADE · 2026`、右上 ✕ EXIT、左侧竖排 SCORE/HI-SCORE 大数字（真实数据）、右侧 ♥♥♥、中央大型内联 SVG 霓虹盘绕大蛇、底部闪烁 PRESS SPACE TO START、最底 `WASD / 方向键移动 · P 暂停 · Esc 退出`、四角取景框 + 深绿 CRT 氛围（网格/径向辉光/RGB 条纹/扫描线/暗角/反光/7s 亮带）；待机不显示棋盘/小蛇/绿色按钮；Space/Enter/点击或触屏直接进入实际 30×24 棋盘游戏（玩法参数规则不变）；Esc/EXIT 反向关机 ~450ms 后关闭焦点回触发按钮；reduced-motion 无动画直接显示；保留 v1.9 卡片入口/懒加载（首页初始 JS 2236B gzip、游戏 chunk 点击后 5399B gzip）/键盘触控/暂停重开/最高分/深色/无 JS；旧 dive 与 tv-boot/tv-snow 全部删除；Lighthouse 首页 100/100/100/100 与 v1.9 持平。实现分支 `feat/blog-v1` = `043a723`（执行者A，基于 71a2f95；已 push，待主人确认合并/部署）；线上仍 v1.9。r6（执行者B 接手）：按刘黄参考图原文件高保真重绘待机封面（内联 SVG 大蛇：青绿→薄荷→尾端淡蓝紫渐变、7 枚黄色鳞纹、黑椭圆眼+白高光、品红二分叉信子、头部凹口；顶部衬线感 `SNAKE` + `LIUHUANG ARCADE · 2026`、左侧 SCORE/HI-SCORE 衬线大数字真实值、右侧 ♥♥♥、右上 ✕ EXIT、无 HUD 横线、弱化网格/辉光、全屏细扫描线 + 暗角 + 玻璃反光 + 7s 亮带、四角低调角标、底部闪烁可点按 `PRESS SPACE TO START`、最底操作提示）；r7 按主人要求删除外边框（仅保留低调四角 L 角标），蛇头（朝左吻部/张嘴/后脑勺圆弧）、蛇尾（底部向右渐细成尖尾、去紫绿硬接）与舌头（短二分叉深粉信子）对照参考图放大重绘（624×680 1:1 叠图仅 1px 级差异）；r8：开机/关机 CRT 音效（纯 WebAudio 合成零文件：打开同步开机音 ~0.64s、Esc/EXIT 关机音 ~0.45s；音效代码在懒加载 chunk，首页初始 JS 仍 2236B gzip，未点击前不创建 AudioContext；用户手势下播放，自动播放被拦静默失败；reduced-motion 仍播；游戏内原静音逻辑不变）；`crt-power-on` 亮线 brightness(10)+绿色辉光、强制 reflow 确保每次点击/`snake-tv:open`/再开都播放，关机 `crt-power-off` 450ms 保留；修复待机首帧空白与直接开始渲染时序；与参考图并排/叠图对比基本一致。
> **v1.11（D15，2026-12-29，刘黄已选定倾斜手感）**：项目卡片 3D 倾斜流光（鼠标跟随 `rotateX/rotateY` 最大 ±6.5°，`perspective(900px)`，rAF 节流 + CSS 变量；随鼠标高光 + 阴影变化；离开/取消/滚动/失焦 420ms 平滑回正；仅细指针设备启用，触屏不倾斜不影响点击/整卡外链/`▶ 试玩` 按钮）+ 首页简介区/项目区滚动入场（IntersectionObserver 一次性，淡入 + 上浮 14px，520ms，卡片 70ms 错峰；无 JS 默认可见；`/projects/` 卡片复用）；`prefers-reduced-motion` 全部禁用；只用 transform/opacity、不新增图片/字体/库；375/320 无横滚；首页初始 JS 3318B gzip（+1081B vs v1.9，含 motion chunk 1060B）、Lighthouse 移动端首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 与基线持平。实现分支 `feat/card-motion` = `435c0ff`（执行者B；基于 main 27bd7f8 后合并 main 7fa78d2（v1.10）；已 push，待主人确认合并/部署）；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.12（D16，2026-12-29，刘黄拍板 C 版 + 追加棋盘边界）**：首页首次加载深色全屏幕布（居中等宽 `LIUHUANG` 字距拉开）停 0.9s → 上滑 0.8s `cubic-bezier(.76,0,.24,1)`，同时内容阶梯升起（Hero→简介→项目/卡片，每级延迟 0.12s）；`sessionStorage['lh-curtain']` 只播一次，同会话刷新不重播；reduced-motion / 无 JS 内容直接可见不白屏（JS 失败幕布也自行滑出清理）；深色底两团极淡微光（左上天蓝 14%、右上紫 12%、半径 500–600px；浅色减半 7%/6%；纯 CSS 不漂移）；v1.11 卡片两层光晕改单层弱白光 ≤10%（保留倾斜 ±6.5° + 阴影 + 滚动入场）；游戏棋盘边界/焦点环由亮黄实线改浅色渐变描边；首页初始 JS 4042B gzip（v1.11 3318B +724B）；Lighthouse 首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 持平；截图 `screenshots\curtain-bg\`。实现分支 `feat/card-motion` = `04a6dbe`（执行者B；含 v1.11 + 合入 main v1.10；已 push，待主人确认合并/部署）；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.13 + v1.14（D17，2026-12-30，刘黄拍板粒子消散并优化衔接）**：幕布退场由上滑改「化成粒子消散」——深色幕布停 0.45s → 0.8s 粒子消散（Canvas 2D 零库；`LIUHUANG` 文字采样 30% 粒子 + 尘埃减半，硬上限桌面 1200/移动 600，DPR≤1.5，rAF 零分配批量绘制；无拖尾/短漂移快淡出/不闪烁不留残影；粒子用微光同色系朝蓝/紫光源化入背景，微光随消散渐入，内容在消散+150ms 起升、阶梯 0.08s/级、升起与消散同缓动 cubic-bezier(0.33,1,0.68,1)，清理约 t0+1250ms、总 ≤1.6s）；sessionStorage 只播一次；无 JS/reduced-motion 直接可见；Canvas/rAF 异常与 visibilitychange 兜底；桌面/375/320 实测 60.0fps 无掉帧；首页初始 JS 6921B gzip；Lighthouse 首页 100/100/100/100、`/projects/` 100/95/100/100、`/about/` 100/100/100/100 不低于 v1.12。实现分支 `feat/curtain-dissolve` = `284d242`（执行者B；含 v1.10–v1.14；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.15（D18，2026-12-30，刘黄：入场改两段式）**：首页首次幕布先进入**待机态（最多 4.5s）**：深色幕布 + `LIUHUANG` + 待机粒子微动（桌面 170 / 移动 100，零分配 rAF，60fps）+ 提示「点击或滚动进入 / CLICK OR SCROLL TO ENTER」；**点击/触摸、滚轮/触摸滑动、除 Esc 外按键**立即触发，**4.5s 无操作自动进入**；触发后沿用 v1.14：消散 800ms 粒子化（短漂移朝光源淡出、无拖尾）、内容 t1+150ms 起升（阶梯 80ms/级、同缓动 cubic-bezier(.33,1,.68,1)）、微光随消散渐入、清理 ≤1.6s；`sessionStorage['lh-curtain']` 只播一次；无 JS/reduced-motion 不注入直接可见；Canvas/rAF/visibilitychange/storage 兜底与模块失败 CSS 4.5s 自动淡出（inline 兜底 5600ms）；桌面/375/320 待机与消散实测 60.0fps 掉帧 0；首页初始 JS 7886B gzip；Lighthouse 移动端首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT60ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100。实现分支 `feat/curtain-dissolve` = `069b18c`（执行者B；含 v1.10–v1.15；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.16（D19，2026-12-30，刘黄：进场粒子聚合 + 消散 1.4s + 共用粒子 + 去提示）**：首页首次幕布改三阶段共用同一批粒子——① 聚合 900ms：散布粒子汇聚落位拼成粒子版 `LIUHUANG`（桌面 569/375 244 粒子，30% 抽稀+少量尘埃，上限 1200/600，DPR≤1.5，零分配 rAF）；② 待机（≤4.5s）：粒子字清晰+微呼吸，**无任何点击/滚动提示文案**；点击/触摸、滚轮/滑动、除 Esc 按键触发，4.5s 无操作从待机起自动进入；③ 消散 **1400ms**：同一批粒子朝蓝/紫光源短漂移淡出（无拖尾/闪烁/残影），幕布/微光 1.4s 过渡，内容 t1+150ms 起升（阶梯 80ms/级、同缓动），清理 t1+1.4s；聚合期间不触发；inline 兜底 7800ms / 模块失败 CSS 5400ms 淡出；`sessionStorage['lh-curtain']` 只播一次、无 JS/reduced-motion 直接可见、兜底与回归通过；三段均 60.0fps 无掉帧；首页初始 JS 7824B gzip；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT40ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100。实现分支 `feat/curtain-dissolve` = `e63f7de`（执行者B；含 v1.10–v1.16；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.17（D20，2026-12-30，刘黄：待机字清晰 + 动态尘埃）**：待机段 `LIUHUANG` 由更密的字形粒子组成（采样 30%→62%，桌面 1203/移动 582·483 粒子，放大到 1.8–2.75px/1.55–2.4px，alpha=1.0，位置定格清晰，375/320 清晰连贯）；周围环境尘埃占 30–40%（桌面 536/移动 277·250），全屏分布、持续缓慢上浮/侧移/轻摆 + 柔和呼吸（不死板、不闪、不盖字）；预算优先保字、总上限桌面 1800/移动 900；聚合与消散仍共用同一批粒子（26 Float32Array+flags，消散首帧烘焙尘埃位置无跳变），聚合 900ms/待机≤4.5s 自动/点击滚动按键触发/无提示/消散 1400ms/内容+150ms 起升 80ms 级/兜底/sessionStorage 一次/无 JS-reduced 全保留；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT50ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 8355B gzip（v1.16 7824B +531B）。实现分支 `feat/curtain-dissolve` = `83f480f`（执行者B；含 v1.10–v1.17；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.18（D21，2026-12-30，刘黄：待机文字微律动 + 去上方杂粒 + 取消自动进入）**：去掉 `LIUHUANG` 上方装饰细线采样及字带杂散粒子（字区 keep-out，尘埃避开/淡出）；待机文字不再完全定格——统一相位微律动/呼吸：scale ±1.5%（4.5s）+ lift ±1.6px（5.5s）+ alpha 0.94–1.0（4.5s），不抖不糊不闪，触发消散首帧无跳变；**取消 4.5s 自动进入**：无操作时幕布一直待机（不限时），仅点击/触摸、滚轮/触摸滑动、除 Esc 外按键触发进入；`curtain-managed` 保证正常待机不被 inline 7800ms 兜底误清，模块失败时 CSS 5.4s 起仍自动淡出防遮页；其余 v1.17 全保留（粒子数桌面 1221+536=1757/375 573+277=850/320 490+250=740，三段 60fps 掉帧 0，Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 8615B gzip）。实现分支 `feat/curtain-dissolve` = `1689d6a`（执行者B；含 v1.10–v1.18；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.19（D22，2026-12-30，刘黄：延长消散 + 心跳式呼吸）**：粒子消散 1400ms→**2000ms**（短漂移加大、透明度 `(1−u)^1.35` 使粒子绘制到 t1+1880ms、清理约 2015ms，内容仍 t1+150ms 起升 760ms/级同缓动；幕布 1940+60ms、微光 2000ms；兜底定时适配；仍无限待机无自动进入）；待机字形改**心跳式呼吸**（周期 2.8s：Lub 主搏 +3.0% @0.30s → Dub 次搏合成 +1.95% @0.44s → Recoil 回弹 −0.6% @0.62s → 回基线静止；lift −1.8/−0.9/+0.5px；alpha 0.93–1.00；粒子间隙随搏动伸缩、有张力；统一相位零分配、触发首帧烘焙无跳变、字清晰无杂粒）；三段（聚合/待机/消散）桌面/375/320 实测 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 8757B gzip（v1.18 +142B）。实现分支 `feat/curtain-dissolve` = `9aac0df`（执行者B；含 v1.10–v1.19；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.20（D23，2026-12-30，刘黄澄清：消散粒子往四周飞出屏幕 + 呼吸是粒子间隙内部移动）**：消散 2000ms 改为每粒子 360° 向外飞到屏幕四边/四角外（径向±25–45° 或随机方向，按当前粒子位置到视口边缘距离+余量 70–220px 设终点，二次贝塞尔微弧；`e=u^1.25`、`fade=(1−u)^1.35`，绘制到≈1878ms、清理 2014–2016ms；实测 600ms 606×304、1400ms 1182×844 四角已覆盖、1800ms 89% 出屏、四边/四角均有粒子；无拖尾/闪烁/残影）。去掉整字缩放/浮动呼吸，改**每个字形粒子在落位点附近小幅内部移动**（桌面 1.2–2.6px / 移动 0.9–2.0px，边缘阻尼+相位错位）由 2.8s 心跳包络（Lub 1.0@0.30s、Dub 0.45@0.44s、Recoil −0.55@0.62s）驱动，粒子间隙随搏动散开/收紧、有张力，整字位置与大小不变（实测 bbox 恒 313×30）、字清晰不抖；alpha 0.93–1.0；触发首帧烘焙偏移无跳变。其余 v1.19 全保留（粒子数 1742/796/739、尘埃 30–40%、聚合 0.9s、无限待机手动触发、无提示、去字上杂粒、同批粒子、兜底/无 JS/reduced-motion/回归）；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（TBT 0ms）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 9186B gzip（v1.19 +429B）。实现分支 `feat/curtain-dissolve` = `9278ceb`（执行者B；含 v1.10–v1.20；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.21（D24，2026-12-30，刘黄 v1.20 反馈：太紧密没松弛感）**：幕布粒子入场松弛化——① 待机无限期不被任何兜底误清（仅点击/触摸/滚轮滑动/除 Esc 键触发），恢复常驻提示「点击或滚动进入 / CLICK OR SCROLL TO ENTER」2.2s 平滑呼吸（0.35↔0.90）触发 180ms 淡出；② 字号加大一档（桌面 51.2px，墨迹 388×38 约 +24%，375/320 不溢出）；轮廓粒子优先全额配额且更大更亮，内部填充抽稀至轮廓 50%（更小更淡，留白靠轮廓认字）；③ 去掉统一心跳/整字缩放，改每粒子固定随机相位+50–100% 幅度的去同步星群微动（±1–2px，周期 3.2s，整字 bbox 稳定）；④ 环境粒子 37.0% 更稀更淡更慢（峰值 ≤0.374，全屏漂移+明暗呼吸）；⑤ 消散约 1.2s：按各字母中心径向±25°、初速低先松动后加速（`e=u²`）、速度随机、错峰 0–180ms、弧线轨迹，T=150 仅松动→T=800 大面积→T=1120 84% 出屏，清理约 1.22s；内容 t1+150 起升重叠；⑥ 聚合 0.9s→待机→消散；DPR≤1.5；粒子上限桌面 1200/移动 600（桌面 408 轮廓+348 内部+444 环境，移动 600）；reduced-motion/无 JS 直接进内容；同会话不重播；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP0.9/LCP0.9/CLS0/TBT0ms/SI0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 9845B gzip（v1.20 +659B）。实现分支 `feat/curtain-dissolve` = `ea5816f`（执行者B；含 v1.10–v1.21；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.22（D25，2026-12-30，刘黄 v1.21 反馈：呼吸粒子乱动改过头）**：呼吸修正——删除各动各的星群微动，改为**全体字形粒子共享同一相位、同步一张一合**：位移 =（落位点 − 字形中心[墨迹中心]）× 系数，正弦 **±1.5%、周期 3s**；个体差异只留极小量：每粒子相位偏移 ≤±0.15 周期、幅度 85–100%（实测 670 粒子 A 0.849–1.000、φ ±0.15 内、纯径向；墨迹宽 387→393→384，周期 3.03s，全同向外扩/内收）；**环境粒子独立慢漂移、不参与字形呼吸**（meanR 仅变 0.15px）；**消散保持 v1.21**（约 1.2s、初速低渐进加速 `e=u²`、速度随机、弧线、错峰 0–180ms、径向飞出屏幕外），仅方向扰动改为 **±35°**（T=150 仅松动→T=500 621×313→T=800 1024×739→T=1120 88.9% 出屏/完成，清理 1210–1217ms）；其余 v1.21 全保留（待机无限+提示呼吸、大字 51.2px 轮廓优先内部抽稀、上限 1200/600、环境 37%、聚合 0.9s、DPR≤1.5、reduced/noJS 直接进内容、同会话一次、兜底/回归）；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（TBT 0ms）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 9776B gzip（v1.21 −69B）。实现分支 `feat/curtain-dissolve` = `38425b3`（执行者B；含 v1.10–v1.22；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.23（D26，2026-12-30，刘黄 v1.22 反馈：太马赛克/消散不够强/切换割裂）**：**A 星尘描边**——方块粒子改柔边圆点 sprite（drawImage，无 shadowBlur），颜色按 x 蓝→薄荷白→紫连续渐变不随机；轮廓饱满（415 个 2.43–2.97px 全亮）、内部更小更淡（353 个 0.8×/alpha 0.50–0.68）、环境 36.0%（432），桌面 1200/移动 600。**B 强烈消散**——启动 0–120ms 充能提亮+半径×1.15+中心柔光晕 0→0.30→0（380ms）；飞行 e=u^1.8、淡出 q^0.55–0.65、半径+10–15%、出屏余量 40–160px、弧线加大、错峰 0–150ms、速度随机 0.58–0.96、±35°；实测 T300 563×251、T500 889×593、T800 1383×1028（38.8% 出屏）、T1000 84.6% 出屏，清理 1208–1216ms。**C 连贯过渡**——veil 随消散 `(1−u)^1.6` 从 t1+40 到 1140ms 单调化开（300ms .66/600 .33/900 .09），内容 150/220/290/360 每级 900ms `cubic-bezier(0.22,1,0.36,1)` 上浮 24px+微 scale 与粒子重叠，微光 1200ms 同缓动桥接，深浅主题一致，移除时 veil 已 0 无闪白无跳动。D 保留 v1.22 全部（待机无限+提示呼吸、同步呼吸 ±1.5%/3s、环境独立、上限 1200/600、DPR≤1.5、聚合 0.9s、reduced/noJS、同会话一次、兜底/回归）；三段 60.0fps 掉帧 0；Lighthouse 首页 100/100/100/100（FCP1.2/LCP1.2/TBT50ms）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；首页初始 JS 10419B gzip（v1.22 +643B）。实现分支 `feat/curtain-dissolve` = `8fb7167`（执行者B；含 v1.10–v1.23；已 push，待刘黄实玩确认后合并部署）；对照向上滑出版 `feat/card-motion` = `04a6dbe`；线上 = v1.10（`RELEASE_ID=20261228-v110`，main 7fa78d2）。
> **v1.24（D27，2027-01-02，刘黄：隐藏终端彩蛋，执行者A）**：页面底部呼出的迷你终端（原生 dialog，深色玻璃 + 薄荷/天蓝等宽字，桌面 680×414、375→351×320、320→296×273；打开 180ms/关闭 120ms，reduced-motion 无动画，锁滚+焦点回归）。入口：任意页反引号 `` ` ``、页脚右下极小 `>_`（hidden 由 JS 启用、44px 命中、aria-label，无 JS 无死按钮）、`#terminal`（幕布激活期忽略）。命令：`help`、`whoami`、`ls|projects`、`open <1|2|github|home|projects|about>`、`theme [light|dark]`（与现有主题机制同步）、`snake`（首页关终端后 `snake-tv:open` 开蛇 TV；非首页提示）、`curtain`（清 `lh-curtain` 后 reload 重播幕布）、`date`、`echo`、`clear`、`exit|quit`、`sudo`、未知提示；输出全部 textContent 防注入；↑↓ 历史；所有交互键盘可完成。工程：launcher eager 679B gzip + 首次打开才加载 `terminal-core` 3058B gzip；首页初始 JS 11363B gzip（+855B）、非首页 +1.6KB；无新依赖/图片/字体；check 32 files 0 errors、build 4 页；Lighthouse 首页 100/100/100/100（FCP/LCP 0.9/TBT 30ms/SI 0.9）、`/projects/` 100/95/100/100、`/about/` 100/100/100/100；375/320 无横滚、无 JS/reduced/回归 v1.10–v1.23 通过。实现分支 `feat/hidden-terminal` = `2e523be`（执行者A；基于 main `d946518`；已 push，待刘黄实玩确认后合并部署）；线上 = v1.23（`RELEASE_ID=20261230-v123`，main `d946518`）。
>
> **v1.6（D11，2026-12-25，pm 澄清后的准确范围）**：① **my-blog** 首页项目区之后、页脚之前新增「复古电视机 · 贪吃蛇」section（`SnakeTv.astro` + `src/scripts/snake-tv.ts`，原生 TS / Canvas / CSS，零第三方依赖 / 零外链）：待机雪花 + 「点击开机 / PRESS START」→ 点击 / 聚焦 Enter / 空格 → 约 1.36s（design v1.6 五阶段时间线合计 1360ms；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）穿越开机（可跳过）→ 屏幕内直接可玩；30×24 格、100ms / 格、WASD / 方向键、手机触控 D-pad（≥ 44×44px）、防 180° 基于上次实际移动方向、输入队列最多 3、每食物 +10 分且变长、撞墙 / 撞自己 GAME OVER、暂停 / 重开、分数 + 最高分 `localStorage['snakeTv.highScore']`、可选合成音效默认静音、reduced-motion / 无 JS 回退、失焦 / 切后台自动暂停；**不新增路由（无 `/play/snake/`）、不改 3 项导航 / 项目卡 / `/projects/`（无试玩预览、无 `PROJECTS.playUrl`）/ `SITE` / `PROJECTS` / 文章暂停资产**；首页总 JS ≤ 25 KB gzip（含 TV 脚本；其余页 ≤ 10 KB gzip），Lighthouse 首页（含 TV）四项 ≥ 95。② **配套 `cpp-snake-game` 原版视觉美化**：另一仓库 `feat/retro-visuals`，只改 `lesson1.cpp` + `README.md`，美化蛇身（分段 / 圆角 / 渐变或高光、蛇头带方向眼睛、食物）与文字规格（HUD / GAME OVER / 重开提示的字体 / 字号 / 颜色 / 位置），修复 GAME OVER 位置 bug（README Bug #2）；玩法逻辑、文件结构、C++ / EasyX 技术不变，不建 `web/`、不做网页版，静态审查 + Windows + EasyX 实机编译按 Q13。
>
> **对齐现状与待确认**：`docs/design.md`、`docs/plan.md`、`README.md`、`AGENTS.md` 已按主人 2026-12-28 确认文案更新到 v1.8；文案见 `docs/plan.md` 0.1 D1 / A1 / A2（站名「刘黄的作品集」、显示名「刘黄」、身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、bio / focus / doing / interests / about.md / 项目描述 / 页脚「© 2026 刘黄 · 个人作品集」）；联系入口留空不显示；待确认见 `docs/plan.md` 12.2（Q2 联系入口稍后公开、Q8 合并 / 发布、Q12 GitHub 入口、Q13 cpp-snake 试玩、Q14 TV 参数、Q15 域名 + HTTPS、Q16 互动彩蛋）。
>
> 以下为主人 2026-12-28 确认的真实文案：站名「刘黄的作品集」、显示名「刘黄」、Hero 身份行「汕头大学计算机科学与技术大一 · 往 AI 全栈走」、bio / focus / doing / interests / about.md / 项目描述 / 页脚「© 2026 刘黄 · 个人作品集」（写入 `src/config/site.ts`、`src/config/projects.ts`、`src/content/pages/about.md`；分支 `feat/blog-v1` = `d4e053f`，待主人确认合并 / 部署）；联系入口留空不显示；域名用占位 `https://example.com`；`bots/` 已移出仓库（`.gitignore` 忽略，仅保留本地）；文章源文件保留为暂停资产、不生成页面（不默认恢复）；后续域名 / HTTPS / 备案与更新发布须主人明确确认。

## 文档索引

| 文档 | 内容 | 维护者 |
|---|---|---|
| [`docs/plan.md`](docs/plan.md) | **方案规划（权威）**：目标与范围、信息架构、路由、内容模型、技术选型与 ADR、关键实现方案（含 7.8 首页 TV / 7.9 cpp-snake-game 视觉）、质量基线、任务拆解与 DoD、部署草案、待确认问题 | 产品与设计负责人（pm） |
| [`docs/design.md`](docs/design.md) | 视觉与体验规范：设计方向、颜色 / 字体 / 间距 / 断点、页面与组件视觉规范、响应式、可访问性、深色模式与防闪烁（**v1.5 已按 plan 对齐**：首页三块 Hero → 个人简介摘要 → 项目；导航 3 项（首页 / 项目 / 关于）+ 主题切换；无文章界面，文章列表 / 详情 / 标签 / 归档 / RSS 标为暂停（不默认恢复）；2 个项目；GitHub 入口 4 处；页眉 / 页脚无 GitHub 入口、无 RSS；含 UI 与动效规范与 `prefers-reduced-motion`；**v1.6 已按 plan 对齐**（`docs/design-v1.6-snake-arcade`，`1f76507`：首页第四块复古 CRT 电视贪吃蛇、`[data-arcade="snake"]` 作用域与 `--arcade-*` / `--tv-*` / `--motion-tv-*` token、1360ms 五阶段穿越开机、`prefers-reduced-motion` 全 0ms、触屏 D-pad ≥44px、无 JS 静态提示、Canvas 可访问名称）） | 产品与设计负责人（pm） |
| [`docs/design-tokens.css`](docs/design-tokens.css) | 设计 token 源文件（浅 / 深色、字体字号、间距、圆角、动效），被站点全局样式直接引入 | 产品与设计负责人（pm） |
| [`AGENTS.md`](AGENTS.md) | 开工入口（一页）：必读文档与冲突规则、角色边界、验证命令、禁止事项、交付格式 | 产品与设计负责人（pm） |
| `bots/` | Orca Bot 角色模板（负责人 pm / 执行者A / 执行者B，10 个文件；原策划者、美术策划已并入 pm 并归档）；已按主人决定移出仓库，由 `.gitignore` 忽略，仅保留在本地供 Orca 使用（历史提交 `faeaba9` 中仍有记录，未改写历史）；**不属于站点代码，请勿在仓库中重新跟踪或修改** | — |

两份文档冲突时：页面清单、路由、数据结构、技术约束以 `docs/plan.md` 为准；纯视觉与版式细节以 `docs/design.md` 为准（v1.6 已按 plan 对齐，功能 / 无障碍 / 性能以 plan 为准）；无法判断时交给 pm。

## 技术栈

- **框架**：Astro 7 静态输出（`output: 'static'`），无适配器、无 SSR。
- **内容**：站点与个人资料集中在 `src/config/site.ts`（`profile` / `doing` / `interests` / `contact`；`nav` 3 项；无 `homeLatestCount`），GitHub 项目列表集中在 `src/config/projects.ts`（`PROJECTS`，默认 2 个）；关于页 = `about.md`（`pages` 集合）+ `site.ts` 里的个人资料。`src/content/posts/`、posts 最小 schema、`src/lib/posts.ts`、`PostCard` 等保留为待恢复资产，当前不生成页面、不被生效页面引用。**v1.6 不改 `SITE` / `PROJECTS` 数据模型**（不加 `playUrl` / `preview` 等字段）。
- **样式**：原生 CSS + `docs/design-tokens.css` 自定义属性 + 组件 scoped `<style>`；不用 Tailwind / CSS-in-JS / UI 库。
- **客户端 JS**：主题切换（内联 head 初始化 + 小模块脚本，≈ 1–2 KB gzip）+ 可选轻量动效脚本（原生 JS，CSS 优先）+ **首页复古电视机 · 贪吃蛇游戏脚本 `src/scripts/snake-tv.ts`（v1.6，原生 TS / Canvas，零依赖、零外链）**；**首页总 JS ≤ 25 KB gzip（含 TV 脚本），`/projects/`、`/about/` 仍 ≤ 10 KB gzip**；无框架运行时；深色默认跟随系统，手动切换后记住选择。
- **UI 与动效**：按 `docs/design.md` v1.5 的 UI 与动效规范（**v1.6 TV 区块按已对齐的 `docs/design.md` v1.6**）；允许展示性动效与微交互，但必须尊重 `prefers-reduced-motion`、不阻塞内容、不影响可读性与性能、不自动播放音视频（边界见 `docs/plan.md` 8.2 / 8.3；TV 待机不跑定时器，穿越仅点击后一次约 1.36s（1360ms 五阶段）可跳过）。
- **配套 C++ 原版（v1.6，外部仓库）**：`cpp-snake-game` 只做 Snake 绘制与文字规格优化（`lesson1.cpp` + `README.md`），玩法逻辑与 C++ / EasyX 技术不变，不进入本站构建。
- **代码高亮【暂停 / 待恢复】**：构建期 Shiki，自定义主题映射设计 token（`src/styles/shiki-theme.json` 保留；文章暂停期间不渲染代码块）。
- **RSS【暂停 / 待恢复】**：`@astrojs/rss` 静态端点 `/rss.xml`（保留依赖；当前不生成、无页脚 / `<head>` 入口）。
- **包管理**：pnpm；**部署**：本地构建 + 静态文件上传 ECS（Ubuntu 24.04）+ Nginx。M1.5 最小旧版已上线（`http://123.56.119.236/`，commit `dea325e`，含文章入口）；**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上 `http://123.56.119.236/` 现为 v1.5（作品集首页、`/projects/`、`/about/`、404；文章模块暂停，暂停路径由自定义 404 承接）；合并 `main` 与正式验收在 pm 侧进行；**v1.6 已实现（`feat/blog-v1` = `0ef267c`，待主人确认后合并 main / 发布）；线上仍为 v1.5；ECS 当前不可达**；后续域名 / HTTPS / 备案在 M4，见 `docs/plan.md` 第 11 节。

## 环境要求

| 工具 | 版本 | 说明 |
|---|---|---|
| Node.js | ≥ 22.23.4，推荐 24 LTS | Astro 7.4.2+ 的最低要求；`.nvmrc` 为 `24`（当前开发机 v24.21.0） |
| pnpm | 12.x | `package.json` 的 `packageManager` 固定为 `pnpm@12.5.1`；不要与 npm / yarn 混用，不提交其他 lockfile |
| Git | 任意较新版本 | 分支与提交规范见下文 |
| Windows + MinGW-w64 + EasyX（仅 v1.6 配套 C++ 仓库验证，可选） | 以 `cpp-snake-game` README 为准 | 不是 my-blog 构建依赖；无此环境时不得伪造编译结果（见 `docs/plan.md` Q13） |

## 本地开发、构建与预览

> 以下命令在工程初始化（M1）后可用；初始化由执行者按 `docs/plan.md` 完成。

```bash
pnpm install        # 安装依赖（使用 pnpm-lock.yaml；首次/CI 可加 --frozen-lockfile）
pnpm dev            # 开发服务器 http://localhost:4321/（热更新；当前预览 /、/projects/、/about/、404）
pnpm check          # 类型与内容校验（astro check）
pnpm build          # 校验 + 生产构建，输出到 dist/
pnpm preview        # 本地预览 dist/（http://localhost:4321/），验证当前页面、404、尾斜杠
```

- **首页 TV 调试（v1.6 实现后）**：`pnpm dev` 或 `pnpm preview` 打开 `http://localhost:4321/`，滚动到项目区后的 `#snake-tv`（或访问 `http://localhost:4321/#snake-tv`）。待机 → 点击屏幕 / 聚焦 Enter 或空格 → 约 1.36s（1360ms 五阶段）穿越（任意键 / 点击可跳过）→ 直接游玩。
- **清最高分**：DevTools Console 执行 `localStorage.removeItem('snakeTv.highScore')` 后刷新（最高分 key 为 `snakeTv.highScore`）。
- **调试走查**：DevTools 模拟 375×667 / 320px 触屏（D-pad 4 键 ≥ 44×44px 可玩、页面可滚动）；模拟 `prefers-reduced-motion: reduce`（跳过 / 关闭穿越与雪花闪烁）；禁用 JavaScript（显示静态提示、无无效按钮）；切后台 / 失焦（自动暂停、不丢局）；Network 确认无第三方 / 音频请求；Console 无错误。TV 的调试通过首页 `#snake-tv`，**不新增路由或页面**。
- 页面 URL 统一带尾斜杠（如 `/projects/`、`/about/`、`/about/#contact`）；`/robots.txt` 带扩展名不带尾斜杠；文章路由 `/posts/` 等随文章模块暂停不生成（恢复时 `/posts/<slug>/` 沿用尾斜杠，`/rss.xml` 不带尾斜杠）。
- 构建产物在 `dist/`（已 gitignore）：v1.5 当前只含 `/`、`/projects/`、`/about/`、`/404.html`（+ `robots.txt`、`favicon.svg`、`_astro/`、可选 `images/`）；**v1.6 同样不新增 HTML 路由**（无 `play/`、`snake/` 等目录），`dist/index.html` 新增 TV section 与 TV 脚本引用，脚本打进 `dist/_astro/`，无 `public/` 游戏资源；**不含** `/posts/`、`/tags/`、`/archive/`、`/rss.xml`、`/play/snake/`。`dist/404.html` 为自定义 404 页面（Nginx `error_page` 承接旧文章地址与失效路径）。
- 本机环境（写作时）：Node v24.21.0、pnpm 12.5.1。

## 目录结构（目标态）

```text
my-blog/
├─ README.md                      # 本文件（开工文档，产品与设计负责人（pm）维护，v1.6）
├─ AGENTS.md                      # 开工入口（必读文档 / 角色边界 / 验证命令 / 禁止事项）
├─ docs/
│  ├─ plan.md                     # 方案规划（v1.6）
│  ├─ design.md                   # 视觉与体验规范（v1.5、v1.6 均已按 plan 对齐；v1.6：`[data-arcade="snake"]` / `--arcade-*` / `--tv-*` / `--motion-tv-*`、1360ms 五阶段穿越、触屏布局）
│  └─ design-tokens.css           # 设计 token 源
├─ public/
│  ├─ favicon.svg
│  ├─ og-default.png              # 可选：默认分享图 1200×630
│  ├─ robots.txt
│  └─ images/posts/<slug>/…       # 【暂停 / 待恢复】文章图片
├─ src/
│  ├─ config/
│  │  ├─ site.ts                  # 站点与个人资料唯一来源（profile.bio/focus/github、doing/interests/contact、nav 3 项、homeProjectCount；无 homeLatestCount）
│  │  └─ projects.ts              # GitHub 项目列表（name / description / repoUrl / language? / tags?；数组顺序即展示顺序；无 playUrl）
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
│  │  ├─ SnakeTv.astro            # 【v1.6】首页「复古电视机 · 贪吃蛇」：电视外壳 / CRT 屏 / Canvas / HUD / 按钮 / D-pad / 无 JS 静态提示
│  │  ├─ DoingList.astro          # 关于页「最近在做」列表（SITE.doing）
│  │  ├─ ContactLinks.astro       # 联系入口（关于页 / 页脚；SITE.contact）
│  │  ├─ PostCard.astro / TagList.astro / FilterPills.astro / TableOfContents.astro  # 【暂停 / 待恢复资产】文章组件（不被引用）
│  ├─ scripts/
│  │  └─ snake-tv.ts              # 【v1.6】首页 TV 贪吃蛇：原生 TS + Canvas（常量 / 状态机 / 规则 / 输入队列 / localStorage / 音效 / 渲染）
│  ├─ pages/
│  │  ├─ index.astro              # /（Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇；无「最近写作」）
│  │  ├─ projects/index.astro     # /projects/ 全部项目 + GitHub 主页入口（无试玩预览）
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

更完整的职责说明、组件契约与命名约定见 `docs/plan.md` 第 5、7.6 节；v1.6 TV 功能 / 规则 / 无障碍 / 性能约束见 `docs/plan.md` 3.3、7.8、8.2、8.3；文章模块的暂停范围、保留资产与恢复清单见 `docs/plan.md` 第 13 节。

## 首页复古电视机 · 贪吃蛇（v1.6，已实现 · `0ef267c`，待合并 / 部署）

> **位置与范围**：首页 `/` 的固定顺序为 **Hero → 个人简介摘要 → 项目 → 复古电视机 · 贪吃蛇**（TV 位于项目区之后、页脚之前，根元素 `<section id="snake-tv" class="snake-tv" data-arcade="snake" aria-labelledby="snake-tv-heading">`，`<h2 id="snake-tv-heading">` 文案「复古电视机 · 贪吃蛇」）。视觉规范见已按 plan 对齐的 `docs/design.md` v1.6（`docs/design-v1.6-snake-arcade`，`1f76507`）；功能 / 规则 / 无障碍 / 性能以 `docs/plan.md` 3.3、7.8、8.2、8.3 为准。**不新增路由 / 页面**（无 `/play/snake/` 或 `/games/`）、不动 3 项导航、不动项目卡整卡外链、`/projects/` 不加 iframe 试玩预览、`SITE` / `PROJECTS` 不新增字段、不恢复文章。

- **交互流程**：`待机 standby`（雪花 / 待机屏 + 「点击开机 / PRESS START」+ 本机最高分 + 操作提示；静态可读、不自动开机）→ 点击屏幕 / 点击开机按钮，或聚焦 TV 屏幕后按 `Enter` / 空格 → `开机 boot`（约 1.36s、design v1.6 五阶段合计 1360ms：白线 240ms → 雪花/频道 320ms → 年份/TIMEWARP 380ms → 色差扫 240ms → 亮屏 180ms；`prefers-reduced-motion` 下 `--motion-tv-*` 全 0ms；任意键 / 点击 / 轻触可立刻跳过）→ `游玩 playing`（屏幕内直接可玩，无二次确认）；`Space` / `P` 暂停 / 继续；`R` 或「重新开始」重开；撞墙 / 撞自己 → `GAME OVER`（`Enter` / `R` / 再来一局重开）。
- **规则与默认参数**（常量集中在 `src/scripts/snake-tv.ts` 顶部，见 `docs/plan.md` A8 / 7.8）：

| 项目 | 默认 / 规则 |
|---|---|
| 棋盘 | 30×24 格（Canvas 按 CSS 像素 × DPR，上限 2 渲染） |
| 初始蛇 | 长度 3，居中、朝右、不贴墙 |
| 速度 | 约 100ms / 格（`TICK_MS = 100`），固定不随分数加速 |
| 食物与计分 | 随机只生成在空格（不落蛇身）；每吃 1 个 +10 分（`SCORE_PER_FOOD = 10`），蛇身 +1 |
| 方向键 | `WASD` 与方向键；**防 180° 掉头以「上次实际移动方向」为准** |
| 输入缓冲 | 最多 3 个合法转向排队（`INPUT_QUEUE_MAX = 3`），每 tick 消费 1 个，快速连按不丢转向 |
| 结束 | 撞墙（越界）或撞到自己 → `GAME OVER` |
| 重开 / 暂停 | `R` / 重新开始（任意时刻）；`Space` / `P` / 暂停按钮；GAME OVER 时 `Enter` / `R` / 再来一局 |
| 最高分 | `localStorage['snakeTv.highScore']`（非负整数，读写均 try/catch；异常 / 隐私模式降级为内存最高分；仅超过时写入；清 key 归零） |
| 开机动画 | 约 1.36s（design v1.6 五阶段时间线合计 1360ms：白线 240 + 雪花/频道 320 + 年份/TIMEWARP 380 + 色差扫 240 + 亮屏 180；`INTRO_MS` / 各阶段时长按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内；`prefers-reduced-motion` 全 0ms），仅点击触发一次、可跳过、不自动循环 |
| 可选音效 | 若实现：WebAudio 合成短音（无音频文件）；**默认静音**，用户点「声音」后才开启，不自动播放；未实现须在报告注明 |
| 移动端 | `(pointer: coarse)` 或宽度 < 640px 显示 D-pad（4 个真实 `<button>`，每键 ≥ 44×44px，`touch-action: manipulation`；375px / 320px 无横向溢出、可玩、不阻断页面滚动） |
| 键盘与焦点 | 键盘事件只绑定 TV 组件、仅在焦点位于 TV 内时处理、已处理键才 `preventDefault`；Tab 可进入 / 离开、无焦点陷阱；焦点离开 TV / 页面隐藏 / 滚出视口自动暂停，不自动恢复 |
| 动效降级 | `prefers-reduced-motion: reduce`：跳过穿越（直接可玩或 ≤ 150ms 无闪烁淡入），关闭雪花 / 扫描线 / glitch / 屏幕抖动；无 > 3Hz 闪烁 |
| 无 JS | 初始 HTML 显示静态说明（「复古电视机 · 贪吃蛇：启用 JavaScript 后可点击开机游玩；也可在本机用键盘 WASD / 方向键」）；JS 依赖按钮初始 `hidden`、脚本初始化后显示，无无效按钮 / 无空白屏 |
| 性能 | 待机 / 暂停 / 结束 / 离屏不跑游戏计时器或 rAF；仅 `playing` 约 100ms 更新重绘；DPR 上限 2；无第三方依赖 / 无外链请求 / 无 `public/` 游戏资源 |
| 预算与基线 | 首页总 JS ≤ 25 KB gzip（含 TV；`/projects/`、`/about/` ≤ 10 KB gzip）；Lighthouse 首页（含 TV）/ 项目 / 关于四项 ≥ 95（TV 待机与开机动效不拉低首页） |

- **关键文件**：`src/components/SnakeTv.astro`（section 标记、CSS 复古电视 / CRT 屏 / 装饰层 / 覆盖层 / HUD / 按钮 / D-pad / 无 JS 提示；`<script>` 导入脚本并初始化）、`src/scripts/snake-tv.ts`（状态机、规则、输入队列、最高分、可选 WebAudio、Canvas 渲染、reduced-motion 监听、自动暂停清理）；首页 `src/pages/index.astro` 项目区之后、页脚之前插入 `<SnakeTv />`。Astro `<script>` 随首页打包到 `dist/_astro/`（带哈希），不写大段内联脚本、不新增 `public/` 脚本 / 图片 / 音频 / 字体。
- **调试**：命令与清最高分见「本地开发、构建与预览」；验收走查见 `docs/plan.md` T2.12、T3.3–T3.5、11.4。当前 **v1.6 已实现（`feat/blog-v1` = `0ef267c`，待主人确认后合并 / 发布）**，线上仍为 v1.5（无 TV 区块）（`docs/design.md` v1.6 已按 plan 对齐，`1f76507`）、pm 验收后再由主人确认发布。

## 配套：cpp-snake-game 原版视觉美化（v1.6，另一仓库，不属 my-blog）

> 仓库：[`hjh20260630/cpp-snake-game`](https://github.com/hjh20260630/cpp-snake-game)（C++ / EasyX，Windows 图形版 `lesson1.cpp`；`snake.cpp` 为控制台教学版）。**不属于 this repo / 不进入 `pnpm build`；只做原版视觉美化，不做网页版。**

- **分支与流程**：执行者从该仓库最新 `main` 切 `feat/retro-visuals`，**只允许修改 `lesson1.cpp` 与 `README.md`**；提交后 push 分支（不直接推 `main`、不 force push）；pm 对照 `docs/plan.md` 7.9 / T2.13 验收后合并该仓库 `main`。不改 my-blog 任何文件。
- **美化内容**：
  - 蛇身：分段 / 圆角或柔和连接、渐变 / 高光，像一条漂亮的小蛇；蛇头与身体区分并带**随当前移动方向**的一对眼睛；食物更精致（高光 / 果柄等，仍清晰可辨）。
  - 文字规格：统一并提升分数 HUD（约 22–24px、左上角安全边距）、GAME OVER（约 52–60px、屏幕居中）、重开 / 退出提示（约 20–24px、居中在下方并与 GAME OVER 不重叠）的字体 / 字号 / 颜色 / 位置；建议 Consolas 或 Windows 系统字体，不引入外部字体文件；具体数值由执行者按 640×480 调整并在 README 记录。
  - **修复 GAME OVER 位置 bug（README Bug #2）**：不再把 `WIDTH/SIZE/2`、`HEIGHT/SIZE/2` 格数当像素坐标；用文字实际像素宽高（如 `textwidth` / `textheight`）或 `drawtext` + `DT_CENTER | DT_VCENTER | DT_SINGLELINE` 在 640×480 窗口居中，并与重开提示协调位置；README 将其标为已修复。
- **不变项**：30×24 格、每格 20px、100ms / 步、20ms 输入轮询、随机食物、变长计分、撞墙 / 撞自己判定、防 180° 掉头（`lastdir`）、`Q` 重开 / `ESC` 退出等操作与玩法逻辑、文件结构、C++ + EasyX 技术、构建方式均不变；不改 `snake.cpp`；**不新建 `web/`、不写 HTML 网页版**；不引入第三方库 / 外部字体 / 图片 / 音频；不提交 `.exe` / `.o` 等构建产物。
- **README 更新**：说明 v1.6 视觉优化、已知问题现状（Bug #1 已修 / Bug #2 已修）、玩法与编译方式不变；说明与 my-blog 首页「复古电视机 · 贪吃蛇」彩蛋的关系（同玩法的独立网页实现，原版仍是 C++ / EasyX，不提供网页版；首页彩蛋以 my-blog v1.6 验收发布为准）。
- **编译验证与限制（Q13）**：编译命令沿用 `g++ lesson1.cpp -o lesson1.exe -leasyx`（Windows + MinGW-w64 + EasyX，以该仓库 README 为准）。若执行者环境无 Windows / EasyX，须先静态审查（仅两文件 diff、无逻辑改动、像素居中正确、无明显语法错误）并在报告 / README **如实写明「未本机编译，待 Windows + EasyX 实机验证」**，不得伪造编译或运行结果；由 pm 验收 + 主人 / 有环境者实机编译运行确认蛇身 / 蛇头眼睛 / 文字居中与可玩。若主人暂时无法实机验证，由 pm 记录「未实机验证」并决定合并（风险已知）。

## 文章模块暂停（待恢复）

> **v1.5（2026-12-25，D10）起文章模块暂停（不默认恢复）**：当前站点只展示个人作品集（v1.6 增加首页 TV 彩蛋，不改变暂停范围），**不显示任何文章界面**（首页无「最近写作」、导航无「文章」、无文章卡片 / 链接、页脚无 RSS），**不生成文章路由**（`/posts/`、`/posts/<slug>/`、`/tags/`、`/tags/<tag>/`、`/archive/`、`/rss.xml` 均不产出，Nginx 由自定义 404 承接）。文章源文件（`src/content/posts/hello-world.md`）、posts 最小 schema、`src/lib/posts.ts`、`src/lib/format.ts`、`PostCard.astro`、`TagList.astro`、`FilterPills.astro`、`TableOfContents.astro`、`shiki-theme.json` 与移出 `src/pages/` 的文章路由文件（如 `src/parked/`）**保留为待恢复资产，请勿删除、勿引用到生效页面**；恢复清单见 `docs/plan.md` 第 13 节。
>
> 以下写作约定**当前不生效、不生成页面**，保留供主人构思后恢复参考（字段与规则如 `category`、`cover`、标签、RSS 等，以恢复时的 `docs/plan.md` 为准；Q3 / Q5 / Q6 目前不默认恢复）。恢复时先更新 `docs/plan.md` 与 `docs/design.md`，再把路由文件移回 `src/pages/` 并按此操作。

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
- `public/` 下的文件总会复制到 `dist/`：草稿文章若不想让图片被提前访问，先不要放进 `public/`。（v1.6 首页 TV 不新增任何 `public/` 资源。）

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

> `src/config/site.ts`、`src/config/projects.ts` 等实现文件在 M1 / M1.5 / M2 / M3 由执行者创建；下表的字段、默认值与职责是约定。**v1.6 不新增 `SITE` / `PROJECTS` 字段**（TV 是首页固定组件 + 脚本，最高分只存浏览器本地）。

| 想改什么 | 改哪里 | 说明 |
|---|---|---|
| 站名 / 站点描述 / 页脚短语 | `src/config/site.ts` → `title` / `description` / `footerNote` | 全站唯一来源；`footerNote` 默认「个人作品集」，留空则页脚不显示短语；改完重新 `pnpm build` |
| 首页「我是谁」+ 身份 / 一句话简介 | `src/config/site.ts` → `profile.name` / `profile.headline` | 首页 Hero 的 `h1` 与副标题；`profile.name` 占位「刘黄」，`profile.headline` 当前为「汕头大学计算机科学与技术大一 · 往 AI 全栈走」；同时用于关于页页首与页脚版权（`profile.name`） |
| 个人简介摘要（首页正文多段 / 要点） | `src/config/site.ts` → `profile.bio` | 字符串数组，逐条渲染为段落 / 要点；与 `profile.focus` 都为空时首页简介区块整块隐藏 |
| 关注方向 / 技能标签 | `src/config/site.ts` → `profile.focus` | 字符串数组，展示为不可点击胶囊；空数组 `[]` 隐藏；不虚构技能 |
| GitHub 主页入口 | `src/config/site.ts` → `profile.github` | 默认 `https://github.com/hjh20260630`；有值时首页 Hero、首页项目区、`/projects/`、关于页页首显示 GitHub 链接（新标签打开）；留空 `''` 则全部隐藏 |
| 项目列表（增删 / 描述 / 顺序） | `src/config/projects.ts` → `PROJECTS` | 数组顺序即展示顺序；默认 2 个项目（`cpp-snake-game`、`my-blog`，不放 StudyHub）；首页只取前 `homeProjectCount`（默认 2）个，`/projects/` 展示全部；详见下节「如何修改项目列表」；**v1.6 不加 `playUrl` / 试玩预览** |
| 首页复古电视机 · 贪吃蛇（v1.6） | 玩法参数：`src/scripts/snake-tv.ts` 顶部常量；文案 / 结构：`src/components/SnakeTv.astro`；视觉：`docs/design.md` v1.6（已按 plan 对齐，`1f76507`） | 默认 30×24 格、`TICK_MS = 100`、`SCORE_PER_FOOD = 10`、`INPUT_QUEUE_MAX = 3`、`START_LENGTH = 3`、`INTRO_MS = 1360`（约 1.36s；五阶段按 `--motion-tv-*` token 实现，总时长在 1.0–1.6s 内）、`HIGH_SCORE_KEY = 'snakeTv.highScore'`（以脚本实际命名为准）；高频调参集中在脚本顶部；不写入 `SITE` / `PROJECTS`；调试 / 清最高分见上文「首页复古电视机 · 贪吃蛇」 |
| 配套 C++ 视觉美化（v1.6） | 另一仓库 `cpp-snake-game` 的 `lesson1.cpp`（绘制 / 文字规格）+ `README.md` | 不属于本仓库，不进入 my-blog 构建；分支 `feat/retro-visuals`，流程 / 编译限制见上文「配套：cpp-snake-game 原版视觉美化」与 `docs/plan.md` 7.9 / Q13 |
| 最近在做（关于页） | `src/config/site.ts` → `doing` | 数组，每项 `{ title, detail, href? }`；空数组 `[]` → 关于页整块隐藏 |
| 写作与兴趣（关于页，可选） | `src/config/site.ts` → `interests` | 字符串数组；空数组 `[]` → 整块隐藏 |
| 联系入口（邮箱 / 社交） | `src/config/site.ts` → `contact.email` / `contact.social` | 任一有值时才显示（首页「联系」按钮、关于页联系区块、页脚）；都为空则三处都隐藏；只放主人确认过的信息，不要编造账号（GitHub 主页放 `profile.github`，不重复放这里） |
| 站点域名（canonical / OG 绝对链接） | `src/config/site.ts` → `url` | `https://` 开头、无尾斜杠；`astro.config.mjs` 的 `site` 自动引用它；改后重新构建（RSS 随文章模块暂停） |
| 主导航 | `src/config/site.ts` → `nav` | 固定 **3 项**：首页 `/`、项目 `/projects/`、关于 `/about/`（右侧主题切换；无「文章」项；页眉 / 页脚均无 GitHub 入口）；v1.6 TV 不加入导航 |
| 首页项目数 | `src/config/site.ts` → `homeProjectCount` | 默认 2；首页项目区最多展示的项目数（`/projects/` 始终展示全部）；首页不再有主题区（无 `homeTopicCount`）；`homeLatestCount` 已随文章模块暂停从 `SITE` 移除（原默认 2，恢复时加回，见 `docs/plan.md` 第 13 节） |
| 关于页一人简介正文（经历 / 关注方向 / 个人特点） | `src/content/pages/about.md` | Markdown；frontmatter：`title`（默认「关于我」）/ `description?` / `updatedDate?`；「最近在做」「联系」不写这里 |
| 文章【暂停 / 待恢复】 | `src/content/posts/<slug>.md` | 当前不生成页面、无任何入口；源文件、posts 最小 schema 与相关组件保留为待恢复资产（见上节与 `docs/plan.md` 第 13 节） |
| 视觉规范与 token（颜色 / 字号 / 间距 / 断点 / 动效） | 先改 `docs/design.md` + `docs/design-tokens.css`（产品与设计负责人 pm） | 组件只引用语义变量（如 `var(--color-accent)`），不写裸值；`src/styles/global.css` 通过 `@import "../../docs/design-tokens.css"` 直接引入；v1.6 TV 视觉规范已按 plan 对齐（`docs/design-v1.6-snake-arcade`，`1f76507`：`--arcade-*` / `--tv-*` / `--motion-tv-*`、1360ms 五阶段穿越、触屏 D-pad ≥44px） |
| 全局样式与正文排版 | `src/styles/global.css` | reset、基础排版、`.prose`、代码块容器、辅助类 |
| 代码高亮映射【暂停 / 待恢复】 | `src/styles/shiki-theme.json` | TextMate scope → `var(--color-code-*)`（见 `docs/plan.md` 7.3；文章暂停时保留、不渲染代码块） |
| 默认分享图 | `public/og-default.png` | 可选，1200×630；未提供时不输出 `og:image` |
| 站点图标 | `public/favicon.svg` | 按 design 的 `M` 标记 |
| 抓取规则 | `public/robots.txt` | 域名确定后再加 `Sitemap:` 行 |
| 构建 / 尾斜杠 / Shiki 配置 | `astro.config.mjs` | 一般不需要改；`site` 来自 `SITE.url`；`trailingSlash: 'always'`、`build.format: 'directory'`；TV 脚本由 `SnakeTv.astro` 的 `<script>` 打包，不加额外配置 |

`src/config/site.ts` 目标内容（占位值对应 `docs/plan.md` 第 0 节；真实资料由主人后续替换；v1.6 不变）：

```ts
export const SITE = {
  title: '刘黄的作品集',                         // 站名（占位）
  description: '个人作品集与项目展示（占位）：介绍我是谁、关注什么，以及我在 GitHub 上的项目。',
  url: 'https://example.com',               // 无尾斜杠
  lang: 'zh-CN',
  startYear: 2026,
  profile: {
    name: '刘黄',                           // 我是谁（占位）
    headline: '汕头大学计算机科学与技术大一 · 往 AI 全栈走',         // 身份 / 一句话简介（2026 届，数学与计算机专业）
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
  footerNote: '个人作品集',              // 留空则隐藏
  homeProjectCount: 2,                      // 首页项目区最多项目数（/projects/ 展示全部）
} as const;
```

> **v1.5 变更**：`nav` 为 3 项（移除「文章」`/posts/`）；`homeLatestCount` 已从 `SITE` 移除（原默认 2；恢复文章模块时加回，见 `docs/plan.md` 第 13 节）。
> **v1.6 说明**：不改 `SITE` / `PROJECTS`；首页 TV 的最高分只保存在浏览器 `localStorage['snakeTv.highScore']`，不进入配置或构建数据。

### 个人资料（作品集简介）怎么改

- **首页 Hero**：`profile.name`（我是谁，占位「刘黄」）+ `profile.headline`（身份 / 一句话简介，当前「汕头大学计算机科学与技术大一 · 往 AI 全栈走」）+「关于我」按钮 +「GitHub 主页 ↗」（`profile.github` 非空时）；「联系」按钮在 `contact` 至少配置一项后才出现。
- **首页个人简介摘要**：`profile.bio` 每条渲染为一段 / 一个要点 + `profile.focus` 不可点击标签；两者都为空时整块隐藏。
- **关于页**：`about.md`（更详细的一人简介长文）→「最近在做」（`SITE.doing`）→「写作与兴趣」（`SITE.interests`）→「联系」（`SITE.contact`，区块 `id="contact"`，首页「联系」按钮指向 `/about/#contact`）；页首显示「GitHub 主页 ↗」（`profile.github` 非空时）。
- **隐藏规则**：`bio` / `focus` / `doing` / `interests` / `contact` 为空数组或空值时，对应区块连同标题整体隐藏；`profile.github` 为空时首页 Hero、项目区、`/projects/` 与关于页的 GitHub 入口全部隐藏；不会留下空壳或假链接。
- 目前仍为占位的文案：`profile.bio`（2 段）、`profile.focus`（3 个关键词）、`doing`、`interests`、`about.md` 正文；上线前由主人替换为真实内容。

## 如何修改项目列表

项目在 `src/config/projects.ts` 维护（数组顺序即展示顺序；默认 **2 个**项目 `cpp-snake-game`、`my-blog`，**不含 StudyHub**；首页取前 `homeProjectCount` 个，默认 2；`/projects/` 展示全部；**v1.6 不加试玩链接 / iframe / `playUrl`**）：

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

- **默认 2 个项目**：`cpp-snake-game` 与 `my-blog`；**不放 StudyHub**（主人 2026-12-25 确认）。默认描述与 `tags` 关键词从各自 README 提炼，`language` 仅 `cpp-snake-game` 填 `C++`。
- **加项目**：在 `PROJECTS` 数组里增加一条（`name`、`description`、`repoUrl` 必填；`language`、`tags` 可选），位置即展示顺序；只放公开的 GitHub 仓库。
- **删项目 / 隐藏**：删除对应条目即可；`PROJECTS = []` 时首页项目区整块隐藏、`/projects/` 显示「还没有添加项目。」。
- **改描述 / 调顺序**：直接编辑条目或移动数组位置；`tags` 在卡片上全部展示为不可点击小标签（可换行，375px 不溢出）。
- **校验**：`repoUrl` 必须以 `https://github.com/` 开头且为合法 URL，否则 `pnpm build` 会失败；卡片统一在新标签打开（`target="_blank" rel="noopener noreferrer"`）。
- **v1.6 首页 TV 与项目列表无关**：它固定渲染在首页项目区后、页脚前，不读取 `PROJECTS`，不改项目卡行为；`/projects/` 不嵌入试玩。

## 协作与提交规范

### 角色与流程

```text
主人 → pm（产品与设计负责人：统一入口、规划与视觉规范、派活、验收、合并）
         └─ 执行者（执行者A / 执行者B，按 pm 分配）：feat/blog-v1 分支 / 独立 worktree 实现 → 构建 / 自查 → 里程碑提交并推送 → 汇报
               ├─ 配套 cpp-snake-game：feat/retro-visuals（lesson1.cpp + README.md）→ push → pm 验收后合并其 main
               └─ pm 验收（规划 + 视觉 + 构建/截图）→ pm 合并 main 并推送 → compare / PR 链接给主人 →（另行授权）部署
```

- 执行者负责 `src/`、`public/`、`astro.config.mjs`、`package.json`、`tsconfig.json` 等实现文件；**不修改** `docs/plan.md`、`docs/design.md`、`docs/design-tokens.css` 与本地 `bots/` 模板。发现方案或视觉需要调整 → 先回报 pm，由 pm 改文档。
- v1.6 新增实现文件只应是 `src/components/SnakeTv.astro`、`src/scripts/snake-tv.ts` 与首页 `src/pages/index.astro` 插入 `<SnakeTv />`；配套仓库由 builder 在另一仓库只修改 `lesson1.cpp` 与 `README.md`。
- 每个任务对照 `docs/plan.md` 第 10 节的 DoD；完成后汇报：**做了什么 / 提交与推送（分支 + 提交哈希）/ 验证命令与结果 / 偏差与待确认**。
- **当前验收范围（v1.6）**：对照 `docs/plan.md` 1.3 成功标准与附录 A（作品集范围：首页 Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇、`/projects/`、`/about/`、404、深色模式、UI 与动效、SEO / 可访问性 / 性能 + 首页 TV；配套 `cpp-snake-game` 原版视觉美化由 pm 验收）。构建产物只含 `/`、`/projects/`、`/about/`、`/404.html`（+ robots / favicon / `_astro/`），不含 `/posts/`、`/tags/`、`/archive/`、`/rss.xml`，**也不新增 `/play/snake/` 或其它游戏页**；暂停项（T2.1、T2.2、T2.4–T2.6、T3.1 与 Q3 / Q5 / Q6）不计入当前验收（恢复见 `docs/plan.md` 第 13 节）；`docs/design.md` v1.5、v1.6 均已对齐（v1.6 = `1f76507`：复古 CRT 电视贪吃蛇 / `--arcade-*` / `--tv-*` / `--motion-tv-*` / 1360ms 五阶段穿越开机 / 触屏布局）；**v1.6 实现已完成（`feat/blog-v1` = `0ef267c`；cpp-snake `feat/retro-visuals` = `75229b1`），待主人确认后合并 / 发布；线上仍为 v1.5（`a8f850a` / `RELEASE_ID=20261225-0107`）**，验收 / 合并由 pm 组织；更新发布须另行取得主人确认。
- 视觉、规划 / 路由 / 字段问题均由 pm 判定并给出修改意见；`cpp-snake-game` 的验收由 pm 对照 `docs/plan.md` 7.9 / T2.13 执行。

### GitHub 协作流程

- **仓库**：<https://github.com/hjh20260630/my-blog>，`origin = git@github.com:hjh20260630/my-blog.git`；`main` 为稳定主线，初始提交 `faeaba9` 含 `.gitignore`、`README.md`、`docs/` 与 `bots/` 的历史记录（未改写历史）；`bots/` 已按主人决定移出当前仓库（`git rm -r --cached bots` + `.gitignore` 忽略 `bots/`，仅保留本地供 Orca 使用）。
- **开发分支与 worktree**：基础版开发在 `feat/blog-v1` 分支（独立 worktree，由 pm 分配）。执行者按里程碑（M1 / M1.5 / M2 / M3 批次）完成并自检后提交，然后推送分支：`git push -u origin feat/blog-v1`。
- **提交前自查**：`git status` 与 `git diff --staged` 核对改动范围；确认不含 `node_modules/`、`dist/`、`.astro/`、`.env`、`.env.*`、token / 密钥 / 隐私信息、日志或无关文件；`bots/` 已移出仓库并由 `.gitignore` 忽略，不纳入提交，执行者不改动本地 `bots/`。
- **验收与合并**：执行者推送分支后，由 pm 验收（规划 + 视觉 + 构建/截图）。验收通过后由 **pm** 合并 `main` 并 `git push origin main`（普通推送，不 force），再把 compare / PR 链接交给主人：`https://github.com/hjh20260630/my-blog/compare/main...feat/blog-v1`。当前本机没有 `gh` CLI 且 GitHub 连接器未连接，暂不能由 CLI 建 PR，先用 compare 链接；具备条件时优先用 Pull Request。
- **配套 C++ 仓库流程（v1.6）**：`hjh20260630/cpp-snake-game` 由执行者 clone / 独立 worktree，从最新 `main` 切 `feat/retro-visuals`，只改 `lesson1.cpp` + `README.md`；自检后 `git push -u origin feat/retro-visuals`（不直接推 `main`、不 force push）；向 pm 报告分支 / 提交哈希 / 静态审查与编译限制；pm 验收通过后合并其 `main`。不提交 `*.exe` / 中间产物，不新建 `web/`。
- **合并 ≠ 部署**：合并到 `main` 只代表代码入库；M1.5 最小版已于 2026-12-25 上线（历史旧版，`http://123.56.119.236/`，commit `dea325e`）；**v1.5 实现已部署**（`feat/blog-v1` = `a8f850a`，`RELEASE_ID=20261225-0107`，线上现为 v1.5：作品集首页、`/projects/`、`/about/`、404，文章模块暂停、暂停路径由自定义 404 承接）；合并 `main` 与正式验收在 pm 侧进行；**v1.6 已实现待合并 / 发布（ECS 当前不可达，恢复后部署）**，后续更新（含 v1.6 上线）与域名 / HTTPS / 备案（M4）仍需主人明确确认后按 `docs/plan.md` 第 11 节执行。

### 分支

- `main` 为稳定主线：**不直接推送 `main`（仅 pm 验收后合并推送）、不改写 `main` 历史、不 force push**。
- 执行者的 my-blog 开发分支使用小写 kebab-case（当前基础版为 `feat/blog-v1`）；后续任务从最新 `main` 建分支，一个任务一个分支：
  - `feat/<topic>` 新功能（如 `feat/post-detail`）
  - `fix/<topic>` 修复
  - `docs/<topic>` 文档
  - `chore/<topic>` 工程杂项
- **配套仓库 `cpp-snake-game`（v1.6）**：分支名 `feat/retro-visuals`（从该仓库 `main` 切出）；与 my-blog 的 `feat/blog-v1` 独立，不混用提交。
- 执行者在独立 worktree 中工作（由 pm 分配，位于仓库外的 Orca 工作区）；**合并到 `main` 由 pm 验收确认后执行**，执行者不自行合并、不直接推送 `main`。

### Commit 规范

- 采用 Conventional Commits 风格：`<type>: <简短摘要>`；type 可用 `feat`、`fix`、`docs`、`style`、`refactor`、`chore`、`build`、`test`；摘要可用中文，例如：
  - `feat: 完成文章详情页、目录与上一篇/下一篇`
  - `fix: 修复深色模式下代码块背景对比度`
  - `docs: 补充标签页路由验证记录`
  - `style: polish snake rendering and text layout (v1.6)`（配套 C++ 仓库示例）
- 一次提交只做一件事，不把无关文件打包进提交；提交前用 `git status` / `git diff --staged` 复核。
- **不要提交**：`node_modules/`、`dist/`、`.astro/`、`.output/`、`.env` / `.env.*`、日志、本地编辑器 / 系统文件、`*.exe` / `*.o` 等构建产物；`bots/` 是本地 Orca Bot 模板，已移出仓库并由 `.gitignore` 忽略，不纳入提交，也不要在仓库中重新跟踪它（历史提交 `faeaba9` 中的记录未改写，本地 `bots/` 文件保持原样）。
- 不要提交任何密钥、密码、token、cookie 或隐私信息；示例配置用空值或占位符。

### 禁止事项

- 直接推送 `main`（pm 验收合并除外）、`git push --force`、重写 / 改写 `main` 历史、删除他人分支。
- 提交 `.env`、密钥、密码、token 或其他隐私信息。
- 直接操作服务器 / 域名 / DNS / 证书 / 防火墙；**部署与上线必须由主人明确确认**。
- 未经 pm 确认引入新的运行时依赖、付费服务、外部字体 CDN、统计 / 追踪脚本；在首页 TV 中引入第三方游戏引擎 / 动画库或外链资源。
- 为 v1.6 擅自新增路由 / 独立游戏页（如 `/play/snake/`）、在 `/projects/` 加 iframe 试玩预览、给 `PROJECTS` 加 `playUrl`，或在 `cpp-snake-game` 建 `web/` 网页版；这些均不在准确范围内。
- 修改或删除本地 `bots/`（已移出仓库、由 `.gitignore` 忽略），或在仓库中重新跟踪它；修改其他角色的 `MEMORY.md`。

## 部署（M1.5 旧版已上线；v1.5 已部署；v1.6 待验收后另行确认发布）

- 方案见 `docs/plan.md` 第 11 节：本地 `pnpm build` → 产物上传到 ECS（Ubuntu 24.04，Nginx）的 release 目录 → `current` 软链切换 → Nginx 静态服务 + 自定义 404 + 缓存 / gzip；保留最近 release 支持回滚。
- **现状（历史旧版 + v1.5 已部署）**：M1.5 最小版已于 2026-12-25 上线 `http://123.56.119.236/`（`<ECS_IP>` = `123.56.119.236`，commit `dea325e`，旧版为首页「刘黄 + 简介 + 最近写作」、`/posts/`、`/posts/hello-world/`，作为历史）。**v1.5 实现已部署**：`feat/blog-v1` = `a8f850a`（含 `ea369e4` 合并 main `2f2039f`），`RELEASE_ID=20261225-0107`；线上 `http://123.56.119.236/` 现为 v1.5：首页无「最近写作」、导航 3 项、`/posts/`、`/tags/`、`/archive/`、`/rss.xml` 返回自定义 404 页；合并 `main` 与正式验收在 pm 侧进行。
- **v1.6（已实现，待合并 / 发布）**：当前线上**没有** TV 区块；`feat/blog-v1` = `0ef267c`、cpp-snake `feat/retro-visuals` = `75229b1` 已完成，待主人确认后合并 `main`、并在 ECS 恢复后按第 11 节发布新 `<RELEASE_ID>`。发布后检查：首页顺序 Hero → 简介摘要 → 项目 → 复古电视机 · 贪吃蛇；TV 待机 / 开机（可跳过）/ 游玩 / 暂停 / 重开 / 最高分、手机 D-pad、reduced-motion、无 JS 提示正常；`/play/snake/` 返回 404；首页 JS ≤ 25 KB gzip、Lighthouse 四项 ≥ 95；`/posts/`、`/tags/`、`/archive/`、`/rss.xml` 仍由自定义 404 承接。`cpp-snake-game` 的视觉改动只在其仓库合并，不随站点发布。
- **后续（域名 / HTTPS / 备案等）**：v1.5 已部署；合并 `main` 与正式验收（M2 / M3、T3.x）在 pm 侧进行；域名解析、HTTPS 与备案（M4 T4.2–T4.3）及后续更新发布须主人提供参数并明确确认；发布后仍只保留 `/`（v1.6 起含 TV）、`/projects/`、`/about/`、`/404.html`，文章相关路径与不存在的游戏路径由自定义 404 承接。
- 部署 / 更新发布涉及的所有占位符（ECS 公网 IP、SSH 用户、域名、HTTPS 方式、备案）与执行时机均须主人明确确认后另行安排；合并或推送到 GitHub `main` 不等于上线；线上现为 v1.5（文章模块暂停、暂停路径返回自定义 404），后续变更不自动执行。
