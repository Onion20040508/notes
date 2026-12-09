---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 89
tags: [differentiable-manifolds, math591]
---
← [[§88 Symplectic and Hamiltonian Vector Fields]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§90 Orientability]] →

*Stage: forms — The first application of Cartan's formula: the class of a closed form is the same on every slice of a product with an interval; homotopic maps induce the same map on cohomology; the homotopy type determines the Betti numbers, and the ball has the cohomology of a point.*

*(Lecture 35.)* This is the first application of Cartan's formula (Theorem [[§87 Cartan's Magic Formula#^thm-87-2|§87.2]]). It proves what [[§82 De Rham Cohomology|§82]] announced after Definition [[§82 De Rham Cohomology#^def-82-4|§82.4]]: the Betti numbers are homotopy invariants. Everything rests on one lemma, which the lecture called the main lemma.

> [!theorem] Lemma §89.1: The Class of a Closed Form Is the Same on Every Slice
> Let $M$ be a manifold, $(a, b) \subseteq \mathbb{R}$ an open interval, and $\omega \in \Omega^k(M \times (a, b))$ a closed form, $d\omega = 0$. For $t \in (a, b)$ let $i_t : M \to M \times (a, b)$, $i_t(p) = (p, t)$, be the inclusion of $M$ at height $t$. Then $i_t^{\ast}\omega$ is closed, and its class $[i_t^{\ast}\omega] \in H^k(M)$ does not depend on $t$. More precisely, for $t_0, t_1 \in (a, b)$,
>
> $$
> i_{t_1}^{\ast}\omega - i_{t_0}^{\ast}\omega = d\eta, \qquad \eta = \int_{t_0}^{t_1} i_s^{\ast}\big(\iota_\mathbf{X}\omega\big)\, ds \in \Omega^{k-1}(M) ,
> $$
>
> where $\mathbf{X} = \partial/\partial t$ is the unit field in the direction of the interval.
>
> *Source: Lecture 35*
>
> *Lee: Lemma 17.9; Proposition 17.10*

^lem-89-1

> [!proof]+ Proof
> *(In three steps; the analysis of the curves and of the integral is filled in.)* *$i_t^{\ast}\omega$ is closed.* By naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)), $d(i_t^{\ast}\omega) = i_t^{\ast}(d\omega) = i_t^{\ast}0 = 0$. So $[i_t^{\ast}\omega] \in H^k(M)$ is defined (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]). If $k = 0$, then $\iota_\mathbf{X}\omega = 0$ (Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]]), so $\eta = 0$ and the claim is $i_{t_1}^{\ast}\omega = i_{t_0}^{\ast}\omega$; the proof below covers this case too, with $\eta = 0$ throughout. Write $\omega_t = i_t^{\ast}\omega$.
>
> *The curves.* For each $p \in M$, $t \mapsto (\omega_t)_p$ is a curve in the vector space $\Lambda^k T_p^{\ast}M$, which does not depend on $t$. It is smooth, and smooth in $p$ as well: let $(U, (x^i))$ be a chart of $M$; then $(U \times (a, b), (x^i, t))$ is a chart of $M \times (a, b)$, and there $\omega = \sum_A f_A(x, t)\, dx^A + \sum_B g_B(x, t)\, dt \wedge dx^B$ with smooth coefficients. Since $t \circ i_s$ is constant, $i_s^{\ast}dt = 0$, and $i_s^{\ast}dx^a = dx^a$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](3)), so
>
> $$
> \omega_s = \sum_A f_A(x, s)\, dx^A \qquad \text{on } U .
> $$
>
> Write $\dot\omega_t$ for the derivative of the curve $s \mapsto (\omega_s)_p$ at $s = t$ (Definition [[§86 Lie Derivatives of Forms#^def-86-1|§86.1]]); in the chart its components are $\partial f_A/\partial t\,(x, t)$, smooth in $(x, t)$, so $\dot\omega_t$ is a smooth $k$-form on $M$. It is enough to show that $\dot\omega_t$ is exact for every $t$, with an explicit primitive.
>
> *1st: the derivative is a Lie derivative.* The flow of $\mathbf{X} = \partial/\partial t$ on $M \times (a, b)$ is the translation $\varphi_s(p, t) = (p, t + s)$, defined when $t + s \in (a, b)$: the curve $s \mapsto (p, t + s)$ is an integral curve of $\mathbf{X}$ (Definition [[§67 Integral Curves#^def-67-1|§67.1]]), and integral curves are unique (Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]). Since $\varphi_s \circ i_t = i_{t+s}$, Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]](1) gives
>
> $$
> \omega_{t+s} = i_{t+s}^{\ast}\omega = i_t^{\ast}\big( \varphi_s^{\ast}\omega \big) .
> $$
>
> At a point $p$, by Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]], the right-hand side is $(di_t)_p^{\ast}\big( (\varphi_s^{\ast}\omega)_{(p, t)} \big)$: the fixed linear map $(di_t)_p^{\ast} : \Lambda^k T_{(p,t)}^{\ast}(M \times (a, b)) \to \Lambda^k T_p^{\ast}M$ applied to the curve $s \mapsto (\varphi_s^{\ast}\omega)_{(p, t)}$. The derivative of the image of a curve under a linear map is the image of the derivative (Lemma [[§86 Lie Derivatives of Forms#^lem-86-2|§86.2]](2)), and the derivative of that curve at $s = 0$ is $(\mathcal{L}_\mathbf{X}\omega)_{(p, t)}$ (Definition [[§86 Lie Derivatives of Forms#^def-86-2|§86.2]]). Hence
>
> $$
> \dot\omega_t = i_t^{\ast}\big( \mathcal{L}_\mathbf{X}\omega \big) .
> $$
>
> *2nd: Cartan's formula.* By Theorem [[§87 Cartan's Magic Formula#^thm-87-2|§87.2]] and $d\omega = 0$, $\mathcal{L}_\mathbf{X}\omega = d(\iota_\mathbf{X}\omega) + \iota_\mathbf{X}(d\omega) = d(\iota_\mathbf{X}\omega)$. With naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)),
>
> $$
> \dot\omega_t = i_t^{\ast}\big( d(\iota_\mathbf{X}\omega) \big) = d\big( i_t^{\ast}(\iota_\mathbf{X}\omega) \big) .
> $$
>
> So $\dot\omega_t$ is exact, for every $t$.
>
> *3rd: integrate in $t$.* Fix $t_0, t_1 \in (a, b)$, and put $\eta = \int_{t_0}^{t_1} i_s^{\ast}(\iota_\mathbf{X}\omega)\, ds$, the integral taken at each point $p$ in the fixed vector space $\Lambda^{k-1} T_p^{\ast}M$, component by component. In the chart, $\iota_\mathbf{X}\omega = \sum_B g_B(x, t)\, dx^B$, since $\iota_{\partial_t}(dx^A) = 0$ and $\iota_{\partial_t}(dt \wedge dx^B) = dx^B$ (Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]] and Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]: inserting $\partial_t$ in the first slot of $dt \wedge dx^B$ leaves $dx^B$); so $i_s^{\ast}(\iota_\mathbf{X}\omega) = \sum_B g_B(x, s)\, dx^B$ and
>
> $$
> \eta = \sum_B \Big( \int_{t_0}^{t_1} g_B(x, s)\, ds \Big)\, dx^B \qquad \text{on } U .
> $$
>
> The coefficients are integrals over a compact interval of functions smooth in $(x, s)$, hence smooth in $x$, and their partial derivatives in $x$ may be taken under the integral sign (differentiation under the integral sign, from calculus). So $\eta$ is a smooth $(k-1)$-form, and, computing $d$ in the chart (Corollary [[§81 The Exterior Derivative#^cor-81-8|§81.8]]),
>
> $$
> d\eta = \int_{t_0}^{t_1} d\big( i_s^{\ast}(\iota_\mathbf{X}\omega) \big)\, ds = \int_{t_0}^{t_1} \dot\omega_s\, ds = \omega_{t_1} - \omega_{t_0} ,
> $$
>
> the last equality by the fundamental theorem of calculus, applied to each component $f_A(x, \cdot)$ of the curve $s \mapsto (\omega_s)_p$. So $\omega_{t_1} - \omega_{t_0} = d\eta$ is exact, and $[\omega_{t_1}] = [\omega_{t_0}]$ (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]).

^pf-89-1

*Uses:* [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§82 De Rham Cohomology#^def-82-3|Def. §82.3]], [[§84 Contraction by Vector Fields#^def-84-1|Def. §84.1]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§86 Lie Derivatives of Forms#^def-86-1|Def. §86.1]], [[§67 Integral Curves#^def-67-1|Def. §67.1]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§86 Lie Derivatives of Forms#^lem-86-2|§86.2]], [[§86 Lie Derivatives of Forms#^def-86-2|Def. §86.2]], [[§87 Cartan's Magic Formula#^thm-87-2|§87.2]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§81 The Exterior Derivative#^cor-81-8|§81.8]]

![[m591-83-1.svg]]

*(Figure after the board.)* Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1|§89.1]]. The product $M \times (a, b)$ drawn as a cylinder, with $M$ the cross-section, drawn as on the board as a surface with a hole (the lemma has content when $H^k(M) \neq 0$); the inclusions $i_t$ put $M$ at the heights $t_0$ and $t_1$. Moving from one slice to the next is the flow of $\mathbf{X} = \partial/\partial t$, so the change of $i_t^{\ast}\omega$ is a Lie derivative, and for a closed $\omega$ it is exact by Cartan's formula. The forms $i_{t_0}^{\ast}\omega$ and $i_{t_1}^{\ast}\omega$ on $M$ differ, but their classes agree.

![[m591-83-a2.gif|600]]

*(Not from lecture; animation added, vault only.)* Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1|§89.1]] on the cylinder $S^1 \times (-1, 1)$. The closed one-form $\omega = d\theta + d(s \sin\theta)$, with $s$ the height, pulls back to the circle at height $s$ as $i_s^{\ast}\omega = (1 + s\cos\theta)\, d\theta$. As the slice moves, the coefficient (right) changes, but the area under it, the integral over the circle, stays $2\pi$: the forms differ by the exact form $d(s\sin\theta)$, and the class in $H^1(S^1) \cong \mathbb{R}$ is the same on every slice.

The form $\eta$ is called a *homotopy operator* applied to $\omega$: the contraction of $\omega$ with the direction of the interval, integrated along the interval. The same integral was announced in [[§87 Cartan's Magic Formula|§87]] for Corollary [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-6|§89.6]], which is now a special case of the theorem below.

> [!definition] Definition §89.1: Smooth Map on $M \times {[0, 1]}$
> Let $M$ and $N$ be manifolds. A map $\Phi : M \times [0, 1] \to N$ is **smooth** if it extends to a smooth map $\widetilde\Phi : M \times (-\varepsilon, 1 + \varepsilon) \to N$ for some $\varepsilon > 0$.
>
> *Source: Lecture 35*

^def-89-1

A closed interval appears here for the first time as the range of a coordinate, and $M \times [0, 1]$ is not a manifold in the sense of these notes (its points at the heights $0$ and $1$ have no neighbourhood homeomorphic to an open subset of $\mathbb{R}^{m+1}$). Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]] avoids manifolds with boundary ([[§99 Manifolds with Boundary|§99]]) by asking for an extension to an open interval; the same idea later defines smoothness on the half-space, for manifolds with boundary (Definition [[§99 Manifolds with Boundary#^def-99-2|§99.2]]).

> [!definition] Definition §89.2: Homotopy
> Two smooth maps $F_0, F_1 : M \to N$ are **homotopic**, written $F_0 \sim F_1$, if there is a smooth map $\Phi : M \times [0, 1] \to N$ (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]]) with
>
> $$
> F_0 = \Phi \circ i_0, \qquad F_1 = \Phi \circ i_1 ,
> $$
>
> where $i_t : M \to M \times [0, 1]$, $i_t(p) = (p, t)$. That is, $\Phi(p, 0) = F_0(p)$ and $\Phi(p, 1) = F_1(p)$ for all $p \in M$. Such a $\Phi$ is a **homotopy from $F_0$ to $F_1$**; the name homotopy is reserved for $\Phi$.
>
> *Source: Lecture 35*
>
> *Lee: Appendix A, Homotopy and the Fundamental Group (for continuous maps); Ch. 6, smooth homotopy (before Lemma 6.28)*

^def-89-2

> [!remark]- Connections
> - The same notion for continuous maps in MATH 590: [[§28 Homotopy of Paths#^def-28-1|590 Def. §28.1]]; homotopy equivalence, homotopy type and contractible spaces: [[§35 Deformation Retracts and Homotopy Type#^def-35-2|590 Def. §35.2]], [[§35 Deformation Retracts and Homotopy Type#^def-35-3|590 Def. §35.3]], [[§35 Deformation Retracts and Homotopy Type#^def-35-4|590 Def. §35.4]].
> - There, homotopy-equivalent spaces have isomorphic fundamental groups: [[§35 Deformation Retracts and Homotopy Type#^thm-35-5|590 Thm. §35.5]]; here, isomorphic de Rham cohomology.

![[m591-83-2.svg]]

*(Figure after the board.)* Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]], with $M$ drawn as on the board as a surface with a hole: the two inclusions $i_0, i_1$ of $M$ at the bottom (orange) and the top (red) of $M \times [0, 1]$, the colours of the slices in the figure of Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1|§89.1]], the homotopy $\Phi$, and the two maps $F_0 = \Phi \circ i_0$ and $F_1 = \Phi \circ i_1$. The maps $\Phi \circ i_t$ for $0 < t < 1$ interpolate between $F_0$ and $F_1$.

To prove that $\sim$ is an equivalence relation, homotopies have to be glued smoothly. The tool is a smooth function that climbs from $0$ to $1$ and is constant near both ends.

> [!theorem] Lemma §89.2: A Smooth Step Function
> There is a smooth function $\beta : \mathbb{R} \to [0, 1]$ with $\beta(t) = 0$ for $t \le 1/3$ and $\beta(t) = 1$ for $t \ge 2/3$.
>
> *Source: not from lecture · filled in*
>
> *Lee: Lemma 2.21 (with $1 - h$)*

^lem-89-2

> [!proof]+ Proof
> Let $h$ be the function of Lemma [[§56 Vector Fields#^lem-56-5|§56.5]], smooth, with $h > 0$ exactly on $(0, \infty)$. Put
>
> $$
> \beta(t) = \frac{h(t - 1/3)}{h(t - 1/3) + h(2/3 - t)} .
> $$
>
> The denominator is positive everywhere: for $t \le 1/3$ the second term is positive, for $t \ge 2/3$ the first is, and in between both are. So $\beta$ is smooth, as a quotient of smooth functions with nonvanishing denominator, and $0 \le \beta \le 1$ because both terms are nonnegative. For $t \le 1/3$ the numerator is $0$, so $\beta(t) = 0$; for $t \ge 2/3$ the second term of the denominator is $0$, so $\beta(t) = 1$.

^pf-89-2

*Uses:* [[§56 Vector Fields#^lem-56-5|§56.5]]

> [!theorem] Lemma §89.3: A Homotopy Can Be Made Constant Near Its Ends
> If $F_0 \sim F_1$, then there is a smooth map $\Psi : M \times \mathbb{R} \to N$ with $\Psi(p, t) = F_0(p)$ for $t \le 1/3$ and $\Psi(p, t) = F_1(p)$ for $t \ge 2/3$. Its restriction to $M \times [0, 1]$ is a homotopy from $F_0$ to $F_1$.
>
> *Source: not from lecture · filled in*

^lem-89-3

> [!proof]+ Proof
> Let $\Phi$ be a homotopy from $F_0$ to $F_1$, with smooth extension $\widetilde\Phi$ on $M \times (-\varepsilon, 1 + \varepsilon)$ (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]]), and $\beta$ as in Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]]. Put $\Psi(p, t) = \widetilde\Phi\big(p, \beta(t)\big)$. It is defined on all of $M \times \mathbb{R}$, since $\beta(t) \in [0, 1]$, and smooth, as the composite of $(p, t) \mapsto (p, \beta(t))$ and $\widetilde\Phi$ (Lemma [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]]). For $t \le 1/3$, $\Psi(p, t) = \widetilde\Phi(p, 0) = F_0(p)$; for $t \ge 2/3$, $\Psi(p, t) = \widetilde\Phi(p, 1) = F_1(p)$. Being defined and smooth on $M \times \mathbb{R}$, its restriction to $M \times [0, 1]$ is smooth in the sense of Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]].

^pf-89-3

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|Def. §89.1]], [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]], [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]]

> [!theorem] Proposition §89.4: Homotopy Is an Equivalence Relation
> The relation $\sim$ on the set of smooth maps $M \to N$ is an equivalence relation.
>
> *Source: Lecture 35 · filled in*

^prop-89-4

> [!proof]+ Proof
> *(Lecture 35 described the three properties: reflexivity by the constant homotopy, symmetry by $t \mapsto 1 - t$, and transitivity by stacking two homotopies, where the smooth gluing “takes a little work”. The gluing is filled in with Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-3|§89.3]].)* *Reflexive.* For a smooth $F : M \to N$, $\Phi(p, t) = F(p)$ is defined and smooth on $M \times \mathbb{R}$, and it is a homotopy from $F$ to $F$.
>
> *Symmetric.* If $\Phi$ is a homotopy from $F_0$ to $F_1$, with extension $\widetilde\Phi$ on $M \times (-\varepsilon, 1 + \varepsilon)$, then $(p, t) \mapsto \widetilde\Phi(p, 1 - t)$ is smooth on the same set and is a homotopy from $F_1$ to $F_0$.
>
> *Transitive.* Let $F_0 \sim F_1$ and $F_1 \sim F_2$, and let $\Psi_1, \Psi_2 : M \times \mathbb{R} \to N$ be as in Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-3|§89.3]], from $F_0$ to $F_1$ and from $F_1$ to $F_2$. Define
>
> $$
> \Psi(p, t) = \begin{cases} \Psi_1(p, 2t), & t \le 1/2, \\ \Psi_2(p, 2t - 1), & t \ge 1/2. \end{cases}
> $$
>
> For $t \in (5/12, 7/12)$ both $2t \ge 5/6 \ge 2/3$ and $2t - 1 \le 1/6 \le 1/3$, so both formulas give $F_1(p)$ there. Hence $\Psi$ is well defined, and smooth: on the open sets $M \times (-\infty, 7/12)$ and $M \times (5/12, \infty)$, which cover $M \times \mathbb{R}$, it agrees with the smooth maps $(p, t) \mapsto \Psi_1(p, 2t)$ and $(p, t) \mapsto \Psi_2(p, 2t - 1)$, and smoothness is local (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-3|§19.3]]). Finally $\Psi(p, 0) = \Psi_1(p, 0) = F_0(p)$ and $\Psi(p, 1) = \Psi_2(p, 1) = F_2(p)$, so $\Psi|_{M \times [0,1]}$ is a homotopy from $F_0$ to $F_2$.

^pf-89-4

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-3|§89.3]], [[§19 Smooth Functions and Smooth Maps#^def-19-3|Def. §19.3]]

> [!theorem] Theorem §89.5: Homotopic Maps Induce the Same Map on Cohomology
> If $F_0 \sim F_1 : M \to N$ (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]]), then for every $k$ the induced maps on de Rham cohomology (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) are equal:
>
> $$
> F_0^{\ast} = F_1^{\ast} : H^k(N) \longrightarrow H^k(M) .
> $$
>
> *Source: Lecture 35*
>
> *Lee: Proposition 17.10*

^thm-89-5

> [!proof]+ Proof
> *(The extension to an open interval is filled in.)* Let $\Phi$ be a homotopy from $F_0$ to $F_1$, and $\widetilde\Phi : M \times (-\varepsilon, 1 + \varepsilon) \to N$ a smooth extension (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]]). Let $[\eta] \in H^k(N)$, so $d\eta = 0$, and put $\omega = \widetilde\Phi^{\ast}\eta \in \Omega^k\big(M \times (-\varepsilon, 1 + \varepsilon)\big)$. Then $d\omega = \widetilde\Phi^{\ast}(d\eta) = 0$ by naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)), so Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1|§89.1]] applies, with $(a, b) = (-\varepsilon, 1 + \varepsilon)$ and the heights $0$ and $1$:
>
> $$
> [i_0^{\ast}\omega] = [i_1^{\ast}\omega] \in H^k(M) .
> $$
>
> By Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]](1), $i_0^{\ast}\omega = (\widetilde\Phi \circ i_0)^{\ast}\eta = F_0^{\ast}\eta$ and $i_1^{\ast}\omega = F_1^{\ast}\eta$. Hence $F_0^{\ast}[\eta] = [F_0^{\ast}\eta] = [F_1^{\ast}\eta] = F_1^{\ast}[\eta]$, for every $[\eta] \in H^k(N)$.

^pf-89-5

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|Def. §89.1]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1|§89.1]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]]

*Flows and cohomology.* A first consequence, announced in Lecture 34 with Cartan's formula ([[§87 Cartan's Magic Formula|§87]]), concerns the maps induced on de Rham cohomology (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) by the time-$t$ maps of a flow.

> [!theorem] Corollary §89.6: A Flow Acts Trivially on Cohomology
> Suppose $\mathbf{X}$ is complete, with flow $\varphi$. Fix $t \in \mathbb{R}$ and $k$. Then the map
>
> $$
> \varphi_t^{\ast} : H^k(M) \longrightarrow H^k(M)
> $$
>
> induced by the time-$t$ map $\varphi_t : M \to M$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) is the identity.
>
> *Source: Lecture 34 · filled in*
>
> *Lee: Ch. 17, Homotopy Invariance*

^cor-89-6

> [!remark]- Connections
> - Diffeomorphisms induce isomorphisms on cohomology: [[§82 De Rham Cohomology#^prop-82-2|Prop. §82.2]]; the corollary says more for the time-$t$ map of a complete field, which is homotopic to the identity through the $\varphi_s$.
> - A complete field: [[§70 Complete Vector Fields|§70]].

> [!proof]+ Proof
> *(Lecture 34 stated this and announced the proof, by Cartan's formula and an integral involving $\iota_\mathbf{X}$, for the next lecture. Lecture 35 proved the general statement, Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], in that way; the deduction from it is filled in.)* Since $\mathbf{X}$ is complete, its flow $\varphi : \mathbb{R} \times M \to M$ is smooth (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]). Let
>
> $$
> \Phi : M \times \mathbb{R} \to M , \qquad \Phi(p, s) = \varphi_{st}(p) ,
> $$
>
> the composite of the smooth map $(p, s) \mapsto (st, p)$ with $\varphi$. Then $\Phi(p, 0) = \varphi_0(p) = p$ and $\Phi(p, 1) = \varphi_t(p)$, so the restriction of $\Phi$ to $M \times [0, 1]$ is a homotopy from $\mathrm{id}_M$ to $\varphi_t$ (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]]). By Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], $\varphi_t^{\ast} = (\mathrm{id}_M)^{\ast}$ on $H^k(M)$, and $(\mathrm{id}_M)^{\ast}$ is the identity.

^pf-89-6

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|Def. §89.2]]

*What this is saying.* Not just that $\varphi_t^{\ast}$ is invertible on cohomology (which holds for any diffeomorphism), but that it is the identity. If $\alpha \in \Omega^k(M)$ with $d\alpha = 0$, so that $[\alpha] \in H^k(M)$, then there exists $\eta \in \Omega^{k-1}(M)$ such that

$$
\varphi_t^{\ast}\alpha - \alpha = d\eta \qquad \Longleftrightarrow \qquad [\varphi_t^{\ast}\alpha] = [\alpha] .
$$

At the level of forms, $\varphi_t^{\ast}\alpha - \alpha$ is exact, so its class is zero. Any $(k-1)$-form $\eta$ with this property will do, and the proof has to produce one. Lecture 34 presented this as the beginning of the homotopy invariance of de Rham cohomology (Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]]): the time-$t$ map depends smoothly on $t$, and as $t$ changes back to $0$ it is deformed continuously, through the maps $\varphi_s$, to $\varphi_0 = \mathrm{id}_M$, which induces the identity on cohomology (in fact on forms). Because $\varphi_t$ can be connected smoothly to the identity, it also induces the identity in cohomology.

> [!definition] Definition §89.3: Homotopy Type
> Two manifolds $M$ and $N$ **have the same homotopy type**, or are **homotopy equivalent**, if there are smooth maps $F : M \to N$ and $G : N \to M$ with
>
> $$
> G \circ F \sim \mathrm{id}_M, \qquad F \circ G \sim \mathrm{id}_N .
> $$
>
> Such $F$ and $G$ are **homotopy inverses** of each other.
>
> *Source: Lecture 35*
>
> *Lee: Appendix A, Homotopy and the Fundamental Group*

^def-89-3

Homotopy inverses need not be inverse maps: if $G \circ F = \mathrm{id}_M$ and $F \circ G = \mathrm{id}_N$, then $F$ is a diffeomorphism (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-4|§19.4]]), a much stronger condition. Diffeomorphic manifolds have the same homotopy type, with the constant homotopies.

> [!remark] Remark: Smooth and Continuous Homotopies
> The same definitions can be made with continuous maps in place of smooth ones and homeomorphisms in place of diffeomorphisms, and for manifolds nothing changes: by Whitney approximation, every continuous map between manifolds is homotopic to a smooth one, and continuously homotopic smooth maps are smoothly homotopic (Lee, Theorems 6.26 and 6.29). Topology (MATH 592) works with continuous homotopies because it studies much more general spaces, such as CW complexes, on which nothing is smooth. Here the spaces are the nicest possible ones, and the gain is geometric: the invariants are computed with differential forms, which carry geometric information of their own.
>
> *Source: Lecture 35 · question in class*

^rem-89-1

> [!definition] Definition §89.4: Contractible Manifold
> A manifold $M$ is **contractible** if it has the same homotopy type as a point (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-3|§89.3]]).
>
> *Source: Lecture 35*
>
> *Lee: Ch. 17, Computations Using Homotopy Invariance*

^def-89-4

> [!theorem] Lemma §89.7: Contractible Means the Identity Is Homotopic to a Constant
> A nonempty manifold $M$ is contractible if and only if $\mathrm{id}_M$ is homotopic to a constant map $c_q : M \to M$, $c_q(p) = q$, for some $q \in M$.
>
> *Source: Lecture 35 · filled in*

^lem-89-7

> [!proof]+ Proof
> *(The lecture used this in the next example; filled in.)* Let $P = \{\ast\}$ be a point; every map $M \to P$ is the constant map, and it is smooth. *If $M$ is contractible,* let $F : M \to P$ and $G : P \to M$ be homotopy inverses, and $q = G(\ast)$. Then $G \circ F = c_q$, and $G \circ F \sim \mathrm{id}_M$. *Conversely,* if $\mathrm{id}_M \sim c_q$, let $F : M \to P$ be the constant map and $G : P \to M$, $G(\ast) = q$. Then $F \circ G = \mathrm{id}_P$, so $F \circ G \sim \mathrm{id}_P$ (Proposition [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-4|§89.4]]), and $G \circ F = c_q \sim \mathrm{id}_M$ by assumption and symmetry.

^pf-89-7

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-4|§89.4]]

> [!example] Example §89.1: The Ball Is Contractible
> For $R > 0$, the open ball $B_R = \{ x \in \mathbb{R}^m : |x| < R \}$ is contractible, and so is $\mathbb{R}^m$. In particular the dimension is not a homotopy invariant: $B_R$, $\mathbb{R}^m$ and a point have the same homotopy type for every $m \ge 0$.
>
> *Source: Lecture 35*

^ex-89-1

> [!proof]+ Working out the example
> *(Lecture 35: the maps and the homotopy $t x$ are from the board; the extension past $t = 1$ is filled in.)* By Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-7|§89.7]] it suffices to show $\mathrm{id}_{B_R} \sim c_0$, the constant map to the origin. The lecture's homotopy is $\Phi(x, t) = t\, x$: at $t = 1$ it is the identity, at $t = 0$ the constant map, and for $t \in [0, 1]$ it maps $B_R$ into $B_R$, since $|t x| \le |x| < R$. For Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]] it must extend to $t \in (-\varepsilon, 1 + \varepsilon)$, and $t x$ leaves $B_R$ for $t > 1$ and $|x|$ close to $R$. So take instead $\Phi(x, t) = \beta(t)\, x$, with $\beta$ from Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]], defined and smooth on $B_R \times \mathbb{R}$, with $|\beta(t) x| \le |x| < R$ since $0 \le \beta \le 1$. It equals $c_0$ at $t = 0$ and $\mathrm{id}$ at $t = 1$, so $c_0 \sim \mathrm{id}_{B_R}$, and $\mathrm{id}_{B_R} \sim c_0$ by symmetry (Proposition [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-4|§89.4]]). On $\mathbb{R}^m$ the homotopy $t x$ itself is defined for all $t \in \mathbb{R}$.

^pf-ex-89-1

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-7|§89.7]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|Def. §89.1]], [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]], [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-4|§89.4]]

> [!example] Example §89.2: Punctured Space and the Sphere
> For $m \ge 1$, $\mathbb{R}^m \setminus \{0\}$ has the same homotopy type as the sphere $S^{m-1}$, with the homotopy inverses
>
> $$
> F : \mathbb{R}^m \setminus \{0\} \to S^{m-1}, \quad F(x) = \frac{x}{|x|}, \qquad G : S^{m-1} \hookrightarrow \mathbb{R}^m \setminus \{0\} \text{ the inclusion} .
> $$
>
> *Source: Lecture 35*

^ex-89-2

> [!proof]+ Working out the example
> *(Lecture 35 stated the example, with $m = 2$ first, and indicated a scaling argument; filled in.)* $F$ is smooth, since $|x| = \sqrt{x \cdot x}$ is smooth and positive on $\mathbb{R}^m \setminus \{0\}$, and $G$ is smooth as the inclusion of a regular submanifold. $F \circ G = \mathrm{id}_{S^{m-1}}$, because $|x| = 1$ on the sphere. For the other composite, $G \circ F(x) = x/|x|$, put
>
> $$
> H(x, t) = \big(1 - \beta(t)\big)\, x + \beta(t)\, \frac{x}{|x|} = \Big( \big(1 - \beta(t)\big)\, |x| + \beta(t) \Big)\, \frac{x}{|x|}, \qquad x \neq 0,\ t \in \mathbb{R},
> $$
>
> with $\beta$ from Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]]. Since $0 \le \beta(t) \le 1$ and $|x| > 0$, the scalar factor is a convex combination of the positive numbers $|x|$ and $1$, hence positive, so $H$ takes values in $\mathbb{R}^m \setminus \{0\}$; it is smooth on $(\mathbb{R}^m \setminus \{0\}) \times \mathbb{R}$. At $t = 0$ it is the identity, at $t = 1$ it is $G \circ F$. So $\mathrm{id} \sim G \circ F$, and $G \circ F \sim \mathrm{id}$ by symmetry. (The straight-line formula $(1 - t)\, x + t\, x/|x|$ works for $t \in [0, 1]$; for $t < 0$ and small $|x|$ its scalar factor becomes negative, which is why $t$ is replaced by $\beta(t)$.)

^pf-ex-89-2

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]]

![[m591-83-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* The two homotopies of Examples [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-1|§89.1]] and [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-2|§89.2]], with the smooth step $\beta$ of Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-2|§89.2]]: nothing moves until $t = 1/3$, and everything is in place after $t = 2/3$. Left: the disk shrinks to its centre, from the identity to the constant map. Right: every point of the punctured plane moves along its ray onto the unit circle; no point ever reaches the origin, so the homotopy stays in $\mathbb{R}^2 \setminus \{0\}$.

> [!theorem] Theorem §89.8: Cohomology Is a Homotopy Invariant
> If $M$ and $N$ have the same homotopy type, with homotopy inverses $F : M \to N$ and $G : N \to M$ (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-3|§89.3]]), then for every $k$
>
> $$
> F^{\ast} : H^k(N) \longrightarrow H^k(M)
> $$
>
> is a linear isomorphism, with inverse $G^{\ast}$. In particular $M$ and $N$ have the same Betti numbers (Definition [[§82 De Rham Cohomology#^def-82-4|§82.4]]).
>
> *Source: Lecture 35*
>
> *Lee: Theorem 17.11*

^thm-89-8

> [!proof]+ Proof
> *(Written out.)* Since $G \circ F \sim \mathrm{id}_M$ and $F \circ G \sim \mathrm{id}_N$, Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]] gives $(G \circ F)^{\ast} = (\mathrm{id}_M)^{\ast}$ and $(F \circ G)^{\ast} = (\mathrm{id}_N)^{\ast}$ on cohomology. By Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]], $(G \circ F)^{\ast} = F^{\ast} \circ G^{\ast}$, $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$ and $\mathrm{id}^{\ast} = \mathrm{id}$. Hence
>
> $$
> F^{\ast} \circ G^{\ast} = \mathrm{id}_{H^k(M)}, \qquad G^{\ast} \circ F^{\ast} = \mathrm{id}_{H^k(N)} ,
> $$
>
> so $F^{\ast}$ is a linear bijection with inverse $G^{\ast}$, and $b_k(M) = \dim H^k(M) = \dim H^k(N) = b_k(N)$.

^pf-89-8

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], [[§82 De Rham Cohomology#^prop-82-2|§82.2]]

> [!theorem] Corollary §89.9: Cohomology of a Contractible Manifold
> If $M$ is a contractible manifold, then $H^0(M) \cong \mathbb{R}$ and $H^k(M) = 0$ for $k \ge 1$.
>
> *Source: not from lecture · filled in*
>
> *Lee: Theorem 17.13*

^cor-89-9

> [!proof]+ Proof
> *(Not from lecture as a separate statement; it is the proof of the Poincaré lemma below, for any contractible $M$.)* By Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-8|§89.8]], $H^k(M) \cong H^k(P)$ for a point $P$. The point is a manifold of dimension $0$: its tangent space is $\{0\}$, so $\Lambda^k T^{\ast}_\ast P = 0$ for $k \ge 1$ (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]), hence $\Omega^k(P) = 0$ and $H^k(P) = 0$ for $k \ge 1$. And $H^0(P) \cong \mathbb{R}$, since $P$ is connected and $b_0$ is the number of connected components (Proposition [[§82 De Rham Cohomology#^prop-82-3|§82.3]]).

^pf-89-9

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-8|§89.8]], [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§82 De Rham Cohomology#^prop-82-3|§82.3]]

> [!theorem] Corollary §89.10: The Poincaré Lemma
> Let $B \subseteq \mathbb{R}^m$ be an open ball. Then $H^0(B) \cong \mathbb{R}$ and $H^k(B) = 0$ for $k \ge 1$: on a ball, every closed $k$-form with $k \ge 1$ is exact. The same holds on $\mathbb{R}^m$.
>
> *Source: Lecture 35*
>
> *Lee: Theorem 17.14 (for star-shaped open sets)*

^cor-89-10

> [!remark]- Connections
> - The Poincaré lemma in MATH 452, stated for star-shaped domains: [[§39 Closed and Exact Forms#^prop-39-7|452 Prop. §39.7]], and the hub [[Poincaré Lemma]].
> - A closed form that is not exact, on a domain that is not contractible: [[§83 The First Cohomology of the Circle#^ex-83-2|Ex. §83.2]].

> [!proof]+ Proof
> *(Written out.)* A ball is contractible (Example [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-1|§89.1]]; a ball with any center is the image of $B_R$ under a translation, a diffeomorphism), and so is $\mathbb{R}^m$. Apply Corollary [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-9|§89.9]].

^pf-89-10

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-1|Ex. §89.1]], [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-9|§89.9]]

The lecture announced that the Poincaré lemma will be used in a later proof. So far it is used in Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-11|§89.11]]; [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]] needs a version with compact supports, which does not follow from it. Lee states it for star-shaped open sets, which are contractible by the same straight-line homotopy. MATH 452 stated it for star-shaped domains without proof; the proof here, through homotopy invariance, is one of two standard routes (the other integrates along the segments to the center with an explicit homotopy operator).

> [!example] Example §89.3: The Punctured Plane and the Circle
> $H^1(\mathbb{R}^2 \setminus \{0\}) \cong H^1(S^1) \cong \mathbb{R}$, and $H^k(\mathbb{R}^m \setminus \{0\}) \cong H^k(S^{m-1})$ for all $k$ and $m \ge 1$.
>
> *Source: not from lecture*

^ex-89-3

> [!proof]+ Working out the example
> By Example [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-2|§89.2]] and Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-8|§89.8]], $H^k(\mathbb{R}^m \setminus \{0\}) \cong H^k(S^{m-1})$, the isomorphism being the pullback by the inclusion $S^{m-1} \hookrightarrow \mathbb{R}^m \setminus \{0\}$. For $m = 2$ and $k = 1$, $H^1(S^1) \cong \mathbb{R}$ by Proposition [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]]. This explains Example [[§83 The First Cohomology of the Circle#^ex-83-2|§83.2]]: the angle form is closed and not exact on the punctured plane, and every closed one-form there is a multiple of it plus an exact form, because its class is determined by its integral around the unit circle.

^pf-ex-89-3

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^ex-89-2|Ex. §89.2]], [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-8|§89.8]], [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]], [[§83 The First Cohomology of the Circle#^ex-83-2|Ex. §83.2]]

## Assignment 10, Problem 4(b): Leaves of the Kernel of a Closed One-Form

*From Assignment 10, Problem 4(b) (submitted). Let $\alpha$ be a closed one-form on $M$ that vanishes nowhere, with kernel $\mathcal{K}$ (Definition [[§84 Contraction by Vector Fields#^def-84-2|§84.2]]); $\mathcal{K}$ is integrable, since $d\alpha = 0$ (Proposition [[§84 Contraction by Vector Fields#^prop-84-8|§84.8]]). Through every point there is a hypersurface tangent to $\mathcal{K}$, and it is unique near the point. The Poincaré lemma supplies a local primitive of $\alpha$, and the hypersurfaces are its level sets.*

> [!theorem] Lemma §89.11: A Closed One-Form Is Locally Exact
> Let $\alpha \in \Omega^1(M)$ be closed and $p \in M$. Then there are an open neighbourhood $U$ of $p$ and $f \in C^\infty(U)$ with $\alpha|_U = df$.
>
> *Source: Assignment 10, Problem 4(b) · submitted solution*
>
> *Lee: Corollary 11.50; Corollary 17.15*

^lem-89-11

> [!proof]+ Proof
> Choose a chart $(V, \psi)$ at $p$ and an open ball $B \subseteq \psi(V)$ centered at $\psi(p)$. Let $U = \psi^{-1}(B)$ and $\varphi = \psi|_U$, a diffeomorphism $U \to B$. Let $\beta = (\varphi^{-1})^{\ast}(\alpha|_U) \in \Omega^1(B)$. By the naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)), $d\beta = (\varphi^{-1})^{\ast}(d\alpha|_U) = 0$. By the Poincaré lemma (Corollary [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-10|§89.10]]) there is $g \in C^\infty(B)$ with $\beta = dg$. Let $f = g \circ \varphi$. Since $\varphi^{\ast} \circ (\varphi^{-1})^{\ast} = (\varphi^{-1} \circ \varphi)^{\ast} = \mathrm{id}$ (Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]]), using naturality again,
>
> $$
> \alpha|_U = \varphi^{\ast}\beta = \varphi^{\ast}(dg) = d(\varphi^{\ast} g) = d(g \circ \varphi) = df .
> $$

^pf-89-11

*Uses:* [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-10|§89.10]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]]

> [!theorem] Proposition §89.12: Hypersurfaces Tangent to the Kernel of a Closed One-Form
> Let $\alpha$ be a closed one-form on $M$ that vanishes nowhere, with kernel $\mathcal{K}$, and let $p \in M$.
>
> 1. There is a regular hypersurface $L_p \subseteq M$ (a regular submanifold of an open subset of $M$, of codimension $1$) with $p \in L_p$ and $T_xL_p = \mathcal{K}_x$ for every $x \in L_p$. If $\alpha = df$ on a neighbourhood $U$ of $p$, one can take $L_p = \{ x \in U : f(x) = f(p) \}$.
> 2. Any two such hypersurfaces agree in a neighbourhood of $p$.
>
> Here $T_xL_p$ is identified with its image in $T_xM$ under the differential of the inclusion.
>
> *Source: Assignment 10, Problem 4(b) · submitted solution*
>
> *Lee: Theorem 19.12 (Frobenius, for distributions of any rank)*

^prop-89-12

> [!remark]- Connections
> - The necessary condition for integral submanifolds, from Assignment 8, and an example where it fails: [[§59 Related Vector Fields#^cor-59-9|Cor. §59.9]], [[§59 Related Vector Fields#^ex-59-2|Ex. §59.2]]; the same example as a kernel: [[§84 Contraction by Vector Fields#^ex-84-2|Ex. §84.2]].

> [!proof]+ Proof
> *(One change from the submitted text, which passes to a chart in which $f$ is a coordinate: the level set of $f$ itself is used here, which needs no such chart.)* By Lemma [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-11|§89.11]] there are an open neighbourhood $U$ of $p$ and $f \in C^\infty(U)$ with $\alpha = df$ on $U$. Let $c = f(p)$.
>
> *(1) Existence.* Since $\alpha$ vanishes nowhere, $df_x = \alpha_x \neq 0$ for every $x \in U$, so $f : U \to \mathbb{R}$ is a submersion and $c$ is a regular value. By the regular value theorem (Theorem [[§38 The Regular Value Theorem for Manifolds#^thm-38-2|§38.2]]), $L_p = f^{-1}(c)$ is a regular submanifold of $U$ of codimension $1$, with $p \in L_p$, and for $x \in L_p$
>
> $$
> T_xL_p = \ker f_{\ast x} = \{ v \in T_xM : df_x(v) = 0 \} = \{ v \in T_xM : \alpha_x(v) = 0 \} = \mathcal{K}_x .
> $$
>
> *(2) Uniqueness: $f$ is constant on $L'$ near $p$.* Let $L' \subseteq M$ be a regular hypersurface with $p \in L'$ and $T_xL' = \mathcal{K}_x$ for all $x \in L'$, and $\iota : L' \hookrightarrow M$ the inclusion. $L' \cap U$ is an open subset of the $(m-1)$-manifold $L'$ containing $p$, so it contains a coordinate ball $A$ of $L'$ centered at $p$: $A$ is open in $L'$, connected, and $p \in A \subseteq U$. For $x \in A$ and $v \in T_xA = T_xL'$, by the chain rule,
>
> $$
> d(f \circ \iota|_A)_x(v) = df_x(v) = \alpha_x(v) = 0 ,
> $$
>
> since $v \in \mathcal{K}_x$. So $f|_A$ has vanishing differential on the connected manifold $A$, and $f \equiv f(p) = c$ on $A$ (Proposition [[§30 The Differential in Coordinates#^prop-30-11|§30.11]]). Hence $A \subseteq L_p$.
>
> *$A$ is open in $L_p$.* Let $j : A \to L_p$ be the inclusion. The inclusion $A \hookrightarrow U$ is smooth with image in the regular submanifold $L_p$, so $j$ is smooth (Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]](2)). Composed with the inclusion $L_p \hookrightarrow U$, $j$ gives the inclusion of $A$, whose differential is injective (Proposition [[§37 Regular Submanifolds#^prop-37-9|§37.9]]); hence $dj_x$ is injective for every $x \in A$. Since $\dim A = \dim L_p = m - 1$, each $dj_x$ is an isomorphism, so $j$ is a local diffeomorphism (Theorem [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]]), in particular an open map. Thus $A$ is open in $L_p$.
>
> *$L'$ and $L_p$ agree near $p$.* Both $L'$ and $L_p$ carry the subspace topology of $M$, and $A$ is open in each, so there are open sets $O_1, O_2 \subseteq M$ with $A = L' \cap O_1 = L_p \cap O_2$. Let $N = O_1 \cap O_2$, an open neighbourhood of $p$. Since $A \subseteq O_1$ and $A \subseteq O_2$,
>
> $$
> L' \cap N = (L' \cap O_1) \cap O_2 = A \cap O_2 = A , \qquad L_p \cap N = (L_p \cap O_2) \cap O_1 = A \cap O_1 = A .
> $$
>
> *Two arbitrary hypersurfaces.* If $L'$ and $L''$ both have the property, there are open neighbourhoods $N'$, $N''$ of $p$ with $L' \cap N' = L_p \cap N'$ and $L'' \cap N'' = L_p \cap N''$, and then $L'$ and $L''$ agree on $N' \cap N''$.

^pf-89-12

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-11|§89.11]], [[§38 The Regular Value Theorem for Manifolds#^thm-38-2|§38.2]], [[§30 The Differential in Coordinates#^prop-30-11|§30.11]], [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§37 Regular Submanifolds#^prop-37-9|§37.9]], [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]]

![[m591-87-1.svg]]

*(Not from the assignment; figure added.)* Proposition [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-12|§89.12]]: near $p$ the closed form $\alpha$ is $df$, the hypersurface $L_p$ (blue) is the level set of $f$ through $p$, and its tangent space at each point is the kernel of $\alpha$ (orange, at $p$). The other level sets (grey) are the hypersurfaces through nearby points.

> [!remark] Remark: Foliations
> The kernel $\mathcal{K} \subseteq TM$ is a subbundle, and the integrability condition extends to subbundles of $TM$ of any rank; it is known as the Frobenius condition. When it holds, for every $p \in M$ there is a unique maximal, connected, immersed submanifold $L_p$ containing $p$ with $T_q(L_p) = \mathcal{K}_q$ at each of its points $q$. The $L_p$ partition $M$. This structure is called a *foliation* of $M$, and the $L_p$ are its *leaves*.
>
> *Source: Assignment 10, Problem 4 · stated, not proved*
>
> *Lee: Theorem 19.12; Theorem 19.21 (global Frobenius theorem)*

^rem-89-2
