<div align="center">
  <img src="./assets/logo.svg" alt="Hull Derivatives Exchange Logo" width="76" height="76" />
  <h1>Options, Futures, and Other Derivatives</h1>
  <p><strong>《期权、期货及其他衍生产品》（John C. Hull · 第11版）全本一站式交互式学习平台</strong></p>

  <p>
    <a href="https://charlestian.github.io/hull-derivatives/">
      <img src="https://img.shields.io/badge/Live_Demo-立即在线体验-1a73e8?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/Chapters-37%20%2F%2037-137333?style=for-the-badge" alt="37 Chapters" />
    <img src="https://img.shields.io/badge/Interactive_Labs-81%20Experiments-f59e0b?style=for-the-badge" alt="81 Experiments" />
    <img src="https://img.shields.io/badge/Zero_Build-Pure_HTML%2FJS%2FCanvas-0a2240?style=for-the-badge" alt="Zero Build" />
  </p>
</div>

---

## 项目简介

**`hull-derivatives`** 是围绕金融衍生品“华尔街圣经”——John C. Hull 所著 ***Options, Futures, and Other Derivatives*（第 11 版）** 打造的一站式交互学习平台。

项目秉持 **“直觉先于公式、交互验证直觉”** 的设计理念，将原书全 37 章内容整合为四个无缝联动的模块。纯静态、零构建：没有框架、没有打包器、没有后端，`index.html` 加几个内容目录就能跑，本地双击也能打开（内容走经典 `<script>` 懒加载，无 `file://` CORS 报错）。

🌐 **在线访问地址**：**https://charlestian.github.io/hull-derivatives/**

维护约定与同步规则见 [`AGENT.md`](./AGENT.md)。

---

## 四大核心模块

路由是 hash 形式：`#book/ch01`、`#plan`、`#note/ch01`、`#lab/ch01`（章节 id 为 `ch01`–`ch37`，原书模块另有 `preface`）。切换模块不丢当前章节，学习路线不绑章节。

| 模块 | 图标 | 核心内容与亮点 |
|---|---|---|
| **原书精读** | 📖 | 打开首页的默认模块。前言 + 37 章，每章一张卡片（章名、概要、数理强度、本章实验），点「阅读本章原文」进 `original.html` 读正文（**前言 + 第 1–37 章，共 38 篇正文 + 233 张原图**），KaTeX 公式排版、章内小节速跳、左右滑动切章 |
| **学习路线** | 🗺️ | 按 **6 大阶段** 梳理全书 37 章知识脉络、数理强度星级与核心要点。每章「原文」进 `original.html` 对应章，「笔记 / 实验」留在本页 |
| **精讲笔记** | 📝 | **37 篇**结构化中文精讲笔记，包含大白话类比、原书精确案例拆解、公式速查卡，以及内置 **3 个零门槛数学补给站**（第 3 章 $\sigma/\rho$、第 4 章自然常数 $e$ 与连续复利、第 13 章风险中性定价）；笔记页带章内速跳目录和阅读进度条 |
| **交互实验** | 🧪 | **37 章共 81 个**交互式 Canvas 实验（第 1 章 5 个、第 2–3 章各 4 个、其余每章 2 个），支持**手指/鼠标直接拖动坐标图调参（Scrubbing）**、动态浮窗提示与多情景预设按钮 |

---

## 交互与主题（2026-12-20 重做版）

- **桌面**：左侧章节侧栏（6 阶段分组、可筛章节）+ 顶部模块切换（第一项是「主页」）。
- **手机**（≤979px）：底部模块栏（第一项是「主页」）、抽屉选章、左右滑切章；手势避开图表、滑杆和宽表格，拖图调参优先。
- **全局搜索**：顶栏按钮 / `⌘K` / `/` 打开，搜章节、笔记全文、实验名，命中笔记时跳转后高亮定位；`←` / `→` 切章，`Esc` 关闭浮层。
- **夜间主题**：顶栏月亮/太阳一键切换，深蓝底 + 金色高亮；首次打开跟系统深浅色，切换不丢章节、滚动位置和实验参数。81 个实验的 Canvas 浅色色板靠一层颜色映射适配深色。
- **页面锁缩放**：`user-scalable=no` 加脚本拦双指捏合、双击和 Ctrl/⌘ 缩放快捷键，版式固定。
- **界面只留内容**：不加统计卡、功能介绍和操作提示，这类信息写在本文件和 `AGENT.md` 里。

外部 CDN 只有 KaTeX（公式）、marked（Markdown，`index.html` 里有离线兜底渲染）和 Noto Serif SC 字体。

---

## 全书 6 阶段 37 章内容全景

| 阶段 | 章节范围 | 代表性交互实验 |
|---|---|---|
| **阶段一 · 衍生品基石与线性产品** | 第 1–7 章 | 期权四象限、黄金逐日盯市与追保动画、CCP vs 双边清算网、最小方差对冲 U 型谷底、德国金属 MG 13 亿现金断层、连续复利逼近 $e^{RT}$、CTD 国债筛选、利率互换双债估值 |
| **阶段二 · 危机与估值调节** | 第 8–9 章 | ABS / ABS CDO 损失瀑布分层模拟器、CVA 信用估值调节与错向风险 / CSA 抵押品压缩 |
| **阶段三 · 期权与 BSM 定价核心** | 第 10–19 章 | 看涨-看跌平价无套利探测器、6 种期权组合策略盈亏实验室、单/两步二叉树倒推与 CRR 收敛动画、GBM 路径与 $-\frac{1}{2}\sigma^2$ 波动率拖曳、BSM 实时定价与隐含波动率 IV 反推、Black(1976) 期货期权、五大希腊值全景与 20 周动态 Delta 对冲模拟 |
| **阶段四 · 波动率、数值法与风控** | 第 20–23 章 | 外汇对称微笑 vs 股票左偏冷笑、蒙特卡洛对偶变量收敛、VaR vs 预期亏空 ES 尾部切刀、GARCH(1,1) vs EWMA 冲击响应曲线 |
| **阶段五 · 信用、奇异与进阶定价** | 第 24–28 章 | 莫顿（Merton）结构模型违约距离、CDS 定价与高斯 Copula 对 CDO 分层反转效应、障碍期权敲入/敲出平价、Heston 随机波动率微笑、计价单位 Numeraire 变换 |
| **阶段六 · 利率模型、能源实物与案例** | 第 29–37 章 | 利率上限 Cap / 领子 Collar 与 Swaption、CMS 凸性与 Quanto 漂移调整、Vasicek vs CIR 路径对比、Hull-White 三叉树弯折分支、HJM 远期曲线演化、能源季节性与电力尖峰、实物放弃期权逆转负 NPV、华尔街 8 大巨亏惨案与 30 倍杠杆爆仓模拟 |

---

## 目录结构

```text
hull-derivatives/
├── index.html                  # 新版主页面：导航、四模块、全局搜索、夜间主题、锁缩放、共享绘图函数；无 hash 时默认原书精读
├── original.html               # 原书阅读器：只保留正文，风格与 index 一致，返回主页，左右滑切章
├── AGENT.md                    # 维护约定：同步规则、交互与主题约定、改代码不要破坏的事项
├── assets/
│   ├── logo.svg                # 交易所风格衍生品矢量徽标
│   ├── liquid-glass.js         # Liquid Glass UI 引擎与组件打成的经典脚本
│   └── liquid-glass.css        # Liquid Glass UI 组件的工具类样式
├── chapters/
│   ├── ch01.js                 # 第1章（5个交互实验）
│   ├── ch02.js                 # 第2章（4个交互实验）
│   ├── ch03.js                 # 第3章（4个交互实验）
│   └── ch04.js ~ ch37.js       # 第4–37章（每章2个交互实验，共81个）
├── book/
│   ├── preface.html            # 原书第11版前言正文（无样式片段，靠 original.html 渲染）
│   ├── ch01.html ~ ch37.html   # 原书全37章正文片段
│   ├── js/                     # 按需懒加载 JS 模块（免疫 file:// CORS 限制）
│   └── images/                 # 233张本地化原书插图
└── content/
    ├── study_plan.md           # 全书学习计划与总索引
    ├── notes/ch01.md ~ ch37.md # 37篇结构化中文精讲笔记源文件
    ├── manifest.json           # 内容清单
    └── notes_bundle.js         # 运行时笔记 bundle（页面只读这个，改源文件后需重新生成）
```

---

## 本地运行

项目为**纯静态零构建架构**（无需 Node 打包或后端服务器）：

1. **方式一（最简打开）**：克隆仓库后直接双击打开 `index.html` 即可，默认停在原书精读；原文由相对路径的 `original.html` 打开。公式排版（KaTeX）和字体走 CDN，断网时笔记有离线 Markdown 兜底渲染。
2. **方式二（本地 HTTP 服务）**：
   ```bash
   git clone https://github.com/charlestian/hull-derivatives.git
   cd hull-derivatives
   python3 -m http.server 8000
   # 浏览器访问 http://localhost:8000
   ```

---

## 致谢与声明

- 理论体系与案例数据参考 John C. Hull *Options, Futures, and Other Derivatives*（第 11 版）；
- 本项目仅用于个人金融工程学习、教学演示与可视化研究。
