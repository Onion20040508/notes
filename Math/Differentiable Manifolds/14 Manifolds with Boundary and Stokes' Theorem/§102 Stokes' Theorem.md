---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 102
tags: [differentiable-manifolds, math591]
---
← [[§101 Orientation of Manifolds with Boundary]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]] · [[§103 Applications of Stokes' Theorem]] →

*Stage: Stokes — For a compactly supported $(m-1)$-form on an oriented manifold with boundary, $\int_M d\omega = \int_{\partial M} \omega$, the boundary carrying its boundary orientation. Partitions of unity reduce the theorem to the half-space, where Fubini and the fundamental theorem of calculus leave exactly one boundary term, and the sign $(-1)^m$ of the boundary orientation makes the two sides agree.*

*(Lecture 40, continued.)* The rule “outward-pointing vector first” for the boundary orientation is chosen so that the theorem below holds with no extra sign.

*Integration on manifolds with boundary* is defined just as before (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]]), with positive charts into $\mathbb{H}^m$ and partitions of unity. *(Filled in.)* For $V \subseteq \mathbb{H}^m$ open and $f$ smooth with compact support in $V$, $\int_V f\, dx^1 \wedge \cdots \wedge dx^m = \int_V f\, dx^1 \cdots dx^m$ is the ordinary integral over the subset $V$ of $\mathbb{R}^m$; the boundary $\partial\mathbb{H}^m$ has measure zero. The proof that the integral does not depend on the choices (Proposition [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]]) goes through, the change of variables formula being applied to the transition maps on $V \cap \operatorname{Int}\mathbb{H}^m$.

> [!theorem] Theorem §102.1: Stokes' Theorem
> Let $M$ be an oriented manifold with boundary of dimension $m \ge 2$, and give $\partial M$ the boundary orientation (Proposition [[§101 Orientation of Manifolds with Boundary#^prop-101-1|§101.1]]). Then for every $\omega \in \Omega^{m-1}_0(M)$,
>
> $$
> \boxed{\ \int_M d\omega = \int_{\partial M} \iota^{\ast}\omega\ }
> $$
>
> where $\iota : \partial M \hookrightarrow M$ is the inclusion. If $\partial M = \varnothing$, the right-hand side is $0$.
>
> *Source: Lecture 40*
>
> *Lee: Theorem 16.11*

^thm-102-1

The pullback $\iota^{\ast}$ on the right-hand side is usually not written: $\int_{\partial M} \omega$ means $\int_{\partial M} \iota^{\ast}\omega$. It has content: on the boundary, $\omega$ is evaluated only on vectors tangent to the boundary. The formula moves $d$ on one side to $\partial$ on the other, a duality between $d$ and $\partial$ (compare the remark after Proposition [[§99 Manifolds with Boundary#^prop-99-4|§99.4]]). All the classical theorems of vector calculus, the divergence theorem, Stokes' theorem of Calculus III (Theorem [[§73 Stokes' Theorem in Calculus III#^thm-73-2|§73.2]]) and Green's theorem, are special cases.

> [!proof]+ Proof
> *(The reduction to the half-space, which the lecture only recalled, is filled in.)*
>
> *No boundary.* If $\partial M = \varnothing$, this is Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], proved in Lecture 37.
>
> *Reduction to the half-space.* As in that proof, partitions of unity reduce the theorem to the case $M = \mathbb{H}^m$. Cover the compact set $\operatorname{supp}\omega$ by finitely many positive charts $(U_\alpha, \varphi_\alpha)$ (they exist, Corollary [[§101 Orientation of Manifolds with Boundary#^cor-101-3|§101.3]]), and let $(\chi_\alpha)$ be a subordinate partition of unity of their union. Then $\omega = \sum_\alpha \chi_\alpha\omega$, each $\chi_\alpha\omega$ is compactly supported in $U_\alpha$ (extended by zero, Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]), and $d\omega = \sum_\alpha d(\chi_\alpha\omega)$. Both sides of the theorem are linear in $\omega$, so it suffices to prove it for $\omega$ with compact support in the domain of one positive chart $(U, \varphi)$. Let $\theta = (\varphi^{-1})^{\ast}\omega$, extended by zero to a compactly supported form on $\mathbb{H}^m$. Since $d$ commutes with pullbacks (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]]) and $\varphi$ is orientation preserving,
>
> $$
> \int_M d\omega = \int_U d\omega = \int_{\mathbb{H}^m} d\theta ,
> $$
>
> and since $\varphi|_{U \cap \partial M}$ is orientation preserving for the boundary orientations (Corollary [[§101 Orientation of Manifolds with Boundary#^cor-101-3|§101.3]](1)) and $\iota^{\ast}$ commutes with the pullback by $\varphi$,
>
> $$
> \int_{\partial M} \iota^{\ast}\omega = \int_{\partial\mathbb{H}^m} \iota^{\ast}\theta
> $$
>
> (Theorem [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]], Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]]). If $U$ does not meet $\partial M$, then $\theta$ has compact support in $\operatorname{Int}\mathbb{H}^m$, the right-hand side is $0$, and so is the left-hand side, by the case without boundary. So it remains to prove the theorem for $M = \mathbb{H}^m$.
>
> *The half-space.* The computation of Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]] is revisited. Write
>
> $$
> \omega = \sum_{j=1}^m (-1)^{j+1} f_j\; dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m , \qquad\text{so}\qquad d\omega = \Big( \sum_{j=1}^m \frac{\partial f_j}{\partial x^j} \Big) dx^1 \wedge \cdots \wedge dx^m ,
> $$
>
> with the $f_j$ smooth and compactly supported in $\mathbb{H}^m$; the signs were chosen so that $d\omega$ is a divergence times the volume form. The orientation is the standard one, so the integral of $g\, dx^1 \wedge \cdots \wedge dx^m$ is the ordinary integral of $g$ (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]]):
>
> $$
> \int_{\mathbb{H}^m} d\omega = \sum_{j=1}^m \int_{\mathbb{H}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \cdots dx^m ,
> $$
>
> ordinary integrals. As in the proof of Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], by Fubini's theorem the integral in the variable $x^j$ can be done first. Its bounds depend on $j$:
> - If $j < m$, the variable $x^j$ runs over all of $\mathbb{R}$, and $\displaystyle\int_{-\infty}^{\infty} \frac{\partial f_j}{\partial x^j}\, dx^j = 0$ by the fundamental theorem of calculus, $f_j$ being compactly supported (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-1|§94.1]]).
> - If $j = m$, the variable $x^m$ runs over $[0, \infty)$. This is where the boundary enters, and it is the key point of the proof. By the fundamental theorem of calculus, since $f_m(x', x^m) = 0$ for large $x^m$,
>
> $$
> \int_0^{\infty} \frac{\partial f_m}{\partial x^m}\, dx^m = -f_m(x^1, \ldots, x^{m-1}, 0) .
> $$
>
> So only the term $j = m$ survives, and
>
> $$
> \int_{\mathbb{H}^m} d\omega = -\int_{\mathbb{R}^{m-1}} f_m(x^1, \ldots, x^{m-1}, 0)\, dx^1 \cdots dx^{m-1} .
> $$
>
> *The other side.* Let $\iota : \mathbb{R}^{m-1} \hookrightarrow \mathbb{H}^m$, $x' \mapsto (x', 0)$. Pulling back means pushing forward the vectors $\partial/\partial x^j$ with $1 \le j \le m - 1$, and $\iota^{\ast} dx^m = 0$ because $x^m$ is constant ($= 0$) on the boundary. So every term containing $dx^m$ pulls back to $0$, and only the term $j = m$ survives:
>
> $$
> \iota^{\ast}\big( dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m \big) = \delta^j_m\, dx^1 \wedge \cdots \wedge dx^{m-1} , \qquad
> \iota^{\ast}\omega = (-1)^{m+1} f_m(x', 0)\, dx^1 \wedge \cdots \wedge dx^{m-1} .
> $$
>
> Split off one minus sign: $\iota^{\ast}\omega = -f_m(x', 0) \cdot (-1)^m dx^1 \wedge \cdots \wedge dx^{m-1}$, and $(-1)^m dx^1 \wedge \cdots \wedge dx^{m-1}$ is an orientation form for the boundary orientation (Lemma [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]]). So
>
> $$
> \int_{\partial\mathbb{H}^m} \iota^{\ast}\omega = -\int_{\mathbb{R}^{m-1}} f_m(x', 0)\, dx^1 \cdots dx^{m-1} = \int_{\mathbb{H}^m} d\omega .
> $$

^pf-102-1

*Uses:* [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], [[§101 Orientation of Manifolds with Boundary#^cor-101-3|§101.3]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]], [[§94 Integration on Top-Degree Cohomology#^lem-94-1|§94.1]], [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]]

> [!remark]- Connections
> - The same theorem for forms on $\mathbb{R}^n$ and its special cases in MATH 452: [[§40 The Generalized Stokes' Theorem#^thm-40-1|452 Thm. §40.1]].
> - The case $m = 2$ in $\mathbb{R}^3$ from Calculus III: Theorem [[§73 Stokes' Theorem in Calculus III#^thm-73-2|§73.2]]; the rule "outward vector first" there: Lemma [[§73 Stokes' Theorem in Calculus III#^lem-73-1|§73.1]].
> - The case $\partial M = \varnothing$: Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]].

The boundary orientation is made to fit this computation: the sign $(-1)^m$ of Lemma [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]] turns the sign $(-1)^{m+1}$ of the term $j = m$ into the minus sign left by the fundamental theorem of calculus.

![[m591-102-1.svg]]

*(Not from lecture; figure added.)* The half-space step of the proof of Theorem [[§102 Stokes' Theorem#^thm-102-1|§102.1]] for $m = 2$. Along a horizontal line (green) the $x^1$-integral of $\partial f_1/\partial x^1$ runs over all of $\mathbb{R}$, and $f_1$ vanishes at both ends. Along a vertical line (blue) the $x^2$-integral starts on the boundary, where $f_2$ need not vanish, and leaves $-f_2(x^1, 0)$. Integrating that over $x^1$ is the integral over $\partial\mathbb{H}^2$, with the sign absorbed by the boundary orientation.

> [!example] Example §102.1: Dimension One: The Fundamental Theorem of Calculus
> Theorem [[§102 Stokes' Theorem#^thm-102-1|§102.1]] is stated for $m \ge 2$. For $m = 1$, $M = [a, b]$ with the standard orientation and $f \in C^\infty([a, b])$, the boundary is $\{a, b\}$ with $b$ positive and $a$ negative (the paragraph on dimension $1$ in [[§101 Orientation of Manifolds with Boundary|§101]]), and with the integral over an oriented $0$-manifold defined as the signed sum of values, the same formula reads
>
> $$
> \int_{[a, b]} df = \int_a^b f'(x)\, dx = f(b) - f(a) .
> $$
>
> *Source: not from lecture*
>
> *Lee: Example 16.12*

^ex-102-1

**Transcription notes (Lecture 40, Stokes).** (1) Uribe first stated the theorem with $\omega$ of top degree and corrected himself: “$\omega$ should be a form of degree $m - 1$”. (2) The handwritten reduction reads “$d\omega = [\sum \chi_\alpha] d\omega$”; the partition of unity is applied to $\omega$ before differentiating, $\omega = \sum_\alpha \chi_\alpha\omega$ and $d\omega = \sum_\alpha d(\chi_\alpha\omega)$, so that each piece is supported in one chart. (3) The handwritten form reads $\omega = \sum_j (-1)^{j+1} dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$, without its coefficients $f_j$. (4) At $j = m$ the board first kept the derivative after integrating, $-\partial f^m/\partial x^m(x', 0)$; corrected in class after a student's question, it is $-f_m(x', 0)$.
