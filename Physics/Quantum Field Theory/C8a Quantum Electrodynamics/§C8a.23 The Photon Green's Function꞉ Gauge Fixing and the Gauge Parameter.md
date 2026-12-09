---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.23
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector|§C8a.22]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit|§C8a.24]] →

*Sources: PHY 513, Problem Set 13 ("More QED Processes", due 11 Dec 2026), Problem 1(e)–(g) (statement, Larsen; the user's solution, 2026-12-07) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §9.4, eq. (9.58) and p. 297 (as cited in the homes) · Yu Zhao-Huan, 量子场论讲义, §4.4.2, §6.4.4 (as cited in the homes) · the homes cited in each box.*

How is the null vector of the Maxwell operator removed, and what does the photon propagator then look like? [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector|§C8a.22]] ended with a matrix that has no inverse: $\tilde D^{-1}_{F\,\mu\nu}(k) = i(k^2g_{\mu\nu} - k_\mu k_\nu)$ annihilates $k^\nu$, the pure-gauge direction ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]]). This section is parts (e)–(g) of Problem Set 13, Problem 1, as the user solved them: the gauge-fixing term and the operator of the gauge-fixed theory ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-2|Theorem §C8a.23.2]]), its inverse Green's function ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]]), and the Green's function itself, the photon propagator for any gauge parameter $\xi$, with the Feynman gauge $\xi = 1$ as the simplest case ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]]). The vault has these results in Yu's and Peskin–Schroeder's form ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-8|Theorem §C4.6.8]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]]); each box states its equivalent. Written here in addition: the general inversion formula behind the ansatz ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-5|Theorem §C8a.23.5]]), the two projectors that explain it ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-6|Theorem §C8a.23.6]]) and the consequence for amplitudes ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-7|Corollary §C8a.23.7]]).

**The mathematical picture.** As in [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector|§C8a.22]]: at fixed $k$ with $k^2 \ne 0$ the space of amplitudes $\tilde A^\nu(k)$ is the direct sum of the line along $k$ and the three-dimensional subspace orthogonal to $k$, and a tensor $a\,g_{\mu\nu} + b\,k_\mu k_\nu$ acts on the first as the number $a + bk^2$ and on the second as $a$. Inverting it means inverting the two numbers. The gauge-fixing term changes only the first number, from $0$ to $ik^2/\xi$.

**Setup.** Classical and free: [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]], a real vector field in four-dimensional flat spacetime with a prescribed conserved source and the gauge-fixing term, Heaviside–Lorentz units. Nothing is quantized in this section; that the Feynman-gauge Green's function is the contraction of two photon field operators is [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]] and [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]].

*Conventions* ([[Larsen PHY 513]]): those of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector|§C8a.22]], in particular the problem set's sign of the source term and of the operator $(\partial^2)_{\mu\nu}$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^cau-c8a-22-1|§C8a.22, Caution: The conventions of Problem Set 13 and those of the vector-field chapter]]) and the names $D_F^{\nu\lambda}$, $\tilde D^{-1}_{F\,\mu\nu}$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-1|Def. §C8a.22.1]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-2|Def. §C8a.22.2]]). The letters $A$, $B$ of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]] are the two coefficient functions of the ansatz, as in the solution, not the field; $a$, $b$ of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-5|Theorem §C8a.23.5]] are numbers.

## (e) Gauge fixing

> [!model] Model §C8a.23.1: The Gauge-Fixed Maxwell Field with a Source
> The vector field of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]] with the square of the Lorenz gauge condition $\partial_\mu A^\mu = 0$ added to the Lagrangian (eq. (7)):
>
> $$
> S = \int d^4x\,\Bigl(-\frac14F_{\mu\nu}F^{\mu\nu} - \frac{1}{2\xi}\bigl(\partial_\mu A^\mu\bigr)^2 + J_\mu A^\mu\Bigr) .
> $$
>
> The constant $\xi$ is the **gauge parameter** ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-2|Def. §C4.6.2]]); $\xi = 1$ is the Feynman gauge ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-3|Def. §C4.6.3]]).
> 1. In classical field theory a gauge symmetry is managed by fixing a gauge: only fields that satisfy a gauge condition, such as the Lorenz gauge, are considered. The problem set states that the analogous procedure in quantum field theory "adds the gauge condition *squared* to the Lagrangian with a prefactor interpreted as a Lagrange multiplier", and calls $\xi$ "the Lagrange multiplier". This is the problem set's wording; how $\xi$ acts as a multiplier when it is treated as a field, and that it is a fixed constant in the propagator, is [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^rem-c4-6-5|§C4.6, Remark: ξ as an auxiliary field]].
> 2. The added term is not gauge invariant: the action no longer has the symmetry of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-5|Theorem §C8a.22.5]].
>
> *Equivalently,* [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c4-6-7|Model §C4.6.7]] with the source term added (the gauge-fixing term of [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^def-c11-11-2|Def. §C11.11.2]]).
>
> *Assumptions:* as in [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; $\xi \ne 0$ a finite real constant.
>
> *Source: PHY 513, Problem Set 13, Problem 1(e), eq. (7) and the paragraph before it*

^mod-c8a-23-1

> [!theorem] Theorem §C8a.23.2: The Field Equation and the Operator of the Gauge-Fixed Theory
> The equation of motion of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]] is $\partial_\mu F^{\mu\nu} + \frac1\xi\,\partial^\nu\bigl(\partial_\rho A^\rho\bigr) = -J^\nu$, that is, $(\partial^2)_{\mu\nu}A^\nu = J_\mu$ with
>
> $$
> (\partial^2)_{\mu\nu} = -g_{\mu\nu}\,\partial^2 + \Bigl(1 - \frac1\xi\Bigr)\partial_\mu\partial_\nu .
> $$
>
> 1. The gauge-fixing term contributes $\dfrac{\partial}{\partial(\partial_\mu A_\nu)}\Bigl[-\dfrac{1}{2\xi}\bigl(\partial_\rho A^\rho\bigr)^2\Bigr] = -\dfrac1\xi\,g^{\mu\nu}\,\partial_\rho A^\rho$; the kinetic and the source term contribute as in [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-3|Theorem §C8a.22.3]].
> 2. In the Feynman gauge the mixing term is absent, $(\partial^2)_{\mu\nu} = -g_{\mu\nu}\partial^2$: each component obeys the massless Klein–Gordon equation with a source.
>
> *Equivalently,* for $J = 0$ this is [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-8|Theorem §C4.6.8]], $\partial^2A^\mu - (1 - \frac1\xi)\partial^\mu\partial_\nu A^\nu = 0$; the derivative of item 1 is Steps 1–2 of its derivation.
>
> *Model:* [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]]; *applies:* classical, exact, any finite $\xi \ne 0$, any source.
>
> *Source: PHY 513, Problem Set 13, Problem 1(e) (the user's solution)*

^thm-c8a-23-2

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(e))
> **Step 1** (the Lagrangian). The Lagrangian density of the action (7) is
>
> $$
> \mathcal L = -\frac14F_{\mu\nu}F^{\mu\nu} - \frac{1}{2\xi}\bigl(\partial_\rho A^\rho\bigr)^2 + J_\mu A^\mu ,
> $$
>
> and the Euler–Lagrange equation for each component $A_\nu$ is, as in part (a) ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]]), $\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)} - \frac{\partial\mathcal L}{\partial A_\nu} = 0$. The kinetic and source terms contribute $-F^{\mu\nu}$ and $J^\nu$, as in part (a) ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-3|Theorem §C8a.22.3]]).
>
> **Step 2** (the gauge-fixing term). With $\partial_\rho A^\rho = g^{\rho\sigma}\partial_\rho A_\sigma$,
>
> $$
> \frac{\partial\bigl(\partial_\rho A^\rho\bigr)}{\partial(\partial_\mu A_\nu)} = g^{\rho\sigma}\delta^\mu_\rho\delta^\nu_\sigma = g^{\mu\nu} , \qquad\text{so}\qquad \frac{\partial}{\partial(\partial_\mu A_\nu)}\Bigl[-\frac{1}{2\xi}\bigl(\partial_\rho A^\rho\bigr)^2\Bigr] = -\frac1\xi\,g^{\mu\nu}\,\partial_\rho A^\rho .
> $$
>
> Hence
>
> $$
> \frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)} = -F^{\mu\nu} - \frac1\xi\,g^{\mu\nu}\,\partial_\rho A^\rho , \qquad \frac{\partial\mathcal L}{\partial A_\nu} = J^\nu .
> $$
>
> **Step 3** (the equation of motion).
>
> $$
> \partial_\mu\Bigl(-F^{\mu\nu} - \frac1\xi\,g^{\mu\nu}\,\partial_\rho A^\rho\Bigr) - J^\nu = 0 \qquad\Longrightarrow\qquad \partial_\mu F^{\mu\nu} + \frac1\xi\,\partial^\nu\bigl(\partial_\rho A^\rho\bigr) = -J^\nu .
> $$
>
> **Step 4** (expand $F$). As in part (a), $\partial_\mu F^{\mu\nu} = \partial_\mu\partial^\mu A^\nu - \partial_\mu\partial^\nu A^\mu$. In the second term $\mu$ is summed, and since partial derivatives commute and a dummy index may be renamed, $\partial_\mu\partial^\nu A^\mu = \partial^\nu\bigl(\partial_\rho A^\rho\bigr)$. The equation of motion becomes
>
> $$
> \partial^2A^\nu - \partial^\nu\bigl(\partial_\rho A^\rho\bigr) + \frac1\xi\,\partial^\nu\bigl(\partial_\rho A^\rho\bigr) = -J^\nu \qquad\Longrightarrow\qquad \partial^2A^\nu - \Bigl(1 - \frac1\xi\Bigr)\partial^\nu\partial_\rho A^\rho = -J^\nu .
> $$
>
> **Step 5** (the operator form). Lowering the free index and renaming it $\mu$, renaming the dummy index $\rho \to \nu$, multiplying by $-1$, and writing $A_\mu = g_{\mu\nu}A^\nu$,
>
> $$
> \Bigl[-g_{\mu\nu}\,\partial^2 + \Bigl(1 - \frac1\xi\Bigr)\partial_\mu\partial_\nu\Bigr]A^\nu = J_\mu .
> $$
>
> **What the derivation shows.**
> - The gauge-fixing term changes only the coefficient of the mixing term $\partial_\mu\partial_\nu$, from $1$ to $1 - \frac1\xi$.
> - ⚑ By-product: $\partial\mathcal L/\partial(\partial_0A_0) = -\frac1\xi\,\partial_\rho A^\rho$ is no longer zero: every component now has a canonical momentum → [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-2|Theorem §C4.7.2]].
> - ⚑ By-product: applying $\partial_\nu$ to the equation of Step 3 gives $\frac1\xi\,\partial^2(\partial_\rho A^\rho) = -\partial_\nu J^\nu = 0$ for a conserved source: the divergence $\partial_\rho A^\rho$ is a free massless field, which is why the Lorenz condition can be imposed consistently ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-9|Theorem §C4.6.9]]).

^der-c8a-23-2

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-3|Theorem §C8a.22.3]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]

## (f) The inverse Green's function of the gauge-fixed theory

> [!theorem] Theorem §C8a.23.3: The Inverse Green's Function with the Gauge Parameter
> For the operator of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-2|Theorem §C8a.23.2]],
>
> $$
> \Bigl[k^2g_{\mu\nu} - \Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu\Bigr]\tilde D_F^{\nu\lambda}(k) = -i\,\delta_\mu^\lambda , \qquad \tilde D^{-1}_{F\,\mu\nu}(k) = i\Bigl[k^2g_{\mu\nu} - \Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu\Bigr] .
> $$
>
> 1. On the former null vector, $\tilde D^{-1}_{F\,\mu\nu}(k)\,k^\nu = \dfrac{ik^2}{\xi}\,k_\mu$: no longer zero for $k^2 \ne 0$ (written here).
> 2. For $\xi \to \infty$ the matrix tends to the singular one of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]].
>
> *Equivalently,* $-iK_{\xi,\mu\nu}(k)$ with the kernel $K_\xi^{\mu\nu} = -k^2g^{\mu\nu} + (1 - \frac1\xi)k^\mu k^\nu$ of Step 1 of [[§C4.11 Vector-Field Propagators#^der-c4-11-8|Derivation §C4.11.8]]; the first equation is that of [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]] multiplied by $-1$.
>
> *Model:* [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]]; *applies:* classical; every $k$, any finite $\xi \ne 0$.
>
> *Source: PHY 513, Problem Set 13, Problem 1(f) (the user's solution) · items 1 and 2 written here (checked: `qft-C/tools/hw13/verify.py`)*

^thm-c8a-23-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(f))
> **Step 1** (the Fourier representation). As in part (c) ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^der-c8a-22-6|Derivation §C8a.22.6]]), $D_F^{\nu\lambda}(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F^{\nu\lambda}(k)\,e^{-ik(x - y)}$.
>
> **Step 2** (acting with the operator). With $\partial_\mu e^{-ik(x - y)} = -ik_\mu\,e^{-ik(x - y)}$, that is $\partial^2 \to -k^2$ and $\partial_\mu\partial_\nu \to -k_\mu k_\nu$, the operator of part (e) gives
>
> $$
> \Bigl[-g_{\mu\nu}\,\partial^2 + \Bigl(1 - \frac1\xi\Bigr)\partial_\mu\partial_\nu\Bigr]e^{-ik(x - y)} = \Bigl[k^2g_{\mu\nu} - \Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu\Bigr]e^{-ik(x - y)} ,
> $$
>
> so
>
> $$
> (\partial^2)_{\mu\nu}D_F^{\nu\lambda}(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\Bigl[k^2g_{\mu\nu} - \Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu\Bigr]\tilde D_F^{\nu\lambda}(k)\,e^{-ik(x - y)} .
> $$
>
> **Step 3** (comparison). Writing $-i\,\delta(x - y)\,\delta_\mu^\lambda = \int\frac{d^4k}{(2\pi)^4}\,(-i\delta_\mu^\lambda)\,e^{-ik(x - y)}$ and matching the coefficients of the linearly independent plane waves,
>
> $$
> \Bigl[k^2g_{\mu\nu} - \Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu\Bigr]\tilde D_F^{\nu\lambda}(k) = -i\,\delta_\mu^\lambda .
> $$
>
> **Step 4** (the inverse). Multiplying by $i$ gives the matrix inverse defined by $\tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} = \delta_\mu^\lambda$: the statement.
>
> **Step 5** (item 1; written here). $\bigl[k^2g_{\mu\nu} - (1 - \frac1\xi)k_\mu k_\nu\bigr]k^\nu = k^2k_\mu - (1 - \frac1\xi)k^2k_\mu = \frac{k^2}{\xi}k_\mu$.
>
> **What the derivation shows.**
> - Steps 1–4 are those of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^der-c8a-22-6|Derivation §C8a.22.6]] with one changed coefficient.
> - ⚑ By-product: the eigenvalue on the gauge direction is $ik^2/\xi$: the gauge-fixing term is exactly what lifts the null direction (Step 5 of [[§C4.11 Vector-Field Propagators#^der-c4-11-8|Derivation §C4.11.8]]).

^der-c8a-23-3

*Uses:* [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-2|Theorem §C8a.23.2]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^der-c8a-22-6|Derivation §C8a.22.6]]

## (g) The Green's function

> [!theorem] Theorem §C8a.23.4: The Photon Green's Function for Any Gauge Parameter
> The inverse of the matrix of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]] is, with the Feynman prescription $k^2 \to k^2 + i\varepsilon$ as in eq. (3),
>
> $$
> \tilde D_F^{\nu\lambda}(k) = \frac{-i}{k^2 + i\varepsilon}\biggl[g^{\nu\lambda} - (1 - \xi)\,\frac{k^\nu k^\lambda}{k^2 + i\varepsilon}\biggr] .
> $$
>
> 1. It is found with the ansatz $\tilde D_F^{\nu\lambda} = A\,g^{\nu\lambda} + B\,k^\nu k^\lambda$, with $A$, $B$ functions of $k^2$: the matching conditions are $iAk^2 = 1$ and $\frac{Bk^2}{\xi} - A\bigl(1 - \frac1\xi\bigr) = 0$, so that $A = -\dfrac{i}{k^2}$, $B = -\dfrac{i(\xi - 1)}{k^4}$.
> 2. In the **Feynman gauge**, $\xi = 1$, the second term vanishes:
>
> $$
> \tilde D_F^{\nu\lambda}(k) = \frac{-ig^{\nu\lambda}}{k^2 + i\varepsilon} .
> $$
>
> This is the standard propagator used in QED.
>
> *Equivalently,* [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]] (PS (9.58)); its derivation takes the same route, the same ansatz with four terms and two matching conditions, for the equation with the opposite overall sign, and adds the uniqueness of the solution. The Feynman-gauge form is [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]] and, with lower indices, the course's $D_{\mu\nu}(q)$ of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]], the internal photon line of [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]; lectured (Lecture 25), from the Gaussian average over gauge conditions: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c11-11-6|Theorem §C11.11.6]].
>
> *Model:* [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]]; *applies:* classical; $k^2 \ne 0$, any finite $\xi \ne 0$ for the algebra; the Feynman prescription for the poles, a limit $\varepsilon \to 0^+$ of tempered distributions (Step 7 of [[§C4.11 Vector-Field Propagators#^der-c4-11-8|Derivation §C4.11.8]]). As the contraction of two field operators it is derived in the vault only at $\xi = 1$ ([[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]]).
>
> *Source: PHY 513, Problem Set 13, Problem 1(g) (statement: "'Feynman gauge' $\xi = 1$ giving the simplest answer. This is the standard propagator used in QED"; the user's solution) · PS §9.4, eq. (9.58), p. 297*

^thm-c8a-23-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(g))
> **Step 1** (the ansatz). $\tilde D_F^{\nu\lambda}(k)$ is defined by $\tilde D^{-1}_{F\,\mu\nu}(k)\,\tilde D_F^{\nu\lambda}(k) = \delta_\mu^\lambda$. Since $\tilde D^{-1}_{F\,\mu\nu}$ is a Lorentz tensor built only from $g_{\mu\nu}$ and $k_\mu$, so is its inverse, and the most general two-index tensor depending on the single vector $k$ is
>
> $$
> \tilde D_F^{\nu\lambda}(k) = A\,g^{\nu\lambda} + B\,k^\nu k^\lambda ,
> $$
>
> with $A$ and $B$ functions of the scalar $k^2$ only. (The remaining candidate $\epsilon^{\nu\lambda\alpha\beta}k_\alpha k_\beta$ vanishes by antisymmetry.)
>
> **Step 2** (the product: four terms). With the result of part (f) ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]]), distributing the four products,
>
> $$
> \tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} = i\Bigl[Ak^2\,g_{\mu\nu}g^{\nu\lambda} + Bk^2\,g_{\mu\nu}k^\nu k^\lambda - A\Bigl(1 - \frac1\xi\Bigr)k_\mu k_\nu g^{\nu\lambda} - B\Bigl(1 - \frac1\xi\Bigr)k_\mu\,(k_\nu k^\nu)\,k^\lambda\Bigr] .
> $$
>
> **Step 3** (contract the indices). Using $g_{\mu\nu}g^{\nu\lambda} = \delta_\mu^\lambda$, $g_{\mu\nu}k^\nu = k_\mu$, $k_\nu g^{\nu\lambda} = k^\lambda$ and $k_\nu k^\nu = k^2$,
>
> $$
> \begin{aligned}
> \tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} &= i\Bigl[Ak^2\,\delta_\mu^\lambda + Bk^2\,k_\mu k^\lambda - A\Bigl(1 - \frac1\xi\Bigr)k_\mu k^\lambda - Bk^2\Bigl(1 - \frac1\xi\Bigr)k_\mu k^\lambda\Bigr] \\
> &= iAk^2\,\delta_\mu^\lambda + i\Bigl[\frac{Bk^2}{\xi} - A\Bigl(1 - \frac1\xi\Bigr)\Bigr]k_\mu k^\lambda .
> \end{aligned}
> $$
>
> **Step 4** (matching). Setting this equal to $\delta_\mu^\lambda$, the independent structures $\delta_\mu^\lambda$ and $k_\mu k^\lambda$ give
>
> $$
> iAk^2 = 1 , \qquad \frac{Bk^2}{\xi} - A\Bigl(1 - \frac1\xi\Bigr) = 0 .
> $$
>
> **Step 5** (solve). Since $k^2$ is a number, the first equation gives $A = -i/k^2$, and the second then gives
>
> $$
> B = \frac{\xi}{k^2}\Bigl(1 - \frac1\xi\Bigr)A = \frac{\xi - 1}{k^2}\,A = -\frac{i(\xi - 1)}{k^4} .
> $$
>
> **Step 6** (the prescription). Therefore, with the Feynman prescription $k^2 \to k^2 + i\varepsilon$ as in eq. (3), $\tilde D_F^{\nu\lambda}(k) = \frac{-i}{k^2 + i\varepsilon}\Bigl[g^{\nu\lambda} - (1 - \xi)\frac{k^\nu k^\lambda}{k^2 + i\varepsilon}\Bigr]$. In the Feynman gauge $\xi = 1$ the second term vanishes.
>
> **What the derivation shows.**
> - ⚑ By-product: the method. The inverse of a tensor built from $g$ and one vector is found with an ansatz in the same two structures, which turns the inversion of a $4\times4$ matrix into two scalar equations → [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-5|Theorem §C8a.23.5]].
> - ⚑ By-product: the first matching condition needs $k^2 \ne 0$, and the second gives a finite $B$ only for finite $\xi$: the inverse exists for $k^2 \ne 0$ and finite $\xi \ne 0$. As $\xi \to \infty$, $B$ grows without bound: the Maxwell case of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]].
> - ⚑ By-product: the whole dependence on $\xi$ sits in the term $k^\nu k^\lambda$ → [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-7|Corollary §C8a.23.7]].
> - Used next: the Feynman-gauge propagator in the amplitude of electron–muon scattering (Problem 2) → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]].

^der-c8a-23-4

*Uses:* [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-2|Def. §C8a.22.2]]

> [!theorem] Theorem §C8a.23.5: Inverting a Tensor Built from the Metric and One Vector
> (Not part of the solution; the technique of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^der-c8a-23-4|Derivation §C8a.23.4]] stated in general.) Let $a$, $b$ be numbers and $T_{\mu\nu} = a\,g_{\mu\nu} + b\,k_\mu k_\nu$. Then:
> 1. $T_{\mu\nu}k^\nu = (a + bk^2)\,k_\mu$, and $T_{\mu\nu}v^\nu = a\,v_\mu$ for every $v$ with $k\cdot v = 0$;
> 2. $T$ has an inverse if and only if $a \ne 0$ and $a + bk^2 \ne 0$, and then
>
> $$
> (T^{-1})^{\nu\lambda} = \frac1a\Bigl[g^{\nu\lambda} - \frac{b}{a + bk^2}\,k^\nu k^\lambda\Bigr] , \qquad T_{\mu\nu}(T^{-1})^{\nu\lambda} = \delta_\mu^\lambda ;
> $$
>
> 3. the inverse has the form of the ansatz, $A\,g^{\nu\lambda} + B\,k^\nu k^\lambda$, with $A = 1/a$ and $B = -b/\bigl(a(a + bk^2)\bigr)$.
>
> For the gauge-fixed operator $a = ik^2$, $b = -i(1 - \frac1\xi)$, $a + bk^2 = ik^2/\xi$, which gives [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]]; for the Maxwell operator $b = -i$ and $a + bk^2 = 0$: no inverse.
>
> *Proof:* item 1 by contraction. For item 2 multiply out: $T_{\mu\nu}(T^{-1})^{\nu\lambda} = \delta_\mu^\lambda + \frac1a\bigl[b - \frac{ab}{a + bk^2} - \frac{b^2k^2}{a + bk^2}\bigr]k_\mu k^\lambda$, and the bracket is $b - \frac{b(a + bk^2)}{a + bk^2} = 0$. If $a = 0$ or $a + bk^2 = 0$, item 1 gives a null vector (for $k^2 \ne 0$; for $k^2 = 0$ the two conditions coincide).
>
> *Model:* linear algebra; *applies:* any numbers $a$, $b$ and any four-vector $k$; used here for the two operators of this section.
>
> *Source: written here from the user's Steps 1–5 of Problem Set 13, Problem 1(g); checked symbolically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-23-5

> [!theorem] Theorem §C8a.23.6: The Two Projectors behind the Ansatz
> ![[ph-qft-c8a-21-1.svg]]
> *ADDED figure (written here; the figure of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]]): the part of $\tilde A(k)$ along $k$ and the part orthogonal to $k$, and what (a) the Maxwell operator and (b) the gauge-fixed operator, divided by $ik^2$, do to each (drawn for $\xi = 2$).*
>
> (Not part of the solution; written here.) For $k^2 \ne 0$ let
>
> $$
> (P_L)_\mu{}^\nu = \frac{k_\mu k^\nu}{k^2} , \qquad (P_T)_\mu{}^\nu = \delta_\mu^\nu - \frac{k_\mu k^\nu}{k^2} .
> $$
>
> 1. They are complementary projectors: $P_L^2 = P_L$, $P_T^2 = P_T$, $P_LP_T = 0$, $P_L + P_T = \mathbb 1$; $P_L$ projects on the line along $k$ (trace $1$), $P_T$ on the subspace orthogonal to $k$ (trace $3$).
> 2. The inverse Green's functions are
>
> $$
> \tilde D^{-1}_{F\,\mu\nu} = ik^2\,(P_T)_{\mu\nu} \quad\text{(Maxwell)} , \qquad \tilde D^{-1}_{F\,\mu\nu} = ik^2\Bigl[(P_T)_{\mu\nu} + \frac1\xi\,(P_L)_{\mu\nu}\Bigr] \quad\text{(gauge fixed)} ,
> $$
>
> with the second index lowered by $g$.
> 3. A combination of complementary projectors is inverted by inverting its coefficients:
>
> $$
> \tilde D_F^{\nu\lambda} = \frac{-i}{k^2}\Bigl[(P_T)^{\nu\lambda} + \xi\,(P_L)^{\nu\lambda}\Bigr] .
> $$
>
> The Maxwell operator has the coefficient $0$ on $P_L$ and no inverse.
> 4. In the Landau gauge, $\xi \to 0$ ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-4|Def. §C4.6.4]]), the propagator is purely transverse, $\tilde D_F \propto P_T$ and $k_\nu\tilde D_F^{\nu\lambda} = 0$ ([[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]]); in the Feynman gauge the two coefficients are equal and $P_T + P_L = g$.
>
> *Equivalently,* the eigenvalues $-k^2/\xi$ and $-k^2$ of Step 5 of [[§C4.11 Vector-Field Propagators#^der-c4-11-8|Derivation §C4.11.8]], for the operator with the opposite sign; the same projectors, named in Lecture 25: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^def-c11-11-3|Def. §C11.11.3]], [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^def-c11-11-4|Def. §C11.11.4]], the inversion [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c11-11-5|Theorem §C11.11.5]]; the algebra: [[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors#^thm-ca-12-3|Theorem §CA.12.3]].
>
> *Proof:* $P_L^2 = k_\mu(k^\rho k_\rho)k^\nu/k^4 = P_L$; the other relations of item 1 follow. $ik^2[P_T + \frac1\xi P_L]_{\mu\nu} = i[k^2g_{\mu\nu} - k_\mu k_\nu + \frac1\xi k_\mu k_\nu]$, which is [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]]. For item 3, $(P_T + \frac1\xi P_L)(P_T + \xi P_L) = P_T + P_L = \mathbb 1$ by item 1, and $\frac{-i}{k^2}[g - \frac{kk}{k^2} + \xi\frac{kk}{k^2}]$ is [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]].
>
> *Model:* linear algebra at fixed $k$; *applies:* $k^2 \ne 0$ (for a null $k$ the split fails, since $k$ is orthogonal to itself).
>
> *Source: written here; checked symbolically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-23-6

> [!theorem] Corollary §C8a.23.7: Between Conserved Currents the Gauge Parameter Drops Out
> The Green's function of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]] depends on $\xi$ only through the term proportional to $k^\nu k^\lambda$. Contracted with a current that satisfies $k_\nu\tilde J^\nu(k) = 0$ this term vanishes, so
>
> $$
> \tilde J'_\nu\,\tilde D_F^{\nu\lambda}(k)\,\tilde J_\lambda = \tilde J'_\nu\,\frac{-ig^{\nu\lambda}}{k^2 + i\varepsilon}\,\tilde J_\lambda \qquad\text{for every } \xi .
> $$
>
> 1. For transforms of conserved classical currents this is [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]], item 1.
> 2. In an amplitude the currents are fermion lines, and the condition is the Ward identity on the internal photon line: $q_\mu\,\bar v(p')\gamma^\mu u(p) = 0$ for the electron line of $e^+e^- \to \mu^+\mu^-$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-8|Theorem §C8a.17.8]]); in the same way $q_\mu\,\bar u(p')\gamma^\mu u(p) = \bar u(p')(\slashed p - \slashed p')u(p) = 0$ for a line that scatters, with $q = p - p'$.
> 3. Hence such amplitudes do not depend on $\xi$, and the Feynman gauge of the course's rules ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]) is a choice of convenience.
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]] for item 2; *applies:* a photon line attached at both ends to currents with $k_\nu\tilde J^\nu = 0$: on-shell fermion lines with one photon vertex each, at order $e^2$.
>
> *Source: PS §9.4, p. 297 (as quoted in [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]]) · the homes linked · the scattering line written here (checked numerically: `qft-C/tools/hw13/verify.py`) · PHY 513 Lecture 25, slides 24–25 and 27 (the $\xi$-independence of $e^-e^+ \to \mu^-\mu^+$ and its reason, current conservation: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^ex-c11-11-1|Example §C11.11.1]], [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^pr-c11-11-8|Principle §C11.11.8]])*

^thm-c8a-23-7

> [!abstract]- Mathematical background
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]]: differentiation becomes multiplication by $-ik_\mu$, and a tempered distribution is determined by its transform.
> - [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^def-ca-7-1|Def. §CA.7.1]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-3|Theorem §CA.7.3]]: a Green's function is a fundamental solution, and the $i\varepsilon$ selects one of them as a boundary value.
> - Linear algebra: a combination of complementary projectors with nonzero coefficients is inverted coefficient by coefficient; for a non-null $k$ the space is the direct sum of the line along $k$ and its orthogonal complement ([[§C4.1 The Vector Field and Its Lorentz Transformation|§C4.1]], Mathematical background).

> [!remark]- Connections
> - The problem that this section solves, parts (a)–(d): the Maxwell operator and its null vector — [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]].
> - The same results in the form of Yu and Peskin–Schroeder: the gauge-fixed Lagrangian and its field equation, the propagator in the $\xi$ gauges — [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-2|Def. §C4.6.2]], [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-8|Theorem §C4.6.8]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]]; why the $\xi$-term may be added in the quantum theory — [[§C4.11 Vector-Field Propagators#^rem-c4-11-3|§C4.11, Remark: Why the ξ-term is allowed: Faddeev–Popov]].
> - The Feynman-gauge propagator as the contraction of two photon fields, and the photon line of the QED rules — [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]; the same case read off the action — [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-6|Example §C6c.11.6]], Step 4.
> - Conserved currents do not see the $\xi$-dependent term — [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]]; in amplitudes the condition is the Ward identity on an internal photon line — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-8|Theorem §C8a.17.8]].
> - Used in Problem 2 of the same problem set: the Feynman-gauge propagator in the amplitude of $e^-\mu^- \to e^-\mu^-$ — [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]].
