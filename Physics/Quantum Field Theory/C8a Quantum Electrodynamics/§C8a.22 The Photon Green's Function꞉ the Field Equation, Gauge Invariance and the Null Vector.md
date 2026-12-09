---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.22
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.21 Bhabha Scattering꞉ the Cross Section|§C8a.21]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter|§C8a.23]] →

*Sources: PHY 513, Problem Set 13 ("More QED Processes", due 11 Dec 2026), Problem 1, statement and parts (a)–(d) (statement, Larsen; the user's solution, 2026-12-07) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §9.4, eqs. (9.51)–(9.52), (9.58), pp. 294–297 (as cited in the homes) · Yu Zhao-Huan, 量子场论讲义, §4.4.2, §6.4.4 (as cited in the homes) · the homes cited in each box.*

Why is the photon propagator $\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}$, and why does a gauge have to be fixed before it exists? For a scalar field the propagator is the Green's function of the Klein–Gordon operator ([[§C2b.6 Green's Functions and Contours#^def-c2b-6-1|Def. §C2b.6.1]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-5|Theorem §C2b.7.5]]). Problem Set 13, Problem 1 repeats the construction for the vector field of the photon, in seven parts, and this section and the next follow the user's solution part by part. This section is parts (a)–(d), the problem: the scalar template ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-1|Theorem §C8a.22.1]]), the field equation with a source and the operator $(\partial^2)_{\mu\nu}$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]]), the gauge invariance of the action ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-5|Theorem §C8a.22.5]]), the inverse Green's function in momentum space ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]]) and its null vector ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]]): the Green's function does not exist. [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter|§C8a.23]] is parts (e)–(g), the cure: the gauge-fixed operator and its inverse, the photon propagator for any gauge parameter $\xi$ ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]]). The vault has these results in Yu's and Peskin–Schroeder's form ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-6|Example §C6c.11.6]]); here they are derived in the course's conventions, and each box states its equivalent.

**The mathematical picture.** At a fixed momentum $k$ the field equation is a linear equation in the four-dimensional space of amplitudes $\tilde A^\nu(k)$: a $4\times4$ matrix $\tilde D^{-1}_{F\,\mu\nu}(k)$, a tensor with two lower indices, applied to $\tilde A^\nu$. Lorentz covariance allows only the two structures $g_{\mu\nu}$ and $k_\mu k_\nu$. For $k^2 \ne 0$ the space splits into the line along $k$ and the three-dimensional subspace orthogonal to $k$ with respect to $g$ (the split of [[§C4.1 The Vector Field and Its Lorentz Transformation|§C4.1]] for a non-null vector), and every such tensor acts on each part as a number. The Green's function is the inverse matrix; it exists if and only if both numbers are nonzero. The Maxwell operator has the number $0$ on the line along $k$, the pure-gauge direction; the gauge-fixing term replaces it by $ik^2/\xi$ ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-6|Theorem §C8a.23.6]]).

**Setup.** Classical and free: a real vector field in four-dimensional flat spacetime with a prescribed source ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; with the gauge-fixing term, [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]]), Heaviside–Lorentz units; the source is conserved and localized. Nothing is quantized in this section. The Green's function is selected by the Feynman prescription, as for the scalar field; that it is the contraction of two photon field operators is [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]] (Feynman gauge) and [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]].

*Conventions* ([[Larsen PHY 513]]): $g = \operatorname{diag}(+, -, -, -)$; $\partial^2 \equiv \partial_\mu\partial^\mu$; $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$ ([[§C1a.8 Relativistic Electrodynamics in Index Form#^def-c1a-8-2|Def. §C1a.8.2]]); Fourier representation $f(x) = \int\frac{d^4k}{(2\pi)^4}\tilde f(k)\,e^{-ik\cdot x}$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]), written $e^{-ik(x - y)}$ in the problem set; $\delta(x - y)$ is the four-dimensional delta function $\delta^4(x - y)$; $k^2 = k_\mu k^\mu$, $k\cdot v = k_\nu v^\nu$. Sections §C8a.22 and §C8a.23 share these conventions.

> [!caution] Caution: The conventions of Problem Set 13 and those of the vector-field chapter
> The problem set and the user's solution use the following conventions, which are kept in this section.
> 1. **The source term.** The action has $+J_\mu A^\mu$, so that $\partial_\mu F^{\mu\nu} = -J^\nu$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]]). [[§C1a.8 Relativistic Electrodynamics in Index Form#^mod-c1a-8-1|Model §C1a.8.1]] has $-J^\mu A_\mu$ and $\partial_\mu F^{\mu\nu} = J^\nu$ ([[§C1a.8 Relativistic Electrodynamics in Index Form#^thm-c1a-8-2|Theorem §C1a.8.2]]): the two $J$'s differ by a sign, $J_{\rm here} = -J_{\text{§C1a.8}}$. The QED interaction $\mathcal L_{\rm int} = -e\,\bar\psi\gamma^\mu\psi A_\mu$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]) has the sign of §C1a.8, with $J^\mu_{\text{§C1a.8}} = e\,\bar\psi\gamma^\mu\psi$.
> 2. **The operator.** $(\partial^2)_{\mu\nu} = -g_{\mu\nu}\partial^2 + \partial_\mu\partial_\nu$ is minus the operator $\partial^2g_{\mu\nu} - \partial_\mu\partial_\nu$ of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], and its defining equation $(\partial^2)_{\mu\nu}D_F^{\nu\lambda} = -i\delta\,\delta_\mu^\lambda$ is the equation of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], item 3, and of [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]] multiplied by $-1$. In momentum space the symbol $k^2g_{\mu\nu} - k_\mu k_\nu$ is $-K_{\mu\nu}(k)$ with $K^{\mu\nu} = -k^2g^{\mu\nu} + k^\mu k^\nu$ of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]]. The Green's function $D_F^{\nu\lambda}$ is the same in both.
> 3. **The name.** $\tilde D^{-1}_{F\,\mu\nu}(k)$ is the problem set's name for the matrix inverse of $\tilde D_F^{\nu\lambda}(k)$ at each $k$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-2|Def. §C8a.22.2]]); it is $-iK_{\mu\nu}$ in the vault's notation ([[§C4.11 Vector-Field Propagators#^rem-c4-11-5|§C4.11, Remark: One normalization for every propagator]]).
>
> *Source: PHY 513, Problem Set 13, Problem 1 (statement and the user's solution) against the homes linked · the relations checked symbolically: `qft-C/tools/hw13/verify.py`*

^cau-c8a-22-1

## The scalar template

> [!theorem] Theorem §C8a.22.1: The Scalar Template: One Green's Function Solves Every Source
> A scalar field $\phi$ exposed to an external source $j$ satisfies the inhomogeneous Klein–Gordon equation (eq. (1) of the problem set)
>
> $$
> (\partial^2 + m^2)\,\phi(x) = j(x) .
> $$
>
> 1. A solution is (eq. (2), with the integration variable $y$)
>
> $$
> \phi(x) = i\int d^4y\;D_F(x - y)\,j(y) .
> $$
>
> 2. The Green's function is (eq. (3))
>
> $$
> D_F(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F(k)\,e^{-ik(x - y)} = \int\frac{d^4k}{(2\pi)^4}\,\frac{i}{k^2 - m^2 + i\varepsilon}\,e^{-ik(x - y)} ,
> $$
>
> and it satisfies the Klein–Gordon equation with a delta-function source (eq. (4)), $(\partial_x^2 + m^2)\,D_F(x - y) = -i\,\delta(x - y)$.
> 3. The solution of item 1 is not unique. The Feynman prescription is singled out because this Green's function is the propagator of the Feynman rules, and the $+i\varepsilon$ states the choice.
>
> *Proof:* [[§C2b.6 Green's Functions and Contours#^def-c2b-6-1|Def. §C2b.6.1]] with its check ([[§C2b.6 Green's Functions and Contours#^rem-c2b-6-1|§C2b.6, Remark: What a Green's "function" is, and why it is not unique]]), for the Feynman contour ([[§C2b.6 Green's Functions and Contours#^def-c2b-6-2|Def. §C2b.6.2]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]]); eq. (4) for $D_F$ is [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-5|Theorem §C2b.7.5]] at $n = 1$. In momentum space eq. (4) reads $(-k^2 + m^2)\tilde D_F(k) = -i$: the propagator is $-i$ times the inverse of the symbol of the operator.
>
> *Model:* [[§C2b.6 Green's Functions and Contours#^mod-c2b-6-1|Model §C2b.6.1]]; *applies:* classical, the linear source problem, any source for which the integral exists; identities of tempered distributions, $\varepsilon \to 0^+$ at the end ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-9|Theorem §C2b.7.9]]).
>
> *Source: PHY 513, Problem Set 13, Problem 1, statement, eqs. (1)–(4)*

^thm-c8a-22-1

> [!caution] Caution: The integration variable in eq. (2) of the problem sheet
> The problem sheet prints eq. (2) as $\phi(x) = i\int D_F(x - y)\,j(y)\,d^4x$. The variable that is integrated is $y$: the left side is a function of $x$. The solution quotes the statement unchanged. [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-1|Theorem §C8a.22.1]], item 1, writes $d^4y$.
>
> *Source: PHY 513, Problem Set 13, Problem 1, statement, eq. (2); recorded in `qft-C/ERRATA.md`*

^cau-c8a-22-2

## (a) The field equation and the operator

> [!model] Model §C8a.22.2: The Maxwell Field with an External Source, as in Problem Set 13
> A real vector field $A_\mu(x)$ exposed to a prescribed source $J_\mu(x)$, with the action (eq. (5))
>
> $$
> S = \int d^4x\,\Bigl(-\frac14F_{\mu\nu}F^{\mu\nu} + J_\mu A^\mu\Bigr) , \qquad F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu .
> $$
>
> *Equivalently,* [[§C1a.8 Relativistic Electrodynamics in Index Form#^mod-c1a-8-1|Model §C1a.8.1]] with the source of the opposite sign ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^cau-c8a-22-1|Caution: The conventions of Problem Set 13 and those of the vector-field chapter]]); for $J = 0$ it is [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c4-6-2|Model §C4.6.2]].
>
> *Assumptions:* classical; $J_\mu$ is external and is not varied; from part (b) on it is conserved, $\partial_\mu J^\mu = 0$, and localized, so that it vanishes at infinity; four-dimensional flat spacetime, Heaviside–Lorentz units ([[§C1a.8 Relativistic Electrodynamics in Index Form#^def-c1a-8-1|Def. §C1a.8.1]]).
>
> *Source: PHY 513, Problem Set 13, Problem 1(a), eq. (5); 1(b) (the conserved current)*

^mod-c8a-22-2

> [!theorem] Theorem §C8a.22.3: The Derivative of the Maxwell Lagrangian with Respect to the Field Gradient
> For $\mathcal L = -\frac14F_{\mu\nu}F^{\mu\nu} + J_\mu A^\mu$, with the components $A_\nu$ and their derivatives $\partial_\mu A_\nu$ as the variables,
>
> $$
> \frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)} = -F^{\mu\nu} , \qquad \frac{\partial\mathcal L}{\partial A_\nu} = J^\nu .
> $$
>
> 1. The first is antisymmetric in $\mu$, $\nu$: in particular $\partial\mathcal L/\partial(\partial_0A_0) = 0$, the reason why $A^0$ has no canonical momentum ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-6|Theorem §C4.6.6]]).
> 2. Upper-index quantities depend on the variables through the constant metric: $A^\mu = g^{\mu\lambda}A_\lambda$, $F^{\alpha\beta} = g^{\alpha\gamma}g^{\beta\delta}F_{\gamma\delta}$.
>
> *Equivalently,* the first formula is Step 2 of [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^ex-c1b-2-3|Example §C1b.2.3]], where the source term has the opposite sign.
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; *applies:* classical; identities for any configuration.
>
> *Source: PHY 513, Problem Set 13, Problem 1(a), paragraphs "Lagrangian", "Kinetic term" and "Source term" (the user's solution) · item 1 written here from the home linked*

^thm-c8a-22-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(a))
> **Step 1** (the Lagrangian). The Lagrangian density of the action (5) is
>
> $$
> \mathcal L = -\frac14\bigl(\partial_\mu A_\nu - \partial_\nu A_\mu\bigr)\bigl(\partial^\mu A^\nu - \partial^\nu A^\mu\bigr) + J_\mu A^\mu .
> $$
>
> The variables are the components $A_\nu$ and their derivatives $\partial_\mu A_\nu$; upper-index quantities depend on them through the constant metric, $A^\mu = g^{\mu\lambda}A_\lambda$ and $F^{\alpha\beta} = g^{\alpha\gamma}g^{\beta\delta}F_{\gamma\delta}$.
>
> **Step 2** (the kinetic term: the derivative with respect to $F$). With all indices lowered, $F_{\alpha\beta}F^{\alpha\beta} = g^{\alpha\gamma}g^{\beta\delta}F_{\alpha\beta}F_{\gamma\delta}$, so by the product rule
>
> $$
> \frac{\partial\bigl(F_{\alpha\beta}F^{\alpha\beta}\bigr)}{\partial F_{\rho\sigma}} = g^{\rho\gamma}g^{\sigma\delta}F_{\gamma\delta} + g^{\alpha\rho}g^{\beta\sigma}F_{\alpha\beta} = 2F^{\rho\sigma} .
> $$
>
> **Step 3** (the kinetic term: the chain rule). With $\partial F_{\alpha\beta}/\partial(\partial_\mu A_\nu) = \delta^\mu_\alpha\delta^\nu_\beta - \delta^\mu_\beta\delta^\nu_\alpha$ and the antisymmetry of $F$,
>
> $$
> \frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)} = -\frac14\cdot2F^{\alpha\beta}\bigl(\delta^\mu_\alpha\delta^\nu_\beta - \delta^\mu_\beta\delta^\nu_\alpha\bigr) = -\frac12\bigl(F^{\mu\nu} - F^{\nu\mu}\bigr) = -F^{\mu\nu} .
> $$
>
> **Step 4** (the source term). With $J_\mu A^\mu = J_\mu g^{\mu\lambda}A_\lambda$,
>
> $$
> \frac{\partial\mathcal L}{\partial A_\nu} = J_\mu g^{\mu\nu} = J^\nu .
> $$
>
> **What the derivation shows.**
> - The factor $2$ of Step 2 and the two terms of Step 3 together cancel the $\frac14$: the normalization $-\frac14F^2$ is chosen so that the result is $-F^{\mu\nu}$ with coefficient one.
> - Used next: the Euler–Lagrange equation → [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]]; the same two derivatives with the gauge-fixing term added → [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-2|Theorem §C8a.23.2]].

^der-c8a-22-3

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]], [[§C1a.8 Relativistic Electrodynamics in Index Form#^def-c1a-8-2|Def. §C1a.8.2]]

> [!theorem] Theorem §C8a.22.4: The Field Equation with a Source and the Operator $(\partial^2)_{\mu\nu}$
> The equation of motion of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]] is $\partial_\mu F^{\mu\nu} = -J^\nu$, that is,
>
> $$
> (\partial^2)_{\mu\nu}A^\nu(x) = J_\mu(x) , \qquad (\partial^2)_{\mu\nu} = -g_{\mu\nu}\,\partial^2 + \partial_\mu\partial_\nu .
> $$
>
> The second-order differential operator $(\partial^2)_{\mu\nu}$ generalizes the scalar d'Alembertian $\partial^2 = \partial_\mu\partial^\mu$ to a vector field.
>
> *Equivalently,* $\partial_\mu F^{\mu\nu} = J^\nu$ of [[§C1a.8 Relativistic Electrodynamics in Index Form#^thm-c1a-8-2|Theorem §C1a.8.2]] with the source of the opposite sign, and for $J = 0$ the field equation of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], item 1 ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^cau-c8a-22-1|Caution: The conventions of Problem Set 13 and those of the vector-field chapter]]).
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; *applies:* classical, exact, any source; the variation vanishes at the boundary ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]).
>
> *Source: PHY 513, Problem Set 13, Problem 1(a) (statement; the user's solution, paragraphs "Euler–Lagrange equation", "Equation of motion", "Operator form" and the boxed result)*

^thm-c8a-22-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(a))
> **Step 1** (the Euler–Lagrange equation). For each component $A_\nu$ ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]),
>
> $$
> \partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)} - \frac{\partial\mathcal L}{\partial A_\nu} = 0 .
> $$
>
> **Step 2** (the equation of motion). With the two derivatives of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-3|Theorem §C8a.22.3]],
>
> $$
> -\partial_\mu F^{\mu\nu} - J^\nu = 0 \qquad\Longrightarrow\qquad \partial_\mu F^{\mu\nu} = -J^\nu .
> $$
>
> **Step 3** (expand $F$). With $F^{\mu\nu} = \partial^\mu A^\nu - \partial^\nu A^\mu$,
>
> $$
> \partial_\mu F^{\mu\nu} = \partial_\mu\partial^\mu A^\nu - \partial_\mu\partial^\nu A^\mu = \partial^2A^\nu - \partial^\nu\bigl(\partial_\mu A^\mu\bigr) ,
> $$
>
> so the equation of motion is $\partial^2A^\nu - \partial^\nu\partial_\mu A^\mu = -J^\nu$.
>
> **Step 4** (the operator form). Lowering the free index, renaming it $\mu$ (and the summed index $\nu$), and multiplying by $-1$,
>
> $$
> -\partial^2A_\mu + \partial_\mu\partial_\nu A^\nu = J_\mu .
> $$
>
> With $A_\mu = g_{\mu\nu}A^\nu$ this is $\bigl(-g_{\mu\nu}\partial^2 + \partial_\mu\partial_\nu\bigr)A^\nu = J_\mu$: the statement.
>
> **What the derivation shows.**
> - The operator has two terms: the d'Alembertian on each component, and a term that mixes the components through the divergence $\partial_\nu A^\nu$. The second is what distinguishes the vector field from four scalar fields.
> - ⚑ By-product: the overall sign of $(\partial^2)_{\mu\nu}$ is fixed by putting $J_\mu$ with coefficient $+1$ on the right; it is minus the operator of the vector-field chapter → [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^cau-c8a-22-1|Caution: The conventions of Problem Set 13 and those of the vector-field chapter]].
> - ⚑ By-product: applying $\partial^\mu$ to the equation gives $(-\partial_\nu\partial^2 + \partial^2\partial_\nu)A^\nu = 0 = \partial^\mu J_\mu$: the equation has solutions only for a conserved source ([[§C1a.8 Relativistic Electrodynamics in Index Form#^thm-c1a-8-2|Theorem §C1a.8.2]]), the assumption of part (b).

^der-c8a-22-4

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-3|Theorem §C8a.22.3]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]

## (b) Gauge invariance of the action

> [!theorem] Theorem §C8a.22.5: With a Conserved Source the Action Is Gauge Invariant
> Let the source be conserved, $\partial_\mu J^\mu = 0$, and localized. Under the gauge transformation $A_\mu \to A_\mu + \partial_\mu\alpha$, for any function $\alpha(x)$:
> 1. $F_{\mu\nu}$ is unchanged, and with it $-\frac14F_{\mu\nu}F^{\mu\nu}$;
> 2. the Lagrangian changes by $J^\mu\partial_\mu\alpha = \partial_\mu\bigl(J^\mu\alpha\bigr) - \bigl(\partial_\mu J^\mu\bigr)\alpha$: a total divergence, plus a term proportional to $\partial_\mu J^\mu$;
> 3. the action (5) is invariant, $\delta S = 0$.
>
> *Equivalently,* item 1 is [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-3|Theorem §C4.6.3]], item 1, with $\chi = \alpha$ ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-1|Def. §C4.6.1]]); item 2 is the statement made without derivation in the Assumptions of [[§C1a.8 Relativistic Electrodynamics in Index Form#^mod-c1a-8-1|Model §C1a.8.1]]. In QED the source is the Dirac current, which is conserved by the Dirac equation, and the invariance holds for the Lagrangian itself once $\psi$ is transformed too ([[§C8a.2 Gauge Invariance#^thm-c8a-2-3|Theorem §C8a.2.3]]). In momentum space item 2 says that the pure-gauge direction does not couple to a conserved source ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^rem-c4-6-1|§C4.6, Remark: The longitudinal mode decouples from conserved currents]]); lectured: [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c11-9-8|Theorem §C11.9.8]].
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]] with $\partial_\mu J^\mu = 0$; *applies:* classical; any configuration $A_\mu$ (no field equation used); $J^\mu\alpha$ vanishes at infinity.
>
> *Source: PHY 513, Problem Set 13, Problem 1(b) (statement and the user's solution)*

^thm-c8a-22-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(b))
> **Step 1** (the kinetic term). Under $A_\mu \to A_\mu + \partial_\mu\alpha$,
>
> $$
> F_{\mu\nu} \to \partial_\mu\bigl(A_\nu + \partial_\nu\alpha\bigr) - \partial_\nu\bigl(A_\mu + \partial_\mu\alpha\bigr) = \partial_\mu A_\nu - \partial_\nu A_\mu + \partial_\mu\partial_\nu\alpha - \partial_\nu\partial_\mu\alpha = F_{\mu\nu} ,
> $$
>
> since partial derivatives commute. Hence $-\frac14F_{\mu\nu}F^{\mu\nu}$ is invariant.
>
> **Step 2** (the source term). The source term changes, $J_\mu A^\mu \to J_\mu A^\mu + J^\mu\partial_\mu\alpha$, so the action changes by
>
> $$
> \delta S = \int d^4x\;J^\mu\partial_\mu\alpha .
> $$
>
> **Step 3** (the product rule). $J^\mu\partial_\mu\alpha = \partial_\mu\bigl(J^\mu\alpha\bigr) - \bigl(\partial_\mu J^\mu\bigr)\alpha$, so
>
> $$
> \delta S = \int d^4x\;\partial_\mu\bigl(J^\mu\alpha\bigr) - \int d^4x\;\bigl(\partial_\mu J^\mu\bigr)\,\alpha .
> $$
>
> **Step 4** (the total derivative). By Gauss's theorem the first term is the flux of $J^\mu\alpha$ through the boundary of spacetime,
>
> $$
> \int d^4x\;\partial_\mu\bigl(J^\mu\alpha\bigr) = \oint_{\partial V}d\Sigma_\mu\,J^\mu\alpha = 0 ,
> $$
>
> which vanishes because the source $J^\mu$ is localized and vanishes at infinity.
>
> **Step 5** (current conservation). The second term vanishes because $\partial_\mu J^\mu = 0$. Hence $\delta S = 0$. The Lagrangian changes by $J^\mu\partial_\mu\alpha$, but the action (5) is invariant under the gauge transformation.
>
> **What the derivation shows.**
> - ⚑ Assumptions used: commuting partial derivatives (Step 1), a localized source (Step 4), a conserved source (Step 5). No condition is put on $\alpha$ beyond differentiability.
> - ⚑ By-product: the invariance is one of the action and not of the Lagrangian. With a source that is not conserved the action changes by $-\int(\partial_\mu J^\mu)\alpha$, which is nonzero for a suitable $\alpha$.
> - Used next: in momentum space the transformation shifts $\tilde A_\mu(k)$ along $k_\mu$ → [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]].

^der-c8a-22-5

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-5|Theorem §C1b.2.5]]

## (c) The inverse Green's function

> [!definition] Definition §C8a.22.1: Vector Green's Function
> The **vector Green's function** $D_F^{\nu\lambda}(x - y)$ of an operator $(\partial^2)_{\mu\nu}$ is defined by (eq. (6))
>
> $$
> (\partial^2)_{\mu\nu}\,D_F^{\nu\lambda}(x - y) = -i\,\delta(x - y)\,\delta_\mu^\lambda ,
> $$
>
> and its Fourier transform $\tilde D_F^{\nu\lambda}(k)$ by $D_F^{\nu\lambda}(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F^{\nu\lambda}(k)\,e^{-ik(x - y)}$, the conventions of the scalar case ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-1|Theorem §C8a.22.1]], item 2). Then $A^\nu(x) = i\int d^4y\,D_F^{\nu\lambda}(x - y)\,J_\lambda(y)$ solves $(\partial^2)_{\mu\nu}A^\nu = J_\mu$.
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]] or [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c8a-23-1|Model §C8a.23.1]]; *applies:* classical; an equation between tempered distributions ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^def-ca-7-1|Def. §CA.7.1]]). The vault's [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]] writes the same equation multiplied by $-1$.
>
> *Source: PHY 513, Problem Set 13, Problem 1(c), eq. (6) · the last sentence written here, by the check of [[§C2b.6 Green's Functions and Contours#^rem-c2b-6-1|§C2b.6, Remark: What a Green's "function" is, and why it is not unique]]*

^def-c8a-22-1

> [!definition] Definition §C8a.22.2: Inverse Green's Function
> The **inverse Green's function** $\tilde D^{-1}_{F\,\mu\nu}(k)$ is the matrix inverse of $\tilde D_F^{\nu\lambda}(k)$ at each $k$:
>
> $$
> \tilde D^{-1}_{F\,\mu\nu}(k)\,\tilde D_F^{\nu\lambda}(k) = \delta_\mu^\lambda .
> $$
>
> It is determined by the operator alone, also when $\tilde D_F$ does not exist: it is $i$ times the symbol of $(\partial^2)_{\mu\nu}$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]]).
>
> *Model:* as [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-1|Def. §C8a.22.1]]; *applies:* each fixed $k$; a $4\times4$ matrix with two lower indices, acting on vectors with an upper index.
>
> *Source: PHY 513, Problem Set 13, Problem 1(c) (statement: "its inverse"; the user's solution, paragraph "Comparison")*

^def-c8a-22-2

> [!theorem] Theorem §C8a.22.6: The Inverse Green's Function of the Maxwell Operator
> For the operator of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]],
>
> $$
> \bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)\,\tilde D_F^{\nu\lambda}(k) = -i\,\delta_\mu^\lambda , \qquad \tilde D^{-1}_{F\,\mu\nu}(k) = i\bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr) .
> $$
>
> *Equivalently,* $\tilde D^{-1}_{F\,\mu\nu} = -iK_{\mu\nu}(k)$ with the kernel $K^{\mu\nu} = -k^2g^{\mu\nu} + k^\mu k^\nu$ of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]] and of [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-6|Example §C6c.11.6]], where it is read off the action instead of the field equation; lectured (Lecture 25) as the kernel $M^{\mu\nu}$ of the action: [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c11-9-4|Theorem §C11.9.4]] ($\tilde D^{-1}_F = -iM$: [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^cau-c11-9-1|§C11.9, Caution: The conventions of Lecture 25 and those of the earlier chapters]]).
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; *applies:* classical; every $k$; an algebraic statement about the symbol of the operator.
>
> *Source: PHY 513, Problem Set 13, Problem 1(c) (the user's solution) · PS §9.4, eq. (9.52) (the same equation with the opposite overall sign)*

^thm-c8a-22-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(c))
> **Step 1** (the Fourier representation). By analogy with eq. (3), write
>
> $$
> D_F^{\nu\lambda}(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F^{\nu\lambda}(k)\,e^{-ik(x - y)} ,
> $$
>
> with $\tilde D_F^{\nu\lambda}(k)$ to be determined.
>
> **Step 2** (acting with the operator). The operator $(\partial^2)_{\mu\nu} = -g_{\mu\nu}\partial^2 + \partial_\mu\partial_\nu$ of part (a) acts only on the exponential, and $\partial_\mu e^{-ik(x - y)} = -ik_\mu\,e^{-ik(x - y)}$, so $\partial^2 \to -k^2$, $\partial_\mu\partial_\nu \to -k_\mu k_\nu$ and
>
> $$
> (\partial^2)_{\mu\nu}\,e^{-ik(x - y)} = \bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)\,e^{-ik(x - y)} .
> $$
>
> **Step 3** (the two sides of eq. (6)). The left side is therefore
>
> $$
> (\partial^2)_{\mu\nu}D_F^{\nu\lambda}(x - y) = \int\frac{d^4k}{(2\pi)^4}\,\bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)\,\tilde D_F^{\nu\lambda}(k)\,e^{-ik(x - y)} ,
> $$
>
> and the right side is
>
> $$
> -i\,\delta(x - y)\,\delta_\mu^\lambda = \int\frac{d^4k}{(2\pi)^4}\,\bigl(-i\delta_\mu^\lambda\bigr)\,e^{-ik(x - y)} .
> $$
>
> **Step 4** (comparison). The plane waves $e^{-ik(x - y)}$ are linearly independent, so the coefficients agree for each $k$:
>
> $$
> \bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)\,\tilde D_F^{\nu\lambda}(k) = -i\,\delta_\mu^\lambda .
> $$
>
> **Step 5** (the inverse). The inverse $\tilde D^{-1}_{F\,\mu\nu}(k)$ is the matrix inverse of $\tilde D_F^{\nu\lambda}(k)$ at each $k$, defined by $\tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} = \delta_\mu^\lambda$. Multiplying by $i$ gives $\tilde D^{-1}_{F\,\mu\nu}(k) = i\bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)$.
>
> **What the derivation shows.**
> - The steps hold between tempered distributions: the derivative rule of Step 2 is $\partial_\mu \to -ik_\mu$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]]), the delta function of Step 3 is the plane-wave integral ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]), and the comparison of Step 4 is the uniqueness of the Fourier transform ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]]).
> - The same three steps with the scalar operator give $(-k^2 + m^2)\tilde D_F = -i$ ([[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-1|Theorem §C8a.22.1]]); with the gauge-fixed operator → [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]].
> - ⚑ By-product: the equation of Step 4 is derived under the assumption that $\tilde D_F$ exists. For this operator it does not → [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-7|Theorem §C8a.22.7]].

^der-c8a-22-6

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-4|Theorem §C8a.22.4]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-1|Def. §C8a.22.1]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^def-c8a-22-2|Def. §C8a.22.2]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]]

## (d) The null vector

> [!theorem] Theorem §C8a.22.7: The Null Vector: Without Gauge Fixing There Is No Photon Green's Function
> ![[ph-qft-c8a-21-1.svg]]
> *ADDED figure (written here; for $k^2 \ne 0$): the four-dimensional space of the amplitudes $\tilde A(k)$, split into the line along $k$ (pure gauge) and the three-dimensional subspace orthogonal to $k$. Black: a vector $\tilde A$ and its two parts. Blue: its image under $\tilde D_F^{-1}/(ik^2)$. (a) The Maxwell operator removes the part along $k$. (b) The gauge-fixed operator multiplies it by $1/\xi$ (drawn for $\xi = 2$).*
>
> For every $k \ne 0$ the $4\times4$ matrix $\tilde D^{-1}_{F\,\mu\nu}(k) = i(k^2g_{\mu\nu} - k_\mu k_\nu)$ of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]] has the null vector $k^\nu$, an eigenvector with eigenvalue zero:
>
> $$
> \tilde D^{-1}_{F\,\mu\nu}(k)\,k^\nu = 0 .
> $$
>
> 1. Hence $\det\tilde D^{-1}_F(k) = 0$, the matrix has no inverse, and no $\tilde D_F^{\nu\lambda}(k)$ satisfies $\tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} = \delta_\mu^\lambda$: the Green's function does not exist.
> 2. *The reading of the hint.* The Fourier transform of the gauge transformation of part (b) is $\tilde A_\mu(k) \to \tilde A_\mu(k) - i\tilde\alpha\,k_\mu$: a shift along $k_\mu$. The null vector is the pure-gauge direction. The operator of a gauge-invariant action cannot see it, at any $k$; so the failure is not one of boundary conditions, and no $i\varepsilon$ repairs it.
> 3. *The size of the kernel* (written here). For $k^2 \ne 0$ the kernel is exactly the line along $k$ and the matrix has rank $3$: on a vector with $k\cdot v = 0$ it acts as $ik^2$. For $k^2 = 0$, $k \ne 0$, the matrix is $-ik_\mu k_\nu$, of rank $1$, and its kernel is the three-dimensional subspace $k\cdot v = 0$, which contains $k$.
>
> *Equivalently,* [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], items 2 and 3 ($K^{\mu\nu}k_\nu = 0$; PS: the equation "has no solution, since the $4\times4$ matrix $(-k^2g_{\mu\nu} + k_\mu k_\nu)$ is singular"), and Step 3 of [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-6|Example §C6c.11.6]]; in the path integral the same null vector is the zero mode of [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c11-9-6|Theorem §C11.9.6]], spanned by the pure-gauge configurations ([[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c11-9-8|Theorem §C11.9.8]]).
>
> *Model:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c8a-22-2|Model §C8a.22.2]]; *applies:* classical; every $k \ne 0$, an algebraic statement about the matrix; the figure and the rank $3$ for $k^2 \ne 0$.
>
> *Source: PHY 513, Problem Set 13, Problem 1(d) (statement with its hint; the user's solution) · PS §9.4, p. 295 · items 2 and 3 written here from the hint and from Step 5 of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^der-c4-6-5|Derivation §C4.6.5]]; the rank checked in `qft-C/tools/hw13/verify.py`*

^thm-c8a-22-7

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 1(d))
> **Step 1** (the condition). A null vector is a nonzero $v^\nu$ with $\tilde D^{-1}_{F\,\mu\nu}(k)\,v^\nu = 0$. With the result of part (c) this reads
>
> $$
> i\bigl(k^2g_{\mu\nu} - k_\mu k_\nu\bigr)v^\nu = 0 \qquad\Longleftrightarrow\qquad k^2\,v_\mu - k_\mu\,(k\cdot v) = 0 ,
> $$
>
> where $k^2 = k_\mu k^\mu$ and $k\cdot v = k_\nu v^\nu$ are scalars.
>
> **Step 2** (the vector). Take $v^\nu = k^\nu$, so that $k\cdot v = k^2$:
>
> $$
> k^2\,k_\mu - k_\mu\,k^2 = 0 .
> $$
>
> Hence, for any $k \ne 0$, $\tilde D^{-1}_{F\,\mu\nu}(k)\,k^\nu = 0$: $k^\nu$ is an eigenvector of $\tilde D^{-1}_{F\,\mu\nu}(k)$ with eigenvalue zero.
>
> **Step 3** (no inverse). Then $\det\tilde D^{-1}_F(k) = 0$, the matrix has no inverse, and no $\tilde D_F^{\nu\lambda}(k)$ satisfies $\tilde D^{-1}_{F\,\mu\nu}\tilde D_F^{\nu\lambda} = \delta_\mu^\lambda$.
>
> **Step 4** (the hint and the kernel; written here). With $\alpha(x) = \int\frac{d^4k}{(2\pi)^4}\tilde\alpha(k)e^{-ik\cdot x}$, $\partial_\mu\alpha$ has the transform $-ik_\mu\tilde\alpha(k)$: item 2. If $k^2v_\mu = k_\mu(k\cdot v)$ and $k^2 \ne 0$, then $v_\mu = k_\mu\,(k\cdot v)/k^2$ is a multiple of $k_\mu$: the kernel is the line along $k$. If $k^2 = 0$ the condition is $k_\mu(k\cdot v) = 0$, that is $k\cdot v = 0$: item 3.
>
> **What the derivation shows.**
> - The null vector exists for every $k$, on and off the light cone: the obstruction is algebraic.
> - ⚑ By-product: the contraction of the equation of [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]] with $k^\mu$ gives $0 = -ik^\lambda$, a contradiction for $k \ne 0$ (Step 6 of [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^der-c4-6-5|Derivation §C4.6.5]]): the same fact read from the left.
> - Used next: the gauge-fixing term gives the direction along $k$ a nonzero eigenvalue → [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]], [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-6|Theorem §C8a.23.6]].

^der-c8a-22-7

*Uses:* [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-6|Theorem §C8a.22.6]], [[§C8a.22 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-22-5|Theorem §C8a.22.5]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]]

> [!abstract]- Mathematical background
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]]: differentiation becomes multiplication by $-ik_\mu$, and a tempered distribution is determined by its transform; this turns the Green's-function equation into a matrix equation at each $k$.
> - [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^def-ca-7-1|Def. §CA.7.1]]: a Green's function is a fundamental solution of its operator.
> - Linear algebra: a square matrix with a nonzero null vector has determinant zero and no inverse; for a non-null $k$ the space is the direct sum of the line along $k$ and its orthogonal complement ([[§C4.1 The Vector Field and Its Lorentz Transformation|§C4.1]], Mathematical background).

> [!remark]- Connections
> - The cure, parts (e)–(g) of the same problem: gauge fixing, the gauge parameter and the propagator — [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-2|Theorem §C8a.23.2]], [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-3|Theorem §C8a.23.3]], [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]].
> - The same results in the form of Yu and Peskin–Schroeder: the singular kinetic operator, read off the action — [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-6|Example §C6c.11.6]].
> - The propagator as $i$ times the inverse of the kernel of the free action, for the scalar, the Dirac and the vector field — [[§C6c.11 Feynman Rules from the Lagrangian#^pr-c6c-11-4|Principle §C6c.11.4]], [[§C4.11 Vector-Field Propagators#^rem-c4-11-5|§C4.11, Remark: One normalization for every propagator]].
> - The scalar template: Green's functions of the Klein–Gordon operator and the Feynman prescription — [[§C2b.6 Green's Functions and Contours#^def-c2b-6-1|Def. §C2b.6.1]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]].
> - Gauge symmetry of QED, of which part (b) is the photon half with a prescribed current — [[§C8a.2 Gauge Invariance#^thm-c8a-2-3|Theorem §C8a.2.3]]; the pure-gauge direction in amplitudes: a polarization vector proportional to the momentum does not couple — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-3|§C8a.17, Remark: The Ward identity is gauge invariance seen in amplitudes]].
> - The canonical side of the same obstruction: no momentum conjugate to $A^0$ — [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-6|Theorem §C4.6.6]].
