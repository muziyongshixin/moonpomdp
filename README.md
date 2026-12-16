# MoonPOMDP

**Pure-MoonBit MDP & POMDP Planning, Belief Inference, and Machine-Checkable Certification Engine**  
**纯 MoonBit 实现的 MDP / POMDP 规划、贝叶斯信念推理与可机检上下界认证引擎**

[![CI](https://github.com/muziyongshixin/moonpomdp/actions/workflows/ci.yml/badge.svg)](https://github.com/muziyongshixin/moonpomdp/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Live Studio](https://img.shields.io/badge/Live_Studio-GitHub_Pages-10b981.svg)](https://muziyongshixin.github.io/moonpomdp/)

> **Live Zero-Upload Browser Studio (100% Compiled MoonBit):**  
> **在线交互式信念单纯形与 POMDP 求解工作台：** https://muziyongshixin.github.io/moonpomdp/

---

## 为什么做 MoonPOMDP？ / Why MoonPOMDP?

部分可观测马尔可夫决策过程（**POMDP**）是机器人主动感知、不确定性决策、预测性维护与自主 AI Agent 规划的核心数学框架。此前 MoonBit 生态尚无原生的 MDP / POMDP 求解、Cassandra `.pomdp` 解析或可机检上下界认证库。

**MoonPOMDP** 完全使用纯 MoonBit 1.0 编写，**零外部 FFI 依赖**，单一代码库原生编译至 **`wasm-gc` / `wasm` / `js` / `native`** 四个后端，实现了从标准文件格式解析、线性规划（LP）支配剪枝、离线/在线六大经典算法、有限状态控制器（FSC）提取，到独立数学证书检验与纯 MoonBit SVG 可视化的完整闭环。

**MoonPOMDP** fills a foundational gap in the MoonBit ecosystem with a zero-FFI, multi-backend (`wasm-gc`, `wasm`, `js`, `native`) library for exact and point-based planning under uncertainty, complete with standard Cassandra `.pomdp` I/O, Bland's-rule Simplex LP witness pruning, machine-checkable optimality/sandwich certificates, and a zero-upload interactive browser studio.

---

## 核心特性 / Key Features

| 模块 / Package | 核心能力 / Capabilities |
|---|---|
| `src/model` | 有限 `Mdp` / `Pomdp` 概率模型与严格校验器、单形信念代数 `Belief`、CSR 稀疏转移-观测压缩结构 `SparsePomdp`，内置 7 个经典基准（Cassandra Tiger 1994、预测性设备维护、4 格主动定位走廊、主动雷达目标追踪、Chrisman 8 状态 Shuttle 空间站对接、Russell & Norvig 11 状态 4×3 Maze POMDP 与 4×3 GridWorld MDP）。 |
| `src/format` | 完整兼容 **Tony Cassandra `.pomdp` 规范** 的词法分析器、递归下降解析器（支持 `discount`/`values: reward\|cost`、命名与计数声明、`start include/exclude/uniform`、`T:/O:/R:` 四种格式及 `*`/`uniform`/`identity` 通配符、精确 `line:col` 错误诊断）与双向无损序列化器。 |
| `src/mdp` | 同步 & Gauss-Seidel 值迭代（VI）、**Howard 精确策略迭代（PI）**（基于部分主元高斯消元求解 $(I - \gamma P^\pi)V^\pi = R^\pi$）、Bellman 残差计算。 |
| `src/alpha` | 分段线性凸值函数（PWLC $\alpha$-向量集）、精确点更新 $\tau(b, \Gamma)$、稠密与 CSR 稀疏反投影加速（`back_project_sparse` / `point_backup_sparse`）、以及**纯 MoonBit 单阶段 Bland 反循环规则单纯形法（Simplex LP）见证点剪枝（Lark 极小集算法）**。 |
| `src/solver` | **七大完整算法 + 控制器提取**：`Blind`（通用下界）、`QMDP`（MDP 上界）、`FIB`（Fast Informed Bound 紧上界）、**精确增量剪枝值迭代（Exact Incremental Pruning）**、**单调并集 PBVI（SSRA 信念扩张）**、**单调并集 Perseus**、**SARSOP 锯齿上下界引导信念树求解器**（Kurniawati 2008）、**在线 Bellman-Backup POMCP 蒙特卡洛树搜索**，以及 **有限状态控制器（FSC）提取**（支持 Mermaid `stateDiagram-v2` 与 Graphviz DOT 导出）。 |
| `src/certify` | **独立可机检证书**：MDP Banach 压缩误差界证书 $\|V - V^*\|_\infty \le \frac{1}{1-\gamma}\varepsilon$ 与 $\delta$-贪心策略次优界 $\|V^* - V^\pi\|_\infty \le \frac{2\gamma\varepsilon + \delta}{1-\gamma}$；POMDP 全局上界超调和证书（严格证明 $\forall b \in \Delta(S),\; V^*(b) \le V_{\text{upper}}(b)$）+ 下界 Bellman 次调和证书 + 夹逼排序验证（含对抗篡改与 `NaN`/`Inf` 拒绝测试）；以及确定性 SplitMix64 蒙特卡洛策略评测（均值、标准差、95% 置信区间）。 |
| `src/viz` | 零第三方依赖的**纯 MoonBit SVG 渲染器**：2D 分段线性凸值函数 $V(b)$ 与动作分区图、任意维度信念概率分布与熵仪表图、有限状态控制器（FSC）有向状态图。 |
| `src/web` & `docs/` | 基于 MoonBit 1.0 `#export_name` 与 `foreign_library` 编译的 ESM JS 桥接层、版本化 JSON/Markdown 认证报告导出（`format_analysis_json` / `format_analysis_markdown`）与交互式零上传浏览器工作台。 |

---

## 架构图 / Architecture

```mermaid
flowchart LR
  SPEC["Cassandra .pomdp / Preset"] --> FMT["src/format\nLexer · Parser · Writer"]
  FMT --> MOD["src/model\nMdp · Pomdp · Belief · Bayes"]
  MOD --> MDP["src/mdp\nVI · Howard PI · Linear Solve"]
  MOD --> ALPHA["src/alpha\nPWLC · Backups · Bland-Simplex LP Pruner"]
  MDP --> SOL["src/solver\nBlind · QMDP · FIB · Exact-IP\nPBVI · Perseus · Bellman-POMCP · FSC"]
  ALPHA --> SOL
  SOL --> CERT["src/certify\nBanach & Sandwich Certificates\nDeterministic MC Evaluator"]
  SOL --> VIZ["src/viz\nPure-MoonBit SVG Renderer\nPWLC · Belief Bars · FSC"]
  CERT --> FACADE["moonpomdp (Root API)"]
  VIZ --> FACADE
  FACADE --> CLI["cmd/main\nCLI Showcase"]
  FACADE --> WEB["src/web → docs/\nLive Browser Studio"]
```

---

## 数学保证与可机检证书 / Mathematical Guarantees

1. **MDP Banach 压缩证书（`verify_mdp`）**：给定任意折扣 MDP（$0 \le \gamma < 1$）与候选解 $(V, \pi)$，独立计算 Bellman 残差 $\varepsilon = \|TV - V\|_\infty$ 与策略贪心缺陷 $\delta = \max_s \bigl(\max_a Q_V(s, a) - Q_V(s, \pi(s))\bigr)$，给出严格的 Banach 压缩误差界与 Williams–Baird $\delta$-贪心策略次优界：
   $$\|V - V^*\|_\infty \le \frac{1}{1-\gamma}\varepsilon, \qquad \|V^* - V^\pi\|_\infty \le \frac{2\gamma\varepsilon + \delta}{1-\gamma}$$
2. **POMDP 单调并集下界与全局上界夹逼证书（`certify_sandwich`）**：
   - **上界全局有效性**：验证 FIB / QMDP 向量满足 $(H_{\text{FIB}}\bar{\Gamma})_a(s) \le \bar{\alpha}_a(s)$，由 Bellman 算子单调性严格推出 $\forall b \in \Delta(S),\; V^*(b) \le V_{\text{FIB}}(b) \le V_{\text{QMDP}}(b)$。
   - **下界单调并集不变式**：PBVI 与 Perseus 从精确 Blind 下界出发，每轮执行单调并集更新 $\Gamma_{k+1} = \text{Prune}(\Gamma_k \cup \{\tau(b, \Gamma_k)\})$，归纳保证 $V_{\Gamma_k} \le H V_{\Gamma_k} \le V^*$ 在整个连续信念单纯形上成立。
   - **单阶段无人工变量 Simplex LP 剪枝**：通过代入 $b_0 = 1 - \sum_{s=1}^{S-1} b_s$ 与平移 $t = \delta + M$（$M = 1 + \max_{u,s}|u_s - \alpha_s|$），原点 $(b_{1..S-1}=0, t=0)$ 天然严格可行，配合 Bland 规则避免退化循环，精确求得最大裕度见证信念 $b^*$。

---

## 实测基准与验证结果 / Verified Benchmarks

在 Apple Silicon (`moon 0.1.20261207`, `moonc v1.0.0-rc2`, `--release`) 下的实测结果：

### 1. POMDP 多求解器认证夹逼表（`moon run cmd/main --target native`）

| Benchmark Model | Dimensions $(S, A, O, \gamma)$ | Blind (Lower) | PBVI (Lower) | Perseus (Lower) | FIB (Upper) | QMDP (Upper) | Gap $(b_0)$ | Certificate |
|---|---|---:|---:|---:|---:|---:|---:|:---:|
| **Cassandra Tiger (1994)** | $(2, 3, 2, 0.95)$ | `-20.000` | `19.165` | **`19.284`** | `87.179` | `189.000` | `67.895` | **PASS** |
| **Machine Maintenance** | $(3, 3, 2, 0.95)$ | `-57.489` | **`113.086`** | `112.660` | `138.084` | `154.663` | `24.997` | **PASS** |
| **Corridor Localization** | $(4, 3, 3, 0.95)$ | `-20.000` | `87.676` | **`87.862`** | `122.362` | `205.355` | `34.500` | **PASS** |
| **Sensor Tracking** | $(4, 4, 3, 0.92)$ | `-18.750` | **`80.444`** | `80.439` | `100.576` | `228.500` | `20.131` | **PASS** |

- **Tiger 蒙特卡洛 200 回合独立评测**：`19.493 ± 4.577`（95% CI），与理论最优值 $V^*(b_0) \approx 19.371$ 吻合，且自动提取出与 Cassandra (1994) 论文完全一致的 **5 节点最优有限状态控制器**。
- **Russell & Norvig 4×3 GridWorld MDP**：Howard 策略迭代仅 **4 次迭代**收敛，Bellman 残差 `1.11e-16`（机器精度），Banach 误差界 `<= 1.11e-14`。

### 2. 性能基准（`moon bench --target native --release`）

| Benchmark | Mean ± σ | Min … Max |
|---|---:|---:|
| GridWorld 4×3 Howard Policy Iteration | **`4.65 µs ± 0.16 µs`** | `4.46 µs … 4.97 µs` |
| Tiger Exact Incremental Pruning (`H=4` + Simplex LP) | **`93.77 µs ± 3.12 µs`** | `88.65 µs … 99.27 µs` |
| Tiger PBVI (24 beliefs, 3 SSRA rounds, LP prune) | **`436.32 µs ± 10.22 µs`** | `428.58 µs … 460.15 µs` |

---

## 快速开始 / Quickstart

### 环境要求 / Prerequisites

- [MoonBit Toolchain](https://www.moonbitlang.com/download/) (`moon >= 0.1.20261207`, `moonc >= 1.0.0-rc2`)
- Node.js `>= 20`（仅运行 JS 后端测试或验证浏览器 ESM 产物时需安装）

### 运行测试、示例与构建 / Test, Run & Build

```bash
# 1. 类型与零警告检查 / Format & strict type check
moon fmt --check
moon check --deny-warn

# 2. 全后端测试（wasm / wasm-gc / js / native）/ Run tests across all 4 targets
moon test --target all

# 3. 运行命令行演示 / Run CLI benchmark & FSC showcase
moon run cmd/main --target native

# 4. 运行性能基准 / Run benchmarks
moon bench --target native --release

# 5. 构建并验证浏览器端 ESM 产物 / Rebuild & verify JS browser studio bundle
bash scripts/build-web.sh
```

### MoonBit 代码示例 / Library Usage

```moonbit
///|
fn demo() -> Unit raise {
  let src =
    #|discount: 0.95
    #|values: reward
    #|states: tiger-left tiger-right
    #|actions: listen open-left open-right
    #|observations: tiger-left tiger-right
    #|start: uniform
    #|T: listen
    #|identity
    #|T: open-left
    #|uniform
    #|T: open-right
    #|uniform
    #|O: listen
    #|0.85 0.15
    #|0.15 0.85
    #|O: open-left
    #|uniform
    #|O: open-right
    #|uniform
    #|R: listen : * : * : * -1
    #|R: open-left : tiger-left : * : * -100
    #|R: open-left : tiger-right : * : * 10
    #|R: open-right : tiger-left : * : * 10
    #|R: open-right : tiger-right : * : * -100

  let pomdp = @moonpomdp.parse_pomdp(src, name="tiger")
  let analysis = @moonpomdp.analyze_pomdp(pomdp)
  println("PBVI V(b0) = \{analysis.pbvi.start_value}")
  println("FIB  V(b0) = \{analysis.fib.start_value}")
  println("Certified  = \{analysis.certificate.valid}")
  println(analysis.fsc.to_mermaid(pomdp))
}
```

---

## 参考与致谢 / References & Compliance

本项目为 **100% 原创 MoonBit 实现**（未移植任何第三方代码库），算法严格遵循以下公开学术文献与开放格式规范：

- A. R. Cassandra, L. P. Kaelbling, M. L. Littman (1994), *"Acting Optimally in Partially Observable Stochastic Domains"*, AAAI-94 & [Tony Cassandra `.pomdp` File Format Specification](https://www.pomdp.org/code/pomdp-file-spec.html).
- A. R. Cassandra, M. L. Littman, N. L. Zhang (1997), *"Incremental Pruning: A Simple, Fast, Exact Method for Partially Observable Markov Decision Processes"*, UAI-97.
- M. Hauskrecht (2000), *"Value-Function Approximations for Partially Observable Markov Decision Processes"*, JAIR 13.
- J. Pineau, G. Gordon, S. Thrun (2003), *"Point-based value iteration: An anytime algorithm for POMDPs"*, IJCAI-03.
- M. T. J. Spaan, N. Vlassis (2005), *"Perseus: Randomized Point-based Value Iteration for POMDPs"*, JAIR 24.
- D. Silver, J. Veness (2010), *"Monte-Carlo Planning in Large POMDPs"*, NeurIPS 2010.
- H. Kurniawati, D. Hsu, W. S. Lee (2008), *"SARSOP: Efficient Point-Based POMDP Planning by Approximating Optimally Reachable Belief Spaces"*, RSS 2008.
- L. Chrisman (1992), *"Reinforcement Learning with Perceptual Aliasing: The Perceptual Distinctions Approach"*, AAAI-92.

## 许可证与第三方声明 / License & Third-Party Notices

MoonPOMDP 原创源代码采用 [Apache License, Version 2.0](LICENSE) 开源许可。

编译发布的浏览器 ES 模块产物 [`docs/moonpomdp.mjs`](docs/moonpomdp.mjs) 静态打包了 MoonBit 标准库 [`moonbitlang/core`](https://github.com/moonbitlang/core)（Apache-2.0，International Digital Economy Academy）的运行时实现与数值查找表，其中包括基于 Go 1.26.2 `internal/strconv/atofeisel.go` 与 `internal/strconv/pow10tab.go` 改编的 Eisel-Lemire 浮点解析器及十进制幂次表（`internal/strconv/strconv_eisel_lemire.mbt`、`strconv_eisel_lemire_table.mbt`，遵循 Go BSD-3-Clause 许可）。完整的上游版权声明、再分发条件与免责声明随仓库与浏览器发布包一并附带：

- 许可证全文：[`LICENSE`](LICENSE)
- 根目录声明（含完整逐字上游 `moonbitlang/core` `NOTICE`）：[`NOTICE`](NOTICE)
- 第三方组件与许可摘要：[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)
- 浏览器发布目录声明：[`docs/NOTICE`](docs/NOTICE)、[`docs/THIRD_PARTY_NOTICES.txt`](docs/THIRD_PARTY_NOTICES.txt)，以及 [`docs/moonpomdp.mjs`](docs/moonpomdp.mjs) 顶部内嵌的 `/*! ... */` 许可头。

MoonPOMDP's original source code is licensed under the [Apache License, Version 2.0](LICENSE). The compiled browser bundle [`docs/moonpomdp.mjs`](docs/moonpomdp.mjs) statically bundles runtime code and numeric lookup tables from [`moonbitlang/core`](https://github.com/moonbitlang/core) (Apache-2.0), including the Go-derived Eisel-Lemire number parser and power-of-10 tables (BSD-3-Clause). Full verbatim upstream copyright notices, redistribution conditions, and disclaimers are preserved in [`NOTICE`](NOTICE), [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md), [`docs/NOTICE`](docs/NOTICE), [`docs/THIRD_PARTY_NOTICES.txt`](docs/THIRD_PARTY_NOTICES.txt), and the embedded `/*! ... */` header at the top of [`docs/moonpomdp.mjs`](docs/moonpomdp.mjs).
