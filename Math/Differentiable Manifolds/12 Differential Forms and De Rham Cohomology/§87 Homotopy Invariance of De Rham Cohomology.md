---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 87
tags: [differentiable-manifolds, math591]
---
← [[§86 Cartan's Magic Formula]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§88 Orientability]] →

*Stage: forms — The first application of Cartan's formula: the class of a closed form is the same on every slice of a product with an interval; homotopic maps induce the same map on cohomology; the homotopy type determines the Betti numbers, and the ball has the cohomology of a point.*

*(Lecture 35.)* This is the first application of Cartan's formula (Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]). It proves what [[§82 De Rham Cohomology|§82]] announced after Definition [[§82 De Rham Cohomology#^def-82-4|§82.4]]: the Betti numbers are homotopy invariants. Everything rests on one lemma, which the lecture called the main lemma.

> [!theorem] Lemma §87.1: The Class of a Closed Form Is the Same on Every Slice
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

^lem-87-1

> [!proof]+ Proof
> *(Lecture 35, in three steps; the analysis of the curves and of the integral is filled in.)* *$i_t^{\ast}\omega$ is closed.* By naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)), $d(i_t^{\ast}\omega) = i_t^{\ast}(d\omega) = i_t^{\ast}0 = 0$. So $[i_t^{\ast}\omega] \in H^k(M)$ is defined (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]). If $k = 0$, then $\iota_\mathbf{X}\omega = 0$ (Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]]), so $\eta = 0$ and the claim is $i_{t_1}^{\ast}\omega = i_{t_0}^{\ast}\omega$; the proof below covers this case too, with $\eta = 0$ throughout. Write $\omega_t = i_t^{\ast}\omega$.
>
> *The curves.* For each $p \in M$, $t \mapsto (\omega_t)_p$ is a curve in the vector space $\Lambda^k T_p^{\ast}M$, which does not depend on $t$. It is smooth, and smooth in $p$ as well: let $(U, (x^i))$ be a chart of $M$; then $(U \times (a, b), (x^i, t))$ is a chart of $M \times (a, b)$, and there $\omega = \sum_A f_A(x, t)\, dx^A + \sum_B g_B(x, t)\, dt \wedge dx^B$ with smooth coefficients. Since $t \circ i_s$ is constant, $i_s^{\ast}dt = 0$, and $i_s^{\ast}dx^a = dx^a$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-6|§80.6]](3)), so
>
> $$
> \omega_s = \sum_A f_A(x, s)\, dx^A \qquad \text{on } U .
> $$
>
> Write $\dot\omega_t$ for the derivative of the curve $s \mapsto (\omega_s)_p$ at $s = t$ (Definition [[§85 Lie Derivatives of Forms#^def-85-1|§85.1]]); in the chart its components are $\partial f_A/\partial t\,(x, t)$, smooth in $(x, t)$, so $\dot\omega_t$ is a smooth $k$-form on $M$. It is enough to show that $\dot\omega_t$ is exact for every $t$, with an explicit primitive.
>
> *1st: the derivative is a Lie derivative.* The flow of $\mathbf{X} = \partial/\partial t$ on $M \times (a, b)$ is the translation $\varphi_s(p, t) = (p, t + s)$, defined when $t + s \in (a, b)$: the curve $s \mapsto (p, t + s)$ is an integral curve of $\mathbf{X}$ (Definition [[§67 Integral Curves#^def-67-1|§67.1]]), and integral curves are unique (Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]). Since $\varphi_s \circ i_t = i_{t+s}$, Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]](1) gives
>
> $$
> \omega_{t+s} = i_{t+s}^{\ast}\omega = i_t^{\ast}\big( \varphi_s^{\ast}\omega \big) .
> $$
>
> At a point $p$, by Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]], the right-hand side is $(di_t)_p^{\ast}\big( (\varphi_s^{\ast}\omega)_{(p, t)} \big)$: the fixed linear map $(di_t)_p^{\ast} : \Lambda^k T_{(p,t)}^{\ast}(M \times (a, b)) \to \Lambda^k T_p^{\ast}M$ applied to the curve $s \mapsto (\varphi_s^{\ast}\omega)_{(p, t)}$. The derivative of the image of a curve under a linear map is the image of the derivative (Lemma [[§85 Lie Derivatives of Forms#^lem-85-1|§85.1]](2)), and the derivative of that curve at $s = 0$ is $(\mathcal{L}_\mathbf{X}\omega)_{(p, t)}$ (Definition [[§85 Lie Derivatives of Forms#^def-85-2|§85.2]]). Hence
>
> $$
> \dot\omega_t = i_t^{\ast}\big( \mathcal{L}_\mathbf{X}\omega \big) .
> $$
>
> *2nd: Cartan's formula.* By Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]] and $d\omega = 0$, $\mathcal{L}_\mathbf{X}\omega = d(\iota_\mathbf{X}\omega) + \iota_\mathbf{X}(d\omega) = d(\iota_\mathbf{X}\omega)$. With naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)),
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
> The coefficients are integrals over a compact interval of functions smooth in $(x, s)$, hence smooth in $x$, and their partial derivatives in $x$ may be taken under the integral sign (differentiation under the integral sign, from calculus). So $\eta$ is a smooth $(k-1)$-form, and, computing $d$ in the chart (Corollary [[§81 The Exterior Derivative#^cor-81-6|§81.6]]),
>
> $$
> d\eta = \int_{t_0}^{t_1} d\big( i_s^{\ast}(\iota_\mathbf{X}\omega) \big)\, ds = \int_{t_0}^{t_1} \dot\omega_s\, ds = \omega_{t_1} - \omega_{t_0} ,
> $$
>
> the last equality by the fundamental theorem of calculus, applied to each component $f_A(x, \cdot)$ of the curve $s \mapsto (\omega_s)_p$. So $\omega_{t_1} - \omega_{t_0} = d\eta$ is exact, and $[\omega_{t_1}] = [\omega_{t_0}]$ (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]).

^pf-87-1

*Uses:* [[§81 The Exterior Derivative#^thm-81-7|§81.7]], [[§82 De Rham Cohomology#^def-82-3|Def. §82.3]], [[§84 Contraction by Vector Fields#^def-84-1|Def. §84.1]], [[§80 Differential Forms on Manifolds#^prop-80-6|§80.6]], [[§85 Lie Derivatives of Forms#^def-85-1|Def. §85.1]], [[§67 Integral Curves#^def-67-1|Def. §67.1]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]], [[§81 The Exterior Derivative#^lem-81-4|§81.4]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§85 Lie Derivatives of Forms#^lem-85-1|§85.1]], [[§85 Lie Derivatives of Forms#^def-85-2|Def. §85.2]], [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§81 The Exterior Derivative#^cor-81-6|§81.6]]

![[m591-83-1.svg]]

*(Figure after the board.)* Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]]. The product $M \times (a, b)$ drawn as a cylinder, with $M$ the cross-section, drawn as on the board as a surface with a hole (the lemma has content when $H^k(M) \neq 0$); the inclusions $i_t$ put $M$ at the heights $t_0$ and $t_1$. Moving from one slice to the next is the flow of $\mathbf{X} = \partial/\partial t$, so the change of $i_t^{\ast}\omega$ is a Lie derivative, and for a closed $\omega$ it is exact by Cartan's formula. The forms $i_{t_0}^{\ast}\omega$ and $i_{t_1}^{\ast}\omega$ on $M$ differ, but their classes agree.

![[m591-83-a2.gif|600]]

*(Not from lecture; animation added, vault only.)* Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]] on the cylinder $S^1 \times (-1, 1)$. The closed one-form $\omega = d\theta + d(s \sin\theta)$, with $s$ the height, pulls back to the circle at height $s$ as $i_s^{\ast}\omega = (1 + s\cos\theta)\, d\theta$. As the slice moves, the coefficient (right) changes, but the area under it, the integral over the circle, stays $2\pi$: the forms differ by the exact form $d(s\sin\theta)$, and the class in $H^1(S^1) \cong \mathbb{R}$ is the same on every slice.

The form $\eta$ is called a *homotopy operator* applied to $\omega$: the contraction of $\omega$ with the direction of the interval, integrated along the interval. The same integral was announced at the end of [[§86 Cartan's Magic Formula|§86]] for Corollary [[§86 Cartan's Magic Formula#^cor-86-4|§86.4]].

> [!definition] Definition §87.1: Smooth Map on $M \times {[0, 1]}$
> Let $M$ and $N$ be manifolds. A map $\Phi : M \times [0, 1] \to N$ is **smooth** if it extends to a smooth map $\widetilde\Phi : M \times (-\varepsilon, 1 + \varepsilon) \to N$ for some $\varepsilon > 0$.
>
> *Source: Lecture 35*

^def-87-1

A closed interval appears here for the first time as the range of a coordinate, and $M \times [0, 1]$ is not a manifold in the sense of these notes (its points at the heights $0$ and $1$ have no neighbourhood homeomorphic to an open subset of $\mathbb{R}^{m+1}$). Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]] avoids manifolds with boundary by asking for an extension to an open interval.

> [!definition] Definition §87.2: Homotopy
> Two smooth maps $F_0, F_1 : M \to N$ are **homotopic**, written $F_0 \sim F_1$, if there is a smooth map $\Phi : M \times [0, 1] \to N$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]) with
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

^def-87-2

> [!remark]- Connections
> - The same notion for continuous maps in MATH 590: [[§28 Homotopy of Paths#^def-28-1|590 Def. §28.1]]; homotopy equivalence, homotopy type and contractible spaces: [[§35 Deformation Retracts and Homotopy Type#^def-35-2|590 Def. §35.2]], [[§35 Deformation Retracts and Homotopy Type#^def-35-3|590 Def. §35.3]], [[§35 Deformation Retracts and Homotopy Type#^def-35-4|590 Def. §35.4]].
> - There, homotopy-equivalent spaces have isomorphic fundamental groups: [[§35 Deformation Retracts and Homotopy Type#^thm-35-5|590 Thm. §35.5]]; here, isomorphic de Rham cohomology.

![[m591-83-2.svg]]

*(Figure after the board.)* Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]], with $M$ drawn as on the board as a surface with a hole: the two inclusions $i_0, i_1$ of $M$ at the bottom (orange) and the top (red) of $M \times [0, 1]$, the colours of the slices in the figure of Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]], the homotopy $\Phi$, and the two maps $F_0 = \Phi \circ i_0$ and $F_1 = \Phi \circ i_1$. The maps $\Phi \circ i_t$ for $0 < t < 1$ interpolate between $F_0$ and $F_1$.

To prove that $\sim$ is an equivalence relation, homotopies have to be glued smoothly. The tool is a smooth function that climbs from $0$ to $1$ and is constant near both ends.

> [!theorem] Lemma §87.2: A Smooth Step Function
> There is a smooth function $\beta : \mathbb{R} \to [0, 1]$ with $\beta(t) = 0$ for $t \le 1/3$ and $\beta(t) = 1$ for $t \ge 2/3$.
>
> *Source: not from lecture · filled in*
>
> *Lee: Lemma 2.21 (with $1 - h$)*

^lem-87-2

> [!proof]+ Proof
> *(Not from lecture; filled in.)* Let $h$ be the function of Lemma [[§56 Vector Fields#^lem-56-5|§56.5]], smooth, with $h > 0$ exactly on $(0, \infty)$. Put
>
> $$
> \beta(t) = \frac{h(t - 1/3)}{h(t - 1/3) + h(2/3 - t)} .
> $$
>
> The denominator is positive everywhere: for $t \le 1/3$ the second term is positive, for $t \ge 2/3$ the first is, and in between both are. So $\beta$ is smooth, as a quotient of smooth functions with nonvanishing denominator, and $0 \le \beta \le 1$ because both terms are nonnegative. For $t \le 1/3$ the numerator is $0$, so $\beta(t) = 0$; for $t \ge 2/3$ the second term of the denominator is $0$, so $\beta(t) = 1$.

^pf-87-2

*Uses:* [[§56 Vector Fields#^lem-56-5|§56.5]]

> [!theorem] Lemma §87.3: A Homotopy Can Be Made Constant Near Its Ends
> If $F_0 \sim F_1$, then there is a smooth map $\Psi : M \times \mathbb{R} \to N$ with $\Psi(p, t) = F_0(p)$ for $t \le 1/3$ and $\Psi(p, t) = F_1(p)$ for $t \ge 2/3$. Its restriction to $M \times [0, 1]$ is a homotopy from $F_0$ to $F_1$.
>
> *Source: not from lecture · filled in*

^lem-87-3

> [!proof]+ Proof
> *(Not from lecture; filled in.)* Let $\Phi$ be a homotopy from $F_0$ to $F_1$, with smooth extension $\widetilde\Phi$ on $M \times (-\varepsilon, 1 + \varepsilon)$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]), and $\beta$ as in Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]]. Put $\Psi(p, t) = \widetilde\Phi\big(p, \beta(t)\big)$. It is defined on all of $M \times \mathbb{R}$, since $\beta(t) \in [0, 1]$, and smooth, as the composite of $(p, t) \mapsto (p, \beta(t))$ and $\widetilde\Phi$ (Lemma [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]]). For $t \le 1/3$, $\Psi(p, t) = \widetilde\Phi(p, 0) = F_0(p)$; for $t \ge 2/3$, $\Psi(p, t) = \widetilde\Phi(p, 1) = F_1(p)$. Being defined and smooth on $M \times \mathbb{R}$, its restriction to $M \times [0, 1]$ is smooth in the sense of Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]].

^pf-87-3

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|Def. §87.1]], [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]], [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]]

> [!theorem] Proposition §87.4: Homotopy Is an Equivalence Relation
> The relation $\sim$ on the set of smooth maps $M \to N$ is an equivalence relation.
>
> *Source: Lecture 35 · filled in*

^prop-87-4

> [!proof]+ Proof
> *(Lecture 35 described the three properties: reflexivity by the constant homotopy, symmetry by $t \mapsto 1 - t$, and transitivity by stacking two homotopies, where the smooth gluing “takes a little work”. The gluing is filled in with Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-3|§87.3]].)* *Reflexive.* For a smooth $F : M \to N$, $\Phi(p, t) = F(p)$ is defined and smooth on $M \times \mathbb{R}$, and it is a homotopy from $F$ to $F$.
>
> *Symmetric.* If $\Phi$ is a homotopy from $F_0$ to $F_1$, with extension $\widetilde\Phi$ on $M \times (-\varepsilon, 1 + \varepsilon)$, then $(p, t) \mapsto \widetilde\Phi(p, 1 - t)$ is smooth on the same set and is a homotopy from $F_1$ to $F_0$.
>
> *Transitive.* Let $F_0 \sim F_1$ and $F_1 \sim F_2$, and let $\Psi_1, \Psi_2 : M \times \mathbb{R} \to N$ be as in Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-3|§87.3]], from $F_0$ to $F_1$ and from $F_1$ to $F_2$. Define
>
> $$
> \Psi(p, t) = \begin{cases} \Psi_1(p, 2t), & t \le 1/2, \\ \Psi_2(p, 2t - 1), & t \ge 1/2. \end{cases}
> $$
>
> For $t \in (5/12, 7/12)$ both $2t \ge 5/6 \ge 2/3$ and $2t - 1 \le 1/6 \le 1/3$, so both formulas give $F_1(p)$ there. Hence $\Psi$ is well defined, and smooth: on the open sets $M \times (-\infty, 7/12)$ and $M \times (5/12, \infty)$, which cover $M \times \mathbb{R}$, it agrees with the smooth maps $(p, t) \mapsto \Psi_1(p, 2t)$ and $(p, t) \mapsto \Psi_2(p, 2t - 1)$, and smoothness is local (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-3|§19.3]]). Finally $\Psi(p, 0) = \Psi_1(p, 0) = F_0(p)$ and $\Psi(p, 1) = \Psi_2(p, 1) = F_2(p)$, so $\Psi|_{M \times [0,1]}$ is a homotopy from $F_0$ to $F_2$.

^pf-87-4

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-3|§87.3]], [[§19 Smooth Functions and Smooth Maps#^def-19-3|Def. §19.3]]

> [!theorem] Theorem §87.5: Homotopic Maps Induce the Same Map on Cohomology
> If $F_0 \sim F_1 : M \to N$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]]), then for every $k$ the induced maps on de Rham cohomology (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) are equal:
>
> $$
> F_0^{\ast} = F_1^{\ast} : H^k(N) \longrightarrow H^k(M) .
> $$
>
> *Source: Lecture 35*
>
> *Lee: Proposition 17.10*

^thm-87-5

> [!proof]+ Proof
> *(Lecture 35; the extension to an open interval is filled in.)* Let $\Phi$ be a homotopy from $F_0$ to $F_1$, and $\widetilde\Phi : M \times (-\varepsilon, 1 + \varepsilon) \to N$ a smooth extension (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]). Let $[\eta] \in H^k(N)$, so $d\eta = 0$, and put $\omega = \widetilde\Phi^{\ast}\eta \in \Omega^k\big(M \times (-\varepsilon, 1 + \varepsilon)\big)$. Then $d\omega = \widetilde\Phi^{\ast}(d\eta) = 0$ by naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)), so Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]] applies, with $(a, b) = (-\varepsilon, 1 + \varepsilon)$ and the heights $0$ and $1$:
>
> $$
> [i_0^{\ast}\omega] = [i_1^{\ast}\omega] \in H^k(M) .
> $$
>
> By Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]](1), $i_0^{\ast}\omega = (\widetilde\Phi \circ i_0)^{\ast}\eta = F_0^{\ast}\eta$ and $i_1^{\ast}\omega = F_1^{\ast}\eta$. Hence $F_0^{\ast}[\eta] = [F_0^{\ast}\eta] = [F_1^{\ast}\eta] = F_1^{\ast}[\eta]$, for every $[\eta] \in H^k(N)$.

^pf-87-5

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|Def. §87.1]], [[§81 The Exterior Derivative#^thm-81-7|§81.7]], [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]], [[§81 The Exterior Derivative#^lem-81-4|§81.4]]

> [!definition] Definition §87.3: Homotopy Type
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

^def-87-3

Homotopy inverses need not be inverse maps: if $G \circ F = \mathrm{id}_M$ and $F \circ G = \mathrm{id}_N$, then $F$ is a diffeomorphism (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-4|§19.4]]), a much stronger condition. Diffeomorphic manifolds have the same homotopy type, with the constant homotopies.

> [!remark] Remark: Smooth and Continuous Homotopies
> The same definitions can be made with continuous maps in place of smooth ones and homeomorphisms in place of diffeomorphisms, and for manifolds nothing changes: by Whitney approximation, every continuous map between manifolds is homotopic to a smooth one, and continuously homotopic smooth maps are smoothly homotopic (Lee, Theorems 6.26 and 6.29). Topology (MATH 592) works with continuous homotopies because it studies much more general spaces, such as CW complexes, on which nothing is smooth. Here the spaces are the nicest possible ones, and the gain is geometric: the invariants are computed with differential forms, which carry geometric information of their own.
>
> *Source: Lecture 35 · question in class*

^rem-87-1

> [!definition] Definition §87.4: Contractible Manifold
> A manifold $M$ is **contractible** if it has the same homotopy type as a point (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-3|§87.3]]).
>
> *Source: Lecture 35*
>
> *Lee: Ch. 17, Computations Using Homotopy Invariance*

^def-87-4

> [!theorem] Lemma §87.6: Contractible Means the Identity Is Homotopic to a Constant
> A nonempty manifold $M$ is contractible if and only if $\mathrm{id}_M$ is homotopic to a constant map $c_q : M \to M$, $c_q(p) = q$, for some $q \in M$.
>
> *Source: Lecture 35 · filled in*

^lem-87-6

> [!proof]+ Proof
> *(The lecture used this in the next example; filled in.)* Let $P = \{\ast\}$ be a point; every map $M \to P$ is the constant map, and it is smooth. *If $M$ is contractible,* let $F : M \to P$ and $G : P \to M$ be homotopy inverses, and $q = G(\ast)$. Then $G \circ F = c_q$, and $G \circ F \sim \mathrm{id}_M$. *Conversely,* if $\mathrm{id}_M \sim c_q$, let $F : M \to P$ be the constant map and $G : P \to M$, $G(\ast) = q$. Then $F \circ G = \mathrm{id}_P$, so $F \circ G \sim \mathrm{id}_P$ (Proposition [[§87 Homotopy Invariance of De Rham Cohomology#^prop-87-4|§87.4]]), and $G \circ F = c_q \sim \mathrm{id}_M$ by assumption and symmetry.

^pf-87-6

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^prop-87-4|§87.4]]

> [!example] Example §87.1: The Ball Is Contractible
> For $R > 0$, the open ball $B_R = \{ x \in \mathbb{R}^m : |x| < R \}$ is contractible, and so is $\mathbb{R}^m$. In particular the dimension is not a homotopy invariant: $B_R$, $\mathbb{R}^m$ and a point have the same homotopy type for every $m \ge 0$.
>
> *Source: Lecture 35*

^ex-87-1

> [!proof]+ Working out the example
> *(Lecture 35: the maps and the homotopy $t x$ are from the board; the extension past $t = 1$ is filled in.)* By Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-6|§87.6]] it suffices to show $\mathrm{id}_{B_R} \sim c_0$, the constant map to the origin. The lecture's homotopy is $\Phi(x, t) = t\, x$: at $t = 1$ it is the identity, at $t = 0$ the constant map, and for $t \in [0, 1]$ it maps $B_R$ into $B_R$, since $|t x| \le |x| < R$. For Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]] it must extend to $t \in (-\varepsilon, 1 + \varepsilon)$, and $t x$ leaves $B_R$ for $t > 1$ and $|x|$ close to $R$. So take instead $\Phi(x, t) = \beta(t)\, x$, with $\beta$ from Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]], defined and smooth on $B_R \times \mathbb{R}$, with $|\beta(t) x| \le |x| < R$ since $0 \le \beta \le 1$. It equals $c_0$ at $t = 0$ and $\mathrm{id}$ at $t = 1$, so $c_0 \sim \mathrm{id}_{B_R}$, and $\mathrm{id}_{B_R} \sim c_0$ by symmetry (Proposition [[§87 Homotopy Invariance of De Rham Cohomology#^prop-87-4|§87.4]]). On $\mathbb{R}^m$ the homotopy $t x$ itself is defined for all $t \in \mathbb{R}$.

^pf-ex-87-1

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-6|§87.6]], [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|Def. §87.1]], [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]], [[§87 Homotopy Invariance of De Rham Cohomology#^prop-87-4|§87.4]]

> [!example] Example §87.2: Punctured Space and the Sphere
> For $m \ge 1$, $\mathbb{R}^m \setminus \{0\}$ has the same homotopy type as the sphere $S^{m-1}$, with the homotopy inverses
>
> $$
> F : \mathbb{R}^m \setminus \{0\} \to S^{m-1}, \quad F(x) = \frac{x}{|x|}, \qquad G : S^{m-1} \hookrightarrow \mathbb{R}^m \setminus \{0\} \text{ the inclusion} .
> $$
>
> *Source: Lecture 35*

^ex-87-2

> [!proof]+ Working out the example
> *(Lecture 35 stated the example, with $m = 2$ first, and indicated a scaling argument; filled in.)* $F$ is smooth, since $|x| = \sqrt{x \cdot x}$ is smooth and positive on $\mathbb{R}^m \setminus \{0\}$, and $G$ is smooth as the inclusion of a regular submanifold. $F \circ G = \mathrm{id}_{S^{m-1}}$, because $|x| = 1$ on the sphere. For the other composite, $G \circ F(x) = x/|x|$, put
>
> $$
> H(x, t) = \big(1 - \beta(t)\big)\, x + \beta(t)\, \frac{x}{|x|} = \Big( \big(1 - \beta(t)\big)\, |x| + \beta(t) \Big)\, \frac{x}{|x|}, \qquad x \neq 0,\ t \in \mathbb{R},
> $$
>
> with $\beta$ from Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]]. Since $0 \le \beta(t) \le 1$ and $|x| > 0$, the scalar factor is a convex combination of the positive numbers $|x|$ and $1$, hence positive, so $H$ takes values in $\mathbb{R}^m \setminus \{0\}$; it is smooth on $(\mathbb{R}^m \setminus \{0\}) \times \mathbb{R}$. At $t = 0$ it is the identity, at $t = 1$ it is $G \circ F$. So $\mathrm{id} \sim G \circ F$, and $G \circ F \sim \mathrm{id}$ by symmetry. (The straight-line formula $(1 - t)\, x + t\, x/|x|$ works for $t \in [0, 1]$; for $t < 0$ and small $|x|$ its scalar factor becomes negative, which is why $t$ is replaced by $\beta(t)$.)

^pf-ex-87-2

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]]

![[m591-83-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* The two homotopies of Examples [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-1|§87.1]] and [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-2|§87.2]], with the smooth step $\beta$ of Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-2|§87.2]]: nothing moves until $t = 1/3$, and everything is in place after $t = 2/3$. Left: the disk shrinks to its centre, from the identity to the constant map. Right: every point of the punctured plane moves along its ray onto the unit circle; no point ever reaches the origin, so the homotopy stays in $\mathbb{R}^2 \setminus \{0\}$.

> [!theorem] Theorem §87.7: Cohomology Is a Homotopy Invariant
> If $M$ and $N$ have the same homotopy type, with homotopy inverses $F : M \to N$ and $G : N \to M$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-3|§87.3]]), then for every $k$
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

^thm-87-7

> [!proof]+ Proof
> *(Lecture 35; written out.)* Since $G \circ F \sim \mathrm{id}_M$ and $F \circ G \sim \mathrm{id}_N$, Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-5|§87.5]] gives $(G \circ F)^{\ast} = (\mathrm{id}_M)^{\ast}$ and $(F \circ G)^{\ast} = (\mathrm{id}_N)^{\ast}$ on cohomology. By Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]], $(G \circ F)^{\ast} = F^{\ast} \circ G^{\ast}$, $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$ and $\mathrm{id}^{\ast} = \mathrm{id}$. Hence
>
> $$
> F^{\ast} \circ G^{\ast} = \mathrm{id}_{H^k(M)}, \qquad G^{\ast} \circ F^{\ast} = \mathrm{id}_{H^k(N)} ,
> $$
>
> so $F^{\ast}$ is a linear bijection with inverse $G^{\ast}$, and $b_k(M) = \dim H^k(M) = \dim H^k(N) = b_k(N)$.

^pf-87-7

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-5|§87.5]], [[§82 De Rham Cohomology#^prop-82-2|§82.2]]

> [!theorem] Corollary §87.8: Cohomology of a Contractible Manifold
> If $M$ is a contractible manifold, then $H^0(M) \cong \mathbb{R}$ and $H^k(M) = 0$ for $k \ge 1$.
>
> *Source: not from lecture · filled in*
>
> *Lee: Theorem 17.13*

^cor-87-8

> [!proof]+ Proof
> *(Not from lecture as a separate statement; it is the proof of the Poincaré lemma below, for any contractible $M$.)* By Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-7|§87.7]], $H^k(M) \cong H^k(P)$ for a point $P$. The point is a manifold of dimension $0$: its tangent space is $\{0\}$, so $\Lambda^k T^{\ast}_\ast P = 0$ for $k \ge 1$ (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]), hence $\Omega^k(P) = 0$ and $H^k(P) = 0$ for $k \ge 1$. And $H^0(P) \cong \mathbb{R}$, since $P$ is connected and $b_0$ is the number of connected components (Proposition [[§82 De Rham Cohomology#^prop-82-3|§82.3]]).

^pf-87-8

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-7|§87.7]], [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§82 De Rham Cohomology#^prop-82-3|§82.3]]

> [!theorem] Corollary §87.9: The Poincaré Lemma
> Let $B \subseteq \mathbb{R}^m$ be an open ball. Then $H^0(B) \cong \mathbb{R}$ and $H^k(B) = 0$ for $k \ge 1$: on a ball, every closed $k$-form with $k \ge 1$ is exact. The same holds on $\mathbb{R}^m$.
>
> *Source: Lecture 35*
>
> *Lee: Theorem 17.14 (for star-shaped open sets)*

^cor-87-9

> [!remark]- Connections
> - The Poincaré lemma in MATH 452, stated for star-shaped domains: [[§39 Closed and Exact Forms#^prop-39-7|452 Prop. §39.7]], and the hub [[Poincaré Lemma]].
> - A closed form that is not exact, on a domain that is not contractible: [[§83 The First Cohomology of the Circle#^ex-83-2|Ex. §83.2]].

> [!proof]+ Proof
> *(Lecture 35; written out.)* A ball is contractible (Example [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-1|§87.1]]; a ball with any center is the image of $B_R$ under a translation, a diffeomorphism), and so is $\mathbb{R}^m$. Apply Corollary [[§87 Homotopy Invariance of De Rham Cohomology#^cor-87-8|§87.8]].

^pf-87-9

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-1|Ex. §87.1]], [[§87 Homotopy Invariance of De Rham Cohomology#^cor-87-8|§87.8]]

The lecture announced that the Poincaré lemma will be used in a later proof. Lee states it for star-shaped open sets, which are contractible by the same straight-line homotopy. MATH 452 stated it for star-shaped domains without proof; the proof here, through homotopy invariance, is one of two standard routes (the other integrates along the segments to the center with an explicit homotopy operator).

> [!example] Example §87.3: The Punctured Plane and the Circle
> $H^1(\mathbb{R}^2 \setminus \{0\}) \cong H^1(S^1) \cong \mathbb{R}$, and $H^k(\mathbb{R}^m \setminus \{0\}) \cong H^k(S^{m-1})$ for all $k$ and $m \ge 1$.
>
> *Source: not from lecture*

^ex-87-3

> [!proof]+ Working out the example
> *(Not from lecture; filled in.)* By Example [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-2|§87.2]] and Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-7|§87.7]], $H^k(\mathbb{R}^m \setminus \{0\}) \cong H^k(S^{m-1})$, the isomorphism being the pullback by the inclusion $S^{m-1} \hookrightarrow \mathbb{R}^m \setminus \{0\}$. For $m = 2$ and $k = 1$, $H^1(S^1) \cong \mathbb{R}$ by Proposition [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]]. This explains Example [[§83 The First Cohomology of the Circle#^ex-83-2|§83.2]]: the angle form is closed and not exact on the punctured plane, and every closed one-form there is a multiple of it plus an exact form, because its class is determined by its integral around the unit circle.

^pf-ex-87-3

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-2|Ex. §87.2]], [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-7|§87.7]], [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]], [[§83 The First Cohomology of the Circle#^ex-83-2|Ex. §83.2]]
