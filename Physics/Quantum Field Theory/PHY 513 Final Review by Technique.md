---
type: review
subject: "[[Quantum Field Theory]]"
course: "PHY 513 (UMich, F. Larsen, Fall 2026)"
tags: [quantum-field-theory, review]
publish: false
---
# PHY 513 Final Review by Technique

按 technique 分成 23 个 block，用来逐块复习概念和解题技巧（2026-12-09）。A 基础工具 · B Free fields · C Perturbation theory & diagrams ★ · D Amplitudes ★ · E Kinematics & observables ★。每个 block：这块解决什么题 → 概念 → 公式 → 步骤 → 推导 → HW 实例 → 易错点 → 自检 → PS 对照。公式后的链接指向 vault 出处；新推导由 `qft-C/final/review-blocks/tools/verify_*.py` 验证。不含选做 HW14/HW15 的内容。按 lecture 顺序的旧手册：[[PHY 513 Final Cheatsheet (Draft)]]。

## A. 基础工具

*三个 pre-midterm block：A1 Index gymnastics & Lorentz kinematics · A2 Lagrangian toolkit · A3 Symmetries & Noether。分量较轻，但 post-midterm 的 HW12 P3(a)–(c),(f)、HW13 P1(a)–(b) 直接用它们，这些部分在各 block 的 HW 实例里单独列出。约定：$g=\mathrm{diag}(+,-,-,-)$，$\hbar=c=1$，$\epsilon^{0123}=+1$（= PS p. xx），$\partial^2\equiv\partial_\mu\partial^\mu=\partial_t^2-\nabla^2$（= $\Box$）。公式后的链接指向 vault 出处。*

---

### A1 Index gymnastics & Lorentz kinematics
*覆盖：Lectures 1–2 · HW1 P1–P6, HW3 P1, midterm 2026 P1(a) · PS p. xx (ε), (2.40) p. 23 · pre-midterm*

> [!principle] 这块解决什么题
> - "Legal or illegal?"：判断一个 index 表达式/等式是否合法，给出 free index（HW1 P1）。
> - 把一串 index 写成 matrix product 或 trace；判断两个 fully contracted chain 是否相等（HW1 P2）。
> - Levi-Civita 的取值：给定 $\epsilon^{0123}=+1$，求 $\epsilon_{0123}$、$\epsilon^{1023}$、$\epsilon^{1230}$（midterm 2026 P1(a) 原题）；证明 momentum conservation 下 $\epsilon^{\mu\nu\rho\sigma}p_{1\mu}p_{2\nu}p_{3\rho}p_{4\sigma}=0$。
> - Fixed-target 的 CM energy、CM momentum $p'$、"为什么用 collider"；restore $\hbar$、$c$，估计 length scale（HW1 P4–P5）。
> - 对 $x^2$ 的函数求导：$\partial_\mu x^2$、$\Box x^2$、$\Box f(x^2)$（HW1 P6）。
> - 为什么 $d^3p/2E_{\mathbf p}$ 是 Lorentz invariant measure（HW3 P1）。

> [!definition] 概念
> - **Four-vector 与 index 高低。** $x^\mu=(t,\mathbf x)$、$p^\mu=(E,\mathbf p)$ 是 upper（contravariant）分量；$x_\mu=g_{\mu\nu}x^\nu=(t,-\mathbf x)$ 是 lower（covariant）分量。$g^{\mu\nu}$ 是 $g_{\mu\nu}$ 的 inverse，数值上同一个矩阵。$\partial_\mu=\partial/\partial x^\mu=(\partial_t,\nabla)$ 天生是 lower：它对 upper 的坐标求导。[[§C1.5 Vectors, Tensors and Index Notation#^def-c1-5-1|Def. §C1.5.1]]
> - **Contraction、dummy、free index。** 同一项里一个字母出现两次（一上一下）就求和，叫 dummy index；只出现一次的是 free index。等式两边 free index 的字母和高度必须一致；dummy 只属于它所在的那一项，可以随便改名（不与同项其他字母冲突即可），两边可以各用同一个字母做 dummy。Contraction 是普通求和，不含 metric，也不带负号：负号只在把一边改写成全 upper 分量时才出现（$\partial_i=+\nabla_i$，$\partial^i=-\nabla_i$）。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-2|§C1.5, Caution: Index bookkeeping: legal, illegal, and matrix products]], [[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-1|§C1.5, Caution: A contraction is a plain sum; the signs live in the components]]
> - **Lorentz transformation。** 满足 $\Lambda^{\mathsf T}g\Lambda=g$ 的实 $4\times4$ 矩阵；它保持一切 contraction 不变，所以 fully contracted 的量是 Lorentz scalar（invariant），可以在任意 frame 里算。$\det\Lambda=\pm1$；$SO^+(1,3)$ 是 proper orthochronous 部分（$\det\Lambda=1$，$\Lambda^0{}_0\ge1$）。[[§C1.4 The Lorentz Group#^def-c1-4-1|Def. §C1.4.1]]
>
> ![[ph-qft-c1-4-1.svg|480]]
> *$O(1,3)$ 的四个 component，按 $\det\Lambda$（行）和 $\Lambda^0{}_0$ 的符号（列）分开；$SO^+(1,3)$ 是含 $\mathbf 1$ 的那一格，P、T、PT 在格之间移动。$\epsilon^{\mu\nu\rho\sigma}$ 在 $\det\Lambda=-1$ 的两格（P、T）反号；$\theta(p^0)$ 只在左列（orthochronous）不变。*
>
> - **Invariant tensor。** $g_{\mu\nu}$、$\delta^\mu{}_\nu$ 在所有 frame 里分量相同；$\epsilon^{\mu\nu\rho\sigma}$ 变换时多一个 $\det\Lambda$，所以是 pseudotensor：在 $SO(1,3)$ 下不变，在 P、T 单独作用下反号。含一个 $\epsilon$ 的 full contraction 是 pseudoscalar。[[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-3|Theorem §C1.5.3]]
> - **Levi-Civita symbol。** 全反对称，$\epsilon^{0123}=+1$（course = PS p. xx = Jackson；Bjorken–Drell 用 $-1$，含一个 $\epsilon$ 的公式全部反号）。把四个 index 全部降下来要乘 $\det g=-1$。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-5|§C1.5, Caution: The sign of ε⁰¹²³: these notes, Peskin–Schroeder and other books]]
> - **On shell、invariant mass。** 一个自由粒子的 $p^2=E^2-\mathbf p^2=m^2$（mass shell）。总动量的平方 $s=(p_1+p_2)^2$ 是 invariant：在 lab 里算，在 CM frame（$\mathbf p_{\rm tot}=0$）里读成 $E_{\rm cm}^2$。原则："Compute invariants, not transformations"。[[§C1.5 Vectors, Tensors and Index Notation#^rem-c1-5-1|§C1.5, Remark: Compute invariants, not transformations]]
> - **Natural units 与 mass dimension。** $\hbar=c=1$ 后 mass = energy = length⁻¹ = time⁻¹，每个量只有一个 mass dimension $[Q]$（$[E]=1$，$[x]=-1$）。要还原单位时，按量的物理类型补上唯一的 $\hbar$、$c$ 幂次（exponent rule）。[[§C1.2 Natural Units and Dimensional Analysis#^def-c1-2-1|Def. §C1.2.1]], [[§C1.2 Natural Units and Dimensional Analysis#^def-c1-2-2|Def. §C1.2.2]], [[§C1.2 Natural Units and Dimensional Analysis#^thm-c1-2-1|Theorem §C1.2.1]]
> - **Invariant measure。** $d^4p$ 在 Lorentz transformation 下不变（Jacobian $|\det\Lambda|=1$），$\delta(p^2-m^2)$ 是 scalar，$\theta(p^0)$ 只在 timelike（mass shell）支撑上、对 orthochronous $\Lambda$ 不变；做掉 $p^0$ 积分就得 $d^3p/2E_{\mathbf p}$。这是 relativistic normalization $\langle\mathbf p|\mathbf q\rangle=2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p-\mathbf q)$ 的来源（→ B1）。[[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-3|Theorem §C3.4.3]]
>
> ![[ph-qft-c1-4-2.svg|400]]
> *Hyperboloid 的两片（图中画在 $(x,t)$ 平面；mass shell $p^2=m^2$ 在 $(\mathbf p,p^0)$ 平面里是同一张图）：future sheet（蓝）与 past sheet（灰）各是 $SO^+(1,3)$ 的一个 orbit，所以 $\theta(p^0)$ 在 mass shell 上 invariant；spacelike 双曲线（橙）上时间分量的符号会被 boost 改变。P 保持每一片，T 交换两片。*

> [!theorem] 公式
> - $x^2=t^2-\mathbf x^2$，$p\cdot x=Et-\mathbf p\cdot\mathbf x$，$\partial^\mu=(\partial_t,-\nabla)$，$\partial^2=\partial_t^2-\nabla^2$。[[§C1.5 Vectors, Tensors and Index Notation#^def-c1-5-1|Def. §C1.5.1]]
> - $a^\mu b_\mu=a^0b_0+a^ib_i$；$\partial_\mu j^\mu=\partial_tj^0+\nabla\cdot\mathbf j$（加号）。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-1|§C1.5, Caution: A contraction is a plain sum; the signs live in the components]]
> - $\delta^\mu{}_\mu=4$，$g_{\mu\nu}g^{\mu\nu}=4$，$g_{ij}=-\delta_{ij}$（$p_i=-p^i$，$p_0=p^0$）。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-3|§C1.5, Caution: Three deltas that are not the same object]]
> - $g_{\mu\nu}\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta=g_{\alpha\beta}$；$\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta\Lambda^\rho{}_\gamma\Lambda^\sigma{}_\delta\epsilon^{\alpha\beta\gamma\delta}=(\det\Lambda)\epsilon^{\mu\nu\rho\sigma}$。[[§C1.4 The Lorentz Group#^def-c1-4-1|Def. §C1.4.1]], [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-3|Theorem §C1.5.3]]
> - $\epsilon^{0123}=+1$，$\epsilon_{0123}=-1$，$\epsilon^{1023}=-1$，$\epsilon^{1230}=-1$（四个 index 的 cyclic shift = 3 次对换 = odd），$\epsilon^{1213}=0$。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-5|§C1.5, Caution: The sign of ε⁰¹²³: these notes, Peskin–Schroeder and other books]], [[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-1|Example §C1.5.1]]
> - $\epsilon_{\mu\nu\rho\sigma}\epsilon^{\mu\nu\rho\sigma}=-24$，$\epsilon_{\mu\nu\rho\sigma}\epsilon^{\mu\nu\rho\delta}=-6\delta^\delta_\sigma$，$$\epsilon_{\mu\nu\rho\sigma}\epsilon^{\mu\nu\gamma\delta}=-2(\delta^\gamma_\rho\delta^\delta_\sigma-\delta^\gamma_\sigma\delta^\delta_\rho)$$
>   - 3d：$\epsilon_{ijk}\epsilon_{ilm}=\delta_{jl}\delta_{km}-\delta_{jm}\delta_{kl}$，$\epsilon_{ijk}\epsilon_{ijm}=2\delta_{km}$。[[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-4|Theorem §C1.5.4]]
> - $\epsilon_{\mu\nu\rho\sigma}a^\mu b^\nu c^\rho d^\sigma=-\det[a|b|c|d]$；$\sum_ip_i=0$ ⇒ $\epsilon^{\mu\nu\rho\sigma}p_{1\mu}p_{2\nu}p_{3\rho}p_{4\sigma}=0$。[[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-5|Theorem §C1.5.5]], [[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-1|Example §C1.5.1]]
> - $\partial_\mu x^\nu=\delta^\nu{}_\mu$，$\partial_\mu x^\mu=4$，$\partial_\mu x^2=2x_\mu$，$\partial_\mu\partial_\nu x^2=2g_{\mu\nu}$；$\partial_\mu e^{-ik\cdot x}=-ik_\mu e^{-ik\cdot x}$，$\partial^2e^{-ik\cdot x}=-k^2e^{-ik\cdot x}$。[[§C1.6 Calculus with Indices#^thm-c1-6-1|Theorem §C1.6.1]]
> - $\rho=x^2$：
>   - $\partial_\mu f(\rho)=2x_\mu f'$，**$\partial^2f(\rho)=8f'+4\rho f''$**（$d$ 维：$2df'+4\rho f''$）
>   - $\partial^2\rho=8$，$\partial^2\rho^2=24\rho$，$(\partial^2)^2\rho^2=192$
>   - $x^\mu\partial_\mu f=2\rho f'$，$\partial_\sigma(x^\mu\partial_\mu f)=4x_\sigma(f'+\rho f'')$
>   - $\partial^2(c_1/\rho+c_2)=0$（$\rho\neq0$；在 $\rho=0$ 有 δ source）。[[§C1.6 Calculus with Indices#^thm-c1-6-2|Theorem §C1.6.2]]
> - **Fixed target**（2 静止）：$s=E_{\rm cm}^2=m_1^2+m_2^2+2m_2E_{\rm lab}$；高能 $E_{\rm cm}\simeq\sqrt{2m_2E_{\rm lab}}$，对撞 $E_{\rm cm}=2E_{\rm beam}$。[[§C1.5 Vectors, Tensors and Index Notation#^rem-c1-5-1|§C1.5, Remark: Compute invariants, not transformations]]
> - $e^+$（lab energy $E$）打静止 $e^-$：
>   - $E_{\rm cm}=\sqrt{2m_e(E+m_e)}$（还原单位 $\sqrt{2m_ec^2(E+m_ec^2)}$），每个 photon $E_\gamma=\frac12E_{\rm cm}$
>   - $E=50$ MeV：$E_{\rm cm}\approx7.185$ MeV，$E_\gamma\approx3.59$ MeV，$\hbar c/E_\gamma\approx55$ fm（$2\pi\hbar c/E_\gamma\approx345$ fm）。[[§C1.2 Natural Units and Dimensional Analysis#^ex-c1-2-1|Example §C1.2.1]]
> - $\hbar c\simeq197.3$ MeV fm；exponent rule：$[Q]=\alpha-\beta-\gamma$ for $M^\alpha L^\beta T^\gamma$，$Q=Q_{\rm nat}\hbar^{\beta+\gamma}c^{-\beta-2\gamma}$。[[§C1.2 Natural Units and Dimensional Analysis#^def-c1-2-1|Def. §C1.2.1]], [[§C1.2 Natural Units and Dimensional Analysis#^thm-c1-2-1|Theorem §C1.2.1]]
> - CM momentum（elastic 或一般 $1+2\to\dots$ 的入射）：$p'=m_2p_{\rm lab}/E_{\rm cm}$。[[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-2|Example §C1.5.2]]
> - **Invariant measure：**$$\int\frac{d^4p}{(2\pi)^4}2\pi\delta(p^2-m^2)\theta(p^0)F=\int\frac{d^3p}{(2\pi)^32E_{\mathbf p}}F$$
>   - $\delta(f(x))=\sum_i\frac{\delta(x-x_i)}{|f'(x_i)|}$，$\delta(x^2-a^2)=\frac{\delta(x-a)+\delta(x+a)}{2|a|}$。[[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-3|Theorem §C3.4.3]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]]
> - → E1：$s=(p_1+p_2)^2$，$t=(p_1-p_3)^2$，$u=(p_1-p_4)^2$，$s+t+u=\sum m_i^2$
>   - lab（2 静止）$t=m_2^2+m_4^2-2m_2E_4$；CM elastic $t=-4p'^2\sin^2\frac{\theta'}2$。[[§C1.5 Vectors, Tensors and Index Notation#^def-c1-5-2|Def. §C1.5.2]], [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]

> [!model] 步骤
> **(i) Index legality。**
> 1. 每一项里数每个字母出现几次、在什么高度：两次且一上一下 = dummy；一次 = free；三次或同高两次 = illegal。
> 2. 比较 `=` 两边 free index 的字母与高度；一边的 dummy 与另一边同名字母无关。
>
> **(ii) Index 表达式 → matrix product / trace。**
> 1. 因子是数，可任意排序：排成"前一个的第二个 index 接后一个的第一个 index"，$C_{\sigma\lambda}B^\nu{}_\rho B^\mu{}_\nu D^{\rho\sigma}=(BBDC)^\mu{}_\lambda$。
> 2. contracted pair 可 seesaw（一上一下互换高度）；dummy 可改名。
> 3. 闭合链 = trace；比较 cyclic order。symmetric 因子允许反向（$\mathrm{tr}M=\mathrm{tr}M^{\mathsf T}$），non-symmetric 不行（$T^\mu{}_\nu\neq T_\nu{}^\mu$）。
>
> ![[ph-qft-rev-a1-2.svg|500]]
> *Contraction 画成连线（HW1 P2(a)）：每条蓝线是一个 dummy index，橙色是 free index。(a) 按题目顺序，连线交叉；(b) 重排因子使相邻因子共享一个 index，读出 matrix product；(c) 没有 free index 时链闭合成环 = trace，只有 cyclic order 有意义。*
>
> **(iii) Levi-Civita 取值。**
> 1. 有重复 index → 0。
> 2. 数对换次数回到 $(0123)$：odd → $-1$，even → $+1$（upper index）。
> 3. 全部降下来再乘 $-1$。
> 4. 与 symmetric pair 缩并 → 0（substitute $p_4=-(p_1+p_2+p_3)$）。
>
> **(iv) Kinematics（invariant 法）。**
> 1. 在方便的 frame（lab）写出 $p_{\rm tot}$，用 $E^2-\mathbf p^2=m^2$ 化简 $p_{\rm tot}^2$。
> 2. 在 CM frame 读 $p_{\rm tot}^2=E_{\rm cm}^2$。
> 3. 求 CM momentum：选一个 transverse 分量不受 boost 影响的 invariant tensor，两 frame 各算一次再相等（或直接用 $p'=m_2p_{\rm lab}/E_{\rm cm}$）。
> 4. 还原单位：每个相加项各自配成同一物理类型（$m\to mc^2$）；长度 $=\hbar c/E$，并说明是否带 $2\pi$。
>
> **(v) 对 $x^2$ 的函数求导。** 写 $\rho=g_{\nu\gamma}x^\nu x^\gamma$（dummy 改名），用 $\partial_\mu x^\gamma=\delta^\gamma_\mu$、$\delta^\mu_\mu=4$，再用 chain rule 与 product rule。

> [!derivation] 推导
> - **$\epsilon_{0123}=-1$。** $\epsilon_{0123}=g_{00}g_{11}g_{22}g_{33}\epsilon^{0123}$（四个 index 各降一次，$g$ 对角）$=(+1)(-1)^3\cdot1=-1$。
> - **$\epsilon^{1230}=-1$。** $\epsilon^{1230}=-\epsilon^{1203}$（交换后两个）$=+\epsilon^{1023}$（再交换）$=-\epsilon^{0123}=-1$：三次对换。
> - **$\epsilon p_1p_2p_3p_4=0$。** $p_{4\sigma}=-(p_1+p_2+p_3)_\sigma$（momentum conservation）⇒ $$\epsilon^{\mu\nu\rho\sigma}p_{1\mu}p_{2\nu}p_{3\rho}p_{4\sigma}=-\sum_{i=1}^3\epsilon^{\mu\nu\rho\sigma}p_{1\mu}p_{2\nu}p_{3\rho}p_{i\sigma}$$每项里 $p_i$ 出现在两个 slot（symmetric），$\epsilon$ antisymmetric ⇒ 每项为 0。
> - **Fixed-target $s$。** $p_1=(E_{\rm lab},\mathbf p_{\rm lab})$，$p_2=(m_2,\mathbf 0)$ ⇒ $s=(p_1+p_2)^2=p_1^2+p_2^2+2p_1\cdot p_2$（展开）$=m_1^2+m_2^2+2m_2E_{\rm lab}$（on shell；$p_1\cdot p_2=E_{\rm lab}m_2$）。
> - **$E_{\rm cm}$ of $e^+e^-$。** $m_1=m_2=m_e$ ⇒ $E_{\rm cm}^2=2m_e^2+2m_eE=2m_e(E+m_e)$；CM 里两 photon back-to-back、massless ⇒ $E_1=|\mathbf k_1|=|\mathbf k_2|=E_2$ ⇒ $E_\gamma=E_{\rm cm}/2$。
>
> ![[ph-qft-rev-a1-1.svg|520]]
> *HW1 P5 的两个 frame。(a) lab：$p_2$ 静止；(b) CM：$P=(E_{\rm cm},\mathbf 0)$。沿 $x^1$ 的 boost 不动 $x^2,x^3$，所以 $T_{23}$ 在两个 frame 里相等；$s=P^2$ 同样在两个 frame 里各算一次。*
>
> - **$p'=m_2p_{\rm lab}/E_{\rm cm}$（HW1 P5(d) 的 tensor）。** $P=p_1+p_2$，$Q=p_1-p_2$，$T_{\mu\nu}=\epsilon_{\mu\nu\rho\sigma}P^\sigma Q^\rho$；boost 沿 $x^1$ ⇒ $T'_{23}=\Lambda_2{}^\alpha\Lambda_3{}^\beta T_{\alpha\beta}=T_{23}$（transverse 分量不变）
>   $$T_{23}=\epsilon_{2301}P^1Q^0+\epsilon_{2310}P^0Q^1=-Q^0P^1+Q^1P^0$$（$\epsilon_{2301}=\epsilon_{0123}=-1$，两次对换）
>   lab：$=-(E_{\rm lab}-m_2)p_{\rm lab}+p_{\rm lab}(E_{\rm lab}+m_2)=2m_2p_{\rm lab}$
>   CM：$P=(E_{\rm cm},\mathbf 0)$，$Q^1=p'-(-p')=2p'$ ⇒ $T_{23}=2E_{\rm cm}p'$
>   相等 ⇒ $p'=m_2p_{\rm lab}/E_{\rm cm}$。[[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-2|Example §C1.5.2]]
> - **$\partial^2f(x^2)$。** $\partial_\mu f=f'\partial_\mu\rho=2x_\mu f'$（chain rule）
>   $$\partial^\mu\partial_\mu f=2(\partial^\mu x_\mu)f'+2x_\mu f''\partial^\mu\rho$$（product rule）$$=2\cdot4f'+2x_\mu f''\cdot2x^\mu=8f'+4\rho f''$$（$\partial^\mu x_\mu=\delta^\mu_\mu=4$）。
>   特例：$f=\rho^2$：$f'=2\rho$，$f''=2$ ⇒ $16\rho+8\rho=24\rho$；再作用一次 $\partial^2(24\rho)=24\cdot8=192$。$f=1/\rho$：$8(-\rho^{-2})+4\rho(2\rho^{-3})=0$。
> - **Invariant measure。** $p^2-m^2=(p^0)^2-E_{\mathbf p}^2$ 的零点 $p^0=\pm E_{\mathbf p}$，$|f'(\pm E_{\mathbf p})|=2E_{\mathbf p}$ ⇒ $$\delta(p^2-m^2)=\frac{\delta(p^0-E_{\mathbf p})+\delta(p^0+E_{\mathbf p})}{2E_{\mathbf p}}$$
>   $\theta(p^0)$ 删去第二项 ⇒ $\int dp^0\,\delta(p^2-m^2)\theta(p^0)=\frac1{2E_{\mathbf p}}$。[[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-3|Theorem §C3.4.3]]

> [!example] HW 实例
> - **HW1 P1（legal/illegal）。** 用两条规则逐项数：
>   - (a) legal scalar；(b) legal，free $\nu$（下）、$\rho$（上）；(c) legal，free $\nu$（下）
>   - (d) illegal（$\nu$ 两次都在下）；(e) illegal（$\rho$ 三次）
>   - (f) legal；(g) legal（右边 $\sigma$ contracted）；(h) illegal（$\rho$ 左边 dummy、右边 free）
>   - (i) $a_\rho a_\nu b^{\rho\mu}=B^{\mu\nu}$ illegal（$\nu$ 左下右上）
>   - (j) $a_\rho a_\nu b^{\rho\mu}=B^{\mu\rho}{}_\nu z_\rho$ legal（两边各自 contract $\rho$）。
> - **HW1 P2（matrix product、trace）。**
>   - (a) $C_{\sigma\lambda}B^\nu{}_\rho B^\mu{}_\nu D^{\rho\sigma}=(BBDC)^\mu{}_\lambda$
>   - (b) $A^\alpha{}_\mu A^\mu{}_\nu g^{\nu\rho}=B^{\alpha\rho}$（user 写 $\alpha$ 在前；官方 SOL1 说 $A^2$ 总是 symmetric 所以 $B^{\rho\alpha}$ 也对，这一断言一般不成立，hw-analysis 用 random matrix 验证过）
>   - (c) 两边都化成 $\mathrm{tr}(BCAD)$，靠 dummy 改名 + seesaw
>   - (d) symmetric 因子：(1) $=\mathrm{tr}(BCDA)$，(2) $=\mathrm{tr}(ACBD)$，(3) $=\mathrm{tr}(BADC)=\mathrm{tr}(CDAB)$（transpose 反向）$=\mathrm{tr}(BCDA)$ ⇒ (1) = (3) ≠ (2)。
> - **HW1 P3（ε）。**
>   - (a) $\epsilon^{0123}=+1$，$\epsilon^{1230}=-1$（cyclic shift of four = odd），$\epsilon^{1213}=0$。
>   - (b) user 的 route：把 $\epsilon^{\mu\nu\rho\sigma}p_{1\mu}p_{2\nu}p_{3\rho}p_{4\sigma}$ 认作 $\det(p_1\,p_2\,p_3\,p_4)$（列为 lower-index 动量），把前三列加到第四列得 $\sum p_i=0$ 的零列 ⇒ det = 0。官方更短：substitute $p_4$，antisymmetric × symmetric。
> - **HW1 P4（$e^+e^-\to\gamma\gamma$，natural units）。**
>   - $p_{\rm tot}=(E+m_e,\mathbf p)$，$p_{\rm tot}^2=2m_e(E+m_e)=E_{\rm cm}^2$；还原 $c$：$\sqrt{2m_ec^2(E+m_ec^2)}$；$E_\gamma=\frac12E_{\rm cm}$
>   - $E=50$ MeV：$E_{\rm cm}\approx7.185$ MeV，$E_\gamma\approx3.59$ MeV。
>   - user 取 wavelength $\lambda=2\pi\hbar c/E_\gamma\approx345$ fm，官方取 $\hbar c/E_\gamma\approx55$ fm。
> - **HW1 P5（two-body kinematics）。**
>   - (b) $s=E_{\rm cms}^2=m_1^2+m_2^2+2m_2E_{\rm lab}$
>   - (c) fixed target $E_{\rm cms}\propto E_{\rm lab}^{1/2}$，对撞 $2E_{\rm beam}$
>   - (d) 用 $T_{\mu\nu}=\epsilon_{\mu\nu\rho\sigma}(p_1+p_2)^\sigma(p_1-p_2)^\rho$ 的 $T_{23}$（boost 沿 $x^1$），得 $p'=m_2p_{\rm lab}/E_{\rm cms}$（user 写 $\epsilon_{2301}=+1$；course 值是 $-1$，但两 frame 同号，结果不变）
>   - (e)(f) $t$ 的 lab 与 CM 形式 → E1。
> - **HW1 P6（$f(x^2)$ 求导）。** user：
>   - $\rho=g_{\nu\gamma}x^\nu x^\gamma$，$\partial_\mu\rho=2x_\mu$，$\partial_\mu\partial_\nu\rho=2g_{\mu\nu}$，$\Box\rho=8$
>   - $$\Box\rho^2=2\rho\Box\rho+2\partial_\mu\rho\partial^\mu\rho=24\rho$$
>   - $\Box^2\rho^2=192$，$\partial_\sigma(x^\mu\partial_\mu f)=4x_\sigma(f'+\rho f'')$，$\Box(c_1/\rho+c_2)=0$（$\rho\neq0$）。
> - **HW3 P1（invariant measure）。**
>   - (a) Jacobian $=\det\Lambda$，$\Lambda^{\mathsf T}g\Lambda=g$ ⇒ $|\det\Lambda|=1$ ⇒ $d^4k$ invariant
>   - (b) $\theta(k^0)$ 只在 $k^2=m^2>0$ 上起作用，timelike 的 $k^0$ 符号不被 orthochronous $\Lambda$ 改变
>   - (d) $\delta(k^2-m^2)=\frac1{2\omega_k}[\delta(k^0-\omega_k)+\delta(k^0+\omega_k)]$
>   - (e) $$\int\frac{d^4k}{(2\pi)^4}2\pi\delta(k^2-m^2)\theta(k^0)=\int\frac{d^3k}{(2\pi)^32\omega_k}$$
> - **Midterm 2026 P1(a)。** $\epsilon^{0123}=+1$ ⇒ $\epsilon_{0123}=-1$，$\epsilon^{1023}=-1$。

> [!caution] 易错点
> - $\epsilon_{0123}=-1$（course 与 PS 一致）；四个 index 的 cyclic shift 是 odd（三个 index 时才是 even）。
> - $\epsilon_{2301}=\epsilon_{0123}=-1$（lower-index symbol 的 even permutation，仍是 $-1$）。
> - $\delta^\mu{}_\mu=4$，不是 1；$g_{\mu\nu}$ 不是 "$\delta_{\mu\nu}$"。
> - 求导前先给 dummy 改名，不要拿 $\rho$ 同时当 $x^2$ 和 index。
> - $\partial_i$ 是普通 gradient（lower），$\partial^i=-\partial_i$；三维记号嵌进四维式子时每降一个空间 index 多一个负号（$F^{ij}=-\epsilon^{ijk}B^k$）。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-6|§C1.5, Caution: Three-dimensional notation inside a four-dimensional expression]]
> - Wavelength $2\pi\hbar c/E$ 与 reduced $\hbar c/E$ 差 $2\pi$：写明用的是哪个。
> - 还原 $c$：$m_e^2\to m_e^2c^4$（每一项单独配成 energy²）。
> - Non-symmetric tensor：$T^\mu{}_\nu\neq T_\nu{}^\mu$（如 $\Lambda_\nu{}^\mu=(\Lambda^{-1})^\mu{}_\nu$）。
> - $\theta(p^0)$ 只在 timelike/null 支撑上 invariant，且只对 orthochronous transformation。

> [!remark] 自检
> - 等式两边 free index 一致（字母 + 高度）。
> - $s\ge(m_1+m_2)^2$；fixed target 高能极限 $E_{\rm cm}\simeq\sqrt{2m_2E_{\rm lab}}$。
> - $p'$ 检查：$\sqrt{p'^2+m_1^2}+\sqrt{p'^2+m_2^2}=E_{\rm cm}$。
> - 含一个 $\epsilon$ 的 $2\to2$ 量必为 0（只有三个独立动量）。
> - $\partial^2(1/x^2)=0$ 只在 $x^2\neq0$：在 light cone 上是 δ（massless Green's function → B2）。
> - Units：每项同一 mass dimension；$\hbar c\approx197$ MeV fm。

> [!abstract] PS 对照
> - $\epsilon^{0123}=+1$，$\epsilon_{0123}=-1$，$\epsilon^{1230}=-1$：PS "Notations and Conventions" p. xx（与 course 相同）。
> - $\partial^2$ 记号：PS (2.56)。
> - Invariant measure：PS (2.40) p. 23，$\int\frac{d^3p}{(2\pi)^3}\frac1{2E_{\mathbf p}}=\int\frac{d^4p}{(2\pi)^4}(2\pi)\delta(p^2-m^2)\big|_{p^0>0}$。
> - Mandelstam：PS (5.69)–(5.73) pp. 156–158（→ E1）。
> - Course vs PS：同一 metric、同一 $\epsilon$ 号；PS 写 $E_{\mathbf p}$，Lectures 4–5 写 $\omega_{\mathbf p}$。
>
> ---

### A2 Lagrangian toolkit
*覆盖：Lectures 3, 8, 18 · HW2 P1–P4(b), HW3 P2(a), HW7 P1(a)–(b), midterm 2026 P2, ★HW12 P3(a),(f)（mass dimension 部分）, ★HW13 P1(a),(e)（operator 部分） · PS (2.3)–(2.5) p. 16, §4.1 pp. 79–81, Problems 2.1–2.2 p. 33, (9.56) p. 296 · pre-midterm（含 post-midterm 用法）*

> [!principle] 这块解决什么题
> - "Find the equation(s) of motion / Euler–Lagrange equations"：scalar（有无 $\frac12$）、complex scalar、dilaton 型 non-canonical kinetic term、Maxwell、Dirac；HW12 P3(a) 三个场的 EOM。
> - "Write the EOM as $(\partial^2)_{\mu\nu}A^\nu=J_\mu$"（HW13 P1(a)，加 gauge fixing 后 P1(e)）。
> - "Find the momenta conjugate to … and the Hamiltonian density"（midterm 2026 P2(c) 原题："$\pi$ is $\dot\phi^{\ast}$, not $\dot\phi$"）。
> - "Give $[\phi]$, $[\lambda]$ as $M^\alpha$"；"is the coupling renormalizable / relevant"；"check that the matched couplings have the right mass dimension"（HW12 P3(f)）。
> - Light version："EOM of $\phi_C$" 一行；"$\partial\mathcal L/\partial(\partial_\mu A_\nu)$" → $-F^{\mu\nu}$；"$[\mu]$ for $\mu\phi^3$" → 1。

> [!definition] 概念
> - **Lagrangian density 与 action。** $\mathcal L(\phi_a,\partial_\mu\phi_a)$ 是 local 函数（只含场和一阶导数），action $S=\int d^4x\,\mathcal L$。$\mathcal L$ 是 Lorentz scalar ⇒ $S$ invariant。$[S]=0$、$[d^4x]=-4$ ⇒ $[\mathcal L]=4$。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^def-c2-2-1|Def. §C2.2.1]], [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^def-c2-2-2|Def. §C2.2.2]], [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-1|Theorem §C2.3.1]]
> - **Euler–Lagrange equation。** Stationary action（边界上 variation 为 0）⇔ 对每一个独立的 real component 一条方程 $\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}-\frac{\partial\mathcal L}{\partial\phi_a}=0$。"独立变量" 的清单：real $\phi_a$ 各一个；complex $\phi$ 与 $\phi^{\ast}$ 当两个独立变量（$\phi=(\phi_1+i\phi_2)/\sqrt2$ 是可逆线性变换，$\phi^{\ast}$ 的方程等价于两条 real 方程）；Dirac 的 $\psi$ 与 $\bar\psi$；vector 的四个 $A_\nu$。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-4|Theorem §C2.2.4]], [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-9|Theorem §C2.2.9]]
> - **Total divergence。** $\mathcal L\to\mathcal L+\partial_\mu K^\mu$ 不改变 EOM（只贡献边界项）。这正是 A3 里 "symmetry of the action" 允许 $\delta\mathcal L=\partial_\mu\mathcal J^\mu$ 的原因。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-5|Theorem §C2.2.5]]
> - **Canonical momentum 与 Hamiltonian density。** $\pi_a=\partial\mathcal L/\partial\dot\phi_a$（只对 $\partial_0\phi_a$ 求导）；$\mathcal H=\sum_a\pi_a\dot\phi_a-\mathcal L$（Legendre transform），必须把所有 velocity 换成 $\pi$。$\pi$ 不是场携带的动量（那是 $P^i=\int T^{0i}$，→ A3），也不一定是 "mass × velocity"（Dirac：$\pi_\psi=i\psi^\dagger$）。[[§C2.4 Hamiltonian Field Theory#^def-c2-4-1|Def. §C2.4.1]], [[§C2.4 Hamiltonian Field Theory#^def-c2-4-2|Def. §C2.4.2]], [[§C2.4 Hamiltonian Field Theory#^cau-c2-4-1|§C2.4, Caution: What the conjugate momentum is not]]
> - **Mass dimension。** Canonical kinetic term 固定场的 dimension：$\frac12(\partial\phi)^2$ ⇒ $[\phi]=1$，$\bar\psi i\slashed\partial\psi$ ⇒ $[\psi]=\frac32$，$-\frac14F^2$ ⇒ $[A_\mu]=1$（$d$ 维：$\frac{d-2}2$，$\frac{d-1}2$，$\frac{d-2}2$）。场若出现在 $e^{\tau}$ 这类 transcendental 函数里必须 dimensionless，此时 prefactor 承担 dimension。[[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]], [[§C2.3 Mass Dimension, Locality and Power Counting#^ex-c2-3-1|Example §C2.3.1]]
> - **Coupling 的 dimension 与分类。** $g_{\mathcal O}\mathcal O$：$[g_{\mathcal O}]=4-[\mathcal O]$（$[\mathcal O]$ = 场的 dimension 之和 + 导数个数）。$>0$ relevant（super-renormalizable），$=0$ marginal，$<0$ irrelevant（在能量 $E$ 处被 $(E/\Lambda)^k$ 压低）。[[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-3|Theorem §C2.3.3]], [[§C2.3 Mass Dimension, Locality and Power Counting#^def-c2-3-1|Def. §C2.3.1]]
> - **Vector field 的 operator form。** Maxwell 方程可以写成二阶 differential operator 作用在 $A^\nu$ 上 $=$ source；这个 operator（second variation）的 inverse 就是 propagator（→ B2）。无 gauge fixing 时 operator 有 zero mode（pure gauge $\partial_\nu\alpha$），不可逆；gauge-fixing term $-\frac1{2\xi}(\partial\cdot A)^2$ 故意破坏 gauge invariance 以使其可逆。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-4|Theorem §C13.22.4]], [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c6-6-2|Def. §C6.6.2]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-2|Theorem §C13.23.2]]
>
> ![[ph-qft-c8a-21-1.svg|500]]
> *固定 $k$ 时 $\tilde A(k)$ 的空间分成 pure-gauge 方向（沿 $k_\mu$）与和 $k$ 正交的三维子空间。(a) Maxwell operator 在 pure-gauge 方向的 eigenvalue 为 0（zero mode），所以没有 inverse；(b) gauge fixing 给这个方向 eigenvalue $ik^2/\xi$，operator 可逆。图中 eigenvalue 用 vault 的 $\tilde D_F^{-1}$ 归一化（→ B2）；HW13 的 operator 只差一个整体常数因子。*

> [!theorem] 公式
> - EL：$\partial_\mu\dfrac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}-\dfrac{\partial\mathcal L}{\partial\phi_a}=0$，每个独立场一条。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-4|Theorem §C2.2.4]]
> - 对 four-vector 求导：$\frac{\partial(a_\nu a^\nu)}{\partial a^\mu}=2a_\mu$，$\frac{\partial(b_\nu a^\nu)}{\partial a^\mu}=b_\mu$。[[§C1.6 Calculus with Indices#^thm-c1-6-4|Theorem §C1.6.4]]
> - **Kinetic 导数**（先改 dummy）：
>   - $\frac12\partial_\nu\phi\partial^\nu\phi\to\partial^\mu\phi$；$\partial_\nu\phi\partial^\nu\phi$（无 $\frac12$）$\to2\partial^\mu\phi$
>   - $\frac{\partial(\partial\phi^{\ast}\cdot\partial\phi)}{\partial(\partial_\mu\phi^{\ast})}=\partial^\mu\phi$（无 2）
>   - $h(\phi)(\partial\phi)^2\to2h(\phi)\partial^\mu\phi$。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^cau-c2-2-3|§C2.2, Caution: Rename the dummy index before differentiating]], [[§C1.6 Calculus with Indices#^thm-c1-6-4|Theorem §C1.6.4]]
> - **Potential 导数：**
>   - $\frac{\partial}{\partial\phi}\frac{\lambda}{n!}\phi^n=\frac{\lambda}{(n-1)!}\phi^{n-1}$
>   - $\frac{\partial V(\phi^{\ast}\phi)}{\partial\phi^{\ast}}=V'\phi$（$V'\equiv dV/d(\phi^{\ast}\phi)$，chain rule）
>   - $\frac{\partial(\phi^{\ast}\phi)^2}{\partial\phi^{\ast}}=2(\phi^{\ast}\phi)\phi$；$\frac{\partial\phi_A^2}{\partial\phi_A}=2\phi_A$。
> - **Vector：**
>   - $\frac{\partial F_{\alpha\beta}}{\partial(\partial_\mu A_\nu)}=\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha$，$\frac{\partial(F_{\alpha\beta}F^{\alpha\beta})}{\partial(\partial_\mu A_\nu)}=4F^{\mu\nu}$ ⇒ **$\frac{\partial(-\frac14F^2)}{\partial(\partial_\mu A_\nu)}=-F^{\mu\nu}$**
>   - $$\frac{\partial}{\partial(\partial_\mu A_\nu)}\big[-\frac1{2\xi}(\partial_\rho A^\rho)^2\big]=-\frac1\xi g^{\mu\nu}\partial_\rho A^\rho$$
>   - $\frac{\partial(\pm J_\mu A^\mu)}{\partial A_\nu}=\pm J^\nu$。[[§C1.6 Calculus with Indices#^thm-c1-6-5|Theorem §C1.6.5]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-3|Theorem §C13.22.3]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-2|Theorem §C13.23.2]]
> - **Source 符号决定 Maxwell 的符号：**$+J_\mu A^\mu$（HW13）⇒ $\partial_\mu F^{\mu\nu}=-J^\nu$；$-J^\mu A_\mu$（vault §C1.8、PS、QED）⇒ $\partial_\mu F^{\mu\nu}=+J^\nu$。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^cau-c13-22-1|§C13.22, Caution: The conventions of Problem Set 13 and those of the vector-field chapter]]
> - $\partial_\mu F^{\mu\nu}=\partial^2A^\nu-\partial^\nu\partial_\mu A^\mu$。
> - HW13 约定（$+J_\mu A^\mu$）：$(\partial^2)_{\mu\nu}A^\nu=J_\mu$，$(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+\partial_\mu\partial_\nu$
>   - gauge-fixed $(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$
>   - Feynman gauge $\xi=1$：$-g_{\mu\nu}\partial^2$（每个分量一个 massless KG）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-4|Theorem §C13.22.4]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-2|Theorem §C13.23.2]]
> - Maxwell 三维形式：$F^{0i}=-E^i$，$F^{ij}=-\epsilon_{ijk}B^k$
>   - $\partial_\mu F^{\mu\nu}=0$ 的 $\nu=0$ 是 Gauss $\nabla\cdot\mathbf E=0$，$\nu=j$ 是 $\nabla\times\mathbf B=\partial_t\mathbf E$；另两条是 Bianchi identity
>   - $F_{\mu\nu}F^{\mu\nu}=2(\mathbf B^2-\mathbf E^2)$。[[§C1.8 Relativistic Electrodynamics in Index Form#^def-c1-8-2|Def. §C1.8.2]], [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^ex-c2-2-3|Example §C2.2.3]]
> - Dirac $\mathcal L=\bar\psi(i\slashed\partial-m)\psi$：vary $\bar\psi$ ⇒ $(i\slashed\partial-m)\psi=0$；vary $\psi$ ⇒ $i\partial_\mu\bar\psi\gamma^\mu+m\bar\psi=0$。[[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-6|Theorem §C7.7.6]]
> - **$\pi$：**
>   - real（有 $\frac12$）$\pi=\dot\phi$；无 $\frac12$ $\pi=2\dot\phi$
>   - complex $\pi\equiv\pi_\phi=\dot\phi^{\ast}$，$\pi^{\ast}\equiv\pi_{\phi^{\ast}}=\dot\phi$
>   - Dirac $\pi_\psi=i\psi^\dagger$，$\pi_{\bar\psi}=0$。[[§C2.4 Hamiltonian Field Theory#^def-c2-4-1|Def. §C2.4.1]], [[§C2.4 Hamiltonian Field Theory#^cau-c2-4-1|§C2.4, Caution: What the conjugate momentum is not]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-1|Theorem §C7.9.1]]
> - **$\mathcal H$：**
>   - real $\frac12\pi^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2+V$
>   - complex $\pi^{\ast}\pi+\nabla\phi^{\ast}\cdot\nabla\phi+m^2\phi^{\ast}\phi+V$
>   - 无 $\frac12$ 的两标量 $\frac14\pi_1^2+\frac14\pi_2^2+(\nabla\phi_1)^2+(\nabla\phi_2)^2+\dots$
>   - Dirac $\bar\psi(-i\gamma^j\partial_j+m)\psi$。[[§C2.4 Hamiltonian Field Theory#^thm-c2-4-2|Theorem §C2.4.2]], [[§C2.4 Hamiltonian Field Theory#^thm-c2-4-3|Theorem §C2.4.3]], [[§C2.4 Hamiltonian Field Theory#^rem-c2-4-2|§C2.4, Remark: Several fields, and a non-canonical normalization]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-2|Theorem §C7.9.2]]
> - **Dimensions：**
>   - $[\mathcal L]=4$，$[\phi]=[A_\mu]=1$，$[\psi]=\frac32$
>   - $[g_n]=4-n$ for $g_n\phi^n$（$d$ 维 $d-n\frac{d-2}2$）
>   - $[m^2]=2$，$[\mu]=1$（$\mu\phi^3$），$[\lambda]=0$（$\lambda\phi^4$，$\lambda(\phi^{\ast}\phi)^2$）
>   - Yukawa $g\phi\bar\psi\psi$：0，QED $e$：0，Fermi $G(\bar\psi\psi)^2$：$-2$
>   - EFT 生成的 $g^2/M^2$：$2[g]-2$。[[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]], [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-3|Theorem §C2.3.3]], [[§C2.3 Mass Dimension, Locality and Power Counting#^ex-c2-3-2|Example §C2.3.2]]

> [!model] 步骤
> **(i) EOM。**
> 1. 列出独立场（complex：$\phi,\phi^{\ast}$；Dirac：$\psi,\bar\psi$；vector：$A_\nu$）。
> 2. 每个场：$\partial\mathcal L/\partial(\partial_\mu\phi_a)$（先把 $\mathcal L$ 里的 dummy 改成别的字母；平方给 2，混合积 $\partial\phi^{\ast}\cdot\partial\phi$ 给 1）。
> 3. 取 $\partial_\mu$，对依赖场的 prefactor 用 product rule + chain rule（$\partial_\mu e^{-2\tau}=-2e^{-2\tau}\partial_\mu\tau$）。
> 4. $\partial\mathcal L/\partial\phi_a$（$-\frac\lambda{3!}\phi^3\to-\frac\lambda2\phi^2$）。
> 5. 代入 $\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}=\frac{\partial\mathcal L}{\partial\phi}$，除掉非零 prefactor，写成标准形 $(\partial^2+m^2)\phi=-\partial V/\partial\phi^{\ast}$。
> 6. Vector：展开 $\partial_\mu F^{\mu\nu}=\partial^2A^\nu-\partial^\nu\partial\cdot A$，降 free index、改名，按题目要求的 "$=J_\mu$" 定 operator 的整体符号。
>
> **(ii) $\pi$ 与 $\mathcal H$。**
> 1. 拆时空：$\partial_\mu\phi\partial^\mu\phi=\dot\phi^2-(\nabla\phi)^2$，$\partial_\mu\phi^{\ast}\partial^\mu\phi=\dot\phi^{\ast}\dot\phi-\nabla\phi^{\ast}\cdot\nabla\phi$。
> 2. $\pi_a=\partial\mathcal L/\partial\dot\phi_a$。
> 3. $\mathcal H=\sum_a\pi_a\dot\phi_a-\mathcal L$（complex：$\pi\dot\phi+\pi^{\ast}\dot\phi^{\ast}-\mathcal L$）。
> 4. 消去所有 velocity（complex：$\dot\phi=\pi^{\ast}$，$\dot\phi^{\ast}=\pi$；无 $\frac12$：$\dot\phi=\pi/2$）。
> 5. 可选检查：$\dot\phi_a=\partial\mathcal H/\partial\pi_a$。
>
> **(iii) Mass dimension。**
> 1. $[\mathcal L]=4$。
> 2. 由 kinetic term 定场的 dimension（exponent 里的场 dimensionless，prefactor 吸收）。
> 3. 每项总 dimension = 4 ⇒ coupling dimension 用减法。
> 4. 按题目格式写 $M^\alpha$（写 $M^0$，不只写 "dimensionless"）；需要时给分类。

> [!derivation] 推导
>
> ![[ph-qft-c1-9-1.svg|380]]
> *Action principle 的设定：action 在 spacetime 区域 $R$ 上积分；variation $\delta\phi=\varepsilon\eta$ 的 support（阴影）在 $R$ 内部，所以 product rule 产生的边界项为 0。若 $\delta\phi$ 在 $t_2$ 不为 0，会留下 surface term $\int d^3x\,\pi\,\delta\phi$。*
>
> - **EL equation。** $$\delta S=\int d^4x\big[\frac{\partial\mathcal L}{\partial\phi}\delta\phi+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\mu\delta\phi\big]$$（chain rule；$\delta$ 与 $\partial_\mu$ commute）
>   $$=\int d^4x\big[\frac{\partial\mathcal L}{\partial\phi}-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\big]\delta\phi+\int d^4x\,\partial_\mu\big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\delta\phi\big)$$（product rule）
>   第二项是边界项 $=0$（$\delta\phi$ 在边界为 0）；$\delta\phi$ 任意 ⇒ 方括号 $=0$。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-4|Theorem §C2.2.4]]
> - **Kinetic 导数的 2。** $\frac12\partial_\nu\phi\partial^\nu\phi=\frac12g^{\nu\rho}\partial_\nu\phi\partial_\rho\phi$ ⇒ $\frac{\partial}{\partial(\partial_\mu\phi)}=\frac12g^{\nu\rho}(\delta^\mu_\nu\partial_\rho\phi+\partial_\nu\phi\delta^\mu_\rho)=\partial^\mu\phi$（两个因子都响应）。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^cau-c2-2-3|§C2.2, Caution: Rename the dummy index before differentiating]]
> - **Maxwell 的 $-F^{\mu\nu}$（HW13 P1(a) 的路线）。** $\frac{\partial(F_{\alpha\beta}F^{\alpha\beta})}{\partial F_{\rho\sigma}}=2F^{\rho\sigma}$（两个因子，metric 常数）
>   $$\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}=-\frac14\cdot2F^{\alpha\beta}(\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha)=-\frac12(F^{\mu\nu}-F^{\nu\mu})=-F^{\mu\nu}$$（antisymmetry）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-3|Theorem §C13.22.3]]
> - **HW13 P1(a) 的 operator。** EL：$\partial_\mu(-F^{\mu\nu})-J^\nu=0$ ⇒ $\partial_\mu F^{\mu\nu}=-J^\nu$
>   $$\partial_\mu F^{\mu\nu}=\partial_\mu\partial^\mu A^\nu-\partial_\mu\partial^\nu A^\mu=\partial^2A^\nu-\partial^\nu(\partial_\mu A^\mu)$$（展开 $F$）
>   ⇒ $\partial^2A^\nu-\partial^\nu\partial_\mu A^\mu=-J^\nu$；降 $\nu$、改名、乘 $-1$：$-\partial^2A_\mu+\partial_\mu\partial_\nu A^\nu=J_\mu$
>   ⇒ $(-g_{\mu\nu}\partial^2+\partial_\mu\partial_\nu)A^\nu=J_\mu$（$A_\mu=g_{\mu\nu}A^\nu$）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-4|Theorem §C13.22.4]]
>   加 $-\frac1{2\xi}(\partial\cdot A)^2$：EL 多出 $\partial_\mu(-\frac1\xi g^{\mu\nu}\partial\cdot A)=-\frac1\xi\partial^\nu\partial\cdot A$
>   ⇒ $\partial^2A^\nu-(1-\frac1\xi)\partial^\nu\partial\cdot A=-J^\nu$ ⇒ $(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$。[[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-2|Theorem §C13.23.2]]
> - **Dilaton（HW2 P1）。** $\frac{\partial\mathcal L}{\partial(\partial_\mu\tau)}=-2f^2e^{-2\tau}\partial^\mu\tau$（平方给 2）
>   $$\partial_\mu(\cdot)=4f^2e^{-2\tau}(\partial\tau)^2-2f^2e^{-2\tau}\Box\tau$$（product rule，$\partial_\mu e^{-2\tau}=-2e^{-2\tau}\partial_\mu\tau$）
>   $\frac{\partial\mathcal L}{\partial\tau}=+2f^2e^{-2\tau}(\partial\tau)^2$
>   相等 ⇒ $2f^2e^{-2\tau}[(\partial\tau)^2-\Box\tau]=0$ ⇒ $\Box\tau=(\partial\tau)^2$。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^ex-c2-2-1|Example §C2.2.1]]
> - **Complex scalar $\pi$、$\mathcal H$、EOM。** $\mathcal L=\dot\phi^{\ast}\dot\phi-\nabla\phi^{\ast}\cdot\nabla\phi-m^2\phi^{\ast}\phi-V(\phi^{\ast}\phi)$（拆时空）
>   $\pi=\partial\mathcal L/\partial\dot\phi=\dot\phi^{\ast}$，$\pi^{\ast}=\dot\phi$（$\phi,\phi^{\ast}$ 独立）
>   $$\mathcal H=\pi\dot\phi+\pi^{\ast}\dot\phi^{\ast}-\mathcal L=\pi^{\ast}\pi+\nabla\phi^{\ast}\cdot\nabla\phi+m^2\phi^{\ast}\phi+V$$（$\dot\phi^{\ast}\dot\phi=\pi\pi^{\ast}$）
>   EL for $\phi^{\ast}$：$\partial^2\phi+m^2\phi+V'\phi=0$；$V=\lambda(\phi^{\ast}\phi)^2$：$V'=2\lambda\phi^{\ast}\phi$。[[§C2.4 Hamiltonian Field Theory#^thm-c2-4-3|Theorem §C2.4.3]]
> - **Maxwell 三维形式。** $\partial_\mu F^{\mu\nu}=\partial_0F^{0\nu}+\partial_iF^{i\nu}$（plain sum）
>   $\nu=0$：$F^{00}=0$，$\partial_iF^{i0}=\partial_iE^i=\nabla\cdot\mathbf E=0$
>   $\nu=j$：$$\partial_0F^{0j}+\partial_iF^{ij}=-\partial_tE^j-\epsilon^{ijk}\partial_iB^k=-\partial_tE^j+(\nabla\times\mathbf B)^j=0$$（$(\nabla\times\mathbf B)^j=\epsilon^{jik}\partial_iB^k$）。[[§C2.2 The Action Principle and the Euler–Lagrange Equations#^ex-c2-2-3|Example §C2.2.3]]
> - **$F^2=2(\mathbf B^2-\mathbf E^2)$。** $$F_{\rho\sigma}F^{\rho\sigma}=2F_{0i}F^{0i}+F_{ij}F^{ij}=-2\mathbf E^2+\epsilon_{ijk}\epsilon_{ijl}B^kB^l=-2\mathbf E^2+2\mathbf B^2$$（$F_{0i}=-F^{0i}$，$F_{ij}=F^{ij}$，$\epsilon_{ijk}\epsilon_{ijl}=2\delta_{kl}$）。

> [!example] HW 实例
> - **HW2 P1（dilaton $\mathcal L=-f^2e^{-2\tau}(\partial\tau)^2$）。**
>   - (a) $\tau$ 在 exponent 里 ⇒ $[\tau]=0$；$[\mathcal L]=4$、$[(\partial\tau)^2]=2$ ⇒ $[f]=1$。
>   - (b) 见推导：$\Box\tau=+(\partial\tau)^2$。
> - **HW2 P2（两标量、无 $\frac12$：$(\partial\phi_1)^2+(\partial\phi_2)^2-m^2\phi_1^2-\mu\phi_1\phi_2^2-\lambda\phi_1^2\phi_2^2$）。**
>   - (a) $\partial\mathcal L/\partial(\partial_\mu\phi_i)=2\partial^\mu\phi_i$ ⇒ $\Box\phi_1=-m^2\phi_1-\frac12\mu\phi_2^2-\lambda\phi_1\phi_2^2$，$\Box\phi_2=-\mu\phi_1\phi_2-\lambda\phi_1^2\phi_2$（官方保留 $2\Box\phi_1=\dots$）。
>   - (b) $\pi_i=2\dot\phi_i$。
>   - (c) $\mathcal H=\frac14\pi_1^2+\frac14\pi_2^2+(\nabla\phi_1)^2+(\nabla\phi_2)^2+m^2\phi_1^2+\mu\phi_1\phi_2^2+\lambda\phi_1^2\phi_2^2$。
>   - (d) $[\phi_i]=1$ ⇒ $[m^2]=2$，$[\mu]=1$，$[\lambda]=0$。
> - **HW2 P3(a)–(b)（complex $\partial\phi^{\ast}\partial\phi-m^2\phi^{\ast}\phi-V(\phi^{\ast}\phi)$）。**
>   - $\phi,\phi^{\ast}$ 独立；$\partial\mathcal L/\partial(\partial_\mu\phi^{\ast})=\partial^\mu\phi$（无 2）；vary $\phi^{\ast}$：$(\Box+m^2)\phi=-V'(\phi^{\ast}\phi)\phi$
>   - $\pi=\dot\phi^{\ast}$，$\pi^{\ast}=\dot\phi$，$\mathcal H=\pi^{\ast}\pi+\nabla\phi^{\ast}\cdot\nabla\phi+m^2\phi^{\ast}\phi+V$。（(c)–(d) → A3。）
> - **HW2 P4(a)–(b)（Maxwell，PS Problem 2.1）。**
>   - $\partial F_{\alpha\beta}/\partial(\partial_\mu A_\nu)=\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha$ ⇒ $\partial\mathcal L/\partial(\partial_\mu A_\nu)=-F^{\mu\nu}$，$\partial_\mu F^{\mu\nu}=0$
>   - 三维：Gauss + Ampère–Maxwell（用 $E^i=-F^{0i}$，$\epsilon^{ijk}B^k=-F^{ij}$）。（(c)–(e) → A3。）
> - **HW3 P2(a)。** 题目警告："with the Lagrangian above, $\pi=\partial\mathcal L/\partial\dot\phi$ is $\dot\phi^{\ast}$, not $\dot\phi$"；canonical commutators → B1。
> - **HW7 P1(a)–(b)（short response）。**
>   - (a) $[\phi]=M^1$，$[\psi]=M^{3/2}$，$[g]=M^0$ for $g\phi\bar\psi\psi$（user 用 mass term 定 dimension，官方用 kinetic term）。
>   - (b) $\frac12(\partial\phi)^2-\frac12m^2\phi^2-\frac\lambda{3!}\phi^3$ ⇒ $(\partial_\mu\partial^\mu+m^2)\phi+\frac\lambda2\phi^2=0$（$3!$ 使导数留下 $\phi^2/2!$）。
> - **Midterm 2026 P2（$\partial\phi^{\ast}\partial\phi-m^2\phi^{\ast}\phi-\lambda(\phi^{\ast}\phi)^2$）。**
>   - (a) $[\phi]=M^1$，$[\lambda]=M^0$
>   - (b) vary $\phi^{\ast}$：$(\partial^2+m^2)\phi+2\lambda(\phi^{\ast}\phi)\phi=0$（user 两条都给，满分）
>   - (c) $\pi=\dot\phi^{\ast}$，$\pi^{\ast}=\dot\phi$，$\mathcal H=\pi^{\ast}\pi+\nabla\phi^{\ast}\cdot\nabla\phi+m^2\phi^{\ast}\phi+\lambda(\phi^{\ast}\phi)^2$。
> - **★HW12 P3(a)（$\mathcal L=\sum_i\frac12(\partial\phi_i)^2-\frac12m^2(\phi_A^2+\phi_B^2)-\frac12M^2\phi_C^2-g\phi_C(\phi_A^2+\phi_B^2)$）。**
>   - 每个场 $\partial\mathcal L/\partial(\partial_\mu\phi_i)=\partial^\mu\phi_i$
>   - $\partial\mathcal L/\partial\phi_A=-m^2\phi_A-2g\phi_C\phi_A$，$\partial\mathcal L/\partial\phi_C=-M^2\phi_C-g(\phi_A^2+\phi_B^2)$ ⇒
>   - $(\partial^2+m^2)\phi_A=-2g\phi_C\phi_A$，$(\partial^2+m^2)\phi_B=-2g\phi_C\phi_B$，$(\partial^2+M^2)\phi_C=-g(\phi_A^2+\phi_B^2)$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-2|Theorem §C11.12.2]]
> - **★HW12 P3(f)（mass dimension 部分）。**
>   - $[\mathcal L]=4$，kinetic ⇒ $[\phi]=1$；$\frac12M^2\phi_C^2$ ⇒ $[M]=1$；$g\phi_C\phi_A^2$ ⇒ $[g]+3=4$，$[g]=1$
>   - ⇒ matched $\lambda_A=\lambda_B=\frac{g^2}{2M^2}$，$\lambda=\frac{g^2}{M^2}$ 有 $[\lambda_i]=2[g]-2[M]=0$，与 quartic term 要求的 $[\lambda_i]+4[\phi]=4$ 一致。（matching 本身 → E4；SO(2) 部分 → A3。）
> - **★HW13 P1(a)（$S=\int(-\frac14F^2+J_\mu A^\mu)$）。** 见推导：$\partial\mathcal L/\partial(\partial_\mu A_\nu)=-F^{\mu\nu}$，$\partial\mathcal L/\partial A_\nu=J^\nu$ ⇒ $\partial_\mu F^{\mu\nu}=-J^\nu$ ⇒ $(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+\partial_\mu\partial_\nu$。
> - **★HW13 P1(e)（operator 部分）。**
>   - $\frac{\partial(\partial_\rho A^\rho)}{\partial(\partial_\mu A_\nu)}=g^{\mu\nu}$ ⇒ $\partial\mathcal L/\partial(\partial_\mu A_\nu)=-F^{\mu\nu}-\frac1\xi g^{\mu\nu}\partial_\rho A^\rho$ ⇒ $(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$。
>   - Fourier、null vector、inversion（P1(c),(d),(f),(g)）→ B2。

> [!caution] 易错点
> - "The EOM for $\phi$" 来自 vary $\phi^{\ast}$（不确定就两条都写）。
> - 符号：$\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}=\frac{\partial\mathcal L}{\partial\phi}$，所以 $-\frac\lambda{3!}\phi^3$ 给 $+\frac\lambda2\phi^2$ 移到左边。
> - 无 $\frac12$ 的 kinetic term ⇒ 整体多一个 2（$2\Box\phi_1=\dots$），$\pi=2\dot\phi$，$\mathcal H\ni\frac14\pi^2$。
> - $F_{\alpha\beta}F^{\alpha\beta}$ 对 $\partial_\mu A_\nu$ 的导数是 $4F^{\mu\nu}$（两个 $F$ × antisymmetry），乘 $-\frac14$ 得 $-F^{\mu\nu}$。
> - Gauge-fixing 平方求导给 2：$-\frac1{2\xi}\cdot2(\partial\cdot A)g^{\mu\nu}$。
> - Source 符号：$+J\cdot A$ ⇒ $\partial F=-J$（HW13）；$-J\cdot A$ ⇒ $\partial F=+J$（PS、QED）。
> - Operator 的整体符号由题目的 "$=J_\mu$" 定；空间分量 $-g_{ii}\partial^2=+\partial^2$，对应 scalar 的 $(\partial^2+m^2)$。
> - $\mathcal H$ 里所有 potential 项对 $\mathcal L$ 反号，gradient 项为 $+$；$\mathcal H$ 必须用 $\pi$ 表示，不能留 $\dot\phi$。
> - $\pi_\phi=\dot\phi^{\ast}$，不是 $\dot\phi$。
> - $[\psi]=\frac32$，不是 1。SOL2 的 "$[\lambda]=1$" 是 multiplicative 记号（= $M^0$）；考试写 $M^0$。
> - Dilaton：$\partial_\mu$ 打到 $e^{-2\tau}$ 上的 product rule 不能漏（题目的重点）；最后除以 $f^2e^{-2\tau}\neq0$。

> [!remark] 自检
> - Free limit 回到 KG / Maxwell / Dirac。
> - 结果每一项 mass dimension 相同：$(\partial^2+m^2)\phi+\frac\lambda2\phi^2=0$ 里 $[\partial^2\phi]=3=[\lambda]+2$ ⇒ $[\lambda]=1$，与 $\frac\lambda{3!}\phi^3$ 的 $[g_3]=4-3$ 一致。
> - $\phi^{\ast}$ 的方程是 $\phi$ 方程的 complex conjugate。
> - $\dot\phi_a=\partial\mathcal H/\partial\pi_a$ 返回 velocity。
> - Vector operator：作用在 $k_\nu$ 型 pure gauge 上（无 gauge fixing）给 0（→ B2 的 null vector）；$\xi=1$ 时对角。
> - $[\mathcal L]=4$ 逐项检查；matched EFT coupling 的 dimension $=2[g]-2[M]$。

> [!abstract] PS 对照
> - EL (2.3) p. 16；$\pi$、$\mathcal H$ (2.4)–(2.5) p. 16；complex scalar：Problem 2.2 p. 33；Maxwell：Problem 2.1 p. 33；Dirac $\pi=i\psi^\dagger$ p. 52（$h_D$ (3.85)）。
> - Dimension counting：§4.1 pp. 79–81。
> - Gauge-fixed $\mathcal L$：(9.56) p. 296。
> - Course vs PS：PS（QED）source 是 $-J^\mu A_\mu$，HW13 是 $+J_\mu A^\mu$；PS 的 kernel $(-k^2g_{\mu\nu}+k_\mu k_\nu)$ 是 HW13 operator 的 symbol 的负号，propagator 相同（→ B2）。
>
> ---

### A3 Symmetries & Noether
*覆盖：Lectures 3, 8, 18 · HW2 P3(c)–(d), P4(c)–(e), HW5 P4, HW6 P5, ★HW12 P3(b),(c),(f)（SO(2) 部分）, ★HW13 P1(b) · midterm 2017 P1, P3 · PS (2.9)–(2.17) pp. 17–19, (3.73)–(3.76) pp. 50–51, (3.104)–(3.105) p. 58, (4.6)–(4.7) p. 78, Problem 2.1 p. 33 · pre-midterm（含 post-midterm 用法）*

> [!principle] 这块解决什么题
> - "Show that $\mathcal L$ is invariant under … (without use of the equations of motion)"；"which term breaks the symmetry"；"give the finite transformation"（HW12 P3(b)，HW6 P5(a)–(c)）。
> - "Compute the Noether current and show it is conserved, by explicit use of the equations of motion"（HW12 P3(c)，HW2 P3(d)，2017 P3）。
> - "Find $T^{\mu\nu}$ / show $T_{\mu\nu}$ is conserved / write $\mathbf P$"（HW2 P4(c)，HW5 P4 = 2017 P1）；"improve $T^{\mu\nu}$ to a symmetric tensor"（HW2 P4(d)–(e)）。
> - "Show the action is gauge invariant if $\partial_\mu J^\mu=0$"；"why must the current coupled to $A_\mu$ be conserved"（HW13 P1(b)）。
> - "Does $\mathcal L_{\rm eff}$ have the SO(2) symmetry?"（HW12 P3(f)）。
> - Light version："$\bar\psi\to$? under $\psi\to e^{i\alpha\gamma^5}\psi$" → $\bar\psi e^{i\alpha\gamma^5}$；"$\partial_\mu(\bar\psi\gamma^\mu\gamma^5\psi)=$?" → $2im\bar\psi\gamma^5\psi$；"Noether current of the rotation of two real scalars" → $\phi_B\partial^\mu\phi_A-\phi_A\partial^\mu\phi_B$。

> [!definition] 概念
> - **Continuous transformation、parameter、generator。** 一族变换 $\phi_i\to\phi'_i$，由 real parameter $\alpha^a$ 标记，$\alpha=0$ 是 identity。Parameter 是 infinitesimal（只用一阶）且 global（常数）。Generator $\Delta_a\phi_i\equiv\partial\phi'_i(x)/\partial\alpha^a|_{\alpha=0}$（同一点 $x$ 比较），symmetry variation $\delta\phi_i=\alpha^a\Delta_a\phi_i$ 带 parameter，$\Delta$ 不带。[[§C2.5 Noether's Theorem#^def-c2-5-2|Def. §C2.5.2]], [[§C2.5 Noether's Theorem#^def-c2-5-3|Def. §C2.5.3]], [[§C2.5 Noether's Theorem#^def-c2-5-4|Def. §C2.5.4]]
> - **Invariance test（off shell）。** $\delta\mathcal L$ 两条路线：直接代入变换后的场取一阶，或 chain rule $\delta\mathcal L=\alpha\sum_i[\frac{\partial\mathcal L}{\partial\phi_i}\Delta\phi_i+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\partial_\mu\Delta\phi_i]$；都不用 EOM。求和遍历所有独立变量（$\phi$ 与 $\phi^{\ast}$ 分开，$\Delta\phi^{\ast}=(\Delta\phi)^{\ast}$）。只有 constant $\alpha$ 才与 $\partial_\mu$ commute。[[§C2.5 Noether's Theorem#^thm-c2-5-2|Theorem §C2.5.2]]
> - **三种结果。**
>   - (i) $\delta\mathcal L=0$：$\mathcal L$ invariant，取 $\mathcal J=0$
>   - (ii) $\delta\mathcal L=\alpha\partial_\mu\mathcal J^\mu$：symmetry of the action（$\mathcal L$ 变、$S$ 不变，EOM 不变），$\mathcal J$ 由此式定义（translations：$\mathcal J^\mu{}_\nu=\delta^\mu_\nu\mathcal L$）
>   - (iii) $\delta\mathcal L=\alpha X$，$X$ 不是 divergence：不是 symmetry（$m\bar\psi\psi$ 之于 chiral，$m^2\phi^2$ 之于 shift）。
>   - 漏掉 (ii) 的 $\mathcal J$ 会伪造出 (iii)。[[§C2.5 Noether's Theorem#^def-c2-5-5|Def. §C2.5.5]], [[§C2.5 Noether's Theorem#^rem-c2-5-10|§C2.5, Remark: The three outcomes of the test and their currents]]
> - **Noether's theorem。** Symmetry ⇒ current $$j^\mu=\sum_i\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\Delta\phi_i-\mathcal J^\mu$$off shell 满足 $\partial_\mu j^\mu=-\sum_i[\text{EL}_i]\Delta\phi_i$，所以 on shell 守恒：一个 parameter 一个 current（不是一个场一个）。Broken（结果 (iii)）：on shell $\partial_\mu j^\mu=X$。[[§C2.5 Noether's Theorem#^thm-c2-5-4|Theorem §C2.5.4]], [[§C2.5 Noether's Theorem#^thm-c2-5-5|Theorem §C2.5.5]]
>
> ![[ph-qft-c1-11-1.svg|520]]
> *Noether 的流程，箭头上写这一步需要什么：到 current 为止都是 $\mathcal L$ 上的代数（off shell）；只有 conservation 这一步用 EOM（橙），charge 守恒再用边界条件。第 3 步的 test 对应上面的三种结果：$\delta\mathcal L=0$、total divergence（读出 $\mathcal J$）、都不是（虚线，no symmetry）。*
>
> - **Charge。** $Q=\int d^3x\,j^0$；$\partial_\mu j^\mu=0$ 就是 continuity equation，$dQ_V/dt=-\oint\mathbf j\cdot d\mathbf S$，场在无穷远衰减够快时 $Q$ 守恒。量子化后 charge 是 operator，generate 这个变换（→ B1）。[[§C2.6 Conserved Charges and Internal Symmetries#^def-c2-6-2|Def. §C2.6.2]], [[§C2.6 Conserved Charges and Internal Symmetries#^thm-c2-6-1|Theorem §C2.6.1]]
> - **Sign 与 normalization 是 convention。** $\alpha\to-\alpha$ 让 current 整体反号；乘常数也行。只有守恒是 physical。答题时写明 $\Delta\phi$ 的选择。[[§C2.6 Conserved Charges and Internal Symmetries#^cau-c2-6-3|§C2.6, Caution: Sign and normalization of the U(1) current]]
> - **Improvement term。** 对任意 antisymmetric $B^{\nu\mu}$，$\partial_\mu\partial_\nu B^{\nu\mu}\equiv0$，所以 $j'^\mu=j^\mu+\partial_\nu B^{\nu\mu}$ 同样守恒、charge 相同：Noether current 只确定到 improvement term。[[§C2.6 Conserved Charges and Internal Symmetries#^thm-c2-6-2|Theorem §C2.6.2]]
> - **Translations → energy–momentum tensor。** $x\to x-a$：$\Delta_\nu\phi=\partial_\nu\phi$，$\delta\mathcal L=a^\nu\partial_\nu\mathcal L=\partial_\mu(a^\mu\mathcal L)$（结果 (ii)）⇒ 四个 current $T^\mu{}_\nu$（$\mu$ = current index，$\nu$ = 哪个 translation，另有 field index）。$T^{00}=\mathcal H$，$P^\nu=\int d^3x\,T^{0\nu}$。Canonical $T^{\mu\nu}$ 不一定 symmetric（EM：也不 gauge invariant）；加 improvement 得 Belinfante（symmetric）tensor。[[§C2.7 Spacetime Symmetries꞉ Energy and Momentum#^def-c2-7-2|Def. §C2.7.2]], [[§C2.7 Spacetime Symmetries꞉ Energy and Momentum#^thm-c2-7-5|Theorem §C2.7.5]], [[§C2.7 Spacetime Symmetries꞉ Energy and Momentum#^thm-c2-7-6|Theorem §C2.7.6]], [[§C2.8 Lorentz Symmetry꞉ Angular Momentum and the Symmetric Tensor#^thm-c2-8-4|Theorem §C2.8.4]]
> - **Finite transformation。** Internal 变换 $\delta\vec\phi=\alpha T\vec\phi$（$T$ 是常数矩阵 generator），有限变换 $=\lim_N(1+\frac\alpha NT)^N=e^{\alpha T}$；first-order test 通过 ⇒ 整个 family 都是 symmetry。[[§C2.5 Noether's Theorem#^thm-c2-5-3|Theorem §C2.5.3]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|Theorem §C11.12.4]]
> - **Dirac 场的变换。** $\bar\psi=\psi^\dagger\gamma^0$ 的变换律由 $\psi$ 的推出，不能独立假设：vector phase $\psi\to e^{i\alpha}\psi$ ⇒ $\bar\psi\to e^{-i\alpha}\bar\psi$；chiral $\psi\to e^{i\alpha\gamma^5}\psi$ ⇒ $\bar\psi\to\bar\psi e^{+i\alpha\gamma^5}$（同号！），因此 mass term 不 invariant。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^ex-c7-9-1|Example §C7.9.1]]
> - **Gauge transformation（local）。** $A_\mu\to A_\mu+\partial_\mu\alpha(x)$，$\alpha$ 任意函数：$F_{\mu\nu}$ 不变；source 项变一个 total derivative 加 $(\partial_\mu J^\mu)\alpha$。所以 coupled to $A_\mu$ 的 current 必须守恒，$S$ 才 gauge invariant。QED 里 $\psi$ 也一起变时 $\mathcal L_{\rm QED}$ 本身 invariant。Gauge-fixing term 故意不 invariant。[[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c6-6-1|Def. §C6.6.1]], [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-3|Theorem §C6.6.3]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-5|Theorem §C13.22.5]], [[§C13.2 Gauge Invariance#^thm-c13-2-3|Theorem §C13.2.3]]

> [!theorem] 公式
> - Chain rule：$\delta\mathcal L=\alpha\sum_i\big[\frac{\partial\mathcal L}{\partial\phi_i}\Delta\phi_i+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\partial_\mu\Delta\phi_i\big]$。[[§C2.5 Noether's Theorem#^thm-c2-5-2|Theorem §C2.5.2]]
> - $j^\mu=\sum_i\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\Delta\phi_i-\mathcal J^\mu$；off shell $\partial_\mu j^\mu=-\sum_i\big[\frac{\partial\mathcal L}{\partial\phi_i}-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\big]\Delta\phi_i$；broken：on shell $\partial_\mu j^\mu=X$（$\mathcal J=0$ 时 $=\delta\mathcal L/\alpha$）。[[§C2.5 Noether's Theorem#^thm-c2-5-4|Theorem §C2.5.4]], [[§C2.5 Noether's Theorem#^thm-c2-5-5|Theorem §C2.5.5]]
> - $Q=\int d^3x\,j^0$。[[§C2.6 Conserved Charges and Internal Symmetries#^def-c2-6-2|Def. §C2.6.2]]
> - **U(1)**，$\Delta\phi=i\phi$，$\Delta\phi^{\ast}=-i\phi^{\ast}$：$j^\mu=i(\phi\partial^\mu\phi^{\ast}-\phi^{\ast}\partial^\mu\phi)$
>   - positive frequency $\phi=Ae^{-iEt+i\mathbf p\cdot\mathbf x}$ 有 $j^0=-2E|A|^2<0$
>   - PS-normalized $Q=\frac i2\int(\phi^{\ast}\pi^{\ast}-\pi\phi)=-\frac12\int j^0$（$\pi=\dot\phi^{\ast}$，$\pi^{\ast}=\dot\phi$）。[[§C2.6 Conserved Charges and Internal Symmetries#^thm-c2-6-3|Theorem §C2.6.3]], [[§C2.6 Conserved Charges and Internal Symmetries#^cau-c2-6-3|§C2.6, Caution: Sign and normalization of the U(1) current]]
> - **SO(2)**（HW12 P3：$\phi_A$、$\phi_B$ 等质量、等 coupling，$\phi_C$ 不动），$\Delta\phi_A=\phi_B$，$\Delta\phi_B=-\phi_A$：
>   - $T=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，$e^{\alpha T}=\cos\alpha\,\mathbb 1+\sin\alpha\,T$：
>   - $\phi_A\to\phi_A\cos\alpha+\phi_B\sin\alpha$，$\phi_B\to-\phi_A\sin\alpha+\phi_B\cos\alpha$
>   - $j^\mu=\phi_B\partial^\mu\phi_A-\phi_A\partial^\mu\phi_B$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|Theorem §C11.12.4]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-5|Theorem §C11.12.5]]
> - $X^2=-1$ ⇒ $e^{\alpha X}=\cos\alpha+X\sin\alpha$；$X^2=+1$ ⇒ $\cosh\alpha+X\sinh\alpha$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|Theorem §C11.12.4]]
> - SO(3)（2017 P3），$R=\exp(i\alpha_jT_j)$，$(T_i)_{jk}=-i\epsilon_{ijk}$ ⇒ $\delta\pi_j=\alpha_i\epsilon_{ijk}\pi_k$，$j^\mu_i=\epsilon_{ijk}(\partial^\mu\pi_j)\pi_k$。
> - Shift：massless $\Delta\phi=1$：$j^\mu=\partial^\mu\phi$；massive：$X=-m^2\phi$。[[§C2.6 Conserved Charges and Internal Symmetries#^ex-c2-6-1|Example §C2.6.1]]
> - **Dirac：**$\frac{\partial\mathcal L}{\partial(\partial_\mu\psi)}=i\bar\psi\gamma^\mu$，$\frac{\partial\mathcal L}{\partial(\partial_\mu\bar\psi)}=0$
>   - $\Delta\psi=i\psi$：$j^\mu=-\bar\psi\gamma^\mu\psi$
>   - chiral $\Delta\psi=i\gamma^5\psi$：$j^\mu_5=-\bar\psi\gamma^\mu\gamma^5\psi$，**$\partial_\mu j^\mu_5=-2im\bar\psi\gamma^5\psi$**
>   - （PS 形式 $\partial_\mu(\bar\psi\gamma^\mu\gamma^5\psi)=+2im\bar\psi\gamma^5\psi$）。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^ex-c7-9-1|Example §C7.9.1]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-4|Theorem §C7.9.4]]
> - $e^{i\alpha\gamma^5}=\cos\alpha+i\gamma^5\sin\alpha$；$e^{i\alpha\gamma^5}\gamma^\mu=\gamma^\mu e^{-i\alpha\gamma^5}$
>   - ⇒ $\bar\psi\gamma^\mu\psi$ chiral invariant
>   - $m\bar\psi\psi\to m(\cos2\alpha\,\bar\psi\psi+i\sin2\alpha\,\bar\psi\gamma^5\psi)$。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^ex-c7-9-1|Example §C7.9.1]]
> - Conjugate Dirac equation：$i\partial_\mu\bar\psi\gamma^\mu=-m\bar\psi$，即 $(\partial_\mu\bar\psi)\gamma^\mu=im\bar\psi$；$\gamma^\mu\partial_\mu\psi=-im\psi$。[[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-6|Theorem §C7.7.6]]
> - $$T^{\mu\nu}=\sum_a\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial^\nu\phi_a-g^{\mu\nu}\mathcal L$$
>   - $T^{00}=\mathcal H$（Hamiltonian density，$\pi_a=\partial\mathcal L/\partial\dot\phi_a$，→ A2），$T^{0i}=\sum_a\pi_a\partial^i\phi_a$
>   - $\mathbf P=-\int d^3x\sum_a\pi_a\nabla\phi_a$（complex：$-\int(\pi\nabla\phi+\pi^{\ast}\nabla\phi^{\ast})$）。[[§C2.7 Spacetime Symmetries꞉ Energy and Momentum#^def-c2-7-2|Def. §C2.7.2]], [[§C2.7 Spacetime Symmetries꞉ Energy and Momentum#^thm-c2-7-6|Theorem §C2.7.6]]
> - Dirac：$T^{\mu\nu}=i\bar\psi\gamma^\mu\partial^\nu\psi-g^{\mu\nu}\mathcal L$，on shell $\mathcal L=0$
>   - $\mathbf P=\int d^3x\,\psi^\dagger(-i\nabla)\psi$。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-5|Theorem §C7.9.5]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-6|Theorem §C7.9.6]]
> - EM：canonical $T^{\mu\nu}=-F^{\mu\lambda}\partial^\nu A_\lambda+\frac14g^{\mu\nu}F_{\rho\sigma}F^{\rho\sigma}$
>   - $K^{\lambda\mu\nu}=F^{\mu\lambda}A^\nu$ ⇒ $\hat T^{\mu\nu}=-F^{\mu\lambda}F^\nu{}_\lambda+\frac14g^{\mu\nu}F_{\rho\sigma}F^{\rho\sigma}$（on shell symmetric）
>   - $\hat T^{00}=\frac12(\mathbf E^2+\mathbf B^2)$，$\hat T^{0i}=(\mathbf E\times\mathbf B)^i$。[[§C2.8 Lorentz Symmetry꞉ Angular Momentum and the Symmetric Tensor#^ex-c2-8-2|Example §C2.8.2]]
> - Improvement：$j'^\mu=j^\mu+\partial_\nu B^{\nu\mu}$，$B^{\nu\mu}=-B^{\mu\nu}$。[[§C2.6 Conserved Charges and Internal Symmetries#^thm-c2-6-2|Theorem §C2.6.2]]
> - Gauge：$\delta(J_\mu A^\mu)=J^\mu\partial_\mu\alpha=\partial_\mu(J^\mu\alpha)-(\partial_\mu J^\mu)\alpha$；$\delta S=0$ iff $\partial_\mu J^\mu=0$（localized source）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-5|Theorem §C13.22.5]]
> - HW12 P3(f)：$$\delta\mathcal L^{\rm eff}_{\rm int}=\eta[(4\lambda_A-2\lambda)\phi_A^3\phi_B+(2\lambda-4\lambda_B)\phi_A\phi_B^3]$$为 0 iff $\lambda=2\lambda_A=2\lambda_B$ ⇒ $\mathcal L^{\rm eff}_{\rm int}=\frac{g^2}{2M^2}(\phi_A^2+\phi_B^2)^2$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-13|Theorem §C11.12.13]]
> - → B1：charge in ladder operators：
>   - Dirac $Q=\int{:}\psi^\dagger\psi{:}=\sum_s\int\frac{d^3p}{(2\pi)^3}(a^{s\dagger}a^s-b^{s\dagger}b^s)$
>   - complex scalar $Q_{\rm PS}=\frac12(N_a-N_b)$（$N_a=\int\frac{d^3p}{(2\pi)^3}a^\dagger_{\mathbf p}a_{\mathbf p}$，$N_b$ 同理，$a$ = particle，$b$ = antiparticle）
>   - Dirac $\mathbf P=\sum_s\int\frac{d^3p}{(2\pi)^3}\mathbf p(a^{s\dagger}a^s+b^{s\dagger}b^s)$。[[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-3|Theorem §C8.5.3]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-7|Theorem §C8.3.7]]

> [!model] 步骤
> **(i) Invariance 与 finite form。**
> 1. 写 $\delta\phi_i=\alpha\Delta\phi_i$（$\alpha$ 常数）；complex：$\Delta\phi^{\ast}=(\Delta\phi)^{\ast}$；Dirac：从 $\bar\psi'=(U\psi)^\dagger\gamma^0$ 推出 $\bar\psi$ 的律（$\gamma^0\gamma^5=-\gamma^5\gamma^0$）。
> 2. $\delta(\partial_\mu\phi)=\partial_\mu(\delta\phi)$。
> 3. $\delta\mathcal L$：代入或 chain rule，不用 EOM；配对相消（需要 equal masses、equal couplings）。
> 4. 判定三种结果，读出 $\mathcal J$。
> 5. 捷径：把 $\mathcal L$ 写成 invariant 组合（$\phi^{\ast}\phi$，$\phi_A^2+\phi_B^2$，$\vec\pi^{\,2}$）。
> 6. Finite：写成矩阵 $T$，算 $T^2$，按 $e^{\alpha T}$ 的 even/odd 级数求和。
>
> **(ii) Noether current 与守恒。**
> 1. $\Delta\phi_i$ 取自 (i)，每个被 parameter 移动的场都要算。
> 2. $j^\mu=\sum_i\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\Delta\phi_i-\mathcal J^\mu$（Dirac：只有 $\psi$ 项）。
> 3. 守恒：product rule 求 $\partial_\mu j^\mu$，交叉项（$\partial\phi\cdot\partial\phi$）因 $g$ symmetric 相消，剩下 $\partial^2\phi$ 用 EOM 代掉 → 0（或 $X$）。
> 4. $Q=\int d^3x\,j^0$；写明 sign/normalization。
>
> **(iii) $T^{\mu\nu}$。**
> 1. $\Delta_\nu\phi_a=\partial_\nu\phi_a$，$\mathcal J^\mu{}_\nu=\delta^\mu_\nu\mathcal L$。
> 2. $T^{\mu\nu}=\sum_a\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial^\nu\phi_a-g^{\mu\nu}\mathcal L$。
> 3. 守恒：on shell（Dirac 捷径：$\mathcal L=0$ on shell）。
> 4. $P^\nu=\int T^{0\nu}$；Dirac 用 $\bar\psi\gamma^0=\psi^\dagger$，$\partial^i=-\partial_i$。
> 5. 需要 symmetric：加 $\partial_\lambda K^{\lambda\mu\nu}$（$K$ 在 $\lambda\mu$ antisymmetric），用 EOM 化简。
>
> **(iv) Gauge invariance with a source。**
> 1. $F_{\mu\nu}$ 不变（$\partial_\mu\partial_\nu\alpha$ symmetric）。
> 2. $\delta(J_\mu A^\mu)=J^\mu\partial_\mu\alpha=\partial_\mu(J^\mu\alpha)-(\partial_\mu J^\mu)\alpha$。
> 3. 边界项因 source localized 为 0；第二项因 $\partial_\mu J^\mu=0$ 为 0 ⇒ $\delta S=0$（$\mathcal L$ 变了一个 total derivative）。

> [!derivation] 推导
> - **Noether identity。** Chain rule 结果改写：$$\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\mu\Delta\phi=\partial_\mu\big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\Delta\phi\big)-\big(\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\big)\Delta\phi$$（product rule）
>   ⇒ $$\delta\mathcal L/\alpha=\sum_i[\text{EL}_i]\Delta\phi_i+\partial_\mu\big(\sum_i\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\Delta\phi_i\big)$$
>   $\text{EL}_i\equiv\frac{\partial\mathcal L}{\partial\phi_i}-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}$
>   又 $\delta\mathcal L/\alpha=\partial_\mu\mathcal J^\mu$（symmetry 的定义）⇒ 相减：$\partial_\mu j^\mu=-\sum_i[\text{EL}_i]\Delta\phi_i$ ⇒ on shell $=0$。[[§C2.5 Noether's Theorem#^thm-c2-5-4|Theorem §C2.5.4]]
> - **U(1)（HW2 P3(c)–(d)）。** $\phi,\phi^{\ast}$ 成对出现 ⇒ $\delta\mathcal L=0$，$\mathcal J=0$
>   $j^\mu=\partial^\mu\phi^{\ast}(i\phi)+\partial^\mu\phi(-i\phi^{\ast})$（$\Delta\phi=i\phi$，$\Delta\phi^{\ast}=-i\phi^{\ast}$）
>   $\partial_\mu j^\mu=i(\phi\partial^2\phi^{\ast}-\phi^{\ast}\partial^2\phi)$（交叉项相消：$g$ symmetric）
>   $=i(m^2+V')(-\phi\phi^{\ast}+\phi^{\ast}\phi)=0$（EOM $\partial^2\phi=-(m^2+V')\phi$）。[[§C2.6 Conserved Charges and Internal Symmetries#^thm-c2-6-3|Theorem §C2.6.3]]
> - **SO(2) finite form（HW12 P3(b)）。** $T^2=-\mathbb 1$ ⇒ $T^{2n}=(-1)^n\mathbb 1$，$T^{2n+1}=(-1)^nT$
>   $$e^{\alpha T}=\sum_n\frac{(-1)^n\alpha^{2n}}{(2n)!}\mathbb 1+\sum_n\frac{(-1)^n\alpha^{2n+1}}{(2n+1)!}T=\cos\alpha\,\mathbb 1+\sin\alpha\,T=\begin{pmatrix}\cos\alpha&\sin\alpha\\-\sin\alpha&\cos\alpha\end{pmatrix}$$[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|Theorem §C11.12.4]]
>
> ![[ph-qft-rev-a3-2.svg|480]]
> *Chiral rotation $\psi\to e^{i\alpha\gamma^5}\psi$ 在 chiral basis 里（$\gamma^5=-1$ on $\psi_L$，$+1$ on $\psi_R$）：$\psi_L$、$\psi_R$ 得到相反的 phase。Kinetic term 各自只含 $\psi_L$ 或 $\psi_R$，phase 相消；mass term 连接 L 与 R，带 $e^{\pm2i\alpha}$。用 $\bar\psi\psi=\psi_L^\dagger\psi_R+\psi_R^\dagger\psi_L$、$\bar\psi\gamma^5\psi=\psi_L^\dagger\psi_R-\psi_R^\dagger\psi_L$，合起来正是下面的 $m(\cos2\alpha\,\bar\psi\psi+i\sin2\alpha\,\bar\psi\gamma^5\psi)$。*
>
> - **Chiral：$\bar\psi$ 的律。** $\bar\psi'=(e^{i\alpha\gamma^5}\psi)^\dagger\gamma^0=\psi^\dagger e^{-i\alpha\gamma^5}\gamma^0$（$\gamma^{5\dagger}=\gamma^5$）
>   $=\psi^\dagger\gamma^0e^{+i\alpha\gamma^5}$（$(\gamma^5)^n\gamma^0=(-1)^n\gamma^0(\gamma^5)^n$）$=\bar\psi e^{+i\alpha\gamma^5}$。
>   Mass term：$$m\bar\psi e^{i\alpha\gamma^5}e^{i\alpha\gamma^5}\psi=m\bar\psi e^{2i\alpha\gamma^5}\psi=m(\cos2\alpha\,\bar\psi\psi+i\sin2\alpha\,\bar\psi\gamma^5\psi)$$（$(\gamma^5)^2=1$）；一阶 $\delta(m\bar\psi\psi)=2i\alpha m\bar\psi\gamma^5\psi\neq0$。
>   Kinetic：$$\bar\psi e^{i\alpha\gamma^5}\gamma^\mu e^{i\alpha\gamma^5}\partial_\mu\psi=\bar\psi\gamma^\mu e^{-i\alpha\gamma^5}e^{i\alpha\gamma^5}\partial_\mu\psi$$（$\{\gamma^5,\gamma^\mu\}=0$）$=\bar\psi\gamma^\mu\partial_\mu\psi$。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^ex-c7-9-1|Example §C7.9.1]]
> - **Axial current 与 divergence（HW6 P5(d)–(e)）。** $$j^\mu_5=\frac{\partial\mathcal L}{\partial(\partial_\mu\psi)}\Delta\psi=(i\bar\psi\gamma^\mu)(i\gamma^5\psi)=-\bar\psi\gamma^\mu\gamma^5\psi$$
>   $\partial_\mu j^\mu_5=-(\partial_\mu\bar\psi)\gamma^\mu\gamma^5\psi-\bar\psi\gamma^\mu\gamma^5\partial_\mu\psi$（product rule）
>   $=-im\bar\psi\gamma^5\psi+\bar\psi\gamma^5\gamma^\mu\partial_\mu\psi$（conjugate Dirac eq.；$\gamma^\mu\gamma^5=-\gamma^5\gamma^\mu$）
>   $=-im\bar\psi\gamma^5\psi-im\bar\psi\gamma^5\psi=-2im\bar\psi\gamma^5\psi$（$\gamma^\mu\partial_\mu\psi=-im\psi$）。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-4|Theorem §C7.9.4]]
> - **Dirac $T_{\mu\nu}$ 守恒（HW5 P4(a) 官方路线）。** On shell $\mathcal L=\bar\psi(i\slashed\partial-m)\psi=0$ ⇒ $\partial_\nu\mathcal L=0$
>   $\partial_\mu T^{\mu\nu}=i(\partial_\mu\bar\psi)\gamma^\mu\partial^\nu\psi+i\bar\psi\gamma^\mu\partial_\mu\partial^\nu\psi$
>   $=i(im\bar\psi)\partial^\nu\psi+i\bar\psi\partial^\nu(-im\psi)=-m\bar\psi\partial^\nu\psi+m\bar\psi\partial^\nu\psi=0$。
>   $P^i=\int T^{0i}=\int i\bar\psi\gamma^0\partial^i\psi=\int i\psi^\dagger(-\partial_i)\psi$ ⇒ $\mathbf P=\int d^3x\,\psi^\dagger(-i\nabla)\psi$。[[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-5|Theorem §C7.9.5]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-6|Theorem §C7.9.6]]
> - **EM improvement（HW2 P4(d)）。** $K^{\lambda\mu\nu}=F^{\mu\lambda}A^\nu$ 在 $\lambda\mu$ antisymmetric ⇒ $\partial_\mu\partial_\lambda K^{\lambda\mu\nu}\equiv0$
>   $\partial_\lambda K^{\lambda\mu\nu}=(\partial_\lambda F^{\mu\lambda})A^\nu+F^{\mu\lambda}\partial_\lambda A^\nu=F^{\mu\lambda}\partial_\lambda A^\nu$（on shell，Maxwell）
>   $$\hat T^{\mu\nu}=T^{\mu\nu}+\partial_\lambda K^{\lambda\mu\nu}=-F^{\mu\lambda}(\partial^\nu A_\lambda-\partial_\lambda A^\nu)+\frac14g^{\mu\nu}F^2=-F^{\mu\lambda}F^\nu{}_\lambda+\frac14g^{\mu\nu}F^2$$
>   symmetric：$F^{\mu\lambda}F^{\nu\sigma}g_{\lambda\sigma}$ 对 $\mu\leftrightarrow\nu$ 不变（relabel $\lambda\leftrightarrow\sigma$）。
>   $$\hat T^{00}=-F^{0i}F^{0j}g_{ij}+\frac14F^2=\mathbf E^2+\frac12(\mathbf B^2-\mathbf E^2)=\frac12(\mathbf E^2+\mathbf B^2)$$
>   $$\hat T^{0i}=F^{0j}F^{ij}=(-E^j)(-\epsilon^{ijk}B^k)=(\mathbf E\times\mathbf B)^i$$[[§C2.8 Lorentz Symmetry꞉ Angular Momentum and the Symmetric Tensor#^ex-c2-8-2|Example §C2.8.2]]
> - **Gauge invariance（HW13 P1(b)）。** $F_{\mu\nu}\to F_{\mu\nu}+\partial_\mu\partial_\nu\alpha-\partial_\nu\partial_\mu\alpha=F_{\mu\nu}$
>   $$\delta S=\int d^4x\,J^\mu\partial_\mu\alpha=\int d^4x\,\partial_\mu(J^\mu\alpha)-\int d^4x\,(\partial_\mu J^\mu)\alpha$$（product rule）
>   $=\oint d\Sigma_\mu J^\mu\alpha-0=0$（Gauss；localized source；conservation）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-5|Theorem §C13.22.5]]

> [!example] HW 实例
> - **HW2 P3(c)–(d)（complex scalar 的 U(1)）。**
>   - (c) $\alpha$ 常数穿过 $\partial_\mu$；每项都是 $\phi^{\ast}\phi$ 型（或其导数），相位相消，$V$ 只依赖 $\phi^{\ast}\phi$。
>   - (d) $\delta\mathcal L=0$ ⇒ $\mathcal J=0$；对 $\phi$ 与 $\phi^{\ast}$ 求和：$j^\mu=i(\phi\partial^\mu\phi^{\ast}-\phi^{\ast}\partial^\mu\phi)$；官方加守恒检查（见推导）。
> - **HW2 P4(c)–(e)（Maxwell 的 $T^{\mu\nu}$）。**
>   - (c) $\Delta_\nu A_\lambda=\partial_\nu A_\lambda$，$\mathcal J^\mu{}_\nu=\delta^\mu_\nu\mathcal L$ ⇒ $T^{\mu\nu}=-F^{\mu\lambda}\partial^\nu A_\lambda+\frac14g^{\mu\nu}F_{\rho\sigma}F^{\rho\sigma}$（不 symmetric，不 gauge invariant）。
>   - (d) user 的第二个证明 = 官方：$K^{\lambda\mu\nu}=F^{\mu\lambda}A^\nu$，on shell 化成 $\hat T^{\mu\nu}=-F^{\mu\lambda}F^\nu{}_\lambda+\frac14g^{\mu\nu}F^2$（user 的第一个证明把 $F$ 展开成 $A$，配对后剩 $(\partial_\beta F^{\mu\beta})A^\nu$，由 EOM 为 0）。
>   - (e) $\hat T^{00}=\frac12(\mathbf E^2+\mathbf B^2)$，$\hat T^{0i}=(\mathbf E\times\mathbf B)^i$（用 $\epsilon^{ijk}\epsilon^{ijk'}=2\delta^{kk'}$）。
> - **HW5 P4（= 2017 P1(a)–(b)，Dirac momentum）。**
>   - (a) user：Dirac eq. 与 conjugate eq. $i(\partial_\mu\bar\psi)\gamma^\mu=-m\bar\psi$，product rule 展开四项逐一相消；官方：$\mathcal L=0$ on shell 的两行证明（见推导）。
>   - (b) $\mathbf P=\int d^3x\,\psi^\dagger(-i\nabla)\psi$。2017 P1(c) 的 ladder form → B1。
> - **HW6 P5（chiral symmetry）。**
>   - (a) $\bar\psi\to\bar\psi e^{+i\alpha\gamma^5}$；(b) $V^\mu$ invariant
>   - (c) $\mathcal L$ invariant iff $m=0$（mass term $\to m\cos2\alpha\,\bar\psi\psi+im\sin2\alpha\,\bar\psi\gamma^5\psi$）
>   - (d) $j^\mu_5=-\bar\psi\gamma^\mu\gamma^5\psi$（$\mathcal J=0$）
>   - (e) $\partial_\mu j^\mu_5=-2im\bar\psi\gamma^5\psi$，user 注明 $\bar\psi\gamma^5\psi=\psi_L^\dagger\psi_R-\psi_R^\dagger\psi_L\not\equiv0$。
>
> ![[ph-qft-rev-a3-1.svg|400]]
> *HW12 P3 的 SO(2)：$(\phi_A,\phi_B)$ 平面里转角 $\alpha$（$\alpha>0$ 顺时针）。Infinitesimal 的 $\delta(\phi_A,\phi_B)$ 与圆相切，所以 mass term 与 cubic coupling 里的组合 $\phi_A^2+\phi_B^2$ 不变；$\phi_C$ 不转。*
>
> - **★HW12 P3(b)（SO(2) invariance + finite；$\mathcal L=\sum_{i=A,B,C}\frac12(\partial\phi_i)^2-\frac12m^2(\phi_A^2+\phi_B^2)-\frac12M^2\phi_C^2-g\phi_C(\phi_A^2+\phi_B^2)$）。**
>   - $\delta\phi_A=\lambda\phi_B$，$\delta\phi_B=-\lambda\phi_A$，$\delta\phi_C=0$；$\lambda$ 常数 ⇒ $\delta(\partial_\mu\phi_A)=\lambda\partial_\mu\phi_B$ 等
>   - chain rule：$\delta\mathcal L=(-m^2\phi_A-2g\phi_C\phi_A)(\lambda\phi_B)+\partial^\mu\phi_A(\lambda\partial_\mu\phi_B)+(-m^2\phi_B-2g\phi_C\phi_B)(-\lambda\phi_A)+\partial^\mu\phi_B(-\lambda\partial_\mu\phi_A)=0$（mass、cubic、kinetic 各自成对相消，不用 EOM）。
>   - Finite：$\lim_N(\mathbb 1+\frac\alpha NT)^N=e^{\alpha T}$，even/odd 级数 ⇒
>   - $\phi_A\to\phi_A\cos\alpha+\phi_B\sin\alpha$，$\phi_B\to-\phi_A\sin\alpha+\phi_B\cos\alpha$，$\phi_C\to\phi_C$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-3|Theorem §C11.12.3]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|Theorem §C11.12.4]]
> - **★HW12 P3(c)（current）。**
>   - $\mathcal J=0$，$\Delta\phi_A=\phi_B$，$\Delta\phi_B=-\phi_A$，$\Delta\phi_C=0$ ⇒ $j^\mu=\phi_B\partial^\mu\phi_A-\phi_A\partial^\mu\phi_B$
>   - $\partial_\mu j^\mu=\phi_B\partial^2\phi_A-\phi_A\partial^2\phi_B$（交叉项相消），代 EOM $\partial^2\phi_A=-m^2\phi_A-2g\phi_C\phi_A$ 等 ⇒ 0。
>   - $\phi_C$ 不在 current 里，但在保证守恒的 EOM 里。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-5|Theorem §C11.12.5]]
> - **★HW12 P3(f)（SO(2) 部分；$\mathcal L_{\rm eff}$ = A、B 的 kinetic 与 mass 项 $+\lambda_A\phi_A^4+\lambda_B\phi_B^4+\lambda\phi_A^2\phi_B^2$）。**
>   - 参数改名 $\eta$（$\lambda$ 已是 coupling）；kinetic + mass 同 (b)
>   - interaction 用 chain rule：$\partial_A\mathcal L^{\rm eff}_{\rm int}=4\lambda_A\phi_A^3+2\lambda\phi_A\phi_B^2$，$\partial_B\mathcal L^{\rm eff}_{\rm int}=4\lambda_B\phi_B^3+2\lambda\phi_A^2\phi_B$ ⇒ $$\delta\mathcal L^{\rm eff}_{\rm int}=\eta[(4\lambda_A-2\lambda)\phi_A^3\phi_B+(2\lambda-4\lambda_B)\phi_A\phi_B^3]$$
>   - matched 值 $2\lambda_A=2\lambda_B=g^2/M^2=\lambda$ ⇒ invariant，$\mathcal L^{\rm eff}_{\rm int}=\frac{g^2}{2M^2}(\phi_A^2+\phi_B^2)^2$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-13|Theorem §C11.12.13]]
> - **★HW13 P1(b)（gauge invariance with conserved source）。**
>   - 见推导：$F$ 不变；$\delta S=\int J^\mu\partial_\mu\alpha=\int\partial_\mu(J^\mu\alpha)-\int(\partial_\mu J^\mu)\alpha$；边界项因 localized source 为 0，第二项因守恒为 0。
>   - "The Lagrangian changes by $J^\mu\partial_\mu\alpha$, but the action is invariant."
> - **Midterm 2017 P3（SO(3) model $\frac12(\partial\vec\pi)^2-\frac12m^2\vec\pi^2-\frac1{4!}\lambda(\vec\pi^2)^2$）。**
>   - (b) $\vec\pi^2$ rotation invariant
>   - (c) $(T_i)_{jk}=-i\epsilon_{ijk}$ ⇒ $\Delta_i\pi_j=\epsilon_{ijk}\pi_k$，$j^\mu_i=\epsilon_{ijk}(\partial^\mu\pi_j)\pi_k$
>   - (d) 守恒：$\partial_\mu j^\mu_i=\epsilon_{ijk}(\partial^2\pi_j)\pi_k$（$\epsilon_{ijk}\partial\pi_j\cdot\partial\pi_k=0$），EOM 的 $\partial^2\pi_j\propto\pi_j$ ⇒ $\epsilon_{ijk}\pi_j\pi_k=0$。

> [!caution] 易错点
> - Invariance check 不用 EOM（off shell）；守恒检查才用 EOM（on shell）。
> - 只有 constant $\alpha$ 与 $\partial$ commute；local $\alpha(x)$ 打到导数上（需要 gauge field）。
> - 漏掉 $\phi^{\ast}$（或 $\psi$ 以外的场）在 current 求和里的贡献；Dirac 的 $\bar\psi$ 没有 $\partial\mathcal L/\partial(\partial_\mu\bar\psi)$，但它的 $\partial\mathcal L/\partial\bar\psi$ 在 chain-rule 的 $\delta\mathcal L$ 里要算。
> - $\delta$ vs $\Delta$：current 里放 $\Delta\phi$（不带 $\alpha$）。
> - Chiral：$\bar\psi\to\bar\psi e^{+i\alpha\gamma^5}$（同号），vector phase 是 $e^{-i\alpha}$（反号）。
> - Current 符号：PS (2.16) 的 $\Delta\phi=+i\phi$ 给 $\int{:}j^0{:}=N_b-N_a$；Lecture 3 slide 印的是相反号；$Q_{\rm PS}=-\frac12\int j^0=\frac12(N_a-N_b)$。axial：Noether 给 $-\bar\psi\gamma^\mu\gamma^5\psi$，PS 用 $+$：说明用哪个。
> - Translations 的 $\mathcal J^\mu{}_\nu=\delta^\mu_\nu\mathcal L$ 不能漏，否则 "$\partial_\nu\mathcal L\neq0$" 看似 broken。
> - $T^\mu{}_\nu$ 三种 index 角色（current $\mu$，translation $\nu$，field）；$T_{\mu\nu}=i\bar\psi\gamma_\mu\partial_\nu\psi-g_{\mu\nu}\mathcal L$ 的守恒 index 是第一个。
> - EM canonical $T^{\mu\nu}$ 既不 symmetric 也不 gauge invariant；improved 的只在 on shell symmetric。
> - "$\mathcal L$ invariant" ≠ "$S$ invariant"；gauge invariance 需要 conservation 和 fall-off 两者。
> - $\mathbf P$ 的 ladder form 里 antiparticle 是 $+b^\dagger b$（与 charge 的 $-b^\dagger b$ 不同）（→ B1）。
> - HW12 P3(f)：$\mathcal L_{\rm eff}$ 的 $+\lambda\phi^4$ 无 $\frac1{4!}$；SO(2) 条件是 $\lambda=2\lambda_A=2\lambda_B$（即 $(\phi_A^2+\phi_B^2)^2$ 的系数比 $1:2:1$）。

> [!remark] 自检
> - $\partial_\mu j^\mu$ 用 EOM 算出来应等于 $\delta\mathcal L/\alpha-\partial_\mu\mathcal J^\mu$（结果 (iii) 时为 $X$）；不一致说明 $\delta\mathcal L$ 或 $j$ 算错。
> - Charge 生成变换：Dirac $Q=\int{:}\psi^\dagger\psi{:}$ 有 $[Q,a^{s\dagger}]=a^{s\dagger}$，$[Q,b^{s\dagger}]=-b^{s\dagger}$（→ B1）。
> - 两个 real field 的 rotation current = complex field $(\phi_A+i\phi_B)/\sqrt2$ 的 U(1) current（差一个 sign convention）。
> - $T^{00}=\mathcal H$；EM $\hat T^{00}\ge0$；$\hat T^{\mu\nu}$ symmetric；$\hat T^\mu{}_\mu=0$（EM traceless）。
> - Chiral：$m=0$ ⇒ $\partial_\mu j^\mu_5=0$。
> - Gauge：pure gauge $A_\mu=\partial_\mu\alpha$ 给 $F=0$。

> [!abstract] PS 对照
> - Noether：(2.9)–(2.12) pp. 17–18；U(1) current (2.15)–(2.16) p. 18（$j^\mu=i[(\partial^\mu\phi^{\ast})\phi-\phi^{\ast}(\partial^\mu\phi)]$ with $\Delta\phi=i\phi$）；$T^{\mu\nu}$ (2.17) p. 19；Maxwell $T^{\mu\nu}$ 与 improvement：Problem 2.1 p. 33；complex scalar charge：Problem 2.2 p. 33。
> - Dirac currents：(3.73)–(3.76) pp. 50–51：vector current (3.73)–(3.74)，axial $j^{\mu5}=\bar\psi\gamma^\mu\gamma^5\psi$ 与 $\partial_\mu j^{\mu5}=+2im\bar\psi\gamma^5\psi$ (3.75)–(3.76)；Dirac $H$、$\mathbf P$ (3.104)–(3.105) p. 58。
> - Gauge transformation (4.6)–(4.7) p. 78。
> - Course vs PS：axial current 的整体符号（Noether $-$，PS $+$）；PS 的 charge 正负号见上；PS 的 source 是 $-J^\mu A_\mu$（HW13 是 $+J_\mu A^\mu$，gauge invariance 的论证不受影响）。

## B. Free fields

本 cluster 的约定（每块开头不再重复，块内新符号仍在首次出现处定义）：$g=\mathrm{diag}(+,-,-,-)$，$\hbar=c=1$，$E_{\mathbf p}=+\sqrt{\mathbf p^2+m^2}$，$p\cdot x=E_{\mathbf p}t-\mathbf p\cdot\mathbf x$（on shell 时 $p^0=E_{\mathbf p}$），$\tilde p=(p^0,-\mathbf p)$，$\tilde x=(t,-\mathbf x)$，$x_T=(-t,\mathbf x)$，$\epsilon^{0123}=+1$（$\epsilon_{0123}=-1$，与 PS 相同），chiral basis $\gamma^0=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，$\gamma^i=\begin{pmatrix}0&\sigma^i\\-\sigma^i&0\end{pmatrix}$，$\gamma^5=i\gamma^0\gamma^1\gamma^2\gamma^3=\mathrm{diag}(-1,1)$；operators 不戴 hat。公式后的链接指向 vault 出处。

---

### B1 Mode expansion → operators
*覆盖：Lectures 4, 10, 18（photon modes） · HW3 P2–P4, HW5 P4(b), HW6 P1–P2 · Midterm 2026 P1(c), Midterm 2017 P1(c) · PS (2.20)–(2.33) pp. 20–22, (2.44)–(2.47) pp. 25–26, (2.61)–(2.66) pp. 32–33, (3.99)–(3.113) pp. 58–62*

> [!principle] 这块解决什么题
> - "Expand the field in creation/annihilation operators"；写出 $\phi$、$\pi$、$\psi$、$\bar\psi$、$A^\mu$ 的 mode expansion（含 Schrödinger form，$t=0$）。
> - "Show $H$ / $\mathbf P$ / $Q=\int d^3x\,{:}\psi^\dagger\psi{:}$ equals …"（HW3 P2(b)–(c), HW6 P1–P2）；light version：直接写结果（Midterm 2026 P1(c) 就是 Dirac 的 $Q$，PS (3.113)；2017 P1(c) 是 Dirac 的 $\mathbf P$，PS (3.105)）。
> - "Express $a_{\mathbf p}$ through $\phi$ and $\pi$" / "show the CCRs imply $[a_{\mathbf p},a^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$"（HW3 P3）。
> - "Show the Heisenberg equations reproduce Klein–Gordon"（HW3 P2(a2)）；"which momentum is conjugate to $\phi$?" → $\dot\phi^\ast$。
> - Coherent state：eigenvalue of $a_{\mathbf p}$，normalization，$\langle\phi\rangle$，$\langle\Delta N^2\rangle$（HW3 P4）。
> - 每个 field 的 basic facts（ℒ、EOM、momentum、states、$H$、$Q$、propagator、spin sum、external line、C/P/T）：查下面的 field panels。

> [!definition] 概念
> - **Free field = independent oscillators。** Free field equation 是 linear，Fourier 之后每个 $\mathbf p$ 是 frequency $E_{\mathbf p}$ 的 harmonic oscillator；量子化就是给每个 mode 一对 ladder operators。[[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-1|Theorem §C3.2.1]]
> - **Positive / negative frequency。** $e^{-ip\cdot x}$（$p^0=+E_{\mathbf p}$）是 positive frequency，它的系数是 annihilation operator；$e^{+ip\cdot x}$ 的系数是 creation operator。Real field 由 reality 决定 $e^{+ip\cdot x}$ 的系数是 $a^\dagger_{\mathbf p}$；complex field（或 Dirac field）的 $e^{+ip\cdot x}$ 系数是独立的 $b^\dagger_{\mathbf p}$，即 antiparticle（同 mass，相反 charge）。[[§C4.1 Heisenberg Fields#^thm-c4-1-5|Theorem §C4.1.5]], [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-7|Theorem §C3.5.7]]
> - **Measure 与 relativistic normalization。** 展开用 $\int\frac{d^3p}{(2\pi)^3}\frac1{\sqrt{2E_{\mathbf p}}}$，配 $[a_{\mathbf p},a^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$；这样 $|\mathbf p\rangle=\sqrt{2E_{\mathbf p}}a^\dagger_{\mathbf p}|0\rangle$ 的 norm $2E_{\mathbf p}(2\pi)^3\delta^3$ 是 Lorentz invariant（invariant measure $\frac{d^3p}{(2\pi)^32E}$ → A1）。[[§C3.4 Particles and Relativistic Normalization#^def-c3-4-1|Def. §C3.4.1]], [[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-3|Theorem §C3.4.3]]
>
> ![[ph-qft-c2-2-1.svg|360]]
> *Free field 的 spectrum（total momentum $P_z$–energy 平面）：vacuum $|0\rangle$ 是一个点；one-particle states $|\mathbf p\rangle$ 落在 mass hyperbola $E=\sqrt{\mathbf P^2+m^2}$ 上，每个 $\mathbf P$ 一个 state；two-、three-particle states 从各自的 threshold 起填满上方的 continuum。每个 mode 是一个 oscillator，$a^\dagger_{\mathbf p}$ 加一个 quantum。*
>
> - **Canonical quantization。** field $\phi$ 和它的 conjugate momentum $\pi=\partial\mathcal L/\partial\dot\phi$ 满足 equal-time commutation relations $[\phi(t,\mathbf x),\pi(t,\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$；complex field 每个 field 只和**自己的** momentum 不 commute（$\pi=\dot\phi^\ast$ pairs with $\phi$）。Dirac field 用 anticommutators；用 commutators 会得到 negative-norm 的 $b$ modes 和不 causal 的 field（spin–statistics）。[[§C3.1 Canonical Quantization of Fields#^pr-c3-1-2|Principle §C3.1.2]], [[§C8.1 Canonical Quantization of the Dirac Field#^pr-c8-1-6|Principle §C8.1.6]], [[§C8.9 Spin and Statistics#^thm-c8-9-1|Theorem §C8.9.1]]
> - **Klein–Gordon inner product。** $(f,g)\equiv i\int d^3x\,(f^\ast\partial_tg-(\partial_tf^\ast)g)$：对两个 KG solutions 与 $t$ 无关，indefinite（$e^{+ip\cdot x}$ modes 有负 norm）；它把 mode operator 从 field 里 project 出来：$a_{\mathbf p}=(f_{\mathbf p},\phi)$，$f_{\mathbf p}=e^{-ip\cdot x}/\sqrt{2E_{\mathbf p}}$。[[§C3.2 Mode Expansion and the Mode Algebra#^def-c3-2-1|Def. §C3.2.1]], [[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-3|Theorem §C3.2.3]], [[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-5|Theorem §C3.2.5]]
> - **Normal ordering。** ${:}\cdots{:}$ 把所有 creation operators 放左边（不加 commutator）；bosons 去掉 $\frac12[a,a^\dagger]$ 型常数（zero-point energy $E_0=V\int\frac{d^3p}{(2\pi)^3}\frac{E_{\mathbf p}}2$，$V=(2\pi)^3\delta^3(\mathbf 0)$）；fermions 每交换一次带 $-1$：${:}bb^\dagger{:}=-b^\dagger b$。[[§C3.3 Energy, Momentum and the Zero-Point Energy#^def-c3-3-1|Def. §C3.3.1]], [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-3|Theorem §C3.3.3]], [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-4|Theorem §C3.3.4]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^def-c8-3-1|Def. §C8.3.1]]
> - **Heisenberg field。** $\phi(x)=e^{iHt}\phi(\mathbf x)e^{-iHt}$；因为 $e^{iHt}a_{\mathbf p}e^{-iHt}=a_{\mathbf p}e^{-iE_{\mathbf p}t}$，Heisenberg field 就是带 $e^{\mp ip\cdot x}$ 的 covariant mode expansion，Heisenberg equation $i\partial_tO=[O,H]$ 给回 field equation。[[§C4.1 Heisenberg Fields#^def-c4-1-1|Def. §C4.1.1]], [[§C4.1 Heisenberg Fields#^thm-c4-1-4|Theorem §C4.1.4]], [[§C4.1 Heisenberg Fields#^thm-c4-1-2|Theorem §C4.1.2]]
> - **Charge。** $Q$ 数 particles 减 antiparticles；整体符号与 normalization 是 convention（PS Problem 2.2 的 $Q=\frac12(N_a-N_b)$，Noether current of $\phi\to e^{i\alpha}\phi$ 给 $N_b-N_a$）。$H$、$\mathbf P$ 里 antiparticle 项是 $+b^\dagger b$，只有 $Q$ 是 $-b^\dagger b$。[[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-6|Theorem §C3.5.6]], [[§C3.5 The Complex Scalar Field and Its Charge#^cau-c3-5-1|§C3.5, Caution: Normalization and sign of the charge]], [[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-3|Theorem §C8.5.3]]
> - **Coherent state。** $|\{\eta\}\rangle=\mathcal N e^{K}|0\rangle$，$K=\int\frac{d^3k}{(2\pi)^3}\frac{\eta_{\mathbf k}a^\dagger_{\mathbf k}}{\sqrt{2E_{\mathbf k}}}$：所有 annihilators 的共同 eigenstate；$\langle\phi\rangle$ 是 classical KG solution，particle number 是 Poisson（classical source 产生的 final state 就是它 → C2）。[[§C3.6 Coherent States and the Classical Field#^def-c3-6-1|Def. §C3.6.1]], [[§C3.6 Coherent States and the Classical Field#^thm-c3-6-2|Theorem §C3.6.2]], [[§C3.6 Coherent States and the Classical Field#^thm-c3-6-4|Theorem §C3.6.4]], [[§C3.6 Coherent States and the Classical Field#^thm-c3-6-6|Theorem §C3.6.6]]
>
> ![[ph-qft-c2-4-1.svg|480]]
> *一个 mode（$x=(a+a^\dagger)/\sqrt2$）在两个 mean occupation 都是 4 的 state 里。左：number distribution，coherent state 是 Poisson（$\langle\Delta N^2\rangle=\bar N$），number eigenstate $|4\rangle$ 只有一根柱。右：$\langle x\rangle$ 与 $\pm\Delta x$ 带——coherent state 像 classical oscillation，$|4\rangle$ 的 $\langle x\rangle=0$。*
>
> - **Photon in Feynman gauge。** $A^\mu$ 的四个 components 各像一个 massless scalar，但 $[a^r,a^{s\dagger}]=-g^{rs}(2\pi)^3\delta^3$：timelike mode $r=0$ 是 negative norm。Gupta–Bleuler condition $(a^0_{\mathbf p}-a^3_{\mathbf p})|\Psi\rangle=0$ 选出 physical states；在 physical states 上只有两个 transverse polarizations 带 energy 和 momentum。[[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-11|Theorem §C6.8.11]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^pr-c6-10-1|Principle §C6.10.1]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-4|Theorem §C6.10.4]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-5|Theorem §C6.10.5]]
>
> ![[ph-qft-c8-3-1.svg|480]]
> *Photon 沿 $z$ 运动时的四个 polarization vectors。(a) spatial parts：两个 transverse（physical）、一个 longitudinal（unphysical）。(b) 四个 vectors 的表，含 $\epsilon^r\cdot\epsilon^r$ 与 $[a^r,a^{r\dagger}]$ 的符号：timelike $r=0$ 带 "wrong" sign；$\epsilon^0+\epsilon^3=p^\mu/|\mathbf p|$ 是 pure gauge，所以 $3-1=2$ 个 physical polarizations。*

> [!theorem] 公式
> Field reference panels（同一行号在四个 panel 里对应同一项，便于逐行比较；row F5 细节 → B3，F13–F16 → B2，F17 → B5，F18 → C2/D1，F19 → B6）。Notation：$\int_{\mathbf p}\equiv\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}$；$D_W(x-y)\equiv\langle0|\phi(x)\phi(y)|0\rangle$（PS 叫 $D$）；$\psi^{\dagger\mathsf T}\equiv(\psi^\dagger)^{\mathsf T}$；$\mathcal P^\mu{}_\nu=\mathrm{diag}(1,-1,-1,-1)$。
>
> **Real scalar $\phi$**
>
> | Row | Real scalar | Home |
> |---|---|---|
> | F1 ℒ | $\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2$ | — [[§C3.1 Canonical Quantization of Fields#^mod-c3-1-1|Model §C3.1.1]] |
> | F2 EOM | $(\partial^2+m^2)\phi=0$ (Klein–Gordon) | — [[§C4.1 Heisenberg Fields#^thm-c4-1-2|Theorem §C4.1.2]] |
> | F3 momentum | $\pi=\partial\mathcal L/\partial\dot\phi=\dot\phi$; $\mathcal H=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2$ | — [[§C2.4 Hamiltonian Field Theory#^def-c2-4-1|Def. §C2.4.1]], [[§C2.4 Hamiltonian Field Theory#^thm-c2-4-2|Theorem §C2.4.2]] |
> | F4 mass dimension | $[\phi]=1$ ($[\mathcal L]=4$) | — [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]] |
> | F5 $(j_+,j_-)$ | $(0,0)$, spin 0 | — [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-4|Theorem §C5.3.4]] |
> | F6 equal-time relations | $[\phi(t,\mathbf x),\pi(t,\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$; $[\phi,\phi]=[\pi,\pi]=0$ | — [[§C3.1 Canonical Quantization of Fields#^pr-c3-1-2|Principle §C3.1.2]] |
> | F7 mode expansion | $\phi(x)=\int_{\mathbf p}\bigl(a_{\mathbf p}e^{-ip\cdot x}+a^\dagger_{\mathbf p}e^{ip\cdot x}\bigr)$, $\pi(x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac{E_{\mathbf p}}2}\bigl(a_{\mathbf p}e^{-ip\cdot x}-a^\dagger_{\mathbf p}e^{ip\cdot x}\bigr)$, $p^0=E_{\mathbf p}$; inverse $a_{\mathbf p}=\frac{i}{\sqrt{2E_{\mathbf p}}}\int d^3x\,e^{ip\cdot x}(\pi-iE_{\mathbf p}\phi)$ | — [[§C4.1 Heisenberg Fields#^thm-c4-1-4|Theorem §C4.1.4]], [[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-5|Theorem §C3.2.5]] |
> | F8 oscillator algebra | $[a_{\mathbf p},a^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$, others $0$ | — [[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-6|Theorem §C3.2.6]] |
> | F9 vacuum, states | $a_{\mathbf p}\lvert0\rangle=0$; $\lvert\mathbf p\rangle=\sqrt{2E_{\mathbf p}}\,a^\dagger_{\mathbf p}\lvert0\rangle$, $\langle\mathbf p\vert\mathbf q\rangle=2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p-\mathbf q)$; $\langle0\vert\phi(x)\vert\mathbf p\rangle=e^{-ip\cdot x}$, $\langle\mathbf p\vert\phi(x)\vert0\rangle=e^{ip\cdot x}$; $\mathbb 1_1=\int\frac{d^3p}{(2\pi)^32E_{\mathbf p}}\lvert\mathbf p\rangle\langle\mathbf p\rvert$ | — [[§C3.4 Particles and Relativistic Normalization#^def-c3-4-1|Def. §C3.4.1]], [[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-6|Theorem §C3.4.6]], [[§C3.4 Particles and Relativistic Normalization#^thm-c3-4-5|Theorem §C3.4.5]] |
> | F10 $H$ | ${:}H{:}=\int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}a^\dagger_{\mathbf p}a_{\mathbf p}$ (as written: $+E_0$, $E_0=V\int\frac{d^3p}{(2\pi)^3}\frac{E_{\mathbf p}}2$, $V=(2\pi)^3\delta^3(\mathbf 0)$) | — [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-1|Theorem §C3.3.1]], [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-4|Theorem §C3.3.4]] |
> | F11 $\mathbf P$ | $\mathbf P=-\int d^3x\,\pi\nabla\phi=\int\frac{d^3p}{(2\pi)^3}\mathbf p\,a^\dagger_{\mathbf p}a_{\mathbf p}$ (no constant) | — [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-5|Theorem §C3.3.5]] |
> | F12 $Q$ | none: a real field has no phase symmetry, $Q\equiv0$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-7|Theorem §C3.5.7]] |
> | F13 Wightman | $D_W(x-y)=\int\frac{d^3p}{(2\pi)^32E_{\mathbf p}}e^{-ip\cdot(x-y)}$; $(\partial^2+m^2)D_W=0$; $[\phi(x),\phi(y)]=D_W(x-y)-D_W(y-x)\equiv iD(x-y)$, $=0$ for $(x-y)^2<0$ | — [[§C4.2 The Wightman Function#^def-c4-2-1|Def. §C4.2.1]], [[§C4.2 The Wightman Function#^thm-c4-2-1|Theorem §C4.2.1]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-2|Theorem §C4.5.2]] |
> | F14 $D_F$ (definition) | $D_F(x-y)=\langle0\vert T\{\phi(x)\phi(y)\}\vert0\rangle=\theta(x^0-y^0)D_W(x-y)+\theta(y^0-x^0)D_W(y-x)$ | — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]] |
> | F15 **equation** | $\boxed{(\partial_x^2+m^2)D_F(x-y)=-i\delta^4(x-y)}$ (→ B2) | — [[§C4.6 Green's Functions and Contours#^def-c4-6-1|Def. §C4.6.1]] |
> | F16 momentum space | $D_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)}$; poles at $p^0=\pm(E_{\mathbf p}-i\epsilon)$ | — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]] |
> | F17 spin sum | none (one state per $\mathbf p$) | — |
> | F18 external lines | incoming $\lvert\mathbf p\rangle$ with $\phi(x)$: $e^{-ip\cdot x}$; outgoing $\langle\mathbf p\rvert$ with $\phi(x)$: $e^{+ip\cdot x}$; momentum space: factor $1$ (for $a^\dagger\lvert0\rangle$ states an extra $1/\sqrt{2E_{\mathbf p}}$) | — [[§C11.2 Contractions with External Particles#^lem-c11-2-1|Lemma §C11.2.1]], [[§C11.2 Contractions with External Particles#^lem-c11-2-2|Lemma §C11.2.2]] |
> | F19 C, P, T | P: $\phi(x)\to\eta\,\phi(\tilde x)$, $\eta=\pm1$ (scalar / pseudoscalar), $a_{\mathbf p}\to\eta a_{-\mathbf p}$; T (antiunitary): $a_{\mathbf p}\to a_{-\mathbf p}$, $\phi(t,\mathbf x)\to\phi(-t,\mathbf x)$ (the complex-scalar rule with $b=a$); C: $\phi\to\pm\phi$ (its own antiparticle; not a vault row, inference) | — [[§C15.5 Intrinsic Parity, Pseudoscalars and the Parity Phase#^thm-c15-5-3|Theorem §C15.5.3]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^def-c15-12-2|Def. §C15.12.2]] |
>
> **Complex scalar $\phi$**
>
> | Row | Complex scalar | Home |
> |---|---|---|
> | F1 ℒ | $\partial_\mu\phi^\dagger\partial^\mu\phi-m^2\phi^\dagger\phi$ (no $\frac12$) $=\sum_{j=1,2}[\frac12(\partial\phi_j)^2-\frac12m^2\phi_j^2]$, $\phi=\frac{\phi_1+i\phi_2}{\sqrt2}$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^mod-c3-5-1|Model §C3.5.1]] |
> | F2 EOM | $(\partial^2+m^2)\phi=0$ (from varying $\phi^\dagger$) and $(\partial^2+m^2)\phi^\dagger=0$; $\phi$, $\phi^\dagger$ independent | — [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^thm-c2-2-9|Theorem §C2.2.9]] |
> | F3 momentum | $\pi=\partial\mathcal L/\partial\dot\phi=\dot\phi^\dagger$ (**not** $\dot\phi$), $\pi^\dagger=\dot\phi$; $\mathcal H=\pi^\dagger\pi+\nabla\phi^\dagger\cdot\nabla\phi+m^2\phi^\dagger\phi$ | — [[§C2.4 Hamiltonian Field Theory#^thm-c2-4-3|Theorem §C2.4.3]] |
> | F4 mass dimension | $[\phi]=1$ | — [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]] |
> | F5 $(j_+,j_-)$ | $(0,0)$ | — [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-4|Theorem §C5.3.4]] |
> | F6 equal-time relations | $[\phi(\mathbf x),\pi(\mathbf y)]=[\phi^\dagger(\mathbf x),\pi^\dagger(\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$; all others $0$, incl. $[\phi,\pi^\dagger]$, $[\phi,\phi^\dagger]$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^mod-c3-5-1|Model §C3.5.1]] |
> | F7 mode expansion | $\phi(x)=\int_{\mathbf p}\bigl(a_{\mathbf p}e^{-ip\cdot x}+b^\dagger_{\mathbf p}e^{ip\cdot x}\bigr)$, $\phi^\dagger(x)=\int_{\mathbf p}\bigl(b_{\mathbf p}e^{-ip\cdot x}+a^\dagger_{\mathbf p}e^{ip\cdot x}\bigr)$; $\pi=\dot\phi^\dagger$; $a_{\mathbf p}=(f_{\mathbf p},\phi)$, $b_{\mathbf p}=(f_{\mathbf p},\phi^\dagger)$, $f_{\mathbf p}=e^{-ip\cdot x}/\sqrt{2E_{\mathbf p}}$, $(f,g)=i\int d^3x(f^\ast\partial_tg-(\partial_tf^\ast)g)$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-2|Theorem §C3.5.2]], [[§C3.2 Mode Expansion and the Mode Algebra#^def-c3-2-1|Def. §C3.2.1]] |
> | F8 oscillator algebra | $[a_{\mathbf p},a^\dagger_{\mathbf q}]=[b_{\mathbf p},b^\dagger_{\mathbf q}]=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$; all others $0$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-3|Theorem §C3.5.3]] |
> | F9 vacuum, states | $a_{\mathbf p}\lvert0\rangle=b_{\mathbf p}\lvert0\rangle=0$; particle $\sqrt{2E_{\mathbf p}}a^\dagger_{\mathbf p}\lvert0\rangle$, antiparticle $\sqrt{2E_{\mathbf p}}b^\dagger_{\mathbf p}\lvert0\rangle$, same mass, norm $2E_{\mathbf p}(2\pi)^3\delta^3$; $\langle0\vert\phi(x)\vert\mathbf p\rangle_a=e^{-ip\cdot x}$, $\langle0\vert\phi^\dagger(x)\vert\mathbf p\rangle_b=e^{-ip\cdot x}$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-2|Theorem §C3.5.2]], [[§C3.4 Particles and Relativistic Normalization#^def-c3-4-1|Def. §C3.4.1]] |
> | F10 $H$ | ${:}H{:}=\int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}(a^\dagger_{\mathbf p}a_{\mathbf p}+b^\dagger_{\mathbf p}b_{\mathbf p})$ (as written $+2E_0$) | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-4|Theorem §C3.5.4]] |
> | F11 $\mathbf P$ | $-\int d^3x(\pi\nabla\phi+\pi^\dagger\nabla\phi^\dagger)=\int\frac{d^3p}{(2\pi)^3}\mathbf p(a^\dagger a+b^\dagger b)$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-5|Theorem §C3.5.5]] |
> | F12 $Q$ | course (= PS Problem 2.2, HW3): $Q=\frac i2\int d^3x\,{:}(\phi^\dagger\pi^\dagger-\pi\phi){:}=\frac12\int\frac{d^3p}{(2\pi)^3}(a^\dagger a-b^\dagger b)=\frac12(N_a-N_b)$, $[Q,a^\dagger]=+\frac12a^\dagger$, $[Q,b^\dagger]=-\frac12b^\dagger$. **Sign trap:** the Noether current of $\phi\to e^{i\alpha}\phi$, $j^\mu=i(\phi\partial^\mu\phi^\dagger-\phi^\dagger\partial^\mu\phi)$, gives $N_b-N_a$ | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-6|Theorem §C3.5.6]], [[§C3.5 The Complex Scalar Field and Its Charge#^cau-c3-5-1|§C3.5, Caution: Normalization and sign of the charge]] |
> | F13 Wightman | $\langle0\vert\phi(x)\phi^\dagger(y)\vert0\rangle=D_W(x-y)$ (an $a$-particle from $y$ to $x$), $\langle0\vert\phi^\dagger(y)\phi(x)\vert0\rangle=D_W(y-x)$ (a $b$ from $x$ to $y$); $\langle\phi\phi\rangle=0$; $[\phi(x),\phi^\dagger(y)]=iD(x-y)$: cancellation outside the cone needs the antiparticle | — [[§C4.5 Microcausality and the Commutator Function#^rem-c4-5-2|§C4.5, Remark: Two orderings that cancel; why antiparticles must exist]] |
> | F14 $D_F$ (definition) | $D_F(x-y)=\langle0\vert T\{\phi(x)\phi^\dagger(y)\}\vert0\rangle$; $\langle T\phi\phi\rangle=\langle T\phi^\dagger\phi^\dagger\rangle=0$: lines are oriented, from the $\phi^\dagger$ end to the $\phi$ end | — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-2|Theorem §C9.8.2]] |
> | F15 **equation** | $\boxed{(\partial_x^2+m^2)D_F(x-y)=-i\delta^4(x-y)}$ (the same function as for the real field) | — [[§C4.6 Green's Functions and Contours#^def-c4-6-1|Def. §C4.6.1]] |
> | F16 momentum space | $\frac{i}{p^2-m^2+i\epsilon}$, momentum along the arrow | — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]] |
> | F17 spin sum | none | — |
> | F18 external lines | $\phi$ annihilates an incoming particle ($e^{-ip\cdot x}$) or creates an outgoing antiparticle ($e^{+ip\cdot x}$); $\phi^\dagger$: incoming antiparticle or outgoing particle; factor $1$ in momentum space; a $\partial/\partial\phi$ leg has its arrow into the vertex | — [[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-2|Theorem §C3.5.2]], [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-3|Theorem §C11.11.3]] |
> | F19 C, P, T | C: $a\leftrightarrow b$, $\phi(x)\to\phi^\dagger(x)$; P: $a_{\mathbf p}\to\eta_aa_{-\mathbf p}$, $b_{\mathbf p}\to\eta_bb_{-\mathbf p}$, $\phi\to\eta_a\phi(\tilde x)$ iff $\eta_b=\eta_a^\ast$; T (antiunitary): $a_{\mathbf p}\to a_{-\mathbf p}$, $b$ alike, $\phi(t,\mathbf x)\to\phi(-t,\mathbf x)$; CPT: $\phi(x)\to\phi^\dagger(-x)$; $j^\mu$: C $-j^\mu(x)$, P $\mathcal P^\mu{}_\nu j^\nu(\tilde x)$, T $\mathcal P^\mu{}_\nu j^\nu(x_T)$ | — [[§C15.12 C, T and CPT for the Complex Scalar Field#^def-c15-12-1|Def. §C15.12.1]], [[§C15.2 Parity of the Scalar Field#^thm-c15-2-2|Theorem §C15.2.2]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^def-c15-12-2|Def. §C15.12.2]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-6|Theorem §C15.12.6]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-4|Theorem §C15.12.4]] |
>
> **Dirac $\psi$**
>
> | Row | Dirac field | Home |
> |---|---|---|
> | F1 ℒ | $\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$; $\psi$, $\bar\psi=\psi^\dagger\gamma^0$ independent | — [[§C7.7 The Dirac Equation and Its Lagrangian#^mod-c7-7-3|Model §C7.7.3]] |
> | F2 EOM | $(i\slashed\partial-m)\psi=0$ (vary $\bar\psi$); $i\partial_\mu\bar\psi\gamma^\mu+m\bar\psi=0$ (vary $\psi$); each component $(\partial^2+m^2)\psi_a=0$ | — [[§C7.7 The Dirac Equation and Its Lagrangian#^mod-c7-7-3|Model §C7.7.3]] |
> | F3 momentum | $\pi_\psi=i\psi^\dagger$, $\pi_{\bar\psi}=0$; $\mathcal H=\bar\psi(-i\gamma^j\partial_j+m)\psi=\psi^\dagger(-i\boldsymbol\alpha\cdot\nabla+\beta m)\psi$, $\alpha^j=\gamma^0\gamma^j$, $\beta=\gamma^0$ | — [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-1|Theorem §C7.9.1]], [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-2|Theorem §C7.9.2]] |
> | F4 mass dimension | $[\psi]=\frac32$ | — [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]] |
> | F5 $(j_+,j_-)$ | $(\frac12,0)\oplus(0,\frac12)$: $\psi=(\psi_L,\psi_R)$, $\psi_L$ upper ($P_L$), $\psi_R$ lower ($P_R$) | — [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-3|Theorem §C7.3.3]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-8|Theorem §C5.2.8]] |
> | F6 equal-time relations | $\{\psi_a(t,\mathbf x),\psi^\dagger_b(t,\mathbf y)\}=\delta_{ab}\delta^3(\mathbf x-\mathbf y)$, $\{\psi,\psi\}=\{\psi^\dagger,\psi^\dagger\}=0$; hence $\{\psi_a,\bar\psi_b\}=(\gamma^0)_{ab}\delta^3$ (used in HW9 P1(b)) | — [[§C8.1 Canonical Quantization of the Dirac Field#^pr-c8-1-6|Principle §C8.1.6]] |
> | F7 mode expansion | $\psi(x)=\int_{\mathbf p}\sum_{s=1,2}\bigl(a^s_{\mathbf p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\mathbf p}v^s(p)e^{ip\cdot x}\bigr)$, $\bar\psi(x)=\int_{\mathbf p}\sum_s\bigl(b^s_{\mathbf p}\bar v^s(p)e^{-ip\cdot x}+a^{s\dagger}_{\mathbf p}\bar u^s(p)e^{ip\cdot x}\bigr)$; $u^s=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\\sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix}$, $v^s=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\eta^s\\-\sqrt{p\cdot\bar\sigma}\,\eta^s\end{pmatrix}$, $\eta^s=\xi^{-s}=-i\sigma^2\xi^{s\ast}$ ($\eta^1=(0,1)^{\mathsf T}$, $\eta^2=(-1,0)^{\mathsf T}$), $\sqrt{p\cdot\sigma}=\frac{p\cdot\sigma+m}{\sqrt{2(E+m)}}$ (→ B5); inverse $a^s_{\mathbf p}=\frac1{\sqrt{2E_{\mathbf p}}}\int d^3x\,e^{ip\cdot x}u^{s\dagger}(p)\psi$ | — [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-1|Theorem §C8.2.1]], [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-2|Theorem §C8.2.2]], [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-1|Theorem §C7.11.1]], [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-3|Theorem §C7.11.3]], [[§C15.6 Charge Conjugation on Oscillators and Spinors#^def-c15-6-5|Def. §C15.6.5]], [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-3|Theorem §C8.2.3]] |
> | F8 oscillator algebra | $\{a^r_{\mathbf p},a^{s\dagger}_{\mathbf q}\}=\{b^r_{\mathbf p},b^{s\dagger}_{\mathbf q}\}=(2\pi)^3\delta^{rs}\delta^3(\mathbf p-\mathbf q)$, all others $0$ | — [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-4|Theorem §C8.2.4]] |
> | F9 vacuum, states | $a\lvert0\rangle=b\lvert0\rangle=0$; $\lvert\mathbf p,s\rangle=\sqrt{2E_{\mathbf p}}a^{s\dagger}_{\mathbf p}\lvert0\rangle$, $\lvert\mathbf p,s\rangle^c=\sqrt{2E_{\mathbf p}}b^{s\dagger}_{\mathbf p}\lvert0\rangle$, $\langle\mathbf p,r\vert\mathbf q,s\rangle=2E_{\mathbf p}(2\pi)^3\delta^{rs}\delta^3$; $\langle0\vert\psi(x)\vert\mathbf p,s\rangle=u^s(p)e^{-ip\cdot x}$, $\langle0\vert\bar\psi(x)\vert\mathbf p,s\rangle^c=\bar v^s(p)e^{-ip\cdot x}$; $a^{r\dagger}a^{s\dagger}=-a^{s\dagger}a^{r\dagger}$; spinor norms $u^\dagger u=v^\dagger v=2E\delta^{rs}$, $\bar uu=2m\delta^{rs}$, $\bar vv=-2m\delta^{rs}$, $\bar uv=0$, $u^{r\dagger}(p)v^s(\tilde p)=0$ | — [[§C8.4 Fermions, Fock Space and the Pauli Principle#^thm-c8-4-1|Theorem §C8.4.1]], [[§C8.6 The Heisenberg Dirac Field#^thm-c8-6-3|Theorem §C8.6.3]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-1|Theorem §C7.12.1]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-5|Theorem §C7.12.5]] |
> | F10 $H$ | as it arises $\sum_s\int E(a^\dagger a-bb^\dagger)$; fermion normal order ${:}bb^\dagger{:}=-b^\dagger b$ ⇒ ${:}H{:}=\sum_s\int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}(a^{s\dagger}a^s+b^{s\dagger}b^s)$ ($E_0^{(\rm D)}=-4E_0$) | — [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-2|Theorem §C8.3.2]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-5|Theorem §C8.3.5]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-6|Theorem §C8.3.6]] |
> | F11 $\mathbf P$ | $\int d^3x\,\psi^\dagger(-i\nabla)\psi=\sum_s\int\frac{d^3p}{(2\pi)^3}\mathbf p(a^{s\dagger}a^s+b^{s\dagger}b^s)$ (= PS (3.105)) | — [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-7|Theorem §C8.3.7]] |
> | F12 $Q$ | $Q=\int d^3x\,{:}\psi^\dagger\psi{:}=\sum_s\int\frac{d^3p}{(2\pi)^3}(a^{s\dagger}a^s-b^{s\dagger}b^s)=N_a-N_b$ (= PS (3.113); as it arises $a^\dagger a+bb^\dagger$); $[Q,a^\dagger]=a^\dagger$, $[Q,b^\dagger]=-b^\dagger$, $[Q,\psi]=-\psi$; the Noether charge of $\psi\to e^{i\alpha}\psi$ is $-Q$ | — [[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-1|Theorem §C8.5.1]], [[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-3|Theorem §C8.5.3]], [[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-4|Theorem §C8.5.4]] |
> | F13 Wightman | $S^+_W\equiv\langle0\vert\psi_a(x)\bar\psi_b(y)\vert0\rangle=(i\slashed\partial_x+m)D_W(x-y)=\int\frac{d^3p}{(2\pi)^32E}(\slashed p+m)e^{-ip\cdot(x-y)}$; $S^-_W\equiv\langle0\vert\bar\psi_b(y)\psi_a(x)\vert0\rangle=-(i\slashed\partial_x+m)D_W(y-x)$; $\{\psi_a(x),\bar\psi_b(y)\}=iS_{ab}$, $S=(i\slashed\partial+m)D$, $=0$ spacelike | — [[§C8.7 Wightman Functions, the Anticommutator Function and Microcausality#^thm-c8-7-1|Theorem §C8.7.1]], [[§C8.7 Wightman Functions, the Anticommutator Function and Microcausality#^thm-c8-7-2|Theorem §C8.7.2]] |
> | F14 $S_F$ (definition) | $S_F(x-y)_{ab}=\langle0\vert T\{\psi_a(x)\bar\psi_b(y)\}\vert0\rangle=\theta(x^0-y^0)S^+_W-\theta(y^0-x^0)S^-_W$ (fermion minus) $=(i\slashed\partial_x+m)D_F(x-y)$ | — [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^def-c8-8-2|Def. §C8.8.2]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-3|Theorem §C8.8.3]] |
> | F15 **equation** | $\boxed{(i\slashed\partial_x-m)S_F(x-y)=+i\delta^4(x-y)\,\mathbb 1}$ (opposite sign to the scalar: $(i\slashed\partial-m)(i\slashed\partial+m)=-(\partial^2+m^2)$) | — [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-1|Theorem §C8.8.1]] |
> | F16 momentum space | $\tilde S_F(p)=\frac{i(\slashed p+m)}{p^2-m^2+i\epsilon}=\frac{i}{\slashed p-m+i\epsilon}$, $p$ along the arrow | — [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-8|Theorem §C8.8.8]] |
> | F17 spin sums | $\sum_su^s(p)\bar u^s(p)=\slashed p+m$, $\sum_sv^s(p)\bar v^s(p)=\slashed p-m$ | — [[§C7.12 Normalization and Spin Sums#^thm-c7-12-7|Theorem §C7.12.7]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-8|Theorem §C7.12.8]] |
> | F18 external lines | $\psi$ meets an incoming fermion: $u^s(p)$ ($e^{-ip\cdot x}$) or an outgoing antifermion: $v^s(p)$ ($e^{+ip\cdot x}$); $\bar\psi$ meets an outgoing fermion: $\bar u^s(p)$ or an incoming antifermion: $\bar v^s(p)$; each line written **against** its arrow | — [[§C12.2 Contractions with External Fermions#^thm-c12-2-1|Theorem §C12.2.1]] |
> | F19 C, P, T | P: $\psi(x)\to\eta_a\gamma^0\psi(\tilde x)$, $\bar\psi\to\eta_a^\ast\bar\psi(\tilde x)\gamma^0$, $\eta_a\eta_b=-1$; C: $\psi\to-i\gamma^2\psi^{\dagger\mathsf T}(x)$, $\bar\psi\to(-i\gamma^0\gamma^2\psi)^{\mathsf T}$, $a\leftrightarrow b$; T (antiunitary): $\psi(t,\mathbf x)\to\gamma^1\gamma^3\psi(-t,\mathbf x)$, $\bar\psi\to\bar\psi(-t,\mathbf x)\gamma^3\gamma^1$, $a^s_{\mathbf p}\to a^{-s}_{-\mathbf p}$; CPT: $\psi(x)\to\eta_a\gamma^5\psi^{\dagger\mathsf T}(-x)$; bilinear table → B6 | — [[§C15.3 Parity on States, Spinors and the Dirac Field#^thm-c15-3-5|Theorem §C15.3.5]], [[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-1|Theorem §C15.4.1]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-2|Theorem §C15.7.2]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-4|Theorem §C15.7.4]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-7|Theorem §C15.9.7]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-8|Theorem §C15.9.8]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-3|Theorem §C15.11.3]] |
>
> ![[ph-qft-c6d-2-1.svg|500]]
> *Dirac panel row F18 的四种 external fermion lines（shaded blob = diagram 的其余部分）：incoming particle $u^s(p)$，incoming antiparticle $\bar v^s(p)$，outgoing particle $\bar u^s(p)$，outgoing antiparticle $v^s(p)$。黑箭头是 fermion number，橙箭头是 momentum：对 antiparticle 两者方向相反。*
>
> **Photon $A^\mu$**（Feynman gauge；polarization vectors $\epsilon^r_\mu(p)$，ladder operators $a^r_{\mathbf p}$，$r=0,1,2,3$）
>
> | Row | Photon | Home |
> |---|---|---|
> | F1 ℒ | Maxwell $-\frac14F_{\mu\nu}F^{\mu\nu}$, $F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$ (gauge invariant, no $\pi_0$); quantized $\mathcal L_\xi=-\frac14F^2-\frac1{2\xi}(\partial\cdot A)^2$, Feynman $\xi=1$: $\simeq-\frac12\partial_\mu A_\nu\partial^\mu A^\nu$; QED coupling $-e\bar\psi\gamma^\mu\psi A_\mu$ | — [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c6-6-2|Def. §C6.6.2]], [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c6-6-3|Def. §C6.6.3]] |
> | F2 EOM | Maxwell $\partial_\mu F^{\mu\nu}=0$; $\mathcal L_\xi$: $\partial^2A^\mu-(1-\frac1\xi)\partial^\mu\partial\cdot A=0$, $\xi=1$: $\partial^2A^\mu=0$. With a source $+J_\mu A^\mu$ (HW13): $\partial_\mu F^{\mu\nu}=-J^\nu$, i.e. $(\partial^2)_{\mu\nu}A^\nu=J_\mu$, $(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$ | — [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-8|Theorem §C6.6.8]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-4|Theorem §C13.22.4]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-2|Theorem §C13.23.2]] |
> | F3 momentum | $\partial\mathcal L/\partial(\partial_\mu A_\nu)=-F^{\mu\nu}-\frac1\xi g^{\mu\nu}\partial\cdot A$; $\pi_\mu=-F_{0\mu}-\frac1\xi g_{0\mu}\partial\cdot A$, $\pi_0=-\frac1\xi\partial\cdot A$ (Maxwell: $\pi^0=0$, $\pi^i=E^i$) | — [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-3|Theorem §C13.22.3]], [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-6|Theorem §C6.6.6]] |
> | F4 mass dimension | $[A_\mu]=1$, $[e]=0$ | — [[§C2.3 Mass Dimension, Locality and Power Counting#^thm-c2-3-2|Theorem §C2.3.2]] |
> | F5 $(j_+,j_-)$ | $(\frac12,\frac12)$ = spin $0\oplus1$; $F^{\mu\nu}$: $(1,0)\oplus(0,1)$ | — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-9|Theorem §C5.2.9]], [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-8|Theorem §C5.3.8]] |
> | F6 equal-time relations | $[A^\mu(t,\mathbf x),\pi_\nu(t,\mathbf y)]=i\delta^\mu{}_\nu\delta^3$, i.e. $[A^\mu,\partial_0A^\nu]=-ig^{\mu\nu}\delta^3$ ($\xi=1$) | — [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^pr-c6-8-5|Principle §C6.8.5]] |
> | F7 mode expansion | $A^\mu(x)=\int_{\mathbf p}\sum_{r=0}^3\epsilon^{r\mu}(p)\bigl(a^r_{\mathbf p}e^{-ip\cdot x}+a^{r\dagger}_{\mathbf p}e^{ip\cdot x}\bigr)$, $p^0=\lvert\mathbf p\rvert$; with $n=(1,\mathbf 0)$: $\epsilon^0=n$ (timelike), $\epsilon^{1,2}=(0,\boldsymbol\epsilon_\perp)$ (transverse, physical), $\epsilon^3=(0,\hat{\mathbf p})$ (longitudinal); $\epsilon^r\cdot\epsilon^s=g^{rs}$; $\epsilon^0+\epsilon^3=p/\lvert\mathbf p\rvert$ (pure gauge) | — [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-1|Theorem §C13.3.1]], [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c13-3-1|Def. §C13.3.1]], [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-9|Theorem §C6.8.9]], [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-1|Theorem §C6.8.1]] |
> | F8 oscillator algebra | $[a^r_{\mathbf p},a^{s\dagger}_{\mathbf q}]=-g^{rs}(2\pi)^3\delta^3(\mathbf p-\mathbf q)$: $r=0$ with the wrong sign | — [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-11|Theorem §C6.8.11]] |
> | F9 vacuum, states | $a^r\lvert0\rangle=0$; $\lvert\mathbf p,\epsilon^r\rangle=\sqrt{2E_{\mathbf p}}a^{r\dagger}_{\mathbf p}\lvert0\rangle$, $\langle\mathbf q,s\vert\mathbf p,r\rangle=-g^{rs}2E(2\pi)^3\delta^3$ ($r=0$ negative norm); physical (Gupta–Bleuler): $\partial_\mu A^{+\mu}\lvert\Psi\rangle=0\iff(a^0_{\mathbf p}-a^3_{\mathbf p})\lvert\Psi\rangle=0$; one-photon physical states $r=1,2$; helicity $a_{\mathbf p,\pm}=\frac1{\sqrt2}(a^1\mp ia^2)$ | — [[§C13.4 Feynman Rules for QED#^def-c13-4-2|Def. §C13.4.2]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^pr-c6-10-1|Principle §C6.10.1]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-4|Theorem §C6.10.4]], [[§C14.9 Photon Helicity#^def-c14-9-1|Def. §C14.9.1]] |
> | F10 $H$ | ${:}H{:}=\int\frac{d^3p}{(2\pi)^3}E_{\mathbf p}\bigl(-a^{0\dagger}a^0+\sum_{i=1}^3a^{i\dagger}a^i\bigr)$ (as written $+E_0^{(\gamma)}=4E_0$); on physical states only the two transverse quanta count | — [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-1|Theorem §C6.9.1]], [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-5|Theorem §C6.10.5]] |
> | F11 $\mathbf P$ | $\int\frac{d^3p}{(2\pi)^3}\mathbf p\sum_r(-g^{rr})a^{r\dagger}a^r$ | — [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-3|Theorem §C6.9.3]] |
> | F12 $Q$ | none: $A$ is real, the photon is neutral | — [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-2|Theorem §C13.3.2]] |
> | F13 Wightman | $\langle0\vert A^\mu(x)A^\nu(y)\vert0\rangle=-g^{\mu\nu}D_W^{(m=0)}(x-y)$ | — [[§C6.11 Vector-Field Propagators#^thm-c6-11-5|Theorem §C6.11.5]] |
> | F14 $D_F^{\mu\nu}$ (definition) | $D_F^{\mu\nu}(x-y)=\langle0\vert T\{A^\mu(x)A^\nu(y)\}\vert0\rangle=-g^{\mu\nu}D_F^{(m=0)}(x-y)$ ($\xi=1$) | — [[§C6.11 Vector-Field Propagators#^thm-c6-11-6|Theorem §C6.11.6]] |
> | F15 **equation** | $\boxed{\partial_x^2D_F^{\mu\nu}(x-y)=ig^{\mu\nu}\delta^4(x-y)}$ ($\xi=1$); any $\xi$ (HW13 P1 form): $\boxed{(\partial^2)_{\mu\nu}D_F^{\nu\lambda}(x-y)=-i\delta_\mu^\lambda\delta^4(x-y)}$ (→ B2) | — [[§C6.11 Vector-Field Propagators#^thm-c6-11-6|Theorem §C6.11.6]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c13-22-1|Def. §C13.22.1]] |
> | F16 momentum space | $\tilde D_F^{\mu\nu}(k)=\frac{-i}{k^2+i\epsilon}\Bigl[g^{\mu\nu}-(1-\xi)\frac{k^\mu k^\nu}{k^2+i\epsilon}\Bigr]$; Feynman $\frac{-ig^{\mu\nu}}{k^2+i\epsilon}$, Landau $\xi=0$ transverse; $D_{ij}=\frac{+i\delta_{ij}}{k^2}$ normal, $D_{00}=\frac{-i}{k^2}$ wrong sign | — [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-4|Theorem §C13.23.4]], [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-5|Theorem §C13.3.5]], [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-6|Theorem §C13.3.6]] |
> | F17 polarization sums | weighted completeness $\sum_{r=0}^3(-g^{rr})\epsilon^r_\mu\epsilon^{r\ast}_\nu=-g_{\mu\nu}$ (the plain sum is $\mathrm{diag}(1,1,1,1)$); physical $\sum_{\lambda=1,2}\epsilon^{\lambda\ast}_\mu\epsilon^\lambda_\nu\to-g_{\mu\nu}$ **inside** $\mathcal M^\mu\mathcal M^{\nu\ast}$ when $k_\mu\mathcal M^\mu=0$ (→ D3) | — [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-4|Theorem §C13.3.4]], [[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-3|Theorem §C13.17.3]] |
> | F18 external lines | incoming photon $\epsilon_\mu(p)$ ($e^{-ip\cdot x}$), outgoing $\epsilon^\ast_\mu(p)$ ($e^{+ip\cdot x}$); physical polarizations only; photon contractions carry no sign | — [[§C13.4 Feynman Rules for QED#^thm-c13-4-1|Theorem §C13.4.1]], [[§C13.4 Feynman Rules for QED#^thm-c13-4-2|Theorem §C13.4.2]] |
> | F19 C, P, T | not a vault row (inference: $-e\bar\psi\gamma^\mu\psi A_\mu$ is invariant only if $A^\mu$ transforms like $\mathsf V^\mu=\bar\psi\gamma^\mu\psi$): C $A^\mu\to-A^\mu(x)$; P $A^\mu\to\mathcal P^\mu{}_\nu A^\nu(\tilde x)$; T $A^\mu\to\mathcal P^\mu{}_\nu A^\nu(x_T)$; CPT $A^\mu\to-A^\mu(-x)$ | (from the $\mathsf V^\mu$ row — [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-5|Theorem §C15.11.5]]) |
>
> ★ Proca（massive vector，超出课程）：$\mathcal L=-\frac14F^2+\frac12m^2A_\mu A^\mu$ ⇒ $(\partial^2+m^2)A^\nu=0$, $\partial\cdot A=0$；三个 positive-norm polarizations，$\sum_\lambda\varepsilon^\mu\varepsilon^{\nu\ast}=-g^{\mu\nu}+\frac{p^\mu p^\nu}{m^2}$；propagator $\frac{-i(g^{\mu\nu}-p^\mu p^\nu/m^2)}{p^2-m^2+i\epsilon}$。[[§C6.2★ The Proca Field#^mod-c6-2-1|Model §C6.2.1]], [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-5|Theorem §C6.4.5]], [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-7|Theorem §C6.3.7]], [[§C6.11 Vector-Field Propagators#^thm-c6-11-4|Theorem §C6.11.4]]
>
> Panels 之外的 B1 公式：
> - Schrödinger form（$t=0$，creation 项 relabel $\mathbf p\to-\mathbf p$）：
>   - $\phi(\mathbf x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E}}(a_{\mathbf p}+a^\dagger_{-\mathbf p})e^{i\mathbf p\cdot\mathbf x}$
>   - $\pi(\mathbf x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac E2}(a_{\mathbf p}-a^\dagger_{-\mathbf p})e^{i\mathbf p\cdot\mathbf x}$
>   - Dirac $$\psi(\mathbf x)=\int\frac{d^3p}{(2\pi)^3}\frac1{\sqrt{2E}}\sum_s(a^s_{\mathbf p}u^s(p)+b^{s\dagger}_{-\mathbf p}v^s(\tilde p))e^{i\mathbf p\cdot\mathbf x}$$[[§C4.1 Heisenberg Fields#^thm-c4-1-4|Theorem §C4.1.4]], [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-1|Theorem §C8.2.1]]
> - Complex-scalar momenta：
>   - $\pi^\dagger=\dot\phi=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac E2}(a_{\mathbf p}e^{-ip\cdot x}-b^\dagger_{\mathbf p}e^{ip\cdot x})$
>   - $\pi=\dot\phi^\dagger=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac E2}(b_{\mathbf p}e^{-ip\cdot x}-a^\dagger_{\mathbf p}e^{ip\cdot x})$[[§C3.5 The Complex Scalar Field and Its Charge#^thm-c3-5-2|Theorem §C3.5.2]]
> - KG product of the modes：$(f_{\mathbf p},f_{\mathbf q})=(2\pi)^3\delta^3(\mathbf p-\mathbf q)$，$(f^\ast_{\mathbf p},f^\ast_{\mathbf q})=-(2\pi)^3\delta^3(\mathbf p-\mathbf q)$，$(f_{\mathbf p},f^\ast_{\mathbf q})=0$。[[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-3|Theorem §C3.2.3]]
> - Mode extraction（$t=0$）：
>   - $a_{\mathbf p}=(f_{\mathbf p},\phi)=\int d^3x\,e^{-i\mathbf p\cdot\mathbf x}\bigl(\sqrt{\tfrac{E_{\mathbf p}}2}\phi+\tfrac{i}{\sqrt{2E_{\mathbf p}}}\pi\bigr)$，$a^\dagger_{\mathbf p}=-(f^\ast_{\mathbf p},\phi)$
>   - complex $a_{\mathbf p}=(f_{\mathbf p},\phi)$，$b_{\mathbf p}=(f_{\mathbf p},\phi^\dagger)$
>   - Dirac $$b^{s\dagger}_{\mathbf p}=\frac1{\sqrt{2E}}\int d^3x\,e^{-ip\cdot x}v^{s\dagger}(p)\psi$$[[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-5|Theorem §C3.2.5]], [[§C8.2 Mode Expansion and the Anticommutator Algebra#^thm-c8-2-3|Theorem §C8.2.3]]
> - $\int d^3x\,e^{i(\mathbf p\pm\mathbf q)\cdot\mathbf x}=(2\pi)^3\delta^3(\mathbf p\pm\mathbf q)$，再 relabel $\mathbf p\to-\mathbf p$；$E_{-\mathbf p}=E_{\mathbf p}$。[[§C3.2 Mode Expansion and the Mode Algebra#^lem-c3-2-1|Lemma §C3.2.1]]
> - Ladder relations：$[H,a^\dagger_{\mathbf p}]=E_{\mathbf p}a^\dagger_{\mathbf p}$，$[H,a_{\mathbf p}]=-E_{\mathbf p}a_{\mathbf p}$；Dirac $[Q,a^{s\dagger}]=+a^{s\dagger}$，$[Q,b^{s\dagger}]=-b^{s\dagger}$。[[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-7|Theorem §C3.3.7]], [[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-4|Theorem §C8.5.4]]
> - Coherent state：$a_{\mathbf p}|\{\eta\}\rangle=\frac{\eta_{\mathbf p}}{\sqrt{2E_{\mathbf p}}}|\{\eta\}\rangle$
>   - $\mathcal N=e^{-\bar N/2}$，$\bar N=\int\frac{d^3k}{(2\pi)^3}\frac{|\eta_{\mathbf k}|^2}{2E_{\mathbf k}}$
>   - $\langle\phi(x)\rangle=\int\frac{d^3p}{(2\pi)^3}\frac1{2E_{\mathbf p}}(\eta_{\mathbf p}e^{-ip\cdot x}+\eta^\ast_{\mathbf p}e^{ip\cdot x})$
>   - $\langle N\rangle=\bar N$，$\langle\Delta N^2\rangle=\bar N$。[[§C3.6 Coherent States and the Classical Field#^thm-c3-6-2|Theorem §C3.6.2]], [[§C3.6 Coherent States and the Classical Field#^thm-c3-6-4|Theorem §C3.6.4]], [[§C3.6 Coherent States and the Classical Field#^thm-c3-6-6|Theorem §C3.6.6]]

> [!model] 步骤
> **(a) 写 mode expansion**
> 1. Free EOM 的 plane waves，$p^0=+E_{\mathbf p}$：KG $e^{\mp ip\cdot x}$；Dirac $u^s(p)e^{-ip\cdot x}$、$v^s(p)e^{+ip\cdot x}$（→ B5）；Feynman-gauge photon = 四个 massless scalars 乘 $\epsilon^r_\mu(p)$。
> 2. $e^{-ip\cdot x}$ 的系数 = annihilator；$e^{+ip\cdot x}$ 的系数：real field 是 $a^\dagger_{\mathbf p}$，complex/Dirac 是独立的 $b^\dagger_{\mathbf p}$。
> 3. Measure $\int\frac{d^3p}{(2\pi)^3}\frac1{\sqrt{2E_{\mathbf p}}}$；momentum 用 $\partial_t$ 得到（$\partial_te^{\mp ip\cdot x}=\mp iE_{\mathbf p}e^{\mp ip\cdot x}$）。
> 4. 需要 Schrödinger form 时令 $t=0$，creation 项 relabel $\mathbf p\to-\mathbf p$。
>
> **(b) 把 $H$、$\mathbf P$、$Q$ 写成 ladder operators**
> 1. 写成 field 的 integral：$H=\int\mathcal H$；$\mathbf P=-\int\pi\nabla\phi$（real）、$\int\psi^\dagger(-i\nabla)\psi$（Dirac）；$Q=\frac i2\int(\phi^\dagger\pi^\dagger-\pi\phi)$（complex, PS normalization）、$\int\psi^\dagger\psi$（Dirac）。
> 2. 代入展开（conserved charge 可取 $t=0$），两个 field 用不同的 momentum $\mathbf p$、$\mathbf q$。
> 3. $\int d^3x\,e^{i(\mathbf p\pm\mathbf q)\cdot\mathbf x}=(2\pi)^3\delta^3(\mathbf p\pm\mathbf q)$，做掉 $\mathbf q$ integral；之后才令 $E_{\mathbf q}=E_{\mathbf p}$。
> 4. 消去 number-changing terms（$aa$、$a^\dagger a^\dagger$、$ab$、$b^\dagger a^\dagger$）：bosons 系数为零（$H$：$-\frac E4+\frac{\mathbf p^2+m^2}{4E}=0$；$Q$：$\sqrt{E_q/E_p}-\sqrt{E_p/E_q}=0$）或在 $\mathbf p\to-\mathbf p$ 下为奇（$\mathbf P$）；fermions 用 $u^{r\dagger}(p)v^s(\tilde p)=0$。
> 5. Diagonal terms：bosons 带 $E/2$ 或 $\mathbf p/2$；fermions 用 $u^{r\dagger}u^s=v^{r\dagger}v^s=2E\delta^{rs}$。
> 6. Normal order：${:}aa^\dagger{:}=a^\dagger a$（去掉 $E_0$）；fermions ${:}bb^\dagger{:}=-b^\dagger b$。
> 7. 读出每个 quantum 的 energy、species 数、charge；用 $[H,a^\dagger]=Ea^\dagger$ 检查。
>
> **(c) 反解 mode operators；由 ETCR 推 oscillator algebra**
> 1. $a_{\mathbf p}=(f_{\mathbf p},\phi)$，$a^\dagger_{\mathbf p}=-(f^\ast_{\mathbf p},\phi)$；$t=0$ 时把 $\dot\phi$ 换成 $\pi$。
> 2. bilinear 展开 $[a_{\mathbf k},a^\dagger_{\mathbf p}]$；只有 $[\phi(\mathbf x),\pi(\mathbf y)]=i\delta^3$ 和 $[\pi,\phi]=-i\delta^3$ 存活。
> 3. 用 $\delta^3$ 做 $\mathbf y$ integral，再 $\int d^3x\,e^{-i(\mathbf k-\mathbf p)\cdot\mathbf x}=(2\pi)^3\delta^3$；$\frac{E_k+E_p}{2\sqrt{E_kE_p}}\to1$。捷径：$[a_{\mathbf k},a^\dagger_{\mathbf p}]=(f_{\mathbf k},f_{\mathbf p})$。
>
> **(d) Heisenberg equations**
> 1. $i\partial_tO=[O,H]$，$H=\int d^3y\,\mathcal H(y)$；commutators 穿过 $\nabla_y$ 和 $\int d^3y$。
> 2. $[\phi(\mathbf x),H]=i\pi^\ast(\mathbf x)$ ⇒ $\dot\phi=\pi^\ast$（real：$\dot\phi=\pi$）。
> 3. $[\pi(\mathbf x),H]$：gradient term 给 $\nabla\delta^3$，integrate by parts ⇒ $\dot\pi=\nabla^2\phi^\ast-m^2\phi^\ast$；配合 $\pi=\dot\phi^\ast$ 得 $(\partial^2+m^2)\phi^\ast=0$。
>
> **(e) Coherent state**
> 1. $[a_{\mathbf p},K]=\eta_{\mathbf p}/\sqrt{2E_{\mathbf p}}$ 是 c-number ⇒ $[a_{\mathbf p},e^K]=[a_{\mathbf p},K]e^K$ ⇒ eigenvalue。
> 2. Normalization：$\langle0|e^{K^\dagger}e^K|0\rangle=e^{\bar N}$ ⇒ $\mathcal N=e^{-\bar N/2}$。
> 3. Expectation values：先 normal order，再把右边的 $a\to\eta/\sqrt{2E}$、左边的 $a^\dagger\to\eta^\ast/\sqrt{2E}$。

> [!derivation] 推导
> **Real-field $H$ in modes**（Schrödinger form，$t=0$）
> - $\int d^3x\,\frac12\pi^2=\frac12\int\frac{d^3p}{(2\pi)^3}\bigl(-\frac{E}{2}\bigr)(a_{\mathbf p}-a^\dagger_{-\mathbf p})(a_{-\mathbf p}-a^\dagger_{\mathbf p})$（$\mathbf x$ integral 令 $\mathbf q=-\mathbf p$，$(-i)^2=-1$）
> - $\int d^3x\,\frac12[(\nabla\phi)^2+m^2\phi^2]=\frac12\int\frac{d^3p}{(2\pi)^3}\frac{\mathbf p^2+m^2}{2E}(a_{\mathbf p}+a^\dagger_{-\mathbf p})(a_{-\mathbf p}+a^\dagger_{\mathbf p})$（$\nabla\to i\mathbf p$ 与 $i\mathbf q=-i\mathbf p$ 相乘给 $+\mathbf p^2$）
> - $aa$ 与 $a^\dagger a^\dagger$ 的系数：$-\frac E4+\frac{\mathbf p^2+m^2}{4E}=0$（$\mathbf p^2+m^2=E^2$）
> - $H=\int\frac{d^3p}{(2\pi)^3}\frac{E}{2}(a_{\mathbf p}a^\dagger_{\mathbf p}+a^\dagger_{\mathbf p}a_{\mathbf p})$（diagonal terms，relabel $\mathbf p\to-\mathbf p$）
> - $=\int\frac{d^3p}{(2\pi)^3}E\,a^\dagger_{\mathbf p}a_{\mathbf p}+E_0$（$a a^\dagger=a^\dagger a+(2\pi)^3\delta^3(\mathbf 0)$）。[[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-1|Theorem §C3.3.1]], [[§C3.3 Energy, Momentum and the Zero-Point Energy#^thm-c3-3-4|Theorem §C3.3.4]]
>
> **Dirac $Q$ in modes**（HW6 P2 = Midterm 2026 P1(c)）
> - $Q=\int d^3x\,\psi^\dagger\psi=\int\frac{d^3p}{(2\pi)^3}\frac1{2E}\sum_{s,r}[u^{s\dagger}u^r\,a^{s\dagger}a^r+v^{s\dagger}v^r\,b^sb^{r\dagger}+u^{s\dagger}(p)v^r(\tilde p)\,a^{s\dagger}_{\mathbf p}b^{r\dagger}_{-\mathbf p}e^{2iEt}+v^{s\dagger}(p)u^r(\tilde p)\,b^s_{\mathbf p}a^r_{-\mathbf p}e^{-2iEt}]$（modes；$\int d^3x\,e^{i(\mathbf p\mp\mathbf q)\cdot\mathbf x}=(2\pi)^3\delta^3$）
> - $=\sum_s\int\frac{d^3p}{(2\pi)^3}(a^{s\dagger}a^s+b^sb^{s\dagger})$（$u^\dagger(p)v(\tilde p)=0$；$u^{s\dagger}u^r=v^{s\dagger}v^r=2E\delta^{rs}$）
> - $=\sum_s\int\frac{d^3p}{(2\pi)^3}(a^{s\dagger}a^s-b^{s\dagger}b^s)+\text{const}$（$bb^\dagger=-b^\dagger b+(2\pi)^3\delta^3(\mathbf 0)$）；normal order 去掉常数
> - $H$ 同样步骤，但 $v$ 项带 $-E$：$\sum_s\int E(a^\dagger a-bb^\dagger)=\sum_s\int E(a^\dagger a+b^\dagger b)-4E_0$。[[§C8.5 The U(1) Charge, Particles and Antiparticles#^thm-c8-5-3|Theorem §C8.5.3]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-2|Theorem §C8.3.2]], [[§C8.3 Energy, Momentum and the Zero-Point Energy#^thm-c8-3-6|Theorem §C8.3.6]]
>
> **$[a_{\mathbf k},a^\dagger_{\mathbf p}]$ from the ETCR**（HW3 P3）
> - $a_{\mathbf k}=\frac{i}{\sqrt{2E_k}}\int d^3x\,e^{-i\mathbf k\cdot\mathbf x}(\pi-iE_k\phi)$
>   - $a^\dagger_{\mathbf p}=\frac{-i}{\sqrt{2E_p}}\int d^3y\,e^{i\mathbf p\cdot\mathbf y}(\pi+iE_p\phi)$（mode extraction at $t=0$）
> - $[a_{\mathbf k},a^\dagger_{\mathbf p}]=\frac{1}{2\sqrt{E_kE_p}}\int d^3x\,d^3y\,e^{-i\mathbf k\cdot\mathbf x+i\mathbf p\cdot\mathbf y}\bigl(iE_p[\pi(\mathbf x),\phi(\mathbf y)]-iE_k[\phi(\mathbf x),\pi(\mathbf y)]\bigr)$（只剩 $[\phi,\pi]$ 型项）
> - $=\frac{E_p+E_k}{2\sqrt{E_kE_p}}\int d^3x\,e^{-i(\mathbf k-\mathbf p)\cdot\mathbf x}=\frac{E_k+E_p}{2\sqrt{E_kE_p}}(2\pi)^3\delta^3(\mathbf k-\mathbf p)$（$[\pi,\phi]=-i\delta^3$，$[\phi,\pi]=i\delta^3$）
> - $=(2\pi)^3\delta^3(\mathbf k-\mathbf p)$（$\delta^3$ 令 $E_k=E_p$）。[[§C3.2 Mode Expansion and the Mode Algebra#^thm-c3-2-6|Theorem §C3.2.6]]
>
> **Coherent state**（HW3 P4）
> - $[a_{\mathbf p},K^n]=nK^{n-1}[a_{\mathbf p},K]$ ⇒ $[a_{\mathbf p},e^K]=\frac{\eta_{\mathbf p}}{\sqrt{2E_{\mathbf p}}}e^K$（$[a_{\mathbf p},K]$ 是 c-number）
> - $\langle\eta|\eta\rangle=|\mathcal N|^2\langle0|e^{K^\dagger}e^K|0\rangle=|\mathcal N|^2e^{[K^\dagger,K]}=|\mathcal N|^2e^{\bar N}$（$e^Ae^B=e^Be^Ae^{[A,B]}$，$\langle0|K=0$）
> - $\langle N^2\rangle=\int\!\!\int\langle a^\dagger_{\mathbf p}a_{\mathbf p}a^\dagger_{\mathbf q}a_{\mathbf q}\rangle=\bar N^2+\bar N$（把 $a_{\mathbf p}$ 移过 $a^\dagger_{\mathbf q}$ 得一个 $(2\pi)^3\delta^3$）⇒ $\langle\Delta N^2\rangle=\bar N$。[[§C3.6 Coherent States and the Classical Field#^thm-c3-6-6|Theorem §C3.6.6]]

> [!example] HW 实例
> - **HW3 P2(a1)**（complex scalar $S=\int(\partial\phi^\ast\partial\phi-m^2\phi^\ast\phi)$，$\omega_{\mathbf p}=E_{\mathbf p}$）：$\pi=\dot\phi^\ast$，$\pi^\ast=\dot\phi$；ETCR 只在每个 field 和自己的 momentum 之间；$\mathcal H=\pi^\ast\pi+\nabla\phi^\ast\cdot\nabla\phi+m^2\phi^\ast\phi$。
> - **HW3 P2(a2)**：$[\phi(\mathbf x),H]=i\pi^\ast(\mathbf x)$，$[\pi(\mathbf x),H]=i\nabla^2\phi^\ast-im^2\phi^\ast$（integrate by parts）⇒ $(\partial_t^2-\nabla^2+m^2)\phi^\ast=0$。
> - **HW3 P2(b)**：用户从一般解和 reality 推出展开，代入 $H$（gradient 项先 integrate by parts 并用 KG：$\int(\nabla\phi^\dagger\cdot\nabla\phi+m^2\phi^\dagger\phi)=-\int\phi^\dagger\ddot\phi$）
>   - number-changing 项带 $e^{\mp2i\omega t}$，relabel 后由 $[b_{\mathbf p},a_{-\mathbf p}]=0$ 消去
>   - normal order ⇒ $H=\int\frac{d^3p}{(2\pi)^3}\omega_{\mathbf p}(a^\dagger_{\mathbf p}a_{\mathbf p}+b^\dagger_{\mathbf p}b_{\mathbf p})$，两个 mass $m$ 的 species。
>   - 用户另外由 CCR 推出 $[a,a^\dagger]=[b,b^\dagger]=(2\pi)^3\delta^3$（反解 $a_{\mathbf q}=\frac{i}{\sqrt{2\omega_q}}\int d^3x\,e^{iq\cdot x}(\pi^\dagger-i\omega_q\phi)$，$b_{\mathbf q}=\frac{i}{\sqrt{2\omega_q}}\int d^3x\,e^{iq\cdot x}(\pi-i\omega_q\phi^\dagger)$）
>   - 官方解直接假设 algebra，用 Schrödinger form 一行做完（考试用后者）。
> - **HW3 P2(c)**：$Q=\frac i2\int d^3x(\phi^\ast\pi^\ast-\pi\phi)$；number-changing 系数 $\sqrt{\omega_q/\omega_p}-\sqrt{\omega_p/\omega_q}\to0$ ⇒ $Q=\frac12\int\frac{d^3p}{(2\pi)^3}(a^\dagger_{\mathbf p}a_{\mathbf p}-b^\dagger_{\mathbf p}b_{\mathbf p})=\frac12(N_a-N_b)$；只有比值 $-1$ 是物理的。
> - **HW3 P3**（real field，statement 给了 Schrödinger 和 Heisenberg 两种展开与 KG product）：
>   - (a) $\partial_0(f,g)=i\int(f^\ast\partial_0^2g-\partial_0^2f^\ast g)$，KG 之后 integrate by parts 为零
>   - (b) $t=0$ 两项分别给 $\frac12a_{\mathbf p}\mp\frac12a^\dagger_{-\mathbf p}$，和为 $a_{\mathbf p}$
>   - (c) $a^\dagger_{\mathbf p}=-(f^\ast_{\mathbf p},\phi_H)$，double integral 直接算得 $\frac{\omega_k+\omega_p}{2\sqrt{\omega_k\omega_p}}(2\pi)^3\delta^3=(2\pi)^3\delta^3(\mathbf k-\mathbf p)$（官方捷径：$=(f_{\mathbf k},f_{\mathbf p})$）。
> - **HW3 P4**（coherent states）：
>   - (a) $[a_{\mathbf p},K^n]=nK^{n-1}C$，求和 ⇒ eigenvalue $\eta_{\mathbf p}/\sqrt{2E_{\mathbf p}}$
>   - (b) $\mathcal N=\exp(-\frac12\int\frac{d^3k}{(2\pi)^3}\frac{|\eta_k|^2}{2E_k})$
>   - (c) $\overline{\phi(x)}=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_p}(\eta_pe^{-ip\cdot x}+\eta_p^\ast e^{ip\cdot x})$
>   - (d) $\bar N=\int\frac{d^3p}{(2\pi)^3}\frac{|\eta_p|^2}{2E_p}$
>   - (e) $\overline{N^2}=\bar N^2+\bar N$ ⇒ $\langle\Delta N^2\rangle=\bar N$，classical iff $\bar N\gg1$。
> - **HW6 P1**（$\mathbf P=-\int{:}\pi\nabla\phi{:}$）：Heisenberg expansions at $t=0$，$\nabla e^{\mp ip\cdot x}=\pm i\mathbf p\,e^{\mp ip\cdot x}$
>   - $\mathbf P=\int\frac{d^3p}{(2\pi)^3}\frac{\mathbf p}2(a_pa_{-p}+a_pa^\dagger_p+a^\dagger_pa_p+a^\dagger_pa^\dagger_{-p})$
>   - $aa$、$a^\dagger a^\dagger$ 项在 $\mathbf p\to-\mathbf p$ 下等于自身的负值 ⇒ 0
>   - normal order ⇒ $\int\frac{d^3p}{(2\pi)^3}\mathbf p\,a^\dagger_{\mathbf p}a_{\mathbf p}$（去掉的常数本来就是奇函数的 integral，为零）。
> - **HW6 P2**（$Q=\int{:}\psi^\dagger\psi{:}$）：$t=0$ 展开，cross terms 带 $u^{s\dagger}(p)v^r(\tilde p)=0$，diagonal 用 $u^\dagger u=v^\dagger v=2E\delta^{rs}$ ⇒ $\sum_s(a^\dagger a+bb^\dagger)$ ⇒ ${:}bb^\dagger{:}=-b^\dagger b$ ⇒ $Q=\int\frac{d^3p}{(2\pi)^3}\sum_s(a^{s\dagger}_{\mathbf p}a^s_{\mathbf p}-b^{s\dagger}_{\mathbf p}b^s_{\mathbf p})$。
>   - （用户 tex line 181 引的 PS equation numbers 是 (3.61), (3.67)；页面上对应关系是 (3.60), (3.63), (3.65)；内容无误。）
> - **HW5 P4(b)**：$P^i=\int d^3x\,T^{0i}=\int d^3x\,i\bar\psi\gamma^0\partial^i\psi$ ⇒ $\mathbf P=\int d^3x\,\psi^\dagger(-i\nabla)\psi$（Noether 部分 → A3）；ladder form（Midterm 2017 P1(c)）= PS (3.105) $\int\frac{d^3p}{(2\pi)^3}\sum_s\mathbf p(a^{s\dagger}a^s+b^{s\dagger}b^s)$。
> - **Midterm 2026 P1(c)**：只问结果 $Q=\int\frac{d^3p}{(2\pi)^3}\sum_s(a^{s\dagger}_pa^s_p-b^{s\dagger}_pb^s_p)$（用户写了 $d^3x$ 的 measure，满分；正确 measure 是 $\frac{d^3p}{(2\pi)^3}$）。
> - HW3 P1（invariant measure $\int\frac{d^4p}{(2\pi)^4}2\pi\delta(p^2-m^2)\theta(p^0)=\int\frac{d^3p}{(2\pi)^32E}$）→ A1。

> [!caution] 易错点
> - Complex field 的 $e^{+ip\cdot x}$ 系数是 $b^\dagger$，不是 $a^\dagger$；$\phi^\dagger$ 里是 $b\,e^{-ip\cdot x}+a^\dagger e^{ip\cdot x}$。
> - $\pi=\dot\phi^\ast$ 与 $\phi$ 配对（不是 $\dot\phi$）；混淆会破坏所有 commutators。
> - $\nabla e^{-ip\cdot x}=+i\mathbf p\,e^{-ip\cdot x}$；$\partial_0f^\ast_{\mathbf p}=+iE_{\mathbf p}f^\ast_{\mathbf p}$。
> - $\sqrt{E_q/E_p}$ 在 $\delta^3$ 起作用之前不是 1。
> - $(f,g)$ 对 $f$ antilinear：$a^\dagger=-(f^\ast,\phi)$；KG product indefinite。
> - $Q$ 有 $-b^\dagger b$，$H$ 与 $\mathbf P$ 是 $+b^\dagger b$：不要把 $Q$ 的负号搬过去；Dirac zero-point energy 为负（$-4E_0$）。
> - Fermion normal ordering 的符号 ${:}bb^\dagger{:}=-b^\dagger b$ 就是 $Q$ 中负号的全部来源。
> - 用 $u^\dagger(p)v(\tilde p)=0$（opposite three-momenta）消 cross terms，不是 $\bar uv$；$u^\dagger(p)v(p)\ne0$。
> - Coherent state：先 reorder（$a^\dagger$ 左，$a$ 右）再替换；$\bar N$ 里是 $\frac1{2E}$，不是 $\frac1{\sqrt{2E}}$。
> - HW2 的 Noether charge 与 HW3 的 $Q$ 差 $-2$：$Q_{\rm PS}=-\frac12\int j^0$，$j^\mu=i(\phi\partial^\mu\phi^\ast-\phi^\ast\partial^\mu\phi)$。

> [!remark] 自检
> - $[H,a^\dagger_{\mathbf p}]=E_{\mathbf p}a^\dagger_{\mathbf p}$；Dirac $[Q,b^{s\dagger}]=-b^{s\dagger}$（antiparticle charge $-1$）。
> - $H\ge0$ after normal ordering；$\mathbf P$ 的常数是奇函数的 integral，自动为零。
> - Dimensions：$[a_{\mathbf p}]=-\frac32$（由 $[a,a^\dagger]=(2\pi)^3\delta^3$），$\int\frac{d^3p}{(2\pi)^3}E\,a^\dagger a$ 有 dimension 1。
> - Photon：只有 $r=1,2$ 进入 physical $H$；$\epsilon^0+\epsilon^3\propto p$ 是 pure gauge。
> - Coherent state：$\langle\Delta N^2\rangle=\langle N\rangle$（Poisson）。

> [!abstract] PS 对照
> - Real scalar：ETCR (2.20) p. 20；modes、$H$ (2.25)–(2.31) p. 21（反解 PS 只说 "easy to derive but rarely needed"）；$\mathbf P$ (2.33) p. 22；Heisenberg (2.44)–(2.47) pp. 25–26；coherent/source (2.61)–(2.66) pp. 32–33。
> - Complex scalar：Problem 2.2 p. 33（$Q$ 的 normalization $\frac i2\int(\phi^\ast\pi^\ast-\pi\phi)$ = HW3）。PS (2.16) 的 current（$\Delta\phi=+i\phi$）给 $\int j^0=N_b-N_a$：与 Problem 2.2 符号相反。
> - Dirac：(3.99)–(3.101) p. 58（modes、anticommutators），$H$ (3.104)、$\mathbf P$ (3.105) p. 58，$Q$ (3.113) p. 62；spinor orthogonality (3.60), (3.63), (3.65) p. 48。PS 说 "drop the infinite constant"；course 写 ${:}bb^\dagger{:}=-b^\dagger b$，结果相同。
> - Photon：QED rules 中 $\epsilon^r_\mu$ (4.131) pp. 123–124；course 记号 $a^r_{\mathbf p}$、$-g^{rs}$。
> - 记号：Lectures 4–5 写 $\omega_{\mathbf p}$，PS 写 $E_{\mathbf p}$。
>
> ---

### B2 Green's functions & propagators
*覆盖：Lectures 5–6, 17, 18 · HW4 P1–P4, HW9 P1, HW13 P1(c)–(g) · Midterm 2026 P1(b), Midterm 2017 P2 · PS (2.50)–(2.60) pp. 27–31, (3.114)–(3.121) pp. 62–63, (9.51)–(9.58) pp. 294–297*

> [!principle] 这块解决什么题
> - "Write the equation $D_F$ / $S_F$ / $D_F^{\mu\nu}$ satisfies"：答案是 (differential operator)·$G=\pm i\delta^4$，**不是** definition $\langle0|T\phi\phi|0\rangle$（Midterm 2026 P1(b) 唯一丢分处）。
> - "Show $D_F$ (or $S_F$) is a Green's function" from its definition（HW4 P4(c), HW9 P1(b)）。
> - "Find $S_F$ from the mode expansion as a differential operator on $D_W$"（HW9 P1(a)）；"solve the Green's-function equation by Fourier transform"（HW9 P1(c)）；"show consistency with $D_F=\theta D_W+\theta D_W$"（HW9 P1(d)）。
> - "Find $\tilde D^{-1}_{\mu\nu}$; show it has no inverse; find the photon propagator with gauge parameter $\xi$"（HW13 P1(c)–(g)）。
> - Contour integrals：residues，哪边 close，$\frac1{x\mp i\epsilon}$ 的实部虚部（HW4 P1–P2）；two-point functions 的 closed form 与 long-distance behaviour（HW4 P2–P3）。

> [!definition] 概念
> - **Wightman function** $D_W(x-y)\equiv\langle0|\phi(x)\phi(y)|0\rangle=\int\frac{d^3p}{(2\pi)^32E_{\mathbf p}}e^{-ip\cdot(x-y)}$：vacuum correlation（PS 叫 $D$），homogeneous KG solution，Lorentz invariant；spacelike 处不为零（$\sim e^{-mr}$）——它是 correlation，不是 influence。[[§C4.2 The Wightman Function#^def-c4-2-1|Def. §C4.2.1]], [[§C4.2 The Wightman Function#^thm-c4-2-3|Theorem §C4.2.3]], [[§C4.2 The Wightman Function#^thm-c4-2-4|Theorem §C4.2.4]]
> - **Commutator function** $D$：$iD(x-y)\equiv\langle0|[\phi(x),\phi(y)]|0\rangle=D_W(x-y)-D_W(y-x)$，是 c-number；**microcausality**：$D=0$ for $(x-y)^2<0$，spacelike 的测量互不影响。**Hadamard function** $D_1\equiv\langle0|\{\phi(x),\phi(0)\}|0\rangle$。由 $D_W(-x)=D_W(x)^\ast$：$D=2\,\mathrm{Im}\,D_W$，$D_1=2\,\mathrm{Re}\,D_W$。[[§C4.5 Microcausality and the Commutator Function#^def-c4-5-1|Def. §C4.5.1]], [[§C4.5 Microcausality and the Commutator Function#^def-c4-5-2|Def. §C4.5.2]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-2|Theorem §C4.5.2]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-3|Theorem §C4.5.3]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-5|Theorem §C4.5.5]]
>
> ![[ph-qft-c2-5-2.svg|500]]
> *Commutator function $D$ 在哪里非零。(a) $m=0$：只在 light cone 上（Huygens' principle）。(b) $m>0$：light cone 加上 cone 内的 $J_1$ tail（虚线是 $J_1(m\sqrt{\xi^2})=0$ 的 hyperbolas，蓝 $D>0$、红 $D<0$）；cone 外 $D=0$，即 microcausality。(c) 决定 $\phi(x)$ 的 data：$m>0$ 是较早 slice 上的整个 ball，$m=0$ 只有它的 surface。*
>
> - **Green's function**：满足 (KG operator)$G=-i\delta^4$ 的 distribution（Dirac：$(i\slashed\partial-m)S=+i\delta^4$）。equation 不唯一确定它：差一个 homogeneous solution。在 momentum space 里 $p^0$ integral 的 contour 就是 boundary condition——retarded（两个 pole 都从上方绕过）、Feynman（$-E$ 下方、$+E$ 上方）。每个 contour 都满足同一个 equation。[[§C4.6 Green's Functions and Contours#^def-c4-6-1|Def. §C4.6.1]], [[§C4.6 Green's Functions and Contours#^def-c4-6-2|Def. §C4.6.2]], [[§C4.6 Green's Functions and Contours#^thm-c4-6-3|Theorem §C4.6.3]], [[§C4.6 Green's Functions and Contours#^thm-c4-6-2|Theorem §C4.6.2]]
>
> ![[ph-qft-c2-6-1.svg|460]]
> *绕过 poles $p^0=\pm E$ 的四种 contour 与它们定义的 Green's functions：retarded（两个 pole 都从上方绕过）$D_R=\theta(\xi^0)\,iD$，advanced（都从下方），Feynman（$-E$ 下方、$+E$ 上方）$D_F=\langle0|T\phi\phi|0\rangle$，anti-Feynman（反过来）。四个都满足同一个 equation：contour 就是 boundary condition。*
>
> - **Retarded function** $D_R(x-y)=\theta(x^0-y^0)\langle0|[\phi(x),\phi(y)]|0\rangle=\theta(x^0-y^0)\,iD(x-y)$：只在 forward light cone 内非零，classical causal response。[[§C4.6 Green's Functions and Contours#^thm-c4-6-5|Theorem §C4.6.5]]
> - **Time-ordered product / Feynman propagator** $D_F(x-y)=\langle0|T\{\phi(x)\phi(y)\}|0\rangle$：较晚的 field 放左边。$i\epsilon$ prescription $\frac{i}{p^2-m^2+i\epsilon}$ 的意思：positive frequency 向未来传播，negative frequency 向过去（$t>0$ 时 close below 得 $D_W(x-y)$，$t<0$ 得 $D_W(y-x)$）。[[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^def-c4-7-1|Def. §C4.7.1]], [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]]
> - **Fermionic time ordering** 带负号：$T\{\psi(x)\bar\psi(y)\}=\theta(x^0-y^0)\psi\bar\psi-\theta(y^0-x^0)\bar\psi\psi$。这个负号让两个 $\delta(x^0-y^0)$ 项合成 equal-time **anti**commutator，所以 $S_F$ 是 Green's function；它也让 $T$ 对 spacelike separation 与 frame 无关。[[§C8.8 Green's Functions and the Dirac Feynman Propagator#^def-c8-8-2|Def. §C8.8.2]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-7|Theorem §C8.8.7]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-2|Theorem §C8.8.2]]
> - **Kernel 与 propagator 的关系**：free action 写成 $S_0=\frac12\int A\,K\,A$ 时 propagator 满足 $KD=i\delta^4$，momentum space 里 $\tilde D=i\tilde K^{-1}$。Scalar（$(\partial^2+m^2)D=-i\delta$）和 HW13 的 photon form 都带"operator 的相反整体符号"，所以那里写 $-i\delta$。Inverse propagator $\tilde D^{-1}=i\times$(operator symbol)，scalar 类比 $-i(k^2-m^2)$。[[§C6.11 Vector-Field Propagators#^rem-c6-11-5|§C6.11, Remark: One normalization for every propagator]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c13-22-2|Def. §C13.22.2]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-6|Theorem §C13.22.6]]
> - **Gauge invariance ⇒ singular Maxwell kernel**：$i(k^2g_{\mu\nu}-k_\mu k_\nu)$ 把 pure-gauge 方向 $k^\nu$ 映到零（null vector），没有 inverse，所以没有 photon Green's function；加 gauge-fixing term $-\frac1{2\xi}(\partial\cdot A)^2$ 后可逆。$\xi=1$ Feynman，$\xi=0$ Landau（transverse），$\xi\to\infty$ 回到 Maxwell。$k^\mu k^\nu$ 项在 conserved currents 之间消失，amplitudes 与 $\xi$ 无关（Ward identity → D3）。[[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-22-7|Theorem §C13.22.7]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-4|Theorem §C13.23.4]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-7|Theorem §C13.23.7]]
>
> ![[ph-qft-c8a-21-1.svg|480]]
> *Photon kernel 作用在 $\tilde A(k)$ 的四维空间上（$k^2\neq0$）：沿 $k_\mu$ 的一维（pure gauge）加上与 $k$ 正交的三维。(a) Maxwell：$\tilde D_F^{-1}=ik^2P_T$，沿 $k$ 的 eigenvalue 是 0（null vector），所以没有 inverse。(b) gauge fixed：$\tilde D_F^{-1}=ik^2(P_T+\frac1\xi P_L)$，沿 $k$ 的 eigenvalue 变成 $ik^2/\xi$，kernel 可逆。*
>
> - **Distributions**：$\delta(f(x))$、$\frac1{x\mp i\epsilon}$、$\theta\cdot D_W$ 的乘积都按 distribution 理解；$\partial_t\theta(t)=\delta(t)$ 是推导 Green's-function equation 的关键。[[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]], [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-4|Theorem §C4.7.4]]

> [!theorem] 公式
> - **四个 Green's-function equations**：$(\partial_x^2+m^2)D_F(x-y)=-i\delta^4(x-y)$
>   - $(i\slashed\partial_x-m)S_F(x-y)=+i\delta^4(x-y)\,\mathbb 1$
>   - $\partial_x^2D_F^{\mu\nu}(x-y)=+ig^{\mu\nu}\delta^4(x-y)$（Feynman gauge）
>   - general $\xi$（HW13 form）$$\bigl[-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu\bigr]D_F^{\nu\lambda}(x-y)=-i\delta_\mu^\lambda\delta^4(x-y)$$ — [[§C4.6 Green's Functions and Contours#^def-c4-6-1|Def. §C4.6.1]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-1|Theorem §C8.8.1]], [[§C6.11 Vector-Field Propagators#^thm-c6-11-6|Theorem §C6.11.6]], [[§C13.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c13-22-1|Def. §C13.22.1]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-4|Theorem §C13.23.4]]
> - $D_F(x-y)=\theta(x^0-y^0)D_W(x-y)+\theta(y^0-x^0)D_W(y-x)=D_R(x-y)+D_W(y-x)$；$(\partial^2+m^2)D_W=0$。[[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]], [[§C4.2 The Wightman Function#^thm-c4-2-4|Theorem §C4.2.4]]
> - Momentum space：$\tilde D_F(p)=\frac{i}{p^2-m^2+i\epsilon}$
>   - $\tilde D_R=\frac{i}{(p^0+i\epsilon)^2-E_{\mathbf p}^2}$
>   - $\tilde S_F(p)=\frac{i(\slashed p+m)}{p^2-m^2+i\epsilon}=\frac{i}{\slashed p-m+i\epsilon}$
>   - $S_C=(i\slashed\partial+m)D_C$ for every contour $C$。[[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]], [[§C4.6 Green's Functions and Contours#^thm-c4-6-5|Theorem §C4.6.5]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-1|Theorem §C8.8.1]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-8|Theorem §C8.8.8]]
> - Dirac two-point functions：$\langle0|\psi_a(x)\bar\psi_b(y)|0\rangle=(i\slashed\partial_x+m)D_W(x-y)$
>   - $\langle0|\bar\psi_b(y)\psi_a(x)|0\rangle=-(i\slashed\partial_x+m)D_W(y-x)$
>   - $S_F=\theta(x^0-y^0)(i\slashed\partial_x+m)D_W(x-y)+\theta(y^0-x^0)(i\slashed\partial_x+m)D_W(y-x)$（$\slashed\partial$ 不作用在 $\theta$ 上）$=(i\slashed\partial_x+m)D_F(x-y)$。[[§C8.7 Wightman Functions, the Anticommutator Function and Microcausality#^thm-c8-7-1|Theorem §C8.7.1]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^def-c8-8-2|Def. §C8.8.2]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-3|Theorem §C8.8.3]]
> - Photon：$\tilde D^{-1}_{F\,\mu\nu}(k)=i[k^2g_{\mu\nu}-(1-\frac1\xi)k_\mu k_\nu]$
>   - $\tilde D_F^{\nu\lambda}(k)=\frac{-i}{k^2+i\epsilon}\Bigl[g^{\nu\lambda}-(1-\xi)\frac{k^\nu k^\lambda}{k^2+i\epsilon}\Bigr]$
>   - Feynman $\frac{-ig^{\nu\lambda}}{k^2+i\epsilon}$
>   - $k_\nu\tilde D^{\nu\lambda}=-i\xi k^\lambda/k^2$。 — [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-3|Theorem §C13.23.3]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-4|Theorem §C13.23.4]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-7|Theorem §C13.23.7]]
> - Tensor inverse：$T_{\mu\nu}=ag_{\mu\nu}+bk_\mu k_\nu$ ⇒ $$(T^{-1})^{\nu\lambda}=\frac1a\bigl[g^{\nu\lambda}-\frac{b}{a+bk^2}k^\nu k^\lambda\bigr]$$存在 iff $a\ne0$ 且 $a+bk^2\ne0$
>   - projectors $P_T=g-\frac{kk}{k^2}$、$P_L=\frac{kk}{k^2}$：$\tilde D^{-1}=ik^2(P_T+\frac1\xi P_L)$ ⇒ $\tilde D=\frac{-i}{k^2}(P_T+\xi P_L)$。 — [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-5|Theorem §C13.23.5]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-6|Theorem §C13.23.6]]
> - Contour toolkit：$\oint_{|z|=R}z^ndz=2\pi i\,\delta_{n,-1}$（counterclockwise；clockwise $-2\pi i$）
>   - $\mathrm{Res}_{z_0}\frac gh=\frac{g(z_0)}{h'(z_0)}$
>   - $|e^{-ip^0t}|=e^{t\,\mathrm{Im}\,p^0}$ ⇒ $t>0$ close below
>   - $\int\frac{dp^0}{2\pi}\frac{i\,e^{-ip^0t}}{p^2-m^2+i\epsilon}=\frac{e^{-iE|t|}}{2E}$。[[§CA.5 Contour Integration#^thm-ca-5-1|Theorem §CA.5.1]], [[§CA.5 Contour Integration#^thm-ca-5-4|Theorem §CA.5.4]], [[§CA.5 Contour Integration#^thm-ca-5-5|Theorem §CA.5.5]], [[§CA.5 Contour Integration#^thm-ca-5-6|Theorem §CA.5.6]]
> - $\frac1{x\mp i\epsilon}=\mathcal P\frac1x\pm i\pi\delta(x)$；$\frac{\epsilon}{x^2+\epsilon^2}\to\pi\delta(x)$；所以 $\frac{i}{x+i\epsilon}=i\mathcal P\frac1x+\pi\delta(x)$。
>   - $\delta(f(x))=\sum_i\frac{\delta(x-x_i)}{|f'(x_i)|}$：$\delta(p^2-m^2)=\frac{\delta(p^0-E)+\delta(p^0+E)}{2E}$。 — [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]]
> - Closed forms：$m=0$：$D_W=-\frac1{4\pi^2}\frac1{(t-i\epsilon)^2-r^2}$，$D=-\frac1{2\pi}\mathrm{sgn}(t)\delta(x^2)=-\frac1{4\pi r}[\delta(t-r)-\delta(t+r)]$，$D_1=-\frac1{2\pi^2}\mathcal P\frac1{x^2}$
>   - $m>0$ spacelike（$r=\sqrt{-x^2}$）：$D_W=\frac{m}{4\pi^2r}K_1(mr)$，$D=0$，$D_1=2D_W\simeq\sqrt{\frac{m}{8\pi^3r^3}}e^{-mr}$
>   - short distance $D_W\to\frac1{4\pi^2r^2}$
>   - $K_\nu(z)\simeq\sqrt{\frac\pi{2z}}e^{-z}(1+\frac{4\nu^2-1}{8z})$。 — [[§C4.3 Explicit Forms of the Wightman Function#^thm-c4-3-2|Theorem §C4.3.2]], [[§C4.3 Explicit Forms of the Wightman Function#^thm-c4-3-3|Theorem §C4.3.3]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-8|Theorem §C4.5.8]], [[§C4.5 Microcausality and the Commutator Function#^thm-c4-5-9|Theorem §C4.5.9]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-4|Theorem §CA.6.4]]

> [!model] 步骤
> **(a) "Which equation does it satisfy?"——从 definition 推（scalar）**
> 1. $D_F=\theta(x^0-y^0)\langle[\phi(x),\phi(y)]\rangle+D_W(y-x)$；最后一项被 $\partial^2+m^2$ 消掉。
> 2. $\partial_0[\theta\,[\phi(x),\phi(y)]]=\delta(x^0-y^0)[\phi(x),\phi(y)]+\theta[\dot\phi(x),\phi(y)]$，第一项是 equal-time commutator $=0$。
> 3. 再一次 $\partial_0$：$\delta(x^0-y^0)[\pi(x),\phi(y)]+\theta[\ddot\phi(x),\phi(y)]$；第二项与 $-\nabla^2+m^2$ 合起来由 KG 为零。
> 4. $[\pi(x),\phi(y)]_{x^0=y^0}=-i\delta^3(\mathbf x-\mathbf y)$ ⇒ $(\partial_x^2+m^2)D_F(x-y)=-i\delta^4(x-y)$。
>
> **(b) Dirac**
> 1. $S_F=\theta(x^0-y^0)\langle\psi_a\bar\psi_b\rangle-\theta(y^0-x^0)\langle\bar\psi_b\psi_a\rangle$。
> 2. 作用 $(i\slashed\partial_x-m)$；作用在 field 上的项由 Dirac equation 为零；只有 $\partial_0$ 打到 $\theta$。
> 3. 两个 $\delta$ 项因 fermionic minus 相加：$i\gamma^0\delta(x^0-y^0)\langle\{\psi_a(x),\bar\psi_b(y)\}\rangle$。
> 4. $\{\psi_a,\bar\psi_b\}_{\rm ET}=(\gamma^0)_{ab}\delta^3$，$(\gamma^0)^2=1$ ⇒ $i\delta^4\mathbb 1$。
>
> **(c) Fourier route（求 propagator）**
> 1. $G(x-y)=\int_C\frac{d^4p}{(2\pi)^4}\tilde G(p)e^{-ip\cdot(x-y)}$，$\delta^4=\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot(x-y)}$；$\partial_\mu\to-ip_\mu$，$i\slashed\partial\to\slashed p$，$\partial^2\to-p^2$。
> 2. 解 symbol equation：$(-p^2+m^2)\tilde D=-i$；$(\slashed p-m)\tilde S=i$ ⇒ 乘 $(\slashed p+m)$，$\slashed p\slashed p=p^2$。
> 3. 选 contour（= boundary condition）：Feynman $+i\epsilon$。
> 4. 回 $x$ space 用 residues：$t>0$ close below（clockwise，$-2\pi i\sum\mathrm{Res}$）。
>
> **(d) Modes route（HW9 P1(a)）**
> 1. 代入展开；只有 $\langle0|aa^\dagger|0\rangle$、$\langle0|bb^\dagger|0\rangle$ 存活。
> 2. Spin sums $\sum u\bar u=\slashed p+m$，$\sum v\bar v=\slashed p-m$（→ B5）。
> 3. $\slashed p\,e^{-ip\cdot(x-y)}=i\slashed\partial_x e^{-ip\cdot(x-y)}$，$\slashed p\,e^{-ip\cdot(y-x)}=-i\slashed\partial_x e^{-ip\cdot(y-x)}$；用 $\theta$ 组装（fermion minus）。
>
> **(e) 反演 kernel（HW13 P1(c)–(g)）**
> 1. Operator（由 A2 的 EOM）：$(\partial^2)_{\mu\nu}=-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$。
> 2. Green's function 定义：$(\partial^2)_{\mu\nu}D_F^{\nu\lambda}(x-y)=-i\delta^4(x-y)\delta_\mu^\lambda$（于是 $A^\nu=i\int d^4y\,D_F^{\nu\lambda}(x-y)J_\lambda(y)$）。
> 3. Fourier（$\partial_\mu\to-ik_\mu$）：$[k^2g_{\mu\nu}-(1-\frac1\xi)k_\mu k_\nu]\tilde D_F^{\nu\lambda}=-i\delta_\mu^\lambda$ ⇒ $\tilde D^{-1}_{\mu\nu}=i[\cdots]$。
> 4. Maxwell（$\frac1\xi\to0$）：检查 $k^\nu$ 是否 null vector ⇒ no inverse。
> 5. Ansatz $\tilde D^{\nu\lambda}=Ag^{\nu\lambda}+Bk^\nu k^\lambda$（只有 $g$ 与 $k$ 可用），乘出来分别 match $\delta_\mu^\lambda$ 和 $k_\mu k^\lambda$ 的系数；或用 projectors。
> 6. 恢复 $i\epsilon$；检查 $\xi=1$ 给 $\frac{-ig}{k^2}$。
>
> **(f) Closed form of a two-point function**
> 1. 用 Lorentz invariance 选 frame（spacelike：$t=0$；timelike：$\mathbf x=0$）。
> 2. 球坐标，$\int_{-1}^1e^{ipru}du=\frac{2\sin pr}{pr}$ ⇒ $D_W=\frac1{4\pi^2r}\int_0^\infty dp\,\frac pE\,e^{-iEt}\sin pr$。
> 3. Regulate（$t\to t-i\epsilon$ 或 $e^{-\epsilon p}$）；$m=0$ elementary integral，$m>0$ 用 Bessel / 绕 branch cut；$\epsilon\to0$ 之前先合并分式。
> 4. $D=2\,\mathrm{Im}\,D_W$，$D_1=2\,\mathrm{Re}\,D_W$；检查 parity 与 spacelike $D=0$。

> [!derivation] 推导
> **$(\partial^2+m^2)D_F=-i\delta^4$**（$t=x^0-y^0$，$\xi\equiv x-y$；HW4 P4(c)）
> - $D_F=\theta(t)D_W(\xi)+\theta(-t)D_W(-\xi)$
> - $\partial_0D_F=\delta(t)[D_W(\xi)-D_W(-\xi)]+\theta(t)\partial_0D_W(\xi)+\theta(-t)\partial_0D_W(-\xi)$（$\partial_t\theta(\pm t)=\pm\delta(t)$）；方括号 $=\langle[\phi(x),\phi(y)]\rangle_{t=0}=0$
> - $\partial_0^2D_F=\delta(t)\langle[\pi(x),\phi(y)]\rangle+\theta(t)\partial_0^2D_W(\xi)+\theta(-t)\partial_0^2D_W(-\xi)$；$\delta(t)\langle[\pi,\phi]\rangle=-i\delta^4$（ETCR）
> - $(\partial^2+m^2)D_F=-i\delta^4+\theta(t)(\partial^2+m^2)D_W(\xi)+\theta(-t)(\partial^2+m^2)D_W(-\xi)=-i\delta^4$（$(\partial^2+m^2)D_W=0$）。[[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-5|Theorem §C4.7.5]]
>
> **$(i\slashed\partial-m)S_F=i\delta^4\mathbb 1$**（HW9 P1(b)）
> - $S_F=\theta(t)\langle\psi_a\bar\psi_b\rangle-\theta(-t)\langle\bar\psi_b\psi_a\rangle$
> - $(i\slashed\partial-m)S_F=i\gamma^0\delta(t)[\langle\psi_a\bar\psi_b\rangle+\langle\bar\psi_b\psi_a\rangle]$（$(i\slashed\partial-m)\psi=0$；只有 $\partial_0$ 打到 $\theta$；fermion $-$ 变 $+$）
> - $=i\gamma^0\delta(t)\{\psi_a,\bar\psi_b\}=i\gamma^0\gamma^0\delta^4=i\delta^4\mathbb 1$（$\{\psi_a,\bar\psi_b\}_{\rm ET}=\gamma^0_{ab}\delta^3$）。[[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-5|Theorem §C8.8.5]], [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-7|Theorem §C8.8.7]]
> - 一致性：$(i\slashed\partial-m)(i\slashed\partial+m)=-(\partial^2+m^2)$，所以 $S_F=(i\slashed\partial+m)D_F$ 给 $-(-i\delta^4)=+i\delta^4$。
>
> **Fourier：$\tilde S$**（HW9 P1(c)）
> - $(i\slashed\partial_x-m)\int_C\frac{d^4p}{(2\pi)^4}\tilde S(p)e^{-ip\cdot(x-y)}=\int_C\frac{d^4p}{(2\pi)^4}(\slashed p-m)\tilde S(p)e^{-ip\cdot(x-y)}$（$i\partial_\mu e^{-ip\cdot x}=p_\mu e^{-ip\cdot x}$）
> - $=i\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot(x-y)}$ ⇒ $(\slashed p-m)\tilde S=i\mathbb 1$（$\delta^4$ 的 integral 可以 deform 到 $C$：integrand entire）
> - $\tilde S=\frac{i(\slashed p+m)}{(\slashed p-m)(\slashed p+m)}=\frac{i(\slashed p+m)}{p^2-m^2}$（$\slashed p\slashed p=p^2$）⇒ $S_C=(i\slashed\partial_x+m)D_C$。[[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-1|Theorem §C8.8.1]]
>
> **$p^0$ integral → $\theta D_W+\theta D_W$**
> - $\int\frac{dp^0}{2\pi}\frac{i\,e^{-ip^0t}}{(p^0-E+i\epsilon)(p^0+E-i\epsilon)}$poles $p^0=E-i\epsilon$（下）、$-E+i\epsilon$（上）
> - $t>0$：close below，clockwise：$\frac{1}{2\pi}(-2\pi i)\frac{i\,e^{-iEt}}{2E}=\frac{e^{-iEt}}{2E}$（$|e^{-ip^0t}|=e^{t\,\mathrm{Im}\,p^0}$）
> - $t<0$：close above，counterclockwise：$\frac{1}{2\pi}(2\pi i)\frac{i\,e^{iEt}}{-2E}=\frac{e^{iEt}}{2E}$
> - 合起来 $\frac{e^{-iE|t|}}{2E}$；再做 $\int\frac{d^3p}{(2\pi)^3}e^{i\mathbf p\cdot\mathbf x}$ ⇒ $D_F=\theta(t)D_W(x-y)+\theta(-t)D_W(y-x)$。[[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-2|Theorem §C4.7.2]]
>
> ![[ph-qft-rev-b2-1.svg|500]]
> *$p^0$ integral 的 contour closure（Feynman poles：$E-i\epsilon$ 在下，$-E+i\epsilon$ 在上）。(a) $t>0$：$|e^{-ip^0t}|=e^{t\,\mathrm{Im}\,p^0}$，所以在下半平面 close，clockwise，只包住 $E-i\epsilon$，得 $\frac{e^{-iEt}}{2E}$：positive frequency 向未来传播。(b) $t<0$：在上半平面 close，counterclockwise，包住 $-E+i\epsilon$，得 $\frac{e^{iEt}}{2E}$。合起来是 $\frac{e^{-iE|t|}}{2E}$。*
>
> **Photon kernel inversion**（HW13 P1(c)–(g)）
> - $\partial\to-ik$：$\tilde D^{-1}_{\mu\nu}=i[k^2g_{\mu\nu}-(1-\frac1\xi)k_\mu k_\nu]$
> - Maxwell（$\frac1\xi\to0$）：$i(k^2g_{\mu\nu}-k_\mu k_\nu)k^\nu=i(k^2k_\mu-k_\mu k^2)=0$：null vector（pure gauge），no inverse ⇒ gauge fix
> - Ansatz $\tilde D^{\nu\lambda}=Ag^{\nu\lambda}+Bk^\nu k^\lambda$（只有 $g$、$k$）：$$\tilde D^{-1}_{\mu\nu}\tilde D^{\nu\lambda}=iAk^2\delta_\mu^\lambda+i[\frac{Bk^2}\xi-A(1-\frac1\xi)]k_\mu k^\lambda$$
> - $=\delta_\mu^\lambda$ ⇒ $A=-\frac i{k^2}$，$B=\frac{\xi-1}{k^2}A=-\frac{i(\xi-1)}{k^4}$（每个 structure 单独 match）
> - Projectors：$\tilde D^{-1}=ik^2(P_T+\frac1\xi P_L)$ ⇒ $\tilde D=\frac{-i}{k^2}(P_T+\xi P_L)$（$P_T^2=P_T$，$P_L^2=P_L$，$P_TP_L=0$）。[[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-4|Theorem §C13.23.4]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-6|Theorem §C13.23.6]]
>
> **Massless $D_W$**（HW4 P2(a)，$\rho=|\mathbf p|$）
> - $D_W=\frac{1}{(2\pi)^2r}\int_0^\infty d\rho\,e^{-i\rho(t-i\epsilon)}\sin\rho r$（$\varphi$ integral $2\pi$，$\int_{-1}^1e^{i\rho ru}du=\frac{2\sin\rho r}{\rho r}$，$\frac{\rho^2}{2\rho}$）
> - $=\frac{1}{8\pi^2ir}\Bigl[\frac{1}{i(t-i\epsilon-r)}-\frac{1}{i(t-i\epsilon+r)}\Bigr]$（$\int_0^\infty e^{-\rho a}d\rho=\frac1a$，$\mathrm{Re}\,a>0$）
> - $=-\frac1{4\pi^2}\frac1{(t-i\epsilon)^2-r^2}$（合并分式，再 $\epsilon\to0$）。[[§C4.3 Explicit Forms of the Wightman Function#^thm-c4-3-2|Theorem §C4.3.2]]

> [!example] HW 实例
> - **HW4 P1**（contour survival guide）：(a)–(d) $z=Re^{i\phi}$ ⇒ $\oint z^ndz=2\pi i\,\delta_{n,-1}$（clockwise $-2\pi i$）
>   - (e) ML estimate $|\int_{\rm arc}|\le\pi L/(L^2-1)\to0$
>   - (f) $\frac1{1+z^2}=\frac1{2i}(\frac1{z-i}-\frac1{z+i})$，residues $\pm\frac1{2i}$
>   - (g) 上半平面 $2\pi i\cdot\frac1{2i}=\pi$
>   - (h) 下半平面 $(-2\pi i)(-\frac1{2i})=\pi$
>   - (i) $x=\tan u$ 验证 $\pi$。
> - **HW4 P2**：(a) 上面的 massless 推导，$D_W=-\frac{1}{4\pi^2}\frac{1}{(t-i\epsilon)^2-r^2}$
>   - (b) 用户用 partial fractions $\frac{1}{(t-i\epsilon)^2-r^2}=\frac1{2r}(\frac1{t-r-i\epsilon}-\frac1{t+r-i\epsilon})$ 再对每项用 Sokhotski–Plemelj（官方：$(t-i\epsilon)^2-r^2=x^2-i\epsilon\,\mathrm{sgn}(t)$ 一步）⇒ $D=-\frac{1}{4\pi r}[\delta(t-r)-\delta(t+r)]=-\frac1{2\pi}\mathrm{sgn}(x^0)\delta(x^2)$，$D_1=-\frac{1}{2\pi^2}\mathcal P\frac1{x^2}$；检查 $D$ odd、$D_1$ even。
> - **HW4 P3**：(a) 用户在 $t=0$ frame，$r\to r\pm i\epsilon$ regularize，$p=m\sinh v$，$\int_0^\infty\cos(z\sinh v)dv=K_0(z)$，$K_0'=-K_1$ ⇒ $D_W=\frac{m}{4\pi^2r}K_1(mr)$（官方：绕 branch cut，$\frac1{4\pi^2r}\int_m^\infty d\rho\frac{\rho e^{-\rho r}}{\sqrt{\rho^2-m^2}}$）
>   - (b) $K_1$ 实 ⇒ $D=0$，$D_1=2D_W=\frac{m}{2\pi^2r}K_1(mr)\simeq\sqrt{\frac{m}{8\pi^3r^3}}e^{-mr}$。
> - **HW4 P4**：(a) 只有 $\langle0|a_pa^\dagger_q|0\rangle$ 存活 ⇒ $\langle T\phi\phi\rangle=\theta D_W(x-y)+\theta D_W(y-x)$
>   - (b) $p^2=m^2$ ⇒ $(\partial^2+m^2)D_W=0$
>   - (c) 用户：两个 $\theta D_W$ 都用 product rule，$(\partial_0\delta)iD+2\delta\,\partial_0(iD)$，改写后 $\delta\cdot iD=0$，剩 $\delta(x^0-y^0)[\pi(x),\phi(y)]=-i\delta^4$（官方用上面 (a) 的较短写法）。
> - **HW9 P1**（= Midterm 2017 P2 verbatim）：(a) mode expansion ⇒ $$\langle\psi\bar\psi\rangle=\int\frac{d^3p}{(2\pi)^3}\frac1{2E}(\slashed p+m)e^{-ip\cdot(x-y)}=(i\slashed\partial_x+m)D_W(x-y)$$ $\langle\bar\psi\psi\rangle=-(i\slashed\partial_x+m)D_W(y-x)$ ⇒ $S_F=\theta(x^0-y^0)(i\slashed\partial_x+m)D_W(x-y)+\theta(y^0-x^0)(i\slashed\partial_x+m)D_W(y-x)$
>   - (b) 上面的 Dirac 推导
>   - (c) Fourier ⇒ $\tilde S_C=\frac{i(\slashed p+m)}{p^2-m^2}$，$S_C=(i\slashed\partial_x+m)D_C$
>   - (d) 把 $(i\slashed\partial_x+m)$ 作用到 $\theta D_W+\theta D_W$，多出的 $i\gamma^0\delta(x^0-y^0)[D_W(x-y)-D_W(y-x)]$ 在 equal times 为零（relabel $\mathbf p\to-\mathbf p$），回到 (a)。
>   - （statement 说 "consistent with (b)"，被比较的 operator form 来自 (c)；用户用 (c)。）
> - **HW13 P1(c)–(g)**（problem convention：source $+J_\mu A^\mu$，$(\partial^2)_{\mu\nu}A^\nu=J_\mu$，$(\partial^2)_{\mu\nu}D_F^{\nu\lambda}=-i\delta^4\delta_\mu^\lambda$）：
>   - (c) $(\partial^2)_{\mu\nu}\to k^2g_{\mu\nu}-k_\mu k_\nu$ ⇒ $\tilde D^{-1}_{F\,\mu\nu}=i(k^2g_{\mu\nu}-k_\mu k_\nu)$
>   - (d) $k^\nu$ null vector，no inverse
>   - (e) operator $-g_{\mu\nu}\partial^2+(1-\frac1\xi)\partial_\mu\partial_\nu$（EOM 部分 → A2）
>   - (f) $\tilde D^{-1}=i[k^2g_{\mu\nu}-(1-\frac1\xi)k_\mu k_\nu]$
>   - (g) ansatz $Ag+Bkk$ ⇒ $$\tilde D_F^{\nu\lambda}=\frac{-i}{k^2+i\epsilon}[g^{\nu\lambda}-(1-\xi)\frac{k^\nu k^\lambda}{k^2+i\epsilon}]$$Feynman $\frac{-ig^{\nu\lambda}}{k^2+i\epsilon}$。
> - **Midterm 2026 P1(b)**："equation satisfied by $D_F(x-y)$" → $(\partial^\mu\partial_\mu+m^2)D_F(x-y)=-i\delta^{(4)}(x-y)$；用户写了 definition，被扣分（"That's the def!"）。
> - Classical source 中 $2\,\mathrm{Re}\,\mathcal A_2$ 用到 $\mathrm{Re}\frac{i}{x+i\epsilon}=\pi\delta(x)$（HW8 P3(b)）→ C2。

> [!caution] 易错点
> - **Equation ≠ definition**：问 "the equation it satisfies" 就写 operator·$G=\pm i\delta^4$。
> - Scalar $-i\delta^4$，Dirac $+i\delta^4$，Feynman-gauge photon $\partial^2D^{\mu\nu}=+ig^{\mu\nu}\delta^4$，HW13 form $-i\delta_\mu^\lambda\delta^4$；一致性来自 $(i\slashed\partial-m)(i\slashed\partial+m)=-(\partial^2+m^2)$。
> - $[\pi(x),\phi(y)]=-i\delta^3$（顺序！）；$D_F=D_R+D_W(y-x)$，不是 $+D_W(x-y)$。
> - 没有 fermionic minus 就得到 commutator，不是 Green's function。
> - $S_F=(i\slashed\partial+m)D_F$ 是 $+m$（$\slashed p-m$ 的 inverse）；derivative 永远是 $\partial_x$，第二个 ordering 也一样。
> - Contour 不由 equation 决定；closing downward 是 clockwise，$-2\pi i$（Lecture 6 slide 写 "clockwise" 给 $x^0<y^0$ 是笔误）。
> - Regulator 是 $t\to t-i\epsilon$；$\epsilon\to0$ 之前合并分式；regulator 不能留在大圆弧上。
> - Spacelike 用 $\sqrt{-x^2}$；long distance 前面是 $r^{-3/2}$，不是 $r^{-1}$。
> - Inverse 带 $-i\delta$ normalization 的 $i$；index 位置 $\tilde D^{-1}_{\mu\nu}\tilde D^{\nu\lambda}=\delta_\mu^\lambda$；$\delta_\mu^\lambda$ 与 $k_\mu k^\lambda$ 的系数分别 match。
> - $k^\nu$ 对所有 $k\ne0$ 都是 null vector，不只是 on shell。

> [!remark] 自检
> - Momentum space：$(m^2-k^2)\frac{i}{k^2-m^2}=-i$；$(\slashed k-m)\frac{i(\slashed k+m)}{k^2-m^2}=i$。
> - $\xi=1$ 回到 $\frac{-ig}{k^2}$；$k_\nu\tilde D^{\nu\lambda}=-i\xi k^\lambda/k^2$，between conserved currents 只剩 $g$ 项。
> - $D$ odd、$D_1$ even；spacelike $D=0$（microcausality），$D_1=2D_W$；massless $D$ 只在 light cone 上。
> - $D_R=-i\delta(t-r)/(4\pi r)$（massless）解 $\partial^2D_R=-i\delta^4$，符号与 $D=-\frac1{2\pi}\mathrm{sgn}(t)\delta(x^2)$ 一致。
> - $D_F$ 的另一种 closure 或初等代换（$x=\tan u$）给同样结果。

> [!abstract] PS 对照
> - $D(x-y)$ (2.50) p. 27 = course $D_W$；course 的 $D$ 是 commutator function（$iD=\langle[\phi(x),\phi(y)]\rangle$）。(2.51)–(2.53) pp. 27–28：spacelike $e^{-mr}$（PS 不给 $r^{-3/2}$）。
> - $D_R$ 的计算 (2.54)–(2.56) p. 30（PS 唯一显式做 $-i\delta^4$ 的地方）；$D_F$ (2.59)–(2.60) p. 31，PS 只说 "you can verify directly"。
> - Dirac：$S_R$、$S_F$ (3.114)–(3.121) pp. 62–63。
> - Photon：singular kernel (9.51)–(9.52) p. 294；gauge-fixed $\mathcal L$ (9.56) p. 296；$\tilde D_F^{\mu\nu}(\xi)$ (9.58) p. 297；Feynman-gauge propagator p. 123。PS 的 kernel 写作 $(-k^2g_{\mu\nu}+k_\mu k_\nu)\tilde D^{\nu\rho}=i\delta_\mu^\rho$（QED source $-J^\mu A_\mu$）：operator 与 RHS 都和 HW13 反号，$\tilde D_F$ 相同。
> - Invariant measure (2.40) p. 23（→ A1）。
>
> ---

### B3 Lorentz representations
*覆盖：Lectures 7–9 · HW4 P5, HW5 P1, HW6 P4, HW7 P1(d) · Midterm 2026 P1(d) · PS (3.16)–(3.30) pp. 39–42, (3.37) p. 44, (3.48)–(3.49) p. 46, Problem 3.1 pp. 70–71*

> [!principle] 这块解决什么题
> - "Show the vector generators satisfy the Lorentz algebra" / "show $[\gamma^\mu,S^{\rho\sigma}]=(\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu$" / "show $S^{\mu\nu}$ satisfy the algebra"（HW4 P5）。
> - "Compute $[J_i,J_j]$, $[J_i,K_j]$, $[K_i,K_j]$; show $\mathbf J_\pm$ are two commuting su(2)'s"（HW5 P1(a)）。
> - "Show $(\frac12,0)$ and $(0,\frac12)$ reproduce the transformation laws of $\psi_L$, $\psi_R$"（HW5 P1(b)）；light version："$(j_+,j_-)$ labels of a scalar / four-vector / left-handed Weyl spinor"（HW7 P1(d), Midterm 2026 P1(d)）。
> - "Write the boost along 3 / rotation about 3 as explicit $4\times4$ matrices in the vector and spinor representations; does a spinor have invariant components; rotation by $2\pi$"（HW6 P4）。

> [!definition] 概念
> - **Lorentz transformation 与 generators。** $\Lambda=\exp(-\frac i2\omega_{\mu\nu}\mathcal J^{\mu\nu})$，$\omega_{\mu\nu}=-\omega_{\nu\mu}$ 是六个参数；rotation angle $\theta_i=\frac12\epsilon_{ijk}\omega_{jk}$，rapidity $\eta_i=\omega_{0i}$；rotation generators $J_i=\frac12\epsilon_{ijk}\mathcal J^{jk}$，boost generators $K_i=\mathcal J^{0i}$（course = PS 的符号）。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^def-c5-2-1|Def. §C5.2.1]], [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^def-c1-7-1|Def. §C1.7.1]]
> - **Representation。** 一组满足同一个 Lorentz algebra 的 matrix $D(\mathcal J^{\mu\nu})$；每个 field 的 index 都带一个 representation：$\phi'_a(x)=D(\Lambda)_a{}^b\phi_b(\Lambda^{-1}x)$。总 generator = orbital $L^{\mu\nu}=i(x^\mu\partial^\nu-x^\nu\partial^\mu)$（作用在 argument 上）+ index 部分 $D(\mathcal J^{\mu\nu})$。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-1|Theorem §C5.2.1]], [[§C5.3 How Fields Transform under the Lorentz Group#^def-c5-3-1|Def. §C5.3.1]], [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-3|Theorem §C5.3.3]]
>
> ![[ph-qft-c3-3-1.svg|400]]
> *Active rotation 作用在 scalar field 与 vector field 上（after PS Fig. 3.1）。左：scalar 的 configuration 被搬到旋转后的区域，值不变，$\phi'(x)=\phi(R^{-1}x)$，只有 orbital part。右：vector 的箭头还要跟着转，$\mathbf V'(x)=R\,\mathbf V(R^{-1}x)$，orbital part 加 index part。*
>
> - **Boosts 不闭合**：$[K_i,K_j]=-i\epsilon_{ijk}J_k$（两个 boost 合成一个 rotation）；这个负号使 $\mathbf J_\pm=\frac12(\mathbf J\pm i\mathbf K)$ 必须带 $i$。$\mathbf J_\pm$ 是两组互相 commute 的 su(2)，所以 finite-dimensional representation 用一对 spin 标记 $(j_+,j_-)$。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-2|Theorem §C5.2.2]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^def-c5-2-2|Def. §C5.2.2]]
> - **$(j_+,j_-)$ 的读法。** Dimension $(2j_++1)(2j_-+1)$；rotation 只看 $\mathbf J=\mathbf J_++\mathbf J_-$，所以 rotation content 是 spins $|j_+-j_-|,\dots,j_++j_-$（four-vector $(\frac12,\frac12)$ = spin $0\oplus1$，不是"两个 spin ½"）；rotation by $2\pi$ 给 $(-1)^{2(j_++j_-)}$：tensors $+1$，spinors $-1$。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-5|Theorem §C5.2.5]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-4|Theorem §C5.2.4]]
>
> ![[ph-qft-c3-2-1.svg|460]]
> *Finite-dimensional representations $(j_+,j_-)$ 排成 lattice：实心点 $j_++j_-$ 为 integer，$2\pi$ rotation $=+1$；空心点为 half-integer，$2\pi$ rotation $=-1$。Scalar $(0,0)$，$\psi_L=(\frac12,0)$，$\psi_R=(0,\frac12)$，$A^\mu=(\frac12,\frac12)$，$\mathbf E-i\mathbf B$ 在 $(1,0)$、$\mathbf E+i\mathbf B$ 在 $(0,1)$；parity 与 complex conjugation 是对 diagonal 的 mirror。*
>
> - **Parity 与 complex conjugation 交换 $j_+\leftrightarrow j_-$**：所以 parity-invariant 的 fermion theory 需要 $(\frac12,0)\oplus(0,\frac12)$（Dirac）。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|Theorem §C5.2.6]]
> - **Non-unitary**：finite-dimensional Lorentz representations 不是 unitary（boost matrix 不是 unitary，spinor boost 是 Hermitian positive）；Hilbert space 上的 unitary representation 是另一回事（states）。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-7|Theorem §C5.2.7]], [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^pr-c5-4-1|Principle §C5.4.1]]
> - **Spinor representation。** $S^{\mu\nu}=\frac i4[\gamma^\mu,\gamma^\nu]$ 满足 Lorentz algebra（只用 Clifford algebra）；$\Lambda_{1/2}=\exp(-\frac i2\omega_{\mu\nu}S^{\mu\nu})$。在 chiral basis 里 block diagonal：上半 $(\frac12,0)=\psi_L$，下半 $(0,\frac12)=\psi_R$。$\gamma^\mu$ 本身像 vector 一样变换：$\Lambda_{1/2}^{-1}\gamma^\mu\Lambda_{1/2}=\Lambda^\mu{}_\nu\gamma^\nu$，这就是 Dirac equation covariant、$\bar\psi\gamma^\mu\psi$ 是 vector 的原因（$\bar\psi\to\bar\psi\Lambda_{1/2}^{-1}$）。[[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]], [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-3|Theorem §C7.3.3]], [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-4|Theorem §C7.3.4]], [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-2|Theorem §C7.6.2]]
>
> ![[ph-qft-c5-2-1.svg|420]]
> *Chiral basis 里的 Dirac spinor 是两个 Weyl slots：$S^{\mu\nu}$、$\Lambda_{1/2}=\mathrm{diag}(\Lambda_L,\Lambda_R)$ 与 $\gamma^5$（$\mp1$）都只在各自的 slot 内作用，所以 representation 是 $(\frac12,0)\oplus(0,\frac12)$；只有 $\gamma^\mu$（blocks $\sigma^\mu$、$\bar\sigma^\mu$）连接两个 slot。*
>
> - **Double cover。** $\Lambda_{1/2}(2\pi)=-1$ 而 vector $\Lambda(2\pi)=+1$：spinor 是 Lorentz group 的 double cover（$SL(2,\mathbb C)$）的 representation；sign 在 bilinears 里不可观测。[[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-4|Theorem §C7.4.4]], [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-3|Theorem §C5.1.3]]

> [!theorem] 公式
> - Lorentz algebra：$$[\mathcal J^{\mu\nu},\mathcal J^{\rho\sigma}]=i(g^{\nu\rho}\mathcal J^{\mu\sigma}-g^{\mu\rho}\mathcal J^{\nu\sigma}-g^{\nu\sigma}\mathcal J^{\mu\rho}+g^{\mu\sigma}\mathcal J^{\nu\rho})$$ — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-1|Theorem §C5.2.1]]
> - Vector generators：$(\mathcal J^{\mu\nu})^\alpha{}_\beta=i(g^{\mu\alpha}\delta^\nu{}_\beta-g^{\nu\alpha}\delta^\mu{}_\beta)$。[[§C1.7 Infinitesimal Lorentz Transformations and Generators#^def-c1-7-1|Def. §C1.7.1]]
> - Spinor generators：$S^{\mu\nu}=\frac i4[\gamma^\mu,\gamma^\nu]$
>   - chiral basis $S^{0i}=-\frac i2\mathrm{diag}(\sigma^i,-\sigma^i)$，$S^{ij}=\frac12\epsilon^{ijk}\mathrm{diag}(\sigma^k,\sigma^k)$
>   - $[\gamma^\mu,S^{\rho\sigma}]=(\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu=i(g^{\mu\rho}\gamma^\sigma-g^{\mu\sigma}\gamma^\rho)$。 — [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-2|Theorem §C7.3.2]], [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]
> - $[J_i,J_j]=i\epsilon_{ijk}J_k$，$[J_i,K_j]=i\epsilon_{ijk}K_k$，$[K_i,K_j]=-i\epsilon_{ijk}J_k$
>   - $\mathbf J_\pm=\frac12(\mathbf J\pm i\mathbf K)$：$[J_{\pm i},J_{\pm j}]=i\epsilon_{ijk}J_{\pm k}$，$[J_{+i},J_{-j}]=0$
>   - $\mathbf J=\mathbf J_++\mathbf J_-$，$\mathbf K=-i(\mathbf J_+-\mathbf J_-)$。 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-2|Theorem §C5.2.2]]
> - Labels：scalar $(0,0)$；$\psi_L$ $(\frac12,0)$；$\psi_R$ $(0,\frac12)$；four-vector $(\frac12,\frac12)$；$F^{\mu\nu}$ $(1,0)\oplus(0,1)$；Dirac $(\frac12,0)\oplus(0,\frac12)$
>   - 识别：vector 的 Casimirs $\mathbf J_\pm^2=\frac34,\frac34$；Dirac $\mathbf J_+=\frac12\mathrm{diag}(\boldsymbol\sigma,0)$。 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-8|Theorem §C5.2.8]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-9|Theorem §C5.2.9]], [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-8|Theorem §C5.3.8]], [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-3|Theorem §C7.3.3]]
> - Weyl laws：$\Lambda=e^{-i\boldsymbol\theta\cdot\mathbf J-i\boldsymbol\eta\cdot\mathbf K}$
>   - spin ½：$\Lambda_{L,R}=e^{-\frac i2\boldsymbol\theta\cdot\boldsymbol\sigma\mp\frac12\boldsymbol\eta\cdot\boldsymbol\sigma}$（infinitesimal $1-i\boldsymbol\theta\cdot\frac{\boldsymbol\sigma}2\mp\boldsymbol\eta\cdot\frac{\boldsymbol\sigma}2$）
>   - $\Lambda_{1/2}=\mathrm{diag}(\Lambda_L,\Lambda_R)$。 — [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^def-c7-4-1|Def. §C7.4.1]]
> - Finite matrices（$\omega_{03}=-\omega_{30}=\eta$；$\omega_{12}=-\omega_{21}=\theta$）：
>   - vector boost rows $(\cosh\eta,0,0,\sinh\eta),(0,1,0,0),(0,0,1,0),(\sinh\eta,0,0,\cosh\eta)$
>   - spinor boost $\mathrm{diag}(e^{-\eta/2},e^{\eta/2},e^{\eta/2},e^{-\eta/2})$
>   - vector rotation rows $(1,0,0,0),(0,\cos\theta,-\sin\theta,0),(0,\sin\theta,\cos\theta,0),(0,0,0,1)$
>   - spinor rotation $\mathrm{diag}(e^{-i\theta/2},e^{i\theta/2},e^{-i\theta/2},e^{i\theta/2})$
>   - $\theta=2\pi$：vector $+1$，spinor $-1$。 — [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^thm-c1-7-6|Theorem §C1.7.6]], [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-4|Theorem §C7.4.4]], [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-5|Theorem §C7.4.5]]
> - Exponentiation：$X^2=1$ ⇒ $e^{aX}=\cosh a+X\sinh a$；vector block $(M^{12})^2=-1$ ⇒ cos, sin；$(M^{03})^2=+1$ ⇒ cosh, sinh。[[§C1.7 Infinitesimal Lorentz Transformations and Generators#^thm-c1-7-3|Theorem §C1.7.3]]
> - Covariance：$\Lambda_{1/2}^{-1}\gamma^\mu\Lambda_{1/2}=\Lambda^\mu{}_\nu\gamma^\nu$；$\bar\psi\to\bar\psi\Lambda_{1/2}^{-1}$；$\Lambda_{1/2}^\dagger\gamma^0\Lambda_{1/2}=\gamma^0$。 — [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-4|Theorem §C7.3.4]]
>
> ![[ph-qft-c5-3-1.svg|460]]
> *为什么 $\bar\psi\,i\gamma^\mu\partial_\mu\psi$ 是 scalar：$\gamma^\mu$ 有三个 slots（row spinor、vector、column spinor），是 invariant tensor；每个 slot 都与一个按 inverse 规则变换的邻居 contract：$\bar\psi\to\bar\psi\Lambda_{1/2}^{-1}$，$\psi\to\Lambda_{1/2}\psi$，$\partial_\mu\to(\Lambda^{-1})^\nu{}_\mu\partial_\nu$。*
>
> - 一个 boost 不让任何 spinor component 不变（eigenvalues $e^{\pm\eta/2}$），vector boost 让 $x^1,x^2$ 不变。[[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-6|Theorem §C7.4.6]]

> [!model] 步骤
> **(a) 在一个 representation 里验证 Lorentz algebra**
> 1. 区分 labels（$\mu\nu$、$\rho\sigma$）与 matrix indices（$\alpha,\beta$）。
> 2. 去掉 $i$：$\mathcal J=iM$，$(M^{\mu\nu})^\alpha{}_\beta=g^{\mu\alpha}\delta^\nu{}_\beta-g^{\nu\alpha}\delta^\mu{}_\beta$，$[\mathcal J,\mathcal J]=-[M,M]$。
> 3. 乘出 $(M^{\mu\nu}M^{\rho\sigma})^\alpha{}_\beta$（4 项），减去 $(\mu\nu)\leftrightarrow(\rho\sigma)$（共 8 项）。
> 4. 按"只含 labels 的 metric"配对：$g^{\nu\rho}(g^{\mu\alpha}\delta^\sigma{}_\beta-g^{\sigma\alpha}\delta^\mu{}_\beta)=g^{\nu\rho}(M^{\mu\sigma})^\alpha{}_\beta$ 等；用 $M^{\rho\mu}=-M^{\mu\rho}$；补回 $i$。
> 5. Spinor：$[A,BC]=\{A,B\}C-B\{A,C\}$ 加 Clifford。
>
> **(b) $\mathbf J$、$\mathbf K$ 的 commutators**
> 1. 取代表性 index（$\mu\nu=0i$，$\rho\sigma=0j$ 等），$g^{ij}=-\delta^{ij}$，$g^{00}=1$，$g^{0i}=0$。
> 2. 换回 $\mathcal J^{ij}=\epsilon^{ijk}J_k$，$\mathcal J^{0i}=K_i$。
> 3. $\mathbf J_\pm$ bilinear 展开；写明所用的 $K$ 符号。
>
> **(c) 读 $(j_+,j_-)$ 与 transformation law**
> 1. $\mathbf J=\mathbf J_++\mathbf J_-$，$\mathbf K=-i(\mathbf J_+-\mathbf J_-)$ 代入 $1-i\boldsymbol\theta\cdot\mathbf J-i\boldsymbol\eta\cdot\mathbf K$。
> 2. Spin ½ 用 $\frac12\boldsymbol\sigma$，spin 0 用 $0$。
> 3. 读出 rotation 部分（两者相同 $-i\boldsymbol\theta\cdot\frac{\boldsymbol\sigma}2$）与 boost 部分（相反 $\mp\boldsymbol\eta\cdot\frac{\boldsymbol\sigma}2$）。
> 4. Dimension、$2\pi$ sign。
>
> **(d) Finite matrices**
> 1. $-\frac i2\omega_{\mu\nu}\mathcal J^{\mu\nu}=-i\eta\mathcal J^{03}$（boost）或 $-i\theta\mathcal J^{12}$（rotation）：$\frac12$ 被两项相等抵消。
> 2. Vector：$-i\eta\mathcal J^{03}$ 在 $(0,3),(3,0)$ 有 $\eta$；$-i\theta\mathcal J^{12}$ 在 $(1,2)$ 有 $-\theta$、$(2,1)$ 有 $+\theta$；对 $2\times2$ block exponentiate。
> 3. Spinor：$S^{03}$、$S^{12}$ 在 chiral basis 是对角的 ⇒ 逐项 exponentiate。
> 4. 符号检查：$\Lambda(\eta)(m,0,0,0)^{\mathsf T}=(m\cosh\eta,0,0,m\sinh\eta)$（boost toward $+z$）；spinor 左上 $e^{-\eta/2}$ ↔ PS (3.49) 的 $\sqrt{E-p^3}$。

> [!derivation] 推导
> **$[\gamma^\mu,S^{\rho\sigma}]$**（HW4 P5(b)）
> - $[\gamma^\mu,[\gamma^\rho,\gamma^\sigma]]=[\gamma^\mu,\gamma^\rho\gamma^\sigma]-[\gamma^\mu,\gamma^\sigma\gamma^\rho]$
> - $[\gamma^\mu,\gamma^\rho\gamma^\sigma]=\{\gamma^\mu,\gamma^\rho\}\gamma^\sigma-\gamma^\rho\{\gamma^\mu,\gamma^\sigma\}=2g^{\mu\rho}\gamma^\sigma-2g^{\mu\sigma}\gamma^\rho$（$[A,BC]=\{A,B\}C-B\{A,C\}$）
> - 两项相减 ⇒ $4(g^{\mu\rho}\gamma^\sigma-g^{\mu\sigma}\gamma^\rho)$；乘 $\frac i4$：$$[\gamma^\mu,S^{\rho\sigma}]=i(g^{\mu\rho}\gamma^\sigma-g^{\mu\sigma}\gamma^\rho)=i(g^{\rho\mu}\delta^\sigma{}_\nu-g^{\sigma\mu}\delta^\rho{}_\nu)\gamma^\nu=(\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu$$[[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]
>
> **Boosts close into rotations**
> - $[K_i,K_j]=[\mathcal J^{0i},\mathcal J^{0j}]=i(g^{i0}\mathcal J^{0j}-g^{00}\mathcal J^{ij}-g^{ij}\mathcal J^{00}+g^{0j}\mathcal J^{i0})$（algebra with $\mu\nu=0i$，$\rho\sigma=0j$）
> - $=-i\mathcal J^{ij}=-i\epsilon_{ijk}J_k$（$g^{i0}=0$，$\mathcal J^{00}=0$，$\mathcal J^{ij}=\epsilon_{ijk}J_k$）。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-1|Theorem §C5.2.1]]
>
> **Weyl laws from $(j_+,j_-)$**
> - $1-i\boldsymbol\theta\cdot\mathbf J-i\boldsymbol\eta\cdot\mathbf K=1-i\boldsymbol\theta\cdot(\mathbf J_++\mathbf J_-)-\boldsymbol\eta\cdot(\mathbf J_+-\mathbf J_-)$（$\mathbf K=-i(\mathbf J_+-\mathbf J_-)$）
> - $(\frac12,0)$：$\mathbf J_+=\frac{\boldsymbol\sigma}2$，$\mathbf J_-=0$ ⇒ $1-i\boldsymbol\theta\cdot\frac{\boldsymbol\sigma}2-\boldsymbol\eta\cdot\frac{\boldsymbol\sigma}2$ = $\psi_L$
> - $(0,\frac12)$：$\mathbf J_+=0$，$\mathbf J_-=\frac{\boldsymbol\sigma}2$ ⇒ $1-i\boldsymbol\theta\cdot\frac{\boldsymbol\sigma}2+\boldsymbol\eta\cdot\frac{\boldsymbol\sigma}2$ = $\psi_R$。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-8|Theorem §C5.2.8]]
>
> **Spinor boost and $2\pi$ rotation**
> - $-\frac i2\omega_{\mu\nu}S^{\mu\nu}=-i\eta S^{03}=-i\eta\cdot(-\frac i2)\mathrm{diag}(\sigma^3,-\sigma^3)=-\frac\eta2\mathrm{diag}(\sigma^3,-\sigma^3)$ ⇒ $$\Lambda_{1/2}=\mathrm{diag}(e^{-\eta/2},e^{\eta/2},e^{\eta/2},e^{-\eta/2})$$
> - $-i\theta S^{12}=-\frac{i\theta}2\mathrm{diag}(\sigma^3,\sigma^3)$ ⇒ $\mathrm{diag}(e^{-i\theta/2},e^{i\theta/2},e^{-i\theta/2},e^{i\theta/2})$；$\theta=2\pi$：$e^{\mp i\pi}=-1$。[[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-4|Theorem §C7.4.4]], [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-5|Theorem §C7.4.5]]

> [!example] HW 实例
> - **HW4 P5(a)**（vector generators，statement eq. (14) $(\mathcal J^{\rho\sigma})^\mu{}_\nu=i(g^{\rho\mu}\delta^\sigma{}_\nu-g^{\sigma\mu}\delta^\rho{}_\nu)$）：用户 $\mathcal J=iM$，乘出 4 项、交换后相减 8 项，按 label-only metric 配对 ⇒ $$[M^{\mu\nu},M^{\rho\sigma}]=g^{\nu\rho}M^{\mu\sigma}-g^{\mu\rho}M^{\nu\sigma}-g^{\nu\sigma}M^{\mu\rho}+g^{\mu\sigma}M^{\nu\rho}$$ 乘 $i^2$ 得 algebra
>   - （官方：算一对，其余由 antisymmetry 得出）。
> - **HW4 P5(b)**：上面的 $[\gamma^\mu,S^{\rho\sigma}]$ 推导。
> - **HW4 P5(c)**：用户 $[S^{\mu\nu},S^{\rho\sigma}]=\frac i4[[\gamma^\mu,\gamma^\nu],S^{\rho\sigma}]$，$[AB,C]=A[B,C]+[A,C]B$，代入 (b)，8 项配成 $[\gamma^a,\gamma^b]=-4iS^{ab}$
>   - （官方：先 anticommute 得 $[\gamma^\mu\gamma^\nu,\gamma^\rho\gamma^\sigma]$，再 antisymmetrize）。
> - **HW5 P1(a)**（statement：$L^i=\frac12\epsilon^{ijk}J^{jk}$，**$K^i=J^{i0}$**）：用户代入 $g\to-\delta$ 与 $\epsilon^{abc}\epsilon^{ade}=\delta^{bd}\delta^{ce}-\delta^{be}\delta^{cd}$ ⇒ $[L^i,L^j]=i\epsilon^{ijk}L^k$，$[L^i,K^j]=i\epsilon^{ijk}K^k$，$[K^i,K^j]=-i\epsilon^{ijk}L^k$
>   - $\mathbf J_\pm$ bilinear 展开 ⇒ 两组 su(2)，$[\mathbf J_+,\mathbf J_-]=0$。
> - **HW5 P1(b)**：$\mathbf L=\mathbf J_++\mathbf J_-$，$\mathbf K=i(\mathbf J_--\mathbf J_+)$ 代入 $1-i\boldsymbol\theta\cdot\mathbf L-i\boldsymbol\beta\cdot\mathbf K$：$(\frac12,0)$ 给 $1-i\boldsymbol\theta\cdot\frac{\boldsymbol\sigma}2-\boldsymbol\beta\cdot\frac{\boldsymbol\sigma}2$（problem 称之为 $\psi_L$），$(0,\frac12)$ 给 $+\boldsymbol\beta\cdot\frac{\boldsymbol\sigma}2$。
>   - 注意 problem 的 $\boldsymbol\beta=-\boldsymbol\eta$：按 PS 的 $\boldsymbol\beta=\boldsymbol\eta$ 读，同一对象是 PS 的 $\psi_R$；考试用 course labels $\psi_L=(\frac12,0)$。[[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-2|§C5.2, Caution: Which one is (½, 0) depends on the sign of K]]
> - **HW6 P4**：(a) vector boost 与 spinor boost $\mathrm{diag}(e^{-\eta/2},e^{\eta/2},e^{\eta/2},e^{-\eta/2})$
>   - (b) 没有 invariant spinor component（所有对角元 $e^{\pm\eta/2}\ne1$，与 basis 无关因为没有 eigenvalue 1）；vector 的 $x^1,x^2$ 不变
>   - (c) rotation matrix 如上
>   - (d) $\Lambda(2\pi)=1$，$\Lambda_{1/2}(2\pi)=-1$。
> - **HW7 P1(d) / Midterm 2026 P1(d)**：four-vector $(\frac12,\frac12)$，left-handed Weyl $(\frac12,0)$，scalar $(0,0)$。
>   - 用户 HW7 的论证（考试不需要）：dim 4 ⇒ 候选 $(\frac32,0),(0,\frac32),(\frac12,\frac12)$，$R(2\pi)=+1$ 只有 $(\frac12,\frac12)$。

> [!caution] 易错点
> - $K$ 的符号：course $K_i=\mathcal J^{0i}$（= PS Problem 3.1）；HW5 用 $K^i=J^{i0}$，交换 $\mathbf J_+\leftrightarrow\mathbf J_-$。
> - $g^{ij}=-\delta^{ij}$：每个 spatial metric 是一个负号；$[K,K]$ 里 $g^{00}=+1$，结果是 $-i\epsilon J$。
> - $\mathcal J=iM$ ⇒ $[\mathcal J,\mathcal J]=-[M,M]$，右边再吸收一个 $i$。
> - Spinor 的角度是 $\theta/2$、$\eta/2$；左右 block 的 boost exponent 相反、rotation phase 相同。
> - "Write all 16 entries" = 不用 $2\times2$ shorthand。
> - $(\frac12,\frac12)$ 是 spin $0\oplus1$，不是 spin ½。
> - $\Lambda=\exp(-\frac i2\omega\mathcal J)$ 的 $\frac12$ 与 $\omega_{03}J^{03}+\omega_{30}J^{30}=2\eta J^{03}$ 抵消。

> [!remark] 自检
> - $\Lambda(\eta)(m,\mathbf 0)=(m\cosh\eta,0,0,m\sinh\eta)$；$\Lambda^{\mathsf T}g\Lambda=g$。
> - Dimension $(2j_++1)(2j_-+1)$ 与 matrix 大小一致；Casimir $\mathbf J_\pm^2=j_\pm(j_\pm+1)$。
> - $\Lambda_{1/2}(2\pi)=-1$，$\Lambda_{1/2}(4\pi)=+1$；spinor boost 不是 unitary（$\Lambda_{1/2}^\dagger\ne\Lambda_{1/2}^{-1}$），但 $\Lambda_{1/2}^\dagger\gamma^0\Lambda_{1/2}=\gamma^0$。
> - $\Lambda_{1/2}^{-1}\gamma^\mu\Lambda_{1/2}=\Lambda^\mu{}_\nu\gamma^\nu$ 对同一个 $\omega$ 成立。

> [!abstract] PS 对照
> - Algebra (3.17)，vector generators (3.18) p. 39，$\Lambda=\exp(-\frac i2\omega\mathcal J)$ (3.19) p. 40；Clifford (3.22)–(3.23) p. 40；chiral $\gamma$、$S^{0i}$ (3.25)–(3.26) p. 41；$[\gamma^\mu,S^{\rho\sigma}]$ p. 42（(3.29) 上方未编号行），(3.29)–(3.30) p. 42；Weyl laws (3.37) p. 44；boosts (3.48)–(3.49) p. 46；Problem 3.1 pp. 70–71（$K^i=J^{0i}$ = course）。
> - Quantum field 的 Lorentz law：PS (3.110) $U\psi(x)U^{-1}=\Lambda_{1/2}^{-1}\psi(\Lambda x)$；course $U^{-1}\psi(x)U=\Lambda_{1/2}\psi(\Lambda^{-1}x)$：同一规律，$\Lambda\to\Lambda^{-1}$。[[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^cau-c5-4-1|§C5.4, Caution: Signs and names across the sources]]
>
> ---

### B4 Gamma-matrix algebra & traces
*覆盖：Lectures 8, 19 · HW5 P2, P5, HW6 P3(a)–(b), HW7 P1(c)；trace theorems used in HW10 P3, HW12 P2, HW13 P2–P3（→ D4） · Midterm 2026 P1(a)（$\epsilon$ signs） · PS (3.22) p. 40, (3.68)–(3.72) p. 50, (5.5)–(5.9) pp. 134–135*

> [!principle] 这块解决什么题
> - "Prove $\gamma_\mu\gamma^\mu=4$, $\gamma_\mu\slashed k\gamma^\mu=-2\slashed k$, $\gamma_\mu\slashed p\slashed q\gamma^\mu=4p\cdot q$, $\gamma_\mu\slashed k\slashed p\slashed q\gamma^\mu=-2\slashed q\slashed p\slashed k$"（HW5 P2；HW7 P1(c) 作为 short response）。
> - "Show $\{\gamma^5,\gamma^\mu\}=0$, $\gamma^{5\dagger}=\gamma^5$, $(\gamma^5)^2=1$; express $\gamma^0\gamma^1\gamma^2\gamma^3$ through $\gamma^5$; the $\epsilon$-forms of $\gamma^5$, of $\gamma^{[\lambda}\gamma^\mu\gamma^{\nu]}$, of $\gamma^5\sigma_{\mu\nu}$"（HW5 P5）。
> - "Show $U\gamma^\mu U^\dagger$ obeys the Clifford algebra; find the Dirac-basis matrices"（HW6 P3(a)–(b)）。
> - 所有 trace：$\mathrm{tr}$ of 2、4 个 $\gamma$，带 $\gamma^5$ 的，一条 fermion line 的 trace tensor，长 trace（D4 里每个 $|\mathcal M|^2$ 都调用这里）。
> - Short items："$\epsilon_{0123}$, $\epsilon^{1023}$"（Midterm 2026 P1(a)）；"name the 16 independent $4\times4$ matrices"。

> [!definition] 概念
> - **Clifford algebra。** $\gamma^\mu$ 是满足 $\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}\mathbb 1$ 的四个 $4\times4$ matrix；所有 identity（contraction、trace、$\gamma^5$）只用这个 algebra，不需要显式 matrix。任何两组 representation 由 unitary $U$ 联系（Pauli），所以 basis-independent 的结论用 algebra 证，basis-dependent 的（哪个 $\gamma$ 是 real/symmetric）要声明 basis。[[§C7.1 Spinor Space and the Clifford Action#^def-c7-1-2|Def. §C7.1.2]], [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-2|Theorem §C7.1.2]], [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-3|Theorem §C7.1.3]]
> - **Slash** $\slashed a\equiv\gamma^\mu a_\mu$：$\slashed a\slashed a=a^2$，所以 $\slashed p-m$ 的 inverse 是 $\frac{\slashed p+m}{p^2-m^2}$。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-1|Theorem §C7.13.1]]
> - **Hermiticity**：$\gamma^{0\dagger}=\gamma^0$，$\gamma^{i\dagger}=-\gamma^i$，统一写成 $\gamma^{\mu\dagger}=\gamma^0\gamma^\mu\gamma^0$；这就是 Dirac conjugate $\bar\psi=\psi^\dagger\gamma^0$ 出现的原因（$\bar\psi\psi$ 是 Lorentz scalar）。[[§C7.2 The Dirac Form#^thm-c7-2-1|Theorem §C7.2.1]]
> - **$\gamma^5$ 与 chirality。** $\gamma^5\equiv i\gamma^0\gamma^1\gamma^2\gamma^3$：与每个 $\gamma^\mu$ anticommute，Hermitian，平方为 1，与 $S^{\mu\nu}$ commute（所以是 Lorentz scalar，$P_{L,R}=\frac12(1\mp\gamma^5)$ project 到 $(\frac12,0)$、$(0,\frac12)$）。[[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-1|Theorem §C7.5.1]], [[§C7.5 Chirality and Weyl Spinors#^def-c7-5-1|Def. §C7.5.1]], [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-3|Theorem §C7.5.3]]
> - **Totally antisymmetric products 与 $\epsilon$**：任何对所有 indices totally antisymmetric 的 4-index 对象正比于 $\epsilon^{\kappa\lambda\mu\nu}$，常数在一个 index 选择（0123）上定；这是所有 $\epsilon$-identity 的 recipe。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-5|Theorem §C7.13.5]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-6|Theorem §C7.13.6]]
> - **16 个 basis matrix** $1,\gamma^\mu,\sigma^{\mu\nu},\gamma^\mu\gamma^5,\gamma^5$（$1+4+6+4+1$），$\sigma^{\mu\nu}=\frac i2[\gamma^\mu,\gamma^\nu]=2S^{\mu\nu}$；它们在 Lorentz 下分别是 S、V、T、A、P，对应五个 bilinears。任何 $\gamma$ 乘积都能约化到这组 basis。[[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-4|Theorem §C7.1.4]], [[§C7.6 The Dirac Conjugate and the Bilinears#^def-c7-6-2|Def. §C7.6.2]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-8|Theorem §C7.13.8]]
> - **Trace 为什么好用**：$\mathrm{tr}$ 是 cyclic、linear；除了 $\mathbb 1$，basis matrix 都 traceless。所以只要用 anticommutation 把一个 $\gamma$ 移一圈回来，就得到 recursion（reduction formula）。Odd number of $\gamma$'s 的 trace 为零（插入 $(\gamma^5)^2$ 再 anticommute）。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-3|Theorem §C7.13.3]]
> - **Spin sum → trace（Casimir's trick，技巧本身 → D4）**：一条 fermion line 的 spin sum 把 $u\bar u$、$v\bar v$ 换成 $\slashed p\pm m$，变成一个 trace；这里给出 D4 要引用的所有 trace theorems。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-3|Theorem §C13.7.3]]

> [!theorem] 公式
> - $\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}$；$\slashed a\slashed b=2a\cdot b-\slashed b\slashed a$，$\slashed a\slashed a=a^2$，$\gamma^\mu\slashed a=2a^\mu-\slashed a\gamma^\mu$
>   - $\gamma^\mu\gamma^\nu=g^{\mu\nu}-i\sigma^{\mu\nu}$
>   - $(\gamma^0)^2=1$，$(\gamma^i)^2=-1$；$\gamma^0\gamma^\mu\gamma^0=\gamma^{\mu\dagger}$；$\gamma^0\slashed p\gamma^0=\slashed{\tilde p}$。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-1|Theorem §C7.13.1]], [[§C7.2 The Dirac Form#^thm-c7-2-1|Theorem §C7.2.1]]
> - Contractions：$\gamma_\mu\gamma^\mu=4$，$\gamma_\mu\gamma^\nu\gamma^\mu=-2\gamma^\nu$，$\gamma_\mu\gamma^\nu\gamma^\rho\gamma^\mu=4g^{\nu\rho}$，$\gamma_\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu=-2\gamma^\sigma\gamma^\rho\gamma^\nu$（order reversed）
>   - slashed：$\gamma_\mu\slashed k\gamma^\mu=-2\slashed k$，$\gamma_\mu\slashed p\slashed q\gamma^\mu=4p\cdot q$，$\gamma_\mu\slashed k\slashed p\slashed q\gamma^\mu=-2\slashed q\slashed p\slashed k$。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-2|Theorem §C7.13.2]]
> - **Traces**：$\mathrm{tr}\,\mathbb 1=4$
>   - odd number of $\gamma$'s：0
>   - $\mathrm{tr}\gamma^\mu\gamma^\nu=4g^{\mu\nu}$
>   - $\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma=4(g^{\mu\nu}g^{\rho\sigma}-g^{\mu\rho}g^{\nu\sigma}+g^{\mu\sigma}g^{\nu\rho})$
>   - 即 $$\mathrm{tr}\,\slashed a\slashed b\slashed c\slashed d=4[(a\cdot b)(c\cdot d)-(a\cdot c)(b\cdot d)+(a\cdot d)(b\cdot c)]$$
>   - reversal $\mathrm{tr}(\gamma^{\mu_1}\cdots\gamma^{\mu_n})=\mathrm{tr}(\gamma^{\mu_n}\cdots\gamma^{\mu_1})$。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-3|Theorem §C7.13.3]]
> - **Traces with $\gamma^5$**：$\mathrm{tr}\gamma^5=\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^5=0$；$\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5=-4i\epsilon^{\mu\nu\rho\sigma}$（$\epsilon^{0123}=+1$；convention-free 形式 $\mathrm{tr}\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5=-4i$）。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-4|Theorem §C7.13.4]]
> - **General reduction**（由 cyclicity + anticommutation；不是 vault box，script 检查）：$$\mathrm{tr}(\slashed a_1\slashed a_2\cdots\slashed a_n)=\sum_{k=2}^{n}(-1)^k(a_1\cdot a_k)\,\mathrm{tr}(\slashed a_2\cdots\widehat{\slashed a_k}\cdots\slashed a_n)$$（$\widehat{\ }$ = 省略；$n$ even）。实际计算中长 trace 先用 contraction identities 缩短。
> - **Fermion-line trace tensors**（D4 引用）：$$\mathrm{tr}[(\slashed p'+m)\gamma^\mu(\slashed p+m)\gamma^\nu]=4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'-m^2)]$$（$u$–$u$ 或 $v$–$v$ line）
>   - $\mathrm{tr}[(\slashed p'-m)\gamma^\mu(\slashed p+m)\gamma^\nu]=4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'+m^2)]$（$u$–$v$ line）
>   - $m=0$：$$\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu]=4(p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}p\cdot p')$$ — [[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-5|Theorem §C13.7.5]]
> - **Projected trace**（polarized，D5 引用）：$$\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu\tfrac{1\pm\gamma^5}2]=2(p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}p\cdot p')\mp2i\epsilon^{\mu\rho\nu\sigma}p'_\rho p_\sigma$$ — [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-4|Theorem §C14.7.4]]
>   - 它要的 $\epsilon\epsilon$ contraction $\epsilon^{\mu\rho\nu\sigma}\epsilon_{\mu\alpha\nu\beta}=-2(\delta^\rho_\alpha\delta^\sigma_\beta-\delta^\rho_\beta\delta^\sigma_\alpha)$ → A1。[[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-4|Theorem §C1.5.4]]
> - **Conjugation of a line**（Casimir's trick 的第一步 → D4）：$(\bar w_1\Gamma w_2)^\ast=\bar w_2\bar\Gamma w_1$，$\bar\Gamma\equiv\gamma^0\Gamma^\dagger\gamma^0$：
>   - $\bar\gamma^\mu=\gamma^\mu$，乘积反序，$\overline{\gamma^5}=-\gamma^5$，$\overline{i\gamma^5}=i\gamma^5$，$\overline{\gamma^\mu\gamma^5}=\gamma^\mu\gamma^5$，数取 complex conjugate。 — [[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-1|Theorem §C13.7.1]]
> - **$\gamma^5$**：$\{\gamma^5,\gamma^\mu\}=0$，$\gamma^{5\dagger}=\gamma^5$，$(\gamma^5)^2=1$，$[\gamma^5,S^{\mu\nu}]=0$，$\gamma^0\gamma^1\gamma^2\gamma^3=-i\gamma^5$，$\gamma^0\gamma^5\gamma^0=-\gamma^5$
>   - $P_{L,R}=\frac12(1\mp\gamma^5)$，$P_L\gamma^\mu=\gamma^\mu P_R$。 — [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-1|Theorem §C7.5.1]], [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-3|Theorem §C7.5.3]]
> - **$\epsilon$ forms**：$\gamma^5=-\frac i{24}\epsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu$
>   - $\gamma^{[\kappa}\gamma^\lambda\gamma^\mu\gamma^{\nu]}=-i\epsilon^{\kappa\lambda\mu\nu}\gamma^5$
>   - $\gamma^{[\lambda}\gamma^\mu\gamma^{\nu]}=+i\epsilon^{\lambda\mu\nu\kappa}\gamma_\kappa\gamma^5$
>   - $\gamma^5\sigma_{\mu\nu}=\frac i2\epsilon_{\mu\nu\lambda\kappa}\sigma^{\lambda\kappa}$
>   - （$[\ ]$ = 权重为 1 的 antisymmetrization：indices 全不同时就等于乘积本身，有重复时为零；$\sigma$ 取 $\frac i2[\,,]$；HW5 P5(d) 的 $\frac1{4i}[\,,]$ 对这个linear identity 同样成立）。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-5|Theorem §C7.13.5]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-6|Theorem §C7.13.6]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-7|Theorem §C7.13.7]]
> - $\epsilon$ 值：$\epsilon^{0123}=+1$，$\epsilon_{0123}=-1$，$\epsilon^{1023}=-1$，$\epsilon^{1230}=-1$（四个的 cyclic shift 是 odd）。[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-5|§C1.5, Caution: The sign of ε⁰¹²³: these notes, Peskin–Schroeder and other books]]
> - Change of basis：$\gamma'^\mu=U\gamma^\mu U^\dagger$（$U$ unitary）保持 algebra
>   - Dirac basis $U_D=\frac1{\sqrt2}(1-\gamma^5\gamma^0)=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$：$\gamma^0_D=\mathrm{diag}(1,1,-1,-1)$，$\gamma^i_D=\gamma^i$。 — [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-2|Theorem §C7.1.2]], [[§C7.5 Chirality and Weyl Spinors#^ex-c7-5-1|Example §C7.5.1]]

> [!model] 步骤
> **(a) Contraction identity**
> 1. 把被 contract 的 $\gamma^\mu$ 朝它的 partner 移：$\gamma^\mu\slashed a=2a^\mu-\slashed a\gamma^\mu$。
> 2. 每一步留下一个 "$2a^\mu$" 项（把邻居 slash 掉）和一个更短的 contraction。
> 3. 最后用 $\gamma_\mu\gamma^\mu=4$。
>
> **(b) Trace**
> 1. 数 $\gamma$：odd（不算 $\gamma^5$）⇒ 0；有 $\gamma^5$ 而少于 4 个其他 $\gamma$ ⇒ 0。
> 2. 先用 contraction identities 和 on-shell $\slashed p\slashed p=p^2$ 缩短；mass 项只保留能配成 even 的。
> 3. 剩下用 $\mathrm{tr}$ of 2、4 个 $\gamma$ 或 reduction formula；$\gamma^5$ 用 $-4i\epsilon$。
> 4. Contract 两个 trace tensor 时，每个 mass 乘的是**另一条** line 的 dot product（→ D4）。
>
> **(c) $\gamma^5$ / $\epsilon$ identity**
> 1. Anticommutation：$\mu$ 在 $\gamma^0\gamma^1\gamma^2\gamma^3$ 里出现一次，穿过另外三个 ⇒ $(-1)^3$。
> 2. Hermiticity：$\gamma^{0\dagger}=\gamma^0$，$\gamma^{i\dagger}=-\gamma^i$，反序后 reorder（数 swaps）。
> 3. $\epsilon$ form：totally antisymmetric ⇒ $\epsilon\times$ 常数，在 (0123) 定常数；lower index 用 $\gamma_3=-\gamma^3$，$\epsilon_{0123}=-1$。

> [!derivation] 推导
> **Contraction identities**（HW5 P2，官方路线）
> - $\gamma_\mu\gamma^\mu=\frac12g_{\mu\nu}\{\gamma^\mu,\gamma^\nu\}=g_{\mu\nu}g^{\mu\nu}=4$
> - $\gamma_\mu\gamma^\nu\gamma^\mu=\gamma_\mu(2g^{\mu\nu}-\gamma^\mu\gamma^\nu)=2\gamma^\nu-4\gamma^\nu=-2\gamma^\nu$
> - $\gamma_\mu\slashed p\slashed q\gamma^\mu=\gamma_\mu\slashed p(2q^\mu-\gamma^\mu\slashed q)=2\slashed q\slashed p+2\slashed p\slashed q=4p\cdot q$（$\gamma_\mu\slashed p\gamma^\mu=-2\slashed p$）
> - $\gamma_\mu\slashed k\slashed p\slashed q\gamma^\mu=\gamma_\mu\slashed k\slashed p(2q^\mu-\gamma^\mu\slashed q)=2\slashed q\slashed k\slashed p-4k\cdot p\,\slashed q=2\slashed q(2k\cdot p-\slashed p\slashed k)-4k\cdot p\,\slashed q=-2\slashed q\slashed p\slashed k$[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-2|Theorem §C7.13.2]]
>
> **$\gamma^5$ facts**（HW5 P5(a)–(c)）
> - $\gamma^5\gamma^\mu=-\gamma^\mu\gamma^5$：$\gamma^\mu$ 穿过 $\gamma^0\gamma^1\gamma^2\gamma^3$ 中另外三个因子，每次 $-1$
> - $(\gamma^5)^2=-\gamma^0\gamma^1\gamma^2\gamma^3\gamma^0\gamma^1\gamma^2\gamma^3=-(-1)^6(\gamma^0)^2(\gamma^1)^2(\gamma^2)^2(\gamma^3)^2=-(+1)(-1)^3=1$
> - $\gamma^{5\dagger}=-i\gamma^{3\dagger}\gamma^{2\dagger}\gamma^{1\dagger}\gamma^{0\dagger}=i\gamma^3\gamma^2\gamma^1\gamma^0=i\gamma^0\gamma^1\gamma^2\gamma^3=\gamma^5$（三个 $\gamma^{i\dagger}=-\gamma^i$；reverse 需要 6 swaps，even）
> - $\epsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu=24\,\epsilon_{0123}\gamma^0\gamma^1\gamma^2\gamma^3=-24(-i\gamma^5)=24i\gamma^5$ ⇒ $$\gamma^5=-\frac i{24}\epsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu$$（不同 $\gamma$ anticommute：reorder 的符号 = permutation sign = $\epsilon$ 的符号）。[[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-1|Theorem §C7.5.1]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-5|Theorem §C7.13.5]]
>
> **Traces**
> - $\mathrm{tr}\gamma^\mu\gamma^\nu=\frac12\mathrm{tr}\{\gamma^\mu,\gamma^\nu\}=4g^{\mu\nu}$（cyclicity）
> - $\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma=2g^{\mu\nu}\mathrm{tr}\gamma^\rho\gamma^\sigma-2g^{\mu\rho}\mathrm{tr}\gamma^\nu\gamma^\sigma+2g^{\mu\sigma}\mathrm{tr}\gamma^\nu\gamma^\rho-\mathrm{tr}\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu$（$\gamma^\mu$ anticommute 到最右）
> - 最后一项 cyclic $=\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma$ ⇒ $$2\,\mathrm{tr}(\cdots)=8(g^{\mu\nu}g^{\rho\sigma}-g^{\mu\rho}g^{\nu\sigma}+g^{\mu\sigma}g^{\nu\rho})$$（同样的一步对 $n$ 个 $\gamma$ 就是 reduction formula）
> - $\mathrm{tr}\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5=\mathrm{tr}(-i\gamma^5\gamma^5)=-4i=-4i\epsilon^{0123}$ ⇒ $\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5=-4i\epsilon^{\mu\nu\rho\sigma}$（totally antisymmetric ⇒ $\propto\epsilon$）。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-3|Theorem §C7.13.3]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-4|Theorem §C7.13.4]]
>
> ![[ph-qft-rev-b4-1.svg|500]]
> *4-$\gamma$ trace 的 recursion：用 $\gamma^\mu\gamma^\alpha=2g^{\mu\alpha}-\gamma^\alpha\gamma^\mu$ 把 $\gamma^\mu$ 依次 anticommute 过 $\gamma^\nu$、$\gamma^\rho$、$\gamma^\sigma$，每一步留下一个 $2g$ 乘一个较短的 trace；到最右边后由 cyclicity 回到原来的 trace，带 $(-1)^3$。所以 $2\,\mathrm{tr}=8(\cdots)$；对 $n$ 个 $\gamma$ 做同样的步骤就是 reduction formula。*
>
> **Line trace**
> - $\mathrm{tr}[(\slashed p'\pm m)\gamma^\mu(\slashed p+m)\gamma^\nu]=\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu]\pm m^2\mathrm{tr}[\gamma^\mu\gamma^\nu]$（odd traces 为零）
> - $=4(p'^\mu p^\nu-g^{\mu\nu}p'\cdot p+p'^\nu p^\mu)\pm4m^2g^{\mu\nu}$（4-$\gamma$ trace）
> - $=4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'\mp m^2)]$。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-5|Theorem §C13.7.5]]
>
> ![[ph-qft-rev-b4-2.svg|420]]
> *一条 fermion line 乘它的 complex conjugate：$\mathcal M$ 里是 $\bar u(p')\gamma^\mu u(p)$，$\mathcal M^\ast$ 里是 $\bar u(p)\gamma^\nu u(p')$（conjugation 反序，$\bar\gamma^\nu=\gamma^\nu$）。对 spins 求和时，虚线（cut）处的 $\sum u\bar u=\slashed p+m$ 把两半粘成一个 closed loop，逆着 fermion arrow 读出一个 trace $\mathrm{tr}[(\slashed p'+m)\gamma^\mu(\slashed p+m)\gamma^\nu]$；$v$ line 换成 $\slashed p-m$（技巧本身 → D4）。*

> [!example] HW 实例
> - **HW5 P2**：用户 (a) components 求和 $(\gamma^0)^2-\sum_i(\gamma^i)^2=1+3=4$
>   - (b) 时间、空间 components 分开算
>   - (c) 两次 lowered anticommutator 再用 (a)
>   - (d) $\slashed q\gamma^\mu=2q^\mu-\gamma^\mu\slashed q$，第二项用 (c)，再 $\slashed k\slashed p=2k\cdot p-\slashed p\slashed k$ ⇒ $-2\slashed q\slashed p\slashed k$。
>   - （官方路线更快，见推导。）
> - **HW7 P1(c)**：$\gamma_\mu\gamma^\mu=4$，$\gamma_\mu\slashed k\gamma^\mu=-2\slashed k$。
> - **HW5 P5**（$\epsilon^{0123}=+1$，$\epsilon_{0123}=-1$）：
>   - (a) 用户逐个移过 $\gamma^3,\gamma^2,\gamma^1,\gamma^0$（官方：数三次 swap）
>   - (b) $\gamma^{5\dagger}=\gamma^5$，$(\gamma^5)^2=1$
>   - (c) 24 项每项都等于 $\epsilon_{0123}\gamma^0\gamma^1\gamma^2\gamma^3$ ⇒ $\gamma^5=-\frac i{24}\epsilon\gamma\gamma\gamma\gamma$；totally antisymmetric ⇒ $\gamma^{[\kappa}\gamma^\lambda\gamma^\mu\gamma^{\nu]}=-i\epsilon^{\kappa\lambda\mu\nu}\gamma^5$
>   - (d) 用户把 (c) 乘 $\gamma_\kappa$（只有与 $\lambda\mu\nu$ 不同的那个 $\kappa$ 存活，$\gamma_\kappa\gamma^\kappa=1$ 不求和）⇒ $\gamma^{[\lambda}\gamma^\mu\gamma^{\nu]}=i\epsilon^{\lambda\mu\nu\kappa}\gamma_\kappa\gamma^5$；再乘 $\gamma_\lambda$，用 HW 的 $4i\sigma^{\mu\nu}=2\gamma^{[\mu}\gamma^{\nu]}$ ⇒ $\gamma^5\sigma_{\mu\nu}=\frac i2\epsilon_{\mu\nu\lambda\kappa}\sigma^{\lambda\kappa}$
>   - （官方：代表性 index (012) 与 (01)，"Lorentz covariance gives the general case"）。
> - **HW6 P3(a)–(b)**：用户先逐块验证 Weyl matrix，再 $\{U\gamma U^\dagger,U\gamma U^\dagger\}=U\{\gamma,\gamma\}U^\dagger=2g^{\mu\nu}$
>   - $U_D$ 用 block multiplication 验 unitary，$$U_D\gamma^\mu_WU_D^\dagger=\frac12\begin{pmatrix}\bar\sigma^\mu+\sigma^\mu&\sigma^\mu-\bar\sigma^\mu\\\bar\sigma^\mu-\sigma^\mu&-\bar\sigma^\mu-\sigma^\mu\end{pmatrix}$$ ⇒ $\gamma^0_D=\mathrm{diag}(1,-1)$，$\gamma^i_D=\gamma^i_W$
>   - （官方：$U_D^\dagger U_D=\frac12(1-(\gamma^5\gamma^0)^2)=1$，$\gamma^0_D=-\gamma^5_W$）。
> - HW6 P5(a)–(c)（chiral transformation）只用到 $\gamma^5$ algebra：$\bar\psi\to\bar\psi e^{+i\alpha\gamma^5}$（同号），$e^{i\alpha\gamma^5}\gamma^\mu=\gamma^\mu e^{-i\alpha\gamma^5}$ ⇒ $\bar\psi\gamma^\mu\psi$ invariant，mass term 不 invariant；Noether 部分 → A3。
> - Trace 的使用：HW10 P3(b)（Mott line，用户用 $\mathrm{tr}\gamma^\mu\gamma^\nu=4g^{\mu\nu}$、$\mathrm{tr}\gamma^\mu=0$）、HW12 P2(b)（Bhabha）、HW13 P2(a)、P3(c) → D4。
> - **Midterm 2026 P1(a)**：$\epsilon_{0123}=-1$，$\epsilon^{1023}=-1$。

> [!caution] 易错点
> - $\gamma_3=-\gamma^3$；$\gamma_\kappa\gamma^\kappa=+1$（不求和）；没有 $\gamma_5$。
> - $\gamma^0\gamma^1\gamma^2\gamma^3=-i\gamma^5$（不是 $+i$）。
> - Contraction (d) 的顺序 reversed：$-2\slashed q\slashed p\slashed k$；"4" 是 $4\cdot\mathbb 1$。
> - $\epsilon_{0123}=-1$；PS p. 50 印的 $\gamma^{\mu\nu\rho}=-i\epsilon^{\mu\nu\rho\sigma}\gamma_\sigma\gamma^5$ 是 misprint（Peskin errata：$+i$）。[[§C7.13 Gamma-Matrix Technology#^cau-c7-13-1|§C7.13, Caution: The sign of the ε trace across sources]]
> - $\sigma^{\mu\nu}$ normalization：course/PS $\frac i2[\,,]$；HW5 P5(d) 用 $\frac1{4i}[\,,]=-\frac12\sigma_{\rm PS}$。linear identity 不受影响，Gordon 受影响。[[§C7.6 The Dirac Conjugate and the Bilinears#^cau-c7-6-1|§C7.6, Caution: Three normalizations of σ^μν]]
> - Hermiticity 依赖 representation（unitary reps），其余 $\gamma^5$ 性质只依赖 algebra。
> - 两条 line 的 interference 是**一个** trace，不是两个 trace 之积（→ D4）。
> - 用 $\bar u$ 时要配**同一个 basis** 的 $\gamma^0$。

> [!remark] 自检
> - 任一 trace 在显式 chiral matrix 上取一个 index 组合核对（例 $\mathrm{tr}\gamma^0\gamma^0=4$，$\mathrm{tr}\gamma^1\gamma^1=-4$）。
> - Trace tensor 对 $\mu\leftrightarrow\nu$ symmetric；massless 时 contract 给 $p'\cdot p$ 型结果。
> - $\gamma^5$ 的 trace 必须 totally antisymmetric；$\mathrm{tr}\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5=-4i$ 与 $\epsilon$ convention 无关。
> - 16 个 basis matrix linearly independent（只有 $\mathbb 1$ 有非零 trace）。

> [!abstract] PS 对照
> - Clifford (3.22) p. 40；$\gamma^5$ (3.68)–(3.72) 与 $\sigma^{\mu\nu}$ table p. 50；traces (5.5)、$\epsilon\epsilon$ (5.6) p. 134；contractions (5.7)–(5.9) p. 135（PS 的 $C\equiv\gamma^0\gamma^2$，$C\gamma^\mu C=-(\gamma^\mu)^{\mathsf T}$ 也在 p. 135）。
> - $\epsilon^{0123}=+1$ 两者相同（PS p. xx）：(3.68) $\gamma^5=-\frac i{4!}\epsilon^{\mu\nu\rho\sigma}\gamma_\mu\gamma_\nu\gamma_\rho\gamma_\sigma$ 与 (5.5) $\mathrm{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5)=-4i\epsilon^{\mu\nu\rho\sigma}$ 照印的用。Bjorken–Drell 用 $\epsilon^{0123}=-1$：所有单 $\epsilon$ 公式反号。
> - p. 50 $\gamma^{\mu\nu\rho}$ 行：misprint，用 $+i$（course 形式）。
>
> ---

### B5 Dirac spinors
*覆盖：Lectures 9, 20 · HW5 P3, P6, HW6 P3(c)–(d), HW9 P1(a)（spin sums）, HW11 P1(c)–(d), P2(b) · Midterm 2026 P3 · PS (3.43)–(3.67) pp. 45–49, helicity two-spinors p. 68, Problem 3.2 p. 72*

> [!principle] 这块解决什么题
> - "Show $v^s(p)e^{ip\cdot x}$ solves the Dirac equation"；"show $u^{r\dagger}(p)v^s(\tilde p)=0$"；"compute $\bar u^r(p)v^s(\tilde p)$"（Midterm 2026 P3 (a)–(c)）；"verify $\bar uu=2m$" 或在 Dirac basis 里验证（HW6 P3(c)–(d)）。
> - "Derive the Gordon identity"（HW5 P3）；"what is $\bar u^s(p)\gamma^\mu u^r(p)$?" → $2p^\mu\delta^{rs}$（HW11 P2(b)）。
> - "Find the helicity two-spinors $\xi_\pm(\theta,\phi)$"（HW5 P6）；"write $u_R$, $u_L$ at $E\gg m$"（HW11 P1(c)）；"show $\bar u_Ru_R=0$ at high energy"（HW11 P1(d)）。
> - Spin sums $\sum u\bar u$、$\sum v\bar v$（propagator numerator、Casimir trick 的输入）。

> [!definition] 概念
> - **Plane-wave solutions。** $\psi=u(p)e^{-ip\cdot x}$（positive frequency，particle）和 $\psi=v(p)e^{+ip\cdot x}$（negative frequency，antiparticle）解 Dirac equation 当且仅当 $(\slashed p-m)u=0$、$(\slashed p+m)v=0$，$p^0=E_{\mathbf p}$。每个 $\mathbf p$ 各有两个独立解（spin）。[[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-7|Theorem §C7.10.7]], [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-1|Theorem §C7.11.1]]
> - **Two-spinors。** $\xi^s$ 是 rest frame 里 particle 的 spin state（$\xi^1=(1,0)^{\mathsf T}$，$\xi^2=(0,1)^{\mathsf T}$，$\sum_s\xi^s\xi^{s\dagger}=1$）；$v$ 用 $\eta^s=\xi^{-s}=-i\sigma^2\xi^{s\ast}$（flipped two-spinor）：antiparticle 的物理 spin 与 $\eta$ 所示**相反**，于是 label $s$ 对 particle 和 antiparticle 都是物理 spin，C 把 $u^s$ 映到 $v^s$（→ B6）。[[§C15.6 Charge Conjugation on Oscillators and Spinors#^def-c15-6-5|Def. §C15.6.5]], [[§C15.8 Physical Spin versus Wave-Function Spin#^thm-c15-8-3|Theorem §C15.8.3]]
> - **Matrix square root。** $\sqrt{p\cdot\sigma}$ 是 $p\cdot\sigma=E-\mathbf p\cdot\boldsymbol\sigma$ 的正 square root；$p\cdot\sigma$ 与 $p\cdot\bar\sigma$ 都是 $\mathbf p\cdot\boldsymbol\sigma$ 的函数，所以互相 commute，且 $(p\cdot\sigma)(p\cdot\bar\sigma)=p^2=m^2$ ⇒ $\sqrt{p\cdot\sigma}\sqrt{p\cdot\bar\sigma}=m$：这是 spinor 题的 unlock identity。在 $\mathbf p\cdot\boldsymbol\sigma$ 的 eigenvector 上 $\sqrt{p\cdot\sigma}=\sqrt{E\mp|\mathbf p|}$。[[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-6|Theorem §C7.10.6]]
> - **Rest frame + boost**：$u_0=\sqrt m(\xi,\xi)$，$u(p)=\Lambda_{1/2}(p)u_0$；所以 $u$ 的形式是 boost 的结果，Dirac equation 在任何 frame 都成立。[[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-8|Theorem §C7.10.8]]
> - **† 与 bar 的区别。** $u^\dagger u=2E$ 是 density（随 frame 变，配合 relativistic normalization）；$\bar uu=u^\dagger\gamma^0u=2m$ 是 Lorentz scalar。$\bar u=u^\dagger\gamma^0$ 在 chiral basis 里交换上下两块。考试最爱考两者对照（$u^\dagger(p)v(\tilde p)=0$ 但 $\bar u(p)v(\tilde p)\ne0$）。[[§C7.12 Normalization and Spin Sums#^thm-c7-12-1|Theorem §C7.12.1]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-2|Theorem §C7.12.2]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-6|Theorem §C7.12.6]]
> - **Spin sums = completeness**：$\sum_su^s\bar u^s=\slashed p+m$、$\sum_sv^s\bar v^s=\slashed p-m$ 是投到 positive / negative-energy solution space 的（未 normalize）projector；它们给出 $S_F$ 的 numerator 和 unpolarized $|\mathcal M|^2$ 的 trace。[[§C7.12 Normalization and Spin Sums#^thm-c7-12-7|Theorem §C7.12.7]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-8|Theorem §C7.12.8]]
> - **On shell 的 slash**：$\slashed p$ 只有紧挨着同一 momentum 的 spinor 时才能换成 $\pm m$；不相邻就先用 $\slashed p\gamma^\mu=2p^\mu-\gamma^\mu\slashed p$ 或 momentum conservation 把它移过去。
> - **Gordon identity**：vector current 拆成 convective 部分 $(p+p')^\mu/2m$ 和 spin（magnetic）部分 $i\sigma^{\mu\nu}q_\nu/2m$；只在两个 on-shell、同 mass 的 spinors 之间成立。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-9|Theorem §C7.13.9]]
> - **Helicity** = spin 在运动方向上的 projection $\hat{\mathbf p}\cdot\mathbf S$，$\mathbf S=\frac12\boldsymbol\Sigma$；helicity two-spinors $\xi_\pm$ 是 $\hat{\mathbf p}\cdot\boldsymbol\sigma$ 的 eigenvectors。
>   - **Chirality** = $\gamma^5$ eigenvalue（Lorentz invariant）。
>   - $m\to0$（或 $E\gg m$）时 particle 的 helicity = chirality：$u_+$ 只剩 lower（R）两 components，$u_-$ 只剩 upper（L）；antiparticle 反过来（$P_Rv$ 是 left-handed antiparticle）。[[§C14.5 Helicity Spinors and the Massless Limit#^def-c14-5-1|Def. §C14.5.1]], [[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-1|Theorem §C14.5.1]], [[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-4|Theorem §C14.5.4]], [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-2|Theorem §C14.6.2]]
>
> ![[ph-qft-rev-b5-2.svg|500]]
> *$m\to0$（或 $E\gg m$）时的 helicity 与 chirality：particle 的 helicity $\pm\frac12$ 就是 chirality R / L（$u_+$ 只剩 lower components，$u_-$ 只剩 upper）；antiparticle 反过来：left-handed antiparticle 的 $v$ 满足 $P_Rv=v$，因为 $v$ 用的 two-spinor 是 $\eta=\xi_{-\lambda}$。细箭头是 momentum，粗箭头是 physical spin。*
>
> - **Bar flips the projector**：$\overline{P_\lambda u}=u^\dagger P_\lambda\gamma^0=\bar u\,P_{-\lambda}$（$\gamma^0\gamma^5=-\gamma^5\gamma^0$）；由此 vertex 的 helicity selection rule（odd/even 个 $\gamma$）→ D5。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-7|Theorem §C14.6.7]]

> [!theorem] 公式
> - $u^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\\sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix}$
>   - $v^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\eta^s\\-\sqrt{p\cdot\bar\sigma}\,\eta^s\end{pmatrix}$
>   - $p\cdot\sigma=E-\mathbf p\cdot\boldsymbol\sigma$，$p\cdot\bar\sigma=E+\mathbf p\cdot\boldsymbol\sigma$
>   - $\slashed p=\begin{pmatrix}0&p\cdot\sigma\\p\cdot\bar\sigma&0\end{pmatrix}$
>   - $\eta^s=\xi^{-s}=-i\sigma^2\xi^{s\ast}$（$\eta^1=(0,1)^{\mathsf T}$，$\eta^2=(-1,0)^{\mathsf T}$）。 — [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-1|Theorem §C7.11.1]], [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-2|Theorem §C7.11.2]], [[§C15.6 Charge Conjugation on Oscillators and Spinors#^def-c15-6-5|Def. §C15.6.5]]
> - Roots：$\sqrt{p\cdot\sigma}=\frac{p\cdot\sigma+m}{\sqrt{2(E+m)}}$，$\sqrt{p\cdot\bar\sigma}=\frac{p\cdot\bar\sigma+m}{\sqrt{2(E+m)}}$
>   - 在 $\hat{\mathbf p}\cdot\boldsymbol\sigma=\pm1$ 上 $\sqrt{p\cdot\sigma}=\sqrt{E\mp|\mathbf p|}$。 — [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-6|Theorem §C7.10.6]]
> - Dirac equation：$(\slashed p-m)u^s(p)=0$，$(\slashed p+m)v^s(p)=0$（by $\sqrt{p\cdot\sigma}\sqrt{p\cdot\bar\sigma}=m$）。 — [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-7|Theorem §C7.10.7]]
>
> ![[ph-qft-c5-4-1.svg|420]]
> *Dirac equation 的 two-component form：两个 Weyl halves 是不同的 representations，mass 是它们之间唯一的 coupling（$i\bar\sigma^\mu\partial_\mu\psi_L=m\psi_R$，$i\sigma^\mu\partial_\mu\psi_R=m\psi_L$）。Momentum space 里就是 $\slashed p$ 的 off-diagonal blocks 经 $m$ 把上下两半连起来；$m\to0$ 时两半 decouple，成为两个 Weyl equations。*
>
> - Bars：$\bar u^s=(\xi^{s\dagger}\sqrt{p\cdot\bar\sigma},\ \xi^{s\dagger}\sqrt{p\cdot\sigma})$
>   - $\bar v^s=(-\eta^{s\dagger}\sqrt{p\cdot\bar\sigma},\ \eta^{s\dagger}\sqrt{p\cdot\sigma})$。[[§C7.2 The Dirac Form#^def-c7-2-2|Def. §C7.2.2]]
> - Norms：$u^{r\dagger}u^s=v^{r\dagger}v^s=2E\delta^{rs}$
>   - $\bar u^ru^s=2m\delta^{rs}$，$\bar v^rv^s=-2m\delta^{rs}$，$\bar u^rv^s=\bar v^ru^s=0$（same $p$）。 — [[§C7.12 Normalization and Spin Sums#^thm-c7-12-1|Theorem §C7.12.1]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-2|Theorem §C7.12.2]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-3|Theorem §C7.12.3]]
> - Opposite three-momenta：$\tilde p\cdot\sigma=p\cdot\bar\sigma$ ⇒ $u^{r\dagger}(p)v^s(\tilde p)=0$
>   - $\bar u^r(p)v^s(\tilde p)=2\xi^{r\dagger}(\mathbf p\cdot\boldsymbol\sigma)\eta^s$
>   - same momentum $u^{r\dagger}(p)v^s(p)=-2\xi^{r\dagger}(\mathbf p\cdot\boldsymbol\sigma)\eta^s\ne0$。 — [[§C7.12 Normalization and Spin Sums#^thm-c7-12-6|Theorem §C7.12.6]]
> - **Spin sums**：$\sum_su^s(p)\bar u^s(p)=\slashed p+m$，$\sum_sv^s(p)\bar v^s(p)=\slashed p-m$。 — [[§C7.12 Normalization and Spin Sums#^thm-c7-12-7|Theorem §C7.12.7]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-8|Theorem §C7.12.8]]
> - On shell：$\slashed pu(p)=mu(p)$，$\bar u(p)\slashed p=m\bar u(p)$，$\slashed pv(p)=-mv(p)$，$\bar v(p)\slashed p=-m\bar v(p)$（adjoint 加 $\gamma^0\gamma^{\mu\dagger}\gamma^0=\gamma^\mu$）。[[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-1|Theorem §C7.10.1]]
> - **Gordon**：$$\bar u(p')\gamma^\mu u(p)=\bar u(p')\Bigl[\frac{(p+p')^\mu}{2m}+\frac{i\sigma^{\mu\nu}q_\nu}{2m}\Bigr]u(p)$$ $q=p'-p$，$\sigma^{\mu\nu}=\frac i2[\gamma^\mu,\gamma^\nu]$。 — [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-9|Theorem §C7.13.9]]
> - Equal momenta：$\bar u^r(p)\gamma^\mu u^s(p)=2p^\mu\delta^{rs}$，$\bar v^r(p)\gamma^\mu v^s(p)=2p^\mu\delta^{rs}$。 — [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-2|Theorem §C14.12.2]]
> - **Helicity two-spinors**（$\hat{\mathbf p}=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$）：$$\hat{\mathbf p}\cdot\boldsymbol\sigma=\begin{pmatrix}\cos\theta&e^{-i\varphi}\sin\theta\\e^{i\varphi}\sin\theta&-\cos\theta\end{pmatrix}$$
>   - $\xi_+=\begin{pmatrix}\cos\frac\theta2\\e^{i\varphi}\sin\frac\theta2\end{pmatrix}$
>   - $\xi_-=\begin{pmatrix}-e^{-i\varphi}\sin\frac\theta2\\\cos\frac\theta2\end{pmatrix}$（phase：$\theta=0$ 给 $(1,0)$、$(0,1)$）。 — [[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-1|Theorem §C14.5.1]]
>
> ![[ph-qft-rev-b5-1.svg|520]]
> *Helicity two-spinors 的几何：$\hat{\mathbf p}=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$；$\xi_+$ 是 $\hat{\mathbf p}\cdot\boldsymbol\sigma$ 的 eigenvalue $+1$ eigenvector（spin 沿 $\hat{\mathbf p}$），$\xi_-$ 是 eigenvalue $-1$（spin 逆着 $\hat{\mathbf p}$）；phase 由 $\theta=0$ 时 $\xi_+=(1,0)^{\mathsf T}$、$\xi_-=(0,1)^{\mathsf T}$ 固定。*
>
> - $u_\pm=\begin{pmatrix}\sqrt{E\mp|\mathbf p|}\,\xi_\pm\\\sqrt{E\pm|\mathbf p|}\,\xi_\pm\end{pmatrix}$
>   - $m\to0$：$u_+=\sqrt{2E}\binom{0}{\xi_+}$（right-chiral），$u_-=\sqrt{2E}\binom{\xi_-}{0}$（left-chiral）
>   - 沿 $+\hat z$：$u_R=\sqrt{2E}(0,0,1,0)^{\mathsf T}$。 — [[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-2|Theorem §C14.5.2]], [[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-4|Theorem §C14.5.4]]
> - Antiparticle of physical helicity $\lambda$：$v$ 用 $\eta=\xi_{-\lambda}$；$m=0$ 时 $P_Rv=v$ ⇔ antiparticle left-handed。 — [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-2|Theorem §C14.6.2]]
> - Chirality：$P_{L,R}=\frac12(1\mp\gamma^5)$，$\overline{P_\lambda u}=\bar uP_{-\lambda}$
>   - high energy $\bar u_R=\sqrt{2E}(\xi_+^\dagger,0)$，$\bar u_L=\sqrt{2E}(0,\xi_-^\dagger)$
>   - ⇒ $\bar u_Ru_R=\bar u_Lu_L=0$，$\bar u_R(b)u_L(a)=2E\,\xi_+^\dagger(b)\xi_-(a)$，$\bar u_L(b)u_R(a)=2E\,\xi_-^\dagger(b)\xi_+(a)$。 — [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-3|Theorem §C7.5.3]], [[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-3|Theorem §C14.11.3]]
> - Dirac basis（$U_D$ → B4）：$$u_D=U_Du=\frac1{\sqrt{E+m}}\begin{pmatrix}(E+m)\xi\\\boldsymbol\sigma\cdot\mathbf p\,\xi\end{pmatrix}$$ $\bar u_D=u_D^\dagger\gamma^0_D$，$\bar u_Du_D=2m\,\xi^\dagger\xi$。 — [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^ex-c7-11-1|Example §C7.11.1]]
> - Rest frame：$u_0=\sqrt m(\xi,\xi)$，$v_0=\sqrt m(\eta,-\eta)$；$u(p)=\Lambda_{1/2}(p)u_0$ $$\Lambda_{1/2}(p)=\mathrm{diag}(\sqrt{p\cdot\sigma/m},\sqrt{p\cdot\bar\sigma/m})$$ — [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-8|Theorem §C7.10.8]]

> [!model] 步骤
> **(a) 验证 spinor 解 Dirac equation**
> 1. $i\partial_\mu\to p_\mu$ on $ue^{-ip\cdot x}$，$\to-p_\mu$ on $ve^{ip\cdot x}$：化为 $(\slashed p\mp m)w=0$。
> 2. 用 block $\slashed p=\begin{pmatrix}0&p\cdot\sigma\\p\cdot\bar\sigma&0\end{pmatrix}$ 乘。
> 3. 用 $(p\cdot\sigma)\sqrt{p\cdot\bar\sigma}=\sqrt{p\cdot\sigma}\,m$（roots commute，$\sqrt{p\sigma}\sqrt{p\bar\sigma}=m$）。替代路线（满分）：rest frame 验证，再 boost。
>
> **(b) Inner products / orthogonality**
> 1. 写出 $u^\dagger$ 或 $\bar u$（bar 交换上下块）。
> 2. 不同 momentum 时先用 $\tilde p\cdot\sigma=p\cdot\bar\sigma$、$\tilde p\cdot\bar\sigma=p\cdot\sigma$ 改写 roots。
> 3. 用 $\sqrt{p\sigma}\sqrt{p\bar\sigma}=m$ 或 $p\cdot\bar\sigma-p\cdot\sigma=2\mathbf p\cdot\boldsymbol\sigma$、$p\cdot\sigma+p\cdot\bar\sigma=2E$ 化简。
>
> **(c) Sandwich identity（Gordon 型）**
> 1. 写 $\gamma^\mu=\frac1{2m}(\slashed p'\gamma^\mu+\gamma^\mu\slashed p)$ inside $\bar u(p')\cdots u(p)$（各自相邻的 Dirac equation）。
> 2. $p'=\frac{p+p'}2+\frac q2$，$p=\frac{p+p'}2-\frac q2$。
> 3. Symmetric part → $g^{\mu\nu}$，antisymmetric → $-i\sigma^{\mu\nu}$。
>
> **(d) Helicity spinors**
> 1. 写 $2\times2$ matrix $\hat{\mathbf p}\cdot\boldsymbol\sigma$；trace 0、det $-1$ ⇒ eigenvalues $\pm1$。
> 2. 用 $e^{\mp i\varphi/2}$ 去掉 $\varphi$；half-angle normalization；在 $\theta=0$ 固定 phase。
> 3. $u_\pm$ 的 roots 换成 $\sqrt{E\mp|\mathbf p|}$；$E\gg m$ 取极限。

> [!derivation] 推导
> **$v$ 解与 spin sum**（Midterm 2026 P3(a)）
> - $(i\slashed\partial-m)v\,e^{ip\cdot x}=-(\slashed p+m)v\,e^{ip\cdot x}$（$i\partial\to-p$）
> - $\slashed pv=\bigl(-(p\cdot\sigma)\sqrt{p\cdot\bar\sigma}\,\eta,\ (p\cdot\bar\sigma)\sqrt{p\cdot\sigma}\,\eta\bigr)=(-m\sqrt{p\cdot\sigma}\,\eta,\ m\sqrt{p\cdot\bar\sigma}\,\eta)=-mv$（roots commute，$\sqrt{p\sigma}\sqrt{p\bar\sigma}=m$）
> - $\sum_su^s\bar u^s=\begin{pmatrix}\sqrt{p\sigma}\sqrt{p\bar\sigma}&(\sqrt{p\sigma})^2\\(\sqrt{p\bar\sigma})^2&\sqrt{p\bar\sigma}\sqrt{p\sigma}\end{pmatrix}=\begin{pmatrix}m&p\cdot\sigma\\p\cdot\bar\sigma&m\end{pmatrix}=\slashed p+m$（$\sum_s\xi^s\xi^{s\dagger}=1$）。[[§C7.12 Normalization and Spin Sums#^thm-c7-12-7|Theorem §C7.12.7]]
>
> **Norms**
> - $u^\dagger u=\xi^\dagger(p\cdot\sigma+p\cdot\bar\sigma)\xi=2E\,\xi^\dagger\xi$
> - $\bar uu=\xi^\dagger(\sqrt{p\bar\sigma}\sqrt{p\sigma}+\sqrt{p\sigma}\sqrt{p\bar\sigma})\xi=2m\,\xi^\dagger\xi$（bar 交换块）；$v$ 多一个 $-$：$\bar vv=-2m$。[[§C7.12 Normalization and Spin Sums#^thm-c7-12-1|Theorem §C7.12.1]], [[§C7.12 Normalization and Spin Sums#^thm-c7-12-2|Theorem §C7.12.2]]
>
> **$u^\dagger(p)v(\tilde p)$ 与 $\bar u(p)v(\tilde p)$**（Midterm 2026 P3(b)–(c)）
> - $v^s(\tilde p)=(\sqrt{p\cdot\bar\sigma}\,\eta^s,\,-\sqrt{p\cdot\sigma}\,\eta^s)$（$\tilde p\cdot\sigma=p\cdot\bar\sigma$）
> - $u^{r\dagger}(p)v^s(\tilde p)=\xi^{r\dagger}(\sqrt{p\sigma}\sqrt{p\bar\sigma}-\sqrt{p\bar\sigma}\sqrt{p\sigma})\eta^s=\xi^{r\dagger}(m-m)\eta^s=0$
> - $\bar u^r(p)v^s(\tilde p)=(\xi^{r\dagger}\sqrt{p\bar\sigma},\,\xi^{r\dagger}\sqrt{p\sigma})\cdot(\sqrt{p\bar\sigma}\,\eta^s,-\sqrt{p\sigma}\,\eta^s)=\xi^{r\dagger}(p\cdot\bar\sigma-p\cdot\sigma)\eta^s=2\xi^{r\dagger}(\mathbf p\cdot\boldsymbol\sigma)\eta^s$[[§C7.12 Normalization and Spin Sums#^thm-c7-12-6|Theorem §C7.12.6]]
>
> **Gordon**（HW5 P3，官方 LHS → RHS）
> - $\bar u'\gamma^\mu u=\frac1{2m}\bar u'(\slashed p'\gamma^\mu+\gamma^\mu\slashed p)u$（$\bar u(p')\slashed p'=m\bar u(p')$，$\slashed pu(p)=mu(p)$）
> - $\slashed p'\gamma^\mu+\gamma^\mu\slashed p=P_\nu\{\gamma^\nu,\gamma^\mu\}+\frac{q_\nu}2[\gamma^\nu,\gamma^\mu]$（$P=\frac{p+p'}2$，$p'=P+\frac q2$，$p=P-\frac q2$）
> - $=2P^\mu+iq_\nu\sigma^{\mu\nu}$（$[\gamma^\nu,\gamma^\mu]=2i\sigma^{\mu\nu}$）⇒ $$\bar u'\gamma^\mu u=\bar u'\bigl[\frac{(p+p')^\mu}{2m}+\frac{i\sigma^{\mu\nu}q_\nu}{2m}\bigr]u$$[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-9|Theorem §C7.13.9]]
> - $q=0$：$\bar u^r(p)\gamma^\mu u^s(p)=\frac{p^\mu}m\bar u^ru^s=2p^\mu\delta^{rs}$（mass-independent，$m\to0$ 仍成立）。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-2|Theorem §C14.12.2]]
>
> **Dirac-basis norm**（HW6 P3(d)）
> - $\bar u_D=u_D^\dagger\gamma^0_D=\frac1{\sqrt{E+m}}((E+m)\xi^\dagger,\,-\xi^\dagger\boldsymbol\sigma\cdot\mathbf p)$（$\gamma^0_D=\mathrm{diag}(1,-1)$）
> - $\bar u_Du_D=\frac{(E+m)^2-|\mathbf p|^2}{E+m}\xi^\dagger\xi=\frac{2m(E+m)}{E+m}=2m$（$(\boldsymbol\sigma\cdot\mathbf p)^2=|\mathbf p|^2$，$E^2-|\mathbf p|^2=m^2$）。[[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^ex-c7-11-1|Example §C7.11.1]]

> [!example] HW 实例
> - **HW5 P3**（Gordon，$\sigma^{\mu\nu}=\frac i2[\gamma^\mu,\gamma^\nu]$，$q=p'-p$）：用户 RHS → LHS：展开 $i\sigma^{\mu\nu}q_\nu=-\frac12(\gamma^\mu\slashed p'-\slashed p'\gamma^\mu-\gamma^\mu\slashed p+\slashed p\gamma^\mu)$，reorder 使 $\slashed p'$ 在左、$\slashed p$ 在右，括号化为 $\slashed p'\gamma^\mu+\gamma^\mu\slashed p$，再用 Dirac equations ⇒ $\frac1{2m}(m+m)\bar u'\gamma^\mu u$。
>   - 官方 LHS → RHS（见推导）。
> - **HW5 P6**：$\hat{\mathbf p}\cdot\boldsymbol\sigma$ 的 eigenvalues $\pm1$
>   - 用户代换 $x=e^{-i\phi/2}x'$，$y=e^{i\phi/2}y'$ 去掉 $\phi$，用含 $1+\cos\theta$ 的关系使 $\theta=0$ regular，half-angle normalization，$\theta=0$ 定 phase
>   - ⇒ $\xi_+=(\cos\frac\theta2,e^{i\phi}\sin\frac\theta2)^{\mathsf T}$，$\xi_-=(-e^{-i\phi}\sin\frac\theta2,\cos\frac\theta2)^{\mathsf T}$，对 $0\le\theta\le\pi$ 直接验证。
> - **HW6 P3(c)**：用户 $u_D=U_Du_W$（basis change 把解映到解），用 explicit roots 与 $p\cdot\sigma+p\cdot\bar\sigma=2E$、$p\cdot\bar\sigma-p\cdot\sigma=2\mathbf p\cdot\boldsymbol\sigma$ ⇒ $u_D=\frac1{\sqrt{E+m}}((E+m)\xi,\boldsymbol\sigma\cdot\mathbf p\,\xi)$
>   - （官方：直接代入 Dirac-basis equation，第一行 $[(E^2-m^2)-(\mathbf p\cdot\boldsymbol\sigma)^2]\xi=0$）。
> - **HW6 P3(d)**：$\bar u_D$ 用 Dirac-basis 的 $\gamma^0_D$ ⇒ $\bar u^ru^s=2m\delta^{rs}$（见推导）。
> - **Midterm 2026 P3**：(a) $(\slashed p+m)v=0$ via block $\slashed p$ 与 $\sqrt{p\sigma}\sqrt{p\bar\sigma}=m$（用户走 rest frame $-m(\gamma^0+1)v'=0$ 再 boost，满分）
>   - (b) $u^{r\dagger}(p)v^s(\tilde p)=0$
>   - (c) $\bar u^r(p)v^s(\tilde p)=2\xi^{r\dagger}(\mathbf p\cdot\boldsymbol\sigma)\eta^s$（用户末行把 $\eta^s$ 写成 $\xi^s$，满分）。
> - **HW9 P1(a)**：spin sums 把 $\langle\psi\bar\psi\rangle$ 变成 $(\slashed p+m)$、$\langle\bar\psi\psi\rangle$ 变成 $(\slashed p-m)$（→ B2）。
> - **HW11 P1(c)**：Weyl basis，$f(\boldsymbol\sigma\cdot\mathbf p)\xi_\pm=f(\pm|\mathbf p|)\xi_\pm$ ⇒ $u_R=(\sqrt{E-|\mathbf p|}\xi_+,\sqrt{E+|\mathbf p|}\xi_+)$，$u_L=(\sqrt{E+|\mathbf p|}\xi_-,\sqrt{E-|\mathbf p|}\xi_-)$
>   - $E-|\mathbf p|=M^2/(E+|\mathbf p|)\to0$ ⇒ $u_R=\sqrt{2E}(0,0,\xi_+)^{\mathsf T}$，$u_L=\sqrt{2E}(\xi_-,0,0)^{\mathsf T}$。
> - **HW11 P1(d)**：$\gamma^0$ 交换上下半 ⇒ $\bar u_R=\sqrt{2E}(\xi_+^\dagger,0)$，$\bar u_L=\sqrt{2E}(0,\xi_-^\dagger)$ ⇒ $\bar u_Ru_R=\bar u_Lu_L=0$，$\bar u_R(b)u_L(a)=2E\,\xi_+^\dagger(b)\xi_-(a)$。
>   - 之后的 CM spinor products 与 amplitudes → D5。
> - **HW11 P2(b)**：Gordon at $q=0$ ⇒ $\frac{p^\mu}m\bar u_{\lambda'}u_\lambda$，$\bar u_{\lambda'}u_\lambda=\xi^\dagger_{\lambda'}[\sqrt{p\bar\sigma}\sqrt{p\sigma}+\sqrt{p\sigma}\sqrt{p\bar\sigma}]\xi_\lambda=2m\delta_{\lambda\lambda'}$ ⇒ $2p^\mu\delta_{\lambda\lambda'}$。

> [!caution] 易错点
> - † vs bar：$u^\dagger(p)v(\tilde p)=0$，但 $\bar u(p)v(\tilde p)\ne0$，$u^\dagger(p)v(p)\ne0$（PS p. 48 的警告）。
> - $v$ 的答案里是 $\eta^s$，不是 $\xi^s$；$\bar vv=-2m$（负号）；$\sum v\bar v=\slashed p-m$。
> - $\bar u$ 要用同一 basis 的 $\gamma^0$（Dirac basis 用 $\gamma^0_D$）。
> - $\slashed p$ 只在紧挨 $u(p)$ 时等于 $m$；先 reorder。
> - Gordon：只在 on-shell、同 mass 的 spinors 之间；$q=p'-p$；$\sigma$ 必须是 $\frac i2[\,,]$；$1/m$ 在 $q=0$ 时抵消，不要以为 $m=0$ 失效。
> - Chiral basis：right-handed 在**下**两 components（$\gamma^5=\mathrm{diag}(-1,1)$）；$\overline{P_Ru}=\bar uP_L$，写成 $\bar uP_R$ 会得到错误的 selection rule。
> - $v$ 的物理 helicity 与它的 two-spinor 相反；$\theta=\pi$ 时直接检查（half-angle 公式除以 $\cos\frac\theta2$）；$\xi_-$ 的 phase 是 convention，取定后不要换。
> - Helicity = chirality 只在 $m\to0$。

> [!remark] 自检
> - $\bar uu=2m$，$u^\dagger u=2E$：$m\to0$ 时 $\bar uu\to0$ 而 $u^\dagger u$ 不变。
> - 把 spin sum 的 trace 取一下：$\mathrm{tr}(\slashed p+m)=4m=\sum_s\bar u^su^s$。
> - Rest frame（$\mathbf p=0$）：$u=\sqrt m(\xi,\xi)$，$\bar u\gamma^\mu u=2p^\mu$ 给 $(2m,\mathbf 0)$。
> - $\xi_\pm$ 在 $\theta=0$ 回到 $(1,0)$、$(0,1)$；$\xi_+^\dagger\xi_-=0$。
> - $|\bar u_R(p')u_L(p)|^2=2p\cdot p'$（$m=0$）。

> [!abstract] PS 对照
> - Boosts (3.48)–(3.49) p. 46；$u$ (3.50) p. 46，high-energy (3.52)–(3.53) p. 47；norms、$v$、orthogonality (3.55)–(3.65) pp. 47–48（$u^\dagger u$ (3.60)、$v^\dagger v$ (3.63)、$u^{r\dagger}(\mathbf p)v^s(-\mathbf p)=0$ (3.65)；p. 48 警告 $u^\dagger(p)v(p)\ne0$）；spin sums (3.66)–(3.67) p. 49。
> - Helicity two-spinors：p. 68（(3.134) 之前），$\xi^{-s}=-i\sigma^2\xi^{s\ast}$ (3.134)–(3.136)。
> - Gordon：Problem 3.2 p. 72（$q=p'-p$）；PS (6.32) 是同一式。Course 的 momentum transfer 在 lectures 里是 $q=p-p'$：Gordon 里保持 $q=p'-p$。
> - PS 的 $\sigma^{\mu\nu}=\frac i2[\gamma^\mu,\gamma^\nu]$ = course。
>
> ---

### B6 C, P, T
*覆盖：Lectures 11–12 · HW6 preamble, HW7 P2–P4, HW9 P5 · Midterm 2026 P1(e), P4 · PS (3.123)–(3.150) pp. 65–71（table p. 71）；detailed balance 不在 PS*

> [!principle] 这块解决什么题
> - "Find $\mathcal P\bar\psi\mathcal P^\dagger$"（Midterm 2026 P4(a)，10 pts）；"show $\mathcal P(i\bar\psi\gamma^5\psi)\mathcal P^\dagger=-i\bar\psi\gamma^5\psi(t,-\mathbf x)$"（P4(b)）。
> - "Parity of $\bar\psi\gamma^\mu\gamma^5\psi$, $\bar\psi\sigma^{\mu\nu}\psi$; C of $V^\mu$, $A^\mu$; T of $i\bar\psi\gamma^5\psi$, $V^\mu$"（HW7 P2）；"which of $V^\mu$, $A^\mu$, $T^{\mu\nu}$ is unchanged under C?" → $A^\mu$（Midterm 2026 P1(e)）。
> - "Show $\Theta\psi(x)\Theta^\dagger=\gamma^5\psi^\ast(-x)$"（HW7 P3）；"$\Theta\phi\Theta^\dagger$?" → $\phi^\ast(-x)$。
> - "Find the operators on $a_{\mathbf p}$, $b_{\mathbf p}$ that give P, C, T on the complex scalar; transform $J^\mu$; why must T be antiunitary; why is a Hermitian, local, Lorentz-scalar $\mathcal L$ CPT invariant"（HW7 P4）。
> - "Show detailed balance from time-reversal invariance"（HW9 P5）。

> [!definition] 概念
> - **Symmetry 在 Hilbert space 上的实现。** 按 Wigner，symmetry 由 unitary 或 antiunitary operator 实现；field 的变换写成 $\mathcal O\psi(x)\mathcal O^\dagger$（course；PS 写 $P\psi P$ 等）。P（$\mathbf x\to-\mathbf x$）与 C（particle ↔ antiparticle，不动 point）是 unitary；T（$t\to-t$）是 **antiunitary**：它把每个 c-number 取 complex conjugate（$\mathcal Tc\mathcal T^\dagger=c^\ast$，包括 Dirac matrix 的元素），但**不**改变 operator 顺序。[[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|Theorem §C5.4.2]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-2|Theorem §C15.9.2]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-3|Theorem §C15.9.3]]
>
> ![[ph-qft-rev-b6-1.svg|380]]
> *P、T、C 对一个 one-particle state 的作用。$\mathcal P$（unitary）：$a^s_{\mathbf p}\to\eta_aa^s_{-\mathbf p}$，位置与 momentum 反向，spin（axial vector）不变。$\mathcal T$（antiunitary）：$a^s_{\mathbf p}\to a^{-s}_{-\mathbf p}$，momentum 与 spin 都反向，位置不变。$\mathcal C$（unitary）：$a^s\leftrightarrow b^s$，变成同一 $\mathbf x$、$\mathbf p$、spin 的 antiparticle。*
>
> - **为什么 T 必须 antiunitary**：$\phi(t,\mathbf x)\to\phi(-t,\mathbf x)$ 把 annihilators 从 $e^{-ip\cdot x}$ 移到 $e^{+ip\cdot x}$；linear operator 只能把 annihilator 变成 creator，破坏 $[a,a^\dagger]$ 的符号（等价地：$[\phi,\pi]=i\delta$ 在 $\pi\to-\pi$ 下需要 $i\to-i$；或 $H$ 要 bounded below）。[[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-1|Theorem §C15.9.1]]
> - **Intrinsic parity。** $\mathcal P\psi\mathcal P^\dagger=\eta_a\gamma^0\psi(\tilde x)$，$|\eta_a|=1$；Dirac field 要求 $\eta_a\eta_b=-1$：fermion 与 antifermion parity 相反，$f\bar f$ 在 orbital $L$ 的 parity 是 $(-1)^{L+1}$。[[§C15.3 Parity on States, Spinors and the Dirac Field#^thm-c15-3-5|Theorem §C15.3.5]], [[§C15.3 Parity on States, Spinors and the Dirac Field#^thm-c15-3-7|Theorem §C15.3.7]]
> - **Bilinears。** $\bar\psi\Gamma\psi$ 的五类 S、P、V、A、T 在 P、C、T 下各带一个符号（下面的 table）；所有符号都来自三条 matrix identity 加两条规则：C 要算一次 fermion anticommutation（$-1$），T 要 conjugate 所有 c-numbers。[[§C15.11 CPT and the CPT Theorem#^thm-c15-11-5|Theorem §C15.11.5]]
> - **Index bookkeeping**：$(-1)^\mu\equiv+1$ for $\mu=0$，$-1$ for $\mu=1,2,3$（不求和）；"lowered index" 写法 $(-1)^\mu V^\mu=V_\mu$。新 argument：P $\tilde x=(t,-\mathbf x)$，T $x_T=(-t,\mathbf x)$，C 同一个 $x$，CPT $-x$。
>
> ![[ph-qft-rev-b6-2.svg|380]]
> *变换后 field 的新 argument：$\mathcal P$ 给 $\tilde x=(t,-\mathbf x)$，$\mathcal T$ 给 $x_T=(-t,\mathbf x)$，$\mathcal C$ 不动 point，$\mathcal{CPT}$ 给 $-x$。*
>
> - **CPT。** $\Theta=\mathcal C\mathcal P\mathcal T$（T 最先作用）是 antiunitary；C 加上 antilinear T 相当于 Hermitian conjugation，PT 相当于 $x\to-x$，每个 Lorentz index 给 $-1$。
>   - **CPT theorem**：local、Hermitian、Lorentz-scalar 的 $\mathcal L$ 满足 $\Theta\mathcal L(x)\Theta^\dagger=\mathcal L(-x)$，于是 $\Theta S\Theta^\dagger=S$。[[§C15.11 CPT and the CPT Theorem#^def-c15-11-1|Def. §C15.11.1]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-2|Theorem §C15.11.2]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-6|Theorem §C15.11.6]]
> - **Detailed balance。** T-invariant interaction ⇒ $USU^{-1}=S^\dagger$（time ordering 变成 anti-time ordering = adjoint）⇒ reciprocity $\mathcal M(i\to f)=\mathcal M(Tf\to Ti)$（momenta 与 spins 反向，in ↔ out）；再绕 scattering plane 的 normal rotate by $\pi$ 恢复 momenta ⇒ 两个反向过程的 spin-summed $|\mathcal M|^2$ 相等。[[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^lem-c15-13-1|Lemma §C15.13.1]], [[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-2|Theorem §C15.13.2]], [[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-3|Theorem §C15.13.3]], [[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-6|Theorem §C15.13.6]]

> [!theorem] 公式
> - **Laws**（HW6 preamble，考试会给出）：$\mathcal P\psi(t,\mathbf x)\mathcal P^\dagger=\eta_a\gamma^0\psi(t,-\mathbf x)$
>   - $\mathcal C\psi\mathcal C^\dagger=-i(\bar\psi\gamma^0\gamma^2)^{\mathsf T}=-i\gamma^2\psi^{\dagger\mathsf T}$（$\psi^{\dagger\mathsf T}\equiv(\psi^\dagger)^{\mathsf T}$，PS 写 $\psi^\ast$）
>   - $\mathcal T\psi(t,\mathbf x)\mathcal T^\dagger=+\gamma^1\gamma^3\psi(-t,\mathbf x)$，$\mathcal T$ antiunitary。[[§C15.3 Parity on States, Spinors and the Dirac Field#^thm-c15-3-5|Theorem §C15.3.5]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-2|Theorem §C15.7.2]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-7|Theorem §C15.9.7]]
> - **Bars**：$\mathcal P\bar\psi\mathcal P^\dagger=\eta_a^\ast\bar\psi(t,-\mathbf x)\gamma^0$
>   - $\mathcal C\bar\psi\mathcal C^\dagger=(-i\gamma^0\gamma^2\psi)^{\mathsf T}$
>   - $\mathcal T\bar\psi\mathcal T^\dagger=\bar\psi(-t,\mathbf x)\gamma^3\gamma^1$。 — [[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-1|Theorem §C15.4.1]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-4|Theorem §C15.7.4]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-8|Theorem §C15.9.8]]
> - **Unlock identities**：P $\gamma^0\gamma^\mu\gamma^0=(-1)^\mu\gamma^\mu$，$\gamma^0\gamma^5\gamma^0=-\gamma^5$，$\gamma^0\sigma^{\mu\nu}\gamma^0=(-1)^\mu(-1)^\nu\sigma^{\mu\nu}$
>   - C $\gamma^0\gamma^2\gamma^{\mu\mathsf T}\gamma^0\gamma^2=-\gamma^\mu$，$\gamma^{5\mathsf T}=\gamma^5$，$[\gamma^5,\gamma^0\gamma^2]=0$
>   - T $\gamma^3\gamma^1\gamma^{\mu\ast}\gamma^1\gamma^3=(-1)^\mu\gamma^\mu$，$\gamma^3\gamma^1\gamma^{5\ast}\gamma^1\gamma^3=\gamma^5$。 — [[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-3|Theorem §C15.4.3]], [[§C15.6 Charge Conjugation on Oscillators and Spinors#^thm-c15-6-4|Theorem §C15.6.4]], [[§C15.10 Fermion Bilinears under Time Reversal#^thm-c15-10-2|Theorem §C15.10.2]]
> - **General bilinear**：P $\bar\psi(\tilde x)\gamma^0\Gamma\gamma^0\psi(\tilde x)$
>   - C $\bar\psi\,\gamma^0\gamma^2\Gamma^{\mathsf T}\gamma^0\gamma^2\,\psi$（$(-i)^2$ 与 fermion sign 合起来 $+1$）
>   - T $\bar\psi(x_T)\gamma^3\gamma^1\Gamma^\ast\gamma^1\gamma^3\psi(x_T)$。[[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-3|Theorem §C15.4.3]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-7|Theorem §C15.7.7]], [[§C15.10 Fermion Bilinears under Time Reversal#^thm-c15-10-2|Theorem §C15.10.2]]
> - **Table**（$\mathcal O\,\mathsf B(x)\,\mathcal O^\dagger$ = factor × $\mathsf B$(new argument)；$\mathsf S=\bar\psi\psi$，$\mathsf P=i\bar\psi\gamma^5\psi$，$\mathsf V^\mu=\bar\psi\gamma^\mu\psi$，$\mathsf A^\mu=\bar\psi\gamma^\mu\gamma^5\psi$，$\mathsf T^{\mu\nu}=\bar\psi\sigma^{\mu\nu}\psi$） — [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-5|Theorem §C15.11.5]]
>
> | | $\mathsf S$ | $\mathsf P$ | $\mathsf V^\mu$ | $\mathsf A^\mu$ | $\mathsf T^{\mu\nu}$ | $\partial_\mu$ |
> |---|---|---|---|---|---|---|
> | P | $+1$ | $-1$ | $(-1)^\mu$ | $-(-1)^\mu$ | $(-1)^\mu(-1)^\nu$ | $(-1)^\mu$ |
> | T | $+1$ | $-1$ | $(-1)^\mu$ | $(-1)^\mu$ | $-(-1)^\mu(-1)^\nu$ | $-(-1)^\mu$ |
> | C | $+1$ | $+1$ | $-1$ | $+1$ | $-1$ | $+1$ |
> | CPT | $+1$ | $+1$ | $-1$ | $-1$ | $+1$ | $-1$ |
>
> - 例：$\mathcal P\mathsf A^\mu\mathcal P^\dagger=-\mathsf A_\mu(\tilde x)$，$\mathcal P\mathsf T^{\mu\nu}\mathcal P^\dagger=\mathsf T_{\mu\nu}(\tilde x)$，$\mathcal T\mathsf V^\mu\mathcal T^\dagger=\mathsf V_\mu(x_T)$；CPT row $=(-1)^{\#\text{indices}}$；free Dirac $\mathcal L$ 对 P、C、T 各自 invariant。[[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-4|Theorem §C15.4.4]], [[§C15.10 Fermion Bilinears under Time Reversal#^thm-c15-10-1|Theorem §C15.10.1]], [[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-5|Theorem §C15.4.5]], [[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-11|Theorem §C15.7.11]], [[§C15.10 Fermion Bilinears under Time Reversal#^thm-c15-10-7|Theorem §C15.10.7]]
> - **CPT on fields**：$\Theta\psi(x)\Theta^\dagger=\gamma^5\psi^{\dagger\mathsf T}(-x)$（$\eta_a=1$；$-i\gamma^1\gamma^3\gamma^0\gamma^2=\gamma^5$）
>   - $\Theta\phi(x)\Theta^\dagger=\phi^\dagger(-x)$
>   - $\Theta\mathcal O(x)\Theta^\dagger=(-1)^n\mathcal O^\dagger(-x)$（$n$ Lorentz indices）。 — [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-1|Theorem §C15.11.1]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-3|Theorem §C15.11.3]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-6|Theorem §C15.12.6]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-6|Theorem §C15.11.6]]
> - **On modes**（Dirac）：P $a^s_{\mathbf p}\to\eta_aa^s_{-\mathbf p}$，$b^s_{\mathbf p}\to\eta_bb^s_{-\mathbf p}$，$\eta_a\eta_b=-1$；C $a^s\leftrightarrow b^s$；T $a^s_{\mathbf p}\to a^{-s}_{-\mathbf p}$。
>   - 背后的 spinor identities：$u(p)=\gamma^0u(\tilde p)$，$v(p)=-\gamma^0v(\tilde p)$；$u^s(p)^\ast=-i\gamma^2v^s(p)$；$u^s(p)^\ast=\gamma^1\gamma^3u^{-s}(\tilde p)$（都用 $\eta^s=\xi^{-s}=-i\sigma^2\xi^{s\ast}$）。 — [[§C15.3 Parity on States, Spinors and the Dirac Field#^thm-c15-3-5|Theorem §C15.3.5]], [[§C15.6 Charge Conjugation on Oscillators and Spinors#^thm-c15-6-5|Theorem §C15.6.5]], [[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c15-9-5|Theorem §C15.9.5]]
> - **Complex scalar**（$\mathcal P\phi\mathcal P^\dagger=\phi(t,-\mathbf x)$，$\mathcal C\phi\mathcal C^\dagger=\phi^\dagger$，$\mathcal T\phi\mathcal T^\dagger=\phi(-t,\mathbf x)$）：
>   - P $a_{\mathbf p}\to a_{-\mathbf p}$，$b_{\mathbf p}\to b_{-\mathbf p}$（unitary）
>   - C $a_{\mathbf p}\leftrightarrow b_{\mathbf p}$（unitary）
>   - T $a_{\mathbf p}\to a_{-\mathbf p}$，$b_{\mathbf p}\to b_{-\mathbf p}$（antiunitary）。[[§C15.2 Parity of the Scalar Field#^thm-c15-2-2|Theorem §C15.2.2]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-1|Theorem §C15.12.1]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-2|Theorem §C15.12.2]]
> - Derivatives：P $\partial^\mu\to(-1)^\mu\partial^\mu$；T $\partial^\mu\to-(-1)^\mu\partial^\mu$；C 不变。
>   - Current $J^\mu=i[\phi^\ast\partial^\mu\phi-(\partial^\mu\phi^\ast)\phi]$：P $(-1)^\mu J^\mu(\tilde x)$，T $(-1)^\mu J^\mu(x_T)$（derivative 的符号与 $i\to-i$ 抵消），C $-J^\mu$，CPT $-J^\mu(-x)$：与 Dirac $\mathsf V^\mu$ 相同。[[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-3|Theorem §C15.12.3]], [[§C15.12 C, T and CPT for the Complex Scalar Field#^thm-c15-12-4|Theorem §C15.12.4]]
> - Real scalar 与 photon 的 C、P、T：B1 panels row F19（photon 那行是由 $\mathsf V^\mu$ 推出的 inference，不是 vault row）。
> - **Detailed balance**（same $E_{\rm cm}$，CM）：$$\frac{d\sigma/d\Omega\,(ab\to a'b')}{d\sigma/d\Omega\,(a'b'\to ab)}=\frac{\mathbf k'^2(2s_{a'}+1)(2s_{b'}+1)}{\mathbf k^2(2s_a+1)(2s_b+1)}$$ $\mathbf k$、$\mathbf k'$ = initial、final CM momenta of $ab\to a'b'$。[[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-6|Theorem §C15.13.6]]

> [!model] 步骤
> **(a) Bilinear 在 P / C / T 下（一个 template）**
> 1. 由 $\mathcal O\psi\mathcal O^\dagger$ 推 $\mathcal O\bar\psi\mathcal O^\dagger=(\mathcal O\psi\mathcal O^\dagger)^\dagger\gamma^0$（T：$\gamma^0$ real 不变；$\gamma^{i\dagger}=-\gamma^i$）。
> 2. 在两个 field 之间插入 $\mathcal O^\dagger\mathcal O=1$：$\mathcal O(\bar\psi\Gamma\psi)\mathcal O^\dagger=(\mathcal O\bar\psi\mathcal O^\dagger)\,\Gamma^{(\ast)}\,(\mathcal O\psi\mathcal O^\dagger)$。
> 3. P：$\gamma^0\Gamma\gamma^0$。
> 4. C：写 spinor indices，交换两个 fermion operators（$-1$；c-number 因 normal ordering 丢掉），transpose ⇒ $\bar\psi\gamma^0\gamma^2\Gamma^{\mathsf T}\gamma^0\gamma^2\psi$。
> 5. T：所有 c-numbers 取 conjugate（$i\to-i$；$\gamma^2\to-\gamma^2$；$\mathsf P$ 和 $\sigma^{\mu\nu}$ 里都有显式 $i$），$\gamma^3\gamma^1\Gamma^\ast\gamma^1\gamma^3$，不 reorder。
> 6. 读符号，$|\eta_a|^2=1$，写新 argument；对 table。
>
> **(b) Composite（CPT on $\psi$）**
> 1. Inside out：紧挨着 field 的 operator 先作用（T 最先）。
> 2. 产生的 matrix 是 c-numbers，穿过后面的 unitary P、C 不变（只有 antiunitary 在它们之后作用时才 conjugate）。
> 3. 化简 matrix 乘积：$\gamma^0\gamma^1\gamma^2\gamma^3=-i\gamma^5$。
>
> **(c) Operators on ladder operators（scalar）**
> 1. 展开目标 field（$\phi(\tilde x)$、$\phi^\dagger(x)$、$\phi(x_T)$），relabel $\mathbf p\to-\mathbf p$（$p\cdot\tilde x=\tilde p\cdot x$，$p\cdot x_T=-\tilde p\cdot x$）恢复 $e^{\mp ip\cdot x}$。
> 2. 试 linear / antilinear，分别 match $e^{-ip\cdot x}$ 和 $e^{+ip\cdot x}$ 的系数。
> 3. 排除 annihilator → creator（commutator 符号错）：这决定 unitary 还是 antiunitary。
> 4. 读出 $\mathcal Oa_{\mathbf p}\mathcal O^{-1}$、$\mathcal Ob_{\mathbf p}\mathcal O^{-1}$，取 adjoint 得 $a^\dagger$、$b^\dagger$。
>
> **(d) Detailed balance**
> 1. Fixed spins：$\frac{d\sigma}{d\Omega}(ab\to a'b')=\frac{|\mathbf k'|}{|\mathbf k|}\frac{|\mathcal M|^2}{64\pi^2E_{\rm cm}^2}$（→ E3）；reverse process $\mathbf k\leftrightarrow\mathbf k'$。
> 2. Unpolarized：average initial spins，sum final。
> 3. T：$USU^{-1}=S^\dagger$ ⇒ $\mathcal M(i\to f)=\mathcal M(Tf\to Ti)$。
> 4. Spins 沿 normal $\hat{\mathbf n}$ quantize，绕 $\hat{\mathbf n}$ rotate by $\pi$：momenta 恢复，spins 仍反向，只差 phases。
> 5. $m\to-m$ 是 bijection ⇒ spin sums 相等 ⇒ ratio。

> [!derivation] 推导
> **P on $\bar\psi$ and on $\mathsf P$**（Midterm 2026 P4）
> - $\mathcal P\bar\psi\mathcal P^\dagger=(\eta_a\gamma^0\psi(\tilde x))^\dagger\gamma^0=\eta_a^\ast\psi^\dagger(\tilde x)\gamma^0\gamma^0=\eta_a^\ast\bar\psi(\tilde x)\gamma^0$（$(UAU^{-1})^\dagger=UA^\dagger U^{-1}$，$\gamma^{0\dagger}=\gamma^0$）
> - $\mathcal P(i\bar\psi\gamma^5\psi)\mathcal P^\dagger=|\eta_a|^2\,i\bar\psi(\tilde x)\gamma^0\gamma^5\gamma^0\psi(\tilde x)=-i\bar\psi\gamma^5\psi(\tilde x)$（插入 $\mathcal P^\dagger\mathcal P$；$\gamma^0\gamma^5\gamma^0=-\gamma^5$）。[[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-1|Theorem §C15.4.1]], [[§C15.4 Fermion Bilinears under Parity#^thm-c15-4-4|Theorem §C15.4.4]]
>
> **C on $\mathsf V^\mu$**（HW7 P2(b)）
> - $\mathcal C\bar\psi\gamma^\mu\psi\mathcal C^\dagger=(-i\gamma^0\gamma^2\psi)^{\mathsf T}\gamma^\mu(-i\gamma^2\psi^{\dagger\mathsf T})=(-i)^2\psi^{\mathsf T}(\gamma^0\gamma^2)^{\mathsf T}\gamma^\mu\gamma^2\psi^{\dagger\mathsf T}$
> - $=+\psi^\dagger\gamma^{2\mathsf T}\gamma^{\mu\mathsf T}\gamma^0\gamma^2\psi$（components $\psi_aM_{ab}\psi^\dagger_b=-\psi^\dagger_bM_{ab}\psi_a$：anticommute 两个 fermion operators，c-number 因 normal ordering 丢掉；$M^{\mathsf T}=\gamma^{2\mathsf T}\gamma^{\mu\mathsf T}\gamma^0\gamma^2$；$(-i)^2(-1)=+1$）
> - $=\bar\psi\gamma^0\gamma^2\gamma^{\mu\mathsf T}\gamma^0\gamma^2\psi$（$\psi^\dagger=\bar\psi\gamma^0$；chiral basis $\gamma^{2\mathsf T}=\gamma^2$）$=-\bar\psi\gamma^\mu\psi$（$\gamma^0\gamma^2\gamma^{\mu\mathsf T}\gamma^0\gamma^2=-\gamma^\mu$）。[[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-6|Theorem §C15.7.6]]
> - $\mathsf A^\mu$：$(\gamma^\mu\gamma^5)^{\mathsf T}=\gamma^5\gamma^{\mu\mathsf T}$，$\gamma^5$ 与 $\gamma^0\gamma^2$ commute ⇒ $-\gamma^5\gamma^\mu=+\gamma^\mu\gamma^5$ ⇒ $\mathcal C\mathsf A^\mu\mathcal C^\dagger=+\mathsf A^\mu$。[[§C15.7 Charge Conjugation on the Field and Bilinears#^thm-c15-7-9|Theorem §C15.7.9]]
>
> **T on $\mathsf P$**（HW7 P2(c)）
> - $\mathcal T(i\bar\psi\gamma^5\psi)\mathcal T^\dagger=-i\,\bar\psi(x_T)\gamma^3\gamma^1\gamma^{5\ast}\gamma^1\gamma^3\psi(x_T)$（$i\to-i$）
> - $=-i\bar\psi\gamma^5\psi(x_T)=-\mathsf P(x_T)$（$\gamma^5$ real，与 $\gamma^1\gamma^3$ commute；$\gamma^3\gamma^1\gamma^1\gamma^3=1$）。[[§C15.10 Fermion Bilinears under Time Reversal#^thm-c15-10-4|Theorem §C15.10.4]]
>
> **CPT on $\psi$**（HW7 P3，$\eta_a=1$）
> - T：$\gamma^1\gamma^3\psi(-t,\mathbf x)$；P：$\gamma^1\gamma^3\gamma^0\psi(-x)$（c-number matrix 穿过 unitary P）
> - C：$\mathcal C\psi(-x)\mathcal C^\dagger=-i(\psi^\dagger(-x)\gamma^2)^{\mathsf T}=-i\gamma^2\psi^{\dagger\mathsf T}(-x)$（$\gamma^{2\mathsf T}=\gamma^2$）
> - $\gamma^1\gamma^3\gamma^0\gamma^2=\gamma^0\gamma^2\gamma^1\gamma^3=-\gamma^0\gamma^1\gamma^2\gamma^3=i\gamma^5$（$\gamma^1\gamma^3$ 与 $\gamma^0$、$\gamma^2$ commute）⇒ $-i\cdot i\gamma^5=\gamma^5$ ⇒ $\Theta\psi(x)\Theta^\dagger=\gamma^5\psi^{\dagger\mathsf T}(-x)$。[[§C15.11 CPT and the CPT Theorem#^thm-c15-11-1|Theorem §C15.11.1]], [[§C15.11 CPT and the CPT Theorem#^thm-c15-11-3|Theorem §C15.11.3]]
>
> **Detailed balance**（HW9 P5）
> - $\frac{d\sigma}{d\Omega'}(ab\to a'b')=\frac{1}{64\pi^2E_{\rm cm}^2}\frac{|\mathbf k'|}{|\mathbf k|}|\mathcal M(ab\to a'b')|^2$（flux $2E_a2E_b|\mathbf v_a-\mathbf v_b|=4|\mathbf k|E_{\rm cm}$）
> - Unpolarized ratio $$=\frac{\mathbf k'^2}{\mathbf k^2}\frac{(2s_{a'}+1)(2s_{b'}+1)}{(2s_a+1)(2s_b+1)}\frac{\sum|\mathcal M(ab\to a'b')|^2}{\sum|\mathcal M(a'b'\to ab)|^2}$$（average initial，sum final）
> - $\mathcal M(a(\mathbf k,m_a)b(-\mathbf k,m_b)\to a'(\mathbf k',m_{a'})b'(-\mathbf k',m_{b'}))=\mathcal M(a'(-\mathbf k',-m_{a'})b'(\mathbf k',-m_{b'})\to a(-\mathbf k,-m_a)b(\mathbf k,-m_b))$ up to a phase（$USU^{-1}=S^\dagger$）
> - 绕 $\hat{\mathbf n}$ rotate by $\pi$（$RSR^{-1}=S$）恢复 momenta；$m\to-m$ bijection ⇒ 两个 $\sum|\mathcal M|^2$ 相等 ⇒ 结果。[[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-4|Theorem §C15.13.4]], [[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-5|Theorem §C15.13.5]], [[§C15.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c15-13-6|Theorem §C15.13.6]]
>
> ![[ph-qft-c9-13-1.svg|520]]
> *Detailed balance 的步骤（scattering plane，normal $\hat{\mathbf n}$ 指出纸面，spins 沿 $\hat{\mathbf n}$ quantize）：(a) $a+b\to a'+b'$；(b) $U(\mathcal T)$ 给 $a'+b'\to a+b$，momenta 与 spin projections 全部反向；(c) 再绕 $\hat{\mathbf n}$ rotate by $\pi$（$R=e^{-i\pi\hat{\mathbf n}\cdot\mathbf J}$）：momenta 恢复，$m\to-m$ 保留。*

> [!example] HW 实例
> - **HW7 P2(a)**（parity，HW6 preamble conventions）：$\gamma^0\gamma^\mu\gamma^5\gamma^0=-(\gamma^0\gamma^\mu\gamma^0)\gamma^5$ ⇒ $\mathcal PA^\mu\mathcal P^\dagger=-(-1)^\mu A^\mu(\tilde x)$（$A^0$ 变号，$A^i$ 不变）
>   - $\gamma^0\sigma^{\mu\nu}\gamma^0=(-1)^\mu(-1)^\nu\sigma^{\mu\nu}$ ⇒ $\mathcal PT^{\mu\nu}\mathcal P^\dagger=(-1)^\mu(-1)^\nu T^{\mu\nu}(\tilde x)$
>   - （官方写 $-A_\mu(t,-\mathbf x)$、$T_{\mu\nu}(t,-\mathbf x)$）。
> - **HW7 P2(b)**：用户 $\mathcal C\psi\mathcal C^\dagger=-i\gamma^2\psi^{\dagger\mathsf T}$；component 形式 anticommute（$-1$），regroup ⇒ $\bar\psi\gamma^0\gamma^2\gamma^{\mu\mathsf T}\gamma^0\gamma^2\psi$
>   - $\gamma^{\mu\mathsf T}\gamma^0\gamma^2=-\gamma^0\gamma^2\gamma^\mu$ 对每个 $\mu$（symmetric $\gamma^{0,2}$ 与 antisymmetric $\gamma^{1,3}$ 分开讨论）⇒ $(\gamma^2)^2\gamma^\mu=-\gamma^\mu$ ⇒ $\mathcal CV^\mu\mathcal C^\dagger=-V^\mu$；axial ⇒ $+A^\mu$。
> - **HW7 P2(c)**：$\mathcal T\bar\psi\Gamma\psi\mathcal T^{-1}=\bar\psi(x_T)\gamma^3\gamma^1\Gamma^\ast\gamma^1\gamma^3\psi(x_T)$ ⇒ $\mathcal TP\mathcal T^{-1}=-P(x_T)$
>   - $\gamma^1\gamma^3$ 与 $\gamma^0,\gamma^2$ commute、与 $\gamma^1,\gamma^3$ anticommute，$\gamma^{2\ast}=-\gamma^2$ ⇒ $\mathcal TV^\mu\mathcal T^{-1}=(-1)^\mu V^\mu(x_T)$（density even，current odd）。
> - **HW7 P3**：见推导（官方先把 C 写成 $-i\gamma^2\psi^\ast$）。
> - **HW7 P4(a)**：用户写出 $\phi$、$\phi^\dagger$ 展开，$p\cdot\tilde x=\tilde p\cdot x$，$p\cdot x_T=-\tilde p\cdot x$
>   - linear 保留系数、antilinear conjugate 系数；用 $[a,a^\dagger]$ 的符号排除 annihilator → creator
>   - ⇒ $\mathcal Pa_p\mathcal P^\dagger=a_{-p}$，$\mathcal Pb_p\mathcal P^\dagger=b_{-p}$；$\mathcal Ca_p\mathcal C^\dagger=b_p$，$\mathcal Cb_p\mathcal C^\dagger=a_p$；$\mathcal Ta_p\mathcal T^{-1}=a_{-p}$，$\mathcal Tb_p\mathcal T^{-1}=b_{-p}$（T antiunitary，因为 $\phi(x_T)$ 的展开里 annihilators 乘 $e^{+ip\cdot x}$）。
> - **HW7 P4(b)**：$\mathcal PJ^\mu\mathcal P^\dagger=(-1)^\mu J^\mu(\tilde x)$；T：两项都得 $-(-1)^\mu$，加上 $i\to-i$ ⇒ $(-1)^\mu J^\mu(x_T)$；C：$\phi\leftrightarrow\phi^\dagger$，bosonic reorder（丢 c-number）⇒ $-J^\mu$。
> - **HW7 P4(c)**（qualitative）：$\Theta\phi\Theta^\dagger=\phi^\dagger(-x)$，$\Theta\psi\Theta^\dagger=\gamma^5\psi^\ast(-x)$
>   - locality ⇒ 所有因子在 $-x$；PT 作为 $x\to-x$，每个 index $-1$；C + antilinear T 作为 Hermitian conjugation ⇒ $\Theta O(x)\Theta^\dagger=(-1)^nO^\dagger(-x)$；Lorentz scalar ⇒ $n$ even；Hermitian ⇒ $O(-x)$；integrate ⇒ $\Theta S\Theta^\dagger=S$
>   - （满分要点：Lorentz invariance、Hermiticity、CPT 作用为 $x\to-x$）。
> - **Midterm 2026 P4**：(a) $\mathcal P\bar\psi\mathcal P^\dagger=\bar\psi(t,-\mathbf x)\gamma^0$（$\eta_a=1$）；(b) $\mathcal PP\mathcal P^\dagger=-P(t,-\mathbf x)$（见推导）。
> - **Midterm 2026 P1(e)**：C 下不变的是 (B) $A^\mu$（$V^\mu$：$-1$，$T^{\mu\nu}$：$-1$）。
> - **HW9 P5**：用户路线即上面的推导（flux $4|\mathbf k|E_{\rm cm}$；$Ua^m_{\mathbf p}U^{-1}=a^{-m}_{-\mathbf p}$；$USU^{-1}=S^\dagger$；spins 沿 normal，rotate by $\pi$；$m\to-m$ bijection）。

> [!caution] 易错点
> - C 漏掉 fermion anticommutation 的 $-1$ 会把 C 那一行全部反号。
> - T 要 conjugate **所有** c-numbers：$\mathsf P=i\bar\psi\gamma^5\psi$ 的 $i$、$\sigma^{\mu\nu}=\frac i2[\,,]$ 的 $i$、imaginary 的 $\gamma^2$；T 不 reverse operator 顺序（与 † 不同）。
> - Arguments：P $(t,-\mathbf x)$，T $(-t,\mathbf x)$，C 同一点，CPT $-x$。
> - T 下 derivative 是 $-(-1)^\mu$（time derivative 变号）；current 的 T 结果靠显式 $i$ 抵消。
> - Composite 的作用顺序：T 最先；换顺序会改变中间 matrix。
> - PS 的 T matrix 是 $-\gamma^1\gamma^3$：bilinears 不受影响，single-field laws（CPT on $\psi$）差 $-1$；按要求保持 $\eta_a=1$。
> - Weyl-basis 事实（$\gamma^0,\gamma^2$ symmetric、$\gamma^2$ 唯一 imaginary）依赖 basis；table 的符号不依赖。
> - Detailed balance：spin 因子只来自 initial-state averaging；必须同一 $E_{\rm cm}$；rotation by $\pi$ 不能省。

> [!remark] 自检
> - $\bar\psi(i\slashed\partial-m)\psi$ 对 P、C、T 各自 invariant（$\mathsf V$ 的符号与 $\partial_\mu$ 的符号抵消）。
> - CPT row $=(-1)^{\#\text{indices}}$；QED 的 $\mathsf V^\mu A_\mu$ 每个 symmetry 下都 invariant（photon row F19 由此推出）。
> - $\mathcal P^2$ on $\psi$：$\eta_a^2\gamma^0\gamma^0=\eta_a^2$；$\Theta\psi\Theta^\dagger$ 的 matrix $-i\gamma^1\gamma^3\gamma^0\gamma^2=\gamma^5$。
> - Detailed balance：$ab\to a'b'$ 与反过程交换后 ratio 取倒数。

> [!abstract] PS 对照
> - P (3.123)–(3.129) pp. 65–66；helicity two-spinors 与 T (3.133)–(3.142) pp. 67–69；C (3.143)–(3.150) p. 70–71；C, P, T, CPT table p. 71（符号与 course 相同）；CPT 讨论 p. 71。
> - PS 写 $P\psi P$、$C\psi C$、$T\psi T$、$\eta_a^2=\pm1$；course 写 $\mathcal O\psi\mathcal O^\dagger$、$|\eta_a|=1$；P、C 的 matrix 相同。[[§C15.3 Parity on States, Spinors and the Dirac Field#^cau-c15-3-1|§C15.3, Caution: Which side the inverse is on, and the names of the phases]]
> - PS (3.139) $T\psi T=(-\gamma^1\gamma^3)\psi(-t,\mathbf x)$，course $+\gamma^1\gamma^3$。[[§C15.9 Time Reversal on States, Spinors and the Dirac Field#^cau-c15-9-3|§C15.9, Caution: Signs and names in Peskin–Schroeder and Yu]]
> - PS p. 135：$C\equiv\gamma^0\gamma^2$，$C^2=1$，$C\gamma^\mu C=-(\gamma^\mu)^{\mathsf T}$（等价于上面的 C unlock identity）。
> - Complex scalar：PS Problem 3.7 pp. 72–73（HW7 P4 改编自它）。Detailed balance：PS 没有。

## C. Perturbation theory & diagrams

本 cluster 的五块按 perturbation theory 的流水线排列：C1 把 interacting theory 的 correlator 和 S-matrix element 写成 free fields 的 time-ordered product（Dyson series），C2 用 Wick's theorem 把它拆成 contractions，C3 给每个 diagram 的 symmetry factor，C4 从 $\mathcal L$ 直接读出 vertex factor 和 propagator，C5 列出一个 process 在给定 order 的全部 diagrams 和 channels。从 diagram 写 $i\mathcal M$、fermion line 的 relative sign、$|\mathcal M|^2$ 在 cluster D；Mandelstam、$\sigma$、$\Gamma$ 在 cluster E。

**本 cluster 的记号**（每块第一次用到时也会再说）：$g=\mathrm{diag}(+,-,-,-)$；$E_{\mathbf p}=\sqrt{\mathbf p^2+m^2}$；$\phi_I$ = interaction-picture field（free field），$\phi_H$ = Heisenberg field；$|0\rangle$ = free vacuum，$|\Omega\rangle$ = interacting vacuum；$D_F(x-y)=\langle0|T\{\phi(x)\phi(y)\}|0\rangle$，momentum space $\frac{i}{p^2-m^2+i\epsilon}$；$D_W(x-y)=\langle0|\phi(x)\phi(y)|0\rangle$（PS 叫 $D$）；$S_F(x-y)=\langle0|T\{\psi(x)\bar\psi(y)\}|0\rangle$；relativistic normalization $|\mathbf p\rangle=\sqrt{2E_{\mathbf p}}a^\dagger_{\mathbf p}|0\rangle$；$\langle f|iT|i\rangle=(2\pi)^4\delta^4(\sum p_{\rm in}-\sum p_{\rm out})\,i\mathcal M$。公式后的链接指向 vault 出处。

---

### C1 Interaction picture & Dyson series
*覆盖：Lecture 13（Lecture 14 slide 24 的 $T(1-i\epsilon)$）· HW8 P3(a)；HW8 P1、HW9 P2–P4 的第一步 · PS §4.2 pp. 83–87 · ★*

> [!principle] 这块解决什么题
> - "Define the interaction-picture field / the time-evolution operator $U(t)$; which equation does $U$ satisfy?"
> - "Show that $U(t)=T\exp[-i\int_0^tdt'H_I(t')]$（Dyson's formula）；why is $U(t)\ne\exp[-i\int_0^tH_I]$?"
> - "Write $\langle\Omega|T\{\phi(x)\phi(y)\}|\Omega\rangle$ in terms of free fields"（master formula / Gell-Mann–Low），"what does $T\to\infty(1-i\epsilon)$ do?"
> - "Write the order-$\lambda^n$ term"（所有 diagram 题的第一行：HW8 P1、HW9 P2、HW9 P3(b)、HW9 P4(a)）。
> - Light version（HW8 P3(a)）："the probability that a classical source creates no particles is $$|\langle0|T\exp(i\int d^4x\,j\phi_I)|0\rangle|^2$$：explain the sign in the exponent"。

> [!definition] 概念
> - **Split of $H$.** $\phi^4$ theory：$\mathcal L=\frac12(\partial\phi)^2-\frac12m^2\phi^2-\frac{\lambda}{4!}\phi^4$。Interaction 不含 derivatives 时 conjugate momentum 不变（$\pi=\dot\phi$），所以 $\mathcal H=\mathcal H_0+\mathcal H_{\rm int}$，$\mathcal H_{\rm int}=-\mathcal L_{\rm int}=\frac{\lambda}{4!}\phi^4$ — [[§C9.1 From Free to Interacting Fields#^thm-c9-1-4|Theorem §C9.1.4]], [[§C9.1 From Free to Interacting Fields#^thm-c9-1-5|Theorem §C9.1.5]]。$H_0$ 是 normal-ordered free Hamiltonian，$H_0|0\rangle=0$：zero of energy 是 free vacuum，不是 interacting vacuum — [[§C9.1 From Free to Interacting Fields#^def-c9-1-1|Def. §C9.1.1]]。
> - **三个 picture 的 field.** Schrödinger field $\phi_S(\mathbf x)$（reference time 的 operator，不依赖 $t$）；Heisenberg field $\phi_H(t,\mathbf x)=e^{iHt}\phi_Se^{-iHt}$（用 full $H$ evolve，未知）；**interaction-picture field** $\phi_I(t,\mathbf x)=e^{iH_0t}\phi_S(\mathbf x)e^{-iH_0t}$（只用 $H_0$ evolve）[[§C9.2 The Interaction Picture#^def-c9-2-1|Def. §C9.2.1]]。$\phi_I$ 就是 free field 的 mode expansion，满足 free Klein–Gordon equation，所以它的 free-vacuum correlators 就是 free 的 $D_F$ — [[§C9.2 The Interaction Picture#^thm-c9-2-1|Theorem §C9.2.1]], [[§C9.2 The Interaction Picture#^thm-c9-2-2|Theorem §C9.2.2]], [[§C9.2 The Interaction Picture#^thm-c9-2-3|Theorem §C9.2.3]]。
> - **Time-evolution operator relative to the free theory.** $U(t)=e^{iH_0t}e^{-iHt}$，$U(0)=\mathbf 1$：interaction 在 free evolution 之外额外造成的 evolution — [[§C9.2 The Interaction Picture#^def-c9-2-2|Def. §C9.2.2]]。它把两个 field 联系起来：$$\phi_H(t,\mathbf x)=U(t)^\dagger\phi_I(t,\mathbf x)U(t)$$ — [[§C9.2 The Interaction Picture#^thm-c9-2-4|Theorem §C9.2.4]]。
> - **$H_I(t)$.** Interaction Hamiltonian 在 interaction picture 里：$$H_I(t)=e^{iH_0t}H_{\rm int}e^{-iH_0t}=\int d^3x\,\frac{\lambda}{4!}\phi_I(t,\mathbf x)^4$$，即把 $H_{\rm int}$ 里的 field 换成 free field — [[§C9.2 The Interaction Picture#^thm-c9-2-6|Theorem §C9.2.6]]。它是 operator，不同时刻的 $H_I(t_1)$、$H_I(t_2)$ 不 commute。
> - **Time-ordered exponential.** $T\{\exp[-i\int_{t'}^tH_I]\}$ 定义为 exponential series，每一项里的 $H_I(t_1)\cdots H_I(t_n)$ 按时间排好（latest 在左）[[§C9.3 The Time-Evolution Operator and Time Ordering#^def-c9-3-1|Def. §C9.3.1]]。它不是一个 exponential，而是 "series + 每项做 time ordering" 这条指令。
> - **Dyson's formula.** $U$ 解 $i\partial_tU=H_IU$，$U(0)=\mathbf 1$；解是 $T\exp$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-2|Theorem §C9.3.2]], [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-7|Theorem §C9.3.7]]。两时刻版本 $$U(t,t')=e^{iH_0t}e^{-iH(t-t')}e^{-iH_0t'}$$，同一个 time ordering 内 exponents 相加 — [[§C9.4 The Time-Evolution Operator Between Two Times#^thm-c9-4-2|Theorem §C9.4.2]]。
> - **Interacting vacuum.** $|\Omega\rangle$ = $H$ 的 ground state（energy $E_0$），假设有 gap 且 $\langle\Omega|0\rangle\ne0$。把 $|0\rangle$ 沿 $T\to\infty(1-i\epsilon)$ evolve，excited states 被 $e^{-\epsilon(E_n-E_0)T}$ 压掉，只剩 $|\Omega\rangle$ — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-1|Theorem §C9.5.1]], [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-2|Theorem §C9.5.2]]。真实 $T$（$\epsilon=0$）没有 limit。
> - **Master formula.** Interacting correlator 完全用 free fields $\phi_I$、free vacuum $|0\rangle$ 和 $H_I$ 写出，没有近似 — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-6|Theorem §C9.5.6]], [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-7|Theorem §C9.5.7]]。Denominator = vacuum-to-vacuum amplitude，作用是把 vacuum bubbles 除掉（→ C2 步骤）。
> - **$T(1-i\epsilon)$ = Feynman $i\epsilon$.** 把每个 vertex 的时间放在 $z^0=\tau(1-i\epsilon)$ 上，energy integrals 只在 tilted line 上收敛，这正好给出 propagator 的 $+i\epsilon$ — [[§C9.12 The iε Limit and Vacuum Bubbles#^thm-c9-12-1|Theorem §C9.12.1]]。
>
> ![[ph-qft-c6-11-1.svg|520]]
> *(a) Master formula 里每个 vertex 的时间 $z^0$ 沿 $-T(1-i\epsilon)\to T(1-i\epsilon)$ 走，略低于 real axis；(b) 为了让 $p^0z^0$ 保持 real，每个 energy 沿反向倾斜的线 $p^0=s(1+i\epsilon)$ 积分，从 poles $E_{\mathbf p}-i\epsilon$ 与 $-E_{\mathbf p}+i\epsilon$ 之间穿过：这正是 propagator 的 Feynman $+i\epsilon$。*
>
> - **S-matrix.** 在 $H_0$ 的 eigenstates 之间，$\langle f|U(T,-T)|i\rangle$ 与 $\langle f|e^{-iH2T}|i\rangle$ 只差一个 phase，所以 S-matrix element 用同一个 $T\exp[-i\int H_I]$ 夹在 free states 之间 — [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-1|Theorem §C10.1.1]]。
> - **Fermions.** $\mathcal H_I=g\bar\psi\psi\phi$ 含偶数个 fermion fields（一个 "package"），packages 之间移动不产生 sign，所以 fermionic time ordering 下 Dyson's formula 和 master formula 照搬 — [[§C12.1 Yukawa Theory#^thm-c12-1-2|Theorem §C12.1.2]]。Sign 只在 package 被拆开（contraction）时出现（→ C2）。
> - **Derivative couplings.** $\mathcal L_{\rm int}$ 含 $\partial\phi$ 时 conjugate momentum 改变，$\mathcal H_{\rm int}\ne-\mathcal L_{\rm int}$；但 Feynman rules 仍按 $\mathcal L_{\rm int}$ 读（cited statement）[[§C13.27★ Derivative Couplings and Scalar QED#^cau-c13-27-1|§C13.27★, Caution: The interaction Hamiltonian is not −ℒ_int with derivative couplings]]（→ C4）。

> [!theorem] 公式
> - $\mathcal H_{\rm int}=-\mathcal L_{\rm int}$（无 derivative couplings）；$\phi^4$：$H_{\rm int}=\int d^3x\,\frac{\lambda}{4!}\phi_S^4$ — [[§C9.1 From Free to Interacting Fields#^thm-c9-1-5|Theorem §C9.1.5]]
> - $\phi_I(t,\mathbf x)=e^{iH_0t}\phi_S(\mathbf x)e^{-iH_0t}=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\bigl(a_{\mathbf p}e^{-ip\cdot x}+a^\dagger_{\mathbf p}e^{ip\cdot x}\bigr)$ — [[§C9.2 The Interaction Picture#^def-c9-2-1|Def. §C9.2.1]], [[§C9.2 The Interaction Picture#^thm-c9-2-1|Theorem §C9.2.1]]
> - $U(t)=e^{iH_0t}e^{-iHt}$，$\phi_H=U^\dagger\phi_IU$ — [[§C9.2 The Interaction Picture#^def-c9-2-2|Def. §C9.2.2]], [[§C9.2 The Interaction Picture#^thm-c9-2-4|Theorem §C9.2.4]]
> - $i\partial_tU(t)=H_I(t)U(t)$，$U(0)=\mathbf 1$，$H_I(t)=\int d^3x\,\frac{\lambda}{4!}\phi_I^4$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-2|Theorem §C9.3.2]], [[§C9.2 The Interaction Picture#^thm-c9-2-6|Theorem §C9.2.6]]
> - Dyson：$$U(t)=T\bigl\{\exp\bigl[-i\int_0^tdt'H_I(t')\bigr]\bigr\}=\mathbf 1+\sum_{n\ge1}(-i)^n\int_0^tdt_1\int_0^{t_1}dt_2\cdots\int_0^{t_{n-1}}dt_n\,H_I(t_1)\cdots H_I(t_n)$$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-7|Theorem §C9.3.7]]
> - $T\exp$ 的定义：$$\sum_n\frac{(-i)^n}{n!}\int_{t'}^tdt_1\cdots\int_{t'}^tdt_n\,T\{H_I(t_1)\cdots H_I(t_n)\}$$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^def-c9-3-1|Def. §C9.3.1]]
> - $\frac{1}{n!}\int_{\rm cube}T\{H_I\cdots H_I\}=\int_{t'}^tdt_1H_I(t_1)\int_{t'}^{t_1}dt_2H_I(t_2)\cdots$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-6|Theorem §C9.3.6]]
> - $U(t,t')=e^{iH_0t}e^{-iH(t-t')}e^{-iH_0t'}=T\{\exp[-i\int_{t'}^tH_I]\}$；$U(t_1,t_2)U(t_2,t_3)=U(t_1,t_3)$ — [[§C9.4 The Time-Evolution Operator Between Two Times#^thm-c9-4-2|Theorem §C9.4.2]]
> - $e^{-iHT}|0\rangle\to e^{-iE_0T}|\Omega\rangle\langle\Omega|0\rangle$，$T\to\infty(1-i\epsilon)$ — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-1|Theorem §C9.5.1]]
> - Master formula：$$\langle\Omega|T\{\phi_H(x)\phi_H(y)\}|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}\dfrac{\langle0|T\{\phi_I(x)\phi_I(y)\exp[-i\int_{-T}^Tdt\,H_I(t)]\}|0\rangle}{\langle0|T\{\exp[-i\int_{-T}^Tdt\,H_I(t)]\}|0\rangle}$$；$n$ 个 field 同样 — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-6|Theorem §C9.5.6]], [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-7|Theorem §C9.5.7]]
> - Order-$n$ term（$\phi^4$）：$$\frac{1}{n!}\bigl(\frac{-i\lambda}{4!}\bigr)^n\int d^4z_1\cdots d^4z_n\,\langle0|T\{\phi_I(x_1)\cdots\phi_I(z_1)^4\cdots\phi_I(z_n)^4\}|0\rangle$$ — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]]
> - Classical source $H_{\rm int}=-\int d^3x\,j\phi$：$\mathcal A(0)=\langle0|T\{\exp[i\int d^4x\,j(x)\phi_I(x)]\}|0\rangle$，$P(0)=|\mathcal A(0)|^2$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-1|Theorem §C11.7.1]]

> [!model] 步骤
> 1. 写 $\mathcal L=\mathcal L_0+\mathcal L_{\rm int}$（$\mathcal L_0$ = quadratic part），无 derivatives 时 $\mathcal H_{\rm int}=-\mathcal L_{\rm int}$。
> 2. 把 $\mathcal H_{\rm int}$ 里所有 field 换成 $\phi_I$（free mode expansion）：$H_I(t)=\int d^3x\,\mathcal H_{\rm int}(\phi_I)$。
> 3. 选对象：correlator → master formula；S-matrix element → $\langle f|T\exp[-i\int_{-\infty}^\infty dt\,H_I]|i\rangle$，$|i\rangle,|f\rangle$ free states；source → exponent $+i\int d^4x\,j\phi_I$。
> 4. expand 到所需 order：$\frac{(-i)^n}{n!}\int dt_1\cdots dt_n\,T\{H_I\cdots H_I\}$，即 $\frac{1}{n!}\prod(i\int d^4z\,\mathcal L_{\rm int})$，coupling 的 $\frac{1}{4!}$ 等保留。
> 5. 交给 Wick（→ C2）：每一项是 free fields 的 $\langle0|T\{\cdots\}|0\rangle$ 或夹在 free states 之间。
> 6. Denominator 只去掉 vacuum bubbles（→ C2 步骤 5）；$T\to\infty(1-i\epsilon)$ 在 momentum space 里就是 propagator 的 $+i\epsilon$。

> [!derivation] 推导
> **(a) $U$ 的 equation**（$\partial_t$ 作用在两个 exponential 上）：
> - $\partial_tU=\partial_t(e^{iH_0t}e^{-iHt})=iH_0e^{iH_0t}e^{-iHt}-ie^{iH_0t}He^{-iHt}$（product rule；$H_0$ 与 $e^{iH_0t}$ commute）
> - $=-ie^{iH_0t}(H-H_0)e^{-iHt}=-ie^{iH_0t}H_{\rm int}e^{-iH_0t}\,e^{iH_0t}e^{-iHt}$（插入 $\mathbf 1=e^{-iH_0t}e^{iH_0t}$）
> - $=-iH_I(t)U(t)$，即 $i\partial_tU=H_IU$；$U(0)=\mathbf 1$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-2|Theorem §C9.3.2]]
>
> **(b) Dyson's formula**（iterate integral equation）：
> - $U(t)=\mathbf 1-i\int_0^tdt_1H_I(t_1)U(t_1)$（(a) 从 0 积到 $t$）
> - $=\mathbf 1-i\int_0^tdt_1H_I(t_1)+(-i)^2\int_0^tdt_1\int_0^{t_1}dt_2H_I(t_1)H_I(t_2)+\cdots$（把 $U(t_1)$ 再代入；每项里 $t_1\ge t_2\ge\cdots$，已经 time ordered）
> - $\int_0^tdt_1\int_0^{t_1}dt_2H_1H_2=\frac12\int_0^t\int_0^tdt_1dt_2\,T\{H_1H_2\}$（cube 被对角线分成两个三角形，每个三角形上 $T\{\}$ 给出同一个 ordered product；$n$ order 为 $n!$ 个 simplex）[[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-6|Theorem §C9.3.6]]
> - $\Rightarrow U(t)=\sum_n\frac{(-i)^n}{n!}\int_0^t\cdots\int_0^tT\{H_I(t_1)\cdots H_I(t_n)\}=T\{\exp[-i\int_0^tH_I]\}$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-7|Theorem §C9.3.7]]
>
> ![[ph-qft-rev-c1-1.svg|460]]
> *Dyson's formula 的关键一步（$n=2$）：square $[0,t]^2$ 被对角线 $t_1=t_2$ 分成两个 triangles。Iterated integral 只覆盖 $t_1>t_2$ 的一半（蓝），而 $T\{H_I(t_1)H_I(t_2)\}$ 在两半上给出同一个 ordered product（later time 在左），所以 iterated integral = $\frac12\times$ square 上的 $T$-ordered integral；$n$ 阶时 cube 分成 $n!$ 个 simplices。*
>
> **(c) 为什么不是 $e^{-i\int H_I}$**：令 $A(t)=\int_0^tH_I$。
> - $\partial_t(A^2)=H_I(t)A+AH_I(t)$（product rule，两个位置）
> - 只有 $[H_I(t_1),H_I(t_2)]=0$ 时才等于 $2H_I(t)A$；一般 $\partial_te^{-iA}\ne-iH_I(t)e^{-iA}$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-5|Theorem §C9.3.5]]
>
> **(d) $\phi_H=U^\dagger\phi_IU$**：
> - $\phi_H=e^{iHt}\phi_Se^{-iHt}=(e^{iHt}e^{-iH_0t})(e^{iH_0t}\phi_Se^{-iH_0t})(e^{iH_0t}e^{-iHt})=U^\dagger\phi_IU$（插入两个 $\mathbf 1$）[[§C9.2 The Interaction Picture#^thm-c9-2-4|Theorem §C9.2.4]]
>
> **(e) Projection onto $|\Omega\rangle$**：
> - $e^{-iHT}|0\rangle=\sum_ne^{-iE_nT}|n\rangle\langle n|0\rangle$（$H$ 的 eigenstates 完备）
> - $T\to T(1-i\epsilon)$：$e^{-iE_nT(1-i\epsilon)}=e^{-iE_nT}e^{-\epsilon E_nT}$；相对 ground state 压低 $e^{-\epsilon(E_n-E_0)T}\to0$（gap $>0$）
> - $\Rightarrow e^{-iHT}|0\rangle\to e^{-iE_0T}|\Omega\rangle\langle\Omega|0\rangle$（需要 $\langle\Omega|0\rangle\ne0$）[[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-1|Theorem §C9.5.1]]
>
> **(f) Master formula**（$x^0>y^0$）：
> - $\langle\Omega|\phi_H(x)\phi_H(y)|\Omega\rangle=\lim\frac{\langle0|U(T,x^0)\phi_I(x)U(x^0,y^0)\phi_I(y)U(y^0,-T)|0\rangle}{e^{-2iE_0T}|\langle0|\Omega\rangle|^2}$（(d) + (e)，$U$ 按时间串起来）[[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-5|Theorem §C9.5.5]]
> - Denominator 用 $\langle\Omega|\Omega\rangle=1$ 换成 $\langle0|U(T,-T)|0\rangle$ — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-4|Theorem §C9.5.4]]
> - Numerator 中所有 operator 已按时间排好，$U$ 合并成一个 $T\{\phi_I(x)\phi_I(y)\exp[-i\int_{-T}^TH_I]\}$；$y^0>x^0$ 同理，所以写 $T\{\}$ — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^thm-c9-5-6|Theorem §C9.5.6]]
>
> ![[ph-qft-rev-c1-2.svg|520]]
> *Master formula 的 numerator（$x^0>y^0$）：沿 time axis 从 $-T$ 到 $T$ 依次是 $U(y^0,-T)$、$\phi_I(y)$、$U(x^0,y^0)$、$\phi_I(x)$、$U(T,x^0)$。Operator string 从右往左读，later time 在左，所以整串就是一个 $T\{\cdots\}$；$y^0>x^0$ 时同样。*

> [!example] HW 实例
> - **HW8 P3(a)**（$H_{\rm int}=-\int d^3x\,j\phi$，$j$ c-number；PS 4.1）：$j$ 在有限时间外为零 ⇒ in/out 的 no-particle state 就是 $|0\rangle$；
>   - $H_I(t)=e^{iH_0t}H_{\rm int}e^{-iH_0t}$，$U(t,t')=T\exp[-i\int_{t'}^tH_I]$；
>   - $\mathcal A(0)=\lim_{T\to\infty}\langle0|U(T,-T)|0\rangle$，exponent $-i\int dt\,(-\int d^3x\,j\phi_I)=+i\int d^4x\,j\phi_I$；
>   - $P(0)=|\mathcal A(0)|^2$（hw8_user l. 672–698）。后续 (b)–(f) → C2。
> - **HW8 P1(a) 第一步**（$\phi^4$，course $\frac{\lambda}{4!}$）：order-$\lambda^k$ term $$\frac1{k!}\bigl(\frac{-i\lambda}{4!}\bigr)^k\int\prod d^4z_j\,\langle0|T\,\phi(x_1)\cdots\phi(x_n)\phi(z_1)^4\cdots\phi(z_k)^4|0\rangle$$（hw8_user l. 190）→ C3。
> - **HW9 P3(b) 第一步**（$\mathcal L_{\rm int}=-g\phi_1\phi_2\phi_3$）：$$\langle p_1p_2|iT|p_Ap_B\rangle=\langle p_1p_2|\frac{(-ig)^2}{2!}\int\int T(\phi_1\phi_2\phi_3)_{z_1}(\phi_1\phi_2\phi_3)_{z_2}|p_Ap_B\rangle$$（hw9_user l. 704）→ C2。

> [!caution] 易错点
> - Sign：$H_I=-\int d^3x\,\mathcal L_{\rm int}$，exponent 是 $-i\int H_I=+i\int d^4x\,\mathcal L_{\rm int}$；source $H_{\rm int}=-\int j\phi$ 给 $+i\int j\phi_I$。
> - $U(t)\ne\exp[-i\int H_I]$：$H_I(t)$ 在不同时刻不 commute；$T$ 是指令，latest 在左。
> - $|0\rangle$ vs $|\Omega\rangle$、$\phi_I$ vs $\phi_H$：master formula 左边是 interacting 的，右边全是 free 的 — [[§C9.0 Setups and Observables#^cau-c9-0-1|§C9.0, Caution: Names for the vacua]]。
> - $T\to\infty(1-i\epsilon)$ 不能换成 real $T$；它正是 Feynman $+i\epsilon$ 的来源。
> - Derivative couplings：$\mathcal H_{\rm int}\ne-\mathcal L_{\rm int}$，但 vertex 仍从 $\mathcal L_{\rm int}$ 读（→ C4）。
> - Fermion bilinears 作为整体移动不出 sign；不要在 Dyson 这一步就加 fermion signs。

> [!remark] 自检
> - $\lambda=0$：$T\exp=\mathbf 1$，master formula 给 $D_F(x-y)$，左边 $|\Omega\rangle=|0\rangle$、$U=\mathbf 1$ 也给 $D_F$ — [[§C9.5 The Interacting Vacuum and the Two-Point Function#^ex-c9-5-1|Example §C9.5.1]]。
> - $U$ unitary，$U(0)=\mathbf 1$，$U(t_1,t_2)U(t_2,t_3)=U(t_1,t_3)$ — [[§C9.3 The Time-Evolution Operator and Time Ordering#^thm-c9-3-1|Theorem §C9.3.1]], [[§C9.4 The Time-Evolution Operator Between Two Times#^thm-c9-4-1|Theorem §C9.4.1]]。
> - Exponent dimensionless：$[\int dt\,H_I]=0$；$[\lambda]=0$ in 4D — [[§C9.1 From Free to Interacting Fields#^thm-c9-1-2|Theorem §C9.1.2]]。
> - first-order expansion 即 Born approximation：$U\simeq\mathbf 1-i\int H_I$。

> [!abstract] PS 对照
> - $H=H_0+H_{\rm int}$ (4.12)；$\phi_I$ (4.14)–(4.15)；$\phi_H=U^\dagger\phi_IU$ (4.16)；$U=e^{iH_0t}e^{-iHt}$ (4.17)；$i\partial_tU=H_IU$ (4.18)；$H_I=\int\frac{\lambda}{4!}\phi_I^4$ (4.19)；Dyson (4.20)、(4.22)；pp. 83–85。
> - Projection p. 86；normalization "divide by 1" p. 87；chain (4.30)；master formula (4.31) p. 87；$T(1-i\epsilon)$ ↔ Feynman contour p. 95。
> - Classical source：PS (2.61)–(2.66) pp. 32–33（operator route），Problem 4.1 p. 126。
> - 与 PS 一致；course 的 $D_W$ = PS 的 $D$。
>
> ---

### C2 Wick's theorem & contractions
*覆盖：Lectures 14, 16, 17 · HW8 P3(b)–(f)、HW8 P4（第 2 步）、HW9 P2(b)、HW9 P3(b)、HW9 P4(a)（contraction 部分）· PS §4.3 pp. 87–90，§4.4 pp. 96–99，§4.6 p. 110，§4.7 pp. 115–120，Problem 4.1 p. 126 · ★*

> [!principle] 这块解决什么题
> - "Use Wick's theorem to evaluate $\langle0|T\{\phi_1\phi_2\phi_3\phi_4\}|0\rangle$"；"write the $O(\lambda)$ correction to $\langle\Omega|T\phi(x)\phi(y)|\Omega\rangle$"（15 = 3 + 12）。
> - "Show that vacuum bubbles cancel / exponentiate"。
> - "Which Wick terms survive between particle states? What is the contraction of $\phi(x)$ with $|\mathbf p\rangle$?"（HW9 P3(b)、HW8 P4 的 factor 2）。
> - "Fermion contractions: evaluate $\langle0|T\{\psi_1\bar\psi_2\psi_3\bar\psi_4\}|0\rangle$; why a closed fermion loop gives $-1$; which external spinor goes with which field"（HW9 P4(a)）。
> - Classical source（HW8 P3 = PS 4.1）："$P(0)$ to order $j^2$"，"show that it exponentiates"，"$P(n)$, mean and variance"。

> [!definition] 概念
> - **Frequency parts.** Free field $\phi=\phi^++\phi^-$：$\phi^+$ 含 $a_{\mathbf p}$（annihilates），$\phi^-$ 含 $a^\dagger_{\mathbf p}$。$[\phi^+(x),\phi^-(y)]=D_W(x-y)$ 是 c-number：把 $\phi^+$ 移到 $\phi^-$ 右边的代价 — [[§C9.6 Normal Ordering and Contractions#^thm-c9-6-2|Theorem §C9.6.2]]。
> - **Normal ordering.** $:\phi_1\cdots\phi_n:$ 把所有 $\phi^-$ 放左、$\phi^+$ 放右；内部 field 可任意重排；free-vacuum value 为 0 — [[§C9.6 Normal Ordering and Contractions#^thm-c9-6-1|Theorem §C9.6.1]]。
> - **Contraction.** 两个 free field 的 contraction = 把它们换成 c-number $D_F(x_i-x_j)$，这就是 time-ordered product 与 normal-ordered product 之差：$T\{\phi(x)\phi(y)\}=:\phi(x)\phi(y):+D_F(x-y)$ — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-6|Theorem §C4.7.6]], [[§C9.6 Normal Ordering and Contractions#^def-c9-6-1|Def. §C9.6.1]]。$D_F$ 是 even function，所以 real-scalar line 没有方向 — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-2|Theorem §C9.8.2]]。
> - **Wick's theorem.** $T\{\phi_1\cdots\phi_n\}$ = 所有 "部分 contraction + 其余 normal ordered" 之和；这是 operator identity，在任何 state 里成立 — [[§C9.7 Wick's Theorem#^thm-c9-7-2|Theorem §C9.7.2]]。取 free vacuum：只剩 complete contractions（pairings），$(n-1)!!$ 项，$n$ 奇数为 0 — [[§C9.7 Wick's Theorem#^thm-c9-7-3|Theorem §C9.7.3]]。
>
> ![[ph-qft-c6-6-1.svg|520]]
> *四个 fields 的 Wick's theorem（PS (4.39) 的画法）：bracket 表示 contraction $D_F(x_i-x_j)$，其余 normal ordered（图中 $N(\cdots)$ = 本 booklet 的 $:\cdots:$）。上：无 contraction；中：六个 one-pair terms；下：三个 complete contractions，free vacuum 里只有它们存活。*
>
> - **Diagram.** 一个 complete contraction ↔ 一个 diagram：external points（$x_i$）、vertices（$z_v$，每个 $\phi^4$ vertex 四条 legs）、每对 contraction 一条 line — [[§C9.8 Feynman Diagrams for Correlation Functions#^def-c9-8-1|Def. §C9.8.1]]。给出同一个 diagram、同一个 integral 的 contractions 合并成一个 coefficient $\frac1S$（→ C3）。
> - **Oriented lines.** Complex scalar 只有 $\phi\phi^\dagger$ contraction 非零，line 从 $\phi^\dagger$ 端指向 $\phi$ 端（charge flow），值仍是 even 的 $D_F$；Dirac 只有 $\psi\bar\psi$ 非零，$S_F$ 不是 even：line 的方向影响值 — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-2|Theorem §C9.8.2]]。
> - **Vacuum bubbles.** Vacuum bubble = 不连到任何 external point 的 piece。Numerator = (attached diagrams) × (所有 vacuum diagrams)，denominator = 所有 vacuum diagrams = $$\exp(\sum\text{connected bubbles})$$，两者相消 — [[§C9.12 The iε Limit and Vacuum Bubbles#^thm-c9-12-4|Theorem §C9.12.4]], [[§C9.12 The iε Limit and Vacuum Bubbles#^thm-c9-12-2|Theorem §C9.12.2]], [[§C9.13 Exponentiation of the Vacuum Bubbles and the Vacuum Energy Density#^thm-c9-13-1|Theorem §C9.13.1]], [[§C9.12 The iε Limit and Vacuum Bubbles#^thm-c9-12-5|Theorem §C9.12.5]]。
>
> ![[ph-qft-c6-11-2.svg|520]]
> *Numerator 的分解：（连到 $x$、$y$ 的 diagrams：line、$\frac12$ tadpole、更高阶）×（1 + vacuum bubbles：$\frac18$ figure-eight、$\frac1{16}$ dumbbell、$\frac1{48}$ melon、$\frac1{128}$ two figure-eights、…）；第二个因子正是 denominator，两者相消。*
>
> - **Contractions with external particles.** S-matrix element 里 field 还可以和 external particle contract：$\phi_I(x)$ 与 incoming $|\mathbf p\rangle$ → $e^{-ip\cdot x}$，outgoing $\langle\mathbf p|$ 与 $\phi_I(x)$ → $e^{+ip\cdot x}$（relativistic normalization；$a^\dagger|0\rangle$ states 多一个 $\frac1{\sqrt{2E}}$）[[§C11.2 Contractions with External Particles#^lem-c11-2-1|Lemma §C11.2.1]], [[§C11.2 Contractions with External Particles#^lem-c11-2-2|Lemma §C11.2.2]]。
>   - Normal-ordered 剩余部分只有当它的每个 field 都与 external particle contract 时才非零 — [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-1|Theorem §C11.3.1]], [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-2|Theorem §C11.3.2]]。
>   - Outgoing $p$ 相当于 incoming $-p$；一个 vertex 收集所有 plane waves，$\int d^4x$ 给 $(2\pi)^4\delta^4$ — [[§C11.2 Contractions with External Particles#^thm-c11-2-5|Theorem §C11.2.5]]。
> - **$n$ identical fields on $n$ identical particles** 给出 $n!$ 个 attachments；fields 在同一点时 $n!$ 项相等：这就是 $\mathcal L_{\rm int}$ 写 $\frac{1}{n!}$ 的原因（→ C4）[[§C11.2 Contractions with External Particles#^thm-c11-2-4|Theorem §C11.2.4]], [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-4|Theorem §C11.4.4]]。
> - **δ-line / forward pieces.** Particle 不经过 vertex 直接 contract 成 $\langle\mathbf p'|\mathbf p\rangle=2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p-\mathbf p')$；这种 pieces 和 vacuum bubbles 不是 scattering，属于 $S=\mathbb 1+iT$ 的 $\mathbb 1$ — [[§C11.3 Wick's Theorem between Particle States#^def-c11-3-1|Def. §C11.3.1]], [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-6|Theorem §C11.4.6]]。
> - **Fermion contractions.** $\psi_a(x)$ 在左、$\bar\psi_b(y)$ 在右 → $S_F(x-y)_{ab}$；写成 $\bar\psi_b(y)\psi_a(x)$ → $-S_F(x-y)_{ab}$；$\psi\psi$、$\bar\psi\bar\psi$、$\psi\phi$ → 0 — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-1|Theorem §C12.3.1]]。
>   - Wick with fermions：每个 contraction pattern 带 $\epsilon(C)$ = 把每一对搬到相邻（保持各自顺序）所需 permutation 的 sign — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-2|Theorem §C12.3.2]]；等价地，把 pairs 画成 row 上方的 arcs，sign = $(-1)^{\#\text{crossings}}$ — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^lem-c12-3-3|Lemma §C12.3.3]]。
> - **External fermions.** $\psi$ 只遇 incoming fermion（$u^s(p)e^{-ip\cdot x}$）或 outgoing antifermion（$v^s(p)e^{+ip\cdot x}$）；$\bar\psi$ 只遇 outgoing fermion（$\bar u^s(p)e^{+ip\cdot x}$）或 incoming antifermion（$\bar v^s(p)e^{-ip\cdot x}$）[[§C12.2 Contractions with External Fermions#^thm-c12-2-1|Theorem §C12.2.1]]。
>   - State ordering：ket 按 label 顺序 $c_1^\dagger c_2^\dagger\cdots|0\rangle$，bra = Hermitian conjugate，annihilators 顺序反过来 — [[§C12.2 Contractions with External Fermions#^def-c12-2-2|Def. §C12.2.2]]；
>   - 按 "inside out" 顺序（离 state 最近的 field 取第一个 particle）contract 无 sign — [[§C12.2 Contractions with External Fermions#^thm-c12-2-2|Theorem §C12.2.2]]；
>   - $n$ 个 identical fermion fields 作用在 $n$ 个 identical fermions 上给 $n!$ 项，各带 $\mathrm{sgn}(\sigma)$（Pauli）[[§C12.2 Contractions with External Fermions#^thm-c12-2-3|Theorem §C12.2.3]]。
>
> ![[ph-qft-c6d-2-1.svg|520]]
> *四种 external fermion lines（浅蓝 blob = diagram 的其余部分；黑 arrow = fermion number，橙 arrow = momentum）：incoming particle $u^s(p)$（$\psi^+$ 作用在 ket 上），incoming antiparticle $\bar v^s(p)$（$\bar\psi^+$），outgoing particle $\bar u^s(p)$（bra 与 $\bar\psi^-$），outgoing antiparticle $v^s(p)$（bra 与 $\psi^-$）。*
>
> - **Packages and loops.** 每个 vertex 的 $\bar\psi\psi\phi$ 是 bosonic package，可自由移动 — [[§C12.1 Yukawa Theory#^thm-c12-1-2|Theorem §C12.1.2]]；
>   - fully contracted term 的 sign 只来自 fermion fields 怎样与 external fermions 或彼此 contract：$(-1)^{\#\text{crossings}}$ × values in written order — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-4|Theorem §C12.3.4]], [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-5|Theorem §C12.3.5]]。
>   - Closed fermion loop：$-\mathrm{tr}[S_F\cdots S_F]$ — [[§C12.4 First Order#^thm-c12-4-6|Theorem §C12.4.6]]。
>   - 整个 diagrams 之间的 relative sign → D2。
> - **Classical source.** $H_{\rm int}=-\int d^3x\,j\phi$，$j(x)$ c-number，只在有限时间内非零。
>   - Source vertex = 一条 leg 的 cross，weight $i\int d^4x\,j(x)$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c11-7-1|Def. §C11.7.1]]；
>   - vacuum series 只有 "$m$ 条互不相连的 lines"，exponentiate — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|Theorem §C11.7.3]]；
>   - final state 是 coherent state，particle number Poisson — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-6|Theorem §C11.7.6]]。
>   - Operator route（coherent state）→ B1。

> [!theorem] 公式
> - $T\{\phi(x)\phi(y)\}=:\phi(x)\phi(y):+D_F(x-y)$，$\phi(x)\phi(y)=:\phi(x)\phi(y):+D_W(x-y)$ — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-6|Theorem §C4.7.6]]
> - Wick：$T\{\phi_1\cdots\phi_n\}=\sum_C\prod_{\{i,j\}\in C}D_F(x_i-x_j)\,:\prod_{k\notin\cup C}\phi_k:$ — [[§C9.7 Wick's Theorem#^thm-c9-7-2|Theorem §C9.7.2]]
> - $\langle0|T\{\phi_1\cdots\phi_n\}|0\rangle=\sum_{\rm pairings}\prod D_F$，$(n-1)!!$ 项（3, 15, 105），$n$ 奇为 0 — [[§C9.7 Wick's Theorem#^thm-c9-7-3|Theorem §C9.7.3]]
> - $\langle0|T\{\phi_1\phi_2\phi_3\phi_4\}|0\rangle=D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3)$ — [[§C9.7 Wick's Theorem#^ex-c9-7-2|Example §C9.7.2]]
> - First-order numerator：$-\frac{i\lambda}{4!}\int d^4z[3D_F(x-y)D_F(z-z)^2+12D_F(x-z)D_F(y-z)D_F(z-z)]=-i\lambda\int d^4z[\frac18D_F(x-y)D_F(0)^2+\frac12D_F(x-z)D_F(0)D_F(z-y)]$ — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-1|Theorem §C9.8.1]]
> - Order $\lambda^n$ two-point numerator：$4n+2$ fields，$2n+1$ lines，$(4n+1)!!$ complete contractions — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-3|Theorem §C9.8.3]]
> - Denominator $=\exp(\sum_iV_i)$，$V_i$ connected vacuum bubbles；$$\langle\Omega|T\{\phi_H(x_1)\cdots\}|\Omega\rangle=\sum(\text{diagrams attached to } x_1,\dots)$$ — [[§C9.13 Exponentiation of the Vacuum Bubbles and the Vacuum Energy Density#^thm-c9-13-1|Theorem §C9.13.1]], [[§C9.12 The iε Limit and Vacuum Bubbles#^thm-c9-12-5|Theorem §C9.12.5]]
> - External particles（relativistic）：$\phi_I(x),|\mathbf p\rangle\mapsto e^{-ip\cdot x}$；$\langle\mathbf p|,\phi_I(x)\mapsto e^{+ip\cdot x}$；$\langle\mathbf p|,|\mathbf k\rangle\mapsto2E_{\mathbf k}(2\pi)^3\delta^3(\mathbf p-\mathbf k)$ — [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-1|Theorem §C11.3.1]]
> - Complex：$\phi$ 与 particle $|\mathbf p^+\rangle$、$\phi^\dagger$ 与 antiparticle $|\mathbf p^-\rangle$ → $e^{-ip\cdot x}$；$\langle\mathbf p^+|$ 与 $\phi^\dagger$、$\langle\mathbf p^-|$ 与 $\phi$ → $e^{+ip\cdot x}$；其余 0 — [[§C11.2 Contractions with External Particles#^lem-c11-2-2|Lemma §C11.2.2]]
> - $\phi_I^+(y_1)\cdots\phi_I^+(y_n)|\mathbf k_1\cdots\mathbf k_n\rangle=\sum_{\sigma\in S_n}\prod_ie^{-ik_i\cdot y_{\sigma(i)}}|0\rangle$；同一点时 $=n!\prod_ie^{-ik_i\cdot x}|0\rangle$ — [[§C11.2 Contractions with External Particles#^thm-c11-2-4|Theorem §C11.2.4]]
> - Fermion：$\psi_a(x),\bar\psi_b(y)\mapsto S_F(x-y)_{ab}$；$\bar\psi_b(y),\psi_a(x)\mapsto-S_F(x-y)_{ab}$；$\psi\psi,\bar\psi\bar\psi\mapsto0$；$\tilde S_F(p)=\frac{i(\slashed p+m)}{p^2-m^2+i\epsilon}$ — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-1|Theorem §C12.3.1]]
> - $\langle0|T[\psi_1\bar\psi_2\psi_3\bar\psi_4]|0\rangle=S_F(1-2)S_F(3-4)-S_F(1-4)S_F(3-2)$ — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^ex-c12-3-1|Example §C12.3.1]]
> - $\langle0|O_1\cdots O_{2N}|0\rangle=\sum_P(-1)^{{\rm cr}(P)}\prod_{\{i<j\}\in P}\langle0|O_iO_j|0\rangle$ — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^lem-c12-3-3|Lemma §C12.3.3]]
> - External fermions：$\psi^+(x)|\mathbf p,s\rangle=u^s(p)e^{-ip\cdot x}|0\rangle$；${}^c\langle\mathbf p,s|\psi^-(x)=\langle0|v^s(p)e^{ip\cdot x}$；$\langle\mathbf p,s|\bar\psi^-(x)=\langle0|\bar u^s(p)e^{ip\cdot x}$；$\bar\psi^+(x)|\mathbf p,s\rangle^c=\bar v^s(p)e^{-ip\cdot x}|0\rangle$ — [[§C12.2 Contractions with External Fermions#^thm-c12-2-1|Theorem §C12.2.1]]
> - States：$|1,\dots,n\rangle=\prod_j\sqrt{2E_j}\,c_1^\dagger\cdots c_n^\dagger|0\rangle$，$\langle1,\dots,n|=\prod_j\sqrt{2E_j}\,\langle0|c_n\cdots c_1$ — [[§C12.2 Contractions with External Fermions#^def-c12-2-2|Def. §C12.2.2]]
> - Closed fermion loop through $x_1,\dots,x_n$：$-\mathrm{tr}[S_F(x_1-x_2)S_F(x_2-x_3)\cdots S_F(x_n-x_1)]$；$n=1$：$-\mathrm{tr}S_F(0)$ — [[§C12.4 First Order#^thm-c12-4-6|Theorem §C12.4.6]]
> - Source：$$\mathcal A_2=-\frac12\int d^4x_1d^4x_2\,j(x_1)j(x_2)D_F(x_1-x_2)=-\frac i2\int\frac{d^4p}{(2\pi)^4}\frac{|\tilde j(p)|^2}{p^2-m^2+i\epsilon}$$，$\tilde j(p)=\int d^4x\,e^{ip\cdot x}j(x)$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-2|Theorem §C11.7.2]]
> - $P(0)=1-\lambda+O(j^4)$，$\lambda=\int\frac{d^3k}{(2\pi)^3}\frac{|\tilde j(k)|^2}{2E_{\mathbf k}}\big|_{k^0=E_{\mathbf k}}$，$2\,\mathrm{Re}\,\mathcal A_2=-\lambda$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-2|Theorem §C11.7.2]]
> - $\mathcal A(0)=\sum_m\frac{L^m}{2^mm!}=e^{\mathcal A_2}$（$L=2\mathcal A_2$ = 一条 line 连两个 crosses），$P(0)=e^{-\lambda}$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|Theorem §C11.7.3]]
> - $\mathcal A(\mathbf k_1,\dots,\mathbf k_n)=\prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}e^{\mathcal A_2}$（$a^\dagger|0\rangle$ states），$P(n)=\frac{1}{n!}\int\prod_i\frac{d^3k_i}{(2\pi)^3}|\mathcal A|^2=\frac{\lambda^n}{n!}e^{-\lambda}$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-4|Theorem §C11.7.4]], [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-6|Theorem §C11.7.6]]
> - $\sum_nP(n)=1$，$\bar N=\lambda$，$\langle(N-\bar N)^2\rangle=\lambda$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-7|Theorem §C11.7.7]]

> [!model] 步骤
> **(A) Correlator（free vacuum）**
> 1. 从 C1 的 order-$n$ term 出发：所有 fields（external $\phi(x_i)$ 和每个 vertex 的 legs）列成一行。
> 2. 列出所有 complete pairings（complex/Dirac 只配 $\phi\phi^\dagger$ / $\psi\bar\psi$），每对 → $D_F$（或 $S_F$）。
> 3. 按 diagram 归类：同一个 diagram（同样的连接方式，vertices 可重命名）的 pairings 数 $N_D$；coefficient $=\frac{N_D}{n!\prod|H_v|}=\frac1S$（→ C3）。
> 4. 检查：$\sum_DN_D=(\#\text{fields}-1)!!$。
> 5. 去掉含 vacuum bubble 的 diagram（denominator 相消）。
> 6. Momentum space：每条 line $\frac{i}{p^2-m^2+i\epsilon}$，vertex 给 $(2\pi)^4\delta^4$，external point $e^{-ip\cdot x}$ — [[§C9.11 Feynman Rules in Momentum Space#^thm-c9-11-2|Theorem §C9.11.2]]。
>
> **(B) S-matrix element（free states）**
> 1. 写 $\langle f|T\{\cdots\}|i\rangle$，states 写成 creation/annihilation operators（fermions 按 Def §C12.2.2 的顺序）。
> 2. 每个 particle 必须与一个 field contract（否则是 δ-line / forward piece，丢掉）；剩下的 fields 两两 contract。
> 3. 值：scalars 用 $e^{\mp ip\cdot x}$；fermions 用 $u,\bar u,v,\bar v$ 乘 plane wave；内部 $D_F$/$S_F$。
> 4. 同一 vertex 上 identical fields 的 $n!$ 种 attachments 抵消 coupling 的 $\frac1{n!}$；Dyson 的 $\frac1{k!}$ 抵消 vertex relabelings（trees）。
> 5. Fermions：把所有 fermion operators（bra annihilators、各 package 的 $\bar\psi\psi$、ket creators）写成一行，数 arcs 的 crossings（或 adjacent swaps）得 sign；pair 若写成 $\bar\psi$ 在前，值为 $-S_F$；closed loop $-\mathrm{tr}$。
> 6. Vertex integral 给 $(2\pi)^4\delta^4$，剥掉 overall $(2\pi)^4\delta^4$ 得 $i\mathcal M$（→ D1）。
>
> **(C) Classical source**
> 1. $\mathcal A(f)=\langle f|T\exp(i\int d^4x\,j\phi_I)|0\rangle$。
> 2. Vacuum：odd orders 为 0；order $j^2$：$\mathcal A_2$；用 Sokhotski 取 real part。
> 3. Order $j^{2m}$：$m$ 条 lines，$S_m=2^mm!$ ⇒ $e^{\mathcal A_2}$。
> 4. $n$ 个 particles：恰好 $n$ 个 uncontracted fields，各给 $\frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}$（on shell），其余 exponentiate。
> 5. Identical bosons 的 measure $\frac1{n!}\prod\frac{d^3k}{(2\pi)^3}$ ⇒ Poisson。

> [!derivation] 推导
> **(a) $T\{\phi\phi\}=:\phi\phi:+D_F$**（$x^0>y^0$）：
> - $\phi(x)\phi(y)=\phi^+\phi^++\phi^-\phi^-+\phi^-(x)\phi^+(y)+\phi^+(x)\phi^-(y)$（expand）
> - $\phi^+(x)\phi^-(y)=\phi^-(y)\phi^+(x)+[\phi^+(x),\phi^-(y)]=\phi^-(y)\phi^+(x)+D_W(x-y)$ — [[§C9.6 Normal Ordering and Contractions#^thm-c9-6-2|Theorem §C9.6.2]]
> - $\Rightarrow\phi(x)\phi(y)=:\phi(x)\phi(y):+D_W(x-y)$；$y^0>x^0$ 得 $D_W(y-x)$
> - $T\{\phi(x)\phi(y)\}=:\phi\phi:+\theta(x^0-y^0)D_W(x-y)+\theta(y^0-x^0)D_W(y-x)=:\phi\phi:+D_F(x-y)$ — [[§C4.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c4-7-6|Theorem §C4.7.6]]
>
> **(b) First-order two-point**：6 个 fields $\phi_x,\phi_y,\phi_z^4$，$5!!=15$ pairings。
> - $(x,y)$ 配对，$z$ 的四条 legs 两两配：3 种 → $3D_F(x-y)D_F(0)^2$
> - $x$ 配 $z$ 的某条 leg（4），$y$ 配另一条（3），剩两条自配（1）：12 种 → $12D_F(x-z)D_F(y-z)D_F(0)$
> - 乘 $-\frac{i\lambda}{4!}$：$\frac{3}{24}=\frac18$，$\frac{12}{24}=\frac12$；第一项含 bubble，被 denominator 消去 — [[§C9.8 Feynman Diagrams for Correlation Functions#^thm-c9-8-1|Theorem §C9.8.1]]
>
> ![[ph-qft-c6-7-2.svg|480]]
> *First-order numerator 的 15 个 pairings：(a) $x$ 配 $y$，$z$ 的四条 legs 两两自配，3 种 → $\frac{3}{4!}=\frac18$（line × figure-eight，被 denominator 消去）；(b) $x$、$y$ 各接一条 leg，$4\cdot3=12$ 种 → $\frac{12}{4!}=\frac12$（tadpole）。*
>
> **(c) $\phi$ 与 incoming particle 的 contraction**：
> - $\phi_I^+(x)|\mathbf p\rangle=\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf q}}}a_{\mathbf q}e^{-iq\cdot x}\sqrt{2E_{\mathbf p}}a^\dagger_{\mathbf p}|0\rangle$（mode expansion，relativistic state）
> - $=\int\frac{d^3q}{(2\pi)^3}\sqrt{\frac{E_{\mathbf p}}{E_{\mathbf q}}}e^{-iq\cdot x}(2\pi)^3\delta^3(\mathbf q-\mathbf p)|0\rangle=e^{-ip\cdot x}|0\rangle$（$[a_{\mathbf q},a^\dagger_{\mathbf p}]=(2\pi)^3\delta^3$）[[§C11.2 Contractions with External Particles#^lem-c11-2-2|Lemma §C11.2.2]]
> - Bra 取 Hermitian conjugate：$\langle\mathbf p|\phi_I^-(x)=\langle0|e^{+ip\cdot x}$ — [[§C11.2 Contractions with External Particles#^lem-c11-2-1|Lemma §C11.2.1]]
>
> **(d) Fermion 的 minus sign**：
> - $T\{\bar\psi_b(y)\psi_a(x)\}=-T\{\psi_a(x)\bar\psi_b(y)\}$（fermionic $T$：交换两个 fermion fields 带 $-$）
> - $\Rightarrow$ 写成 $\bar\psi(y)\psi(x)$ 的 contraction $=-S_F(x-y)$ — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-1|Theorem §C12.3.1]]
>
> **(e) Closed loop through two vertices**：row $\bar\psi_1\psi_1\bar\psi_2\psi_2$，pairs $(\psi_1,\bar\psi_2)$、$(\psi_2,\bar\psi_1)$。
> - 把 $\bar\psi_1$ 移到最右：越过 3 个 fermion fields，sign $(-1)^3=-1$
> - 得 $-(\psi_1\bar\psi_2)(\psi_2\bar\psi_1)\mapsto-S_F(x_1-x_2)_{ab}S_F(x_2-x_1)_{ba}=-\mathrm{tr}[S_F(x_1-x_2)S_F(x_2-x_1)]$（spinor indices 首尾相接 = trace）[[§C12.4 First Order#^thm-c12-4-6|Theorem §C12.4.6]]
>
> **(f) Source：$2\,\mathrm{Re}\,\mathcal A_2=-\lambda$**：
> - $\mathcal A_2=\frac{i^2}{2!}\int\int j_1j_2\,D_F(x_1-x_2)=-\frac i2\int\frac{d^4p}{(2\pi)^4}\frac{|\tilde j(p)|^2}{p^2-m^2+i\epsilon}$（$D_F$ 的 Fourier representation；$j$ real ⇒ $\tilde j(-p)=\tilde j(p)^\ast$）
> - $\frac{1}{x+i\epsilon}=\mathcal P\frac1x-i\pi\delta(x)$ ⇒ $\mathrm{Re}\,\mathcal A_2=-\frac12\int\frac{d^4p}{(2\pi)^4}|\tilde j|^2\pi\delta(p^2-m^2)$（principal value 部分是 imaginary，不进 $P$）
> - $\delta(p^2-m^2)=\frac{\delta(p^0-E)+\delta(p^0+E)}{2E}$，两根贡献相同（$\mathbf p\to-\mathbf p$，reality）
> - $\mathrm{Re}\,\mathcal A_2=-\frac12\cdot\frac{1}{2\pi}\cdot\pi\cdot2\int\frac{d^3k}{(2\pi)^3}\frac{|\tilde j(k)|^2}{2E_{\mathbf k}}=-\frac\lambda2$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-2|Theorem §C11.7.2]]
>
> **(g) Exponentiation**：order $j^{2m}$ 的唯一 diagram 是 $m$ 条 lines。
> - Pairings 数 $N=(2m-1)!!=\frac{(2m)!}{2^mm!}$，prefactor $\frac{1}{(2m)!}$（$\frac{i^{2m}}{(2m)!}$ 的 $i$ 已放进 $L$）
> - $\mathcal A_{2m}=\frac{N}{(2m)!}L^m=\frac{L^m}{2^mm!}=\frac{(\mathcal A_2)^m}{m!}$（$L=2\mathcal A_2$）
> - $\mathcal A(0)=\sum_m\frac{\mathcal A_2^m}{m!}=e^{\mathcal A_2}$，$P(0)=e^{2\mathrm{Re}\mathcal A_2}=e^{-\lambda}$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|Theorem §C11.7.3]]
>
> **(h) Poisson**：$\sum_n\frac{\lambda^n}{n!}e^{-\lambda}=1$；
>   - $\bar N=\sum n\frac{\lambda^n}{n!}e^{-\lambda}=\lambda$（$\frac{n}{n!}=\frac1{(n-1)!}$）；
>   - $\langle N^2\rangle=\lambda^2+\lambda$（$n=(n-1)+1$）⇒ variance $\lambda$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-7|Theorem §C11.7.7]]

> [!example] HW 实例
> - **HW8 P3(b)**（$P(0)$ to $O(j^3)$）：expand $T\exp$；
>   - $\mathcal A(0)=1+\mathcal A_1+\mathcal A_2+\mathcal A_3$，$P=1+2\mathrm{Re}\mathcal A_1+(2\mathrm{Re}\mathcal A_2+|\mathcal A_1|^2)+(2\mathrm{Re}\mathcal A_3+2\mathrm{Re}\mathcal A_1\mathcal A_2^\ast)+O(j^4)$；
>   - $\langle0|\phi|0\rangle=0$ ⇒ $\mathcal A_1=0$，odd ⇒ $\mathcal A_3=0$；
>   - $\mathcal A_2$ 如上，$\frac{\epsilon}{(p^2-m^2)^2+\epsilon^2}\to\pi\delta(p^2-m^2)$；
>   - 结果 $P(0)=1-\lambda+O(j^4)$（hw8_user l. 707–821）。
>
> ![[ph-qft-rev-c2-1.svg|520]]
> *HW8 P3(c)–(d) 的 diagrams（蓝 cross = source vertex，weight $i\int d^4x\,j$）：(a) order $j^2$ 唯一的 diagram 是一条 line $L$，$S_1=2$；(b) order $j^{2m}$ 是 $m$ 条互不相连的 lines，$S_m=2^mm!$，对 $m$ 求和得 $e^{\mathcal A_2}$；(c) 一个 particle：恰好一个 field 与 $\langle\mathbf k|$ contract，其余 lines exponentiate。*
>
> - **HW8 P3(c)**（exponentiation）：source vertex = cross，weight $i\int d^4x\,j$；
>   - $\mathcal A_2=\frac12\times$(one line)，$S_1=2$；
>   - $N=\frac{(2m)!}{2^mm!}$，$|G|=(2m)!$ ⇒ $S_m=2^mm!$；
>   - $\mathcal A(0)=e^{\mathcal A_2}$，$P(0)=e^{-\lambda}$（l. 827–892）。
> - **HW8 P3(d)**（one particle；states $|\mathbf k\rangle=a^\dagger_{\mathbf k}|0\rangle$，$\langle\mathbf p|\mathbf k\rangle=(2\pi)^3\delta^3$）：
>   - 只剩恰有一个 uncontracted field 的 Wick terms；
>   - $\langle0|a_{\mathbf k}\phi^-(y)|0\rangle=\frac{e^{ik\cdot y}}{\sqrt{2E_k}}$；
>   - order $2m+1$ 有 $(2m+1)\frac{(2m)!}{2^mm!}$ 项 ⇒ $\mathcal A(\mathbf k)=\frac{i\tilde j(k)}{\sqrt{2E_k}}e^{\mathcal A_2}$；
>   - measure $\frac{d^3k}{(2\pi)^3}$ ⇒ $P(1)=\lambda e^{-\lambda}$（l. 895–990）。
> - **HW8 P3(e)–(f)**：order $\ell=n+2m$ 的 surviving terms $\binom{\ell}{n}n!\frac{(2m)!}{2^mm!}=\frac{\ell!}{2^mm!}$ ⇒ $\mathcal A=\prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_i}}e^{\mathcal A_2}$；
>   - identical bosons measure $\frac{1}{n!(2\pi)^{3n}}$ ⇒ $P(n)=\frac{\lambda^n}{n!}e^{-\lambda}$；
>   - $\sum P=1$，$\bar N=\lambda$，variance $\lambda$（l. 997–1094）。
> - **HW8 P4 第 2 步**（$\mathcal L\supset-\mu\Phi\phi^2$）：$\Phi^+|\mathbf K\rangle_\Phi=e^{-iK\cdot x}|0\rangle$，
>   - $\langle\mathbf p_1\mathbf p_2|\phi^-\phi^-|0\rangle=2e^{i(p_1+p_2)\cdot x}$（identical $\phi$ 的两种 attachments）⇒ $\mathcal A^{(1)}=-2i\mu(2\pi)^4\delta^4(K-p_1-p_2)$，$i\mathcal M=-2i\mu$（l. 1133–1155）。
>   - $\Gamma$ → E3。
> - **HW9 P2(b)**（$\mathcal L_{\rm int}=-\frac{\lambda}{24}\phi^4$，$\phi\phi\to\phi\phi$）：$O(\lambda)$：$4!$ contractions 抵消 $\frac1{4!}$，amputate 四个 external propagators → $(-i\lambda)(2\pi)^4\delta^4(p_1+p_2-p_3-p_4)$；
>   - $O(\lambda^2)$：$\frac1{2!}(\frac{-i\lambda}{4!})^2\times[2\cdot(4\cdot3)^2\cdot2]=\frac{(-i\lambda)^2}{2}$（$S=2$），loop momentum $q$ 留在 integral 里（hw9_user l. 547–634）。
> - **HW9 P3(b)**（$-g\phi_1\phi_2\phi_3$）：external $\phi|p\rangle\to e^{-ip\cdot z}$，$\langle p|\phi\to e^{ip\cdot z}$；internal $\phi_3\phi_3\to D_F^{(3)}$（mass $m_3$）；$|G|=2!$，$N=2$，coefficient 1（l. 709–716）。Amplitude → C4/D1。
>
> ![[ph-qft-c6d-3-1.svg|520]]
> *HW9 P4(a) 的 contraction 部分，$f(p)f(k)\to f(p')f(k')$：八个 fermion operators（vault 的 ordering $\langle0|a_{\mathbf k'}a_{\mathbf p'}\cdots a^\dagger_{\mathbf p}a^\dagger_{\mathbf k}|0\rangle$）写成一行，arcs = contractions。$t$ 型（$\bar\psi_x\leftrightarrow p'$）2 crossings，sign $+$；$u$ 型（$\bar\psi_x\leftrightarrow k'$）3 crossings，sign $-$。换 bra 的 ordering 只改 overall sign，relative sign 不变（→ D2）。*
>
> - **HW9 P4(a)**（Yukawa $ff\to ff$，contraction 部分）：$\psi^+|p,s\rangle=u^s(p)e^{-ip\cdot z}|0\rangle$，$\langle p,s|\bar\psi^-=\langle0|\bar u^s(p)e^{ip\cdot z}$；$\frac{1}{2!}$ 抵消 $z_1\leftrightarrow z_2$（bilinears bosonic，无 sign）（hw9_user l. 891–904）。Transposition counting 和 relative sign → D2。

> [!caution] 易错点
> - Contraction 是 $D_F$（time ordered），不是 $D_W$；$D_W$ 只出现在 $[\phi^+,\phi^-]$。
> - Complex field：$\langle T\phi\phi\rangle=0$，只有 $\phi\phi^\dagger$；fermion：$\psi\psi$、$\bar\psi\bar\psi$ 为 0。
> - Fermion pair 的值依 written order：$\psi$ 在前 $+S_F$，$\bar\psi$ 在前 $-S_F$；crossings 和 values 必须在同一行里读。
> - External state normalization：$a^\dagger|0\rangle$ 多 $\frac1{\sqrt{2E}}$，measure 随之变；两者乘积不变。
> - Bra = ket 的 adjoint：annihilators 反序（$\langle\mathbf p',\mathbf k'|=\langle0|a_{\mathbf k'}a_{\mathbf p'}$）；换顺序只改 overall sign。
> - Source：$P$ 到 $O(j^3)$ 需要 $\mathcal A$ 到 $O(j^3)$；$S_m=2^mm!$ 不是 $2^m$；$P(n)$ 里的 $\frac1{n!}$ 是 identical-particle factor，不是 symmetry factor；$\tilde j(k)$ 取 on shell $k^0=E_{\mathbf k}$；principal-value 部分不进 $P(0)$。
> - δ-lines、forward pieces、vacuum bubbles 不是 scattering。

> [!remark] 自检
> - $\sum_DN_D=(n-1)!!$：first order $3+12=15$；second-order vacuum $24+72+9=105$ — [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-3|Example §C9.10.3]]。
> - Fermi statistics：$\langle T\psi_1\bar\psi_2\psi_3\bar\psi_4\rangle$ 对 $\psi_1\leftrightarrow\psi_3$ antisymmetric — [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^ex-c12-3-1|Example §C12.3.1]]。
> - Source：$\sum_nP(n)=1$；$\bar N=\lambda$ 与 coherent-state 结果一致 — [[§C4.9 Particle Production by a Classical Source#^thm-c4-9-4|Theorem §C4.9.4]]；$P(0)=e^{-\lambda}\to1-\lambda$。
> - Dimensions：$[\tilde j(k)]=-1$（$[j]=3$），$\frac{|\tilde j|^2}{2E}d^3k$ dimensionless。

> [!abstract] PS 对照
> - Normal ordering、contraction、Wick (4.34)–(4.40) pp. 88–89；diagrams (4.42)–(4.45) pp. 91–93。
> - Bubbles exponentiate (4.52) p. 97，cancel (4.54)、(4.56)–(4.57) pp. 98–99。
> - External states $\phi_I^+(x)|\mathbf p\rangle=e^{-ip\cdot x}|0\rangle$ (4.93)–(4.94) p. 110；first-order $2\to2$ terms (4.91)–(4.98)。
> - Fermion Wick、$S_F$ contraction (4.105)–(4.111) pp. 115–116；state ordering、signs (4.118)–(4.120) pp. 117–120；closed loop "$-1$ and the trace" (4.120) p. 120。
> - Source：(2.61)–(2.66) pp. 32–33；Problem 4.1 p. 126。与 PS 同号；states 用 $a^\dagger|0\rangle$ 还是 relativistic normalization 不影响 $P(n)$（amplitude 与 measure 里的 $2E$ 互相抵消）。
>
> ---

### C3 Symmetry factors
*覆盖：Lectures 14, 16 · HW8 P1(a)–(b)、HW8 P2(c)、HW8 P3(c)、HW9 P2 · PS §4.4 p. 93 · ★*

> [!principle] 这块解决什么题
> - "Find the symmetry factor of [drawn diagram] in $\phi^4$ theory"（HW8 P1(a)：tadpole、sunset、4-point bubble、triangle）——常要求 "by counting contractions" 或两种方法都给。
> - "Symmetry factors with oriented lines"（complex $\frac\lambda4(\phi^\dagger\phi)^2$，HW8 P1(b)）。
> - "Show that all diagrams in (b) have $S=1$"（HW8 P2(c)，trees）。
> - "Write the diagram with its coefficient"：$\frac12(-i\lambda)\int d^4z\,D_F(x-z)D_F(y-z)D_F(0)$ 一类。
> - Light version："why are symmetry factors in QED / for complex fields usually 1?"；"symmetry factor of the one-loop bubble"（2）；"$m$ disjoint source lines"（$2^mm!$）。

> [!definition] 概念
> - **Relabelling group $G$.** Order-$n$ term 里，permute 同类 vertices 的名字（$z_1,\dots,z_n$）和每个 vertex 内同类 legs，integral 不变。$\phi^4$：$|G|=n!(4!)^n$；一般 $|G|=\prod_tn_t!\prod_v|H_v|$，$|H_v|$ = vertex 内 identical legs 的 permutations（$4!$、$3!$、$2!2!$ for $(\phi^\dagger\phi)^2$、$2!$ for $\Phi\phi^2$、1 for $\phi_1\phi_2\phi_3$），不同 kind 的 legs（$\phi$ vs $\phi^\dagger$）不能互换 — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]], [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-2|Theorem §C9.10.2]]。
>   - 当 $\mathcal L_{\rm int}$ 带着 $\frac{1}{4!}$、$\frac{1}{2!2!}$ 这些 factorials 时，$|G|$ 正好是 prefactor（除 coupling 外）的倒数。
> - **Symmetry factor.** $S(D)$ = diagram 的 automorphism group 的 order：vertices 与 line-ends 的 permutations 中把 contraction pattern 映回自己的那些，external points 固定 — [[§C9.9 Position-Space Feynman Rules#^def-c9-9-1|Def. §C9.9.1]]。
> - **为什么 coefficient 是 $\frac1S$.** $G$ 作用在 pairings 上，同一个 orbit 的 pairings 给同一个 integral；orbit = 给出 $D$ 的所有 contractions，$N_D=|G|/|\mathrm{Stab}(P)|$（orbit–stabilizer）。Coefficient $=\frac{N_D}{|G|}=\frac{1}{S}$ — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]]。
> - **Product rule.** $S(D)=|\Gamma_D|\prod_v2^{\ell(v)}\ell(v)!\prod_{u\ne w}m(u,w)!$：每个 self-loop 一个 2（两端互换），同一 vertex 上 $\ell$ 个 self-loops 再乘 $\ell!$，$m$ 条连同两点的 parallel lines 乘 $m!$，再乘保持 diagram 不变的 vertex permutations 数 $|\Gamma_D|$；连到 external point 的 vertex 永不移动 — [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-1|Theorem §C9.10.1]]。
>
> ![[ph-qft-ca-7-5.svg|500]]
> *Product rule 的三种 factor：(a) 一个 self-loop 两端互换 ×2；同一 vertex 上 $\ell$ 个 self-loops 给 $2^\ell\ell!$；两点之间 $m$ 条 parallel lines 给 $m!$；保持 diagram 不变的 vertex permutations 给 $|\Gamma_D|$（图中记作 $\Gamma_P$）。(b) 例：figure-eight 8，melon 48，dumbbell 16，两个 tadpoles 的 chain 4（$x_1,x_2$ 固定，$\Gamma_D$ trivial）。*
>
> - **Oriented lines.** Complex scalar / Dirac 的 symmetry 只能把 $\phi$ leg 换到 $\phi$ leg：必须保持每个 arrow。所以 charged self-loop 没有 2，antiparallel 的两条 lines 不能互换，co-oriented（parallel）的 $m$ 条给 $m!$ — [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-2|Theorem §C9.10.2]]。
> - **Amplitudes（particles held fixed）.** External particles 是 labels，永不 relabel；symmetry 只能来自 self-loops、parallel internal lines、不带 particle 的 vertices — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-4|Theorem §C11.5.4]]。
>   - 每个 vertex 带 $\ge r_v-1$ 条 external lines ⇒ $S=1$；tree diagram of a process ⇒ $S=1$ — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-5|Theorem §C11.5.5]], [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-6|Theorem §C11.5.6]]。
>   - 在 $T$-matrix 计算里留下的 factor 正是 $\frac1S$ — [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-5|Theorem §C11.4.5]]；Dyson 的 $\frac1{n!}$ 与 vertex relabelings 相消，只有不带 particle 的 vertices 才会留下一部分 — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-2|Theorem §C11.5.2]]。
> - **Yukawa / QED.** Vertex $\bar\psi\psi\phi$ 三种 kind 的 legs 各一条，$|H_v|=1$；有 external particles 的 Yukawa diagram $S=1$ — [[§C12.4 First Order#^thm-c12-4-7|Theorem §C12.4.7]]。QED "S = 1" 只对有 external points 的 diagram 成立；QED vacuum bubbles 可以 $S\ne1$ — [[§C9.10 Symmetry Factors in Practice#^cau-c9-10-2|§C9.10, Caution: "In QED the symmetry factor is always S = 1" holds for diagrams with external points]]。
> - **Three S's.** Symmetry factor $S$ ≠ S-matrix $\hat S$ ≠ identical-particle factor $S_{\rm id}$（cross section 的 $\frac{1}{n!}$）[[§C9.9 Position-Space Feynman Rules#^cau-c9-9-1|§C9.9, Caution: Three S's]]。

> [!theorem] 公式
> - $\frac{1}{n!}\bigl(\frac{-i\lambda}{4!}\bigr)^n\int\prod d^4z\,\langle0|T\{\phi(x_1)\cdots\phi(z_1)^4\cdots\phi(z_n)^4\}|0\rangle=\sum_D\frac{(-i\lambda)^n}{S(D)}\int\prod d^4z\prod_{\rm lines}D_F$，$\frac1S=\frac{N_D}{n!(4!)^n}$ — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]]
> - $S=|G|/N_D=|\mathrm{Stab}(P)|$ — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]], [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-2|Theorem §C9.10.2]]
> - $S(D)=|\Gamma_D|\prod_v2^{\ell(v)}\ell(v)!\prod_{\{u,w\},u\ne w}m(u,w)!$ — [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-1|Theorem §C9.10.1]]
> - Complex $-\frac\lambda4(\phi^\dagger\phi)^2$：$\frac{1}{n!}\bigl(\frac{-i\lambda}{4}\bigr)^n\int\cdots=\sum_D\frac{(-i\lambda)^n}{S(D)}\int\prod D_F$，$S(D)=\frac{n!(2!2!)^n}{N_D}$，symmetries keep every arrow — [[§C9.10 Symmetry Factors in Practice#^thm-c9-10-2|Theorem §C9.10.2]]
> - 2-point，$\phi^4$：tadpole $S=2$；sunset $S=6$；snowman、chain of two tadpoles $S=4$ — [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-1|Example §C9.10.1]], [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-4|Example §C9.10.4]]
> - Vacuum：figure-eight $8$；melon $48$；dumbbell $16$；two figure-eights $128$（$24+72+9=105$）[[§C9.10 Symmetry Factors in Practice#^ex-c9-10-2|Example §C9.10.2]], [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-3|Example §C9.10.3]]
>
> ![[ph-qft-c6-9-1.svg|500]]
> *$\phi^4$ 的 symmetry factors，以及在 $|G|$ 个 relabellings 中产生该 diagram 的 contractions 数 $N_D$（"12 of 4!"）。上：tadpole 2、figure-eight 8、melon 48、dumbbell 16、两个 figure-eights 128；下：second-order two-point 的 snowman 4、chain 4、sunset 6，以及一个 third-order 例子 8。*
>
> - 4-point bubble（fish）$S=2$；triangle with a pair at each vertex $S=1$ — [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-5|Example §C9.10.5]]
> - Complex：tadpole 1，bubble antiparallel 1（parallel 2），sunset（2 lines one way + 1 back）2 — [[§C9.10 Symmetry Factors in Practice#^ex-c9-10-7|Example §C9.10.7]]
> - $\phi^3$ two-point at $g^2$：bubble $S=2$ — [[§C9.14 Feynman Rules for Polynomial Interactions#^ex-c9-14-1|Example §C9.14.1]]
> - Trees of a process $S=1$；one-loop $2\to2$ bubbles $S=2$ — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-6|Theorem §C11.5.6]], [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^ex-c11-5-1|Example §C11.5.1]]
> - Source：$m$ disjoint lines $S_m=2^mm!$ — [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|Theorem §C11.7.3]]

> [!model] 步骤
> **Route 1：count contractions**（安全，exam 要求 "by counting" 时用）
> 1. 写 order-$k$ term 和 prefactor $\frac1{k!}\prod_v\frac{-i\,c_v}{|H_v|}$。
> 2. $|G|=\prod_tn_t!\prod_v|H_v|$。
> 3. 数 $N_D$：先接 external points（选 vertex，再选 leg），再接 vertices 之间的 lines，最后 self-loops；乘起来。
> 4. $S=|G|/N_D$；diagram $=\frac1S\prod(\text{vertex factors})\int\prod D_F$。
>
> **Route 2：automorphisms**（快）
> 1. 固定 external points / particles。
> 2. 每个 self-loop $\times2$；同一 vertex $\ell$ 个 self-loops 再 $\times\ell!$。
> 3. 每束 $m$ 条 parallel lines $\times m!$。
> 4. $\times$ 保持 diagram 不变的 vertex permutations（连到 external 的 vertex 不动）。
> 5. Oriented lines：只算保持 arrows 的操作。
> 6. Shortcut：tree，或每个 vertex 带 $\ge r_v-1$ 条 externals ⇒ $S=1$。
> 7. 两条 route 不一致时以 Route 1 为准；$\sum_DN_D=(\#\text{fields}-1)!!$ 作总检查。

> [!derivation] 推导
> **(a) Coefficient $=\frac1S$**：
> - Prefactor $\frac{1}{n!(4!)^n}=\frac{1}{|G|}$，乘上 $(-i\lambda)^n$（把 $\frac{1}{4!}$ 移出）
> - 给出 $D$ 的 contractions 构成一个 $G$-orbit，$N_D=\frac{|G|}{|\mathrm{Stab}(P)|}$（orbit–stabilizer）
> - Coefficient $=\frac{N_D}{|G|}=\frac{1}{|\mathrm{Stab}(P)|}=\frac1S$ — [[§C9.9 Position-Space Feynman Rules#^thm-c9-9-1|Theorem §C9.9.1]]
>
> **(b) Sunset by counting**（$n=2$，$|G|=2!(4!)^2=1152$）：
> - $x$ 选 vertex（2）× 选 leg（4）；$y$ 接另一个 vertex 的某 leg（4）；剩下 $3+3$ legs 交叉配对（$3!$）
> - $N=2\cdot4\cdot4\cdot3!=192$，$S=\frac{1152}{192}=6$
> - Product rule：三条 parallel lines，$3!=6$（两端用同一个 permutation，不是 $(3!)^2$）
>
> **(c) Triangle with pairs**（$n=3$，$|G|=3!(4!)^3$）：
> - $N=3!\,(4\cdot3)^3\cdot8$（"8" = edge $AB$ $2\cdot2$，edge $BC$ $2$，edge $CA$ $1$）
> - $S=\frac{3!(4!)^3}{N}=1$：rotations 移动 external points，交换一个 vertex 的两条 internal legs 得到不同 pairing
>
> ![[ph-qft-c6-9-3.svg|500]]
> *Vertex 展开成 legs（蓝圈 = vertex，橙点 = legs，红 = internal lines）：(a) sunset：symmetry 在两端作用同一个 $\pi\in S_3$，$S=3!=6$；(b) fish：$1\leftrightarrow2$ 连同 $a\leftrightarrow b$，$S=2$；(c)–(d) triangle：交换 $C$ 的两条 internal legs 得到同一 diagram 的另一个 pairing，不是 automorphism，$S=1$。*
>
> **(d) Oriented**（$(\phi^\dagger\phi)^2$）：
> - 每个 vertex 两条 $\phi$、两条 $\phi^\dagger$ legs，$|H_v|=2!2!$，与 $\frac{\lambda}{4}=\frac{\lambda}{2!2!}$ 抵消，vertex $-i\lambda$
> - Self-loop 两端分别是 $\phi$ 和 $\phi^\dagger$：交换两端会把 $\phi$ leg 换到 $\phi^\dagger$ leg，不允许 ⇒ tadpole $S=1$（real 为 2）
> - Antiparallel pair 交换需要 $\phi\leftrightarrow\phi^\dagger$ ⇒ 不允许，$S=1$；parallel pair 可交换，$S=2$；sunset 2 + 1：只有 co-oriented 的 2 条可换，$S=2$（real 为 6）[[§C9.10 Symmetry Factors in Practice#^ex-c9-10-7|Example §C9.10.7]]
>
> **(e) Source lines**：$2m$ 个 one-leg crosses，$|G|=(2m)!$，所有 $(2m-1)!!$ pairings 给同一个 diagram
> - $S_m=\frac{(2m)!}{(2m-1)!!}=2^mm!$：每条 line 两端互换（$2^m$）× lines 之间互换（$m!$）[[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|Theorem §C11.7.3]]

> [!example] HW 实例
>
> ![[ph-qft-rev-c3-1.svg|520]]
> *HW8 P1(a) 的四个 diagrams（real $\phi^4$，$\frac{\lambda}{4!}$），标出 contractions 数 $N$ 与 $S=|G|/N$：(a) tadpole，(b) sunset，(c) four-point bubble，(d) triangle（每个 vertex 带一对 external points）。*
>
> - **HW8 P1(a)**（real $\phi^4$，$\frac{\lambda}{4!}$）：用户两种方法。
>   - Counting（$S=\frac{k!(4!)^k}{N}$，hw8_user l. 194）：(a) tadpole $N=4\cdot3\cdot1=12$，$S=\frac{24}{12}=2$；
>   - (b) sunset $N=2\cdot4\cdot4\cdot3!=192$，$S=\frac{2\cdot576}{192}=6$；
>   - (c) 4-point bubble $N=2\cdot(4\cdot3)^2\cdot2=576$，$S=\frac{1152}{576}=2$；
>   - (d) triangle $N=3!(4\cdot3)^3\cdot8$，$S=1$（l. 204–247）。
>   - Orbit–stabilizer（l. 251–385）：$S=|\mathrm{Stab}(P)|$：(a) 交换 self-loop 两端 → 2；(b) permute 3 parallel lines → $3!$；(c) 交换两条 parallel lines → 2；(d) 只有 identity → 1。
>   - 结果写成 $\frac12(-i\lambda)\int d^4z\,D_F(x-z)D_F(y-z)D_F(0)$、$\frac16(-i\lambda)^2\int d^4z_1d^4z_2\,D_F(x-z_1)D_F(z_1-z_2)^3D_F(z_2-y)$、$\frac12(-i\lambda)^2\int\int D_F(x_1-z_1)D_F(x_2-z_1)D_F(z_1-z_2)^2D_F(x_3-z_2)D_F(x_4-z_2)$。
>
> ![[ph-qft-c6-9-4.svg|520]]
> *HW8 P1(b) 的 oriented diagrams，vertex 展开成 legs（实心点 = $\phi$ leg，arrow 进入 vertex；空心点 = $\phi^\dagger$ leg，arrow 离开）：(a) tadpole：翻转 loop 会反转 arrow，$S=1$；(b) 两条 internal lines 方向相反（antiparallel），$S=1$；(c) sunset：只有同向的两条（②、③）可以互换，$S=2$。*
>
> - **HW8 P1(b)**（complex，$\frac\lambda4(\phi^\dagger\phi)^2$）：每条 line 连 $\phi$ 与 $\phi^\dagger$（arrow）；
>   - prefactor $\frac1{k!}(\frac{-i\lambda}{4})^k$，$|G|=k!(2!2!)^k$；
>   - symmetry 不得交换 $\phi$ leg 与 $\phi^\dagger$ leg：tadpole $S=1$，antiparallel bubble $S=1$，sunset $S=2$（l. 443–526）。
> - **HW8 P2(c)**（$2\to3$ at $O(g\lambda)$）：prefactor $\frac{1}{1!1!}(\frac{-ig}{3!})(\frac{-i\lambda}{4!})$，$|G|=3!\,4!=144$；
>   - 每个连到 external 的 leg 固定，每个 vertex 恰一条 internal leg ⇒ $\mathrm{Stab}=\{e\}$，$S=1$；
>   - 检查 $N=(3\cdot2)(4\cdot3\cdot2)\cdot1=144=|G|$（l. 641–649）。
> - **HW8 P3(c)**：source vacuum lines $S_1=2$，$S_m=2^mm!$（l. 832–866）→ C2。
> - **HW9 P2(b)**：$O(\lambda^2)$ $\phi\phi\to\phi\phi$ 每个 bubble $\frac{1}{2!}(\frac{-i\lambda}{4!})^2\times[2\cdot(4\cdot3)^2\cdot2]=\frac{(-i\lambda)^2}{2}$，即 $S=2$（hw9_user l. 572–575）。

> [!caution] 易错点
> - $|G|$ 要含 vertex 的 $k!$（它抵消 "哪个 vertex 接 $x$" 的选择）。
> - Sunset：同一个 permutation 作用在两端，$3!$ 不是 $(3!)^2$。
> - Triangle：$\mathbb Z_3$ rotation、reflection 移动 external points，不是 symmetry；交换一个 vertex 的两条 internal legs 得到不同 pairing。
> - 同一 vertex 的多个 self-loops 也互换：figure-eight $2\cdot2\cdot2!=8$，不是 4。
> - Normalization：$\frac{\lambda}{4}(\phi^\dagger\phi)^2$ 的 group 是 $(2!2!)^n$，不是 $(4!)^n$；$\mu\Phi\phi^2$ 的 $2!$ 留在 vertex factor 里（→ C4）。
> - Oriented：同拓扑但 $S$ 变小（real tadpole 2 → complex 1；sunset 6 → 2）；读清楚 diagram 上 arrows 是 parallel 还是 antiparallel。
> - Source：$S_m=2^mm!$，identical disconnected pieces 也互换。
> - 不要把 $S_{\rm id}$（cross section 的 $\frac1{2}$）当成 symmetry factor。

> [!remark] 自检
> - 两条 route 给同一 $S$。
> - $\sum_DN_D=(\#\text{fields}-1)!!$：$12+3=15$；$24+72+9=105$；second-order two-point：sunset 192、snowman 288、chain 288 加上 disconnected 的 orbits 共 $945=9!!$。
> - Trees：$N=|G|$。
> - $S$ 整除 $|G|$。

> [!abstract] PS 对照
> - PS p. 93：三类 symmetry（self-loop、parallel propagators、equivalent vertices），examples $S=2,8,6,12$；"When in doubt … counting equivalent contractions"。PS 没有 oriented lines 的一般规则。
> - Diagrams (4.42)–(4.45) pp. 91–93；momentum-space rules（含 "divide by the symmetry factor"）p. 95。
>
> ---

### C4 Feynman rules from ℒ
*覆盖：Lectures 14, 16–18（user's notes Appendix B，Nov 14）· HW8 P4、HW9 P3、HW10 P1(a)–(d)、HW12 P3(d)、(f) · PS p. 93、p. 95、p. 118、p. 123，Problems 4.2、4.3（p. 127）· ★*

> [!principle] 这块解决什么题
> - "Write down the Feynman rules of this theory"；"what is the vertex factor of $-\mu\Phi\phi^2$ / $-\frac\lambda4(\Phi\cdot\Phi)^2$ / $-g\phi_C(\phi_A^2+\phi_B^2)$ / $-g\bar\psi\psi\phi$ / $-e\bar\psi\gamma^\mu\psi A_\mu$"。
> - "Show that the vertex is $V^{ijkl}=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$"（hint：$-i\,\partial^4V/\partial\Phi^i\cdots$；HW10 P1(a)）。
> - "Give the propagator of each field"（multiplet：$\langle T\Phi^i\Phi^j\rangle=\delta^{ij}D_F$）。
> - **SSB**："for $m^2=-\mu^2<0$ find the vacuum, expand around the minimum, give the masses and the Feynman rules"；"$\pi\pi\to\pi\pi$ at threshold"；"add $a\Phi^N$: new masses, threshold amplitude"（HW10 P1(b)–(d) = PS 4.3）。
> - EFT side："vertex factors of $\lambda_A\phi_A^4+\lambda\phi_A^2\phi_B^2$"（HW12 P3(f) 的第一步；matching 本身 → E4）。
> - Derivative couplings："with every momentum incoming, $\partial_\mu\to-ip_\mu$"，写一个含 $\partial\phi$ 的 vertex。

> [!definition] 概念
> - **Vertex factor 的来源.** Dyson 的每个 vertex 带 $i\int d^4x\,\mathcal L_{\rm int}$；一个 monomial $-c\prod_i\phi_i^{n_i}$ 的 identical fields 与 $n$ 条不同的 lines 有 $\prod_in_i!$ 种 attachment，各给相同的项 — [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-4|Theorem §C11.4.4]]。
>   - 所以 vertex $=-ic\prod_in_i!$（times $\int d^4x$ 或 $(2\pi)^4\delta^4(\sum p)$）[[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-2|Theorem §C9.14.2]]。
>   - 这正是 $n$ 次 derivative 产生的数：$V_{a_1\cdots a_n}=i\,\partial^n\mathcal L_{\rm int}/\partial\Phi_{a_1}\cdots\partial\Phi_{a_n}|_{\Phi=0}$；在 $\Phi=0$ 取值只留下恰好 degree $n$ 的 monomials，结果对 indices symmetric，没有对应 term 则 vertex 为 0 — [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-1|Theorem §C11.11.1]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-4|Theorem §C11.8.4]]。
>   - 等价写法：$\mathcal L_{\rm int}\supset-\frac{1}{n!}c_{b_1\cdots b_n}\Phi_{b_1}\cdots\Phi_{b_n}$ 时 $V=-i\bar c$（$c$ 对 index orderings 的平均）[[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-2|Theorem §C11.11.2]]。
>   - $\mathcal L_{\rm int}$ 写 $\frac{1}{n!}$ 就是为了让 vertex 没有 combinatorial factor。
> - **Complex fields, fermions, vector fields.** Complex：$\phi$、$\phi^\ast$ 当独立变量，$\partial/\partial\phi$ = arrow 指入 vertex 的 line，$\partial/\partial\phi^\ast$ = 指出的 line。
>   - Fermions：$V_{ab}=i\frac{\partial}{\partial\bar\psi_a}\mathcal L_{\rm int}\frac{\overleftarrow\partial}{\partial\psi_b}$，一个 $4\times4$ matrix（row index 来自 $\bar\psi$），bilinear $\bar\psi\Gamma\psi$ 给 $\Gamma$ 无额外 sign。
>   - Vector：$\partial/\partial A_\mu$ 留下 index $\mu$，由 propagator 或 polarization vector 收掉 — [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-3|Theorem §C11.11.3]]。
>
> ![[ph-qft-c6c-11-3.svg|460]]
> *常用 vertices（momenta 全部流入）：(a) $-\frac{\lambda}{4!}\phi^4\to-i\lambda$；(b) cubic $-\frac{\lambda}{3!}\phi^3\to-i\lambda$（正文写作 $-\frac{g}{3!}\phi^3\to-ig$）；(c) complex $-\frac\lambda4(\phi^\ast\phi)^2\to-i\lambda$，$\partial_\phi$ = arrow 进，$\partial_{\phi^\ast}$ = arrow 出；(d) Yukawa $-ig\,\delta_{ab}$；(e) pseudoscalar $g(\gamma^5)_{ab}$；(f) QED $-ie(\gamma^\mu)_{ab}$；row index $a$ 来自 $\bar\psi$。*
>
> - **Multiplet.** $N$ 个 real fields $\Phi^i$ 的 free theory 有 $[a^i,a^{j\dagger}]\propto\delta^{ij}$，所以 propagator diagonal：$$\langle0|T\Phi^i(x)\Phi^j(y)|0\rangle=\delta^{ij}D_F(x-y)$$；vertex 的 index structure 由 derivatives 自动给出 — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-2|Theorem §C11.8.2]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-3|Theorem §C11.8.3]]。
> - **Derivative couplings.** 每条 line 的 momentum 都记成 *流入* vertex：incoming $p$ 的 line 是 $e^{-ip\cdot x}$，所以作用在它上的 $\partial_\mu\to-ip_\mu$；outgoing $p'$ 是 incoming $-p'$，$\partial_\mu\to+ip'_\mu$。
>   - 然后照常对每条 line 求 derivative，每个 $\partial/\partial\Phi$ 连同作用在那个 factor 上的 $\partial_\mu$ 一起取走；product rule 自动对 "哪条 line 带哪个 momentum" 求和 — [[§C13.27★ Derivative Couplings and Scalar QED#^pr-c13-27-1|Principle §C13.27.1]]。
>   - 注意 $\mathcal H_{\rm int}\ne-\mathcal L_{\rm int}$，但按 $\mathcal L_{\rm int}$ 读出的 covariant rule 是对的（cited）[[§C13.27★ Derivative Couplings and Scalar QED#^cau-c13-27-1|§C13.27★, Caution: The interaction Hamiltonian is not −ℒ_int with derivative couplings]]。
> - **Propagator from the quadratic part.** Free action 写成 momentum space $$S_0=\int\frac{d^4p}{(2\pi)^4}\frac12\tilde\Phi_a(-p)K_{ab}(p)\tilde\Phi_b(p)$$（complex：$\tilde\Phi^\ast K\tilde\Phi$；Dirac：$\tilde{\bar\psi}K\tilde\psi$），propagator $=iK^{-1}(p)$，$p^2\to p^2+i\epsilon$，即 $K\cdot(\text{propagator})=i\mathbb 1$ — [[§C11.11 Feynman Rules from the Lagrangian#^pr-c11-11-4|Principle §C11.11.4]]。
>   - Line factors 只来自 free fields，theory 只决定 vertex — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-1|Theorem §C11.6.1]]。
>   - Maxwell kernel $-p^2g^{\mu\nu}+p^\mu p^\nu$ 有 null vector $p_\nu$，没有 inverse：需要 gauge fixing — [[§C11.11 Feynman Rules from the Lagrangian#^ex-c11-11-6|Example §C11.11.6]]（kernel inversion、$\xi$ → B2）。
> - **SSB（spontaneous symmetry breaking）.** Linear sigma model $\mathcal L=\frac12(\partial\Phi^i)^2-V$，$V=-\frac12\mu^2\Phi^i\Phi^i+\frac\lambda4(\Phi^i\Phi^i)^2$（$m^2=-\mu^2<0$）[[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^def-c11-9-1|Def. §C11.9.1]]。
>   - $V$ 只依赖 $\rho^2=\Phi\cdot\Phi$，minimum 在 sphere $\Phi\cdot\Phi=v^2$，$v=\mu/\sqrt\lambda$；$\Phi=0$ 是 maximum — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-1|Theorem §C11.9.1]]。
>   - Perturbation theory 必须围绕真正的 minimum expand：选 vacuum 指向第 $N$ 方向，$$\Phi=(\pi^1,\dots,\pi^{N-1},v+\sigma)$$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^def-c11-9-2|Def. §C11.9.2]]。
>   - Expand 后 linear term $=-V'(v)\sigma$，恰在 stationary point 消失 — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-3|Theorem §C11.9.3]]；quadratic terms 给 masses：$N-1$ 个 massless pions（Goldstone bosons，$O(N)\to O(N-1)$ 的 broken generators）和 $m_\sigma^2=2\mu^2$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-4|Theorem §C11.9.4]]；cubic、quartic terms 给新的 vertices，cubic 的带 $v$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5|Theorem §C11.9.5]]。
>   - Pions 只以 $\pi\cdot\pi$ 出现，所以每个 vertex 有偶数条 pion lines。
>
> ![[ph-qft-c6c-9-1.svg|520]]
> *$N=2$ 的 potential（field space = $(\Phi^1,\Phi^N)$ 平面）。(a) $a=0$：level curves 是圆，minima 组成圆 $\Phi^i\Phi^i=v^2$；在选定的点 $(0,v)$，$\sigma$ 沿径向，$\pi$ 沿圆的切向（Goldstone direction）。(b) 沿 $\Phi^N$ 轴：$\Phi=0$ 是 maximum，minima 在 $\pm\mu/\sqrt\lambda$，深度 $-\frac{\mu^4}{4\lambda}$；$-a\Phi^N$ 使 potential 倾斜。(c) $a>0$：只剩正 $\Phi^N$ 轴上的一个 minimum，$v(\lambda v^2-\mu^2)=a$。*
>
> - **Explicit breaking.** $\Delta\mathcal L=+a\Phi^N$（$V\supset-a\Phi^N$）把 minimum 固定在 $+\hat N$ 方向一点，条件 $v(\lambda v^2-\mu^2)=a$；pions 获得 mass $m_\pi^2=a/v$ — [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-2|Theorem §C11.10.2]], [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-3|Theorem §C11.10.3]]。
> - **Charge convention.** QED vertex $-ie\gamma^\mu$ 中 $e$ 是 $\psi$ annihilate 的 particle 的 charge（electron $e<0$）[[§C13.4 Feynman Rules for QED#^thm-c13-4-3|Theorem §C13.4.3]]。

> [!theorem] 公式
> - $V_{a_1\cdots a_n}=i\,\dfrac{\partial^n\mathcal L_{\rm int}}{\partial\Phi_{a_1}\cdots\partial\Phi_{a_n}}\Big|_{\Phi=0}$；term $-c\prod_i\phi_i^{n_i}\to-ic\prod_in_i!$ — [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-1|Theorem §C11.11.1]], [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-2|Theorem §C9.14.2]]
> - $\mathcal L_{\rm int}=-V_{\rm int}$：$V^{i_1\cdots i_n}=-i\,\partial^nV_{\rm int}/\partial\Phi^{i_1}\cdots\partial\Phi^{i_n}|_{\Phi=0}$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-4|Theorem §C11.8.4]]
> - Values：$-\frac{g}{3!}\phi^3\to-ig$；$-\frac{\lambda}{4!}\phi^4\to-i\lambda$；$-\mu\Phi\phi^2\to-2i\mu$；$-\frac\lambda4(\phi^\dagger\phi)^2\to-i\lambda$ — [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-2|Theorem §C9.14.2]]；$-g\phi_1\phi_2\phi_3\to-ig$ — [[§C11.6 Feynman Rules for Amplitudes#^mod-c11-6-5|Model §C11.6.5]]
> - Fermions：$V_{ab}=i\frac{\partial}{\partial\bar\psi_a}\mathcal L_{\rm int}\frac{\overleftarrow\partial}{\partial\psi_b}$：Yukawa $-g\bar\psi\psi\phi\to-ig\mathbb 1$，pseudoscalar $-ig\bar\psi\gamma^5\psi\phi\to g\gamma^5$，QED $-e\bar\psi\gamma^\mu\psi A_\mu\to-ie\gamma^\mu$ — [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-3|Theorem §C11.11.3]], [[§C11.11 Feynman Rules from the Lagrangian#^ex-c11-11-3|Example §C11.11.3]]
> - $O(N)$，$-\frac\lambda4(\Phi\cdot\Phi)^2$：$V^{ijkl}=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$，$V^{iiii}=-6i\lambda$；$\langle T\Phi^i\Phi^j\rangle=\delta^{ij}D_F$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-3|Theorem §C11.8.3]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-2|Theorem §C11.8.2]]
> - Heavy-scalar model $-g\phi_C(\phi_A^2+\phi_B^2)$：$V_{AAC}=V_{BBC}=-2ig$，无其他 vertex — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-6|Theorem §C11.12.6]]
> - EFT $\mathcal L^{\rm eff}_{\rm int}=\lambda_A\phi_A^4+\lambda_B\phi_B^4+\lambda\phi_A^2\phi_B^2$（$+$ sign，无 $\frac1{4!}$）：$V_{AAAA}=24i\lambda_A$，$V_{BBBB}=24i\lambda_B$，$V_{AABB}=4i\lambda$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-10|Theorem §C11.12.10]]
> - Derivative coupling：momenta into the vertex，$\partial_\mu\to-ip_\mu$（outgoing $p'$：$+ip'_\mu$），sum over assignments — [[§C13.27★ Derivative Couplings and Scalar QED#^pr-c13-27-1|Principle §C13.27.1]]
> - Propagator $=iK^{-1}(p)$，$K\cdot\text{prop}=i\mathbb 1$ — [[§C11.11 Feynman Rules from the Lagrangian#^pr-c11-11-4|Principle §C11.11.4]]：
>   - real scalar $\frac{i}{p^2-m^2+i\epsilon}$；
>   - complex scalar 同值、momentum 沿 arrow；
>   - Dirac $K=\slashed p-m$ → $\frac{i(\slashed p+m)}{p^2-m^2+i\epsilon}$ — [[§C11.11 Feynman Rules from the Lagrangian#^ex-c11-11-5|Example §C11.11.5]]；
>   - photon（Feynman gauge）$K^{\mu\nu}=-p^2g^{\mu\nu}$ → $\frac{-ig_{\mu\nu}}{p^2+i\epsilon}$ — [[§C11.11 Feynman Rules from the Lagrangian#^ex-c11-11-6|Example §C11.11.6]], [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-5|Theorem §C13.3.5]]；
>   - general $\xi$ → B2：$\frac{-i}{k^2+i\epsilon}\bigl(g^{\mu\nu}-(1-\xi)\frac{k^\mu k^\nu}{k^2}\bigr)$ — [[§C6.11 Vector-Field Propagators#^thm-c6-11-8|Theorem §C6.11.8]]
> - External-line factors（scalar 1；$u,\bar u,v,\bar v$；$\epsilon_\mu,\epsilon^\ast_\mu$）→ C2、D1
> - SSB，general $v$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-2|Theorem §C11.9.2]]：$\mathcal L=\bigl[\frac12(\partial\pi^i)^2+\frac12(\mu^2-\lambda v^2)\pi^i\pi^i-\frac\lambda4(\pi^i\pi^i)^2\bigr]+\bigl[\frac12(\partial\sigma)^2+v(\mu^2-\lambda v^2)\sigma+\frac12(\mu^2-3\lambda v^2)\sigma^2-\lambda v\sigma^3-\frac\lambda4\sigma^4\bigr]+\bigl[-\lambda v\pi^i\pi^i\sigma-\frac\lambda2\pi^i\pi^i\sigma^2\bigr]+\frac12\mu^2v^2-\frac\lambda4v^4$
> - $v=\mu/\sqrt\lambda$：$m_\pi^2=0$（$N-1$ Goldstones），$m_\sigma^2=2\mu^2$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-1|Theorem §C11.9.1]], [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-4|Theorem §C11.9.4]]
> - Broken-phase rules — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5|Theorem §C11.9.5]]：
>   - $\pi^i\pi^j\sigma$：$-2i\lambda v\delta^{ij}$；$\sigma^3$：$-6i\lambda v$；$\pi^i\pi^j\sigma\sigma$：$-2i\lambda\delta^{ij}$；$\sigma^4$：$-6i\lambda$；$\pi^4$：$-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$；
>   - propagators $\frac{i\delta^{ij}}{p^2+i\epsilon}$，$\frac{i}{p^2-2\mu^2+i\epsilon}$，$\langle T\pi\sigma\rangle=0$
>
> ![[ph-qft-c6c-9-2.svg|480]]
> *Broken phase 的 Feynman rules：pion lines 蓝（带 index），$\sigma$ lines 红；propagators $\frac{i\delta^{ij}}{p^2+i\epsilon}$、$\frac{i}{p^2-2\mu^2+i\epsilon}$；cubic vertices $-2i\lambda v\,\delta^{ij}$、$-6i\lambda v$；quartic $-2i\lambda\,\delta^{ij}$、$-6i\lambda$ 与 four-pion vertex。*
>
> - $\pi^i\pi^j\to\pi^k\pi^l$ at $O(\lambda)$（$\lambda v^2=\mu^2$ 算 $O(1)$）：$$i\mathcal M=-2i\lambda(\Delta_s+\Delta_t+\Delta_u)+(-2i\lambda v)^2\bigl[\frac{i\Delta_s}{s-2\mu^2}+\frac{i\Delta_t}{t-2\mu^2}+\frac{i\Delta_u}{u-2\mu^2}\bigr]$$，$\Delta_s=\delta^{ij}\delta^{kl}$，$\Delta_t=\delta^{ik}\delta^{jl}$，$\Delta_u=\delta^{il}\delta^{jk}$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-6|Theorem §C11.9.6]]；
>   - threshold $=0$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7|Theorem §C11.9.7]]；
>   - $N=2$：$\frac{i\lambda}{\mu^2}(s+t+u)+O(x^2)=0$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-8|Theorem §C11.9.8]]
> - $+a\Phi^N$：$v(\lambda v^2-\mu^2)=a$，$v=\frac{\mu}{\sqrt\lambda}+\frac{a}{2\mu^2}+O(a^2)$；$m_\pi^2=\frac av$，$m_\sigma^2=2\mu^2+\frac{3a}v$；vertices 形式不变 — [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-2|Theorem §C11.10.2]], [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-3|Theorem §C11.10.3]], [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-4|Theorem §C11.10.4]]
> - Threshold with $a$：$i\mathcal M\simeq\frac{i\lambda a}{v\mu^2}(3\Delta_s-\Delta_t-\Delta_u)+O(a^2)$ — [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-5|Theorem §C11.10.5]]

> [!model] 步骤
> **(A) Vertices**
> 1. 写 $\mathcal L_{\rm int}$ = quadratic 以上的所有 terms，用真正创造 particles 的 fields（vacuum 移动过就先 shift，见 (C)）。
> 2. 对每组 fields（含 multiplicity、indices）求 $i\,\partial^n\mathcal L_{\rm int}$ 在 field $=0$；或 counting：$-ic\prod n_i!$。
> 3. Complex：$\partial_\phi$ = arrow in，$\partial_{\phi^\ast}$ = arrow out。Fermions：左 $\partial_{\bar\psi}$、右 $\partial_\psi$，得 matrix。Vector：留 index。
> 4. Derivative couplings：所有 momenta 记为 incoming，$\partial_\mu\to-ip_\mu$，对所有 assignments 求和。
> 5. 每个 vertex 带 $(2\pi)^4\delta^4(\sum p_{\rm in})$。
>
> **(B) Propagators**
> 1. Quadratic part → kernel $K(p)$（$\partial_\mu\to-ip_\mu$，必要时 integrate by parts）。
> 2. Propagator $=iK^{-1}$，$p^2\to p^2+i\epsilon$；multiplet 对角 $\delta^{ij}$；不同 fields 之间无 mixed propagator（quadratic part 对角时）。
> 3. Mass 读法：$\mathcal L\supset-\frac12m^2\phi^2$（real）、$-m^2\phi^\ast\phi$（complex）。
>
> **(C) SSB**
> 1. 写 $V(\Phi)$，求 minimum（$\rho$ 的 function）；确认 $\Phi=0$ 不是 minimum。
> 2. 选方向，$\Phi^N=v+\sigma$，$\Phi^i=\pi^i$；**先保持 $v$ general** expand（后面 explicit breaking 要复用）。
> 3. Linear term 应为 $-V'(v)\sigma$，令其为 0 得 $v$。
> 4. Quadratic terms → masses（注意 $-\frac12m^2$ 的 sign）。
> 5. Cubic、quartic → vertices by (A)；propagators by (B)。
> 6. Power counting：$\lambda v^2=\mu^2$ 当 $O(1)$，$\sigma$ exchange（$(\lambda v)^2/\mu^2$）与 contact 是 same order。

> [!derivation] 推导
> **(a) Counting = derivative**（一个 monomial $-c\,\phi_1^{n_1}\phi_2^{n_2}\cdots$）：
> - Dyson vertex：$i\int d^4x\,(-c)\phi_1^{n_1}\cdots$（C1）
> - $n_1$ 条 type-1 lines 接到 $n_1$ 个 identical $\phi_1$ factors：$n_1!$ 种，各给同一项 — [[§C11.2 Contractions with External Particles#^thm-c11-2-4|Theorem §C11.2.4]]
> - $\Rightarrow V=-ic\prod_in_i!$；而 $\partial_{\phi_1}^{n_1}\phi_1^{n_1}=n_1!$，所以 $V=i\,\partial^n\mathcal L_{\rm int}|_0$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-4|Theorem §C11.8.4]]
> - 例：$i\,\partial_\phi^4(-\frac{\lambda}{4!}\phi^4)=-i\lambda$；$i\,\partial_\Phi\partial_\phi^2(-\mu\Phi\phi^2)=-2i\mu$
>
> **(b) $O(N)$ vertex by four derivatives**（$V_{\rm int}=\frac\lambda4(\Phi\cdot\Phi)^2$）：
> - $\partial_l(\Phi\cdot\Phi)^2=4\Phi_l(\Phi\cdot\Phi)$
> - $\partial_k\partial_l=4\delta_{kl}(\Phi\cdot\Phi)+8\Phi_k\Phi_l$
> - $\partial_j\partial_k\partial_l=8(\delta_{kl}\Phi_j+\delta_{jk}\Phi_l+\delta_{jl}\Phi_k)$
> - $\partial_i\partial_j\partial_k\partial_l=8(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$
> - $V^{ijkl}=-i\cdot\frac\lambda4\cdot8(\cdots)=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$；$i=j=k=l$：$-6i\lambda$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^ex-c11-8-1|Example §C11.8.1]]
>
> **(c) Derivative coupling，一个例子**（本 booklet 构造，verify_C.py 检查）：real scalar，$\mathcal L_{\rm int}=-\frac g2\phi\,\partial_\mu\phi\,\partial^\mu\phi$，三条 lines momenta $p_1,p_2,p_3$ 全部 incoming（$p_1+p_2+p_3=0$）。
> - 每个 assignment：一条 line 给 undifferentiated $\phi$，另两条给 $\partial_\mu\phi$、$\partial^\mu\phi$：$(-ip_a)\cdot(-ip_b)=-p_a\cdot p_b$
> - 3! assignments：$V=i(-\tfrac g2)\cdot2(-p_1\cdot p_2-p_2\cdot p_3-p_3\cdot p_1)=ig(p_1\cdot p_2+p_2\cdot p_3+p_3\cdot p_1)$
> - $(p_1+p_2+p_3)^2=0$ ⇒ $=-\frac{ig}{2}(p_1^2+p_2^2+p_3^2)$；dimension：$[g]=-1$，vertex 的 mass dimension $=1$，与 $\phi^3$ 的 $-ig$（$[g]=1$）一致 — [[§C13.27★ Derivative Couplings and Scalar QED#^pr-c13-27-1|Principle §C13.27.1]]
>
> ![[ph-qft-rev-c4-1.svg|480]]
> *Derivative coupling 的 momentum 约定：(a) 每条 line 的 momentum 都记为流入 vertex，作用在 line $a$ 上的 $\partial_\mu\to-ip_{a\mu}$；对 $3!$ 个 line ↔ factor assignments 求和；(b) outgoing $p'$ 当作 incoming $-p'$，$\partial_\mu\to+ip'_\mu$。*
>
> **(d) SSB 的 expansion**：
> - $\Phi\cdot\Phi=\pi^i\pi^i+(v+\sigma)^2=\pi^2+v^2+2v\sigma+\sigma^2$（$\pi^2\equiv\pi^i\pi^i$）
> - $-V=\frac12\mu^2(\pi^2+v^2+2v\sigma+\sigma^2)-\frac\lambda4(\pi^2+v^2+2v\sigma+\sigma^2)^2$
> - $\sigma$ 的 linear：$\mu^2v\sigma-\frac\lambda4\cdot2v^2\cdot2v\sigma=v(\mu^2-\lambda v^2)\sigma=-V'(v)\sigma$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-3|Theorem §C11.9.3]]
> - $\sigma^2$：$\frac12\mu^2\sigma^2-\frac\lambda4(2v^2\sigma^2+4v^2\sigma^2)=\frac12(\mu^2-3\lambda v^2)\sigma^2$；$\pi^2$：$\frac12(\mu^2-\lambda v^2)\pi^2$
> - $\lambda v^2=\mu^2$ ⇒ $\frac12(\mu^2-3\mu^2)\sigma^2=-\frac12(2\mu^2)\sigma^2$：$m_\sigma^2=2\mu^2$，$m_\pi^2=0$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-4|Theorem §C11.9.4]]
> - Cubic $-\lambda v\pi^2\sigma-\lambda v\sigma^3$：$\pi^i\pi^j\sigma$ 为 $i(-\lambda v)\cdot2\delta^{ij}$，$\sigma^3$ 为 $i(-\lambda v)\cdot3!$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5|Theorem §C11.9.5]]
>
> **(e) Threshold zero**（massless pions，所有 $p_i\to0$）：
> - 每个 channel：$(-2i\lambda v)^2\frac{i}{0-2\mu^2}=(-4\lambda^2v^2)\cdot\frac{-i}{2\mu^2}=2i\lambda$（用 $\lambda v^2=\mu^2$）
> - 每个 channel 的 index structure 与 contact 的对应项相同：$-2i\lambda\Delta_c+2i\lambda\Delta_c=0$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7|Theorem §C11.9.7]]
> - $N=2$（单一 pion，$\Delta$ 全为 1）：$\frac{1}{x-2\mu^2}=-\frac{1}{2\mu^2}(1+\frac{x}{2\mu^2}+\cdots)$ ⇒ 每个 exchange $2i\lambda+\frac{i\lambda}{\mu^2}x$，总和 $\frac{i\lambda}{\mu^2}(s+t+u)=0$（massless on shell：$s+t+u=0$）[[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-8|Theorem §C11.9.8]]
>
> **(f) Explicit breaking at threshold**（$s=4m_\pi^2=\frac{4a}v$，$t=u=0$）：
> - 每个 exchange：$(-2i\lambda v)^2\frac{i}{x-m_\sigma^2}=\frac{4i\lambda^2v^2}{m_\sigma^2-x}$，$4i\lambda^2v^2=4i\lambda(\lambda v^2)=4i\lambda(\mu^2+\frac av)$（不能用 $\lambda v^2=\mu^2$）
> - $m_\sigma^2-s=2\mu^2-\frac av$，$m_\sigma^2-t=m_\sigma^2-u=2\mu^2+\frac{3a}v$
> - first order in $\frac{a}{v\mu^2}$：$s$-term $2i\lambda(1+\frac{a}{v\mu^2})(1+\frac{a}{2v\mu^2})\simeq2i\lambda+\frac{3i\lambda a}{v\mu^2}$；
>   - $t,u$-terms $2i\lambda(1+\frac{a}{v\mu^2})(1-\frac{3a}{2v\mu^2})\simeq2i\lambda-\frac{i\lambda a}{v\mu^2}$
> - Contact 消去三个 $2i\lambda$ ⇒ $\frac{i\lambda a}{v\mu^2}(3\Delta_s-\Delta_t-\Delta_u)$ — [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-5|Theorem §C11.10.5]]

> [!example] HW 实例
>
> ![[ph-qft-c6b-11-2.svg|280]]
> *HW8 P4：$\Phi\to\phi\phi$ 在 order $\mu$ 的唯一 tree diagram：$\Phi$（momentum $K$）进，两个 $\phi$（$p_1$、$p_2$）出；vertex $-2i\mu$，$S=1$。*
>
> - **HW8 P4**（$-\mu\Phi\phi^2$）：$\mathcal H_I=-\mathcal L_I=\mu\Phi\phi^2$（无 derivatives）；first-order matrix element 给 $i\mathcal M=-2i\mu$，shortcut "vertex $=i\times(-\mu)\times2!$"（hw8_user l. 1110–1155）。$\Gamma$ → E3。
> - **HW9 P3(a)–(b)**（$-g\phi_1\phi_2\phi_3$）：vertex $-ig$；每个 vertex 每种 field 一条 leg；internal line 是 $\phi_3$，propagator mass $m_3$；$\mathcal M=-g^2[\frac{1}{(p_A-p_1)^2-m_3^2}+\frac{1}{(p_A-p_2)^2-m_3^2}]$（hw9_user l. 647–760）。Channels → C5，assembly → D1。
> - **HW10 P1(a1)**（$-\frac\lambda4(\Phi^i\Phi^i)^2$，注意 $N=1$ 时是 $\frac\lambda4\Phi^4$ 不是 $\frac{\lambda}{4!}$）：$\lambda=0$ 时 $N$ 个独立 KG fields，$[a^i,a^{j\dagger}]=(2\pi)^3\delta^3\delta^{ij}$ ⇒ $\langle0|T\Phi^i(x)\Phi^j(y)|0\rangle=\delta^{ij}\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)}$（hw10_user l. 270–287）。
> - **HW10 P1(a2)**：用户用 counting：$(\Phi^m\Phi^m)^2=\sum_m(\Phi^m)^4+2\sum_{m<n}(\Phi^m)^2(\Phi^n)^2$，
>   - $\mathcal H_I=\frac\lambda4\sum(\Phi^m)^4+\frac\lambda2\sum_{m<n}(\Phi^m)^2(\Phi^n)^2$；
>   - 全相同 $-i\cdot\frac\lambda4\cdot4!=-6i\lambda$，两对 $-i\cdot\frac\lambda2\cdot2!\cdot2!=-2i\lambda$；
>   - 一般 $V^{ijkl}=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$（l. 290–325）。(a3) 的 cross sections → E3。
> - **HW10 P1(b)**（$m^2=-\mu^2$）：$V(\rho)=-\frac12\mu^2\rho^2+\frac\lambda4\rho^4$，$V(0)=0>V(\mu/\sqrt\lambda)=-\frac{\mu^4}{4\lambda}$ ⇒ $v=\mu/\sqrt\lambda$；
>   - 代入 $\Phi^i=\pi^i$，$\Phi^N=v+\sigma$，以 general $v$ 整理（上面公式）；
>   - $\lambda v^2=\mu^2$ ⇒ $m_\pi^2=0$，$m_\sigma^2=2\mu^2$；
>   - $\mathcal H_I=\lambda v\pi^2\sigma+\lambda v\sigma^3+\frac\lambda4(\pi^2)^2+\frac\lambda2\pi^2\sigma^2+\frac\lambda4\sigma^4$；
>   - 五个 vertices 与三个 propagators 如上（l. 406–526）。
>
> ![[ph-qft-c6c-9-3.svg|520]]
> *HW10 P1(c)：$\pi^i(p_1)\pi^j(p_2)\to\pi^k(p_3)\pi^l(p_4)$ 在 $O(\lambda)$ 的四个 diagrams：$s$、$t$、$u$ 三个 $\sigma$ exchanges（各有两个 cubic vertices $-2i\lambda v\,\delta$，internal momentum $p_1+p_2$、$p_1-p_3$、$p_1-p_4$）与 four-pion contact vertex。*
>
> - **HW10 P1(c)**：contact $-2i\lambda(\Delta_s+\Delta_t+\Delta_u)$ + exchange：每种 pairing $\frac{(-i)^2}{2!}(\lambda v)^2\cdot8=(-2i\lambda v)^2$（$8=2\times2!\times2!$）乘 $\frac{i}{q^2-2\mu^2}$；
>   - threshold 每个 exchange $\to2i\lambda$，与 contact 相消；
>   - $N=2$：$i\mathcal M=\frac{i\lambda}{\mu^2}(s+t+u)+O(x^2)$，$s+t+u=\sum p_i^2=0$（l. 534–631）。
> - **HW10 P1(d)**（$\Delta\mathcal L=a\Phi^N$）：minimum 在 $+\hat N$，$v(\lambda v^2-\mu^2)=a$；
>   - 复用 general-$v$ expansion：$\frac12(\mu^2-\lambda v^2)=-\frac{a}{2v}$，$\frac12(\mu^2-3\lambda v^2)=-\frac12(2\mu^2+\frac{3a}v)$ ⇒ $m_\pi^2=\frac av$，$m_\sigma^2=2\mu^2+\frac{3a}v$；
>   - threshold $s=\frac{4a}v$，$t=u=0$；
>   - $4i\lambda^2v^2=4i\lambda(\mu^2+\frac av)$；
>   - 结果 $i\mathcal M_{\rm thr}=\frac{i\lambda a}{v\mu^2}(3\Delta_s-\Delta_t-\Delta_u)+O(a^2)\simeq\frac{i\lambda^{3/2}a}{\mu^3}(3\delta^{ij}\delta^{kl}-\delta^{ik}\delta^{jl}-\delta^{il}\delta^{jk})$（l. 638–707）。
>
> ![[ph-qft-c6c-12-1.svg|440]]
> *HW12 P3(d)：$-g\phi_C(\phi_A^2+\phi_B^2)$ 只有两个 vertices，$V_{AAC}=V_{BBC}=-2ig$（蓝 = $A$ 或 $B$，红 = $C$）。*
>
> - **HW12 P3(d)**（$-g\phi_C(\phi_A^2+\phi_B^2)$）：$V=i\,\partial^n\mathcal L_{\rm int}/\partial\phi_{i_1}\cdots$ ⇒ $V_{AAC}=V_{BBC}=-2ig$，无其他 vertices；每个 vertex momentum conservation（hw12_user l. 851–883）。
> - **HW12 P3(f) 第一步**（EFT vertices，problem 的 $\mathcal L_{\rm eff}$ 是 $+\lambda\phi^4$、无 $\frac{1}{4!}$）：$V_{AAAA}=24i\lambda_A$，$V_{BBBB}=24i\lambda_B$，$V_{AABB}=2!2!\,i\lambda=4i\lambda$（l. 962–1014）。Matching → E4。

> [!caution] 易错点
> - Normalization：HW10 的 $\frac\lambda4\phi^4$ 给 $-6i\lambda$（不是 $-i\lambda$）；$(\Phi\cdot\Phi)^2$ 的 cross term 是 $2\times\frac\lambda4=\frac\lambda2$，漏掉给 $-i\lambda$。
> - Sign：$\mathcal L_{\rm int}$ 里 $+$ 号给 $+i$ vertex（EFT 的 $+\lambda\phi^4$）。
> - $\mu\Phi\phi^2$ 的 $2!$ 在 vertex 里，与 decay rate 的 identical-particle $\frac12$ 是两个不同的 2（→ E3）。
> - Propagator 的 mass 是 *exchanged* field 的 mass（HW9 P3：$m_3$）。
> - Derivative couplings：momentum 方向统一记为 incoming；对所有 line ↔ factor assignments 求和；$\mathcal H_{\rm int}\ne-\mathcal L_{\rm int}$。
> - SSB：先保持 $v$ general；$\frac12(\mu^2-3\lambda v^2)\sigma^2=-\frac12(2\mu^2)\sigma^2$ 的 sign；$\sigma^3$ 要 $3!$，$\pi\pi\sigma$ 要 $2!$ 和 $\delta^{ij}$，$\pi\pi\sigma\sigma$ 要 $2!2!$；Goldstone 数 $N-1$。
> - Explicit breaking：$+a\Phi^N$ 在 $\mathcal L$ 里 ⇒ $V\supset-a\Phi^N$，vacuum 在 $+v$；$(\lambda v)^2$ 里用 $\lambda v^2=\mu^2+a/v$；massive pions 的 threshold 是 $s=4m_\pi^2\ne0$。
> - Power counting：$\sigma$ exchange 形式上 $O(\lambda^2v^2)=O(\lambda\mu^2)$，与 contact 是 same order，两者都要。

> [!remark] 自检
> - 全同 index entry：$V^{iiii}=-6i\lambda$；counting 与 derivative 两条路一致。
> - Vertex 对 indices symmetric。
> - Dimension：$n$-point vertex 的 mass dimension $=4-n$（$-2i\mu$：1；$-i\lambda$：0；$-2i\lambda v$：1）。
> - SSB：Goldstone theorem（$m_\pi=0$）；$\pi\pi\to\pi\pi$ 在 threshold 为 0；$a\to0$ 回到 $a=0$ 结果；$v=\frac{\mu}{\sqrt\lambda}+\frac{a}{2\mu^2}$ 满足条件到 $O(a)$。
> - Propagator：$K\cdot\text{prop}=i\mathbb 1$（scalar：$(p^2-m^2)\frac{i}{p^2-m^2}=i$；Dirac：$(\slashed p-m)\frac{i(\slashed p+m)}{p^2-m^2}=i$）。

> [!abstract] PS 对照
> - PS p. 93/p. 95："factor of $4!$" 抵消、momentum-space rules for $\phi^4$；Yukawa rules p. 118；QED rules p. 123（vertex $-ie\gamma^\mu$，PS 同样取 $e<0$ for the electron）。
> - $\mathcal L$ of QED/Yukawa (4.3)–(4.9) pp. 78–79。
> - Problem 4.2（$\Phi\to\phi\phi$）；Problem 4.3（linear sigma model）p. 127，PS 的 normalization 与 HW10 相同（$-\frac\lambda4(\Phi^i\Phi^i)^2$）。
> - Photon kernel (9.51)–(9.52) p. 294，gauge-fixed (9.56)–(9.58) pp. 296–297（→ B2）。
> - PS 没有 "vertex $=i\partial^n\mathcal L_{\rm int}$" 的一般陈述（course 来源：user's notes Appendix B；derivative rule 见 Yu §11.4.3）。
>
> ---

### C5 Diagram enumeration & channels
*覆盖：Lectures 15–17, 19, 21–22 · HW8 P2(a)–(b)、HW9 P2(a)、HW9 P3(a)、HW9 P4(a)、HW10 P1(c)、HW11 P2(a)、HW12 P2(a)、HW12 P3(e)、HW13 P3(a)（各题的 "draw the diagrams" 部分）· PS §4.6 pp. 110–115，p. 118，p. 123 · ★*

> [!principle] 这块解决什么题
> - "Draw all diagrams for $p_Ap_B\to p_1p_2$ at order $g^2$ and $\lambda$"（HW8 P2(a)）；"… $\to p_1p_2p_3$ at $O(g\lambda)$"（HW8 P2(b)，10 个）。
> - "Draw the $O(\lambda^2)$ diagrams of the four-point function / of $\phi\phi\to\phi\phi$"：哪些被排除（disconnected、vacuum bubble、external-leg correction）（HW9 P2(a)）。
> - "Why is there no $s$-channel?"（$\phi_1\phi_1\to\phi_2\phi_2$；$e^+e^-\to\gamma\gamma$；Møller）；"which channels contribute to Bhabha / Compton / $e\mu$?"
> - "How many tree diagrams for $e^+e^-\to\gamma\gamma$?"（2）。
> - Light version："give $\mathcal M(AB\to AB)$ at tree level"：先判断只有 $t$-channel（HW12 P3(e)）。

> [!definition] 概念
> - **Order ↔ vertex multiset.** $O(g^{n_3}\lambda^{n_4})$ 的 diagram 恰有 $n_3$ 个 cubic、$n_4$ 个 quartic vertices。每条 leg 结束一条 line：$\sum_vr_v=n_{\rm ext}+2I$，$I$ = internal lines；connected 时 loops $L=I-V+1$ — [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-3|Theorem §C9.14.3]]。
> - **Connected tree with two vertices.** $V=2$，$I=1$：每个 vertex 恰带 $r_v-1$ 个 external particles；带满 $r_v$ 个的 vertex 自成一块（disconnected）[[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-3|Theorem §C9.14.3]]。
> - **Diagram of an amplitude.** External points = particles，带 momentum labels，**永不 relabel**；必须 fully connected（所有 particles 连在一起）；external legs amputated — [[§C11.6 Feynman Rules for Amplitudes#^def-c11-6-1|Def. §C11.6.1]], [[§C11.1 Amplitudes from Correlation Functions#^cau-c11-1-1|§C11.1, Caution: "Connected" here means fully connected]]。
>   - Amputation：从 external leg 往里走，到最后一个 "去掉一条 propagator 就能把这条 leg 及其附属切下" 的位置，切掉中间部分；去掉的是 "external state 的修正"，不是 particles 之间的 interaction — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^def-c11-5-1|Def. §C11.5.1]], [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-3|Theorem §C11.5.3]]。
>   - Vacuum bubbles、δ-lines、forward pieces 不是 scattering — [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-6|Theorem §C11.4.6]]。
> - **Tree = shape + 哪些 particles 在哪个 vertex.** Internal momenta 由 conservation 定；交换两个 identical vertices（连同 particles）不是新 diagram — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]]。
> - **Channel.** $2\to2$ diagram 只有一条 internal line 时，line 上 momentum 的平方是一个 Mandelstam variable：$p_A$ 的 vertex partner 是 $p_B$ → $s$-channel（$q=p_A+p_B$）；$p_1$ → $t$（$q=p_A-p_1$）；$p_2$ → $u$（$q=p_A-p_2$）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-2|Def. §C13.14.2]], [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]]（Mandelstam 定义 → E1）。
>
> ![[ph-qft-c6b-11-5.svg|520]]
> *$p_A+p_B\to p_1+p_2$ 的四个 tree diagrams（$g\phi^3/3!+\lambda\phi^4/4!$）：按 $p_A$ 的 vertex partner 命名的 $s$、$t$、$u$ channels（internal momentum $q=p_A+p_B$、$p_A-p_1$、$p_A-p_2$），以及 $O(\lambda)$ 的 contact diagram；每个 $S=1$。*
>
> - **Vertex content decides channels.** Field $k$ 的 particle 只能接到 kind $k$ 的 leg；一个 channel 存在 ⇔ 有 vertex type 含那一对的 leg kinds，并且两个 vertex 剩下的 legs 能互相 contract — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]]。
>   - Fermions：每个 Yukawa/QED vertex 一个 arrow 进、一个 arrow 出（fermion number conservation）[[§C12.1 Yukawa Theory#^thm-c12-1-5|Theorem §C12.1.5]]；
>   - incoming fermion 或 outgoing antifermion 占 $\psi$ leg，outgoing fermion 或 incoming antifermion 占 $\bar\psi$ leg（C2 的 external-state contractions）。
> - **First-order kinematic filter.** 所有 particles on shell 时 $\delta^4$ 会禁止某些 process：$0\to n$、equal masses 的 $1\to n$ 等；cubic theory 的 first order 全被禁止，第一个 process 是 $O(g^2)$ 的 $2\to2$ — [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-2|Theorem §C11.4.2]], [[§C11.4 First Order꞉ Enumerate, then Filter#^ex-c11-4-5|Example §C11.4.5]]。
> - **Identical particles.** 两个 identical final particles 交换 ⇒ $t$ 和 $u$ 两个 diagrams 都要画；bosons 以 $+$ 相加，fermions 有 relative $-$（→ D2）。

> [!theorem] 公式
> - $\sum_vr_v=n_{\rm ext}+2I$，$I=\frac12(\sum_tn_tr_t-n_{\rm ext})$（奇或负 ⇒ 无 diagram），$L=I-V+1$ — [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-3|Theorem §C9.14.3]]
> - 表：$g^2$ $2\to2$：$I=1$，$L=0$；$\lambda$ $2\to2$：$I=0$；$g\lambda$ $2\to3$：$I=1$，$L=0$；$\lambda$ two-point（tadpole）：$I=1$，$L=1$；$\lambda^2$ four-point（fish）：$I=2$，$L=1$ — [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-3|Theorem §C9.14.3]]
> - $g\phi^3/3!+\lambda\phi^4/4!$，$2\to2$ at $O(g^2,\lambda)$：$s,t,u$ + contact（4 diagrams）；$$i\mathcal M=-ig^2[\frac1{s-m^2}+\frac1{t-m^2}+\frac1{u-m^2}]-i\lambda$$ — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]], [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-1|Example §C11.6.1]]
> - $2\to3$ at $O(g\lambda)$：$\binom52=10$ diagrams（1 in–in，6 in–out，3 out–out），each $S=1$ — [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-2|Example §C11.6.2]]
> - $\phi^4$ at $O(\lambda^2)$，$2\to2$：三个 one-loop bubbles（partner of $p_A$），$S=2$：$$\frac{(-i\lambda)^2}{2}\sum_{P}\int\frac{d^4q}{(2\pi)^4}\frac{i}{q^2-m^2+i\epsilon}\frac{i}{(P-q)^2-m^2+i\epsilon}$$，$P=p_A+p_B,\ p_A-p_1,\ p_A-p_2$ — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^ex-c11-5-1|Example §C11.5.1]]
> - $-g\phi_1\phi_2\phi_3$：$\phi_1\phi_1\to\phi_2\phi_2$ 只有 $t,u$（无 $\phi_1\phi_1\phi_3$ vertex），$\mathcal M=-g^2[\frac{1}{t-m_3^2}+\frac{1}{u-m_3^2}]$ — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]], [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3|Example §C11.6.3]]
> - Yukawa：$ff\to ff$：$t,u$；$f\bar f\to f\bar f$：$s,t$ — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^ex-c13-14-1|Example §C13.14.1]]
> - QED：Møller $e^-e^-\to e^-e^-$：$t,u$ — [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-1|Theorem §C14.12.1]]；
>   - Bhabha $e^-e^+\to e^-e^+$：$s,t$ — [[§C13.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c13-19-2|Theorem §C13.19.2]]；
>   - $e^+e^-\to\mu^+\mu^-$：$s$ only — [[§C13.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c13-6-2|Theorem §C13.6.2]]；
>   - $e^-\mu^-\to e^-\mu^-$：$t$ only — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-1|Theorem §C13.24.1]]；
>   - Compton $e^-\gamma\to e^-\gamma$：$s,u$ — [[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-1|Theorem §C13.16.1]]；
>   - $e^-e^+\to\gamma\gamma$：$t,u$（无 $\gamma\gamma\gamma$ vertex）[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-2|Theorem §C13.25.2]]
> - Broken sigma model $\pi\pi\to\pi\pi$ at $O(\lambda)$：contact + $\sigma$ exchange in $s,t,u$ — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-6|Theorem §C11.9.6]]
> - Heavy-scalar model $-g\phi_C(\phi_A^2+\phi_B^2)$：$AA\to AA$、$BB\to BB$：$s,t,u$；$BB\to AA$：$s$；$AB\to AB$：$t$（labels $1+2\to3+4$，$p_3$ 是 $A$）；每个 channel $\frac{-4ig^2}{q^2-M^2}$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|Theorem §C11.12.7]]

> [!model] 步骤
> 1. 由 order 定 vertex multiset（$n_t$ 个 type-$t$ vertices，valence $r_t$）。
> 2. 数 lines：$I=\frac12(\sum n_tr_t-n_{\rm ext})$，$L=I-V+1$；tree 要求 $I=V-1$。
> 3. Particle ↔ leg：field $k$ 的 particle 只接 kind $k$ 的 leg；fermions 按 arrow（in-$f$/out-$\bar f$ → $\psi$，out-$f$/in-$\bar f$ → $\bar\psi$）。
> 4. 把 **labelled** external particles 分配到 vertices（每个 vertex 留下的 legs 必须能互相 contract）；每种分配一个 diagram；$2\to2$ 按 $p_A$ 的 partner 命名 $s,t,u$。
> 5. 剔除：disconnected pieces、vacuum bubbles、δ-lines/forward pieces、external-leg corrections（amputation）、tadpoles on external legs。
> 6. 交换 identical vertices 不算新 diagram；identical external particles 交换得到的是新 diagram（$t$ 与 $u$）。
> 7. 每个 diagram：internal momentum 由 conservation 定，$S$ 由 C3，vertex/propagator 由 C4，组装 $i\mathcal M$ → D1；fermion relative signs → D2。

> [!derivation] 推导
> **(a) $O(g^2)$ $2\to2$ in $g\phi^3+\lambda\phi^4$**：
> - 两个 cubic vertices：$\sum r_v=6=4+2I$ ⇒ $I=1$，$L=0$
> - 若一个 vertex 带 3 个 externals，另一个的两条空 legs 只能自 contract ⇒ disconnected；所以 2 + 2
> - $p_A$ 的 partner $\in\{p_B,p_1,p_2\}$ ⇒ 3 diagrams（$s,t,u$）；$O(\lambda)$：1 contact ⇒ 共 4 — [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-1|Example §C11.6.1]]
>
> **(b) $O(g\lambda)$ $2\to3$**：
> - $3+4=7=5+2I$ ⇒ $I=1$，internal line 必须连两个 vertices（否则 self-loop ⇒ disconnected/tadpole）
> - Cubic vertex 带 2 个 externals，quartic 带 3 个：选 cubic 上的 2 个，$\binom52=10$
> - 分类：$\{p_A,p_B\}$ 1；一进一出 $2\cdot3=6$；两出 $\binom32=3$ — [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-2|Example §C11.6.2]]
>
> **(c) $\phi^4$ at $O(\lambda^2)$**：$8=4+2I$ ⇒ $I=2$，$L=1$；$e_1+e_2=4$（$e_v$ = vertex $v$ 上的 particles）
> - $(4,0)$：另一个 vertex 自成 figure-eight ⇒ vacuum bubble
> - $(3,1)$：loop 挂在单个 particle 的 leg 上 ⇒ 不是 amputated
> - $(2,2)$ 每个 vertex 一个 self-loop ⇒ 两块（forward 或 $\delta^4(p_A+p_B)=0$）
> - $(2,2)$ 两条 lines 都连两 vertices ⇒ 三个 bubbles（partner of $p_A$），$S=2$ — [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^ex-c11-5-1|Example §C11.5.1]]
>
> **(d) 为什么 $\phi_1\phi_1\to\phi_2\phi_2$ 没有 $s$-channel**：
> - 每个 vertex $\phi_1\phi_2\phi_3$ 只有一条 $\phi_1$ leg
> - $s$-channel 要求 $p_A,p_B$（两个 $\phi_1$）在同一 vertex ⇒ 不可能
> - $t$：$p_A$ 与 $p_1$（$\phi_1$、$\phi_2$），剩下 $\phi_3$ legs 组成 internal line ✓；$u$ 同理 — [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]]
>
> **(e) 为什么 $e^+e^-\to\gamma\gamma$ 没有 $s$-channel**：
> - $s$-channel 要 $e^-,e^+$ 在一个 vertex（$-ie\gamma^\mu$ 的 $\psi$、$\bar\psi$ legs），剩下的 photon leg 连到另一个 vertex
> - 另一个 vertex 要同时容纳两个 outgoing photons 和一条 photon line：需要 $\gamma\gamma\gamma$ vertex，QED 没有
> - 只剩 fermion line 从 $e^-$ 走到 $e^+$、两个 photons 分别挂在两端：photon at the $u(p)$ end 为 $p'$ 或 $k'$ ⇒ $t$、$u$ — [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-2|Theorem §C13.25.2]]

> [!example] HW 实例
>
> ![[ph-qft-c6-17-1.svg|520]]
> *HW8 P2：上排是 $2\to2$ 在 $O(g^2,\lambda)$ 的 $s$、$t$、$u$ 与 contact；下排是 $2\to3$ 在 $O(g\lambda)$ 的三类（cubic vertex 橙，quartic 蓝）：(I) $p_A,p_B$ 在 cubic vertex，1 个；(II) 一进一出，$2\cdot3=6$ 个；(III) 两出，3 个；共 10 个。*
>
> - **HW8 P2(a)**（$\mathcal L=\frac12(\partial\phi)^2-\frac{m^2}2\phi^2-\frac g{3!}\phi^3-\frac\lambda{4!}\phi^4$）：$O(g^2)$ 两个 cubic vertices = 6 legs，4 个给 externals ⇒ 恰一条 internal line；
>   - 3 externals 在一个 vertex 会让另一个 self-contract ⇒ disconnected；
>   - 按 "哪个 particle 与 $p_A$ 共享 vertex"：$p_B$、$p_1$、$p_2$ ⇒ $s,t,u$；
>   - $O(\lambda)$ 一个 contact；共 4 diagrams（hw8_user l. 554–598）。
> - **HW8 P2(b)**：one cubic + one quartic = 7 legs，5 external ⇒ 一条 internal line 连两 vertices；cubic 带 2、quartic 带 3；$\binom52=10=1+6+3$（l. 601–638）。
>
> ![[ph-qft-c6b-3-3.svg|520]]
> *HW9 P2(a) 的 $O(\lambda^2)$ four-point diagrams：(a)–(c) $s$、$t$、$u$ bubbles，connected、amputated，$S=2$；(d) contact × vacuum bubble 与 (e) 两条直通 lines 上各挂一个 loop：not connected；(f) loop 挂在 leg $A$ 上：被 amputate。*
>
> - **HW9 P2(a)**（$-\frac{\lambda}{24}\phi^4$，four-point through $O(\lambda^2)$）：$O(\lambda^0)$ disconnected 排除；$O(\lambda)$ 一个 contact；
>   - $O(\lambda^2)$：8 legs、4 external ⇒ 两条 internal lines；
>   - 排除 3 externals 在一个 vertex（external-leg self-energy，amputated）、4 在一个 vertex（vacuum bubble）、2+2 带 self-contractions（disconnected）⇒ 每个 vertex 2 个 externals、两条 lines 都在两 vertices 之间；
>   - $p_1$ 的 partner $p_2$/$p_3$/$p_4$ ⇒ $s,t,u$ 三个 bubbles（hw9_user l. 468–544）。
>
> ![[ph-qft-c6c-6-1.svg|520]]
> *HW9 P3(a)：$\phi_1\phi_1\to\phi_2\phi_2$ 在 $O(g^2)$（绿 $\phi_1$，蓝 $\phi_2$，红 $\phi_3$，vertex $-ig$）：$t$（$p_A,p_1$ 同 vertex）与 $u$（$p_A,p_2$）。右：$t$ 的 vertices 展开，每个 vertex 每种 field 一条 leg，所以两个 $\phi_1$ 不能在同一个 vertex：没有 $s$-channel。*
>
> - **HW9 P3(a)**（$-g\phi_1\phi_2\phi_3$，$\phi_1\phi_1\to\phi_2\phi_2$ at $O(g^2)$）：每个 vertex 每种 field 一条 leg；
>   - 两个 $\phi_1$、两个 $\phi_2$ externals 用完所有 $\phi_1,\phi_2$ legs，每个 vertex 一个；
>   - $\phi_3$ legs 成 internal line；
>   - 与 $p_A$ 共 vertex 的 $\phi_2$ 是 $p_1$（$t$）或 $p_2$（$u$）⇒ 2 diagrams，**no $s$-channel**（l. 647–698）。
>
> ![[ph-qft-c6d-5-1.svg|480]]
> *HW9 P4(a)：Yukawa $f(p)f(k)\to f(p')f(k')$ 在 $O(g^2)$ 的 $t$-channel（$p\to p'$，scalar momentum $p-p'$）与 $u$-channel（$p\to k'$，$p-k'$）；两者的 relative sign 是 $-$（→ D2）。*
>
> - **HW9 P4(a) 第一步**（Yukawa $ff\to ff$）：$O(g)$ 无贡献；$O(g^2)$ 每个 vertex 一个 incoming、一个 outgoing fermion，$\phi$ legs 成 internal line ⇒ $t$（$p_A,p_1$ 同 vertex）和 $u$（$p_A,p_2$）（hw9_user l. 803）。
> - **HW10 P1(c)**：$O(\lambda)$ 的两类：first-order $\pi^4$ contact 与 second-order $(\lambda v)^2$ 的 $\sigma$ exchange；四个 pions 分成两对的每种方式一张 exchange diagram（$s,t,u$）（hw10_user l. 540–577）。
>
> ![[ph-qft-c8b-12-1.svg|520]]
> *HW11 P2(a)，Møller $e^-(p)e^-(k)\to e^-(p')e^-(k')$：$t$-channel（photon momentum $p-p'$）与 $u$-channel（$p-k'$）；lines 端点的 $\lambda,\mu,\lambda',\mu'$ 是同一题 helicity 部分的 labels（→ D5）。*
>
> - **HW11 P2(a)**（Møller）：$t$-channel（$p\to p'$，$k\to k'$，$q=p-p'$）与 $u$-channel（$p\to k'$，$k\to p'$，$q=p-k'$）（hw11_user l. 597–640）。
>
> ![[ph-qft-c8a-18-1.svg|520]]
> *HW12 P2(a)，Bhabha $e^-(p)e^+(k)\to e^-(p')e^+(k')$：$s$-channel（annihilation，photon momentum $p+k$）与 $t$-channel（scattering，$p-p'$）；positron line 上 fermion-flow arrow 与 momentum 方向相反。*
>
> - **HW12 P2(a)**（Bhabha $e^-(p)e^+(k)\to e^-(p')e^+(k')$）：$s$-channel（annihilation，$q=p+k$）与 $t$-channel（scattering，$q=p-p'$）；无 $u$-channel（outgoing $e^-$ 不能来自 $e^+$ line）（hw12_user l. 319–452）。
>
> ![[ph-qft-c6c-12-2.svg|520]]
> *HW12 P3(e)，heavy-scalar model 的 tree diagrams（蓝 = external $A$ 或 $B$，红 = $C$ propagator，vertex $-2ig$）：$XX\to XX$（$X=A$ 或 $B$）三个 channels；$BB\to AA$ 只有 $s$；$AB\to AB$ 只有 $t$（labels $1+2\to3+4$，$p_3$ 是 $A$）。*
>
> - **HW12 P3(e)**（heavy-scalar model）：每个 tree 是两个 cubic vertices 由一条 $C$ line 连接，
>   - 只有 $AA$ 或 $BB$ pair 能在一个 vertex；
>   - $AA\to AA$、$BB\to BB$：$s,t,u$；$BB\to AA$：$s$；$AB\to AB$：$t$（labels $1+2\to3+4$，$t=(p_1-p_3)^2$）（l. 893–953）。
>   - Amplitudes、heavy limit → D1、E4。
>
> ![[ph-qft-c8a-24-1.svg|520]]
> *HW13 P3(a)，$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$：fermion line 从 electron 走到 positron，两个 photons 各挂一端；$t$（internal electron $p-p'$）与 $u$（$p-k'$）；QED 没有 $\gamma\gamma\gamma$ vertex，所以没有 $s$-channel。*
>
> - **HW13 P3(a)**（$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$）：fermion line 从 electron 走到 positron，每个 vertex 发一个 photon；
>   - 哪个 photon 挂在 electron 端：$t$（internal $p-p'$）或 $u$（internal $p-k'$）；
>   - 无 $s$-channel（no $\gamma\gamma\gamma$ vertex）（hw13 l. 708–756）。

> [!caution] 易错点
> - External particles 有 labels：$s,t,u$ 是三个不同的 diagrams；交换两个 identical vertices 不是新 diagram。
> - $O(\lambda^2)$ four-point：external leg 上挂 tadpole 或 bubble 的 diagram 被 amputate，不画；$O(\lambda)$ contact 没有 internal line，所以这个 order 没有 "tadpole on an internal line"。
> - $2\to3$ at $O(g\lambda)$：别漏掉 6 个 in–out diagram；$O(g^3)$ 在 $\lambda\sim g^2/m^2$ 时同大小，但是另一个 order。
> - Channel 依赖 labels：HW12 P3 的 $AB\to AB$ 若把 $p_4$ 设为 $A$，就变成 $u$-channel；先写清 labels。
> - Fermions：antifermion 的 momentum 逆 arrow；Bhabha 没有 $u$、Møller 没有 $s$；diagram 只差 photons 的连接方式（Compton、$e^+e^-\to\gamma\gamma$）的 relative sign 是 $+$（→ D2）。
> - 不同 labels：Bhabha、$e^+e^-\to\gamma\gamma$ 用 $e^-(p)e^+(k)\to\dots$，不是 PS 的 $p,p'\to k,k'$；channel 名按 "partner of the first incoming" 重算。

> [!remark] 自检
> - Leg count：$\sum r_v=n_{\rm ext}+2I$，$I$ 为非负整数；tree 的 $I=V-1$。
> - 每种 partition 一个 diagram；identical final particles ⇒ $t\leftrightarrow u$ symmetric 的一对 diagrams。
> - Channel 的 internal line 必须是一个存在的 field（例如 heavy-scalar model 的 $C$；Bhabha 的 photon）。
> - 计数检查：$\binom52=10=1+6+3$；$O(g^2,\lambda)$ $2\to2$：$3+1=4$。

> [!abstract] PS 对照
> - §4.6：first-order $2\to2$ terms (4.91)–(4.98)；"only fully connected diagrams contribute" (4.101)–(4.102) p. 111；amputation、rules for $i\mathcal M$ (4.103)–(4.104) pp. 114–115。
> - Yukawa diagrams p. 118；QED rules p. 123；channels/Mandelstam pp. 156–158；Compton 两个 diagrams (5.74) p. 159；$e^+e^-\to\gamma\gamma$ (5.105) p. 168（PS labels $p_1,p_2\to k_1,k_2$）。
> - PS 没有 "vertex content decides channels" 的一般陈述（course：HW9 P3 的推理，vault Thm §C11.6.6）。

## D. Amplitudes

本 cluster 的共同约定（每个 block 仍在首次使用时重新定义 symbols）：
- $g=\mathrm{diag}(+,-,-,-)$，$\hbar=c=1$；
- relativistic normalization $|\mathbf p\rangle=\sqrt{2E_{\mathbf p}}\,a^\dagger_{\mathbf p}|0\rangle$；
- $\langle f|iT|i\rangle=(2\pi)^4\delta^4(\sum p_{\rm in}-\sum p_{\rm out})\cdot i\mathcal M$；
- scalar propagator $\frac{i}{q^2-m^2+i\epsilon}$，Dirac propagator $\frac{i(\slashed q+m)}{q^2-m^2+i\epsilon}$（$q$ 沿 arrow），photon propagator（Feynman gauge）$\frac{-ig_{\mu\nu}}{q^2+i\epsilon}$；
- Yukawa vertex $-ig$，QED vertex $-ie\gamma^\mu$；
- 两 fermion 态的 bra = ket 的 Hermitian conjugate（$|p,k\rangle\propto a^\dagger_pa^\dagger_k|0\rangle$，$\langle p',k'|\propto\langle0|a_{k'}a_{p'}$），引用 HW11 时注明它用的 bra。

公式后的链接指向 vault 出处。

---

### D1 Diagram → iℳ (scalars, Yukawa)
*覆盖：Lectures 15–17 · HW9 P3, P4(a), HW10 P1(a)(c)(d), HW12 P3(e) · PS pp. 95, 110–120 · ★*

> [!principle] 这块解决什么题
> - "Give $\mathcal M$ at tree level for $AB\to12$" in a scalar theory（HW9 P3(b)：$\phi_1\phi_1\to\phi_2\phi_2$；HW12 P3(e)：$AA\to AA$, $BB\to AA$, $AB\to AB$；HW10 P1(c)：$\pi\pi\to\pi\pi$）。
> - "Which diagrams contribute? Why no $s$-channel?"（channel 由 vertex content 决定；enumeration 本身 → C5）。
> - "Give the amplitude for $ff\to ff$ in Yukawa theory"（HW9 P4(a)）：spinor chain 的写法在这里，relative sign 在 D2。
> - Light versions："$\mathcal M(AB\to AB)$ at tree level" → $\frac{-4g^2}{t-M^2}$；"$\pi\pi$ amplitude at threshold" → 0；"contact amplitude of the $O(N)$ model" → $V^{ijkl}$；"$(-ig)^2\frac{i}{x-m^2}=?$"。

> [!definition] 概念
> - **Invariant amplitude $\mathcal M$.** $S=\mathbb 1+iT$；在 relativistically normalized 的 free states 之间，$\langle f|iT|i\rangle=(2\pi)^4\delta^4(\sum p_{\rm in}-\sum p_{\rm out})\,i\mathcal M$。$\mathcal M$ 是把 overall momentum-conservation delta 剥掉之后剩下的数；对 $2\to2$ 它是 dimensionless（4D）。题目说 "give $\mathcal M$" 时，最后一步是从 $i\mathcal M$ 除掉 $i$。[[§C10.1 The S-Matrix and the Invariant Amplitude#^def-c10-1-3|Def. §C10.1.3]], [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-5|Theorem §C10.1.5]]
> - **Diagram = contraction pattern 的 picture。** Dyson series 的 order-$n$ 项 $\frac{(-i)^n}{n!}\int T\{\mathcal H_I\cdots\mathcal H_I\}$ 在 free states 之间做 Wick contraction（→ C2）；每个 full contraction 对应一个 diagram。
>   - external line = field 与 external particle 的 contraction（scalar 给 $e^{\mp ip\cdot x}$，到 momentum space 变成因子 $1$），internal line = 两个 field 的 contraction = propagator，vertex 上的 $\int d^4x$ 给 momentum conservation。[[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-2|Theorem §C11.6.2]], [[§C11.2 Contractions with External Particles#^lem-c11-2-2|Lemma §C11.2.2]]
> - **Tree diagram, $S=1$.** 没有 loop 的 diagram 中每个 internal momentum 都被 conservation 固定，不需要 $\int d^4\ell$；$\frac1{n!}$ 被 $n!$ 种 vertex relabelling 抵消，tree diagram 的 symmetry factor 恒为 $1$（symmetry factor 本身 → C3）。[[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-2|Theorem §C11.5.2]], [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-6|Theorem §C11.5.6]]
> - **Internal line 是 off shell 的。** internal momentum $q$ 由 conservation 决定，一般 $q^2\neq m^2$（virtual particle）；所以 propagator 的 denominator 不为零。
>   - 物理区域里 denominator 不会为零时可以去掉 $i\epsilon$：masses equal in pairs（$m_A=m_B$，$m_1=m_2$）时 $t,u\le0$，所以 massive exchange 的 $t$/$u$-channel denominator $<0$；$s$-channel 则要 $s\neq m^2$。[[§C13.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^def-c13-6-2|Def. §C13.6.2]], [[§C13.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^pr-c13-6-4|Principle §C13.6.4]], [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-8|Theorem §C10.4.8]]
> - **Channel.** $2\to2$、两个 cubic vertices、一条 internal line：每个 vertex 带两个 external particles；$p_A$ 的 partner 是 $p_B$ / $p_1$ / $p_2$ 分别叫 $s$ / $t$ / $u$-channel，internal momentum $p_A+p_B$ / $p_A-p_1$ / $p_A-p_2$。
>   - 某个 channel 存在当且仅当有一个 vertex 的 legs 恰好是那一对 particle 的种类：**vertex content 决定 channel，先于任何计算**。
>   - （$s,t,u$ 的定义与 $s+t+u=\sum m_i^2$ → E1。）[[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]], [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-2|Def. §C13.14.2]]
>
> ![[ph-qft-c6b-3-2.svg|540]]
> *cubic–quartic theory 中 $\phi\phi\to\phi\phi$ 的四个 tree diagrams：$s$、$t$、$u$ 三个 channel（orange 箭头 = internal momentum $p_A+p_B$、$p_A-p_1$、$p_A-p_2$）与 contact diagram，每个 diagram 下面是它的值；cubic vertices orange，quartic vertex blue，每个 $S=1$。*
>
> - **Fermion line = spinor chain。** Yukawa / QED 里每个 vertex 一个 arrow 进、一个 arrow 出，所以 fermion line 要么 open 要么 closed。open line **逆着 arrow** 写：从 arrow 的 head（$\bar u$ 或 $\bar v$，一个 row）开始，经过 vertex matrices 与 internal propagators，到 arrow 的 tail（$u$ 或 $v$，一个 column）结束，整体是一个数。closed line 是 $-\mathrm{tr}$。（external factor 的选择与 sign → D2。）[[§C12.2 Contractions with External Fermions#^thm-c12-2-4|Theorem §C12.2.4]], [[§C12.4 First Order#^thm-c12-4-6|Theorem §C12.4.6]]
> - **Bosons 之间的 diagrams 用 $+$ 相加。** scalar operators 互相 commute，contraction 不产生 sign；identical final bosons 必须同时有 $t$ 与 $u$（Bose symmetry）。fermion diagrams 的 relative sign → D2。[[§C12.5 Second Order#^thm-c12-5-4|Theorem §C12.5.4]]

> [!theorem] 公式
> - Tree-level Feynman rules for $i\mathcal M$：external scalar $1$；vertex：$\mathcal L_{\rm int}\ni-g_t\prod_k\phi_k^{m_{t,k}}$ 给 $-ig_t\prod_km_{t,k}!$；internal line $\frac{i}{q^2-m_j^2+i\epsilon}$，$m_j$ = **exchanged** field 的 mass；$S=1$；剥掉 $(2\pi)^4\delta^4$。[[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-2|Theorem §C11.6.2]], [[§C9.14 Feynman Rules for Polynomial Interactions#^thm-c9-14-2|Theorem §C9.14.2]]
> - Vertex 一般规则（home → C4）：$V=i\,\frac{\partial^n\mathcal L_{\rm int}}{\partial\Phi_{a_1}\cdots\partial\Phi_{a_n}}\Big|_{\Phi=0}$。本 block 用到的值：$-\frac g{3!}\phi^3\to-ig$；$-\frac\lambda{4!}\phi^4\to-i\lambda$；$-g\phi_1\phi_2\phi_3\to-ig$；$-g\phi_C(\phi_A^2+\phi_B^2)$：$V_{AAC}=V_{BBC}=-2ig$；$-\frac\lambda4(\Phi\cdot\Phi)^2$：$V^{ijkl}=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$；broken phase $\pi^i\pi^j\sigma$：$-2i\lambda v\delta^{ij}$；Yukawa $-g\bar\psi\psi\phi\to-ig\,\mathbb 1$。[[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-1|Theorem §C11.11.1]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-3|Theorem §C11.8.3]], [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5|Theorem §C11.9.5]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-6|Theorem §C11.12.6]], [[§C12.1 Yukawa Theory#^thm-c12-1-3|Theorem §C12.1.3]]
> - Yukawa rules：vertex $-ig$；scalar line $\frac{i}{q^2-m_\phi^2+i\epsilon}$；fermion line $\frac{i(\slashed q+m)}{q^2-m^2+i\epsilon}$（$q$ 沿 arrow）；external $u$ / $\bar u$（fermion in / out），$\bar v$ / $v$（antifermion in / out）；closed loop $(-1)\,\mathrm{tr}$；$S=1$；每个 diagram 带 contraction sign。[[§C12.6 Momentum-Space Feynman Rules#^thm-c12-6-2|Theorem §C12.6.2]]
> - $g\phi^3+\lambda\phi^4$（cubic–quartic）$2\to2$：$i\mathcal M=-ig^2\Bigl[\frac1{s-m^2}+\frac1{t-m^2}+\frac1{u-m^2}\Bigr]-i\lambda$。[[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]]
> - $\phi_1(p_A)\phi_1(p_B)\to\phi_2(p_1)\phi_2(p_2)$ in $-g\phi_1\phi_2\phi_3$：$\mathcal M=-g^2\Bigl[\frac1{t-m_3^2}+\frac1{u-m_3^2}\Bigr]$，$t=(p_A-p_1)^2$，$u=(p_A-p_2)^2$；无 $s$-channel。[[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3|Example §C11.6.3]], [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|Theorem §C11.6.6]]
> - Heavy scalar model（$-\frac12M^2\phi_C^2-g\phi_C(\phi_A^2+\phi_B^2)$）：每个 channel $\mathcal M_{\rm ch}=\frac{-4g^2}{q^2-M^2}$；$AA\to AA$、$BB\to BB$：$s,t,u$；$BB\to AA$：只有 $s$；$AB\to AB$：只有 $t$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|Theorem §C11.12.7]]
> - $O(N)$ model lowest order：$i\mathcal M(\Phi^i\Phi^j\to\Phi^k\Phi^l)=V^{ijkl}$：$\Phi^1\Phi^2\to\Phi^1\Phi^2$ 与 $\Phi^1\Phi^1\to\Phi^2\Phi^2$ 都是 $-2i\lambda$，$\Phi^1\Phi^1\to\Phi^1\Phi^1$ 是 $-6i\lambda$。[[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^ex-c11-8-2|Example §C11.8.2]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-5|Theorem §C11.8.5]]
> - Broken phase（$m^2=-\mu^2<0$，vacuum value $v=\mu/\sqrt\lambda$，$\Phi=(\pi^1,\dots,\pi^{N-1},v+\sigma)$）$\pi^i\pi^j\to\pi^k\pi^l$（$\lambda v^2=\mu^2$ 算作 $O(1)$）：$$i\mathcal M=-2i\lambda(\Delta_s+\Delta_t+\Delta_u)+(-2i\lambda v)^2\Bigl[\frac{i\Delta_s}{s-m_\sigma^2}+\frac{i\Delta_t}{t-m_\sigma^2}+\frac{i\Delta_u}{u-m_\sigma^2}\Bigr]$$$\Delta_s=\delta^{ij}\delta^{kl}$，$\Delta_t=\delta^{ik}\delta^{jl}$，$\Delta_u=\delta^{il}\delta^{jk}$，$m_\sigma^2=2\mu^2$（SSB 本身 → C4）。[[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-6|Theorem §C11.9.6]]
> - Yukawa $f(p)f(k)\to f(p')f(k')$（course bra）：$$i\mathcal M=(-ig)^2\Bigl[\bar u(p')u(p)\frac{i}{(p-p')^2-m_\phi^2}\bar u(k')u(k)-\bar u(k')u(p)\frac{i}{(p-k')^2-m_\phi^2}\bar u(p')u(k)\Bigr]$$[[§C12.5 Second Order#^ex-c12-5-2|Example §C12.5.2]]
> - ★ Yukawa $f(p_1)\bar f(p_2)\to f(q_1)\bar f(q_2)$：$$i\mathcal M=(-ig)^2\Bigl[\bar u(q_1)v(q_2)\frac{i}{s-m_\phi^2}\bar v(p_2)u(p_1)-\bar v(p_2)v(q_2)\frac{i}{t-m_\phi^2}\bar u(q_1)u(p_1)\Bigr]$$$s=(p_1+p_2)^2$，$t=(p_1-q_1)^2$。[[§C12.5 Second Order#^ex-c12-5-1|★ Example §C12.5.1]]
> - ★ Yukawa $f(p_1)\bar f(p_2)\to\phi(k_1)\phi(k_2)$：$$i\mathcal M=(-ig)^2\,\bar v(p_2)\Bigl[\frac{i(\slashed p_1-\slashed k_1+m)}{(p_1-k_1)^2-m^2}+\frac{i(\slashed p_1-\slashed k_2+m)}{(p_1-k_2)^2-m^2}\Bigr]u(p_1)$$（relative $+$）。[[§C12.5 Second Order#^ex-c12-5-3|★ Example §C12.5.3]]

> [!model] 步骤
>
> ![[ph-qft-rev-d1-1.svg|560]]
> *从 $\mathcal L_{\rm int}$ 到 observable 的整条链，每一步标出负责的 review block；orange 两格（$i\mathcal M$ 与 $|\mathcal M|^2$）是 cluster D 的内容，之前的 vertex rules 与 diagram enumeration 在 C4、C5，之后的 kinematics 与 $\sigma$、$\Gamma$ 在 E。*
>
> 1. 写出 $\mathcal L_{\rm int}$，读出全部 vertex factors（→ C4）与每个 field 的 propagator（mass = 该 field 的 mass）。
> 2. 用 vertex content 列出 lowest order 的所有 diagrams：$2\to2$ 两个 cubic vertex → 检查 $s,t,u$ 哪些存在；有 quartic vertex 再加 contact diagram（→ C5）。
> 3. 每个 exchange diagram：$i\mathcal M_{\rm ch}=V_1V_2\,\frac{i}{q^2-m^2}$，$q^2=s,t$ 或 $u$；contact：$i\mathcal M=V_4$；multiplet 的 index structure 按 channel 写（$\Delta_s,\Delta_t,\Delta_u$）。
> 4. External scalar 因子 $1$；有 fermion 时每条 line 逆 arrow 写成 $\bar w\cdots w$（$w\in\{u,v\}$），中间插 vertex matrix 与 $\frac{i(\slashed q+m)}{q^2-m^2}$。
> 5. Diagram 相加：bosons 之间 $+$；fermion diagrams 用 D2 的 sign。
> 6. 能去 $i\epsilon$ 就去（denominator 在 physical region 不为零），从 $i\mathcal M$ 读出 $\mathcal M$；用 $s,t,u$ 写结果（→ E1）。
> 7. 检查：Bose symmetry、threshold / low-energy limit（→ E4）、dimension（$2\to2$ 的 $\mathcal M$ dimensionless）。

> [!derivation] 推导
> **Unlock（每个 exchange diagram 都用）：**
> $(-ig)^2\cdot\frac{i}{x-m^2}=(-g^2)\cdot\frac{i}{x-m^2}=\frac{-ig^2}{x-m^2}$，所以 $\mathcal M_{\rm ch}=\frac{-g^2}{x-m^2}$。[[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|Theorem §C11.6.4]]
>
> **$\phi_1\phi_1\to\phi_2\phi_2$（HW9 P3 的 route）：**
> - $$\langle p_1p_2|iT|p_Ap_B\rangle=\frac{(-ig)^2}{2!}\int d^4z_1d^4z_2\,\langle p_1p_2|T\{(\phi_1\phi_2\phi_3)_{z_1}(\phi_1\phi_2\phi_3)_{z_2}\}|p_Ap_B\rangle$$（second order）
> - 每个 vertex 恰好一条 $\phi_1$ leg ⇒ 两个 incoming $\phi_1$ 不能在同一 vertex（无 $s$）；$p_A$ 与 $p_1$ 同 vertex（$t$）或与 $p_2$ 同 vertex（$u$）
> - $\phi_3\phi_3$ contraction 给 $D_F^{(3)}$；$\frac1{2!}$ 与 $z_1\leftrightarrow z_2$ 抵消（coefficient 1）
> - vertex integrals 固定 $q=p_A-p_1$ 或 $p_A-p_2$ ⇒ $i\mathcal M=(-ig)^2\bigl[\frac{i}{t-m_3^2}+\frac{i}{u-m_3^2}\bigr]$ ⇒ $\mathcal M=-g^2\bigl[\frac1{t-m_3^2}+\frac1{u-m_3^2}\bigr]$。[[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3|Example §C11.6.3]]
>
> **Heavy scalar，每个 channel（HW12 P3(e)）：**
> $i\mathcal M_{\rm ch}=(-2ig)^2\frac{i}{q^2-M^2}=\frac{-4ig^2}{q^2-M^2}$（$V_{AAC}=-2ig$：$\partial^2(\phi_A^2)/\partial\phi_A^2=2$）
> $$\Rightarrow\mathcal M_{\rm ch}=\frac{-4g^2}{q^2-M^2}=\frac{4g^2}{M^2}\bigl(1+\frac{q^2}{M^2}+\cdots\bigr)$$（$|q^2|\ll M^2$；low-energy limit 与 EFT matching → E4）。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|Theorem §C11.12.7]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|Theorem §C11.12.8]]
>
> **$\pi\pi\to\pi\pi$ 在 threshold 为零（HW10 P1(c)）：**
> - massless pions，所有 $p_i\to0$ ⇒ $s=t=u=0$
> - 每个 exchange 项：$$(-2i\lambda v)^2\frac{i}{0-2\mu^2}=(-4\lambda^2v^2)\cdot\frac{-i}{2\mu^2}=2i\lambda\frac{\lambda v^2}{\mu^2}=2i\lambda$$（用 $\lambda v^2=\mu^2$）
> - 三个 channel 共 $2i\lambda(\Delta_s+\Delta_t+\Delta_u)$，与 contact $-2i\lambda(\Delta_s+\Delta_t+\Delta_u)$ 相消 ⇒ $\mathcal M=0$
> - $N=2$（所有 $\Delta=1$）expand $\frac1{x-2\mu^2}=-\frac1{2\mu^2}(1+\frac x{2\mu^2}+\cdots)$：first-order 项 $\frac{i\lambda}{\mu^2}(s+t+u)=0$（massless on shell）。[[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7|Theorem §C11.9.7]], [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-8|Theorem §C11.9.8]]
>
> **Yukawa $ff\to ff$（vault 的 route，course bra）：**
> - 四个 external fermions ⇒ 四个 fermion fields ⇒ second order；两个 $\phi$ 互相 contract 成 $D_F(x-y)$
> - 两个 $\psi$ 吸收 incoming（各给 $u$），两个 $\bar\psi$ 发射 outgoing（各给 $\bar u$）；四种 assignment，$x\leftrightarrow y$ 两两相同 ⇒ $\frac1{2!}$ 抵消，剩 $t$（$p\to p'$ 同 vertex）与 $u$（$p\to k'$ 同 vertex）
> - sign：$t$ 为 $+$，$u$ 为 $-$（counting → D2）
> - 每个 vertex 把 incoming 与 outgoing 的 spinor 收成 $\bar u u$；vertex integral 给 $q=p-p'$ 或 $p-k'$ ⇒ 上面的公式。[[§C12.5 Second Order#^ex-c12-5-2|Example §C12.5.2]]

> [!example] HW 实例
>
> ![[ph-qft-c6c-6-1.svg|500]]
> *HW9 P3：$-g\phi_1\phi_2\phi_3$ 中 $\phi_1(p_A)\phi_1(p_B)\to\phi_2(p_1)\phi_2(p_2)$ 的 $t$、$u$ 两个 diagrams（green $\phi_1$，blue $\phi_2$，red dashed $\phi_3$ exchange）；右图把 $t$-diagram 的 vertices 拆开：每个 vertex 每种 field 恰好一条 leg，所以两个 $\phi_1$ 不能在同一 vertex，没有 $s$-channel。*
>
> - **HW9 P3(a)(b)**（$-g\phi_1\phi_2\phi_3$，$\phi_1\phi_1\to\phi_2\phi_2$）：用 vertex content 论证只有 $t$、$u$；用 contraction 写 second-order matrix element，coefficient $|G|=2!$，$S=1$；
>   - 结果 $\mathcal M=-g^2\Bigl[\frac1{(p_A-p_1)^2-m_3^2}+\frac1{(p_A-p_2)^2-m_3^2}\Bigr]$；
>   - CM 中 $E_A=E_1$ ⇒ $t,u=-|\Delta\mathbf p|^2\le0$，故去掉 $i\epsilon$。
>
> ![[ph-qft-c6d-5-1.svg|440]]
> *Yukawa $f(p)f(k)\to f(p')f(k')$ 的两个 diagrams（vault 的 labels；HW9 的 $p_A,p_B\to p_1,p_2$ 对应 $p,k\to p',k'$）：$t$（$p\to p'$ 同 vertex）为 $+$，$u$（$p\to k'$ 同 vertex）为 $-$；crossing 的计数 → D2。*
>
> - **HW9 P4(a)**（Yukawa $ff\to ff$，labels $p_Ap_B\to p_1p_2$，bra $\langle0|a_{p_2}a_{p_1}$）：结果 $$i\mathcal M=(-ig)^2\Bigl[\frac{i}{(p_A-p_1)^2-m_\phi^2}\bar u(p_1)u(p_A)\bar u(p_2)u(p_B)-\frac{i}{(p_A-p_2)^2-m_\phi^2}\bar u(p_2)u(p_A)\bar u(p_1)u(p_B)\Bigr]$$sign counting（6 与 5 次交换）见 D2。（(b)–(d) 不在此处。）
>
> ![[ph-qft-c6c-8-1.svg|480]]
> *HW10 P1(a)：$O(N)$ model 的 lowest order 只有一个 contact diagram，$i\mathcal M=V^{ijkl}$（green $\Phi^1$，blue $\Phi^2$）；三种 index 组合分别只留下 $\delta^{ik}\delta^{jl}$、只留下 $\delta^{ij}\delta^{kl}$、三项全留，给 $-2i\lambda$、$-2i\lambda$、$-6i\lambda$。*
>
> - **HW10 P1(a)**（$O(N)$，statement 的 quartic 是 $\frac\lambda4(\Phi\cdot\Phi)^2$，不是 $\frac\lambda{4!}$）：user 用 contraction 计数得 $V^{ijkl}=-2i\lambda(\delta^{ij}\delta^{kl}+\delta^{ik}\delta^{jl}+\delta^{il}\delta^{jk})$，cross term 带 $2\times\frac\lambda4$；lowest order $i\mathcal M=V^{ijkl}$：$(1,2\to1,2)$ 与 $(1,1\to2,2)$ 为 $-2i\lambda$，$(1,1\to1,1)$ 为 $-6i\lambda$（cross sections → E3）。
>
> ![[ph-qft-c6c-9-3.svg|580]]
> *HW10 P1(c)：broken phase 中 $\pi^i(p_1)\pi^j(p_2)\to\pi^k(p_3)\pi^l(p_4)$ 的四个 diagrams：$\sigma$ exchange 的 $s$、$t$、$u$ channel（每个 cubic vertex $-2i\lambda v\,\delta$）与 four-pion contact；threshold 处三个 exchange 之和正好抵消 contact。*
>
> - **HW10 P1(c)**（broken phase，$\lambda v^2=\mu^2$ 计为 $O(1)$）：contact + 三个 $\sigma$-exchange，每个 exchange 的 coefficient $\frac{(-i)^2}{2!}(\lambda v)^2\cdot8=(-2i\lambda v)^2$；总 amplitude 如上；threshold 为零；$N=2$ first order $\frac{i\lambda}{\mu^2}(s+t+u)=0$。
> - **HW10 P1(d)**（显式 breaking $+a\Phi^N$）：同一 amplitude，$m_\pi^2=a/v$、$m_\sigma^2=2\mu^2+3a/v$，threshold $i\mathcal M\simeq\frac{i\lambda a}{v\mu^2}(3\Delta_s-\Delta_t-\Delta_u)+O(a^2)$。[[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-5|Theorem §C11.10.5]]
>
> ![[ph-qft-c6c-12-2.svg|500]]
> *HW12 P3(e)（labels $1+2\to3+4$）：$AA\to AA$、$BB\to BB$ 三个 channel 都有，$BB\to AA$ 只有 $s$，$AB\to AB$ 只有 $t$；blue = external $A$ 或 $B$，red dashed = $C$ propagator，vertex $-2ig$。*
>
> - **HW12 P3(e)**（labels $1+2\to3+4$，$t=(p_1-p_3)^2$）：每个 tree 是两个 cubic vertex + 一条 $C$ line；$i\mathcal M_{\rm ch}=(-2ig)^2\frac{i}{q^2-M^2}$；$M^2\gg|s|,|t|,|u|$：$\mathcal M_{AA\to AA}=\mathcal M_{BB\to BB}\simeq\frac{12g^2}{M^2}$，$\mathcal M_{BB\to AA}\simeq\mathcal M_{AB\to AB}\simeq\frac{4g^2}{M^2}$。[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|Theorem §C11.12.8]]

> [!caution] 易错点
> - propagator 的 mass 是 **exchanged** field 的 mass（HW9 P3 是 $m_3$，HW12 P3 是 $M$）。
> - identical final bosons：$t$ 与 $u$ 都要，且相加用 $+$；identical fermions 才有 relative $-$（D2）。
> - HW 的 normalization 与 course 不同：$\frac\lambda4\phi^4$ 给 $-6i\lambda$；$\mathcal L$ 中的 $+$ 号给 $+i$ vertex；cross term $2\times\frac\lambda4$。
> - "$M^2\gg s,t,u$" 指 magnitudes（$t,u<0$）。
> - masses 不成对相等时 $t,u$ 不一定 $\le0$，不能盲目去 $i\epsilon$。
> - 最后要从 $i\mathcal M$ 中除掉 $i$；$(-ig)^2=-g^2$，不是 $+g^2$。
> - Yukawa vertex 没有 $\frac1{3!}$（三条 leg 种类不同）；Yukawa diagrams 无 symmetry factor。[[§C12.4 First Order#^thm-c12-4-4|Theorem §C12.4.4]], [[§C12.4 First Order#^thm-c12-4-7|Theorem §C12.4.7]]
> - fermion line 不能把不同 line 的 spinors 混成一个 chain；antifermion 的 momentum 逆 arrow（→ D2）。

> [!remark] 自检
> - Bose symmetry：identical final scalars 时 $\mathcal M$ 在 $p_1\leftrightarrow p_2$（$t\leftrightarrow u$）下不变。
> - $s+t+u=\sum m_i^2$（→ E1）；$\pi\pi$ 的 first-order 项正因为 $s+t+u=0$ 而消失。
> - Threshold / low energy：$\frac1{x-M^2}=-\frac1{M^2}(1+\frac x{M^2}+\cdots)$；heavy exchange 给 $+\frac{4g^2}{M^2}>0$（attractive）。
> - Dimension：4D 中 $[g\phi^3]$ 的 $[g]=1$，$\frac{g^2}{x-m^2}$ dimensionless ✓；Yukawa $[g]=0$。
> - NR limit of Yukawa exchange：attractive potential $-\frac{g^2}{4\pi r}e^{-m_\phi r}$（→ E4）。[[§C12.7 The Yukawa Potential#^thm-c12-7-3|Theorem §C12.7.3]]

> [!abstract] PS 对照
> - Momentum-space rules（scalar）p. 95；amputated rules (4.103)–(4.104) pp. 114–115。
> - Fermion Wick / $S_F$ contraction (4.105)–(4.111) pp. 115–116；Yukawa rules p. 118；$ff\to ff$ 与 state ordering (4.118)–(4.120) pp. 117–120。PS 写成 $$-ig^2\Bigl[\frac{\bar u(p')u(p)\,\bar u(k')u(k)}{(p'-p)^2-m_\phi^2}-\frac{\bar u(p')u(k)\,\bar u(k')u(p)}{(p'-k)^2-m_\phi^2}\Bigr]$$与 course 一致（$(p'-k)^2=(p-k')^2$）。
> - Problem 4.3（linear sigma model）p. 127：PS 的 quartic 是 $\frac\lambda4(\Phi^2)^2$，与 HW10 相同，与 course 的 $\frac\lambda{4!}\phi^4$ 不同。
> - PS 的 labels 是 $p,k\to p',k'$；HW9 用 $p_A,p_B\to p_1,p_2$：先按 labels 重写 $t,u$。
>
> ---

### D2 Fermion lines & relative signs
*覆盖：Lectures 17, 19, 21–22 · HW9 P4(a), HW11 P1(f), P2(a), HW12 P2(a), HW13 P2(a), P3(b) · PS (4.118)–(4.120) pp. 117–120, p. 123 · ★*

> [!principle] 这块解决什么题
> - "Write $i\mathcal M$ for $e^+e^-\to\mu^+\mu^-$ / $e^-\mu^-\to e^-\mu^-$ / Bhabha / Møller / Compton / $e^+e^-\to\gamma\gamma$"：选对 external factors（$u,\bar u,v,\bar v$），逆 arrow 写 chain。
> - "… with the correct relative sign" / "be careful about the sign"（HW12 P2(a)）/ "the overall sign may be left ambiguous, the relative sign must be right"（HW13 P3(b)）/ "justify the relative sign"（HW11 P2(a)）。
> - Light versions："Why a relative minus between the $t$- and $u$-channel diagrams of $ff\to ff$?" → 交换两个 identical fermions = odd permutation；"relative sign in $e^+e^-\to\gamma\gamma$ / Compton?" → $+$；"which field contracts with an incoming positron, and what factor?" → $\bar\psi$，$\bar v(k)$；"sign of a closed fermion loop?" → $-1$ 与 trace。

> [!definition] 概念
> - **Fermion-number arrow.** fermion line 上的 arrow 是 fermion number 的流向：从 $\bar\psi$ 端指向 $\psi$ 端。在 vertex 上，$\psi$ 的 leg 是进入的 line，$\bar\psi$ 的 leg 是离开的 line。
>   - particle 的 arrow 与 momentum 同向，antiparticle 的 arrow 与 momentum 反向（incoming positron 的 arrow 指向 diagram 外）。[[§C12.1 Yukawa Theory#^def-c12-1-1|Def. §C12.1.1]]
> - **External factors 从 field 的 mode content 来。** $\psi\sim a\,u\,e^{-ip\cdot x}+b^\dagger v\,e^{ip\cdot x}$：$\psi$ 只能吸收 incoming particle（给 $u$）或产生 outgoing antiparticle（给 $v$）；$\bar\psi\sim b\,\bar v\,e^{-ip\cdot x}+a^\dagger\bar u\,e^{ip\cdot x}$：只能产生 outgoing particle（$\bar u$）或吸收 incoming antiparticle（$\bar v$）。
>   - 这四个 contractions 的值（含 plane wave）是 C2 的内容；momentum space 里剩下 spinor。[[§C12.2 Contractions with External Fermions#^thm-c12-2-1|Theorem §C12.2.1]]
>
> ![[ph-qft-c6d-2-1.svg|480]]
> *四种 external fermion lines（shaded blob = diagram 的其余部分；black arrow = fermion number，orange = momentum）：incoming particle 给 $u$，incoming antiparticle 给 $\bar v$，outgoing particle 给 $\bar u$，outgoing antiparticle 给 $v$。*
>
> - **Line 逆着 arrow 读。** arrow 的 head 处是 $\bar\psi$ 留下的 row（$\bar u$ 或 $\bar v$），tail 处是 $\psi$ 留下的 column（$u$ 或 $v$），中间按 arrow 的逆序排 vertex matrices 和 $\frac{i(\slashed q+m)}{q^2-m^2}$（$q$ 沿 arrow）。所以 open line 只有四种外形 $\bar u\cdots u$、$\bar u\cdots v$、$\bar v\cdots u$、$\bar v\cdots v$，每个都是数。[[§C12.2 Contractions with External Fermions#^thm-c12-2-4|Theorem §C12.2.4]]
> - **Closed loop：$(-1)\times\mathrm{tr}$。** 把 loop 的最后一个 $\bar\psi$ 搬回最前面要奇数次交换。[[§C12.4 First Order#^thm-c12-4-6|Theorem §C12.4.6]]
> - **State ordering 与 bra.** 多 fermion 态按 labels 的顺序乘 creation operators，bra 是 Hermitian conjugate（annihilators 逆序）：$|p,k\rangle\propto a^\dagger_pa^\dagger_k|0\rangle$，$\langle p',k'|\propto\langle0|a_{k'}a_{p'}$。
>   - 交换两个 fermion labels 使 state 变号 ⇒ **overall sign 跟着 bra 的约定走**；但在 bra = adjoint 的约定下，overall sign 相对于 $S=\mathbb 1+iT$ 的 $\mathbb 1$ 是物理的（决定 Coulomb 是 attraction 还是 repulsion，→ E4）。[[§C12.2 Contractions with External Fermions#^def-c12-2-2|Def. §C12.2.2]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-6|Theorem §C13.5.6]]
> - **一个 full contraction 的 sign。** 把所有 fermion operators 排成一行 $$\langle0|(\text{bra annihilators})[\bar\psi\psi]_{z_1}\cdots[\bar\psi\psi]_{z_n}(\text{ket creators})|0\rangle$$每对 contraction 画成 arc：sign $=(-1)^{\#\text{crossings}}$ = 把每对搬到相邻（保持行内次序）所需 adjacent transpositions 的 parity。
>   - internal pair（值是 Feynman propagator $S_F(x-y)=\langle0|T\psi(x)\bar\psi(y)|0\rangle$，→ C2）在行里是 $\psi(x)\ldots\bar\psi(y)$ 时值 $+S_F(x-y)$，是 $\bar\psi(y)\ldots\psi(x)$ 时值 $-S_F(x-y)$。
>   - scalar、photon operators 与 $\gamma^\mu$ 都不参与（bosonic / c-numbers），bilinear packages $\bar\psi\psi$ 可以整体自由移动。[[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-4|Theorem §C12.3.4]], [[§C13.4 Feynman Rules for QED#^thm-c13-4-2|Theorem §C13.4.2]], [[§C12.1 Yukawa Theory#^thm-c12-1-2|Theorem §C12.1.2]]
>
> ![[ph-qft-c6d-3-1.svg|520]]
> *Yukawa $f(p)f(k)\to f(p')f(k')$ 的 operator row（course bra $\langle0|a_{k'}a_{p'}$）上的 contraction arcs：$t$ 有 2 个 crossings（$+$），$u$ 有 3 个（$-$）⇒ relative $-$。*
>
> - **Relative sign 是物理的。** $i\mathcal M=i\mathcal M_1+\eta\,i\mathcal M_2$ ⇒ $|\mathcal M|^2=|\mathcal M_1|^2+|\mathcal M_2|^2+2\eta\,\mathrm{Re}(\mathcal M_1^\ast\mathcal M_2)$：$\eta$ 决定 interference 的 sign；overall sign 不进 $|\mathcal M|^2$。[[§C12.5 Second Order#^thm-c12-5-5|Theorem §C12.5.5]]
> - **Shortcuts.** 两个 pattern 只差 "两个同类 field（两个 $\psi$ 或两个 $\bar\psi$）互换 external partners" ⇒ relative $-$：
>   - (1) 交换两个 identical external fermions（$ff\to ff$、Møller：$t$ vs $u$）；
>   - (2) 一个 $\psi$ 的 partner 从 incoming $f$ 换成 outgoing $\bar f$（Bhabha：$s$ vs $t$）。
>   - 只差 boson attachments ⇒ relative $+$（Compton、$e^+e^-\to\gamma\gamma$、$f\bar f\to\phi\phi$）。[[§C12.5 Second Order#^thm-c12-5-4|Theorem §C12.5.4]]

> [!theorem] 公式
> - External factors：incoming fermion $u(p)$ · outgoing fermion $\bar u(p)$ · incoming antifermion $\bar v(p)$ · outgoing antifermion $v(p)$ · incoming photon $\epsilon_\mu(p)$ · outgoing photon $\epsilon^\ast_\mu(p)$ · scalar $1$。[[§C12.2 Contractions with External Fermions#^thm-c12-2-1|Theorem §C12.2.1]], [[§C13.4 Feynman Rules for QED#^thm-c13-4-1|Theorem §C13.4.1]]
> - QED rules：vertex $-ie\gamma^\mu$；photon $\frac{-ig_{\mu\nu}}{q^2+i\epsilon}$；fermion $\frac{i(\slashed q+m)}{q^2-m^2+i\epsilon}$；$(-ie)^2(-i)=ie^2$（一条 photon line），$(-ie)^2\,i=-ie^2$（一条 fermion line）。[[§C13.4 Feynman Rules for QED#^thm-c13-4-4|Theorem §C13.4.4]]
> - $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$：$i\mathcal M=\frac{ie^2}{q^2}[\bar v(p')\gamma^\mu u(p)][\bar u(k)\gamma_\mu v(k')]$，$q=p+p'$，$q^2=s\ge4m_\mu^2$；一个 diagram（只有 $s$）。[[§C13.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c13-6-2|Theorem §C13.6.2]]
>
> ![[ph-qft-c8-6-1.svg|420]]
> *$e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$ 唯一的 diagram（time 向右）：positron 与 $\mu^+$ 的 arrow 逆着 momentum；逆 arrow 读出 $\bar v(p')\gamma^\mu u(p)$ 与 $\bar u(k)\gamma^\nu v(k')$，internal momentum $q=p+p'$。*
>
> - $e^-(p)\mu^-(k)\to e^-(p')\mu^-(k')$：$i\mathcal M=\frac{ie^2}{(p-p')^2}[\bar u(p')\gamma^\mu u(p)][\bar u(k')\gamma_\mu u(k)]$；一个 diagram（只有 $t$）。[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-1|Theorem §C13.24.1]]
> - Bhabha $e^-(p)e^+(k)\to e^-(p')e^+(k')$：$$i\mathcal M=ie^2\Bigl[\frac{\bar u(p')\gamma^\mu v(k')\,\bar v(k)\gamma_\mu u(p)}{s}-\frac{\bar u(p')\gamma^\mu u(p)\,\bar v(k)\gamma_\mu v(k')}{t}\Bigr]$$$s=(p+k)^2$，$t=(p-p')^2$；无 $u$。[[§C13.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c13-19-5|Theorem §C13.19.5]]
> - Møller $e^-(p)e^-(k)\to e^-(p')e^-(k')$，course bra $\langle0|a_{k'}a_{p'}$：$$i\mathcal M=ie^2\Bigl[\frac{\bar u(p')\gamma^\mu u(p)\,\bar u(k')\gamma_\mu u(k)}{(p-p')^2}-\frac{\bar u(k')\gamma^\mu u(p)\,\bar u(p')\gamma_\mu u(k)}{(p-k')^2}\Bigr]$$HW11 的 bra $\langle0|a_{p'}a_{k'}$ 给出相反的 overall sign（vault 用后者写）。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-1|Theorem §C14.12.1]]
> - Compton $e^-(p)\gamma(k)\to e^-(p')\gamma(k')$：$$i\mathcal M=-ie^2\epsilon^\ast_\mu(k')\epsilon_\nu(k)\,\bar u(p')\Bigl[\frac{\gamma^\mu(\slashed p+\slashed k+m)\gamma^\nu}{(p+k)^2-m^2}+\frac{\gamma^\nu(\slashed p-\slashed k'+m)\gamma^\mu}{(p-k')^2-m^2}\Bigr]u(p)$$（$s$ 与 $u$，relative $+$）。[[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-1|Theorem §C13.16.1]], [[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-2|Theorem §C13.16.2]]
> - $e^-(p)e^+(k)\to\gamma(p')\gamma(k')$：$$i\mathcal M=-ie^2\epsilon^\ast_\mu(p')\epsilon^\ast_\nu(k')\,\bar v(k)\Bigl[\frac{\gamma^\nu(\slashed p-\slashed p'+m)\gamma^\mu}{t-m^2}+\frac{\gamma^\mu(\slashed p-\slashed k'+m)\gamma^\nu}{u-m^2}\Bigr]u(p)$$$t=(p-p')^2$，$u=(p-k')^2$（relative $+$，无 $s$：QED 没有 $\gamma\gamma\gamma$ vertex）。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-6|Theorem §C13.25.6]], [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-4|Theorem §C13.25.4]]
> - Sign 表（course bra）：$ff\to ff$ / Møller：$t$ $+$，$u$ $-$；Bhabha：$s$ $+$，$t$ $-$；distinguishable one-boson exchange：$f_1f_2$ $+$，$f_1\bar f_2$ $-$，$\bar f_1\bar f_2$ $+$（crossings 2、3、4）；$e^+e^-\to\mu^+\mu^-$：$+$（无 crossing）。[[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-5|Theorem §C13.5.5]], [[§C13.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c13-19-4|Theorem §C13.19.4]], [[§C12.5 Second Order#^thm-c12-5-4|Theorem §C12.5.4]]

> [!model] 步骤
> 1. 画出所有 diagrams（→ C5），每条 fermion line 标 arrow（particle 沿 momentum，antiparticle 逆 momentum）。
> 2. 写 states 并 **写明 bra 的次序**：ket $c^\dagger_1c^\dagger_2|0\rangle$，bra = adjoint $\langle0|c_{2'}c_{1'}$（$c=a$ 或 $b$）。
> 3. External factors：$\psi$ ↔ in-$f$（$u$）/ out-$\bar f$（$v$）；$\bar\psi$ ↔ out-$f$（$\bar u$）/ in-$\bar f$（$\bar v$）。
> 4. 每条 line 逆 arrow 写：row（head）· vertex · propagator · … · vertex · column（tail）；$q$ 沿 arrow 由 conservation 定。
> 5. Boson lines：$\frac{-ig_{\mu\nu}}{q^2}$ 连接两个 vertex 的 index（一条 line 上 $\gamma^\mu$，另一条 $\gamma_\mu$）；external photons $\epsilon$ / $\epsilon^\ast$。
> 6. Sign：写出 operator row，对每个 diagram 列出 pairs，数 crossings（或 adjacent swaps）；或用 shortcuts 只定 relative sign。closed loop 再乘 $-1$。
> 7. 求和，剥掉 $(2\pi)^4\delta^4$，$S=1$；从 $i\mathcal M$ 读出 $\mathcal M$。
> 8. 检查：Ward identity（D3）、Bose / Fermi symmetry、NR limit 的 Coulomb sign（→ E4）。

> [!derivation] 推导
> **$ff\to ff$（Yukawa；Møller 相同，photon 不计），course bra：** row $\langle0|a_{p_2}a_{p_1}\,[\bar\psi\psi]_x\,[\bar\psi\psi]_y\,a^\dagger_{p_A}a^\dagger_{p_B}|0\rangle$
> - $t$：pairs $(a_{p_1}\bar\psi_x)(\psi_xa^\dagger_{p_A})(a_{p_2}\bar\psi_y)(\psi_ya^\dagger_{p_B})$：6 swaps ⇒ $+$
> - $u$：$p_1\leftrightarrow p_2$：pairs $(a_{p_2}\bar\psi_x)(\psi_xa^\dagger_{p_A})(a_{p_1}\bar\psi_y)(\psi_ya^\dagger_{p_B})$：5 swaps ⇒ $-$（fermion operators anticommute；packages move freely）[[§C12.5 Second Order#^ex-c12-5-2|Example §C12.5.2]], [[§C12.5 Second Order#^thm-c12-5-3|Theorem §C12.5.3]]
>
> **Bhabha：** row $\langle0|b_{k'}a_{p'}\,[\bar\psi\psi]_1\,[\bar\psi\psi]_2\,a^\dagger_pb^\dagger_k|0\rangle$
> - $t$：$(b_{k'}\psi_2)(a_{p'}\bar\psi_1)(\psi_1a^\dagger_p)(\bar\psi_2b^\dagger_k)$：5 swaps ⇒ $-$
> - $s$：$(b_{k'}\psi_2)(a_{p'}\bar\psi_2)(\bar\psi_1b^\dagger_k)(\psi_1a^\dagger_p)$：8 swaps ⇒ $+$ ⇒ relative $-$（crossing counts 3、4，同 parity）[[§C13.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c13-19-4|Theorem §C13.19.4]]
>
> **$e^+e^-\to\gamma\gamma$：** fermion row $\bar\psi(z_1)\psi(z_1)\bar\psi(z_2)\psi(z_2)a^\dagger_pb^\dagger_k$（photon operators bosonic）
> - $a^\dagger_p$ 到 $\psi(z_1)$：2 swaps；$b^\dagger_k$ 到 $\bar\psi(z_2)$：1；internal pair 相邻：4；排成 $S_F(z_2-z_1)$ 的次序 $\psi(z_2)\bar\psi(z_1)$：1
> - $(-1)^{2+1+4+1}=+1$；两个 diagrams 只差 photons 接在哪个 vertex，fermion contractions 完全相同 ⇒ relative $+$ — [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-4|Theorem §C13.25.4]]
>
> **为什么交换 partners 必变号（shortcut 的理由，case (1)）：** 两个 pattern 中其余 pairs 相同，只有两个同类 field $F_1,F_2$ 的 external partners $X_1,X_2$ 互换，且 $X_1,X_2$ 都是 bra 的 annihilators（或都是 ket 的 creators）。对调 row 中的 $X_1,X_2$ 是一次 transposition（odd permutation，operator product 变号），对调后新 pattern 的 arcs 与旧 pattern 完全重合 ⇒ 两个 signs 相反。case (2)（一个 partner 在 bra、一个在 ket，如 Bhabha）结论相同，证明见 vault。boson partners 互换不涉及 fermion row ⇒ 同号。[[§C12.5 Second Order#^thm-c12-5-4|Theorem §C12.5.4]]
>
> **Bhabha 的 $s$-channel chain 为什么是 $\bar v(k)\gamma u(p)$：** incoming $e^-$ 与 incoming $e^+$ 在同一 vertex annihilate：$\psi$ 吸收 $e^-$（column $u(p)$），$\bar\psi$ 吸收 $e^+$（row $\bar v(k)$）；arrow 从 $e^+$ 一侧（指向 diagram 外）读到 $e^-$ 一侧 ⇒ $\bar v(k)\gamma^\mu u(p)$；另一个 vertex 产生 $e^-e^+$ ⇒ $\bar u(p')\gamma_\mu v(k')$。[[§C13.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c13-19-3|Theorem §C13.19.3]]

> [!example] HW 实例
> - **HW9 P4(a)**（Yukawa $ff\to ff$，$p_Ap_B\to p_1p_2$）：states $|p_Ap_B\rangle=a^\dagger_{p_A}a^\dagger_{p_B}|0\rangle$，$\langle p_1p_2|=\langle0|a_{p_2}a_{p_1}$（course）；string $a_{p_2}a_{p_1}\bar\psi(z_1)\psi(z_1)\bar\psi(z_2)\psi(z_2)a^\dagger_{p_A}a^\dagger_{p_B}$；$t$：6 swaps $+1$，$u$：5 swaps $-1$；$\frac1{2!}$ 与 $z_1\leftrightarrow z_2$ 抵消；结果见 D1。
> - **HW11 P1(f)**（Yukawa，helicity amplitudes）：solution 的 bra $\langle0|a_{p'}a_{k'}$（**不是** adjoint）；string $a_{p'}a_{k'}\bar\psi_1\psi_1\bar\psi_2\psi_2a^\dagger_pa^\dagger_k$：$t$ 7 swaps $\to-1$，$u$ 6 swaps $\to+1$；relative $-$ 不变，所有 helicity amplitudes 与 course bra 相差一个 overall sign（数值 → D5）。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-6|Theorem §C14.11.6]]
>
> ![[ph-qft-c8b-12-1.svg|480]]
> *HW11 P2(a)：Møller $e^-(p,\lambda)e^-(k,\mu)\to e^-(p',\lambda')e^-(k',\mu')$ 的 $t$-、$u$-channel diagrams（helicity 写在 external lines 末端）；两者只差两个 outgoing electrons 互换 ⇒ relative $-$。*
>
> - **HW11 P2(a)**（Møller）：photon fields bosonic ⇒ fermion string 与 P1(f) 相同：$t$ $-1$，$u$ $+1$；$(-ie)^2(-i)=ie^2$：
>   $$i\mathcal M=ie^2\Bigl[-\frac{\bar u_{\lambda'}(p')\gamma^\mu u_\lambda(p)\,\bar u_{\mu'}(k')\gamma_\mu u_\mu(k)}{(p-p')^2}+\frac{\bar u_{\mu'}(k')\gamma^\mu u_\lambda(p)\,\bar u_{\lambda'}(p')\gamma_\mu u_\mu(k)}{(p-k')^2}\Bigr]$$（course bra 下两项都反号）。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-1|Theorem §C14.12.1]]
>
> ![[ph-qft-c8a-18-1.svg|500]]
> *HW12 P2(a)：Bhabha $e^-(p)e^+(k)\to e^-(p')e^+(k')$ 的 $s$-channel（annihilation，internal $p+k$）与 $t$-channel（scattering，internal $p-p'$）；positron line 的 arrow 逆着 momentum。*
>
> ![[ph-qft-c8a-18-2.svg|580]]
> *同一题的两个 full contractions（bra $\langle0|b_{k'}a_{p'}$）：blue = fermion contractions（如 solution 画在 row 上下），red dashed = photon contraction；$t$ 5 次交换给 $-$，$s$ 8 次交换给 $+$ ⇒ relative $-$。*
>
> - **HW12 P2(a)**（Bhabha，labels $e^-(p)e^+(k)\to e^-(p')e^+(k')$，bra $\langle0|b_{k'}a_{p'}$ = adjoint）：$t$ 5 swaps $-1$，$s$ 8 swaps $+1$；$\frac1{2!}$ 抵消；结果即上面的 Bhabha 公式。
>
> ![[ph-qft-c8a-23-1.svg|420]]
> *HW13 P2(a)：$e^-(p)\mu^-(k)\to e^-(p')\mu^-(k')$ 唯一的 diagram（$q=p-p'$）：没有 $e\mu\gamma$ vertex ⇒ 无 $s$；$e$ 与 $\mu$ distinguishable ⇒ 无 $u$。*
>
> - **HW13 P2(a)**（$e\mu$）：只有一个 diagram（无 $e\mu\gamma$ vertex ⇒ 无 $s$；distinguishable ⇒ 无 $u$）；$$i\mathcal M=(-ie)^2[\bar u(p')\gamma^\mu u(p)]\frac{-ig_{\mu\nu}}{q^2}[\bar u(k')\gamma^\nu u(k)]=\frac{ie^2}{q^2}[\bar u(p')\gamma^\mu u(p)][\bar u(k')\gamma_\mu u(k)]$$$q=p-p'$。
>
> ![[ph-qft-c8a-24-2.svg|580]]
> *HW13 P3(b)：$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$ 的两个 full contractions（photon bra $\langle0|c_{k'}c_{p'}$）：上方 blue = fermion fields 与 incoming $e^-$、$e^+$ 的 contractions，red dashed = internal electron propagator，下方 green = photon contractions；两者只有 green 不同，fermion 部分都是 $2+1+4+1$ 次交换 ⇒ relative $+$。*
>
> - **HW13 P3(b)**（$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$，photon bra $\langle0|c_{k'}c_{p'}$）：$\psi(z_1)$ 吸收 $e^-$，$\bar\psi(z_2)$ 吸收 $e^+$，internal $\bar\psi(z_1)\psi(z_2)$；
>   - 两个 diagrams 的 fermion contraction 相同 ⇒ relative $+$，overall $2+1+4+1$ ⇒ $+$；结果即上面的公式（solution 的 Lorentz index 名与 class 互换，无影响）。

> [!caution] 易错点
> - **先写 bra 的次序**；HW11 的 bra 不是 adjoint：overall sign 反、relative sign 不变。swap 的次数取决于搬法（HW 的 6/5、5/8 与 crossing counts 2/3、3/4 不同），只有 parity 有意义。
> - antifermion 的 momentum 逆 arrow：$e^+e^-\to\mu^+\mu^-$ 的 internal momentum 是 $p+p'$（不是 $p-p'$）。
> - 不同 line 的 spinors 不能混进一个 chain；一条 line 上 $\gamma^\mu$，另一条 $\gamma_\mu$。
> - incoming positron 是 $\bar v$（row），outgoing positron 是 $v$（column）；Bhabha 的 $t$-channel positron line 是 $\bar v(k)\gamma v(k')$。
> - identical bosons 的 relative sign 是 $+$（不要因为 "两个 diagrams" 就加 $-$）；Bhabha 虽然 $e^-\neq e^+$ 也有 relative $-$。
> - Compton / $\gamma\gamma$：$\gamma^\mu,\gamma^\nu$ 的次序按 photon 在 line 上的接法，不按字母。
> - Labels：HW12/HW13 用 $e^-(p)e^+(k)\to(p')(k')$，Lecture 19 / PS 用 $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$：$s,t,u$ 要按题目的 labels 重算。

> [!remark] 自检
> - 错的 relative sign 会让 Ward identity 失败（Compton、$e^+e^-\to\gamma\gamma$，D3），会改变 Bhabha 的 $|\mathcal M|^2$（interference 反号，D4）。
> - Fermi statistics：$ff\to ff$ / Møller 的 $\mathcal M$ 在交换两个 final fermions（连同 spin）时变号。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-1|Theorem §C14.12.1]]
> - Bose symmetry：$e^+e^-\to\gamma\gamma$ 的 amplitude 在 $(p',\mu)\leftrightarrow(k',\nu)$ 下不变。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-7|Theorem §C13.25.7]]
> - NR limit 的 Coulomb sign：$f_1f_2$ 同号 charges 互斥、$f\bar f$ 相吸（需要 overall sign 与 adjoint bra；→ E4）。[[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-7|Theorem §C13.5.7]]
> - 每条 open line 首 row 尾 column；对不上说明 external factor 选错。

> [!abstract] PS 对照
> - State ordering (4.118)、$ff\to ff$ (4.119)、sign 讨论 (4.120)，pp. 117–120：PS 的 bra = adjoint = course。
> - QED Feynman rules p. 123（PS："though difficult to prove, is easy to guess"）。
> - Compton p. 158（PS 明说两个 diagrams "no relative minus sign"）；$e^+e^-\to\gamma\gamma$ pp. 168–169（PS (5.105) labels $e^-(p_1)e^+(p_2)\to\gamma(k_1)\gamma(k_2)$）。
> - Bhabha = Problem 5.2 p. 170（HW12 P2 用自己的 labels）；relative-sign counting 的一般规则（带 stated bra）属于 catalogue 的 gap list：PS 只在 (4.118)–(4.120) 给 $ff\to ff$ 一例。
> - Lecture 19 / PS labels：$e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$（PS §5.1 pp. 131–136）；HW 的 labels 不同，先重写。
>
> ---

### D3 QED photons (vertex, ε/ε*, Ward identity, polarization sum → −g)
*覆盖：Lectures 18, 22 · HW12 P1, HW13 P3(a)–(c) · PS p. 123, (5.74)–(5.80) pp. 159–160 · ★*

> [!principle] 这块解决什么题
> - "Verify the Ward identity $k_\mu\mathcal M^\mu=0$ for the Compton amplitude"（HW12 P1 = PS (5.79)）/ "show the amplitude vanishes when $\epsilon_\nu(k)\to k_\nu$"。
> - "State the Ward identity"；"Why may one replace $\sum_{\rm pol}\epsilon^\ast_\mu\epsilon_\nu$ by $-g_{\mu\nu}$?"；"is it an identity of tensors?" → 否。
> - 有 external photons 的 amplitude：$\epsilon$ 还是 $\epsilon^\ast$、哪个 index 接哪个 vertex（HW13 P3(b)，Compton）；"relative sign 用 Ward identity 检查"。
> - Light versions："external factor of an outgoing photon" → $\epsilon^\ast_\mu$；"how many physical polarizations?" → 2（transverse）；"photon propagator in Feynman gauge" → $\frac{-ig_{\mu\nu}}{q^2+i\epsilon}$；"why does the $\xi$-term drop?" → conserved currents。

> [!definition] 概念
> - **Polarization basis.** 对 null momentum $p=(|\mathbf p|,\mathbf p)$，四个 vectors $\epsilon^r_\mu(p)$（$r=0,1,2,3$）满足 $\epsilon^r\cdot\epsilon^{s\ast}=g^{rs}$：$r=0$ temporal $(1,\mathbf 0)$，$r=1,2$ transverse $(0,\vec\epsilon^{\,r})$，$\mathbf p\cdot\vec\epsilon^{\,r}=0$，$r=3$ longitudinal $(0,\hat{\mathbf p})$。
>   - 只有 transverse 两个是 **physical polarizations**；circular $\frac1{\sqrt2}(1,\pm i,0)$ 同样可用（helicity $\pm1$）。[[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c13-3-1|Def. §C13.3.1]], [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c13-3-2|Def. §C13.3.2]], [[§C14.9 Photon Helicity#^thm-c14-9-10|Theorem §C14.9.10]]
> - **External photon 的 wave function.** $A_\mu$ 是 real field：$A_\mu\ni\sum_r\epsilon^r_\mu a^re^{-ip\cdot x}+\epsilon^{r\ast}_\mu a^{r\dagger}e^{ip\cdot x}$ ⇒ incoming photon 给 $\epsilon_\mu(p)$，outgoing 给 $\epsilon^\ast_\mu(p)$（real linear basis 时二者相同，circular 时才有区别）。photon operators 是 bosonic，contraction 不产生 sign。[[§C13.4 Feynman Rules for QED#^thm-c13-4-1|Theorem §C13.4.1]], [[§C13.4 Feynman Rules for QED#^thm-c13-4-2|Theorem §C13.4.2]]
> - **QED vertex.** $\mathcal L_{\rm int}=-e\bar\psi\gamma^\mu\psi A_\mu$（$D_\mu=\partial_\mu+ieA_\mu$）⇒ vertex $-ie\gamma^\mu$，一个 Lorentz index $\mu$ 留给 photon line 或 polarization vector；$e$ 是 $\psi$ 所 annihilate 的 particle 的 charge（electron 的 $e<0$），在 $|\mathcal M|^2$ 里只以 $e^2$ 出现。[[§C13.4 Feynman Rules for QED#^thm-c13-4-3|Theorem §C13.4.3]], [[§C13.1 The QED Lagrangian and the Covariant Derivative#^mod-c13-1-1|Model §C13.1.1]]
>
> ![[ph-qft-c8-4-2.svg|540]]
> *同一个 vertex $-ie\gamma^\mu$ 的四种读法（time 向右；orange = momentum，black = fermion number）：spinor 由 $\psi$、$\bar\psi$ 中哪个 operator 对上 external state 决定；outgoing photon 给 $\epsilon^\ast_\mu$（(a)、(b)、(d)），incoming photon 给 $\epsilon_\mu$（(c)）。*
>
> - **Photon propagator in amplitudes.** Feynman gauge $\frac{-ig_{\mu\nu}}{q^2+i\epsilon}$；一般 $\xi$ 的 propagator 多一项 $\propto q_\mu q_\nu$，夹在 conserved currents 之间消失（推导与 kernel inversion → B2）。[[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-5|Theorem §C13.3.5]], [[§C13.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-23-7|Theorem §C13.23.7]]
> - **$\mathcal M^\mu$：剥掉一个 photon 的 polarization。** 任何含 external photon $k$ 的 amplitude 写成 $\mathcal M=\epsilon^\ast_\mu(k)\mathcal M^\mu(k)$（outgoing）或 $\epsilon_\mu(k)\mathcal M^\mu(k)$（incoming），$\mathcal M^\mu$ 包含所有 diagrams 的和、其他 photons 的 index 可以留着。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^def-c13-17-1|Def. §C13.17.1]]
> - **Ward identity.** $k_\mu\mathcal M^\mu(k)=0$：把一个 external photon 的 polarization 换成它的 momentum，amplitude 为零。
>   - 原因：photon 总是与 conserved current $j^\mu=\bar\psi\gamma^\mu\psi$ 一起产生/吸收，$\mathcal M^\mu\propto\int d^4x\,e^{ik\cdot x}\langle f|j^\mu(x)|i\rangle$，$k_\mu e^{ik\cdot x}=-i\partial_\mu e^{ik\cdot x}$，integration by parts 后得到 $\partial_\mu j^\mu=0$。
>   - **对给定 order 的 diagrams 之和成立，不对单个 diagram 成立**；需要其他 external lines on shell。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-2|Theorem §C13.17.2]]
> - **Polarization sum → $-g$ 的理由.** $k$ 沿 $\hat{\mathbf z}$：physical sum $=|\mathcal M^1|^2+|\mathcal M^2|^2$，Lorentz-invariant 组合 $$-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}=-|\mathcal M^0|^2+|\mathcal M^1|^2+|\mathcal M^2|^2+|\mathcal M^3|^2$$两者相等 ⇔ $|\mathcal M^0|=|\mathcal M^3|$，而 Ward identity 正好给 $\mathcal M^0=\mathcal M^3$。
>   - 等价说法：真正的 transverse sum 与 $-g_{\mu\nu}$ 只差 $\propto k_\mu$ 或 $k_\nu$ 的项，这些项被 Ward identity 消掉。
>   - 所以 $\sum\epsilon^\ast_\mu\epsilon_\nu\to-g_{\mu\nu}$ 只在与 $\mathcal M^\mu\mathcal M^{\nu\ast}$ contract 后成立，每个 photon 轮流替换。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-1|Theorem §C13.17.1]], [[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-3|Theorem §C13.17.3]], [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-3|Theorem §C6.8.3]]
>
> ![[ph-qft-c8a-16-1.svg|420]]
> *photon 沿 $\hat{\mathbf z}$ 的四个 polarization directions：blue 两个 transverse（physical），red dashed longitudinal 与 timelike；$-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$ 比 physical sum 多出 $|\mathcal M^3|^2-|\mathcal M^0|^2$，它被 Ward identity $k_\mu\mathcal M^\mu=\kappa(\mathcal M^0-\mathcal M^3)=0$ 消掉。*
>
> - **Weighted completeness ≠ physical sum.** $\sum_{r=0}^3(-g^{rr})\epsilon^r_\mu\epsilon^{r\ast}_\nu=-g_{\mu\nu}$ 是 tensor identity（四个 polarizations，temporal 带负号，与 propagator 的 $-g_{\mu\nu}$ 同源）；physical sum 只有两项，它等于 $-g$ 只是 "在 amplitude 里" 的等式。[[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-4|Theorem §C13.3.4]]
> - **Gauge 的含义.** little-group translation 把 $\epsilon(k,\pm)$ shift 一个 $k$ 的倍数：polarization vector 只在 mod $k$ 的意义下是 four-vector；Ward identity 保证 $\mathcal M$ 不受这种 shift影响（Lorentz invariant）。[[§C14.3 Massless Particles and Helicity#^thm-c14-3-8|Theorem §C14.3.8]]
> - **Identical photons 的 Bose symmetry.** 两个 final photons 时，同时交换 momentum、index、polarization，amplitude 不变；relative $-$ 会使它 antisymmetric，不允许。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-7|Theorem §C13.25.7]]

> [!theorem] 公式
> - External：in $\epsilon_\mu(p)$，out $\epsilon^\ast_\mu(p)$；physical $r=1,2$ only。[[§C13.4 Feynman Rules for QED#^thm-c13-4-1|Theorem §C13.4.1]]
> - Vertex $-ie\gamma^\mu$；propagator $\frac{-ig_{\mu\nu}}{q^2+i\epsilon}$（Feynman gauge）。[[§C13.4 Feynman Rules for QED#^thm-c13-4-4|Theorem §C13.4.4]]
> - Weighted completeness $\sum_{r=0}^3(-g^{rr})\epsilon^r_\mu\epsilon^{r\ast}_\nu=-g_{\mu\nu}$；unweighted real sum $=\mathrm{diag}(1,1,1,1)$（not a tensor）。[[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-4|Theorem §C13.3.4]]
> - Transverse sum（frame vector $n$）：$$\sum_{r=1,2}\epsilon^r_\mu\epsilon^r_\nu=-g_{\mu\nu}-\frac{p_\mu p_\nu}{(p\cdot n)^2}+\frac{p_\mu n_\nu+p_\nu n_\mu}{p\cdot n}$$[[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-3|Theorem §C6.8.3]]
> - Ward identity：$k_\mu\mathcal M^\mu(k)=0$；$k^\mu=(\kappa,0,0,\kappa)$ 时 $\mathcal M^0=\mathcal M^3$。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-2|Theorem §C13.17.2]]
> - Polarization sum：$\sum_{\rm pol}\epsilon^\ast_\mu(k)\epsilon_\nu(k)\to-g_{\mu\nu}$（inside $\mathcal M^\mu\mathcal M^{\nu\ast}$；one photon at a time）。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-3|Theorem §C13.17.3]]
> - ★ Massive vector：$\sum_\lambda\varepsilon_\mu\varepsilon^\ast_\nu=-g_{\mu\nu}+\frac{p_\mu p_\nu}{m^2}$（tensor identity，三个 polarizations，average $\frac13$）。[[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-7|Theorem §C6.3.7]]
> - Compton 的 denominators（$k^2=k'^2=0$，$p^2=m^2$）：$(p+k)^2-m^2=2p\cdot k$，$(p-k')^2-m^2=-2p\cdot k'$。[[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-3|Theorem §C13.16.3]]
> - Numerator 化简：$(\slashed p+m)\gamma^\nu u(p)=2p^\nu u(p)$，$\bar u(p)\gamma^\nu(\slashed p+m)=2p^\nu\bar u(p)$。[[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^lem-c13-16-4|Lemma §C13.16.4]]
> - Simplified Compton：$$i\mathcal M=-ie^2\epsilon^\ast_\mu(k')\epsilon_\nu(k)\,\bar u(p')\Bigl[\frac{\gamma^\mu\slashed k\gamma^\nu+2\gamma^\mu p^\nu}{2p\cdot k}+\frac{\gamma^\nu\slashed k'\gamma^\mu-2\gamma^\nu p^\mu}{2p\cdot k'}\Bigr]u(p)$$（只能紧挨 $u(p)$ 用）。[[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-5|Theorem §C13.16.5]]
> - "Photon momentum = 两个 inverse propagators 之差"：$\slashed k=(\slashed q+\slashed k-m)-(\slashed q-m)$ ⇒ $\frac{\slashed p+\slashed k+m}{(p+k)^2-m^2}\slashed k\,u(p)=u(p)$，$\bar u(p')\slashed k\frac{\slashed p'-\slashed k+m}{(p'-k)^2-m^2}=-\bar u(p')$。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-7|Theorem §C13.17.7]]
> - $e^+e^-\to\gamma\gamma$：$p'_\mu\mathcal M^{\mu\nu}=0$，$k'_\nu\mathcal M^{\mu\nu}=0$，每个 photon 单独成立，且只在 relative $+$ 时成立。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-8|Theorem §C13.25.8]]
> - Compton 与 $e^+e^-\to\gamma\gamma$ 的 amplitudes 本身 → D2。

> [!model] 步骤
> **Ward check（"verify $k_\mu\mathcal M^\mu=0$"）：**
> 1. 写出该 order 的**全部** diagrams 之和；剥掉一个 photon：$\mathcal M=\epsilon_\nu(k)\mathcal M^\nu$（in）或 $\epsilon^\ast_\mu(k)\mathcal M^\mu$（out）。
> 2. 换 $\epsilon\to k$：那个 $\gamma^\nu$ 变成 $\slashed k$。
> 3. 每个 diagram 里改写 internal momentum，使 $\slashed k$ 紧挨它能作用的 external spinor（例：$p-k'=p'-k$）。
> 4. 用 $\slashed a\slashed b=2a\cdot b-\slashed b\slashed a$、$\slashed pu(p)=mu(p)$、$\bar u(p')\slashed p'=m\bar u(p')$、$\bar v(k)\slashed k=-m\bar v(k)$、$k^2=0$（或直接用 inverse-propagator 分解）。
> 5. 每个 numerator 变成 $\pm(\text{denominator})\times$（少一个 photon 的 vertex），与 denominator 相消。
> 6. 各 diagram 剩下的 $\pm\bar w\gamma^\mu w$ 相加为零（只有 relative sign 正确时）。
>
> **Polarization sum：**
> 1. 确认 amplitude 对该 photon 满足 Ward identity（所有 diagrams，其他 legs on shell）。
> 2. $\sum_{\rm pol}\epsilon^\ast_\mu(k)\epsilon_\nu(k)\to-g_{\mu\nu}$，每个 external photon 轮流做。
> 3. trace 里出现 $\gamma^\mu\cdots\gamma_\mu$：先用 contraction identities（→ B4）。
> 4. Average：每个 initial photon $\frac12$，final photons 求和（→ D4）。

> [!derivation] 推导
> **Compton 的 Ward identity（incoming photon $k$，HW12 P1 的 route）：**
> - $s$-diagram：$$(\slashed p+\slashed k+m)\slashed k\,u(p)=(2p\cdot k-\slashed k\slashed p+\slashed k\slashed k+m\slashed k)u(p)$$（$\slashed p\slashed k=2p\cdot k-\slashed k\slashed p$）
>   $=(2p\cdot k-\slashed k(\slashed p-m))u(p)=2p\cdot k\,u(p)$（$k^2=0$，$(\slashed p-m)u=0$）⇒ 除以 denominator $2p\cdot k$：$\bar u(p')\gamma^\mu u(p)$
> - $u$-diagram：$p-k'=p'-k$；$$\bar u(p')\slashed k(\slashed p'-\slashed k+m)=\bar u(p')(2p'\cdot k-\slashed p'\slashed k-\slashed k\slashed k+m\slashed k)=\bar u(p')(2p'\cdot k-(\slashed p'-m)\slashed k)=2p'\cdot k\,\bar u(p')$$denominator $(p'-k)^2-m^2=-2p'\cdot k$ ⇒ $-\bar u(p')\gamma^\mu u(p)$
> - 和 $=0$。若 relative sign 为 $-$，和为 $2\bar u(p')\gamma^\mu u(p)\neq0$。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-5|Theorem §C13.17.5]], [[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-7|Theorem §C13.17.7]]
>
> ![[ph-qft-rev-d3-1.svg|380]]
> *Compton Ward check 的图像：把 $\epsilon_\nu(k)$ 换成 $k_\nu$（orange）后，$\slashed k$ 正好抵消每个 diagram 的 internal propagator：(a) 剩 $+\bar u(p')\gamma^\mu u(p)$，(b) 剩 $-\bar u(p')\gamma^\mu u(p)$；只有两个 diagrams 之和为零，且只在 relative $+$ 时为零。*
>
> **同一件事的一行版本（inverse propagator 之差）：**
> $\slashed k=(\slashed p+\slashed k-m)-(\slashed p-m)$ ⇒ $(\slashed p+\slashed k+m)\slashed k\,u(p)=[(p+k)^2-m^2]u(p)$（$(\slashed q+m)(\slashed q-m)=q^2-m^2$，$(\slashed p-m)u(p)=0$）。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-7|Theorem §C13.17.7]]
>
> **$e^+e^-\to\gamma\gamma$，photon $p'$（$\epsilon^\ast_\mu(p')\to p'_\mu$）：**
> - $t$-term：$q=p-p'$，$\slashed p'=(\slashed p-m)-(\slashed q-m)$ ⇒ $(\slashed q+m)\slashed p'u(p)=-(q^2-m^2)u(p)=-(t-m^2)u(p)$ ⇒ 该项 $\to-\bar v(k)\gamma^\nu u(p)$
> - $u$-term：$q'=p-k'=p'-k$，$\slashed p'=(\slashed q'-m)+(\slashed k+m)$，$\bar v(k)(\slashed k+m)=0$ ⇒ $\bar v(k)\slashed p'(\slashed q'+m)=(u-m^2)\bar v(k)$ ⇒ 该项 $\to+\bar v(k)\gamma^\nu u(p)$
> - 和为零（乘 $-e^2$：$t$ 留 $+e^2\bar v\gamma^\nu u$，$u$ 留 $-e^2\bar v\gamma^\nu u$）；relative $-$ 会留下 $2e^2\bar v(k)\gamma^\nu u(p)$。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-8|Theorem §C13.25.8]]
>
> **Polarization sum（$k^\mu=(\kappa,0,0,\kappa)$，$\epsilon_1=(0,1,0,0)$，$\epsilon_2=(0,0,1,0)$）：**
> $$\sum_{\rm phys}\epsilon^\ast_\mu\epsilon_\nu\mathcal M^\mu\mathcal M^{\nu\ast}=|\mathcal M^1|^2+|\mathcal M^2|^2$$
> $=|\mathcal M^1|^2+|\mathcal M^2|^2+|\mathcal M^3|^2-|\mathcal M^0|^2$（Ward：$k_\mu\mathcal M^\mu=\kappa(\mathcal M^0-\mathcal M^3)=0$）
> $=-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$（$g=\mathrm{diag}(+,-,-,-)$）。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-3|Theorem §C13.17.3]]
>
> **Ward identity 的来源（compressed）：**
> $$\mathcal M^\mu\epsilon^\ast_\mu\propto\int d^4x\,e^{ik\cdot x}\langle f|j^\mu(x)|i\rangle\epsilon^\ast_\mu$$（photon 由 $e\,j^\mu A_\mu$ 产生）
> $$\Rightarrow k_\mu\mathcal M^\mu\propto\int d^4x\,(-i\partial_\mu e^{ik\cdot x})\langle f|j^\mu|i\rangle$$（$k_\mu e^{ik\cdot x}=-i\partial_\mu e^{ik\cdot x}$）
> $=i\int d^4x\,e^{ik\cdot x}\langle f|\partial_\mu j^\mu|i\rangle=0$（integration by parts，wave packets 无 surface term；$\partial_\mu j^\mu=0$）。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-2|Theorem §C13.17.2]]
>
> **$e^+e^-\to\gamma\gamma$ 的 Bose symmetry：** $\mathcal M^{\mu\nu}(p',k')=-e^2\bar v(k)\Gamma^{\nu\mu}u(p)$，在 $p'\leftrightarrow k'$、$\mu\leftrightarrow\nu$ 下第一项 $\frac{\gamma^\nu(\slashed p-\slashed p'+m)\gamma^\mu}{t-m^2}$ 变成 $\frac{\gamma^\mu(\slashed p-\slashed k'+m)\gamma^\nu}{u-m^2}$（第二项），反之亦然 ⇒ symmetric（relative $+$）。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-7|Theorem §C13.25.7]]

> [!example] HW 实例
>
> ![[ph-qft-c8a-15-1.svg|460]]
> *HW12 P1：Compton $e^-(p)\gamma(k)\to e^-(p')\gamma(k')$ 的两个 diagrams（time 向上）：(a) $s$-channel，internal $p+k$；(b) $u$-channel，internal $p-k'$；incoming photon $\epsilon_\nu(k)$，outgoing photon $\epsilon^\ast_\mu(k')$，relative $+$。*
>
> - **HW12 P1**（Compton Ward identity，PS (5.79)）：从 full-propagator 形式出发（solution 把它标作 "PS 5.74"；与 (5.74) 在 spinors 之间相等）；剥掉 $\epsilon_\nu(k)$，$\gamma^\nu\to\slashed k$；
>   - 第一项把 $\slashed k$ 向右推到 $u(p)$，得 $2p\cdot k\,u(p)$，抵消 denominator ⇒ $\bar u(p')\gamma^\mu u(p)$；
>   - 第二项先改写 $p-k'=p'-k$，把 $\slashed k$ 向左推到 $\bar u(p')$，得 $2k\cdot p'\,\bar u(p')$，denominator $-2p'\cdot k$ ⇒ $-\bar u(p')\gamma^\mu u(p)$；
>   - 和为零，单个 diagram 不为零。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-5|Theorem §C13.17.5]]
>
> ![[ph-qft-c8a-24-1.svg|500]]
> *HW13 P3(a)：$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$ 的两个 diagrams（time 向右）：internal electron $p-p'$（"$t$"）或 $p-k'$（"$u$"）；QED 没有 $\gamma\gamma\gamma$ vertex ⇒ 无 $s$-channel。*
>
> - **HW13 P3(a)**：两个 diagrams（photon $p'$ 或 $k'$ 接在 electron 一端：internal $p-p'$ "$t$"，$p-k'$ "$u$"）；无 $s$-channel（无 $\gamma\gamma\gamma$ vertex）。[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-2|Theorem §C13.25.2]]
> - **HW13 P3(b)**：outgoing photons 用 $\epsilon^\ast$；chain 从 $\bar v(k)$ 读到 $u(p)$，接在 $u(p)$ 一端的 photon 的 $\gamma$ 在最右；relative $+$（D2）。
> - **HW13 P3(c)**：两个 photon 的 polarization sum 都换成 $-g$（其合法性来自每个 photon 各自的 Ward identity — [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-8|Theorem §C13.25.8]]），再用 crossing（→ E2）从 Compton 得结果（→ D4）。

> [!caution] 易错点
> - outgoing photon 是 $\epsilon^\ast$；$\gamma^\mu,\gamma^\nu$ 的次序按 attachment，不按字母；HW13 solution 的 index 名与 class 相反（同一 matrix）。
> - Ward identity 对单个 diagram 不成立；必须先把所有 diagrams 写全，且其他 external lines on shell。
> - $\slashed k$ 必须先移到能作用的 spinor 旁边；第二个 diagram 的关键一步是改写 momentum（$p-k'=p'-k$）。
> - $\sum\epsilon^\ast_\mu\epsilon_\nu\to-g_{\mu\nu}$ 不是 tensor identity；对 massive vector 用 $-g+\frac{kk}{m^2}$（不需要 Ward）。
> - Polarization 的 average 是每个 initial photon $\frac12$（两个 physical polarizations），不是 $\frac14$。
> - Slide 上的 $\frac1{\sqrt2}(1,0,0)$ 不是 normalized linear vector：linear 用 unit vectors，$\frac1{\sqrt2}$ 属于 circular。[[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^cau-c13-3-1|§C13.3, Caution: The slide's transverse vectors are not normalized]]
> - $e$ 的 sign convention：$e<0$ 给 electron；只要结果以 $e^2$ 出现就无影响。

> [!remark] 自检
> - Ward identity 对**每个** external photon 都要成立（$e^+e^-\to\gamma\gamma$ 两个都要验）；它同时是 relative sign 的检验。
> - Bose symmetry（identical photons）：$(p',\mu)\leftrightarrow(k',\nu)$ 不变，$\overline{|\mathcal M|^2}$ 在 $t\leftrightarrow u$ 下 symmetric。
> - $-g$ 替换后的结果必须 $\ge0$，且与只对 physical polarizations 显式求和的结果一致。
> - 在 propagator 里：$\xi$-dependence 应在 conserved currents 之间消失。

> [!abstract] PS 对照
> - QED rules p. 123（vertex $-ie\gamma^\mu$，external photon $\epsilon_\mu$ / $\epsilon^\ast_\mu$，与 course 相同）。
> - Compton (5.74) p. 159（PS 写的是化简后 denominators $2p\cdot k$、$-2p\cdot k'$ 的形式）；polarization sum (5.75)–(5.76) p. 159；Ward (5.77)–(5.80) p. 160，PS 用 $k^\mu=(k,0,0,k)$ 与 course 相同。
> - PS (5.81) 起的 Compton traces p. 162 用 $-g$ 替换两个 photons。
> - $e^+e^-\to\gamma\gamma$ pp. 168–169（PS 的 labels $p_1,p_2\to k_1,k_2$）。
> - PS 的 photon propagator 与 kernel inversion 在 §9.4（path integral）：course 在 Lecture 18 / HW13 P1 直接 invert（→ B2）。
>
> ---

### D4 Spin-averaged |ℳ|²
*覆盖：Lectures 19, 21–22 · HW10 P3(b), HW12 P2(b), HW13 P2(a), P3(c) · PS §5.1 pp. 131–136, (5.81)–(5.87) p. 162, Problem 5.2 p. 170 · ★*

> [!principle] 这块解决什么题
> - "Find $\frac14\sum_{\rm spins}|\mathcal M|^2$"：$e^+e^-\to\mu^+\mu^-$（Lecture 19）、$e^-\mu^-\to e^-\mu^-$ with both masses（HW13 P2(a)）、Bhabha（HW12 P2(b)）、Compton / Klein–Nishina（Lecture 22）、$e^+e^-\to\gamma\gamma$（HW13 P3(c)，可用 crossing）。
> - "Compute $\frac12\sum_{s,s'}|\bar u^{s'}(p')\gamma^0u^s(p)|^2$"（HW10 P3(b)，Mott 的 spin sum）。
> - Light versions："write $\sum|\mathcal M_t|^2$ of Bhabha as two traces"；"which part of Bhabha is new compared with $e^+e^-\to\mu^+\mu^-$?" → interference，一个 8-$\gamma$ trace；"$\sum_sv^s\bar v^s=?$" → $\slashed p-m$；"$\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma_\mu=?$"；"averaging factor for $e^-\gamma$?" → $\frac14$。
> - 同一方法也适用于 Yukawa $ff\to ff$ by traces（$t$、$u$ 的 squares 各是两 traces 之积，interference 是一个 trace，乘 relative $-$）；结果不在此处给出。

> [!definition] 概念
> - **Spin average（"sum over final, average over initial"）.** 实验不测 final spins ⇒ 求和；initial spins 未知但每个 particle 处在某个态 ⇒ average：$\overline{|\mathcal M|^2}=\frac1{(2s_A+1)(2s_B+1)}\sum_{\rm spins}|\mathcal M|^2$（$s_A,s_B$ = 两个 initial particles 的 spin）。
>   - 两个 spin-½ 进来 $\frac14$；$e^-\gamma$ 也是 $\frac14$（photon 只有两个 physical polarizations）；massive vector $\frac13$；classical source（external field）不 average。[[§C13.7 The Spin-Averaged Squared Amplitude#^def-c13-7-1|Def. §C13.7.1]], [[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^def-c13-16-1|Def. §C13.16.1]], [[§C10.3 The Cross Section#^def-c10-3-5|Def. §C10.3.5]]
> - **Bilinear 的 complex conjugate 把它倒过来.** $(\bar w_1\Gamma w_2)^\ast=\bar w_2\bar\Gamma w_1$，$\bar\Gamma\equiv\gamma^0\Gamma^\dagger\gamma^0$：$\bar\gamma^\mu=\gamma^\mu$，$\overline{\Gamma\Gamma'}=\bar\Gamma'\bar\Gamma$（$\gamma$ 的乘积倒序），$\overline{\gamma^5}=-\gamma^5$，$\overline{i\gamma^5}=i\gamma^5$，$\overline{\gamma^\mu\gamma^5}=\gamma^\mu\gamma^5$，c-numbers 取 complex conjugate。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-1|Theorem §C13.7.1]], [[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-7|Theorem §C13.7.7]]
> - **Casimir's trick.** spin sum 把 "column × row" 换成 matrix：$\sum_su^s(p)\bar u^s(p)=\slashed p+m$，$\sum_sv^s(p)\bar v^s(p)=\slashed p-m$（→ B5）。
>   - 写成 spinor indices 后每个因子都是数，可以移动，使同一 momentum 的 $w$ 与 $\bar w$ 相邻；剩下的 index contraction 是 trace。结果里没有 spinor，也与 spin basis 无关。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-3|Theorem §C13.7.3]], [[§C10.3 The Cross Section#^thm-c10-3-10|Theorem §C10.3.10]]
> - **One trace per fermion line.** amplitude 是若干 fermion lines（各自一个 chain）的乘积时，$\sum|\mathcal M|^2$ = 每条 line 一个 trace 的乘积，boson lines 把 Lorentz indices 在 traces 之间 contract。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-7|Theorem §C13.7.7]]
> - **Interference：diagrams 把 external spinors 接得不同 ⇒ 一个长 trace.** Bhabha 的 $\mathcal M_s\mathcal M_t^\ast$、$ff\to ff$ 的 $\mathcal M_t\mathcal M_u^\ast$：重新排列四个 bilinears 后，它们连成**一个**闭合 chain ⇒ 一个 trace（QED 中 8 个 $\gamma$）。
>   - 当成两个 traces 之积是经典错误。
>   - Compton 只有一条 fermion line，每一项本来就是一个 8-$\gamma$ trace。[[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-5|Theorem §C13.20.5]], [[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-6|Theorem §C13.16.6]]
>
> ![[ph-qft-rev-d4-1.svg|580]]
> *Casimir trick 的图像（Bhabha）：每个 spin sum 把同一 momentum 的 column $w$ 与 row $\bar w$ 连成 $\slashed q\pm m$（orange）。(a) squared diagram：每条 fermion line 自己闭合 ⇒ 两个 traces 之积；(b) interference $\mathcal M_s\mathcal M_t^\ast$：四个 bilinears 连成一个 loop ⇒ 一个 8-$\gamma$ trace。*
>
> - **Interference 的 sign = relative sign.** $2\eta\,\mathrm{Re}(\mathcal M_1\mathcal M_2^\ast)$（D2）。[[§C12.5 Second Order#^thm-c12-5-5|Theorem §C12.5.5]]
> - **Mass terms 的配对.** 一条 line 的 trace $4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'\pm m^2)]$：$u$–$v$ line（annihilation / creation）取 $+m^2$，$u$–$u$ 或 $v$–$v$ line（scattering）取 $-m^2$；
>   - 两条 line contract 后，每个 mass 乘的是**另一条** line 的 dot product。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-5|Theorem §C13.7.5]]
> - **Photon lines.** external photon 的 polarization sum 用 $-g_{\mu\nu}$（需要 Ward identity，D3），每个 initial photon average $\frac12$。[[§C13.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c13-17-3|Theorem §C13.17.3]]
> - **之后的步骤不在本 block.** dot products → $s,t,u$（→ E1）；从另一过程 crossing（→ E2）；$\overline{|\mathcal M|^2}\to d\sigma/d\Omega$（→ E3）；heavy-target / massless limits（→ E4）。

> [!theorem] 公式
> - Casimir：$w_i\in\{u,v\}$，$\Pi_i=\sum_{s_i}w_i\bar w_i=\slashed p_i+m_i$（$u$）或 $\slashed p_i-m_i$（$v$）：$$\sum_{s_1,s_2}(\bar w_1\Gamma w_2)(\bar w_1\Gamma'w_2)^\ast=\mathrm{tr}[\Gamma\,\Pi_2\,\bar\Gamma'\,\Pi_1]$$[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-7|Theorem §C13.7.7]]
> - Trace theorems（home → B4）：$\mathrm{tr}\,\mathbb 1=4$；odd number of $\gamma$'s：$0$；$\mathrm{tr}\gamma^\mu\gamma^\nu=4g^{\mu\nu}$；$$\mathrm{tr}\,\slashed a\slashed b\slashed c\slashed d=4[(a\cdot b)(c\cdot d)-(a\cdot c)(b\cdot d)+(a\cdot d)(b\cdot c)]$$$\mathrm{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5=-4i\epsilon^{\mu\nu\rho\sigma}$（$\epsilon^{0123}=+1$）；reversal $\mathrm{tr}(\gamma^{\mu_1}\cdots\gamma^{\mu_n})=\mathrm{tr}(\gamma^{\mu_n}\cdots\gamma^{\mu_1})$。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-3|Theorem §C7.13.3]], [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-4|Theorem §C7.13.4]]
> - Contraction identities（home → B4）：$\gamma^\mu\gamma_\mu=4$，$\gamma^\mu\gamma^\nu\gamma_\mu=-2\gamma^\nu$，$\gamma^\mu\gamma^\nu\gamma^\rho\gamma_\mu=4g^{\nu\rho}$，$\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma_\mu=-2\gamma^\sigma\gamma^\rho\gamma^\nu$（倒序）。[[§C7.13 Gamma-Matrix Technology#^thm-c7-13-2|Theorem §C7.13.2]]
> - Line traces：$$\mathrm{tr}[(\slashed p'-m)\gamma^\mu(\slashed p+m)\gamma^\nu]=4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'+m^2)]$$（$u$–$v$）；$$\mathrm{tr}[(\slashed p'+m)\gamma^\mu(\slashed p+m)\gamma^\nu]=4[p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}(p\cdot p'-m^2)]$$（$u$–$u$）。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-5|Theorem §C13.7.5]]
> - $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$，$q=p+p'$：$$\frac14\sum|\mathcal M|^2=\frac{8e^4}{q^4}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)+m_e^2\,k\cdot k'+m_\mu^2\,p\cdot p'+2m_e^2m_\mu^2]$$all massless $=\frac{2e^4}{s^2}(t^2+u^2)$（$s=(p+p')^2$，$t=(p-k)^2$，$u=(p-k')^2$）；CM、$m_e=0$、$E=E_{\rm cm}/2$：$e^4[(1+\frac{m_\mu^2}{E^2})+(1-\frac{m_\mu^2}{E^2})\cos^2\theta]$。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-6|Theorem §C13.7.6]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-6|Theorem §C13.14.6]], [[§C13.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c13-8-3|Theorem §C13.8.3]]
> - $e^-(p)\mu^-(k)\to e^-(p')\mu^-(k')$，$q=p-p'$：$$\frac14\sum|\mathcal M|^2=\frac{8e^4}{q^4}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)-m_\mu^2\,p\cdot p'-m_e^2\,k\cdot k'+2m_e^2m_\mu^2]$$massless $=\frac{2e^4}{t^2}(s^2+u^2)$（$s=(p+k)^2$，$t=(p-p')^2$，$u=(p-k')^2$）。[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-2|Theorem §C13.24.2]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-6|Theorem §C13.14.6]]
> - Bhabha $e^-(p)e^+(k)\to e^-(p')e^+(k')$，$s=(p+k)^2$，$t=(p-p')^2$，$u=(p-k')^2$，$s+t+u=4m^2$：$\sum|\mathcal M_s|^2=\frac{8e^4}{s^2}[(t-2m^2)^2+(u-2m^2)^2+4m^2s]$，$\sum|\mathcal M_t|^2=\frac{8e^4}{t^2}[(s-2m^2)^2+(u-2m^2)^2+4m^2t]$，$\sum\mathcal M_s\mathcal M_t^\ast=\frac{8e^4}{st}(u-2m^2)(u-6m^2)$；
>   $$\frac14\sum|\mathcal M|^2=2e^4\Bigl[\frac{t^2+u^2+8m^2s-8m^4}{s^2}+\frac{s^2+u^2+8m^2t-8m^4}{t^2}+\frac{2(u^2-8m^2u+12m^4)}{st}\Bigr]$$$m=0$：$2e^4\bigl[u^2(\frac1s+\frac1t)^2+\frac{t^2}{s^2}+\frac{s^2}{t^2}\bigr]$。[[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-6|Theorem §C13.20.6]], [[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-7|Theorem §C13.20.7]], [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-4|Theorem §C13.21.4]]
> - Compton $\gamma(k)e^-(p)\to\gamma(k')e^-(p')$：$$\frac14\sum|\mathcal M|^2=2e^4\Bigl[\frac{p\cdot k'}{p\cdot k}+\frac{p\cdot k}{p\cdot k'}+2m^2\bigl(\frac1{p\cdot k}-\frac1{p\cdot k'}\bigr)+m^4\bigl(\frac1{p\cdot k}-\frac1{p\cdot k'}\bigr)^2\Bigr]$$四个 traces $\mathbf I=32[(p\cdot k)(p\cdot k')+m^2p\cdot k+m^4]$，$\mathbf{IV}=32[(p\cdot k)(p\cdot k')-m^2p\cdot k'+m^4]$，$\mathbf{II}=\mathbf{III}=-16[2m^4+m^2(p\cdot k-p\cdot k')]$，$$\frac14\sum|\mathcal M|^2=\frac{e^4}4\Bigl[\frac{\mathbf I}{(2p\cdot k)^2}+\frac{\mathbf{II}+\mathbf{III}}{(2p\cdot k)(2p\cdot k')}+\frac{\mathbf{IV}}{(2p\cdot k')^2}\Bigr]$$$m=0$：$-2e^4(\frac us+\frac su)$（$s=(p+k)^2$，$u=(p-k')^2$）。[[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-7|Theorem §C13.16.7]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-6|Theorem §C13.26.6]]
> - Klein–Nishina（electron at rest；$\omega$、$\omega'$ = incoming / outgoing photon energy，$\theta$ = photon scattering angle；cross-section 步骤 → E3）：$$\frac{d\sigma}{d\cos\theta}=\frac{\pi\alpha^2}{m^2}\bigl(\frac{\omega'}\omega\bigr)^2\bigl[\frac{\omega'}\omega+\frac\omega{\omega'}-\sin^2\theta\bigr]$$$\frac{\omega'}\omega=\frac1{1+\frac\omega m(1-\cos\theta)}$。[[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-4|Theorem §C13.18.4]]
> - $e^-(p)e^+(k)\to\gamma(p')\gamma(k')$，$m=0$：$\frac14\sum|\mathcal M|^2=2e^4\bigl(\frac ut+\frac tu\bigr)$，$t=(p-p')^2$，$u=(p-k')^2$。[[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-5|Theorem §C13.26.5]]
> - Mott line（one initial electron in a static field）：$$\frac12\sum_{s,s'}|\bar u^{s'}(p')\gamma^0u^s(p)|^2=\frac12\mathrm{tr}[(\slashed p'+m)\gamma^0(\slashed p+m)\gamma^0]=4E^2(1-\beta^2\sin^2\frac\theta2)$$$\beta=|\mathbf p|/E$。[[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-2|Theorem §C13.11.2]]

> [!model] 步骤
> 1. $\mathcal M=\sum_i\mathcal M_i$（含 D2 的 relative signs）；denominator 不会为零就去 $i\epsilon$；$\sum|\mathcal M|^2=\sum_i|\mathcal M_i|^2+2\,\mathrm{Re}\sum_{i<j}\mathcal M_i\mathcal M_j^\ast$。
> 2. Complex conjugate：每个 bilinear 倒过来（$\bar\Gamma$），**换新的 dummy indices**（$\mathcal M$ 用 $\mu$，$\mathcal M^\ast$ 用 $\nu$）。
> 3. 每个 squared diagram：重排使同一 momentum 的 $w\bar w$ 相邻 → 每条 line 一个 trace；interference 若把 spinors 接得不同 → 一个长 trace。
> 4. 代入 $u\bar u\to\slashed p+m$，$v\bar v\to\slashed p-m$；external photons $\sum\epsilon^\ast_\mu\epsilon_\nu\to-g_{\mu\nu}$。
> 5. 求 traces：奇数个 $\gamma$ 为零；mass 只在成对出现时留下；长 trace **先用 contraction identities 去掉成对 indices 再 expand**。
> 6. Contract 两条 line 的 tensors；写成 dot products，再换成 $s,t,u$（→ E1）。
> 7. 乘 averaging factor：每个 initial spin-½ 或 photon $\frac12$；final 全部求和。
> 8. 检查：$m\to0$ limit、positivity、symmetry（identical particles）、crossing 关系（→ E2）。

> [!derivation] 推导
> **Casimir（一条 line）：**
> $$\sum_{s_1,s_2}(\bar w_1\Gamma w_2)(\bar w_1\Gamma'w_2)^\ast=\sum(\bar w_1)_a\Gamma_{ab}(w_2)_b\,(\bar w_2)_c\bar\Gamma'_{cd}(w_1)_d$$（conjugate 倒过来）
> $=\Gamma_{ab}(\Pi_2)_{bc}\bar\Gamma'_{cd}(\Pi_1)_{da}$（$\sum w_2\bar w_2=\Pi_2$；$w_1$ 从最右移到最左，都是数）
> $=\mathrm{tr}[\Gamma\Pi_2\bar\Gamma'\Pi_1]$。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-7|Theorem §C13.7.7]]
>
> **$u$–$v$ line 的 trace：**
> $$\mathrm{tr}[(\slashed p'-m)\gamma^\mu(\slashed p+m)\gamma^\nu]=\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu]-m^2\mathrm{tr}[\gamma^\mu\gamma^\nu]$$（含奇数个 $\gamma$ 的两项为零）
> $=4[p'^\mu p^\nu-g^{\mu\nu}p\cdot p'+p'^\nu p^\mu]-4m^2g^{\mu\nu}$（四-$\gamma$ trace）。$u$–$u$ line 的 $(+m)(+m)$ 给 $+4m^2g^{\mu\nu}$，即 $-g^{\mu\nu}(p\cdot p'-m^2)$。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-5|Theorem §C13.7.5]]
>
> **两条 line 的 contraction（一般形式）：** 设 $A^{\mu\nu}=a^\mu b^\nu+a^\nu b^\mu-g^{\mu\nu}(a\cdot b+\sigma M^2)$，$B_{\mu\nu}=c_\mu d_\nu+c_\nu d_\mu-g_{\mu\nu}(c\cdot d+\sigma'M'^2)$（$\sigma,\sigma'=\pm1$）：
> $$A^{\mu\nu}B_{\mu\nu}=2(a\cdot c)(b\cdot d)+2(a\cdot d)(b\cdot c)-2(a\cdot b)(c\cdot d+\sigma'M'^2)-2(c\cdot d)(a\cdot b+\sigma M^2)+4(a\cdot b+\sigma M^2)(c\cdot d+\sigma'M'^2)$$（$g^\mu{}_\mu=4$）
> $$=2[(a\cdot c)(b\cdot d)+(a\cdot d)(b\cdot c)]+2\sigma'M'^2(a\cdot b)+2\sigma M^2(c\cdot d)+4\sigma\sigma'M^2M'^2$$
> ⇒ $e^+e^-\to\mu^+\mu^-$（$\sigma=\sigma'=+$）与 $e\mu$（$\sigma=\sigma'=-$）：$\frac14\cdot\frac{e^4}{q^4}\cdot16\cdot2[\cdots]$ 给上面两条公式；每个 mass 乘另一条 line 的 dot product。[[§C13.7 The Spin-Averaged Squared Amplitude#^thm-c13-7-6|Theorem §C13.7.6]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-2|Theorem §C13.24.2]]
>
> **$e^+e^-\to\mu^+\mu^-$，$m=0$（sheet 的链）：**
> $$\frac14\sum|\mathcal M|^2=\frac{e^4}{4q^4}\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu]\,\mathrm{tr}[\slashed k\gamma_\mu\slashed k'\gamma_\nu]$$（Casimir：$\sum u\bar u\to\slashed p$，$\sum v\bar v\to\slashed p'$）
> $$=\frac{e^4}{4q^4}\cdot16(p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}p\cdot p')(k_\mu k'_\nu+k_\nu k'_\mu-g_{\mu\nu}k\cdot k')$$（4-$\gamma$ traces）
> $=\frac{8e^4}{q^4}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)]$（$(p\cdot p')(k\cdot k')$ 的系数 $4-2-2=0$）
> CM：$q^2=4E^2$，$p\cdot k=p'\cdot k'=E^2(1-\cos\theta)$，$p\cdot k'=p'\cdot k=E^2(1+\cos\theta)$ ⇒ $e^4(1+\cos^2\theta)$。[[§C13.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c13-8-3|Theorem §C13.8.3]]
>
> **Mott line（HW10 P3(b) 的 route）：**
> $|\bar u'\gamma^0u|^2=\bar u'\gamma^0u\,\bar u\gamma^0u'$（$\gamma^{0\dagger}=\gamma^0$ ⇒ $(\bar u'\gamma^0u)^\ast=\bar u\gamma^0u'$）
> $$\sum_{s,s'}=\mathrm{tr}[(\slashed p'+m)\gamma^0(\slashed p+m)\gamma^0]=\mathrm{tr}[(\slashed p'+m)(\slashed{\tilde p}+m)]$$（$\gamma^0\slashed p\gamma^0=\slashed{\tilde p}$，$\tilde p=(p^0,-\mathbf p)$）
> $=4p'\cdot\tilde p+4m^2=4(E^2+|\mathbf p|^2\cos\theta+m^2)$（$p'\cdot\tilde p=E^2+\mathbf p'\cdot\mathbf p$，elastic $|\mathbf p'|=|\mathbf p|$）
> $\frac12\times$ 上式 $=2(2E^2-2|\mathbf p|^2\sin^2\frac\theta2)=4E^2(1-\beta^2\sin^2\frac\theta2)$（$\cos\theta=1-2\sin^2\frac\theta2$，$m^2=E^2-|\mathbf p|^2$）。[[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-2|Theorem §C13.11.2]]
>
> **Bhabha interference = 一个 trace（HW12 P2(b) 的 route）：**
> - $\mathcal M_s=\frac{e^2}s[\bar u(p')\gamma^\mu v(k')][\bar v(k)\gamma_\mu u(p)]$，$\mathcal M_t^\ast=-\frac{e^2}t[\bar u(p)\gamma^\nu u(p')][\bar v(k')\gamma_\nu v(k)]$（conjugate 倒过来，新 index $\nu$）
> - 四个数重排成一条 chain：$$\bar u(p')\gamma^\mu v(k')\,\bar v(k')\gamma_\nu v(k)\,\bar v(k)\gamma_\mu u(p)\,\bar u(p)\gamma^\nu u(p')$$ ⇒ 闭合
> - spin sums：$$\sum\mathcal M_s\mathcal M_t^\ast=-\frac{e^4}{st}\mathrm{tr}[\gamma^\mu(\slashed k'-m)\gamma_\nu(\slashed k-m)\gamma_\mu(\slashed p+m)\gamma^\nu(\slashed p'+m)]$$
> - 只留偶数个 slashes；先用 contraction identities 去掉 $\mu$ 对、再去 $\nu$ 对：$$\mathrm{tr}[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma]=-2\,\mathrm{tr}[\gamma^\beta\gamma_\nu\gamma^\alpha\gamma^\rho\gamma^\nu\gamma^\sigma]=-32g^{\alpha\rho}g^{\beta\sigma}$$$m^2$ 项的 6-$\gamma$ traces 都是 $16g^{\cdot\cdot}$；$\mathrm{tr}[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\nu]=-32$
> - trace $=-32(k'\cdot p)(k\cdot p')+16m^2[p\cdot p'+k\cdot k'-k\cdot p'-k\cdot p-k'\cdot p'-k'\cdot p]-32m^4$
> - $\Rightarrow\sum\mathcal M_s\mathcal M_t^\ast=\frac{e^4}{st}\{32(p\cdot k')(k\cdot p')-16m^2[p\cdot p'+k\cdot k'-p\cdot k-p'\cdot k'-p\cdot k'-p'\cdot k]+32m^4\}=\frac{8e^4}{st}(u-2m^2)(u-6m^2)$。[[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-5|Theorem §C13.20.5]], [[§C13.20 Bhabha Scattering꞉ the Spin Average#^lem-c13-20-4|Lemma §C13.20.4]], [[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-6|Theorem §C13.20.6]]
>
> **$e^+e^-\to\gamma\gamma$ 从 Compton crossing（HW13 P3(c) 的 route；crossing 本身 → E2）：**
> - 两者的 squares 都写成一个 trace（两个 photon 都用 $-g$）：annihilation $\mathrm{tr}[(\slashed k-m)\Gamma(\slashed p+m)\bar\Gamma]$，Compton $\mathrm{tr}[(\slashed P'+m)\Gamma_C(\slashed P+m)\bar\Gamma_C]$
> - 代换 $P=p$，$K=-p'$，$P'=-k$，$K'=k'$ 把 $\Gamma_C$ 精确变成 $\Gamma$；唯一变化 $\slashed P'+m\to-\slashed k+m=-(\slashed k-m)$ ⇒ 整体 $(-1)$（一个 crossed fermion；crossed photon 不给 sign）
> - averages 都是 $\frac14$；$P\cdot K=-p\cdot p'$，$P\cdot K'=p\cdot k'$：
>   $$\frac14\sum|\mathcal M|^2=(-1)\cdot2e^4\bigl[\frac{P\cdot K'}{P\cdot K}+\frac{P\cdot K}{P\cdot K'}\bigr]=2e^4\bigl[\frac{p\cdot k'}{p\cdot p'}+\frac{p\cdot p'}{p\cdot k'}\bigr]=2e^4(\frac ut+\frac tu)$$（$t=-2p\cdot p'$，$u=-2p\cdot k'$）。[[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-3|Theorem §C13.26.3]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-4|Theorem §C13.26.4]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-5|Theorem §C13.26.5]]

> [!example] HW 实例
>
> ![[ph-qft-c8-10-1.svg|500]]
> *HW10 P3(b)（Mott）：electron line 与 external field（$\otimes$）只有一个 vertex；(b) static Coulomb field 只提供 $\mathbf q=\mathbf p'-\mathbf p$，只有 $\mu=0$ ⇒ 要 spin-sum 的是 $\bar u^{s'}(p')\gamma^0u^s(p)$（图中 $q=p'-p$ 是 PS/HW10 的 sign）。*
>
> - **HW10 P3(b)**（Mott）：$(\bar u'\gamma^0u)^\ast=\bar u\gamma^0u'$；$\sum_su\bar u=\slashed p+m$；用 $\gamma^0\slashed p\gamma^0=\slashed{\tilde p}$；$\bar u'Mu'=\mathrm{tr}[Mu'\bar u']$；$\mathrm{tr}[(\slashed p'+m)(\slashed{\tilde p}+m)]=4p'\cdot\tilde p+4m^2$；$p'\cdot\tilde p=E^2+|\mathbf p|^2\cos\theta$；结果 $4E^2(1-\beta^2\sin^2\frac\theta2)$。
>   - averaging $\frac12$（nucleus 是 classical source，不 average）。
>   - 另一条路：直接用四-$\gamma$ trace 与 $n=(1,\mathbf 0)$，$4(2E'E-p'\cdot p)+4m^2$，相同。
> - **HW12 P2(b)**（Bhabha，$m$ 全程保留）：$\epsilon\to0$ 可以（$s\ge4m^2$，$t<0$）；$|\mathcal M_s|^2$、$|\mathcal M_t|^2$ 各是两 traces 之积：
>   $$\sum|\mathcal M_s|^2=\frac{32e^4}{s^2}[(p\cdot p')(k\cdot k')+(p\cdot k')(k\cdot p')+m^2(p\cdot k)+m^2(p'\cdot k')+2m^4]$$
>   $$\sum|\mathcal M_t|^2=\frac{32e^4}{t^2}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)-m^2(p\cdot p')-m^2(k\cdot k')+2m^4]$$
>   interference 一个 8-$\gamma$ trace（上面推导）；用 HW11 P3 的 dot products 换成 $s,t,u$（→ E1）；$\frac14[\,|\mathcal M_s|^2+|\mathcal M_t|^2+2\mathcal M_s\mathcal M_t^\ast]$ 得 Bhabha 公式。[[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-2|Theorem §C13.20.2]], [[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-3|Theorem §C13.20.3]], [[§C13.20 Bhabha Scattering꞉ the Spin Average#^thm-c13-20-7|Theorem §C13.20.7]]
> - **HW13 P2(a)**（$e\mu$，both masses）：$$\sum|\mathcal M|^2=\frac{e^4}{q^4}\mathrm{tr}[(\slashed p'+m_e)\gamma^\mu(\slashed p+m_e)\gamma^\nu]\,\mathrm{tr}[(\slashed k'+m_\mu)\gamma_\mu(\slashed k+m_\mu)\gamma_\nu]$$两个 $u$–$u$ traces；contract 得上面的 $e\mu$ 公式。另一条路：用 both masses 的 annihilation 结果 crossing。[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-3|Theorem §C13.24.3]]
> - **HW13 P3(c)**（$e^+e^-\to\gamma\gamma$，$m=0$）：引用 class 的 Compton 结果，用 crossing（上面推导），得 $2e^4(\frac ut+\frac tu)$；PS (5.105) 印的整体 $-$ 号是 crossing 的 sign，应去掉。
> - **Lecture 19 / 22 的例子**（非 HW）：$e^+e^-\to\mu^+\mu^-$ 与 Compton 的结果见公式；Compton 的四个 traces 各是 8-$\gamma$。

> [!caution] 易错点
> - **interference 当成两个 traces 之积**（经典错误）；先确认 diagrams 是否把 spinors 接得不同。
> - $v\bar v=\slashed p-m$（minus）；Bhabha $|\mathcal M_t|^2$ 的 positron trace 有 $(-m)(-m)=+m^2$；$|\mathcal M_s|^2$ 的 mass 项来自 $+m\cdot(-m)$。
> - Conjugate 时 dummy indices 要换名；$\gamma$ 的乘积倒序；$\gamma^5$ 的 bar 带负号。
> - 一个 spin-summed line 只有在同一 momentum 的 $w$、$\bar w$ 相邻后才是 trace。
> - averaging：$\frac14$ 是两个 initial spin-½（$e^-\gamma$ 同样 $\frac14$）；Mott 只有 $\frac12$；final 不 average。
> - interference 是实数，$2\,\mathrm{Re}=2\times$；但它乘的是 relative sign（Bhabha 的 $-$ 已经在 $\mathcal M_t$ 里）。
> - crossing 后忘记 $(-1)^{\#\text{crossed fermions}}$ 会得到负的 $|\mathcal M|^2$；averaging factor 要重算。
> - heavy limit 中不能把 $m_e^2\,k\cdot k'$ 当小量丢掉（它是 $O(M^2)$，→ E4）。
> - Lecture 19 与 HW12/13 的 labels 不同：dot products 换 $s,t,u$ 前先按题目 labels 写 Mandelstam。

> [!remark] 自检
> - $m\to0$：Bhabha 的 massive 公式 → $2e^4[\frac{t^2+u^2}{s^2}+\frac{s^2+u^2}{t^2}+\frac{2u^2}{st}]$；$s$-channel 部分 $=e^+e^-\to\mu^+\mu^-$ 的 $8e^4\frac{t^2+u^2}{s^2}$（未 average），$t$-channel 部分 $=e\mu$ 的 $8e^4\frac{s^2+u^2}{t^2}$。
>
> ![[ph-qft-c8a-20-1.svg|420]]
> *massless Bhabha 的 $\frac14\sum|\mathcal M|^2/e^4$ 对 $\cos\theta$（CM）：black = total，red = $t$-channel squared，blue = $s$-channel squared，green dashed = interference（为负）；forward peak 来自 $t$-channel 的 $1/t^2$。*
>
> - Positivity：$\overline{|\mathcal M|^2}\ge0$（massless Compton 的 $-2e^4(\frac us+\frac su)>0$ 因为 $u<0<s$）。
> - Crossing：$e^+e^-\to\mu^+\mu^-$ 与 $e\mu$ 是同一函数 $s\leftrightarrow t$；Compton 与 $e^+e^-\to\gamma\gamma$ 也是 $s\leftrightarrow t$ 再乘 $(-1)$（→ E2）。
> - Symmetry：$e^+e^-\to\gamma\gamma$ 在 $t\leftrightarrow u$ 下 symmetric（identical photons）；$e^+e^-\to\mu^+\mu^-$ 在 $\cos\theta\to-\cos\theta$ 下 symmetric。
> - Helicity 求和（D5）应等于 trace 结果：polarized $e^4(1\pm\cos\theta)^2$ 的 average $=e^4(1+\cos^2\theta)$。
> - Limits：Mott 的 $\beta\to0$ 是 Rutherford；$e\mu$ 的 $m_\mu\to\infty$ 是 Mott（→ E4）。

> [!abstract] PS 对照
> - Spin average (5.2)–(5.4) p. 132；traces (5.5)–(5.6) p. 134（$\epsilon^{0123}=+1$，与 course 同）；contraction identities (5.7)–(5.9) p. 135；$e^+e^-\to\mu^+\mu^-$ 的 $|\mathcal M|^2$ 与 $\sigma$ (5.10)–(5.13) p. 136。
> - $e^-\mu^-$ (5.58)–(5.65) pp. 151–154；crossing (5.66)–(5.68) pp. 154–155；massless crossing 关系 PS (5.70)→(5.71)。
> - Compton traces (5.81)–(5.86) p. 162，结果 (5.87) p. 162，Klein–Nishina (5.88)–(5.92) p. 163。
> - $e^+e^-\to\gamma\gamma$ (5.105)–(5.108) pp. 168–169：(5.105) 的整体 $-$ 号 PS 自己说 "should be removed"。
> - Bhabha = Problem 5.2 p. 170（PS 只要求 $m=0$；HW12 保留 $m$）；Mott = Problem 5.1 p. 169 的第一部分（Rutherford = Problem 4.4 pp. 129–130）。
> - Labels：PS $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$；HW12/13 用 $e^-(p)e^+(k)\to(p')(k')$。
>
> ---

### D5 Helicity (polarized) amplitudes
*覆盖：Lecture 20 · HW11 P1(a)–(g), P2(b)–(d) · Procedure P9 Helicity Amplitudes · PS (3.52)–(3.53) p. 47, pp. 141–146 ((5.17)–(5.29)) · ★*

> [!principle] 这块解决什么题
> - "Derive the helicity selection rule at a Yukawa vertex using only $u_\lambda=P_\lambda u$"（HW11 P1(a)）；同样问题对 QED vertex。
> - "Which of the 16 helicity amplitudes of $ff\to ff$ can be nonzero?"（P1(b)）；"build $u_\lambda$ at $E\gg M$"（P1(c)）；"show $\bar u_R(p')u_R(p)=0$"（P1(d)）；"compute the inner products"（P1(e)）；"compute $\mathcal M_{RR;LL}$, $\mathcal M_{LR;LR}$"（P1(f)）。
> - "Show $\bar u_{\lambda'}(p)\gamma^\mu u_\lambda(p)=2p^\mu\delta_{\lambda\lambda'}$"（P2(b)）；"which helicity amplitudes are largest near the forward / backward direction?"（P2(c)(d)）。
> - Lecture 20：polarized $e^+e^-\to\mu^+\mu^-$ 的 $|\mathcal M|^2$ 与 $d\sigma/d\Omega$；"why does $e^-_Re^+_R$ not annihilate?"；"explain the zeros at $\theta=0,\pi$"。
> - Light versions："helicity rule at a Yukawa / QED vertex" → flip / conserve；"how many of the 16 survive?" → 6；"$u_R$ for a massless fermion along $+\hat z$" → $\sqrt{2E}(0,0,1,0)^{\mathsf T}$；"$|\bar u_R(p')u_L(p)|$?" → $\sqrt{-t}$。

> [!definition] 概念
> - **Helicity.** spin 在 momentum direction 上的 projection $h=\hat{\mathbf p}\cdot\mathbf S$，$\mathbf S=\frac12\mathrm{diag}(\boldsymbol\sigma,\boldsymbol\sigma)$；$R$ 记 $h=+\frac12$，$L$ 记 $-\frac12$。massive particle 的 helicity 依赖 frame（可以 boost 超过它）；massless 时 Lorentz invariant。[[§C14.5 Helicity Spinors and the Massless Limit#^def-c14-5-1|Def. §C14.5.1]], [[§C14.3 Massless Particles and Helicity#^def-c14-3-2|Def. §C14.3.2]], [[§C14.3 Massless Particles and Helicity#^thm-c14-3-5|Theorem §C14.3.5]]
> - **Chirality.** $\gamma^5$ 的 eigenvalue；$P_{L,R}=\frac12(\mathbb 1\mp\gamma^5)$；chiral basis 中 $\gamma^5=\mathrm{diag}(-\mathbb 1,\mathbb 1)$ ⇒ $L$ = upper two components，$R$ = lower two（$(\frac12,0)\oplus(0,\frac12)$ 的两半）。
>   - chirality 是 Lorentz invariant，对任何 mass 都有定义，但只在 $m=0$ 时 conserved / 等于 helicity。[[§C14.6 Helicity Conservation at the QED Vertex#^def-c14-6-1|Def. §C14.6.1]], [[§C14.4 Chirality#^thm-c14-4-1|Theorem §C14.4.1]], [[§C14.4 Chirality#^thm-c14-4-2|Theorem §C14.4.2]]
> - **Helicity = chirality at high energy（for particles）.** $m=0$：$u_+=\sqrt{2E}(0,\xi_+)^{\mathsf T}=P_Ru_+$，$u_-=\sqrt{2E}(\xi_-,0)^{\mathsf T}=P_Lu_-$；$E\gg m$ 时误差 $O(m/2E)$。所以在 amplitude 中把 $u$ 换成 $P_Ru$ 就选出 right-handed particle。[[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-4|Theorem §C14.5.4]], [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-1|Theorem §C14.6.1]]
> - **Antiparticles 反过来.** physical helicity $\lambda$ 的 antiparticle，其 $v$ 由 $\xi_{-\lambda}$ 构成并落在**相反** chirality 的一半：$P_Rv=v$ ⇔ left-handed antiparticle。原因：spin operator 的 antiparticle 项是 $bb^\dagger$ 次序，重排多一个负号。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-2|Theorem §C14.6.2]]
> - **Bar 翻转 projector.** $\gamma^0\gamma^5=-\gamma^5\gamma^0$ ⇒ $\overline{P_\lambda u}=\bar u\,P_{-\lambda}$：$\bar u_R\equiv\overline{u_R}=\bar uP_L$。所以 $\bar u_{\lambda'}\Gamma u_\lambda=\bar u\,P_{-\lambda'}\,\Gamma\,P_\lambda\,u$。[[§C14.6 Helicity Conservation at the QED Vertex#^def-c14-6-1|Def. §C14.6.1]]
> - **Even/odd rule.** 每个 $\gamma^\mu$ 翻转 chirality（$P_L\gamma^\mu=\gamma^\mu P_R$）：$\bar\psi\Gamma_n\psi$ 中 $n$ 偶（$\mathbb 1$，$\gamma^5$，$\sigma^{\mu\nu}$，mass term）连接**相反** chiralities，$n$ 奇（$\gamma^\mu$，$\gamma^\mu\gamma^5$）连接**相同** chiralities。
>   - 在 $E\gg m$ 读成 helicity：QED vertex **conserves** helicity along a line（$\lambda'=\lambda$），Yukawa vertex **flips** it（$\lambda'=-\lambda$），propagator 的 mass term 也 flip。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-7|Theorem §C14.6.7]], [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-4|Theorem §C14.6.4]], [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-10|Theorem §C14.6.10]]
>
> ![[ph-qft-rev-d5-1.svg|480]]
> *$E\gg m$ 时 vertex 上的 helicity（thick arrows = spin）：(a) QED vertex 保持 fermion line 的 helicity，(b) Yukawa vertex 把它翻转；两者都来自 $\bar u_{\lambda'}\Gamma u_\lambda=\bar u\,P_{-\lambda'}\Gamma P_\lambda u$。*
>
> - **Annihilation 的读法.** 同一 vertex 上 $u_R$ 配 $v_R$（同 chirality），但 $v_R$ 是 left-handed positron ⇒ 只有 $e^-_Re^+_L$、$e^-_Le^+_R$ annihilate；head-on 时两个 physical spins 同向，沿 beam 的 total angular momentum $J_z=\pm1$ = photon 的 spin。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-5|Theorem §C14.6.5]]
>
> ![[ph-qft-c8-12-h1.svg|400]]
> *head-on $e^-e^+$ 沿 beam axis 的四种 helicity 组合（thin = momentum，thick = physical spin）：只有 $e^-_Re^+_L$、$e^-_Le^+_R$（$J_z=\pm1$）与 photon 耦合。*
>
> - **Helicity amplitude 的 labels.** $\mathcal M_{\lambda'\mu';\lambda\mu}$：outgoing helicities 在 semicolon 前，incoming 在后；$2^4=16$ 个。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^def-c14-11-1|Def. §C14.11.1]]
> - **两种算法（P9）.** (i) 每个 spinor 乘 projector，照常 square、求 spin sum：每条 line 一个带 $\frac12(1\pm\gamma^5)$ 的 trace，**不乘 $\frac14$**（projector 选定一个 configuration）；
>   - (ii) 插入显式 helicity spinors 直接算 amplitude。
>   - 两者都可以与 D4 的 unpolarized 结果对照（average initial、求和 final）。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-3|Theorem §C14.7.3]], [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-7|Theorem §C14.7.7]]
> - **什么是 convention-free.** 单个 helicity amplitude 的 sign/phase 依赖 bra 的次序（D2）和 two-spinors 的 phase（尤其 $-\hat{\mathbf z}$ direction 的 azimuth）；moduli、同一 amplitude 内的 relative sign、spin averages 与它们无关。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^cau-c14-11-1|§C14.11, Caution: The order of the bra in Problem Set 11]], [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^cau-c14-12-2|§C14.12, Caution: The phases of the helicity two-spinors near the forward direction]]

> [!theorem] 公式
> - Helicity two-spinors（$\hat{\mathbf p}$ 在 $(\theta,\varphi)$）：$\xi_+=(\cos\frac\theta2,\,e^{i\varphi}\sin\frac\theta2)^{\mathsf T}$，$\xi_-=(-e^{-i\varphi}\sin\frac\theta2,\,\cos\frac\theta2)^{\mathsf T}$。[[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-1|Theorem §C14.5.1]]
> - $u_\pm=\begin{pmatrix}\sqrt{E\mp|\mathbf p|}\,\xi_\pm\\\sqrt{E\pm|\mathbf p|}\,\xi_\pm\end{pmatrix}$；$E\gg M$：$u_R=\sqrt{2E}(0,0,\xi_+)^{\mathsf T}$，$u_L=\sqrt{2E}(\xi_-,0,0)^{\mathsf T}$；$\bar u_R=\sqrt{2E}(\xi_+^\dagger,0)$，$\bar u_L=\sqrt{2E}(0,\xi_-^\dagger)$。[[§C14.5 Helicity Spinors and the Massless Limit#^thm-c14-5-2|Theorem §C14.5.2]], [[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-2|Theorem §C14.11.2]], [[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-3|Theorem §C14.11.3]]
> - Selection rule：$\bar u_{\lambda'}(p')\Gamma u_\lambda(p)=\bar u(p')P_{-\lambda'}\Gamma P_\lambda u(p)$；Yukawa $\bar u_{\lambda'}u_\lambda=0$ unless $\lambda'=-\lambda$；QED $\bar u_{\lambda'}\gamma^\mu u_\lambda=0$ unless $\lambda'=\lambda$。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-10|Theorem §C14.6.10]], [[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-4|Theorem §C14.6.4]]
> - Scalar products（$m=0$）：$\bar u_R(b)u_L(a)=2E\,\xi_+^\dagger(b)\xi_-(a)$，$\bar u_L(b)u_R(a)=2E\,\xi_-^\dagger(b)\xi_+(a)$，$\bar u_Ru_R=\bar u_Lu_L=0$。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-3|Theorem §C14.11.3]]
> - Vector products：$\gamma^0\gamma^\mu=\mathrm{diag}(\bar\sigma^\mu,\sigma^\mu)$ ⇒ $\bar w_1\gamma^\mu w_2=w_{1L}^\dagger\bar\sigma^\mu w_{2L}+w_{1R}^\dagger\sigma^\mu w_{2R}$；$\bar u_L(b)\gamma^\mu u_L(a)=2E\,\xi_-^\dagger(b)\bar\sigma^\mu\xi_-(a)$，$\bar u_R(b)\gamma^\mu u_R(a)=2E\,\xi_+^\dagger(b)\sigma^\mu\xi_+(a)$。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-3|Theorem §C14.6.3]]
> - CM directions（$ff\to ff$）：$p:(0,\cdot)$，$k:(\pi,0)$，$p':(\theta,0)$，$k':(\pi-\theta,\pi)$；表（$c=\cos\frac\theta2$，$s=\sin\frac\theta2$）：$\xi_\pm(p)=(1,0),(0,1)$；$\xi_\pm(k)=(0,1),(-1,0)$；$\xi_\pm(p')=(c,s),(-s,c)$；$\xi_\pm(k')=(s,-c),(c,s)$。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-4|Theorem §C14.11.4]]
> - Inner products：$\bar u_R(p')u_L(p)=2Es$，$\bar u_R(k')u_L(k)=-2Es$，$\bar u_R(p')u_L(k)=\bar u_R(k')u_L(p)=-2Ec$；其他由 $(\bar u_au_b)^\ast=\bar u_bu_a$（例 $\bar u_L(p')u_R(k)=2Ec$）。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-5|Theorem §C14.11.5]]
> - Propagators（$m\to0$，$\theta\neq0,\pi$）：$t=(p-p')^2\to-4E^2\sin^2\frac\theta2$，$u=(p-k')^2\to-4E^2\cos^2\frac\theta2$。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-7|Theorem §C14.11.7]]
> - Yukawa $ff\to ff$，$E\gg M$：6 of 16 may be nonzero：$\mathcal M_{RR;LL},\mathcal M_{LL;RR}$（both diagrams），$\mathcal M_{LR;RL},\mathcal M_{RL;LR}$（$t$ only），$\mathcal M_{RL;RL},\mathcal M_{LR;LR}$（$u$ only）。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-1|Theorem §C14.11.1]]
> - 用 HW11 的 bra $\langle0|a_{p'}a_{k'}$：$\mathcal M_{RR;LL}=2g^2$，$\mathcal M_{LR;LR}=-g^2$（与 energy、angle 无关）；course bra 下两者都变号。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-8|Theorem §C14.11.8]]
> - Forward vertex：$\bar u_{\lambda'}(p)\gamma^\mu u_\lambda(p)=2p^\mu\delta_{\lambda\lambda'}$（任何 $m$，任何 orthonormal spin basis）。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-2|Theorem §C14.12.2]]
> - Møller near $\theta\to0$：$|\mathcal M|\approx\frac{4e^2(p\cdot k)}{|(p-p')^2|}\delta_{\lambda\lambda'}\delta_{\mu\mu'}$，最大的是 $\mathcal M_{RR;RR},\mathcal M_{LL;LL},\mathcal M_{RL;RL},\mathcal M_{LR;LR}$；near $\theta\to\pi$：$\delta_{\lambda\mu'}\delta_{\mu\lambda'}$，最大的是 $\mathcal M_{RR;RR},\mathcal M_{LL;LL},\mathcal M_{LR;RL},\mathcal M_{RL;LR}$。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-3|Theorem §C14.12.3]], [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-4|Theorem §C14.12.4]]
> - Polarized $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$，$m_e=m_\mu=0$，$q=p+p'$，$\theta$ = $\mu^-$ 与 $e^-$ 的夹角（CM）：projected amplitude $i\mathcal M_{RR}=\frac{ie^2}{q^2}(\bar v(p')\gamma^\mu P_Ru(p))(\bar u(k)\gamma_\mu P_Rv(k'))$ = $e^-_Re^+_L\to\mu^-_R\mu^+_L$。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-1|Theorem §C14.7.1]]
> - Projected trace（$\epsilon^{0123}=+1$）：$$\mathrm{tr}\bigl[\slashed p'\gamma^\mu\slashed p\gamma^\nu\frac{1\pm\gamma^5}2\bigr]=2(p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}p\cdot p')\mp2i\epsilon^{\mu\rho\nu\sigma}p'_\rho p_\sigma$$[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-4|Theorem §C14.7.4]]
> - $|\mathcal M(e^-_Re^+_L\to\mu^-_R\mu^+_L)|^2=\frac{16e^4}{q^4}(p\cdot k')(p'\cdot k)$，$|\mathcal M(e^-_Re^+_L\to\mu^-_L\mu^+_R)|^2=\frac{16e^4}{q^4}(p\cdot k)(p'\cdot k')$；CM：$e^4(1+\cos\theta)^2$、$e^4(1-\cos\theta)^2$，$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4E_{\rm cm}^2}(1\pm\cos\theta)^2$；其余 12 个 configurations 为零；$\frac14\sum_{\rm hel}|\mathcal M|^2=e^4(1+\cos^2\theta)$。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-5|Theorem §C14.7.5]], [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-6|Theorem §C14.7.6]], [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-7|Theorem §C14.7.7]]
>
> ![[ph-qft-c8-13-1.svg|360]]
> *$|\mathcal M|^2/e^4$ 对 $\theta$：$e^-_Re^+_L\to\mu^-_R\mu^+_L$（blue，$(1+\cos\theta)^2$）与 $\to\mu^-_L\mu^+_R$（orange，$(1-\cos\theta)^2$）；对 initial average、对 final 求和得 dashed $1+\cos^2\theta$，即 D4 的 unpolarized 结果。*
>
> - Explicit currents：$e^-_R$ 沿 $+\hat z$、$e^+_L$ 沿 $-\hat z$：$\bar v(p')\gamma^\mu u(p)=-2E(0,1,i,0)$（$J_z=+1$ 的 circular polarization vector）；$\mathcal M(e^-_Re^+_L\to\mu^-_R\mu^+_L)=-e^2(1+\cos\theta)$，$\to\mu^-_L\mu^+_R$：$e^2(1-\cos\theta)$（sign 是 phase convention，$|\mathcal M|=e^2(1\pm\cos\theta)$ 才是 convention-free）。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-10|Theorem §C14.7.10]]

> [!model] 步骤
> **方法 (ii)：explicit helicity spinors（HW11 的路线）**
> 1. 声明 $E\gg m$（或 $m=0$）与 frame；particle $u_\lambda=P_\lambda u$；antiparticle 的 physical helicity 与 projector 相反。
> 2. 每个 vertex 用 $\bar u_{\lambda'}\Gamma u_\lambda=\bar uP_{-\lambda'}\Gamma P_\lambda u$ 定 selection rule；对每个 diagram、每条 line 套用；某 amplitude 只要有一个 diagram 允许就可能非零，两 diagrams 都允许时才 coherent 相加。
> 3. 写显式 spinors：$u_R=\sqrt{2E}(0,\xi_+)$，$u_L=\sqrt{2E}(\xi_-,0)$；选定 CM directions 与 azimuths 并保持不变。
> 4. 算 spinor products（scalar：$2E\xi^\dagger\xi$；vector：$\sigma^\mu$/$\bar\sigma^\mu$ blocks）。
> 5. Propagators 用 CM kinematics；只在 $|t|,|u|\gg m^2$（$\theta\neq0,\pi$）时去掉 masses。
> 6. $$i\mathcal M=\sum_{\rm diagrams}(\text{sign, D2})\times(\text{vertices})\times(\text{spinor products})\times(\text{propagators})$$说明 bra 次序。
> 7. 需要 unpolarized 时：$\overline{|\mathcal M|^2}=\frac1{\prod_{\rm in}(2s+1)}\sum_{\rm all\ hel}|\mathcal M|^2$，与 D4 的 trace 结果对照。
>
> **方法 (i)：projectors + traces（Lecture 20 的 $\mu$-pair）**
> 1. 在每个 vertex 插 $P_R$ 或 $P_L$，读出对应的 physical helicities（antiparticle 反读）。
> 2. Conjugate 时 projector 留在 $\gamma$ 右边；用 completeness（$m=0$：$\sum u\bar u=\slashed p$，$\sum v\bar v=\slashed p$）求和；$P^2=P$ 合并 ⇒ 每条 line 一个带 $\frac12(1\pm\gamma^5)$ 的 trace。**不乘 $\frac14$。**
> 3. Traces 用 $$\mathrm{tr}[\gamma^\alpha\gamma^\beta\gamma^\gamma\gamma^\delta\gamma^5]=-4i\epsilon^{\alpha\beta\gamma\delta}$$symmetric × antisymmetric $=0$；$\epsilon\epsilon$ contraction 系数 $-2$（Minkowski）。
> 4. CM 中写出 polarized $|\mathcal M|^2$ 与 $d\sigma/d\Omega$；用 parity（全部 helicities 反号）得其余；用 $J_z$ 检查 $\theta=0,\pi$ 的 zeros；average 后等于 D4 的 unpolarized 结果。

> [!derivation] 推导
> **Yukawa vertex flips helicity（HW11 P1(a) 的 route）：**
> $\bar u(p')u(p)=\bar u(p')(P_R+P_L)u(p)=\bar u(p')P_RP_Ru(p)+\bar u(p')P_LP_Lu(p)$（$P_R+P_L=1$，$P^2=P$）
> $\bar u(p')P_R=(P_Lu(p'))^\dagger\gamma^0=\bar u_L(p')$（$\gamma^0P_R=P_L\gamma^0$，$P^\dagger=P$）
> $\Rightarrow\bar u(p')u(p)=\bar u_L(p')u_R(p)+\bar u_R(p')u_L(p)$；一般地 $\bar u_{\lambda'}(p')u_\lambda(p)=\bar u(p')P_{-\lambda'}P_\lambda u(p)=0$ unless $\lambda'=-\lambda$（$P_RP_L=0$）。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-10|Theorem §C14.6.10]]
> （helicity = chirality：在 Weyl basis $\gamma^5\gamma^0\gamma^i=\mathrm{diag}(\sigma^i,\sigma^i)=2S^i$，把 $\slashed pu=Mu$ 乘 $\gamma^5\gamma^0$：$\gamma^5u=\frac{|\mathbf p|}E2h\,u+\frac ME\gamma^5\gamma^0u\to2h\,u$。）[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-9|Theorem §C14.6.9]]
>
> **QED vertex conserves：** $$\bar u_{\lambda'}\gamma^\mu u_\lambda=\bar uP_{-\lambda'}\gamma^\mu P_\lambda u=\bar u\gamma^\mu P_{\lambda'}P_\lambda u$$（$P_{-\lambda'}\gamma^\mu=\gamma^\mu P_{\lambda'}$）$=0$ unless $\lambda'=\lambda$。[[§C14.6 Helicity Conservation at the QED Vertex#^thm-c14-6-4|Theorem §C14.6.4]]
>
> **Explicit spinors（P1(c)(d)）：**
> $f(\boldsymbol\sigma\cdot\mathbf p)\xi_\pm=f(\pm|\mathbf p|)\xi_\pm$ ⇒ $u_R=(\sqrt{E-|\mathbf p|}\xi_+,\sqrt{E+|\mathbf p|}\xi_+)$，$u_L=(\sqrt{E+|\mathbf p|}\xi_-,\sqrt{E-|\mathbf p|}\xi_-)$
> $E-|\mathbf p|=\frac{M^2}{E+|\mathbf p|}\to0$，$E+|\mathbf p|\to2E$ ⇒ $u_R=\sqrt{2E}(0,0,\xi_+)^{\mathsf T}$，$u_L=\sqrt{2E}(\xi_-,0,0)^{\mathsf T}$
> $\bar u=u^\dagger\gamma^0$ 交换上下两半 ⇒ $\bar u_R=\sqrt{2E}(\xi_+^\dagger,0)$ 只与 upper（$u_L$）相乘 ⇒ $\bar u_Ru_R=0$，$\bar u_R(b)u_L(a)=2E\xi_+^\dagger(b)\xi_-(a)$。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-2|Theorem §C14.11.2]], [[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-3|Theorem §C14.11.3]]
>
> **Inner products（P1(e)）：**
> $\bar u_R(p')u_L(p)=2E(c,s)^\ast\cdot(0,1)=2Es$；$\bar u_R(k')u_L(k)=2E(s,-c)\cdot(-1,0)=-2Es$；$\bar u_R(p')u_L(k)=2E(c,s)\cdot(-1,0)=-2Ec$；$\bar u_R(k')u_L(p)=2E(s,-c)\cdot(0,1)=-2Ec$（$-\hat{\mathbf n}$ direction 是 $(\pi-\theta,\varphi+\pi)$，$\cos\frac{\pi-\theta}2=\sin\frac\theta2$，$e^{i\pi}=-1$）。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-5|Theorem §C14.11.5]]
>
> **$\mathcal M_{RR;LL}$、$\mathcal M_{LR;LR}$（P1(f)，HW11 bra：$t$ sign $-1$，$u$ sign $+1$）：**
> - spinor factors：$RR;LL$：$t$：$\bar u_R(p')u_L(p)\,\bar u_R(k')u_L(k)=-4E^2s^2$；$u$：$\bar u_R(p')u_L(k)\,\bar u_R(k')u_L(p)=4E^2c^2$；$LR;LR$：$t$ 为 $0$，$u$：$\bar u_L(p')u_R(k)\,\bar u_R(k')u_L(p)=-4E^2c^2$
> - $$i\mathcal M_{RR;LL}=(-1)(-g^2)(-4E^2s^2)\frac{i}{-4E^2s^2}+(+1)(-g^2)(4E^2c^2)\frac{i}{-4E^2c^2}=ig^2+ig^2=2ig^2$$
> - $i\mathcal M_{LR;LR}=(+1)(-g^2)(-4E^2c^2)\frac{i}{-4E^2c^2}=-ig^2$
> - 每个 diagram 的 spinor factor（up to sign）正好等于 propagator 的 denominator ⇒ 与 angle、energy 无关。[[§C14.11 Helicity Amplitudes in Yukawa Theory#^thm-c14-11-8|Theorem §C14.11.8]]
>
> **Forward vertex（P2(b)，Gordon at $q=0$）：**
> $$\bar u(p')\gamma^\mu u(p)=\bar u(p')\bigl[\frac{(p'+p)^\mu}{2m}+\frac{i\sigma^{\mu\nu}q_\nu}{2m}\bigr]u(p)$$$q=p'-p$（Gordon，→ B5）
> $q=0$：$\bar u_{\lambda'}(p)\gamma^\mu u_\lambda(p)=\frac{p^\mu}m\bar u_{\lambda'}(p)u_\lambda(p)$
> $$\bar u_{\lambda'}u_\lambda=\xi_{\lambda'}^\dagger[\sqrt{p\cdot\bar\sigma}\sqrt{p\cdot\sigma}+\sqrt{p\cdot\sigma}\sqrt{p\cdot\bar\sigma}]\xi_\lambda=2m\,\delta_{\lambda\lambda'}$$（$(p\cdot\sigma)(p\cdot\bar\sigma)=m^2$，roots commute）⇒ $2p^\mu\delta_{\lambda\lambda'}$，$m$ 消掉。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-2|Theorem §C14.12.2]]
>
> **Polarized $\mu$ pair by traces（Lecture 20）：**
> $$|\mathcal M_{RR}|^2=\frac{e^4}{q^4}\mathrm{tr}[\slashed p'\gamma^\mu\slashed p\gamma^\nu\tfrac{1+\gamma^5}2]\,\mathrm{tr}[\slashed k\gamma_\mu\slashed k'\gamma_\nu\tfrac{1+\gamma^5}2]$$（projectors 合并，无 $\frac14$）
> $$=\frac{e^4}{q^4}\bigl[4S^{\mu\nu}S'_{\mu\nu}+(-2i)^2\epsilon^{\mu\rho\nu\sigma}\epsilon_{\mu\alpha\nu\beta}p'_\rho p_\sigma k^\alpha k'^\beta\bigr]$$（sym × antisym $=0$；$S^{\mu\nu}=p'^\mu p^\nu+p'^\nu p^\mu-g^{\mu\nu}p\cdot p'$，$S'$ 同理）
> $4S\cdot S'=8[(p'\cdot k)(p\cdot k')+(p'\cdot k')(p\cdot k)]$（D4 的 contraction，$M=0$）
> $$\epsilon^{\mu\rho\nu\sigma}\epsilon_{\mu\alpha\nu\beta}=-2(\delta^\rho_\alpha\delta^\sigma_\beta-\delta^\rho_\beta\delta^\sigma_\alpha)$$ ⇒ $\epsilon\epsilon$ 项 $=(-4)(-2)[(p'\cdot k)(p\cdot k')-(p'\cdot k')(p\cdot k)]$
> $\Rightarrow|\mathcal M_{RR}|^2=\frac{16e^4}{q^4}(p\cdot k')(p'\cdot k)$；CM $p\cdot k'=p'\cdot k=E^2(1+\cos\theta)$，$q^2=4E^2$ ⇒ $e^4(1+\cos\theta)^2$。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-4|Theorem §C14.7.4]], [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-5|Theorem §C14.7.5]], [[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-6|Theorem §C14.7.6]]

> [!example] HW 实例
> - **HW11 P1(a)**：插入 $1=P_R+P_L$，$\gamma^0P_R=P_L\gamma^0$ ⇒ $\bar u(p')u(p)=\bar u_L(p')u_R(p)+\bar u_R(p')u_L(p)$；Weyl basis 证明 $E\gg M$ 时 $P_R$ ↔ $h=+\frac12$；结果 $\lambda'=-\lambda$。
>
> ![[ph-qft-c8b-11-1.svg|480]]
> *HW11 P1(b)：Yukawa $f(p,\lambda)f(k,\mu)\to f(p',\lambda')f(k',\mu')$ 的 $t$、$u$ diagrams，helicity 写在每条 external line 末端；每个 Yukawa vertex 翻转 helicity ⇒ $t$ 要 $\lambda'=-\lambda$、$\mu'=-\mu$，$u$ 要 $\mu'=-\lambda$、$\lambda'=-\mu$。*
>
> - **HW11 P1(b)**：$t$-diagram 要 $\lambda'=-\lambda$、$\mu'=-\mu$；$u$-diagram 要 $\mu'=-\lambda$、$\lambda'=-\mu$；列表得 6 of 16（见公式）。
> - **HW11 P1(c)(d)**：$u_R=\sqrt{2E}(0,0,\xi_+)^{\mathsf T}$，$u_L=\sqrt{2E}(\xi_-,0,0)^{\mathsf T}$；$\gamma^0$ 交换上下 ⇒ $\bar u_Ru_R=\bar u_Lu_L=0$，$\bar u_R(b)u_L(a)=2E\,\xi_+^\dagger(b)\xi_-(a)$。
> - **HW11 P1(e)**：directions $p:(0,\cdot)$，$k:(\pi,0)$，$p':(\theta,0)$，$k':(\pi-\theta,\pi)$；结果 $2Es$，$-2Es$，$-2Ec$，$-2Ec$。
> - **HW11 P1(f)**：bra $\langle0|a_{p'}a_{k'}$：$t$ 7 swaps（$-1$），$u$ 6 swaps（$+1$）；propagators $\frac{i}{-4E^2s^2}$、$\frac{i}{-4E^2c^2}$（$m_\phi$ 忽略，$\theta\neq0,\pi$）；结果 $\mathcal M_{RR;LL}=2g^2$，$\mathcal M_{LR;LR}=-g^2$（course bra：$-2g^2$、$+g^2$）。
> - **HW11 P1(g)**（spin average by explicit helicity sum）：方法 = 步骤 7（average 4 个 initial、求和 final；两个 diagrams 都贡献的 amplitudes 要 coherent 相加）；结果此处不写。
> - **HW11 P2(b)**：Gordon at $q=0$ ⇒ $2p^\mu\delta_{\lambda\lambda'}$（mass-independent，$m\to0$ 也成立）。
> - **HW11 P2(c)**：$\theta\to0$：$t$-term $\sim1/\theta^2$ 主导；两个 vertices 近似 $2p^\mu\delta_{\lambda\lambda'}$、$2k_\mu\delta_{\mu\mu'}$ ⇒ $i\mathcal M\approx-\frac{4ie^2(p\cdot k)}{(p-p')^2}\delta_{\lambda\lambda'}\delta_{\mu\mu'}$（HW11 bra）⇒ $RR;RR$、$LL;LL$、$RL;RL$、$LR;LR$。
> - **HW11 P2(d)**：$\theta\to\pi$：$u$-term 主导，$\delta_{\lambda\mu'}\delta_{\mu\lambda'}$ ⇒ $RR;RR$、$LL;LL$、$LR;RL$、$RL;LR$（沿 $\mathbf p$ 出射的 electron 带 $\lambda$）。

> [!caution] 易错点
> - $\bar u_R\neq\bar uP_R$：$\overline{u_R}=\bar uP_L$；写错会得到 "Yukawa conserves helicity"。
> - Chiral basis 中 right-handed 在**下**两分量。
> - Antiparticle：$v_R$ 是 left-handed positron；$e^-_Re^+_R$ 不 annihilate。
> - Helicity = chirality 只在 $m=0$ / $E\gg m$；massive 时 helicity 是 frame-dependent。
> - 单个 amplitude 的 sign 依赖 bra 与 azimuth；HW11 用非 adjoint bra（overall sign 反）；$\theta\to0$ 时 $k'$ 的 $\varphi=\pi$ two-spinors 趋向 $-\xi(k)$，forward amplitude 变号但 moduli 不变。[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^cau-c14-12-2|§C14.12, Caution: The phases of the helicity two-spinors near the forward direction]]
> - 一个 polarized configuration 不乘 $\frac14$；$\epsilon\epsilon$ contraction 有 $-2$；$\epsilon$-term 的 momenta 次序跟着 fermion line。
> - $m_\phi$ 或 fermion mass 只有在 $|t|,|u|\gg m^2$ 时可丢；$\theta\to0$ 时 $t\to0$，不能丢。
> - Labels：$\mathcal M_{\lambda'\mu';\lambda\mu}$ outgoing 在前；$u$-channel 中 $p$ 的 vertex 连到 $k'$，条件联系 $\lambda$ 与 $\mu'$。

> [!remark] 自检
> - $|\bar u_R(p')u_L(p)|^2=2p\cdot p'=-t$（massless）；$|\bar u_R(p')u_L(p)|=2E|\sin\frac\theta2|=\sqrt{-t}$。
> - 对 helicities average/求和必须回到 D4 的 unpolarized 结果：$\frac14[2e^4(1+\cos\theta)^2+2e^4(1-\cos\theta)^2]=e^4(1+\cos^2\theta)$。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-7|Theorem §C14.7.7]]
> - $J_z$ conservation 给出 zeros：$e^-_Re^+_L$（$J_z=+1$）在 $\theta=0$ 不能产生 $\mu^-_L\mu^+_R$（$J_z=-1$）⇒ $(1-\cos\theta)^2$ 在 $\theta=0$ 为零。[[§C14.7 Polarized Cross Sections for Muon Pair Production#^thm-c14-7-8|Theorem §C14.7.8]]
>
> ![[ph-qft-c8-13-2.svg|460]]
> *$\theta=0$ 时沿 beam axis 的 spins（thick）与 momenta（thin）：initial $e^-_Re^+_L$ 有 $J_z=+1$；正前方只能产生 $\mu^-_R\mu^+_L$（$J_z=+1$），$\mu^-_L\mu^+_R$（$J_z=-1$）被禁止 ⇒ $(1-\cos\theta)^2$ 在 $\theta=0$ 为零。*
>
> - Parity：所有 helicities 反号，$|\mathcal M|^2$ 不变（$e^-_Le^+_R\to\mu^-_L\mu^+_R$ 也是 $(1+\cos\theta)^2$）。
> - 计数：Yukawa $ff\to ff$ 恰好 6 个非零；QED $e^+e^-\to\mu^+\mu^-$ 恰好 4 个非零（16 个中）。

> [!abstract] PS 对照
> - High-energy spinors (3.52)–(3.53) p. 47；helicity two-spinors p. 68（(3.134) 前）。
> - Helicity structure of $e^+e^-\to\mu^+\mu^-$ (5.17)–(5.29) pp. 142–145：PS 用 projectors $\frac{1\pm\gamma^5}2$ 与 traces；$\epsilon^{0123}=+1$ 与 course 相同，所以 $\epsilon$-trace 的 sign 可直接用。
> - PS 的 labels：$e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$ = Lecture 19–20。
> - Helicity selection rules 作为一般规则不在 PS 中（catalogue 的 gap list：PS 只在 pp. 141–146、165–166 给实例）；HW11 的 Yukawa / Møller 设定要自己按步骤做。PS 的 Gordon identity = Problem 3.2 p. 72（$q=p'-p$，$\sigma^{\mu\nu}=\frac i2[\gamma^\mu,\gamma^\nu]$）。

## E. Kinematics & observables

### E1 Mandelstam & kinematics
*覆盖：Lectures 1–2, 15, 21 · HW1 P4–P5, HW10（kinematics preamble）, HW11 P3, HW12 P2(c), HW13 P2–P3 · PS §5.4 pp. 156–158 · ★*

> [!principle] 这块解决什么题
> - "Express … in terms of $s,t,u$" / "evaluate in the CM frame"：每个 trace 结果的最后一步（HW11 P3(a)，HW12 P2(b)–(c)，HW13 P2(a)，P3(c)）。Light version："express $p_2\cdot p_3$ in Mandelstam variables" → $\frac12(m_2^2+m_3^2-u)$。
> - "Show $s+t+u=\sum_im_i^2$"（HW11 P3(b)）；light version："$s+t+u=$ ?"（massless 0，equal masses $4m^2$，$e^+e^-\to\gamma\gamma$ $2m^2$）。
> - Fixed target / invariant mass："CM energy of $m_1$ on $m_2$ at rest"（HW1 P4(a)，P5(b)），"why colliders beat fixed targets"（HW1 P5(c)），"$t$ in the lab in terms of $E_4$"（HW1 P5(e)），"elastic, CM: $t=$ ?"（HW1 P5(f)）。
> - "How many independent invariants for $2\to3$ massless scattering?" → 5（HW11 P3(c)）。
> - "Which channel?"：internal line 的 $q^2$ 等于哪个 Mandelstam variable（每个 tree diagram；→ C5）。

> [!definition] 概念
> - **On-shell four-momentum.** $p^\mu=(E,\mathbf p)$，$p^2=E^2-|\mathbf p|^2=m^2$，$E>0$。一个 $2\to2$ process 有四个 on-shell momenta 和 momentum conservation $p_1+p_2=p_3+p_4$。Lorentz scalar $p_i\cdot p_j$ 与 frame 无关，所以"compute invariants, not transformations"：在最方便的 frame（lab、CM）里算 scalar，结果在每个 frame 都对 — [[§C1.5 Vectors, Tensors and Index Notation#^rem-c1-5-1|§C1.5, Remark: Compute invariants, not transformations]]。
> - **Mandelstam variables** $s,t,u$：三个 Lorentz scalar（mass dimension 2），由 external momenta 组成。
>   - $s$ 是 CM energy 的平方：CM frame 定义为 total three-momentum 为零的 frame，那里 $p_1+p_2=(E_{\rm cm},\mathbf 0)$，所以 $s=E_{\rm cm}^2$ — [[§C10.3 The Cross Section#^def-c10-3-6|Def. §C10.3.6]]。
>   - $t=q^2$ 是 momentum transfer $q=p_1-p_3=p_4-p_2$ 的平方；$u$ 是把两个 outgoing momenta 互换后的 $t$ — [[§C1.5 Vectors, Tensors and Index Notation#^def-c1-5-2|Def. §C1.5.2]]。
>   - 哪个 outgoing 叫 $p_3$ 是约定：$t$ 通常由"最相似"的 in/out particles 组成（PS p. 156）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-1|Def. §C13.14.1]]。
>
> ![[ph-qft-c8-20-2.svg|460]]
> *一般 $2\to2$ process 的 labels（PS / Lecture 21 letters：$p,p'$ in，$k,k'$ out，time 向上），以及每个 Mandelstam variable 由哪一对 momenta 组成：$s$ 是两个 incoming，$t$ 是 $p$ 与 outgoing $k$，$u$ 是 $p$ 与 outgoing $k'$。*
>
> - **为什么只有两个独立 invariant.** 4 个 momenta 有 10 个 $p_i\cdot p_j$（$i\le j$）：4 个由 mass shell 固定，其余 6 个都能写成 masses 和 $s,t,u$，而 $s+t+u=\sum m_i^2$ 又去掉一个。因此 spinless 或 spin-summed 的 $2\to2$ $\overline{|\mathcal M|^2}$ 是 $s,t$ 两个变量的函数 — [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-7|Theorem §C10.1.7]], [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]。
> - **Channel.** 一个 $2\to2$ tree diagram 只含一条 internal line 时，这条线的 momentum 平方是 $s$、$t$ 或 $u$ 之一：$s$-、$t$-、$u$-channel — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-2|Def. §C13.14.2]]。它的 propagator 是 $\frac{i}{x-m^2}$，$x\in\{s,t,u\}$；哪个 denominator 最接近零，哪个 diagram 主导 angular dependence — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^ex-c13-14-1|Example §C13.14.1]]。
>
> ![[ph-qft-c8-20-3.svg|460]]
> *只含一条 virtual scalar（dashed）的三个 tree diagrams：$s$-、$t$-、$u$-channel，internal momentum 分别是 $p+p'$、$k-p$、$k'-p$；下面是 propagator factor 和它在哪里最大（$t$-channel 在 $\theta\to0$，$u$-channel 在 $\theta\to\pi$）。*
>
> - **Physical region.** Threshold：$E_{\rm cm}>\sum m_{\rm final}$ — [[§C10.3 The Cross Section#^thm-c10-3-12|Theorem §C10.3.12]]。
>   - Masses equal in pairs（$m_1=m_2$，$m_3=m_4$，包括所有 elastic 情形）时 $t=-|\mathbf p_1-\mathbf p_3|^2\le0$，$u\le0$：spacelike，所以 massive particle 在 $t$/$u$-channel 永远不 on shell，$i\epsilon$ 可以丢 — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-8|Theorem §C10.4.8]]。
>   - $t=0$ 是 forward，$u=0$ 是 backward（equal masses）；massless photon 在 $t\to0$ 接近 on shell → forward peak（→ E4）。
>   - Photon 的 $s$-channel pole $s=0$ 在 annihilation 中永远到不了（$s=E_{\rm cm}^2\ge$ initial pair 的 rest energy 平方）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-4|Theorem §C13.14.4]]。
> - **Källén function** $\lambda(x,y,z)$：一个对称 polynomial，两体 CM momentum 和 flux factor 都由它给出 — [[§C10.4 Two-Body Scattering Kinematics#^def-c10-4-1|Def. §C10.4.1]]。
> - **$k$-particle invariants.** $n$ 个 external particles 时把 incoming momenta 记作 $-p_1,-p_2$（all outgoing），$\sum_ip_i=0$，$s_{i_1\dots i_k}=(p_{i_1}+\dots+p_{i_k})^2$ — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^def-c13-15-1|Def. §C13.15.1]]。

> [!theorem] 公式
> Labels（每题先写出来）：Def §C1.5.2 用 $1+2\to3+4$；Lecture 21 / PS p. 156 用 $p,p'$ in，$k,k'$ out，$t=(k-p)^2$，$u=(k'-p)^2$；HW12 Bhabha / HW13 $e^+e^-\to\gamma\gamma$ 用 $e^-(p)e^+(k)\to(p')(k')$，$t=(p-p')^2$，$u=(p-k')^2$。
> - $s=(p_1+p_2)^2=(p_3+p_4)^2$，$t=(p_1-p_3)^2=(p_4-p_2)^2$，$u=(p_1-p_4)^2=(p_3-p_2)^2$ — [[§C1.5 Vectors, Tensors and Index Notation#^def-c1-5-2|Def. §C1.5.2]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-1|Def. §C13.14.1]]
> - $s+t+u=m_1^2+m_2^2+m_3^2+m_4^2$ — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]
> - $p_1\cdot p_2=\frac12(s-m_1^2-m_2^2)$，$p_3\cdot p_4=\frac12(s-m_3^2-m_4^2)$
>   - $p_1\cdot p_3=\frac12(m_1^2+m_3^2-t)$，$p_2\cdot p_4=\frac12(m_2^2+m_4^2-t)$
>   - $p_1\cdot p_4=\frac12(m_1^2+m_4^2-u)$，$p_2\cdot p_3=\frac12(m_2^2+m_3^2-u)$ — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]
> - Sign rule：in–in、out–out pair $=+\frac12(s-\dots)$；in–out pair $=-\frac12(t\text{ or }u-\dots)$ — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]
> - HW12/HW13 labels，四个 mass 都是 $m$：$p\cdot k=\frac12(s-2m^2)$，$p\cdot p'=\frac12(2m^2-t)$，$p\cdot k'=\frac12(2m^2-u)$
>   - $e^+e^-\to\gamma\gamma$（masses $m,m,0,0$）：$p\cdot k=\frac12(s-2m^2)$，$p\cdot p'=\frac12(m^2-t)$，$p\cdot k'=\frac12(m^2-u)$，$s+t+u=2m^2$ — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]], [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-1|Theorem §C13.25.1]]
> - Massless：$s=2p_1\cdot p_2$，$t=-2p_1\cdot p_3$，$u=-2p_1\cdot p_4$，$s+t+u=0$ — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]
> - CM，四个 mass 相等，$|\mathbf p|$ 每个，$\theta=\angle(\mathbf p_1,\mathbf p_3)$：$s=4E^2=E_{\rm cm}^2$，$t=-2\mathbf p^2(1-\cos\theta)=-4\mathbf p^2\sin^2\frac\theta2$，$u=-2\mathbf p^2(1+\cos\theta)$，$\mathbf p^2=\frac14E_{\rm cm}^2-m^2$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-7|Theorem §C13.14.7]]
> - CM，massless：$t=-\frac s2(1-\cos\theta)$，$u=-\frac s2(1+\cos\theta)$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-7|Theorem §C13.14.7]]
> - Elastic，CM（$m_3=m_1$，$m_4=m_2$），$p'=|\mathbf p_1'|$：$t=-2p'^2(1-\cos\theta')=-4p'^2\sin^2\frac{\theta'}2\le0$ — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]
> - Fixed target（2 at rest）：$s=E_{\rm cm}^2=m_1^2+m_2^2+2m_2E_{\rm lab}$；$t=m_2^2+m_4^2-2m_2E_4$；elastic $t=-2m_4(E_4-m_4)$ — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]], [[§C10.3 The Cross Section#^def-c10-3-6|Def. §C10.3.6]]
> - $e^+$（lab energy $E$）on $e^-$ at rest：$E_{\rm cm}=\sqrt{2m_e(E+m_e)}$，units restored $\sqrt{2m_ec^2(E+m_ec^2)}$ — [[§C1.2 Natural Units and Dimensional Analysis#^ex-c1-2-1|Example §C1.2.1]]
> - CM momentum from the lab：$p'=m_2p_{\rm lab}/E_{\rm cm}$ — [[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-2|Example §C1.5.2]]
> - Källén：$\lambda(x,y,z)=x^2+y^2+z^2-2xy-2xz-2yz=(x-y-z)^2-4yz$ — [[§C10.4 Two-Body Scattering Kinematics#^def-c10-4-1|Def. §C10.4.1]]
> - Two-body CM：$$|\mathbf p_1|=|\mathbf p_2|=\frac{\lambda^{1/2}(E_{\rm cm}^2,m_1^2,m_2^2)}{2E_{\rm cm}}=\frac{\sqrt{[E_{\rm cm}^2-(m_1+m_2)^2][E_{\rm cm}^2-(m_1-m_2)^2]}}{2E_{\rm cm}}$$ $E_1=\frac{E_{\rm cm}^2+m_1^2-m_2^2}{2E_{\rm cm}}$，$E_2=\frac{E_{\rm cm}^2+m_2^2-m_1^2}{2E_{\rm cm}}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-2|Theorem §C10.4.2]]
> - Invariant flux（collinear）：$$E_AE_B|\mathbf v_A-\mathbf v_B|=\sqrt{(p_A\cdot p_B)^2-m_A^2m_B^2}=E_{\rm cm}|\mathbf p_A|=\frac12\lambda^{1/2}(E_{\rm cm}^2,m_A^2,m_B^2)$$ — [[§C10.3 The Cross Section#^thm-c10-3-7|Theorem §C10.3.7]], [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-3|★ Theorem §C10.4.3]]
> - $n$ particles，all outgoing：$s_I=s_{\bar I}$（$\bar I$ = complement）
>   - 5 massless：every invariant is 0 or $s_{ij}=2p_i\cdot p_j$（10 个）
>   - row sums $R_i:\sum_{j\ne i}s_{ij}=0$，$\sum_{i<j}s_{ij}=0$，5 independent（e.g. $s_{12},s_{23},s_{34},s_{45},s_{15}$）[[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-2|Theorem §C13.15.2]], [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-3|Theorem §C13.15.3]], [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-4|Theorem §C13.15.4]]
> - 一般 $n\ge4$：$3n-10$ independent invariants（HW11 analysis 的补充，不在 solution 里；$n=4,5,6$ 由 `tools/verify_E.py` 数值验证）

> [!model] 步骤
> 1. **写 labels**：哪两个 in，哪两个 out，哪个 outgoing 配 $t$；题目的 labels（HW12/13）和 PS/course 的 letters 不同，先改名再抄公式。
> 2. **每个 dot product 换成 invariant**：in–in/out–out $=+\frac12(s-m^2-m^2)$，in–out $=-\frac12(t\text{ or }u-m^2-m^2)$；哪个是 $t$ 哪个是 $u$ 看 pair 属于哪个定义。
> 3. **用 $s+t+u=\sum m_i^2$** 消去一个变量（或检查结果）。
> 4. **要 angle 时进 CM frame**：$E_{\rm cm}=\sqrt s$；两体 momentum 用 Källén（equal masses 时 $|\mathbf p|^2=\frac s4-m^2$）；$t,u$ 用 CM forms。
> 5. **Fixed target / invariant mass**：在 lab 写 $p_{\rm tot}$，平方，用 $E^2-\mathbf p^2=m^2$，再等于 CM 中的 $E_{\rm cm}^2$；$t$ 选含 target 的 pair，$t=(p_4-p_2)^2$。
> 6. **Channel**：internal line 的 momentum 平方是哪个 variable，propagator 就是 $\frac{i}{x-m^2}$，$x\in\{s,t,u\}$。
> 7. **$n$ 个 particles**：all outgoing，$s_I=s_{\bar I}$ 化到 two-particle invariants，constraints = row sums，count = components − conservation − Lorentz。

> [!derivation] 推导
> - **$s+t+u$** — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]：
>   $s+t+u=(p_1+p_2)^2+(p_1-p_3)^2+(p_1-p_4)^2$
>   $=3p_1^2+p_2^2+p_3^2+p_4^2+2p_1\cdot(p_2-p_3-p_4)$（展开）
>   $=3m_1^2+m_2^2+m_3^2+m_4^2-2p_1^2$（conservation：$p_2-p_3-p_4=-p_1$）
>   $=\sum_im_i^2$。
> - **一个 in–out dot product** — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]：$t=(p_1-p_3)^2=m_1^2+m_3^2-2p_1\cdot p_3$ ⇒ $p_1\cdot p_3=\frac12(m_1^2+m_3^2-t)$；$t=(p_4-p_2)^2$ ⇒ $p_2\cdot p_4=\frac12(m_2^2+m_4^2-t)$。
>
> ![[ph-qft-rev-e1-1.svg|520]]
> *同一个 $1+2\to3+4$ 在两个 frame 中。(a) Lab frame，2 at rest：$s$ 和 $t$ 由 lab energies 给出（HW1 P4–P5）。(b) CM frame，$\mathbf p_1+\mathbf p_2=\mathbf 0$，$\theta=\angle(\mathbf p_1,\mathbf p_3)$。(c) Equal masses：$|\mathbf k|=|\mathbf p|$，$\mathbf p-\mathbf k$ 是 isosceles triangle 的底边，所以 $t=-4\mathbf p^2\sin^2\frac\theta2$；$u$ 把 $\mathbf k$ 换成 $-\mathbf k$。*
>
> - **CM，equal masses** — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-7|Theorem §C13.14.7]]：$p_1=(E,\mathbf p)$，$p_3=(E,\mathbf k)$，$|\mathbf k|=|\mathbf p|$（elastic，equal energies）
>   $t=(p_1-p_3)^2=(E-E)^2-|\mathbf p-\mathbf k|^2$
>   $=-(2\mathbf p^2-2\mathbf p^2\cos\theta)=-2\mathbf p^2(1-\cos\theta)$
>   $=-4\mathbf p^2\sin^2\frac\theta2$（$1-\cos\theta=2\sin^2\frac\theta2$）；$u$：$\mathbf k\to-\mathbf k$，$\cos\theta\to-\cos\theta$。Massless：$\mathbf p^2=E^2=\frac s4$。
> - **Fixed target** — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]：$p_1=(E_{\rm lab},\mathbf p_{\rm lab})$，$p_2=(m_2,\mathbf 0)$
>   $s=(E_{\rm lab}+m_2)^2-\mathbf p_{\rm lab}^2=m_1^2+m_2^2+2m_2E_{\rm lab}$（$E_{\rm lab}^2-\mathbf p_{\rm lab}^2=m_1^2$）；
>   $t=(p_4-p_2)^2=m_4^2+m_2^2-2p_2\cdot p_4=m_2^2+m_4^2-2m_2E_4$。
> - **CM momentum via Källén** — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-2|Theorem §C10.4.2]]：$E_1+E_2=\sqrt s$，$E_1^2-E_2^2=m_1^2-m_2^2$（equal $|\mathbf p|$）
>   ⇒ $E_1-E_2=\frac{m_1^2-m_2^2}{\sqrt s}$ ⇒ $E_1=\frac{s+m_1^2-m_2^2}{2\sqrt s}$
>   ⇒ $$|\mathbf p_1|^2=E_1^2-m_1^2=\frac{(s+m_1^2-m_2^2)^2-4sm_1^2}{4s}=\frac{\lambda(s,m_1^2,m_2^2)}{4s}$$（$\lambda=(x-y-z)^2-4yz$ with $x=s$，$y=m_2^2$，$z=m_1^2$，对称）。
> - **Invariant flux** — [[§C10.3 The Cross Section#^thm-c10-3-7|Theorem §C10.3.7]], [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-3|★ Theorem §C10.4.3]]：CM 中 $\mathbf p_B=-\mathbf p_A$
>   $$E_AE_B|\mathbf v_A-\mathbf v_B|=E_AE_B\bigl(\frac{|\mathbf p_A|}{E_A}+\frac{|\mathbf p_A|}{E_B}\bigr)=|\mathbf p_A|(E_A+E_B)=E_{\rm cm}|\mathbf p_A|$$
>   $=\frac12\lambda^{1/2}(s,m_A^2,m_B^2)$（上一条）$=\sqrt{(p_A\cdot p_B)^2-m_A^2m_B^2}$（$p_A\cdot p_B=\frac12(s-m_A^2-m_B^2)$，$\lambda=(s-m_A^2-m_B^2)^2-4m_A^2m_B^2$）。
> - **HW1 P5(d)：$p'=m_2p_{\rm lab}/E_{\rm cm}$** — [[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-2|Example §C1.5.2]]：$T_{\mu\nu}=\varepsilon_{\mu\nu\rho\sigma}(p_1+p_2)^\sigma(p_1-p_2)^\rho$ 是 tensor；boost 沿 axis 1 时 transverse component $T_{23}$ 不变。只有 $\{\rho,\sigma\}=\{0,1\}$ 贡献：bracket $(p_1+p_2)^1(p_1-p_2)^0-(p_1+p_2)^0(p_1-p_2)^1$
>   lab：$p_{\rm lab}(E_{\rm lab}-m_2)-(E_{\rm lab}+m_2)p_{\rm lab}=-2m_2p_{\rm lab}$
>   CM：$0-E_{\rm cm}\cdot2p'=-2E_{\rm cm}p'$ ⇒ $p'=m_2p_{\rm lab}/E_{\rm cm}$。
> - **Count of invariants**：$n$ 个 four-vectors $4n$ components，$-n$（mass shells）$-4$（conservation）$-6$（Lorentz：3 rotations + 3 boosts）$=3n-10$；$n=4$：2（$s,t$），$n=5$：5。

> [!example] HW 实例
> - **HW1 P4**（$e^+$ of lab energy $E$ on $e^-$ at rest → $\gamma\gamma$；natural units）。Route（user）：lab $p_{e^+}=(E,\mathbf p)$，$p_{e^-}=(m_e,\mathbf 0)$，$p_{\rm tot}^2=(E+m_e)^2-\mathbf p^2=2m_e(E+m_e)$ = $E_{\rm CM}^2$
>   - (b) $m_e\to m_ec^2$：$E_{\rm CM}=\sqrt{2m_ec^2(E+m_ec^2)}$
>   - (c) CM 中两个 photon 背对背、massless ⇒ $E_\gamma=\frac12E_{\rm CM}=\sqrt{\frac12m_e(E+m_e)}$
>   - (d) $E=50$ MeV：$E_{\rm CM}^2\approx51.62$ MeV$^2$，$E_{\rm CM}\approx7.185$ MeV（DRAFT 写 7.19；精确值 7.1849），$E_\gamma\approx3.59$ MeV
>   - user 取 wavelength $\lambda=2\pi\hbar c/E_\gamma\approx345$ fm，official 取 $\hbar c/E_\gamma\approx55$ fm（差 $2\pi$，说清用哪个）[[§C1.2 Natural Units and Dimensional Analysis#^ex-c1-2-1|Example §C1.2.1]]。
> - **HW1 P5**（$m_1$ on $m_2$ at rest → $m_3,m_4$）。
>   - (b) $s=m_1^2+m_2^2+2m_2E_{\rm lab}$
>   - (c) high energy fixed target $E_{\rm cms}\approx\sqrt{2m_2E_{\rm lab}}\propto E_{\rm lab}^{1/2}$，head-on equal beams $2E_{\rm beam}$（linear）
>   - (d) $p'=m_2p_{\rm lab}/E_{\rm cms}$ via $T_{23}$（推导见上）
>   - (e) $q=p_4-p_2$ ⇒ $t=m_2^2+m_4^2-2m_2E_4$，elastic $-2m_4(E_4-m_4)$
>   - (f) elastic CMS：$|\mathbf p'|=|\mathbf q'|$，$E_1'=E_3'$ ⇒ $t=-4p'^2\sin^2(\theta'/2)$ — [[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]], [[§C1.5 Vectors, Tensors and Index Notation#^ex-c1-5-2|Example §C1.5.2]]。
>   - User 在 (d) 写 $\varepsilon_{2301}=+1$；course 是 $\varepsilon_{2301}=\varepsilon_{0123}=-1$，结果不受影响（两个 frame 同号）[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-5|§C1.5, Caution: The sign of ε⁰¹²³: these notes, Peskin–Schroeder and other books]]。
> - **HW10 kinematics preamble**：$p,p'\to k,k'$，$s=(p+p')^2$，$t=(p-k)^2$，$u=(p-k')^2$，equal masses $s+t+u=4m^2$；massless $s+t+u=0$（P1(c) 用到）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^def-c13-14-1|Def. §C13.14.1]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-7|Theorem §C13.14.7]]。
> - **HW11 P3(a)**（每个 $p_i\cdot p_j$ 由 masses 和 $s,t,u$ 给出）。Route：10 个 products，4 个是 $m_i^2$；$p_1\cdot p_2$、$p_1\cdot p_3$、$p_1\cdot p_4$ 由定义直接得；用 conservation 把 $s=(p_3+p_4)^2$，$t=(p_2-p_4)^2$，$u=(p_2-p_3)^2$ 得其余三个（结果即"公式"里的六个）[[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-1|Theorem §C13.15.1]]。
> - **HW11 P3(b)**：展开 $s+t+u=3p_1^2+2p_1\cdot(p_2-p_3-p_4)+p_2^2+p_3^2+p_4^2$，$p_2-p_3-p_4=-p_1$ ⇒ $\sum m_i^2$（PS (5.73)）[[§C1.5 Vectors, Tensors and Index Notation#^thm-c1-5-1|Theorem §C1.5.1]]。
>
> ![[ph-qft-c8a-14-1.svg|400]]
> *HW11 P3(c)：five massless particles 的十个 $s_{ij}$ 是 pentagon 的 edges 和 diagonals；五条 edges 可以自由选，每条 diagonal 由三条 edges 固定（例如 $s_{13}=s_{45}-s_{12}-s_{23}$）。*
>
> - **HW11 P3(c)**（five massless particles）。Route：
>   - all outgoing，$G_{ij}=p_i\cdot p_j$ 的 row sums 为零
>   - complement rule $s_I=s_J$ ⇒ $s_{12345}=0$，$s_{ijkl}=p_m^2=0$，$s_{ijk}=s_{lm}$
>   - 剩 10 个 $s_{ij}$；5 个 relations $R_i$ 独立，加起来 $\boxed{\sum_{i<j}s_{ij}=0}$
>   - free $s_{12},s_{23},s_{34},s_{45},s_{15}$（e.g. $s_{13}=s_{45}-s_{12}-s_{23}$）
>   - cross-check $5\times3-4-6=5$。
>   - **Result：10 invariants，5 independent** — [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-2|Theorem §C13.15.2]], [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-3|Theorem §C13.15.3]], [[§C13.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c13-15-4|Theorem §C13.15.4]]。
> - **HW12 P2(c) step 3**（Bhabha，CM，mass $m$ kept）：$s=4E^2=E_{\rm cm}^2$，$t=-2|\vec p|^2(1-\cos\theta)$，$u=-2|\vec p|^2(1+\cos\theta)$，$|\vec p|^2=\frac14E_{\rm cm}^2-m^2$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-7|Theorem §C13.14.7]]。
> - **HW13 P3 labels**：$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$，$s=(p+k)^2$，$t=(p-p')^2$，$u=(p-k')^2$，$s+t+u=2m^2$；$m=0$：$t=-2p\cdot p'$，$u=-2p\cdot k'$ — [[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-1|Theorem §C13.25.1]]。

> [!caution] 易错点
> - **Labels**：PS/Lecture 21 是 $p,p'$ in、$k,k'$ out；HW12/13 是 $p,k$ in、$p',k'$ out。同一个字母 $p'$ 在两套里一个是 incoming，一个是 outgoing：公式照抄前先改名。
> - **Sign**：in–out pair 是 $-\frac12(t-\dots)$，不是 $+\frac12$；massless $t=-2p_1\cdot p_3$。
> - **$t,u\le0$ 的证明要 masses equal in pairs**（$m_1=m_2$，$m_3=m_4$；elastic 也行）；四个 mass 都不同时不能默认 spacelike — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-8|Theorem §C10.4.8]]。
> - **Restoring units**：$m_e^2$ 项变成 $m_e^2c^4$，每个 additive term 同 dimension — [[§C1.2 Natural Units and Dimensional Analysis#^thm-c1-2-1|Theorem §C1.2.1]]。
> - **$\hbar c/E$ vs $2\pi\hbar c/E$**：差 $2\pi$（HW1 P4(d)：55 fm vs 345 fm）。
> - **$\varepsilon_{0123}=-1$**（course = PS，$\varepsilon^{0123}=+1$）[[§C1.5 Vectors, Tensors and Index Notation#^cau-c1-5-5|§C1.5, Caution: The sign of ε⁰¹²³: these notes, Peskin–Schroeder and other books]]。
> - **Five-particle count**：analogue of $s+t+u$ 是十个 $s_{ij}$ 之和为零，但完整的 constraints 是五个 row sums。
> - **$|\mathbf v_A-\mathbf v_B|$ 不是 relative velocity**，可以大于 1（head-on UR 时 → 2）[[§C10.3 The Cross Section#^cau-c10-3-2|§C10.3, Caution: The velocity difference is not a relative velocity]]。

> [!remark] 自检
> - $s+t+u=\sum m_i^2$（代入 CM forms：equal masses $4E^2-4\mathbf p^2=4m^2$）。
> - $t\to0$ at $\theta\to0$（forward），$u\to0$ at $\theta\to\pi$（equal masses）。
> - $s\ge(m_1+m_2)^2$；$\lambda\ge0$ above threshold。
> - Dimensions：$[s]=[t]=[u]=2$；$p\cdot k$ 是 mass$^2$。
> - $p'=m_2p_{\rm lab}/E_{\rm cm}$ 与 Källén 一致：$\lambda(s,m_1^2,m_2^2)=4m_2^2p_{\rm lab}^2$（fixed target）。

> [!abstract] PS 对照
> - PS §5.4 pp. 156–158：Mandelstam (5.69) p. 156（PS letters $p,p'\to k,k'$，$t=(k-p)^2$，$u=(k'-p)^2$）；massless dot products (5.70)；CM forms (5.72)；$s+t+u=\sum m_i^2$ (5.73) p. 158。
> - Channels：p. 157（"When a 2-body → 2-body diagram contains only one virtual particle … 'channel'"）。
> - PS 记号与 course 相同（$\varepsilon^{0123}=+1$，p. xx）；PS 不用 Källén 记号，course/vault 用 — [[§C10.4 Two-Body Scattering Kinematics#^def-c10-4-1|Def. §C10.4.1]]。
> - PS 的 $e^+e^-\to\gamma\gamma$ (5.105) 用 $p_1,p_2\to k_1,k_2$，与 HW13 letters 不同。

### E2 Crossing
*覆盖：Lectures 21–22 · HW13 P3(c)（另：HW13 P2(a) 的 alternative route，HW12 P2 $m=0$ 的两个 squares）· PS §5.4 pp. 154–156, (5.67)–(5.68); (5.105) p. 168 · ★*

> [!principle] 这块解决什么题
> - "Obtain $\frac14\sum|\mathcal M|^2$ for $e^+e^-\to\gamma\gamma$ from the Compton result (you may use the class result)"（HW13 P3(c)）；light version："crossing Compton to $e^+e^-\to\gamma\gamma$: what substitution and what sign?"
> - "Obtain $e^-\mu^-\to e^-\mu^-$ from $e^+e^-\to\mu^+\mu^-$"（Lecture 21；PS (5.70) → (5.71)）；light："which Mandelstam variables are exchanged?" → $s\leftrightarrow t$。
> - "State crossing symmetry" / "why is there a sign for fermions?" / "is it a statement about $|\mathcal M|^2$ only?"（Lecture 21 slides 17–19）。
> - 检查：一个 trace 结果 crossing 到另一个 process 后 positive 吗？

> [!definition] 概念
> - **Crossing symmetry**（principle）：initial state 里 momentum $p$ 的 particle $\phi$，与 final state 里 momentum $k=-p$ 的 antiparticle $\bar\phi$，在其余相同的 process 中有同一个 amplitude — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^pr-c13-14-1|Principle §C13.14.1]]。
>   - 两边都看作 external four-momenta 的函数：右边是左边的函数在 $p=-k$ 处的值。任何 external leg 都可以 cross，两个方向都行，也可以连续 cross 几条 leg。
> - **为什么成立**（proof idea，charged scalar）：field 有两项，$\hat a_{\mathbf p}e^{-ip\cdot x}$（annihilate incoming particle）和 $\hat b^\dagger_{\mathbf p}e^{+ip\cdot x}$（create outgoing antiparticle）。同一个 vertex 上用哪一项，只改 wave factor：$e^{-ip\cdot x}$ vs $e^{+ik\cdot x}$，在 $k=-p$ 时相等；vertices、internal lines 不变，diagrams 一一对应 — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^pr-c13-14-1|Principle §C13.14.1]]。
>
> ![[ph-qft-c8-20-1.svg|440]]
> *Crossing（after PS p. 155）：(a) incoming $\phi$，momentum $p$；(b) outgoing $\bar\phi$，momentum $k=-p$。Blob 和 $q_1,q_2,q_3$ 代表 diagram 的其余部分，两边相同；vertex 上的 momentum conservation 也相同。*
>
> - **Analytic continuation.** Real particles 有 $p^0>0$、$k^0>0$，所以 $k=-p$ 不可能两边都 physical：这是把在一个 physical region 算出的函数延拓到另一个 region。$\mathcal M$ 是 complex external momenta 的 analytic function，只有 isolated poles 和 branch cuts；tree amplitudes 和它们的 spin sums 是 rational functions（只有 propagator poles）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^pr-c13-14-2|Principle §C13.14.2]]。
> - **Fermion sign.** $\slashed p$ 对 $p$ linear，所以 completeness relation 在 $p\to-k$ 下变成 antiparticle 的负号：$$\sum_su^s(p)\bar u^s(p)=\slashed p+m\to-\slashed k+m=-(\slashed k-m)=-\sum_rv^r(k)\bar v^r(k)$$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-3|Theorem §C13.14.3]]。
>   - spin-summed $|\mathcal M|^2$ 的每个 fermion line 是一个 trace，对每个 external factor linear，所以**每 cross 一个 fermion，$\sum|\mathcal M|^2$ 多一个 $-1$**，要手动去掉。
>   - Photon 的 polarization sum 在两边都换成 $-g_{\mu\nu}$，与 momentum 无关：cross photon（或 scalar）不带 sign — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-4|Theorem §C13.26.4]]。
> - **Amplitude，不只是 $|\mathcal M|^2$.** 选合适的 $u(p)$、$v(k)$ conventions，crossing 对 amplitude 本身成立；保持 course conventions 时只有 overall sign 出问题，所以实际上对 spin-summed $|\mathcal M|^2$ 用、手动修 sign — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-3|Theorem §C13.14.3]]。
> - **同一个函数，不同 region.** Crossing 把 Mandelstam variables 互换（例如 $s\leftrightarrow t$）。函数形式不变；变的是哪个 variable 在 physical region 里大且正（annihilation 的 $s$），哪个是负的、可以接近零（scattering 的 $t$）[[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-6|Theorem §C13.14.6]]。所以 trace 只算一次。
> - **Averaging factor** 属于 initial state，crossing 后 initial state 换了，要重新数：$\frac1{\prod_{\rm initial}(2s+1)}$（spin-½ fermion 2，photon 2 polarizations）[[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-3|Theorem §C13.26.3]]。

> [!theorem] 公式
> - $\mathcal M\bigl(\phi(p)+\cdots\to\cdots\bigr)=\mathcal M\bigl(\cdots\to\cdots+\bar\phi(k)\bigr)$，$k=-p$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^pr-c13-14-1|Principle §C13.14.1]]
> - $\sum_su^s(p)\bar u^s(p)=\slashed p+m\ \xrightarrow{p\to-k}\ -(\slashed k-m)=-\sum_rv^r(k)\bar v^r(k)$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-3|Theorem §C13.14.3]]
> - $\sum|\mathcal M|^2_{\rm new}=(-1)^{\#\text{crossed fermions}}\sum|\mathcal M|^2_{\rm old}\big|_{\rm substituted}$；crossed photon/scalar：no sign — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-3|Theorem §C13.14.3]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-4|Theorem §C13.26.4]]
> - $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$，$m=0$：$\frac14\sum|\mathcal M|^2=\frac{2e^4}{s^2}(t^2+u^2)\equiv F(s,t,u)$ — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-4|Theorem §C13.14.4]]
> - 到 $e^-(p_1)\mu^-(p_2)\to e^-(p_1')\mu^-(p_2')$：$p\to p_1$，$p'\to-p_1'$，$k\to p_2'$，$k'\to-p_2$ 
>   - ⇒ $s\to t_{\rm sc}$，$t\to u_{\rm sc}$，$u\to s_{\rm sc}$
>   - 两个 crossed fermions，$(-1)^2$：$$\frac14\sum|\mathcal M|^2=\frac{2e^4}{t^2}(s^2+u^2)=F(t,s,u)$$ — [[§C13.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c13-12-3|Theorem §C13.12.3]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-5|Theorem §C13.14.5]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-6|Theorem §C13.14.6]]
> - Compton（class labels $\gamma(K)+e^-(P)\to\gamma(K')+e^-(P')$，→ D4）：$$\frac14\sum|\mathcal M_{\rm C}|^2=2e^4\bigl[\frac{P\cdot K'}{P\cdot K}+\frac{P\cdot K}{P\cdot K'}+2m^2(\frac1{P\cdot K}-\frac1{P\cdot K'})+m^4(\frac1{P\cdot K}-\frac1{P\cdot K'})^2\bigr]$$
>   - $m=0$：$-2e^4\bigl(\frac{u_{\rm C}}{s_{\rm C}}+\frac{s_{\rm C}}{u_{\rm C}}\bigr)$ — [[§C13.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c13-16-7|Theorem §C13.16.7]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-6|Theorem §C13.26.6]]
> - 到 $e^-(p)e^+(k)\to\gamma(p')\gamma(k')$：$P=p$，$K=-p'$，$P'=-k$，$K'=k'$ 
>   - ⇒ $P\cdot K=-p\cdot p'$，$P\cdot K'=p\cdot k'$；$s_{\rm C}\to t$，$t_{\rm C}\to s$，$u_{\rm C}\to u$
>   - 一个 crossed fermion：$\sum|\mathcal M|^2=-\sum|\mathcal M_{\rm C}|^2\big|_{\rm sub}$ — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-3|Theorem §C13.26.3]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-6|Theorem §C13.26.6]]
> - $e^+e^-\to\gamma\gamma$，$m=0$：$\frac14\sum|\mathcal M|^2=2e^4\bigl(\frac ut+\frac tu\bigr)$ — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-5|Theorem §C13.26.5]]
> - Bhabha $m=0$（→ D4）：$s$-channel square $=F(s,t,u)$，$t$-channel square $=F(t,s,u)$，interference $\frac{4e^4u^2}{st}$（对 $s\leftrightarrow t$ symmetric）[[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-4|Theorem §C13.21.4]]

> [!model] 步骤
> 1. **列出两个 process 的 particles**：哪些 leg 从 initial 移到 final（或反过来）；移动的 leg 变成 antiparticle，momentum 反号。
> 2. **写 substitution**：已知 process 的 momenta 用 capital letters，逐个写成新 process 的 momenta（crossed legs 带 $-$）。
> 3. **检查 structure 对上**：substitution 把已知 process 的每个 trace（$\Gamma$ chain、propagator denominators）映到新 process 的一个 diagram（Compton 的 $s$-channel ↦ annihilation 的 $t$-channel）。
> 4. **Sign**：乘 $(-1)^{\#\text{crossed fermions}}$；crossed photons/scalars 不算。
> 5. **重新 average**：新 initial state 的 $\frac1{\prod(2s+1)}$（$e^-\gamma$ 和 $e^+e^-$ 都是 $\frac14$；一般不同）。
> 6. **改写变量**：dot products 带上 crossed momenta 的 sign（$P\cdot K=-p\cdot p'$），再换成新 process 的 $s,t,u$（→ E1）。
> 7. **检查**：新 physical region 里 positive；identical particles 的 Bose symmetry（$\gamma\gamma$：$t\leftrightarrow u$）。

> [!derivation] 推导
> - **Fermion sign** — [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-3|Theorem §C13.14.3]]：$\slashed p+m\big|_{p=-k}=-\slashed k+m=-(\slashed k-m)$（$\slashed p$ linear）；trace 对这个 factor linear ⇒ 每个 crossed fermion 一个 $-1$；两个 crossed fermions：$(-1)^2=+1$。
>
> ![[ph-qft-c8-18-2.svg|520]]
> *$e^-e^+\to\mu^-\mu^+$（time 向右）和 $e^-\mu^-\to e^-\mu^-$（time 向上）是同一张图：black legs 只改名，red legs 是 crossed（incoming $e^+$ ↔ outgoing $e^-$，outgoing $\mu^+$ ↔ incoming $\mu^-$）。Substitution 与"公式"相同；virtual photon 的 $q^2$ 从 $E_{\rm cm}^2>0$ 变成 $\le0$。*
>
> - **$e^+e^-\to\mu^+\mu^-$ → $e^-\mu^-$** — [[§C13.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c13-12-3|Theorem §C13.12.3]], [[§C13.14 Crossing Symmetry and Mandelstam Variables#^thm-c13-14-6|Theorem §C13.14.6]]：substitution $p\to p_1$，$p'\to-p_1'$，$k\to p_2'$，$k'\to-p_2$
>   $s=(p+p')^2\to(p_1-p_1')^2=t_{\rm sc}$
>   $t=(k-p)^2\to(p_2'-p_1)^2=u_{\rm sc}$
>   $u=(k'-p)^2\to(-p_2-p_1)^2=s_{\rm sc}$
>   $\frac{2e^4}{s^2}(t^2+u^2)\to\frac{2e^4}{t_{\rm sc}^2}(u_{\rm sc}^2+s_{\rm sc}^2)$（2 crossed fermions：$(-1)^2$；$F$ 对后两个 arguments symmetric，所以 $\mu^-$ 叫 $k$ 还是 $k'$ 结果相同）。
> - **Compton → $e^+e^-\to\gamma\gamma$** — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-3|Theorem §C13.26.3]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-5|Theorem §C13.26.5]]：$P=p$，$K=-p'$，$P'=-k$，$K'=k'$
>   $\slashed P+\slashed K=\slashed p-\slashed p'$，$(P+K)^2=t$；$\slashed P-\slashed K'=\slashed p-\slashed k'$，$(P-K')^2=u$（$\Gamma_{\rm C}\to\Gamma$ exactly）
>   trace 的第一个 factor：$\slashed P'+m\to-\slashed k+m=-(\slashed k-m)$（唯一的变化）
>   $$\frac14\sum|\mathcal M|^2=(-1)\,2e^4\bigl[\frac{P\cdot K'}{P\cdot K}+\frac{P\cdot K}{P\cdot K'}\bigr]_{m=0}$$（averages 都是 $\frac14$）
>   $$=(-1)\,2e^4\bigl[\frac{p\cdot k'}{-p\cdot p'}+\frac{-p\cdot p'}{p\cdot k'}\bigr]=2e^4\bigl[\frac{p\cdot k'}{p\cdot p'}+\frac{p\cdot p'}{p\cdot k'}\bigr]$$
>   $=2e^4\bigl(\frac ut+\frac tu\bigr)$（$t=-2p\cdot p'$，$u=-2p\cdot k'$）。
> - **同一结果用 Mandelstam 直接 cross** — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-6|Theorem §C13.26.6]]：Compton $s_{\rm C}=(P+K)^2\to(p-p')^2=t$；$t_{\rm C}=(P-P')^2=(K'-K)^2\to(k'+p')^2=s$；$u_{\rm C}=(P-K')^2\to(p-k')^2=u$
>   $-\bigl[-2e^4\bigl(\frac{u_{\rm C}}{s_{\rm C}}+\frac{s_{\rm C}}{u_{\rm C}}\bigr)\bigr]_{s_{\rm C}\to t,\,u_{\rm C}\to u}=2e^4\bigl(\frac ut+\frac tu\bigr)$。
> - **两个 masses 都保留的 $e\mu$**（HW13 P2(a) 的 alternative，vault route，不是 user 的 route）[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-3|Theorem §C13.24.3]]：
>   - annihilation $e^-(p)e^+(p')\to\mu^-(k)\mu^+(k')$，$$\frac14\sum|\mathcal M|^2=\frac{8e^4}{q^4}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)+m_e^2k\cdot k'+m_\mu^2p\cdot p'+2m_e^2m_\mu^2]$$（→ D4）
>   - cross 到 $e^-(p)\mu^-(k)\to e^-(p')\mu^-(k')$：$p\to p$，$p'\to-p'$，$k\to k'$，$k'\to-k$
>   $(p\cdot k)(p'\cdot k')\to(p\cdot k')(p'\cdot k)$；$(p\cdot k')(p'\cdot k)\to(p\cdot k)(p'\cdot k')$
>   $m_e^2k\cdot k'\to-m_e^2k\cdot k'$；$m_\mu^2p\cdot p'\to-m_\mu^2p\cdot p'$（各一个 crossed momentum）
>   ⇒ $\frac{8e^4}{q^4}[(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)-m_\mu^2p\cdot p'-m_e^2k\cdot k'+2m_e^2m_\mu^2]$，$(-1)^2$，$q=p-p'$。

> [!example] HW 实例
>
> ![[ph-qft-rev-e2-1.svg|520]]
> *HW13 P3(c) 的 crossing：Compton（class labels $P,K,P',K'$）的两个 diagrams 在 $P=p$，$K=-p'$，$P'=-k$，$K'=k'$ 下逐条线变成 $e^+e^-\to\gamma\gamma$ 的两个 diagrams：$s_{\rm C}$-channel ↦ $t$-channel，$u_{\rm C}$-channel ↦ $u$-channel。Lines 和 fermion-flow arrows 不变，只有 red（crossed）legs 的 momentum 反向；crossed fermion 只有一个（$e^-(P')$ ↦ $e^+(k)$），所以 $\sum|\mathcal M|^2$ 多一个 $-1$。*
>
> - **HW13 P3(c)**（$e^-(p)e^+(k)\to\gamma(p')\gamma(k')$，$m=0$，"may use the class result"）。Route（user）：
>   - (1) Compton class result（Lecture 22，PS (5.87)），$m=0$：$2e^4[\frac{P\cdot K'}{P\cdot K}+\frac{P\cdot K}{P\cdot K'}]$
>   - (2) 两个 squares 都写成 trace：annihilation $e^4\mathrm{Tr}[(\slashed k-m)\Gamma(\slashed p+m)\bar\Gamma]$，Compton $e^4\mathrm{Tr}[(\slashed P'+m)\Gamma_{\rm C}(\slashed P+m)\bar\Gamma_{\rm C}]$，两个 photon 都用 $\sum\epsilon\epsilon^\ast\to-g$
>   - (3) $P=p$，$K=-p'$，$P'=-k$，$K'=k'$ 把 $\Gamma_{\rm C}$ 精确映到 $\Gamma$（Compton $s$-channel ↦ annihilation $t$-channel）
>   - (4) 唯一变化 $\slashed P'+m\to-(\slashed k-m)$ ⇒ $\sum|\mathcal M|^2=-\sum|\mathcal M_{\rm C}|^2|_{\rm crossed}$
>   - (5) averages 都是 $\frac14$
>   - (6) $P\cdot K=-p\cdot p'$，$P\cdot K'=p\cdot k'$，$t=-2p\cdot p'$，$u=-2p\cdot k'$ ⇒ $\boxed{\frac14\sum|\mathcal M|^2=2e^4\bigl(\frac ut+\frac tu\bigr)}$ — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-3|Theorem §C13.26.3]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-4|Theorem §C13.26.4]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-5|Theorem §C13.26.5]]。
>   - Solution 的 Compton amplitude 把 incoming photon index 叫 $\mu$、class 叫 $\nu$：无害 — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^cau-c13-26-1|§C13.26, Caution: The photon indices of the solution's Compton amplitude and those of the class]]。
> - **HW13 P2(a)**：user 直接算两个 traces（→ D4），没有用 crossing；crossing 是 vault 的第二条 route（上面推导最后一条）[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-2|Theorem §C13.24.2]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-3|Theorem §C13.24.3]]。
>
> ![[ph-qft-c8a-18-1.svg|460]]
> *HW12 P2 的两个 Bhabha diagrams（labels 同 HW12 P2(a)）：$s$-channel（annihilation，photon momentum $p+k$）和 $t$-channel（scattering，$p-p'$）。$m=0$ 时两个 squares 是 $F(s,t,u)$ 和 $F(t,s,u)$，由 $s\leftrightarrow t$ 互换。*
>
> - **HW12 P2(b)**（Bhabha，user 直接算 traces，→ D4）：在 $m=0$ 时两个 squares 正好是 $F(s,t,u)$（$s$-channel）和 $F(t,s,u)$（$t$-channel），一个由另一个 $s\leftrightarrow t$ 得到，与 $e^+e^-\to\mu^+\mu^-$ ↔ $e\mu$ 是同一个函数
>   - interference $\frac{4e^4u^2}{st}$ 对 $s\leftrightarrow t$ symmetric（vault 的 corollary，不在 solution 里）[[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-4|Theorem §C13.21.4]]。

> [!caution] 易错点
> - **忘了 fermion sign** ⇒ $|\mathcal M|^2<0$。PS (5.105) 印了 overall $-$，p. 168 说"is the result of the crossing relation (5.68) and should be removed"。
> - **Crossed momenta 的 dot products 变号**：$P\cdot K=-p\cdot p'$，不是 $+$。
> - **Averaging factor 要重算**：本题两边都是 $\frac14$，一般不同（massive vector 3 个 states）。
> - **Photon 不带 sign**：polarization sum 是 $-g_{\mu\nu}$，与 momentum 无关；只数 fermions。
> - **用 $-g$ 的前提**：$e^+e^-\to\gamma\gamma$ amplitude 对每个 photon 满足 Ward identity（→ D3）[[§C13.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c13-25-8|Theorem §C13.25.8]]。
> - **哪两个 variables 交换取决于 labels**：Compton → $\gamma\gamma$ 是 $s\leftrightarrow t$；$e^+e^-\to\mu^+\mu^-$ → $e\mu$ 在 course labels 下是 $s\to t$，$t\to u$，$u\to s$，因 $F$ 对后两个 arguments symmetric，看起来就是 $s\leftrightarrow t$。
> - **Mass terms 也要 substitute**：$m^2k\cdot k'$ 这种项在 crossing 后变号（见上面 $e\mu$ 推导）。

> [!remark] 自检
> - **Positivity**：$2e^4(\frac ut+\frac tu)>0$（$t,u<0$ ⇒ $\frac ut>0$）；Compton $-2e^4(\frac us+\frac su)>0$（$u<0<s$）。
> - **Bose symmetry**：两个 identical photons ⇒ 结果对 $t\leftrightarrow u$ symmetric ✓。
> - **$s+t+u$**：新 process 的 $\sum m_i^2$（$\gamma\gamma$：$2m^2$，$m=0$ 时 0）。
> - **Independent check**：$e^+e^-\to\gamma\gamma$ 结果已由 explicit spinors + polarizations 数值算出（`tools/verify_E.py`）；relative sign 由 Ward identity 检查（→ D3）。
> - **Angular form**：$\frac ut+\frac tu=\frac{2(1+\cos^2\theta)}{\sin^2\theta}$（→ E3）。

> [!abstract] PS 对照
> - PS §5.4 p. 155 (5.67)："the $S$-matrix for any process involving a particle with momentum $p$ in the initial state is equal to the $S$-matrix for an otherwise identical process but with an antiparticle of momentum $k=-p$ in the final state"；(5.68) fermion sign："cancel by hand one minus sign for each crossed fermion"。
> - $e^+e^-\to\mu^+\mu^-$ (5.70) → $e^-\mu^-$ (5.71)，pp. 156–157。
> - Compton (5.87) p. 162（PS labels $e(p)\gamma(k)\to e(p')\gamma(k')$）。
> - $e^+e^-\to\gamma\gamma$ (5.105) p. 168，PS labels $e^-(p_1)e^+(p_2)\to\gamma(k_1)\gamma(k_2)$：substitution $p\to p_1$，$k\to-k_1$，$p'\to-p_2$，$k'\to k_2$，overall $-1$；(5.105) 的 $-$ 要删。

### E3 ℳ → σ, Γ
*覆盖：Lectures 15, 18–19, 21–22 · HW8 P4, HW9 P3(c), HW10 P1(a3), P2(a)–(c), P3(a)–(c), HW12 P2(c), HW13 P2(c), P3(d) · PS §4.5 pp. 100–108, (4.79)–(4.86); Problems 4.2, 4.4 · ★*

> [!principle] 这块解决什么题
> - "Find $d\sigma/d\Omega$ in the CM frame"（HW9 P3(c)，HW12 P2(c)，HW13 P2(c)，P3(d)）；light："CM differential cross section for equal masses" → $\frac{\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2}$。
> - "Total cross section"，含 identical final particles（HW10 P1(a3)）；"factor for identical photons" → $\frac12$ in $\sigma_{\rm tot}$（HW13 P3(d)）。
> - "Lifetime / decay rate to lowest order"（HW8 P4）；light："two-body phase space at rest" → $\frac{|\mathbf p^\ast|}{4\pi M}$。
> - "Cross section off a fixed target / a static potential in terms of $\mathcal M$"（HW10 P2(b)）；"Fourier transform of $\frac1{4\pi r}$"（HW10 P2(c)）；"Mott's formula"（HW10 P3(c)）。
> - 结果换成 $\alpha$、$E_{\rm cm}$、$\theta$；"$d\sigma/d\cos\theta$"（PS 5.2）。

> [!definition] 概念
> - **S-matrix 与 $\mathcal M$.** $\hat S=\mathbb 1+i\hat T$；四维 translation invariance 让 $\langle f|i\hat T|i\rangle$ 含 $(2\pi)^4\delta^4(\sum p_{\rm in}-\sum p_{\rm out})$，剩下的定义为 $i\mathcal M$ — [[§C10.1 The S-Matrix and the Invariant Amplitude#^def-c10-1-2|Def. §C10.1.2]], [[§C10.1 The S-Matrix and the Invariant Amplitude#^def-c10-1-3|Def. §C10.1.3]]。
>   - States 是 relativistically normalized，$\langle\mathbf p|\mathbf q\rangle=2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p-\mathbf q)$，所以 $[\mathcal M]=4-N$（$N$ = external particles 总数；$2\to2$ dimensionless，$1\to2$ 是 mass）[[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-5|Theorem §C10.1.5]]。
>
> ![[ph-qft-rev-e3-1.svg|520]]
> *从 $\mathcal L$ 到 observable 的路线（灰字：负责每一步的 block）；中间：$d\sigma$ 每个 factor 的来源；下：三种情形的公式，(a) $2\to2$ CM frame，(b) decay at rest，(c) fixed target（static field）。*
>
> - **Cross section** 是 area：单位 flux 的 event rate — [[§C10.3 The Cross Section#^def-c10-3-2|Def. §C10.3.2]], [[§C10.8 Wave Packets and the Cross Section#^thm-c10-8-4|Theorem §C10.8.4]]。
>   - 公式里每个 factor 有来源：$\frac1{2E_A2E_B}$ 来自两个 initial states 的 normalization（每个 $2E$）
>   - $\frac1{|\mathbf v_A-\mathbf v_B|}$ 是 flux（两个 flux tubes 互相扫过的速率，不是 relative velocity，可大于 1）[[§C10.3 The Cross Section#^cau-c10-3-2|§C10.3, Caution: The velocity difference is not a relative velocity]]
>   - final states 计数 $\frac{d^3p}{(2\pi)^3}$，除以 normalization $2E$，合起来是 Lorentz-invariant **phase space** $d\Pi_n$ — [[§C10.3 The Cross Section#^def-c10-3-4|Def. §C10.3.4]], [[§C10.3 The Cross Section#^thm-c10-3-8|Theorem §C10.3.8]]。
> - **Decay width** $\Gamma$：一个 particle 在 rest frame 中单位时间的 decay probability；只有一个 initial state，所以只有 $\frac1{2m_A}$，没有 flux。$\tau=1/\Gamma$（rest frame）；moving particle 的 rate 是 $\Gamma\,m_A/E_A=\Gamma/\gamma$（time dilation）[[§C10.5 Decay Widths#^def-c10-5-1|Def. §C10.5.1]], [[§C10.5 Decay Widths#^thm-c10-5-9|Theorem §C10.5.9]]。
> - **Identical final particles.** $\int d\Pi_n$ 对 $n_k$ 个 identical particles 把同一个物理 state 数了 $n_k!$ 次，所以**积分之后**除以 $S_{\rm id}=\prod_kn_k!$；某一点的 $d\sigma/d\Omega$ 不除。
>   - 两个 identical particles：$(\theta,\varphi)$ 与 $(\pi-\theta,\varphi+\pi)$ 是同一个 state ⇒ $\sigma=\frac12\int_{4\pi}=\int_{\rm half}$ — [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-8|Theorem §C10.2.8]], [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-6|Theorem §C10.4.6]]。
>   - Identical **initial** particles 没有 factor。$S_{\rm id}$ 不是 diagram 的 symmetry factor（已在 $\mathcal M$ 里），也不是 $\hat S$ — [[§C10.1 The S-Matrix and the Invariant Amplitude#^cau-c10-1-2|§C10.1, Caution: Four S's]]。
> - **Two-body phase space.** CM 中 $\delta^3$ 让 $\mathbf p_2=-\mathbf p_1$，$\delta(E)$ 固定 $|\mathbf p_1|$（Källén，→ E1），只剩 direction $d\Omega$ 积分 — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-1|Theorem §C10.4.1]]。Decay at rest 同理，$E_{\rm cm}=m_A$ — [[§C10.6 Decay Kinematics#^thm-c10-6-1|Theorem §C10.6.1]]。
> - **Unpolarized**：initial spins average、final spins sum（→ D4）[[§C10.3 The Cross Section#^def-c10-3-5|Def. §C10.3.5]]。
> - **Fixed target（external potential）.** Nucleus 当作 classical c-number field $A_\mu(x)$，不是 quantum state：没有 normalization、没有 recoil。
>   - Time-independent field 只保证 energy conservation，所以 amplitude 用一个 $2\pi\delta(E_f-E_i)$ 定义；这个 $\mathcal M$ 的 dimension 是 $-1$，不是 two-particle 的 $\mathcal M$ — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^def-c10-10-1|Def. §C10.10.1]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^cau-c10-10-1|§C10.10, Caution: This ℳ is not the ℳ of two-particle scattering]]。
>   - Flux factor 只有 $\frac1{v_i}\cdot\frac1{2E_i}$：一个 velocity（一个 energy delta 的 Jacobian），一个 state normalization — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-5|Theorem §C10.10.5]]。
>   - 结果 $\frac{d\sigma}{d\Omega}=\frac{|\mathcal M|^2}{16\pi^2}$ 只用了 $v_i=|\mathbf p_i|/E_i$，relativistic 也成立 — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-6|Theorem §C10.10.6]]。
> - **External-field vertex.** 一阶 $\langle p'|i\hat T|p\rangle=-ie\,\bar u(p')\gamma^\mu u(p)\tilde A_\mu(p'-p)$：current $\bar\psi\gamma\psi$ 的四项中只有 $a^\dagger a$ scatter — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-2|Theorem §C13.10.2]], [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-3|Theorem §C13.10.3]]；作为 Feynman rule：vertex $-ie\gamma^\mu\tilde A_\mu(q)$，$q$ 是从 field 流入的 momentum — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-5|Theorem §C13.10.5]]。

> [!theorem] 公式
> - $\langle f|i\hat T|i\rangle=(2\pi)^4\delta^4(\sum p_{\rm in}-\sum p_{\rm out})\,i\mathcal M$；$[\mathcal M]=4-N$ — [[§C10.1 The S-Matrix and the Invariant Amplitude#^def-c10-1-3|Def. §C10.1.3]], [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-5|Theorem §C10.1.5]]
> - $$d\sigma=\frac{1}{2E_A\,2E_B\,|\mathbf v_A-\mathbf v_B|}|\mathcal M|^2d\Pi_n$$
>   - $$d\Pi_n=\prod_j\frac{d^3p_j}{(2\pi)^32E_j}(2\pi)^4\delta^4(p_A+p_B-\sum_jp_j)$$
>   - $\sigma=\frac1{S_{\rm id}}\int d\sigma$ — [[§C10.3 The Cross Section#^thm-c10-3-9|Theorem §C10.3.9]], [[§C10.3 The Cross Section#^def-c10-3-4|Def. §C10.3.4]]
> - $d\Gamma=\frac1{2m_A}|\mathcal M|^2d\Pi_n$（rest frame），$\Gamma=\frac1{S_{\rm id}}\int d\Gamma$，$\tau=1/\Gamma$ — [[§C10.5 Decay Widths#^thm-c10-5-6|Theorem §C10.5.6]]
> - CM：$\int d\Pi_2\,F=\int d\Omega\,\frac{|\mathbf p_1|}{16\pi^2E_{\rm cm}}F$；$\int d\Pi_2=\frac{|\mathbf p_1|}{4\pi E_{\rm cm}}$（isotropic）[[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-1|Theorem §C10.4.1]]
> - CM flux（collinear）：$2E_A\,2E_B\,|\mathbf v_A-\mathbf v_B|=4|\mathbf p_i|E_{\rm cm}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-3|★ Theorem §C10.4.3]]
> - $\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac{|\mathbf p_f|}{|\mathbf p_i|}\frac{\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-4|Theorem §C10.4.4]]
> - Masses equal in pairs：$\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac{\beta_f\,\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2\beta_i}$，$\beta=\sqrt{1-4m^2/E_{\rm cm}^2}$
>   - all equal（或 elastic，$|\mathbf p_f|=|\mathbf p_i|$）：$\frac{\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-7|Theorem §C10.4.7]], [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-9|Theorem §C10.4.9]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-7|Theorem §C13.24.7]]
> - $\frac{d\sigma}{d\cos\theta}=2\pi\frac{d\sigma}{d\Omega}$（no $\varphi$ dependence）；$\sigma=\frac1{S_{\rm id}}\int d\Omega\frac{d\sigma}{d\Omega}$；constant $|\mathcal M|^2$：$\sigma=\frac{4\pi}{S_{\rm id}}\frac{d\sigma}{d\Omega}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-5|Theorem §C10.4.5]]
> - Two identical final particles：$\sigma=\frac12\int_{4\pi}d\Omega\frac{d\sigma}{d\Omega}=\int_{\theta<\pi/2}d\Omega\frac{d\sigma}{d\Omega}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-6|Theorem §C10.4.6]]
> - Two-body decay：$\Gamma=\frac1{S_{\rm id}}\frac{|\mathbf p^\ast|}{8\pi m_A^2}|\mathcal M|^2$，$|\mathbf p^\ast|=\frac{\lambda^{1/2}(m_A^2,m_1^2,m_2^2)}{2m_A}$
>   - equal masses $|\mathbf p^\ast|=\frac{m_A}2\beta$，$\int d\Pi_2=\frac\beta{8\pi}$，$\beta=\sqrt{1-4m^2/m_A^2}$ — [[§C10.6 Decay Kinematics#^thm-c10-6-2|Theorem §C10.6.2]], [[§C10.6 Decay Kinematics#^thm-c10-6-3|Theorem §C10.6.3]]
> - Moving particle：$dR=\frac{m_A}{E_A}d\Gamma$ — [[§C10.5 Decay Widths#^thm-c10-5-9|Theorem §C10.5.9]]
> - Fixed target：$\langle\mathbf p'|i\hat T|\mathbf p\rangle=i\mathcal M\,2\pi\delta(E_f-E_i)$
>   - $$d\sigma=\frac1{v_i}\frac1{2E_i}\frac{d^3p_f}{(2\pi)^3}\frac1{2E_f}|\mathcal M|^2\,2\pi\delta(E_f-E_i)$$
>   - $\frac{d\sigma}{d\Omega}=\frac{|\mathcal M|^2}{16\pi^2}$，$|\mathbf p_f|=|\mathbf p_i|$ — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^def-c10-10-1|Def. §C10.10.1]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-4|Theorem §C10.10.4]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-6|Theorem §C10.10.6]]
> - External field（**PS/HW10 sign**：$\mathbf q=\mathbf p'-\mathbf p$）：$\langle p'|i\hat T|p\rangle=-ie\,\bar u(p')\gamma^\mu u(p)\tilde A_\mu(p'-p)$，$\tilde A_\mu(q)=\int d^4x\,e^{iq\cdot x}A_\mu(x)$
>   - static：$\tilde A_\mu(q)=2\pi\delta(q^0)\tilde A_\mu(\mathbf q)$，$\tilde A_\mu(\mathbf q)=\int d^3x\,e^{-i\mathbf q\cdot\mathbf x}A_\mu(\mathbf x)$
>   - $i\mathcal M=-ie\,\bar u^{s'}(p')\gamma^\mu u^s(p)\tilde A_\mu(\mathbf q)$ — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-2|Theorem §C13.10.2]], [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-4|Theorem §C13.10.4]]
> - Coulomb $A_0=\frac{Ze}{4\pi r}$：$\tilde A_0(\mathbf q)=\frac{Ze}{|\mathbf q|^2}$（regulator $e^{-\epsilon r}$）；$\frac{e^{-mr}}{4\pi r}\to\frac1{|\mathbf q|^2+m^2}$ — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-6|Theorem §C13.10.6]], [[§C12.7 The Yukawa Potential#^thm-c12-7-3|Theorem §C12.7.3]]
> - $|\mathbf q|^2=4|\mathbf p|^2\sin^2\frac\theta2$（只需 $|\mathbf p'|=|\mathbf p|$）[[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-7|Theorem §C13.10.7]]
> - $\frac12\sum_{s,s'}|\bar u^{s'}(p')\gamma^0u^s(p)|^2=4E^2(1-\beta^2\sin^2\frac\theta2)$，$\beta=|\mathbf p|/E$（trace → D4）[[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-2|Theorem §C13.11.2]]
> - **Mott**：$\frac{d\sigma}{d\Omega}=\frac{Z^2\alpha^2}{4|\mathbf p|^2\beta^2\sin^4\frac\theta2}\bigl(1-\beta^2\sin^2\frac\theta2\bigr)$ — [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]
> - Units：$\alpha=\frac{e^2}{4\pi}\approx\frac1{137}$，$e^4=16\pi^2\alpha^2$，$\frac{e^4}{32\pi^2s}=\frac{\alpha^2}{2s}$；$\hbar c=197.3$ MeV fm，$1\ \mathrm{GeV}^{-2}=0.3894$ mb — [[§C1.2 Natural Units and Dimensional Analysis#^def-c1-2-1|Def. §C1.2.1]]
> - Results（$|\mathcal M|^2$ 的来源 → D1/D4）：
>   - $\phi^4$（$-\frac\lambda{4!}\phi^4$）：$\frac{d\sigma}{d\Omega}=\frac{\lambda^2}{64\pi^2E_{\rm cm}^2}$，$\sigma=\frac{\lambda^2}{32\pi E_{\rm cm}^2}$ — [[§C11.1 Amplitudes from Correlation Functions#^ex-c11-1-2|Example §C11.1.2]]
>   - $O(N)$，$-\frac\lambda4(\Phi\cdot\Phi)^2$：$\sigma(12\to12)=\frac{\lambda^2}{4\pi E_{\rm cm}^2}$，$\sigma(11\to22)=\frac{\lambda^2}{8\pi E_{\rm cm}^2}$，$\sigma(11\to11)=\frac{9\lambda^2}{8\pi E_{\rm cm}^2}$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-5|Theorem §C11.8.5]]
>   - $\Phi\to\phi\phi$，$-\mu\Phi\phi^2$：$\mathcal M=-2\mu$，$\Gamma=\frac{\mu^2}{8\pi M}\sqrt{1-\frac{4m^2}{M^2}}$，$\tau=\frac{8\pi M^2}{\mu^2\sqrt{M^2-4m^2}}$ — [[§C10.6 Decay Kinematics#^ex-c10-6-1|Example §C10.6.1]]
>   - $e^+e^-\to\mu^+\mu^-$（$m_e=0$）：$$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4E_{\rm cm}^2}\sqrt{1-\frac{4m_\mu^2}{E_{\rm cm}^2}}\bigl[\bigl(1+\frac{4m_\mu^2}{E_{\rm cm}^2}\bigr)+\bigl(1-\frac{4m_\mu^2}{E_{\rm cm}^2}\bigr)\cos^2\theta\bigr]$$ $m_\mu\to0$：$\sigma=\frac{4\pi\alpha^2}{3E_{\rm cm}^2}$ — [[§C13.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c13-8-4|Theorem §C13.8.4]], [[§C13.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c13-8-5|Theorem §C13.8.5]]
>   - $e^-\mu^-$，UR：$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{2E_{\rm cm}^2}\frac{4+(1+\cos\theta)^2}{(1-\cos\theta)^2}$ — [[§C13.13 The Cross Section for Electron–Muon Scattering#^thm-c13-13-5|Theorem §C13.13.5]]
>   - Bhabha：$$\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac{e^4}{32\pi^2s}\bigl[\frac{t^2+u^2+8m^2s-8m^4}{s^2}+\frac{s^2+u^2+8m^2t-8m^4}{t^2}+\frac{2(u^2-8m^2u+12m^4)}{st}\bigr]$$
>   - $m=0$：$$\frac{d\sigma}{d\cos\theta}=\frac{\pi\alpha^2}{s}\bigl[u^2(\frac1s+\frac1t)^2+(\frac ts)^2+(\frac st)^2\bigr]$$ $\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4s}\bigl(\frac{3+\cos^2\theta}{1-\cos\theta}\bigr)^2$ — [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-2|Theorem §C13.21.2]], [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-4|Theorem §C13.21.4]]
>   - $e^+e^-\to\gamma\gamma$（$m=0$）：$\frac{d\sigma}{d\Omega}=\frac{e^4}{32\pi^2s}\bigl(\frac ut+\frac tu\bigr)=\frac{\alpha^2}{s}\frac{1+\cos^2\theta}{\sin^2\theta}$；$\sigma=\frac12\int_{4\pi}$ — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-8|Theorem §C13.26.8]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-9|Theorem §C13.26.9]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-10|Theorem §C13.26.10]]
>   - Compton（lab）Klein–Nishina、Thomson；Mott as heavy-muon limit：→ E4

> [!model] 步骤
> 1. **Setup**：collision（CM frame？fixed target？）还是 decay at rest；final particles 中有没有 identical；threshold $E_{\rm cm}>\sum m_f$（$m_A>\sum m_f$）[[§C10.3 The Cross Section#^thm-c10-3-12|Theorem §C10.3.12]], [[§C10.5 Decay Widths#^thm-c10-5-8|Theorem §C10.5.8]]。
> 2. **$\mathcal M$**：从 diagrams（→ D1–D3）；有 spin 就取 $\overline{|\mathcal M|^2}$（→ D4）；external field 时用 $2\pi\delta(E_f-E_i)$ 定义的 $\mathcal M$。
> 3. **选公式**：$2\to2$ CM：$\frac{|\mathbf p_f|}{|\mathbf p_i|}\frac{\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2}$；decay：$\frac{|\mathbf p^\ast|}{8\pi m_A^2}|\mathcal M|^2$；fixed target：$\frac{|\mathcal M|^2}{16\pi^2}$。
> 4. **Kinematics**：$|\mathbf p_i|$、$|\mathbf p_f|$ 用 Källén（equal masses：$\beta$）；$s,t,u$ 换成 $E_{\rm cm},\theta$（→ E1）；external field 的 $|\mathbf q|^2=4|\mathbf p|^2\sin^2\frac\theta2$。
> 5. **积分**：$\frac{d\sigma}{d\cos\theta}=2\pi\frac{d\sigma}{d\Omega}$；$\sigma=\frac1{S_{\rm id}}\int$（identical final：half sphere）；$|\mathcal M|^2$ constant 时乘 $4\pi$。
> 6. **Units**：$e^2=4\pi\alpha$；需要数字时 $\hbar c$、GeV$^{-2}$ → mb。
> 7. **Check**：dimensions，$\beta\to0$ / massless limits（→ E4），positivity。

> [!derivation] 推导
> - **CM flux** — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-3|★ Theorem §C10.4.3]]：$2E_A\,2E_B|\mathbf v_A-\mathbf v_B|=4E_AE_B\bigl(\frac{|\mathbf p|}{E_A}+\frac{|\mathbf p|}{E_B}\bigr)$（$\mathbf v=\mathbf p/E$，collinear，$\mathbf p_B=-\mathbf p_A$）$=4|\mathbf p|(E_A+E_B)=4|\mathbf p_i|E_{\rm cm}$。
> - **Two-body phase space** — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-1|Theorem §C10.4.1]]：
>   $$\int d\Pi_2=\int\frac{d^3p_1}{(2\pi)^3}\frac{1}{2E_1\,2E_2}2\pi\delta(E_{\rm cm}-E_1-E_2)$$（$\delta^3$ 积掉 $\mathbf p_2=-\mathbf p_1$）
>   $$=\int d\Omega\,\frac{|\mathbf p_1|^2}{16\pi^2E_1E_2}\cdot\frac{E_1E_2}{|\mathbf p_1|E_{\rm cm}}$$（$\frac{d(E_1+E_2)}{d|\mathbf p_1|}=\frac{|\mathbf p_1|}{E_1}+\frac{|\mathbf p_1|}{E_2}=\frac{|\mathbf p_1|E_{\rm cm}}{E_1E_2}$）
>   $=\int d\Omega\,\frac{|\mathbf p_1|}{16\pi^2E_{\rm cm}}$。
> - **CM cross section**：$\frac{d\sigma}{d\Omega}=\frac{\overline{|\mathcal M|^2}}{4|\mathbf p_i|E_{\rm cm}}\cdot\frac{|\mathbf p_f|}{16\pi^2E_{\rm cm}}=\frac{|\mathbf p_f|}{|\mathbf p_i|}\frac{\overline{|\mathcal M|^2}}{64\pi^2E_{\rm cm}^2}$ — [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-4|Theorem §C10.4.4]]。
> - **Two-body width** — [[§C10.6 Decay Kinematics#^thm-c10-6-2|Theorem §C10.6.2]]：$\Gamma=\frac1{S_{\rm id}}\frac1{2m_A}\int d\Omega\frac{|\mathbf p^\ast|}{16\pi^2m_A}|\mathcal M|^2=\frac1{S_{\rm id}}\frac{|\mathbf p^\ast|}{32\pi^2m_A^2}4\pi|\mathcal M|^2=\frac1{S_{\rm id}}\frac{|\mathbf p^\ast|}{8\pi m_A^2}|\mathcal M|^2$（$E_{\rm cm}=m_A$，isotropic）。
> - **$\Phi\to\phi\phi$** — [[§C10.6 Decay Kinematics#^ex-c10-6-1|Example §C10.6.1]]：vertex $i\cdot(-\mu)\cdot2!=-2i\mu$ ⇒ $|\mathcal M|^2=4\mu^2$；$\Gamma=\frac12\cdot\frac1{2M}\cdot4\mu^2\cdot\frac\beta{8\pi}=\frac{\mu^2\beta}{8\pi M}$（两个 2 不抵消：vertex 的 $2!$ 和 $S_{\rm id}=2$）。
> - **Fixed target** — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-6|Theorem §C10.10.6]]：$d^3p_f=|\mathbf p_f|^2d|\mathbf p_f|\,d\Omega$；$\delta(E_f-E_i)=\frac{E_f}{|\mathbf p_f|}\delta(|\mathbf p_f|-|\mathbf p_i|)=\frac1{v_i}\delta(|\mathbf p_f|-|\mathbf p_i|)$
>   $$\frac{d\sigma}{d\Omega}=\frac1{v_i2E_i}\cdot\frac{|\mathbf p_i|^2}{(2\pi)^3\,2E_i}\cdot\frac{2\pi}{v_i}|\mathcal M|^2=\frac{|\mathbf p_i|^2}{v_i^2E_i^2}\frac{|\mathcal M|^2}{16\pi^2}=\frac{|\mathcal M|^2}{16\pi^2}$$（$v_iE_i=|\mathbf p_i|$）。
> - **Coulomb transform** — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-6|Theorem §C13.10.6]]：
>   $\int d^3x\,e^{-i\mathbf q\cdot\mathbf x}\frac{e^{-\epsilon r}}{4\pi r}=\frac12\int_0^\infty r\,dr\,e^{-\epsilon r}\int_{-1}^1du\,e^{-iqru}$（polar axis $\parallel\mathbf q$，$q=|\mathbf q|$）
>   $=\frac1q\int_0^\infty dr\,\sin(qr)\,e^{-\epsilon r}$（$\int_{-1}^1du\,e^{-iqru}=\frac{2\sin qr}{qr}$）
>   $=\frac1{q^2+\epsilon^2}\xrightarrow{\epsilon\to0}\frac1{|\mathbf q|^2}$；Yukawa：$\epsilon\to m$ 不取零，$\frac1{|\mathbf q|^2+m^2}$。
> - **Mott** — [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]：$|\mathcal M|^2=e^2\tilde A_0^2|\bar u'\gamma^0u|^2$，$\tilde A_0=\frac{Ze}{4|\mathbf p|^2\sin^2(\theta/2)}$
>   $$\frac12\sum|\mathcal M|^2=\frac{Z^2e^4}{16|\mathbf p|^4\sin^4\frac\theta2}\cdot4E^2(1-\beta^2\sin^2\tfrac\theta2)=\frac{Z^2e^4E^2}{4|\mathbf p|^4\sin^4\frac\theta2}(1-\beta^2\sin^2\tfrac\theta2)$$
>   $\frac{d\sigma}{d\Omega}=\frac1{16\pi^2}\cdot$ that $$=\frac{Z^2\alpha^2E^2}{4|\mathbf p|^4\sin^4\frac\theta2}(\dots)=\frac{Z^2\alpha^2}{4|\mathbf p|^2\beta^2\sin^4\frac\theta2}(\dots)$$（$e^4=16\pi^2\alpha^2$，$E^2/|\mathbf p|^2=1/\beta^2$）。
> - **$e^+e^-\to\gamma\gamma$** — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-8|Theorem §C13.26.8]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-9|Theorem §C13.26.9]]：massless CM，$E_p=E_k=\frac{E_{\rm cm}}2$，$|v_p-v_k|=2$ ⇒ $\frac{d\sigma}{d\Omega}=\frac1{64\pi^2s}\cdot2e^4(\frac ut+\frac tu)$
>   $\frac ut+\frac tu=\frac{1+\cos\theta}{1-\cos\theta}+\frac{1-\cos\theta}{1+\cos\theta}=\frac{2(1+\cos^2\theta)}{\sin^2\theta}$（$t=-\frac s2(1-\cos\theta)$，$u=-\frac s2(1+\cos\theta)$）
>   ⇒ $\frac{e^4}{16\pi^2s}\frac{1+\cos^2\theta}{\sin^2\theta}=\frac{\alpha^2}s\frac{1+\cos^2\theta}{\sin^2\theta}$。
> - **$\sigma(e^+e^-\to\mu^+\mu^-)$，$m=0$**：$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4s}(1+\cos^2\theta)$，$\int d\Omega(1+\cos^2\theta)=2\pi(2+\frac23)=\frac{16\pi}3$ ⇒ $\sigma=\frac{4\pi\alpha^2}{3s}$ — [[§C13.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c13-8-5|Theorem §C13.8.5]]。

> [!example] HW 实例
>
> ![[ph-qft-c6b-11-2.svg|300]]
> *HW8 P4：$\Phi\to\phi\phi$ 在 order $\mu$ 的唯一 tree diagram，vertex factor $-2i\mu$（两种接法）。图中的 $S=1$ 是 diagram 的 symmetry factor；两个 identical $\phi$ 的 $S_{\rm id}=2$ 是另一回事，在 phase-space 积分之后才除。*
>
> - **HW8 P4**（$\mathcal L\supset-\mu\Phi\phi^2$，$M>2m$，lifetime）。Route（user）：
>   - (1) $\mathcal H_I=\mu\Phi\phi^2$
>   - (2) first order 用 relativistically normalized states，$\langle\mathbf p_1\mathbf p_2|\phi^-\phi^-|0\rangle=2e^{i(p_1+p_2)x}$（两种接法）
>   - (3) $i\mathcal M=-2i\mu$
>   - (4) $d\Gamma=\frac1{2M}|\mathcal M|^2d\Pi_2$，identical ⇒ $\Gamma=\frac1{2!}\int d\Gamma$
>   - (5) rest frame $\int d\Pi_2=\int\frac{p^2dp\,d\Omega}{(2\pi)^3}\frac1{4E_p^2}2\pi\delta(M-2E_p)$，root $E_\ast=M/2$，$|f'(p_\ast)|=2p_\ast/E_\ast$
>   - (6) $\int d\Pi_2=\frac{p_\ast}{4\pi M}=\frac1{8\pi}\sqrt{1-\frac{4m^2}{M^2}}$
>   - (7) $\Gamma=\frac{\mu^2}{8\pi M}\sqrt{1-\frac{4m^2}{M^2}}$
>   - (8) $\boxed{\tau=\frac{8\pi M^2}{\mu^2\sqrt{M^2-4m^2}}}$ — [[§C10.6 Decay Kinematics#^ex-c10-6-1|Example §C10.6.1]], [[§C10.6 Decay Kinematics#^thm-c10-6-3|Theorem §C10.6.3]]。
>
> ![[ph-qft-c6c-6-1.svg|460]]
> *HW9 P3：$\phi_1(p_A)\phi_1(p_B)\to\phi_2(p_1)\phi_2(p_2)$ 在 order $g^2$ 的 $t$- 和 $u$-channel diagrams（internal $\phi_3$，dashed）；每个 vertex 恰有 $\phi_1,\phi_2,\phi_3$ 各一条 leg，所以没有 $s$-channel。*
>
> - **HW9 P3(c)**（$-g\phi_1\phi_2\phi_3$，$\phi_1\phi_1\to\phi_2\phi_2$，CM）。Route：
>   - $\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac1{2E_A2E_B|\mathbf v_A-\mathbf v_B|}\frac{|\mathbf p_1|}{16\pi^2E_{\rm cm}}|\mathcal M|^2$
>   - $E_A=E_B=E_{\rm cm}/2$，$|\mathbf v_A-\mathbf v_B|=\frac{4|\mathbf p_A|}{E_{\rm cm}}$ ⇒ flux $4|\mathbf p_A|E_{\rm cm}$ ⇒ $\boxed{\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac{|\mathbf p_1|}{64\pi^2E_{\rm cm}^2|\mathbf p_A|}|\mathcal M|^2}$，$\mathcal M=-g^2[\frac1{t-m_3^2}+\frac1{u-m_3^2}]$（→ D1）。
>   - $m_1\ne m_2$，ratio $|\mathbf p_1|/|\mathbf p_A|$ 保留；total $\sigma$ 要 $\frac12$（两个 identical $\phi_2$；题目没问）[[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-4|Theorem §C10.4.4]]。
>
> ![[ph-qft-c6c-8-1.svg|460]]
> *HW10 P1(a3)：$O(N)$ model 三个 processes 各只有一个 contact diagram：$\Phi^1\Phi^2\to\Phi^1\Phi^2$，$\Phi^1\Phi^1\to\Phi^2\Phi^2$，$\Phi^1\Phi^1\to\Phi^1\Phi^1$，$i\mathcal M=-2i\lambda$，$-2i\lambda$，$-6i\lambda$。*
>
> - **HW10 P1(a3)**（$O(N)$ model，三个 total cross sections）。Route：
>   - $i\mathcal M=V^{ijkl}$ ⇒ $-2i\lambda$，$-2i\lambda$，$-6i\lambda$
>   - equal masses ⇒ $\frac{|\mathcal M|^2}{64\pi^2E_{\rm cm}^2}$：$\frac{\lambda^2}{16\pi^2E_{\rm cm}^2}$，$\frac{\lambda^2}{16\pi^2E_{\rm cm}^2}$，$\frac{9\lambda^2}{16\pi^2E_{\rm cm}^2}$
>   - identical final：completeness $\mathbf 1=\frac1{2!}\int d\Pi_3d\Pi_4|p_3p_4\rangle\langle p_3p_4|$ ⇒ $\frac12$
>   - isotropic $\times4\pi$ ⇒ $\boxed{\sigma(12\to12)=\frac{\lambda^2}{4\pi E_{\rm cm}^2},\ \sigma(11\to22)=\frac{\lambda^2}{8\pi E_{\rm cm}^2},\ \sigma(11\to11)=\frac{9\lambda^2}{8\pi E_{\rm cm}^2}}$ — [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-5|Theorem §C11.8.5]], [[§C10.9 Evaluating the Cross Section#^thm-c10-9-4|Theorem §C10.9.4]]。
>
> ![[ph-qft-c8-10-1.svg|460]]
> *HW10 P2：electron line 与 external field 的 vertex（PS/HW10 sign，$q=p'-p$）。(a) General $A_\mu(x)$ 提供 four-momentum $q$，没有 $\delta^4$；(b) static field 只提供 $\mathbf q$，不提供 energy，留下 $2\pi\delta(E_f-E_i)$。*
>
> - **HW10 P2(a)**：$S\supset-i\int d^4x\,e\bar\psi\gamma^\mu\psi A_\mu$
>   - 四项中 $a^\dagger b^\dagger$、$ba$ 在 one-electron states 之间为零，$bb^\dagger$ 是 unscattered electron × vacuum value（normal ordering 去掉），只有 $a^\dagger a$ scatter
>   - anticommute 得 $\delta^3$'s，$\sqrt{2E}$'s 抵消 ⇒ $\langle p',s'|iT|p,s\rangle=-ie\,\bar u^{s'}(p')\gamma^\mu u^s(p)\tilde A_\mu(p'-p)$ — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-2|Theorem §C13.10.2]], [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-3|Theorem §C13.10.3]]。
> - **HW10 P2(b1)–(b2)**（wave packets）。Route：
>   - packet $|\phi_b\rangle=\int\frac{d^3k}{(2\pi)^3}\frac{\phi(\mathbf k)}{\sqrt{2E_k}}e^{-i\mathbf b\cdot\mathbf k}|k\rangle$
>   - $\sigma=\int d^2b\,\mathcal P(\mathbf b)$；$\int d^2b$ 给 $(2\pi)^2\delta^2(\mathbf k_\perp-\mathbf k'_\perp)$
>   - $\delta(E_k-E_{k'})=\frac{E_k}{|k^z|}[\delta(k'^z-k^z)+\delta(k'^z+k^z)]$，reflected root 对 narrow packet 没有 overlap，丢掉
>   - $|k^z|/E=v_i$ ⇒ $d\sigma=\frac1{v_i}\frac1{2E_i}\frac{d^3p_f}{(2\pi)^3}\frac1{2E_f}|\mathcal M|^2\,2\pi\delta(E_f-E_i)$
>   - (b2) $\delta(E_f-E_i)=\frac1{v_i}\delta(\rho_f-|\mathbf p_i|)$ ⇒ $\frac{|\mathbf p_i|^2}{v_i^2E_i^2}\frac{|\mathcal M|^2}{16\pi^2}=\frac{|\mathcal M|^2}{16\pi^2}$ — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-4|Theorem §C10.10.4]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^lem-c10-10-3|Lemma §C10.10.3]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-6|Theorem §C10.10.6]]。
>
> ![[ph-qft-c8-10-3.svg|440]]
> *HW10 P2(c)–P3：(a) $\mathbf q=\mathbf p'-\mathbf p$ 是 isosceles triangle 的底边，$|\mathbf q|=2|\mathbf p|\sin\frac\theta2$；(b) Rutherford 的 angular dependence $1/\sin^4\frac\theta2$（log scale），forward 发散，所以 total $\sigma=\infty$。*
>
> - **HW10 P2(c)**（Coulomb，first part）。Route：
>   - static ⇒ $\tilde A_\mu(q)=2\pi\delta(q^0)\tilde A_\mu(\mathbf q)$
>   - regulator $e^{-\epsilon r}$，polar axis $\parallel\mathbf q$，$\int_{-1}^1du\,e^{-i|\mathbf q|ru}=\frac{i}{|\mathbf q|r}(e^{-i|\mathbf q|r}-e^{i|\mathbf q|r})$，$\int_0^\infty e^{-(\epsilon\pm i|\mathbf q|)r}dr=\frac1{\epsilon\pm i|\mathbf q|}$ ⇒ $\tilde A_0=\frac{Ze}{|\mathbf q|^2}$
>   - $\frac{d\sigma}{d\Omega}=\frac{Z^2e^4}{16\pi^2|\mathbf q|^4}|\bar u\gamma^0u|^2$（NR 部分 → E4）[[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-6|Theorem §C13.10.6]], [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-8|Theorem §C13.10.8]]。
> - **HW10 P3(a)–(c)**（Mott）。
>   - (a) $\tilde A_0=\frac{Ze}{4|\mathbf p|^2\sin^2(\theta/2)}$（无 NR approximation）
>   - (b) $\frac12\sum|\bar u'\gamma^0u|^2=4E^2(1-\beta^2\sin^2\frac\theta2)$（trick $\gamma^0\slashed p\gamma^0=\slashed{\tilde p}$，→ D4）
>   - (c) $\frac12\sum|\mathcal M|^2=\frac{Z^2e^4E^2}{4|\mathbf p|^4\sin^4(\theta/2)}(1-\beta^2\sin^2\frac\theta2)$，$e^4=16\pi^2\alpha^2$，$E=|\mathbf p|/\beta$
>   - ⇒ $\boxed{\frac{d\sigma}{d\Omega}=\frac{Z^2\alpha^2}{4|\mathbf p|^2\beta^2\sin^4\frac\theta2}(1-\beta^2\sin^2\tfrac\theta2)}$ — [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-1|Theorem §C13.11.1]], [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-2|Theorem §C13.11.2]], [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]。
> - **HW12 P2(c)**（Bhabha）。Route：CM formula，equal masses ⇒ $|\vec p'|=|\vec p|$，flux $4E_{\rm cm}|\vec p|$ ⇒ $\frac{d\sigma}{d\Omega}=\frac1{64\pi^2E_{\rm cm}^2}\cdot\frac14\sum|\mathcal M|^2=\frac{e^4}{32\pi^2s}[\dots]$（bracket of 2(b)）
>   - CM：$s=4E^2$，$t=-2|\vec p|^2(1-\cos\theta)$，$u=-2|\vec p|^2(1+\cos\theta)$，$|\vec p|^2=\frac14E_{\rm cm}^2-m^2$；结果（user 的形式）
>   $\frac{d\sigma}{d\Omega}=\frac{e^4}{32\pi^2E_{\rm cm}^2}\Big[\frac{|\vec p|^4(1+\cos^2\theta)+4m^2|\vec p|^2+3m^4}{2(|\vec p|^2+m^2)^2}+\frac{|\vec p|^4(5+2\cos\theta+\cos^2\theta)+4m^2|\vec p|^2(1+\cos\theta)+2m^4}{|\vec p|^4(1-\cos\theta)^2}-\frac{[|\vec p|^2(1+\cos\theta)+m^2][|\vec p|^2(1+\cos\theta)+3m^2]}{|\vec p|^2(|\vec p|^2+m^2)(1-\cos\theta)}\Big]$ — [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-2|Theorem §C13.21.2]], [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-3|Theorem §C13.21.3]]。PS 要 $\frac{d\sigma}{d\cos\theta}=2\pi\frac{d\sigma}{d\Omega}$；$m=0$ 形式见"公式"。
> - **HW13 P2(c)**（$e\mu$，CM → Mott）。Route：$\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}=\frac1{2E\,2E_k|v_e-v_\mu|}\frac{|\vec p'|}{(2\pi)^24E_{\rm cm}}|\mathcal M|^2$
>   - $\vec k=-\vec p$ ⇒ flux $4|\vec p|E_{\rm cm}$；elastic $|\vec p'|=|\vec p|$ ⇒ $\frac1{64\pi^2E_{\rm cm}^2}\frac14\sum|\mathcal M|^2$；large $m_\mu$ 部分 → E4 — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-7|Theorem §C13.24.7]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-8|Theorem §C13.24.8]]。
>
> ![[ph-qft-c8a-25-1.svg|400]]
> *HW13 P3(d)：$s\,\frac{d\sigma}{d\Omega}/\alpha^2$ against $\cos\theta$（log scale）。Black：massless 结果 $\frac{1+\cos^2\theta}{\sin^2\theta}$；blue/red：保留 electron mass（vault 的补充，$\beta=0.99$、$0.9$），在 $\cos\theta=\pm1$ finite。对 $\cos\theta=0$ 对称：$\theta$ 与 $\pi-\theta$ 是同一 photon pair。*
>
> - **HW13 P3(d)**（$e^+e^-\to\gamma\gamma$，$m=0$）。Route：$E_p=E_k=|\vec p|=|\vec p'|=\frac{E_{\rm cm}}2$，$|v_p-v_k|=2$ ⇒ $\frac{d\sigma}{d\Omega}=\frac1{64\pi^2s}\frac14\sum|\mathcal M|^2=\frac{e^4}{32\pi^2s}(\frac ut+\frac tu)$
>   - $\frac ut+\frac tu=\frac{2(1+\cos^2\theta)}{\sin^2\theta}$ ⇒ $\boxed{\frac{d\sigma}{d\Omega}=\frac{e^4}{16\pi^2s}\frac{1+\cos^2\theta}{\sin^2\theta}}$
>   - identical photons：$\theta$ 与 $\pi-\theta$ 是同一 final state ⇒ total $\sigma$ 只积半个 sphere — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-8|Theorem §C13.26.8]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-9|Theorem §C13.26.9]], [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c13-26-10|Theorem §C13.26.10]]。

> [!caution] 易错点
> - **$|\mathbf v_A-\mathbf v_B|$ 是 velocity difference**（head-on UR → 2），不是 relative velocity — [[§C10.3 The Cross Section#^cau-c10-3-2|§C10.3, Caution: The velocity difference is not a relative velocity]]。
> - **Unequal masses 保留 $|\mathbf p_f|/|\mathbf p_i|$**；$\frac1{64\pi^2E_{\rm cm}^2}$ 只在 $|\mathbf p_f|=|\mathbf p_i|$（elastic 或 all equal）时成立。
> - **$S_{\rm id}$**：只对 identical **final** particles；只除 integrated $\sigma$、$\Gamma$，不除 $d\sigma/d\Omega$；和 diagram 的 symmetry factor、$\hat S$ 不是一回事 — [[§C10.1 The S-Matrix and the Invariant Amplitude#^cau-c10-1-2|§C10.1, Caution: Four S's]]。
> - **Decay**：$\frac1{2m_A}$ in the rest frame（不是 $\frac1{2E}$）；$\Gamma=0$ below threshold；$\Phi\to\phi\phi$ 的两个 2 不抵消。
> - **Fixed target 的 $\mathcal M$ dimension $-1$**，配 $\frac{|\mathcal M|^2}{16\pi^2}$；two-particle 的 $\mathcal M$ 配 $\frac{1}{64\pi^2E_{\rm cm}^2}$：不能混 — [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^cau-c10-10-1|§C10.10, Caution: This ℳ is not the ℳ of two-particle scattering]]。Source 不 average spin（它不是 state），electron 的 $\frac12$ 要 average。
> - **Momentum-transfer sign**：HW10/PS 用 $\mathbf q=\mathbf p'-\mathbf p$ 和 $e^{-i\mathbf q\cdot\mathbf x}$；Lecture 18 用 $\mathbf q=\mathbf p-\mathbf p'$ 和 $e^{+i\mathbf q\cdot\mathbf x}$；central potential 结果相同 — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^cau-c13-10-2|§C13.10, Caution: The sign of the momentum transfer]]。Fourier sign：$\tilde A(q)=\int e^{+iq\cdot x}A$ 在 $q=p'-p$。
> - **Regulator** $e^{-\epsilon r}$ 必须先积分再 $\epsilon\to0$；total Rutherford/Mott $\sigma=\infty$（forward $\sin^{-4}\frac\theta2$）。
> - **$p'\cdot\tilde p=E^2+\mathbf p'\cdot\mathbf p$**（$\tilde p$ 的 $+$），不是 $E^2-\mathbf p'\cdot\mathbf p$。
> - **$e$ 是 coupling letter**（electron 的 $e<0$），只出现 $e^2$ — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^cau-c13-10-1|§C13.10, Caution: The letter e in the potential of the nucleus]]。
> - **$e^4/(32\pi^2s)=\alpha^2/(2s)$**，不是 $\alpha^2/s$。

> [!remark] 自检
> - **Dimensions**：$[\sigma]=-2$，$[\Gamma]=1$；$[\mathcal M]=0$（$2\to2$），$1$（$1\to2$），$-1$（fixed target）[[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-5|Theorem §C10.1.5]], [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^cau-c10-10-1|§C10.10, Caution: This ℳ is not the ℳ of two-particle scattering]]。
> - **Massless**：$\frac{d\sigma}{d\Omega}\propto\frac1s$（唯一的 scale）[[§C10.4 Two-Body Scattering Kinematics#^rem-c10-4-3|§C10.4, Remark: Why 1/E²: dimensional analysis]]。
> - **Threshold**：phase space $\propto\beta\to0$。
> - **Limits**：Mott $\beta\to0$ → Rutherford；heavy-muon $e\mu$ → Mott（→ E4）。
> - **Positivity**；identical particles：$d\sigma/d\Omega(\theta)=d\sigma/d\Omega(\pi-\theta)$（$\gamma\gamma$ ✓）。
> - **Numbers**：$\sigma_{\rm Thomson}\approx0.665$ b；$\frac{4\pi\alpha^2}{3s}\approx\frac{86.8\ \text{nb}}{s/\text{GeV}^2}$。

> [!abstract] PS 对照
> - §4.5 pp. 100–108：$d\sigma$ (4.79) 与 $d\Pi_n$ (4.80) p. 106；two-body CM (4.81)–(4.85) p. 107，all masses equal (4.84) $\frac{|\mathcal M|^2}{64\pi^2E_{\rm cm}^2}$；decay (4.86) p. 108；identical particles p. 108（"divide by $n!$"）。
> - Problem 4.2（$\Phi\to\phi\phi$）；Problem 4.4 pp. 129–130（Rutherford；PS 的 $\mathbf q=\mathbf p'-\mathbf p$，$\tilde A(\mathbf q)=\int e^{-i\mathbf q\cdot\mathbf x}A$ = HW10）；Problem 5.1 p. 169（Mott）。
> - $e^+e^-\to\mu^+\mu^-$ (5.10)–(5.13) p. 136；Bhabha Problem 5.2 p. 170（问 $d\sigma/d\cos\theta$）；$e^+e^-\to\gamma\gamma$ (5.106)–(5.108) pp. 168–169（(5.107) high-energy，(5.108) half-range total）。
> - Course vs PS：同一套公式；只有 momentum-transfer sign 和 labels 不同（见上）。

### E4 Limits & approximations
*覆盖：Lectures 17–18, 20–22 · HW10 P2(c), P3(c), HW12 P2(c), P3(e)–(f), HW13 P2(b)–(c), P3(d)（另：HW11 P2(c)–(d) → D5，HW10 P1(c) threshold → C4）· PS pp. 121–122 (4.123)–(4.128); Problems 4.4, 5.1, 5.2; §5.5 pp. 159–165 · ★*

> [!principle] 这块解决什么题
> - "Take $m_\mu\to\infty$ at fixed $E,\theta$; result = power of $m_\mu$ × $m_\mu$-independent function; then the cross section → Mott"（HW13 P2(b)–(c)）；light："in the limit $m_\mu\to\infty$, what does the muon line become?"
> - "Nonrelativistic limit"：$\bar u^{s'}(p')\gamma^0u^s(p)\to$ ?，Mott → Rutherford（HW10 P2(c)，P3(c)）；"is the potential attractive or repulsive? Yukawa potential?"（Lectures 17–18）。
> - "For $M^2\gg|s|,|t|,|u|$ find the effective couplings; check dimensions and symmetry"（HW12 P3(e)–(f)）；light："integrate out a heavy scalar: what contact coupling results?"
> - "Why does the Bhabha cross section diverge as $\theta\to0$?"（PS 5.2 最后一问）；"forward/backward peaks"；"which helicity amplitudes dominate forward Møller?"（→ D5）。
> - "Klein–Nishina / Thomson limit / high-energy Compton"（Lecture 22）。
> - "High-energy (massless) limit"：$\frac{d\sigma}{d\Omega}\propto\frac1s$；哪里 massless 公式失效。

> [!definition] 概念
> - **一个 limit = 对一个 small dimensionless ratio 展开**（$E/M$，$|\mathbf p|/m$，$q^2/M^2$，$m/E$）。先写清**什么固定**（heavy-muon：$E$、$\theta$ 固定，$m_\mu\to\infty$），然后**保留 leading power 的所有项**：同一 power 的项不能因为"看起来小"丢掉。
> - **Heavy target（static source）.** Heavy particle 在 rest frame：它吸收 momentum $\mathbf q$ 但几乎不吸收 energy（recoil energy $O(|\mathbf q|^2/M)$），所以 light particle 的 energy 不变 — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-4|Theorem §C13.24.4]]。
>   - Heavy line 变成 $\bar u(k')\gamma^\mu u(k)\simeq2M\delta^{\mu0}\delta^{rr'}$：spin 不变，只通过 charge density 耦合 = static Coulomb source
>   - photon line + muon line 合成 external-field vertex。
>   - $|\mathcal M|^2$ 的 $M^2$ 正好被 flux 的 $\frac1{2M}$ 和 phase space 的 $\frac1{2M}$ 抵消，留下 fixed-target 公式 $\frac{|\mathcal M_{\rm ext}|^2}{16\pi^2}$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-9|Theorem §C13.24.9]]。
>
> ![[ph-qft-rev-e4-1.svg|520]]
> *Heavy-target limit（HW13 labels，$q=p-p'$，$M\equiv m_\mu$）：(a) muon 在 rest，吸收 $\mathbf q$ 但几乎不吸收 energy；(b) $M\to\infty$ 时 muon line 和 photon line 合成 static Coulomb source 的 external-field vertex。下：limit 的链条 $e\mu$ → Mott → Rutherford。*
>
> - **Nonrelativistic limit.** $|\mathbf p|\ll m$：spinors 只剩 two-spinor 部分，$\bar u'u\simeq\bar u'\gamma^0u\simeq2m\delta^{ss'}$（spin conserved），$\bar u\gamma^iu=O(|\mathbf p|)$（magnetism 被 $|\mathbf p|/m$ 压低）；antiparticles：$\bar vv\simeq-2m\delta$，$\bar v\gamma^0v\simeq+2m\delta$ — [[§C12.7 The Yukawa Potential#^thm-c12-7-1|Theorem §C12.7.1]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-1|Theorem §C13.5.1]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-4|Theorem §C13.5.4]]。
> - **Born comparison → potential.** NR quantum mechanics 的一阶 amplitude 是 $-i\tilde V(\mathbf q)\,2\pi\delta(E_f-E_i)$；去掉 relativistic normalization（每个 particle $2m\delta$）后的 $\mathcal M_{\rm NR}$ 满足 $i\mathcal M_{\rm NR}=-i\tilde V(\mathbf q)$（course：$\mathbf q=\mathbf p-\mathbf p'$，$\tilde V(\mathbf q)=\int d^3x\,e^{i\mathbf q\cdot\mathbf x}V$）[[§C12.7 The Yukawa Potential#^def-c12-7-1|Def. §C12.7.1]], [[§C12.7 The Yukawa Potential#^thm-c12-7-5|Theorem §C12.7.5]]。比较的是 amplitude 本身，不是平方，所以 $\mathcal M$ 的 overall sign 有物理意义 — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-6|Theorem §C13.5.6]]。
> - **Potential 的 sign** 由三样东西决定：vertex factors 的乘积、propagator（photon 的 $g_{00}$ 是"wrong sign"那一项）、contraction sign（$f\bar f$ 多一个 $-$）和 spinor products（$\bar vv=-2m$）。Scalar exchange：所有 pair attract；vector exchange：like charges repel，$f\bar f$ attract；tensor（gravity）：全部 attract — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^pr-c13-5-8|Principle §C13.5.8]]。
>
> ![[ph-qft-c8-5-2.svg|500]]
> *从 Feynman rules 到 potential 的 sign chain（course 的 $\mathbf q=\mathbf p-\mathbf p'$）：vertices × propagator、spinor products、contraction sign 相乘得 $\tilde V(\mathbf q)$；red 标出与 scalar $ff'$ 那一行不同的 sign。Scalar exchange 总是 attract；vector exchange 的 like charges repel、$f\bar f'$ attract。*
>
> - **Low-energy EFT.** Heavy field（mass $M$）的 propagator 在 $|q^2|\ll M^2$ 时变成 $-\frac{i}{M^2}$，即一个 **contact interaction**
>   - **matching**：选 effective $\mathcal L$ 的 couplings 使它的 amplitudes 等于 full theory 的 low-energy amplitudes — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c11-12-1|Def. §C11.12.1]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c11-12-2|Def. §C11.12.2]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c11-12-3|Def. §C11.12.3]]。
>   - Heavy physics 只通过 suppressed couplings（$\propto1/M^2$）出现：**decoupling** — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c11-12-4|Def. §C11.12.4]]。Effective $\mathcal L$ 保留 full theory 的 symmetries。
>
> ![[ph-qft-c6c-12-3.svg|460]]
> *$M^2\gg|q^2|$ 时一次 $C$ exchange 相当于一个 quartic contact vertex；右边：effective theory 的三个 vertices，以及每个替代的 exchange channels 数（$AA\to AA$、$BB\to BB$ 三个，$AB$ 一个）。*
>
> - **Massless / high-energy limit.** $E\gg m$：masses 设为零；$\frac{d\sigma}{d\Omega}$ 只剩 scale $s$，dimensional analysis ⇒ $\propto\frac1s$ — [[§C10.4 Two-Body Scattering Kinematics#^rem-c10-4-3|§C10.4, Remark: Why 1/E²: dimensional analysis]]；chirality = helicity，vector vertex 保持 helicity（→ D5）。Massless 公式在 propagator denominator → 0 的地方失效：mass 把 divergence 截断成 log — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-8|Theorem §C13.18.8]]。
> - **Forward/backward peaks.** Amplitude 在某个 internal line 接近 mass shell 时变大 — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^rem-c13-18-2|§C13.18, Remark: The physical origin of the backward peak]]：
>   - $t$-channel photon，$t\to0$ ⇒ forward peak（Rutherford/Mott/$e\mu$/Bhabha/Møller，$\frac{d\sigma}{d\Omega}\propto\theta^{-4}$，total $\sigma=\infty$）[[§C13.13 The Cross Section for Electron–Muon Scattering#^thm-c13-13-6|Theorem §C13.13.6]], [[§C13.21 Bhabha Scattering꞉ the Cross Section#^rem-c13-21-1|§C13.21, Remark: Why the cross section diverges in the forward direction]]
>   - $u$-channel internal electron，$u\to m^2$ ⇒ high-energy Compton 的 backward peak — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-7|Theorem §C13.18.7]]
>   - $e^+e^-\to\gamma\gamma$ 两边都有 — [[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^rem-c13-26-1|§C13.26, Remark: Where the massless cross section diverges, and what the electron mass does]]。
>
> ![[ph-qft-c8a-20-1.svg|400]]
> *Massless Bhabha 的 $\frac14\sum|\mathcal M|^2/e^4$ against $\cos\theta$：forward peak 全部来自 $t$-channel square（red，$\propto1/t^2$）；$s$-channel square（blue）只是 $1+\cos^2\theta$；interference（green，dashed）为负。*
>
> - **Compton 的三个 regime**（lab，electron at rest）：kinematics 固定 $\omega'(\theta)$（Compton formula，只用 momentum conservation）；QED 给 Klein–Nishina；$\omega\ll m$ 是 classical Thomson — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-1|Theorem §C13.18.1]], [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-4|Theorem §C13.18.4]], [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-5|Theorem §C13.18.5]]。
>
> ![[ph-qft-c8a-17-2.svg|420]]
> *Klein–Nishina（lab frame）对四个 photon energies：$\omega/m\to0$ 是 Thomson 的 $1+\cos^2\theta$；所有曲线 forward value 相同（$\frac{d\sigma}{d\cos\theta}=\frac{2\pi\alpha^2}{m^2}$）；$\omega/m$ 增大时 large angles 被 $(\omega'/\omega)^2$ 压低。*

> [!theorem] 公式
> **Heavy target**（HW13 labels $e^-(p)\mu^-(k)\to e^-(p')\mu^-(k')$，$q=p-p'$，$M\equiv m_\mu$）
> - $k=(M,\mathbf 0)$，$\mathbf k'=\mathbf q$，$k'^0=M+O(|\mathbf q|^2/M)$，$E'=E$，$|\mathbf p'|=|\mathbf p|$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-4|Theorem §C13.24.4]]
> - $p\cdot k=p'\cdot k\simeq p\cdot k'\simeq p'\cdot k'\simeq EM$，$p\cdot p'=E^2-|\mathbf p|^2\cos\theta$，$k\cdot k'=M^2-\frac12q^2\simeq M^2$，$q^2=-4|\mathbf p|^2\sin^2\frac\theta2$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-5|Theorem §C13.24.5]]
> - $\frac14\sum|\mathcal M|^2\simeq M^2\frac{e^4E^2(1-\beta^2\sin^2\frac\theta2)}{|\mathbf p|^4\sin^4\frac\theta2}$，$\beta=|\mathbf p|/E$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-6|Theorem §C13.24.6]]
> - $E_{\rm cm}\simeq M$ ⇒ $\frac{d\sigma}{d\Omega}=\frac{e^4E^2}{64\pi^2|\mathbf p|^4\sin^4\frac\theta2}(1-\beta^2\sin^2\frac\theta2)=\frac{\alpha^2}{4|\mathbf p|^2\beta^2\sin^4\frac\theta2}(1-\beta^2\sin^2\frac\theta2)$ = Mott（$Z=1$）[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-8|Theorem §C13.24.8]]
> - $\bar u^{r'}(k')\gamma^\mu u^r(k)\simeq2M\delta^{\mu0}\delta^{rr'}$；$\mathcal M\simeq2M\delta^{rr'}\mathcal M_{\rm ext}$，$\mathcal M_{\rm ext}=-e\,\bar u(p')\gamma^0u(p)\frac{e}{|\mathbf q|^2}$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-9|Theorem §C13.24.9]]
> - Small angles，any masses（CM，$Q$ = common $|\mathbf p|$）：$\bigl(\frac{d\sigma}{d\Omega}\bigr)_{\rm cm}\simeq\frac{4\alpha^2(p\cdot k)^2}{E_{\rm cm}^2Q^4\theta^4}$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-10|Theorem §C13.24.10]]
>
> **Nonrelativistic**
> - $\bar u^{s'}(p')u^s(p)\simeq2m\delta^{ss'}$，$\bar u^{s'}(p')\gamma^0u^s(p)\simeq2m\delta^{ss'}$，$\bar u\gamma^iu=O(|\mathbf p|)$；$\bar v^r(k)v^{r'}(k')\simeq-2m\delta^{rr'}$，$\bar v^r(k)\gamma^0v^{r'}(k')\simeq+2m\delta^{rr'}$ — [[§C12.7 The Yukawa Potential#^thm-c12-7-1|Theorem §C12.7.1]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-1|Theorem §C13.5.1]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-4|Theorem §C13.5.4]]
> - $i\mathcal M=i\mathcal M_{\rm NR}(2m_1\delta^{ss'})(2m_2\delta^{rr'})$，$i\mathcal M_{\rm NR}=-i\tilde V(\mathbf q)$，$\mathbf q=\mathbf p-\mathbf p'$，$\tilde V(\mathbf q)=\int d^3x\,e^{i\mathbf q\cdot\mathbf x}V(\mathbf x)$ — [[§C12.7 The Yukawa Potential#^def-c12-7-1|Def. §C12.7.1]], [[§C12.7 The Yukawa Potential#^thm-c12-7-5|Theorem §C12.7.5]]
> - Yukawa（$-g\phi\bar\psi\psi$）：$\tilde V=\frac{-g^2}{|\mathbf q|^2+m_\phi^2}$，$V(r)=-\frac{g^2}{4\pi r}e^{-m_\phi r}$，$ff$、$f\bar f$、$\bar f\bar f$ 都 attractive — [[§C12.7 The Yukawa Potential#^thm-c12-7-3|Theorem §C12.7.3]], [[§C12.7 The Yukawa Potential#^thm-c12-7-4|Theorem §C12.7.4]]
> - QED：$f_1f_2$：$i\mathcal M_{\rm NR}=-\frac{ie^2}{|\mathbf q|^2}$，$V=+\frac{e^2}{4\pi r}$（repel）；$f_1\bar f_2$：$+\frac{ie^2}{|\mathbf q|^2}$，$V=-\frac{e^2}{4\pi r}$（attract）；$\bar f_1\bar f_2$：repel — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-3|Theorem §C13.5.3]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-7|Theorem §C13.5.7]]
> - Contraction signs（one-boson exchange，bra = adjoint）：$ff'$ $+$，$f\bar f'$ $-$，$\bar f\bar f'$ $+$ — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-5|Theorem §C13.5.5]]
> - Scalar：attract/attract；vector：repel（like）/attract（$f\bar f$）；tensor：attract/attract — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^pr-c13-5-8|Principle §C13.5.8]]
> - External Coulomb field，NR：$\frac{i\mathcal M}{2m}=-ie\tilde A_0(\mathbf q)\delta^{ss'}$（Born amplitude of $V=eA_0$）[[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-9|Theorem §C13.10.9]]
> - **Rutherford**：$\frac{d\sigma}{d\Omega}=\frac{Z^2\alpha^2}{4m^2v^4\sin^4(\theta/2)}$（Mott 在 $\beta=v\ll1$，$|\mathbf p|\simeq mv$，bracket → 1）[[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-8|Theorem §C13.10.8]], [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]
>
> **Low-energy EFT**（HW12 P3：$\mathcal L\supset-\frac12M^2\phi_C^2-g\phi_C(\phi_A^2+\phi_B^2)$）
> - $\frac1{q^2-M^2}=-\frac1{M^2}\bigl(1+\frac{q^2}{M^2}+\cdots\bigr)$；每个 channel $\mathcal M_{\rm ch}=\frac{-4g^2}{q^2-M^2}\simeq\frac{4g^2}{M^2}$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|Theorem §C11.12.7]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|Theorem §C11.12.8]]
> - $\mathcal M_{AA\to AA}=\mathcal M_{BB\to BB}\simeq\frac{12g^2}{M^2}$（$s,t,u$），$\mathcal M_{BB\to AA}\simeq\mathcal M_{AB\to AB}\simeq\frac{4g^2}{M^2}$（$s$ only；$t$ only）[[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|Theorem §C11.12.8]]
> - EFT vertices（problem 的 normalization $+\lambda_A\phi_A^4+\lambda_B\phi_B^4+\lambda\phi_A^2\phi_B^2$，no $\frac1{4!}$）：$24i\lambda_A$，$24i\lambda_B$，$4i\lambda$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-10|Theorem §C11.12.10]]
> - Matching：$\lambda_A=\lambda_B=\frac{g^2}{2M^2}$，$\lambda=\frac{g^2}{M^2}$，$\mathcal L^{\rm eff}_{\rm int}=\frac{g^2}{2M^2}(\phi_A^2+\phi_B^2)^2$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-11|Theorem §C11.12.11]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-13|Theorem §C11.12.13]]
> - Dimensions：$[g]=1$，$[\lambda_i]=2[g]-2[M]=0$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-12|Theorem §C11.12.12]]
> - EOM route：$\phi_C\simeq-\frac g{M^2}(\phi_A^2+\phi_B^2)$ 代回 — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-14|★ Theorem §C11.12.14]]
>
> **Massless / forward–backward**
> - $e^-\mu^-$ UR，$\theta\to0$：$\frac{d\sigma}{d\Omega}\simeq\frac{16\alpha^2}{E_{\rm cm}^2\theta^4}$；$\sigma(\theta>\theta_0)\simeq\frac{16\pi\alpha^2}{E_{\rm cm}^2\theta_0^2}$ — [[§C13.13 The Cross Section for Electron–Muon Scattering#^thm-c13-13-6|Theorem §C13.13.6]]
> - Bhabha $m=0$：$\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4s}\bigl(\frac{3+\cos^2\theta}{1-\cos\theta}\bigr)^2$，forward 来自 $t$-channel 的 $\frac1{t^2}$ — [[§C13.21 Bhabha Scattering꞉ the Cross Section#^thm-c13-21-4|Theorem §C13.21.4]], [[§C13.21 Bhabha Scattering꞉ the Cross Section#^rem-c13-21-1|§C13.21, Remark: Why the cross section diverges in the forward direction]]
> - Forward vector vertex：$\bar u_{\lambda'}(p)\gamma^\mu u_\lambda(p)=2p^\mu\delta_{\lambda\lambda'}$ ⇒ helicity-conserving amplitudes dominate（→ D5）[[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-2|Theorem §C14.12.2]], [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-3|Theorem §C14.12.3]], [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-4|Theorem §C14.12.4]]
> - Mott backward：bracket $1-\beta^2\sin^2\frac\pi2=1-\beta^2\to0$ as $\beta\to1$（helicity conservation）[[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]
>
> **Compton**（class labels $\gamma(k)e^-(p)\to\gamma(k')e^-(p')$）
> - Lab：$\omega'=\frac{\omega}{1+\frac\omega m(1-\cos\theta)}$，$\frac1{\omega'}-\frac1\omega=\frac{1-\cos\theta}m$；$\lambda'-\lambda=\frac{2\pi}m(1-\cos\theta)$ — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-1|Theorem §C13.18.1]]
> - Lab：$\int d\Pi_2F=\int d\cos\theta\,\frac{\omega'^2}{8\pi\omega m}F$；$p\cdot k=m\omega$，$p\cdot k'=m\omega'$ ⇒ $\frac14\sum|\mathcal M|^2=2e^4\bigl[\frac{\omega'}\omega+\frac\omega{\omega'}-\sin^2\theta\bigr]$ — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-2|Theorem §C13.18.2]], [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-3|Theorem §C13.18.3]]
> - **Klein–Nishina**：$\frac{d\sigma}{d\cos\theta}=\frac{\pi\alpha^2}{m^2}\bigl(\frac{\omega'}\omega\bigr)^2\bigl[\frac{\omega'}\omega+\frac\omega{\omega'}-\sin^2\theta\bigr]$ — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-4|Theorem §C13.18.4]]
> - **Thomson**（$\omega\ll m$）：$\frac{d\sigma}{d\cos\theta}=\frac{\pi\alpha^2}{m^2}(1+\cos^2\theta)$，$\sigma=\frac{8\pi\alpha^2}{3m^2}$ — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-5|Theorem §C13.18.5]]
> - High energy（CM）：$\frac14\sum|\mathcal M|^2\simeq2e^4\bigl[\frac{1+\cos\theta}2+\frac2{1+\cos\theta}\bigr]$，$\frac{d\sigma}{d\Omega}\simeq\frac{\alpha^2}s\frac1{1+\cos\theta}$（near $\theta=\pi$）
>   - $\sigma\simeq\frac{2\pi\alpha^2}s\log\bigl(1+\frac s{m^2}\bigr)$ — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-7|Theorem §C13.18.7]], [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-8|Theorem §C13.18.8]]

> [!model] 步骤
> 1. **写清 limit**：哪个 ratio 小，什么固定（$E,\theta$ fixed；或 $q^2/M^2\to0$；或 $|\mathbf p|/m\to0$；或 $m/E\to0$）。
> 2. **Kinematics 先展开**：heavy target 无 recoil（$E'=E$）；NR $p\simeq(m,\mathbf p)$；dot products 到 leading order。
> 3. **代入 exact 结果，保留 leading power 的全部项**（heavy-muon：$m_e^2k\cdot k'$ 也是 $O(M^2)$）。
> 4. **在 amplitude 层面的 limit**（如果问的是"line becomes …"或 potential）：spinor products 的 limit（$2m\delta$），propagator 的 limit（$-\frac1{M^2}$；$-\frac1{|\mathbf q|^2}$）。
> 5. **Kinematic prefactor 同时取 limit**：$E_{\rm cm}\simeq M$；powers of $M$ 必须抵消。
> 6. **Potential**：去掉 $2m\delta$'s，$i\mathcal M_{\rm NR}=-i\tilde V(\mathbf q)$，Fourier 回 $V(r)$；sign 读 attract/repel。
> 7. **EFT**：full amplitudes 展开 → 写最一般的 contact terms（带 symmetries）→ 它们的 vertices → process by process 等式（overdetermined 要一致）→ dimensions → symmetry check。
> 8. **Peaks**：找 denominator → 0 的 channel（$t\to0$ forward，$u\to0$ backward），那个 diagram 主导；mass 把 divergence 截成 log。

> [!derivation] 推导
> - **Heavy-muon bracket** — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-6|Theorem §C13.24.6]]（$m\equiv m_e$）：
>   $(p\cdot k)(p'\cdot k')+(p\cdot k')(p'\cdot k)-M^2(p\cdot p')-m^2(k\cdot k')+2m^2M^2$
>   $\simeq2E^2M^2-M^2(E^2-|\mathbf p|^2\cos\theta)-m^2M^2+2m^2M^2$（leading order dot products）
>   $=M^2(E^2+m^2+|\mathbf p|^2\cos\theta)$
>   $=M^2\bigl(2E^2-|\mathbf p|^2(1-\cos\theta)\bigr)=2M^2E^2\bigl(1-\beta^2\sin^2\frac\theta2\bigr)$（$m^2=E^2-|\mathbf p|^2$）
>   $\times\frac{8e^4}{q^4}$，$q^4=16|\mathbf p|^4\sin^4\frac\theta2$ ⇒ $M^2\frac{e^4E^2(1-\beta^2\sin^2\frac\theta2)}{|\mathbf p|^4\sin^4\frac\theta2}$。
> - **→ Mott** — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-8|Theorem §C13.24.8]]：$\frac{d\sigma}{d\Omega}=\frac{1}{64\pi^2E_{\rm cm}^2}\frac14\sum|\mathcal M|^2$，$E_{\rm cm}\simeq M$ ⇒ $M^2$ 抵消 ⇒ $\frac{e^4E^2}{64\pi^2|\mathbf p|^4\sin^4\frac\theta2}(\dots)=\frac{\alpha^2}{4|\mathbf p|^2\beta^2\sin^4\frac\theta2}(\dots)$（$e^4=16\pi^2\alpha^2$，$E^2/|\mathbf p|^4=1/(|\mathbf p|^2\beta^2)$）。
> - **Mott → Rutherford** — [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]：$\beta=v\ll1$，$|\mathbf p|\simeq mv$ ⇒ $4|\mathbf p|^2\beta^2\simeq4m^2v^4$，$1-\beta^2\sin^2\frac\theta2\to1$ ⇒ $\frac{Z^2\alpha^2}{4m^2v^4\sin^4(\theta/2)}$。
> - **Yukawa potential sign** — [[§C12.7 The Yukawa Potential#^thm-c12-7-2|Theorem §C12.7.2]], [[§C12.7 The Yukawa Potential#^thm-c12-7-3|Theorem §C12.7.3]]：$i\mathcal M=(-ig)^2\frac{i}{q^2-m_\phi^2}(2m\delta)(2m\delta)$，$q^2\simeq-|\mathbf q|^2$
>   $=\frac{-ig^2}{-|\mathbf q|^2-m_\phi^2}(2m\delta)^2=\frac{ig^2}{|\mathbf q|^2+m_\phi^2}(2m\delta)^2$
>   ⇒ $-i\tilde V=\frac{ig^2}{|\mathbf q|^2+m_\phi^2}$ ⇒ $\tilde V=\frac{-g^2}{|\mathbf q|^2+m_\phi^2}$ ⇒ $V=-\frac{g^2}{4\pi r}e^{-m_\phi r}$（attractive；Fourier → E3）。
> - **Coulomb sign** — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-2|Theorem §C13.5.2]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-3|Theorem §C13.5.3]]：$i\mathcal M=(-ie)^2\frac{-ig_{00}}{-|\mathbf q|^2}(2m_1\delta)(2m_2\delta)=\frac{-ie^2}{|\mathbf q|^2}(2m_1\delta)(2m_2\delta)$（$g_{00}=+1$）
>   ⇒ $\tilde V=+\frac{e^2}{|\mathbf q|^2}$，$V=+\frac{e^2}{4\pi r}$（repel）；$f\bar f$：contraction $-$，$\bar v\gamma^0v=+2m$ ⇒ $V=-\frac{e^2}{4\pi r}$（attract）。与 Yukawa 相比多了 $-g_{00}=-1$。
> - **EFT matching** — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-11|Theorem §C11.12.11]]：$i\mathcal M_{\rm ch}=(-2ig)^2\frac{i}{q^2-M^2}$ ⇒ $\mathcal M_{\rm ch}=\frac{-4g^2}{q^2-M^2}\simeq\frac{4g^2}{M^2}$（$|q^2|\ll M^2$）
>   EFT：$+\lambda_A\phi_A^4\to\mathcal M=24\lambda_A$，$+\lambda\phi_A^2\phi_B^2\to\mathcal M=4\lambda$
>   $24\lambda_A=\frac{12g^2}{M^2}$，$4\lambda=\frac{4g^2}{M^2}$ ⇒ $\lambda_A=\frac{g^2}{2M^2}$，$\lambda=\frac{g^2}{M^2}$。
> - **EOM route** — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-14|★ Theorem §C11.12.14]]：$(\partial^2+M^2)\phi_C=-g\Phi^2$（$\Phi^2\equiv\phi_A^2+\phi_B^2$），drop $\partial^2$ ⇒ $\phi_C\simeq-\frac g{M^2}\Phi^2$
>   $-\frac12M^2\phi_C^2-g\phi_C\Phi^2=-\frac{g^2}{2M^2}\Phi^4+\frac{g^2}{M^2}\Phi^4=\frac{g^2}{2M^2}\Phi^4$。
> - **Compton formula** — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-1|Theorem §C13.18.1]]：$p'=p+k-k'$，$p'^2=m^2$ ⇒ $p\cdot k-p\cdot k'-k\cdot k'=0$（$k^2=k'^2=0$）
>   ⇒ $m\omega-m\omega'-\omega\omega'(1-\cos\theta)=0$ ⇒ $\frac1{\omega'}-\frac1\omega=\frac{1-\cos\theta}m$。
> - **Lab $|\mathcal M|^2$** — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-3|Theorem §C13.18.3]]：Compton result（→ D4）with $p\cdot k=m\omega$，$p\cdot k'=m\omega'$
>   $2m^2\bigl(\frac1{m\omega}-\frac1{m\omega'}\bigr)=-2(1-\cos\theta)$，$m^4\bigl(\frac1{m\omega}-\frac1{m\omega'}\bigr)^2=(1-\cos\theta)^2$（Compton formula）
>   sum $=-(1-\cos\theta)(1+\cos\theta)=-\sin^2\theta$ ⇒ $2e^4\bigl[\frac{\omega'}\omega+\frac\omega{\omega'}-\sin^2\theta\bigr]$。
> - **Klein–Nishina** — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-4|Theorem §C13.18.4]]：lab flux $2m\cdot2\omega\cdot1$（$|\mathbf v_\gamma-\mathbf 0|=1$）
>   $\frac{d\sigma}{d\cos\theta}=\frac1{4m\omega}\cdot\frac{\omega'^2}{8\pi\omega m}\cdot2e^4[\dots]=\frac{e^4}{16\pi m^2}\frac{\omega'^2}{\omega^2}[\dots]=\frac{\pi\alpha^2}{m^2}\bigl(\frac{\omega'}\omega\bigr)^2[\dots]$。
> - **Thomson** — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-5|Theorem §C13.18.5]]：$\omega'\to\omega$：$[\dots]\to2-\sin^2\theta=1+\cos^2\theta$；$\int_{-1}^1(1+\cos^2\theta)d\cos\theta=\frac83$ ⇒ $\sigma=\frac{8\pi\alpha^2}{3m^2}$。
> - **High-energy Compton** — [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-7|Theorem §C13.18.7]], [[§C13.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c13-18-8|Theorem §C13.18.8]]：$p\cdot k\simeq2\omega^2$，$p\cdot k'\simeq\omega^2(1+\cos\theta)$ ⇒ $\frac{p\cdot k}{p\cdot k'}=\frac2{1+\cos\theta}$ dominates near $\pi$；keep mass：$\frac{p\cdot k'}{\omega^2}\simeq1+\cos\theta+\frac{2m^2}s$
>   $\sigma\simeq\frac{2\pi\alpha^2}s\int_{-1}^1\frac{d\cos\theta}{1+\cos\theta+2m^2/s}=\frac{2\pi\alpha^2}s\log\bigl(1+\frac s{m^2}\bigr)$。

> [!example] HW 实例
> - **HW13 P2(b)**（$m_\mu\to\infty$，fixed $E$，$\theta$）。Route（user）：
>   - muon at rest $k\simeq(m_\mu,\vec0)$；$\vec k'\simeq\vec q=\vec p-\vec p'$，$k'^0=m_\mu+O(|\vec q|^2/m_\mu)$
>   - no recoil ⇒ $E'=E$，$|\vec p'|=|\vec p|$
>   - inner products to leading order（见"公式"）
>   - bracket $\simeq m_\mu^2(E^2+m_e^2+|\vec p|^2\cos\theta)=2m_\mu^2E^2(1-\beta^2\sin^2\frac\theta2)$
>   - $q^2=2m_e^2-2p\cdot p'=-4|\vec p|^2\sin^2\frac\theta2$ ⇒ $\boxed{\frac14\sum|\mathcal M|^2\simeq m_\mu^2\frac{e^4E^2(1-\beta^2\sin^2\frac\theta2)}{|\vec p|^4\sin^4\frac\theta2}}$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-4|Theorem §C13.24.4]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-5|Theorem §C13.24.5]], [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-6|Theorem §C13.24.6]]。
> - **HW13 P2(c)**（large $m_\mu$ 部分）：$E_{\rm cm}=E+E_k\simeq m_\mu$；CM frame 相对 muon rest frame 的 velocity $|\vec p|/E_{\rm cm}\to0$，两个 frames 重合；$m_\mu$ powers 抵消 ⇒ $\boxed{\frac{d\sigma}{d\Omega}=\frac{e^4E^2}{64\pi^2|\vec p|^4\sin^4\frac\theta2}(1-\beta^2\sin^2\tfrac\theta2)}$ = Mott（$\alpha^2$ 形式是 HW13 analysis 的改写）[[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-8|Theorem §C13.24.8]]。
> - **HW10 P2(c)**（NR part）。Route：
>   - $\bar u\gamma^0u=u^\dagger u$
>   - Weyl basis $u=(\sqrt{p\cdot\sigma}\xi,\sqrt{p\cdot\bar\sigma}\xi)$，$\sqrt{p\cdot\sigma}=\frac{p\cdot\sigma+m}{\sqrt{2(E+m)}}$
>   - $v\ll1$，$E+m\simeq2m$ ⇒ $u^{s'\dagger}(p')u^s(p)\simeq2m\,\xi^{s'\dagger}[1+O(v^2)]\xi^s=2m\delta^{ss'}$
>   - $\frac{d\sigma}{d\Omega}\simeq\frac{4Z^2\alpha^2m^2}{|\mathbf q|^4}\delta^{ss'}$；$|\mathbf q|^4=16m^4v^4\sin^4\frac\theta2$；$\frac12\sum_{s,s'}\delta^{ss'}=1$ ⇒ $\boxed{\frac{d\sigma}{d\Omega}=\frac{Z^2\alpha^2}{4m^2v^4\sin^4(\theta/2)}}$ — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c13-10-8|Theorem §C13.10.8]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-1|Theorem §C13.5.1]]。
> - **HW10 P3(c)**（Mott 的 NR limit）：$\beta=v\ll1$，$|\mathbf p|\simeq mv$，bracket → 1 ⇒ Rutherford — [[§C13.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c13-11-3|Theorem §C13.11.3]]。
>
> ![[ph-qft-c6c-12-2.svg|460]]
> *HW12 P3(e) 的 tree diagrams（labels $1+2\to3+4$，dashed red = heavy $C$）：$AA\to AA$ 和 $BB\to BB$ 有 $s,t,u$ 三个 channels；$BB\to AA$ 只有 $s$-channel；$AB\to AB$ 只有 $t$-channel。*
>
> - **HW12 P3(e)**（tree amplitudes，heavy $C$）。Route：
>   - 每个 tree = 两个 cubic vertices + 一条 $C$ line，只有 $AA$ 或 $BB$ 在同一 vertex
>   - channels：$AA\to AA$、$BB\to BB$：$s,t,u$；$BB\to AA$：$s$ only；$AB\to AB$：$t$ only（labels $1+2\to3+4$）
>   - $i\mathcal M=(-2ig)^2\frac{i}{q^2-M^2}$ ⇒ $\mathcal M=-4g^2\sum_{\rm ch}\frac1{q^2-M^2}$
>   - $M^2\gg|s|,|t|,|u|$ ⇒ $\boxed{\mathcal M_{AA\to AA}=\mathcal M_{BB\to BB}\simeq\frac{12g^2}{M^2},\ \mathcal M_{BB\to AA}\simeq\mathcal M_{AB\to AB}\simeq\frac{4g^2}{M^2}}$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|Theorem §C11.12.7]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|Theorem §C11.12.8]]。
> - **HW12 P3(f)**（matching）。Route：
>   - EFT vertices $24i\lambda_A$，$24i\lambda_B$，$2!2!\,i\lambda=4i\lambda$
>   - leading EFT amplitude = contact vertex
>   - $24\lambda_A=12g^2/M^2$，$4\lambda=4g^2/M^2$（$BB\to AA$ 和 $AB\to AB$ 给同一个条件：consistency）⇒ $\boxed{\lambda_A=\lambda_B=\frac{g^2}{2M^2},\ \lambda=\frac{g^2}{M^2}}$
>   - dimensions $[\lambda_i]=2[g]-2[M]=0$
>   - SO(2)：$\delta\mathcal L^{\rm eff}_{\rm int}=\eta[(4\lambda_A-2\lambda)\phi_A^3\phi_B+(2\lambda-4\lambda_B)\phi_A\phi_B^3]$ 为零 iff $\lambda=2\lambda_A=2\lambda_B$ ✓
>   - ⇒ $\boxed{\mathcal L^{\rm eff}_{\rm int}=\frac{g^2}{2M^2}(\phi_A^2+\phi_B^2)^2}$ — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-11|Theorem §C11.12.11]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-12|Theorem §C11.12.12]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-13|Theorem §C11.12.13]]。
> - **HW12 P2(c)**（Bhabha forward）：PS 5.2 问哪个 feature 让 $\theta\to0$ diverge：$t$-channel photon propagator $\frac1t$，$t=-2|\mathbf p|^2(1-\cos\theta)\to0$，photon 接近 mass shell；square 给 $\propto\frac1{t^2}$（vault remark，不在 solution 里）[[§C13.21 Bhabha Scattering꞉ the Cross Section#^rem-c13-21-1|§C13.21, Remark: Why the cross section diverges in the forward direction]]。
>
> ![[ph-qft-c8a-24-1.svg|460]]
> *HW13 P3 的两个 diagrams：internal electron（red）在 $t$-channel 带 $p-p'$，在 $u$-channel 带 $p-k'$；massless 时 $\theta\to0$ 让 $t$-channel、$\theta\to\pi$ 让 $u$-channel 的 internal electron 接近 mass shell。*
>
> - **HW13 P3(d)**：massless $\frac{1+\cos^2\theta}{\sin^2\theta}$ 在 $\theta\to0$（$t$-channel internal electron 接近 mass shell）和 $\theta\to\pi$（$u$-channel）diverge，angular integral log divergent
>   - $m\ne0$ 时 $t-m^2=-2p\cdot p'$、$u-m^2=-2p\cdot k'$ 不为零，total $\sigma$ finite（vault remark）[[§C13.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^rem-c13-26-1|§C13.26, Remark: Where the massless cross section diverges, and what the electron mass does]]。
>
> ![[ph-qft-c8b-12-1.svg|400]]
> *HW11 P2：Møller $e^-(p,\lambda)e^-(k,\mu)\to e^-(p',\lambda')e^-(k',\mu')$ 的 $t$-channel（photon $p-p'$）和 $u$-channel（$p-k'$）；forward peak 来自 $t$-pole，backward peak 来自 $u$-pole。*
>
> - **HW11 P2(c)–(d)**（→ D5）：Møller forward 是 $t$-pole，$\mathcal M_{RR;RR},\mathcal M_{LL;LL},\mathcal M_{RL;RL},\mathcal M_{LR;LR}$ 最大；backward 是 $u$-pole，$\mathcal M_{RR;RR},\mathcal M_{LL;LL},\mathcal M_{LR;RL},\mathcal M_{RL;LR}$ — [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-3|Theorem §C14.12.3]], [[§C14.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c14-12-4|Theorem §C14.12.4]]。
> - **HW10 P1(c)** threshold（→ C4）：all three-momenta → 0，massless pions $s=t=u=0$，$\pi\pi$ amplitude vanishes — [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7|Theorem §C11.9.7]]。

> [!caution] 易错点
> - **Heavy limit 丢掉 $m_e^2(k\cdot k')$**：它是 $O(M^2)$；$-m_e^2(k\cdot k')+2m_e^2M^2=+m_e^2M^2$。$\vec p\cdot\vec q$ 这种才是 subleading。
> - **$\frac1{64\pi^2E_{\rm cm}^2}$ 可用**是因为 CM 中 elastic（$|\mathbf p_f|=|\mathbf p_i|$）；fixed target with recoil 要 lab formula。
> - **NR：$4|\mathbf p|^2\beta^2\to4m^2v^4$**，不是 $4m^2v^2$。
> - **Momentum-transfer sign**：potential 用 course 的 $\mathbf q=\mathbf p-\mathbf p'$、$e^{+i\mathbf q\cdot\mathbf x}$；HW10/PS external field 用 $\mathbf q=\mathbf p'-\mathbf p$、$e^{-i\mathbf q\cdot\mathbf x}$；central potential 结果相同 — [[§C13.10 Scattering off an External Potential꞉ the Rutherford Formula#^cau-c13-10-2|§C13.10, Caution: The sign of the momentum transfer]]。PS (4.124) 用 $\mathbf q=\mathbf p'-\mathbf p$。
> - **Potential sign 不能从 $|\mathcal M|^2$ 读**：比较的是 amplitude，overall sign（bra = adjoint）有意义 — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-6|Theorem §C13.5.6]]。
> - **$f\bar f$ 的 contraction $-$**：Feynman rules 画出来的 diagram 不显示这个 sign — [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-5|Theorem §C13.5.5]]。Yukawa 中它被 $\bar vv=-2m$ 抵消，QED 中 $\bar v\gamma^0v=+2m$ 不抵消。
> - **EFT normalization**：problem 的 $\mathcal L_{\rm eff}$ 是 $+\lambda\phi^4$，没有 $\frac1{4!}$；positive $\lambda$ 在这里 = attractive — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^cau-c11-12-1|§C11.12, Caution: The sign of the effective quartic term]]。"$M^2\gg s,t,u$" 指 magnitudes（$t,u<0$）。Next order 给 derivative operators — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^rem-c11-12-1|§C11.12, ★ Remark: The next term of the expansion]]。
> - **Leg counting**：$4!$ for $\phi^4$，$2!2!$ for $\phi_A^2\phi_B^2$。
> - **Massless 公式在 $t\to0$ 或 $u\to0$ 失效**：保留 mass 得到 log，不是无穷。
> - **Thomson 是 $\omega\ll m$**（lab），不是 $\theta\to0$；Klein–Nishina 的 forward value $\frac{2\pi\alpha^2}{m^2}$ 对所有 $\omega$ 成立。

> [!remark] 自检
> - **Mott $\beta\to0$ = Rutherford**；heavy-muon $e\mu$ = Mott（$Z=1$）；small angles 两者都 $\propto\theta^{-4}$ — [[§C13.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c13-24-10|Theorem §C13.24.10]]。
> - **Bhabha $m=0$ forward**：$\frac{\alpha^2}{4s}\bigl(\frac{3+\cos^2\theta}{1-\cos\theta}\bigr)^2\simeq\frac{16\alpha^2}{s\theta^4}$ = $e\mu$ UR 的 forward 系数（$t$-channel 主导）。
> - **Sign of Coulomb**：like charges repel（$V=+\frac{e^2}{4\pi r}$，$\alpha/r$）；Yukawa 永远 attract。
> - **EFT**：overdetermined conditions 一致（$BB\to AA$ 与 $AB\to AB$ 同一 $\lambda$）；$[\lambda]=0$；SO(2) 保持；EOM route 给同一 $\mathcal L_{\rm eff}$。
> - **Klein–Nishina**：$\omega\to0$ 给 Thomson；$\theta=0$ 给 $\frac{2\pi\alpha^2}{m^2}$；$\sigma_{\rm Thomson}=\frac{8\pi}3r_e^2\approx0.665$ b，$r_e=\alpha/m\approx2.82$ fm。
> - **Dimensions**：每个 limit 后 $[\sigma]=-2$；heavy limit 后 $M$ 完全消失。

> [!abstract] PS 对照
> - pp. 121–122：NR spinor products、Yukawa/Coulomb potentials (4.123)–(4.128)；PS (4.124) 用 $\mathbf q=\mathbf p'-\mathbf p$（course $\mathbf q=\mathbf p-\mathbf p'$）。
> - Problem 4.4 pp. 129–130（Rutherford）；Problem 5.1 p. 169（Mott；第二部分 "retaining the electron mass but sending $m_\mu\to\infty$" = HW13 P2）。
> - §5.5：Compton kinematics p. 162，Klein–Nishina (5.88)–(5.92) p. 163（含 Thomson limit），high-energy Compton (5.99)–(5.100) p. 165。
> - Problem 5.2 p. 170（Bhabha，最后问 $\theta\to0$ divergence）；$e^+e^-\to\gamma\gamma$ high energy (5.107) pp. 168–169（excludes $\theta\lesssim m/|\mathbf p|$）。
> - PS 没有 HW12 P3 的 EFT problem；course 的 home 是 §C11.12 — [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c11-12-2|Def. §C11.12.2]]。
>