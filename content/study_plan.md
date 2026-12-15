# 《期权、期货及其他衍生产品》（第11版）学习计划与全书总索引

> **教材来源**：[Yuan's Library - 期权、期货及其他衍生产品（John C. Hull，第11版）](https://yuanuite.github.io/digital-library/books/options-futures-derivatives/index.html)  
> **学习进度**：**37 / 37 章已全部完成**（37 篇结构化中文笔记 + 81 个 Gemini 风格交互式实验）  
> **永久在线交互实验室（手机 / 电脑随时直达）**：https://charlestian.github.io/hull-derivatives-lab/ （支持 URL 后缀 `#ch04` ~ `#ch37` 直达任意章节、抽屉关键词搜索与上一章/下一章翻页）

## 笔记与实验设计规范

- **直觉先于公式**：每章先用生活与实盘场景讲清“为什么”，再拆解核心公式，附全章要点与公式速查卡。
- **数学补给站**：在第 3 章（$\sigma$ 与 $\rho$）、第 4 章（自然常数 $e$ 与连续复利 $e^{RT}$）、第 13 章（期望与风险中性定价）内置零门槛数学直觉铺垫。
- **Gemini / Material 3 交互式可视化**：采用手机优先 Chart-First 布局，所有坐标图支持手指直接左右滑动（Scrubbing）、动态磨砂浮窗提示与多情景预设按钮。

---

## 全书 37 章完成总览

> 数理强度说明：`★` 几乎无数学 / `★★` 基础代数与统计 / `★★★` 微积分与概率分布 / `★★★★` 随机微积分与高级定价模型

### 阶段一：衍生品基石与线性产品（第 1–7 章）

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第1章 | 衍生品市场导论 | ★ | 远期/期货/期权四象限、三类交易员 | ✅ 已完成 | [ch01_导论.md](notes/ch01_导论.md) | [第1章 (5个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch01) |
| 第2章 | 期货与清算机制 | ★ | 保证金、逐日盯市、CCP清算、LTCM | ✅ 已完成 | [ch02_期货与清算机制.md](notes/ch02_期货与清算机制.md) | [第2章 (4个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch02) |
| 第3章 | 期货对冲策略 | ★★ | 基差风险、最小方差对冲、股指Beta调仓、MG案例 | ✅ 已完成 | [ch03_期货对冲策略.md](notes/ch03_期货对冲策略.md) | [第3章 (4个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch03) |
| 第4章 | 利率基础 | ★★ | 数学补给站#2($e$与连续复利)、拔靴法、FRA、久期与凸性 | ✅ 已完成 | [ch04_利率基础.md](notes/ch04_利率基础.md) | [第4章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch04) |
| 第5章 | 远期与期货定价 | ★★ | 持有成本模型、无套利演示、便利收益率与期限结构 | ✅ 已完成 | [ch05_远期与期货定价.md](notes/ch05_远期与期货定价.md) | [第5章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch05) |
| 第6章 | 利率期货 | ★★ | 天数惯例、国债转换因子与CTD、SOFR期货、久期对冲 | ✅ 已完成 | [ch06_利率期货.md](notes/ch06_利率期货.md) | [第6章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch06) |
| 第7章 | 互换合约 | ★★ | 比较优势论证、利率互换双债估值、货币互换 | ✅ 已完成 | [ch07_互换合约.md](notes/ch07_互换合约.md) | [第7章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch07) |

### 阶段二：市场演进与风控新规（第 8–9 章）

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第8章 | 证券化与金融危机 | ★ | ABS/CDO瀑布分层、次贷违约传导与违约相关性飙升 | ✅ 已完成 | [ch08_证券化与金融危机.md](notes/ch08_证券化与金融危机.md) | [第8章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch08) |
| 第9章 | 价值调节量（XVA） | ★★ | CVA/DVA/FVA、错向风险与ISDA/CSA抵押品压缩效应 | ✅ 已完成 | [ch09_价值调节量.md](notes/ch09_价值调节量.md) | [第9章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch09) |

### 阶段三：期权世界与 BSM 定价核心（第 10–19 章）⭐ 全书核心

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第10章 | 期权市场机制 | ★ | 内在价值与时间价值、裸卖保证金、权证/可转债稀释 | ✅ 已完成 | [ch10_期权市场机制.md](notes/ch10_期权市场机制.md) | [第10章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch10) |
| 第11章 | 期权价格性质 | ★★ | 6大因素、价格上下界、看涨-看跌平价无套利与提前行权 | ✅ 已完成 | [ch11_期权价格性质.md](notes/ch11_期权价格性质.md) | [第11章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch11) |
| 第12章 | 期权交易策略 | ★ | 备兑/保护性看跌、牛熊价差、蝶式、跨式与宽跨式 | ✅ 已完成 | [ch12_期权交易策略.md](notes/ch12_期权交易策略.md) | [第12章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch12) |
| 第13章 | 二叉树定价 | ★★ | 数学补给站#3(风险中性定价)、单/两步树、CRR收敛 | ✅ 已完成 | [ch13_二叉树定价.md](notes/ch13_二叉树定价.md) | [第13章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch13) |
| 第14章 | 维纳过程与伊藤引理 | ★★★ | 布朗运动、几何布朗运动GBM、伊藤引理 $-\frac{1}{2}\sigma^2$ 拖曳 | ✅ 已完成 | [ch14_维纳过程与伊藤引理.md](notes/ch14_维纳过程与伊藤引理.md) | [第14章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch14) |
| 第15章 | BSM 定价模型 | ★★★ | BSM公式拆解、$N(d_1)/N(d_2)$含义、隐含波动率IV反推 | ✅ 已完成 | [ch15_BSM定价模型.md](notes/ch15_BSM定价模型.md) | [第15章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch15) |
| 第16章 | 雇员股票期权 | ★★ | 归属期与提前行权倍数模型、股权稀释因子调整 | ✅ 已完成 | [ch16_雇员股票期权.md](notes/ch16_雇员股票期权.md) | [第16章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch16) |
| 第17章 | 股指与货币期权 | ★★ | 连续收益率 $q$、组合保险、外汇Garman-Kohlhagen模型 | ✅ 已完成 | [ch17_股指与货币期权.md](notes/ch17_股指与货币期权.md) | [第17章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch17) |
| 第18章 | 期货期权定价 | ★★ | Black(1976)模型、期货期权与现货期权比较 | ✅ 已完成 | [ch18_期货期权定价.md](notes/ch18_期货期权定价.md) | [第18章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch18) |
| 第19章 | 希腊值风险指标 | ★★★ | Delta/Gamma/Theta/Vega/Rho全景与动态Delta对冲模拟 | ✅ 已完成 | [ch19_希腊值风险指标.md](notes/ch19_希腊值风险指标.md) | [第19章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch19) |

### 阶段四：贴近真实市场——波动率、数值法与风险度量（第 20–23 章）

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第20章 | 波动率微笑 | ★★ | 外汇对称微笑 vs 股票左偏冷笑、肥尾分布与波动率曲面 | ✅ 已完成 | [ch20_波动率微笑.md](notes/ch20_波动率微笑.md) | [第20章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch20) |
| 第21章 | 数值方法 | ★★★ | 二叉/三叉树、蒙特卡洛方差缩减(对偶变量)、有限差分 | ✅ 已完成 | [ch21_数值方法.md](notes/ch21_数值方法.md) | [第21章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch21) |
| 第22章 | 在险价值（VaR/ES） | ★★ | VaR盲区、一致性测度预期亏空ES、分散化VaR与历史模拟 | ✅ 已完成 | [ch22_在险价值.md](notes/ch22_在险价值.md) | [第22章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch22) |
| 第23章 | 波动率估计 | ★★★ | 波动率聚集、EWMA与GARCH(1,1)均值回归预测 | ✅ 已完成 | [ch23_波动率估计.md](notes/ch23_波动率估计.md) | [第23章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch23) |

### 阶段五：信用、奇异期权与进阶定价理论（第 24–28 章）

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第24章 | 信用风险 | ★★★ | 违约强度与信用利差、莫顿(Merton)结构模型与违约距离 | ✅ 已完成 | [ch24_信用风险.md](notes/ch24_信用风险.md) | [第24章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch24) |
| 第25章 | 信用衍生品 | ★★ | CDS利差估值、CDX指数、高斯Copula相关性对CDO影响 | ✅ 已完成 | [ch25_信用衍生品.md](notes/ch25_信用衍生品.md) | [第25章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch25) |
| 第26章 | 奇异期权 | ★★★ | 障碍期权敲入/敲出平价、亚式均价期权、回望与波动率互换 | ✅ 已完成 | [ch26_奇异期权.md](notes/ch26_奇异期权.md) | [第26章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch26) |
| 第27章 | 模型与数值算法 | ★★★★ | CEV、Merton跳跃扩散、Heston随机波动率与Dupire局部波动率 | ✅ 已完成 | [ch27_模型与数值算法.md](notes/ch27_模型与数值算法.md) | [第27章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch27) |
| 第28章 | 鞅与测度 | ★★★★ | 计价单位(Numeraire)、等价鞅测度与 $T$-远期测度 | ✅ 已完成 | [ch28_鞅与测度.md](notes/ch28_鞅与测度.md) | [第28章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch28) |

### 阶段六：利率模型、商品实物与实战警示（第 29–37 章）

| 章节 | 主题 | 数理强度 | 核心收获 | 状态 | 笔记 | 在线实验直达 |
|---|---|---|---|---|---|---|
| 第29章 | 利率衍生产品 | ★★★ | 债券期权、利率上限Cap/领子Collar、Swaption互换期权 | ✅ 已完成 | [ch29_利率衍生产品.md](notes/ch29_利率衍生产品.md) | [第29章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch29) |
| 第30章 | 凸性与 Quanto 调整 | ★★★ | CMS凸性调整、延迟支付时间调整、跨币种Quanto漂移修正 | ✅ 已完成 | [ch30_凸性与Quanto调整.md](notes/ch30_凸性与Quanto调整.md) | [第30章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch30) |
| 第31章 | 均衡利率模型 | ★★★★ | 短期利率均值回归、Vasicek(可负利率) vs CIR($\sqrt{r}$) | ✅ 已完成 | [ch31_均衡利率模型.md](notes/ch31_均衡利率模型.md) | [第31章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch31) |
| 第32章 | 无套利利率模型 | ★★★★ | Ho-Lee、Hull-White单因子时变 $\theta(t)$ 与三叉树贴合 | ✅ 已完成 | [ch32_无套利利率模型.md](notes/ch32_无套利利率模型.md) | [第32章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch32) |
| 第33章 | 远期利率模型 | ★★★★ | HJM无套利漂移锁定、LMM/BGM市场模型与MBS/OAS | ✅ 已完成 | [ch33_远期利率模型.md](notes/ch33_远期利率模型.md) | [第33章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch33) |
| 第34章 | 互换再探讨 | ★★★ | 摊销/复利/CMS/股权互换TRS、区间计息互换与宝洁案例 | ✅ 已完成 | [ch34_互换再探讨.md](notes/ch34_互换再探讨.md) | [第34章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch34) |
| 第35章 | 能源商品衍生品 | ★★ | 能源均值回归/季节性/电力尖峰、天气HDD/CDD与巨灾债券 | ✅ 已完成 | [ch35_能源商品衍生品.md](notes/ch35_能源商品衍生品.md) | [第35章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch35) |
| 第36章 | 实物期权 | ★★ | 延迟/扩张/放弃/转换期权，二叉树逆转负NPV商业项目 | ✅ 已完成 | [ch36_实物期权.md](notes/ch36_实物期权.md) | [第36章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch36) |
| 第37章 | 金融损失案例 | ★ | 霸菱/LTCM/兴业/伦敦鲸/橘子郡/MG全复盘与风控铁律清单 | ✅ 已完成 | [ch37_金融损失案例.md](notes/ch37_金融损失案例.md) | [第37章 (2个实验)](https://charlestian.github.io/hull-derivatives-lab/#ch37) |
