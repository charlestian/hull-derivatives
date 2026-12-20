# AGENT.md — hull-derivatives

给后续维护这个仓库的 AI 助手（以及未来的自己）看的约定。最后更新：2026-12-20。

## 这个项目是什么

John C. Hull《期权、期货及其他衍生产品》（Options, Futures, and Other Derivatives）第 11 版的中文交互学习平台，纯静态、零构建：没有框架、没有打包器、没有后端，`index.html` 加几个内容目录就能跑。GitHub Pages 在线版：https://charlestian.github.io/hull-derivatives/

页面依赖的外部 CDN 只有 KaTeX（公式）、marked（Markdown）和 Noto Serif SC 字体；marked 没加载到时 `index.html` 里有离线 Markdown 兜底渲染，不要删。

## 四个模块

路由是 hash 形式：`#book/ch01`、`#plan`、`#note/ch01`、`#lab/ch01`（章节 id 为 `ch01`–`ch37`，原书模块另有 `preface`）。

1. **原书精读（book）** — 前言 + 37 章。打开 `index.html` 且地址没有 hash 时，默认就是这一模块。每章是一张卡片（章名、概要、数理强度、本章实验清单），点「阅读本章原文」进入 `original.html#book/<id>` 读正文。见下面「原书正文的边界」。手机底部栏这一项的文案是「主页」（仍打开本章卡片，不是阅读器）；桌面顶部模块名仍是「原书精读」，面包屑也用这个名字。
2. **学习路线（plan）** — 6 大阶段、37 章总览。每章「原文」和页尾「第 11 版前言」是进 `original.html` 对应章的链接；「笔记」「实验」仍在本页切换。原始学习计划文档来自 `content/notes_bundle.js` 的 `study_plan`（源文件 `content/study_plan.md`）。
3. **精讲笔记（note）** — 37 篇，运行时读 `content/notes_bundle.js`（`window.NOTES_BUNDLE`，键为 `ch01`–`ch37` 加 `study_plan`）。笔记源文件在 `content/notes/`，改了源文件必须重新生成 `notes_bundle.js`，页面只认 bundle。笔记页「读本章原书」进 `original.html` 对应章。笔记页有章内速跳目录和阅读进度条。
4. **交互实验（lab）** — 81 个实验，按章懒加载 `chapters/chXX.js`（每章往 `window.LAB_CHAPTERS.chXX` 挂 `badge` / `shortTitle` / `html` / 初始化与 `onResize`）。图表是手写 Canvas，共享函数在 `index.html` 里：`prepCanvas`、`bindChartScrub`（拖图调参）、`drawPill`、`syncRanges` / `paintRange`。

章节目录数据（6 阶段、37 章标题/概要/星级）和实验清单（`LAB_META`：每章实验名与 badge）都内嵌在 `index.html` 的 `SYLLABUS` / `LAB_META` 里。增删实验或改章名时，这里和 `chapters/chXX.js` 必须一起改，否则侧栏、搜索、原书卡片对不上。

## 仓库与另一份运行副本的关系、同步方向

这个项目有两份运行副本：

- **GitHub 仓库** `charlestian/hull-derivatives`（本仓库，默认分支 `main`，GitHub Pages 在线）——内容的源头，`book/`、`content/notes/` 等只在这里。
- **另一份运行副本**（静态页）——只托管 `index.html` 和 `assets/`，所以那边的内容路径是 `assets/chapters/`、`assets/content/notes_bundle.js`。

历史与现状：项目先在本仓库建成；2026-12-20 复制出另一份运行副本并在那边重做了交互（新导航、全局搜索、夜间主题、锁缩放），同日把那边的新版 `index.html` 同步回本仓库。原书阅读器曾整页保留为 `classic.html`（四模块都在）。同日晚些时候按用户要求解除这层限制：阅读器改为 `original.html`，只渲染原书正文，视觉与 `index.html` 对齐，并带返回主页和左右滑切章。`classic.html` 只留一句跳转到 `original.html` 并带上原来的 hash，旧链接不会 404。实验与笔记内容没有改。

**同步规则（以后照此办）：**

- `index.html` 两边是**同一份文件、字节一致**，不要为某一边单独改路径。它靠开头几行自适应布局：`REPO_LAYOUT`（`file:` 协议、`*.github.io`，以及 `localhost` / `127.0.0.1`）为真时 `CONTENT_BASE` 是 `""`、原文走相对路径的 `original.html`；否则是另一份副本，`CONTENT_BASE` 为 `"assets/"`，原文先指向 Pages。改加载路径或原文链接时走这两个变量，不要写死。
- 哪边先改，就把同一份文件同步到另一边，并在提交信息 / 交付说明里写清方向。改实验或笔记时，`chapters/` ↔ 另一份副本的 `assets/chapters/`、`content/notes_bundle.js` ↔ 另一份副本的 `assets/content/notes_bundle.js` 成对同步。
- 同步永远是**覆盖对应代码文件，不删除任何文件**。另一份副本里没有 `book/`、`content/notes/`、`content/manifest.json`、`content/study_plan.md`、`assets/logo.svg`、`README.md`、`.nojekyll`，这不代表要删仓库里的——它们全部保留。反过来，那边的配置文件、图标、审计目录也不进仓库。
- **不提托管平台**（2026-12-20 用户要求）：`README.md`、本文件和 `index.html` 里不要写另一份副本的托管平台名，也不要用带平台色彩的称呼指代它；确需指代时统一称「另一份运行副本」，能删的句子直接删。
- 推送前先看远程 `main` 的头有没有被别人改过（用户自己也可能直接推）；有新提交就先核对差异再推，不要盲目覆盖。

## 原书正文的边界（重要）

`book/` 里是 Hull 第 11 版的前言 + 37 章正文和 233 张原图，是整本书的受版权内容，用户自己整理、只放在本仓库和 GitHub Pages 上。

- **不要把原书正文或原图复制进另一份运行副本**，也不要整本搬到任何新地方。那边的原书精读就是章节卡片 + 链接，这是刻意的现状，不是没做完；离线时那边原文打不开，其余三块照常。
- `book/chXX.html`、`book/preface.html` 是**无样式片段**，不是独立页面：图片路径相对仓库根目录（`book/images/…`），靠阅读器注入渲染（另有 `book/js/` 的懒加载版给 `file://` 用）。不要把链接直接指到 `book/chXX.html`，会破图且无样式。
- 原文入口是 **`original.html`**：只读原书（前言 + 37 章），没有学习路线、笔记和实验。样式跟 `index.html` 同一套（侧栏、顶栏、夜间主题、锁缩放）。顶栏有「返回主页」，回到 `index.html#book/<当前章>`。左右滑动（以及 ← / →）切换章节，滑动要避开表格、公式和链接。`original.html#book/ch01`、`original.html#book/preface` 直达对应章。`index.html` 里所有读原文的入口都走 `bookHref`：原书卡片「阅读本章原文」、笔记页「读本章原书」、笔记正文里改写过的原书章节链接、学习路线的「原文」和「第 11 版前言」。这些是带 `data-book-id` 的链接，主题切换和「另一份副本探测到阅读器已上线」时用 `refreshBookLinks` 一起改 href。另一份副本里会先探测 Pages 上 `original.html` 是否已上线，未上线时暂指首页的 `#book/` 路由，上线后自动改指。`classic.html` 只做旧地址跳转，不要把四模块页面搬回去。改阅读器时先确认原文、公式和图片还能打开。
- 笔记里引用的少量原书图和例题编号是学习笔记的一部分，照常保留；不要借改笔记之名把整章正文抄进笔记。

## 交互与主题约定（2026-12-20 重做版）

- **桌面**：左侧章节侧栏（6 阶段分组、可筛章节）+ 顶部模块切换；**手机**（≤979px）：底部模块栏（第一项文案是「主页」）、抽屉选章、左右滑切章。
- **液态玻璃**：侧栏、顶栏、底栏、搜索面板、章首卡片和路线阶段卡用 `assets/liquid-glass.js` 的 SVG 位移折射（移植自 [nikdelvin/liquid-glass](https://github.com/nikdelvin/liquid-glass)，MIT）。不支持 `backdrop-filter: url()` 时退回模糊玻璃。正文和实验卡片只做模糊玻璃，不要把折射滤镜铺到每个小按钮或整章正文上。底色是 `body::before` 的固定色块渐变，玻璃才有东西可折。`index.html` 与 `original.html` 一起改。
- **跨模块锁章**：切换模块不丢当前章节（前言切到其他模块时落到第 1 章）；学习路线不绑章节。
- **全局搜索**：顶栏按钮 / `⌘K` / `/` 打开，搜章节、笔记全文、实验名，命中笔记时跳转后高亮定位；`←` / `→` 切章，`Esc` 关闭浮层。
- **夜间主题**：顶栏月亮/太阳一键切换，`html[data-theme="dark"]`，深蓝底 + 金色高亮；首次打开跟系统 `prefers-color-scheme`（`<head>` 里那行内联脚本，防闪白，不要挪走）。用户切过之后写入 `localStorage` 的 `hull-theme`，并放进地址 `?theme=`，这样 `index.html` ↔ `original.html`（含 `file://` 和另一份副本跳到 Pages）主题一致。切章的 `replaceState` 必须保留 search，不要把 `?theme=` 冲掉。切换不丢章节、滚动位置和实验参数。
  - 81 个实验的 Canvas 配色是写死在 `chapters/*.js` 里的浅色值，深色靠 `index.html` 里的颜色映射层（劫持 `CanvasRenderingContext2D` 的 `fillStyle` / `strokeStyle` 和渐变的 `addColorStop`，浅色模式原样放行），实验 HTML 里的内联色靠 `html[data-theme="dark"] [style="…"]` 一组覆盖。**新增实验时尽量复用现有色板**（蓝 `#1a73e8`、绿 `#137333`、红 `#c5221f`、橙 `#e37400`/`#f29900`、紫 `#7627bb`、灰阶那几档）；用了新颜色，就往映射表和内联色覆盖里各补一条，并在深色下实际看一眼。
- **页面锁缩放**（用户明确要求）：viewport `user-scalable=no` 加脚本拦双指捏合、`gesturestart`、双击、Ctrl/⌘+滚轮和 Ctrl/⌘+`+`/`-`/`0`。桌面浏览器菜单和系统层面的缩放拦不住，不用管。
- **界面文案**（2026-12-20 用户要求清理，后续不要加回）：页面上只留内容本身和必要的控件标签，不写解释页面自己的话。已删掉的包括：原书卡片下说明正文存放在哪的那段话（`.book-note`）；学习路线页首的介绍句和四张统计卡（`.plan-stats` / `.pstat`，页首只剩标题）；侧栏「6 大阶段 · 37 章 · 81 个实验」副标题；学习路线顶栏的副标题；手机底部「左右滑动可切章」提示（`#swipe-hint`，手势本身保留）；搜索浮层里的功能说明（只留快捷词按钮）；原书卡片数理强度后面附带的实验/笔记计数（只留数理强度）。空状态也压到最短（「没有匹配的章节」「没搜到「X」。」）。新增界面时同理：不加统计卡、功能介绍、操作提示、数据存放或实现方式的说明；这类信息写进本文件，不进页面。

## 改代码时不要破坏的事项

1. **实验拖图优先**：滑切章的手势必须避开 `canvas, input, .tabs, .table-scroll, .katex-display, pre`（见 `index.html` 里的 touch 处理）；图表上滑动是调参数，不是切章。锁缩放的双击拦截同样避开 `canvas, input, button, a`。改手势代码后，在手机宽度下实际拖一次图、滑一次章。
2. **锁缩放别回退**：不要为了「无障碍」或审计提示把 `user-scalable=no` 和那组拦截去掉，这是用户点名要的。
3. **夜间主题全覆盖**：新组件、新颜色都要给深色值；主题切换时要重绘当前实验（调用该章 `onResize`）和滑杆（`paintRange`），且不重置参数。
4. **章节联动**：`SYLLABUS`、`LAB_META`、`chapters/chXX.js`、`notes_bundle.js` 四处章节 id 和实验清单保持一致；路由 `#<模块>/<章节>`、跨模块锁章、搜索跳转、原书卡片的实验直达（`pendingTab`）都靠它。
5. **同一份 `index.html`**：不要引入只在另一份副本或只在 Pages 能跑的写法（另一份副本是沙箱 iframe，没有后端；`alert` / `confirm` / `window.print` 用不了；脚本必须是经典脚本，不要 `type="module"`、不要 `eval`）。不要新增 `localStorage` 持久化用户数据，唯一例外是主题键 `hull-theme`。无 hash 时默认模块是原书精读，不要改回实验。
6. **零构建**：不要引入框架、打包器或构建步骤；内容懒加载保持经典 `<script>` 注入（`file://` 下 `fetch` 会被 CORS 拦，这正是 bundle 和 `book/js/` 存在的原因）。
7. **手机端**：不许横向溢出（宽表格在 `.table-scroll` 里滚，页面本身不滚）；底部模块栏要留安全区（`env(safe-area-inset-bottom)` 与 `--bottom-padding` 取大值）。
8. **数字与公式**：实验里的定价公式、例题数字改之前先核对原书对应节；拿不准就标注或不改，不要凭印象改金融公式。
9. **别把说明文案加回来**：见上面「界面文案」。审计或「补全信息」类建议也不要据此恢复统计卡、功能说明或操作提示，这是用户点名删的。

## 文件清单

| 路径 | 是什么 |
|---|---|
| `index.html` | 新版主页面（两份运行副本同一份）：导航、四模块、搜索、主题、锁缩放、共享绘图函数、`SYLLABUS` / `LAB_META`。无 hash 时默认原书精读 |
| `original.html` | 原书阅读器：只渲染 `book/`，风格与 `index.html` 一致，返回主页，左右滑切章 |
| `classic.html` | 旧地址跳转到 `original.html`（保留 hash），不要恢复成四模块页面 |
| `chapters/ch01.js`–`ch37.js` | 81 个交互实验，按章懒加载 |
| `content/notes_bundle.js` | 37 篇笔记 + 学习计划的运行时 bundle（页面只读这个） |
| `content/notes/`、`content/study_plan.md`、`content/manifest.json` | 笔记与学习计划源文件，只在仓库 |
| `book/` | 原书前言 + 37 章正文片段、233 张原图、`book/js/` 懒加载版；只在仓库与 Pages，永不进另一份副本 |
| `assets/logo.svg`、`README.md`、`.nojekyll` | 标志、说明、Pages 配置，保留 |
| `AGENT.md` | 本文件 |
