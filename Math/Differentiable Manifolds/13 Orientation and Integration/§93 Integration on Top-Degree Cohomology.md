---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 93
tags: [differentiable-manifolds, math591]
---
← [[§92 Orientation-Preserving Maps]] · ↑ [[· 13 Orientation and Integration]] · [[§94 Injectivity of the Integral on Top-Degree Cohomology]] →

*Stage: forms — A special case of Stokes' theorem, $\int_M d\eta = 0$ for compactly supported $\eta$, reduces to the fundamental theorem of calculus; so integration is a well-defined linear map on $H^m$ of a compact oriented manifold, and it is onto.*

*(Lecture 37.)* Degree theory begins with a special case of Stokes' theorem. The full theorem, which Lecture 37 announced for a later lecture, is for manifolds with boundary, and has a boundary term on the right-hand side; here there is no boundary, and the right-hand side is zero. The proof reduces to one variable:

> [!theorem] Lemma §93.1: A Compactly Supported Derivative Integrates to Zero
> If $f \in C^\infty_0(\mathbb{R})$, then $\displaystyle\int_\mathbb{R} f'(x)\, dx = 0$.
>
> *Source: Lecture 37*

^lem-93-1

> [!proof]+ Proof
> Choose $a < b$ with $\operatorname{supp} f \subseteq (a, b)$. Then $f'$ vanishes outside $[a, b]$, and by the fundamental theorem of calculus $\int_\mathbb{R} f' = \int_a^b f' = f(b) - f(a) = 0 - 0$.

^pf-93-1

![[m591-92-1.svg]]

*(Not from lecture; figure added.)* Lemma [[§93 Integration on Top-Degree Cohomology#^lem-93-1|§93.1]]: for $f \in C^\infty_0(\mathbb{R})$ (orange), choose $a < b$ outside the support; the positive area of $f'$ (red, where $f$ increases) and its negative area (blue, where $f$ decreases) cancel.

The second ingredient is the exterior derivative of an $(m-1)$-form on $\mathbb{R}^m$, written with signs; the same computation returns in Stokes' theorem.

> [!theorem] Lemma §93.2: The Exterior Derivative of an $(m-1)$-Form
> Let $U \subseteq \mathbb{R}^m$ be open. Every $\alpha \in \Omega^{m-1}(U)$ can be written uniquely as
>
> $$
> \alpha = \sum_{j=1}^m (-1)^{j+1} f_j\; dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m , \qquad f_j \in C^\infty(U) ,
> $$
>
> and then
>
> $$
> d\alpha = \Big( \sum_{j=1}^m \frac{\partial f_j}{\partial x^j} \Big)\, dx^1 \wedge \cdots \wedge dx^m .
> $$
>
> If $\alpha$ has compact support, so do the $f_j$.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Theorem 16.11 (proof)*

^lem-93-2

> [!proof]+ Proof
> *(The count of the signs is filled in.)* The $m$ forms $dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$ are the forms $dx^A$ with $|A| = m - 1$, a basis of $\Lambda^{m-1}$ at every point (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]); so $\alpha$ has unique smooth coefficients (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]), and $(-1)^{j+1} f_j$ is the coefficient of the $j$-th one, which vanishes where $\alpha$ does. By Definition [[§81 The Exterior Derivative#^def-81-2|§81.2]],
>
> $$
> d\alpha = \sum_{j=1}^m (-1)^{j+1} \sum_{k=1}^m \frac{\partial f_j}{\partial x^k}\; dx^k \wedge dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m .
> $$
>
> For $k \neq j$, $dx^k$ already occurs among the remaining factors, maybe not next to the new one, and the product is $0$ (Lemma [[§81 The Exterior Derivative#^lem-81-2|§81.2]]). Only $k = j$ survives, the factor that is missing. Moving $dx^j$ to its place past $dx^1, \ldots, dx^{j-1}$ takes $j - 1$ exchanges, so $dx^j \wedge dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m = (-1)^{j-1}\, dx^1 \wedge \cdots \wedge dx^m$ (Lemma [[§81 The Exterior Derivative#^lem-81-2|§81.2]], with $j - 1$ elements of $A$ smaller than $j$). The sign $(-1)^{j-1}$ cancels the sign $(-1)^{j+1}$ put in.

^pf-93-2

*Uses:* [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]], [[§81 The Exterior Derivative#^def-81-2|Def. §81.2]], [[§81 The Exterior Derivative#^lem-81-2|§81.2]]

> [!theorem] Proposition §93.3: The Integral of an Exact Form Vanishes
> Let $M$ be an oriented $m$-manifold and $\eta \in \Omega^{m-1}_0(M)$. Then
>
> $$
> \int_M d\eta = 0 .
> $$
>
> *Source: Lecture 37*
>
> *Lee: Theorem 16.11 (with $\partial M = \varnothing$); Corollary 16.13 (compact $M$)*

^prop-93-3

> [!remark]- Connections
> - Stokes' theorem of Calculus III, where a boundary term appears: [[§73 Stokes' Theorem in Calculus III|§73]]; the generalized Stokes theorem of MATH 452: [[§40 The Generalized Stokes' Theorem#^thm-40-1|452 §40]].

> [!proof]+ Proof
> *(The details marked are filled in.)* *Step 1: reduction to $M \subseteq \mathbb{R}^m$ open.* Let $(U_i, \varphi_i)$, $i \in I$, be a finite cover of $\operatorname{supp}\eta$ by positive charts and $(\chi_i)$ a subordinate partition of unity. Localize $\eta$ itself, not $d\eta$:
>
> $$
> \eta = \sum_i \chi_i\,\eta \qquad\Longrightarrow\qquad d\eta = \sum_i d(\chi_i\,\eta) ,
> $$
>
> since $\sum_i \chi_i = 1$ on $\operatorname{supp}\eta$, and $d$ is linear and the sum finite. *(Filled in.)* For fixed choices the sum of Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-5|§90.5]] is linear in the form (Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-2|§90.2]]), so $\int_M$ is linear by Proposition [[§90 Integration of Forms on Oriented Manifolds#^prop-90-5|§90.5]]. Each $d(\chi_i\eta)$ is supported in the compact set $\operatorname{supp}(\chi_i\eta) \subseteq U_i$, so it may be integrated with the single chart $\varphi_i$ (Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-5|§90.5]] with a one-element cover). Hence
>
> $$
> \int_M d\eta = \sum_i \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast} d(\chi_i\,\eta) = \sum_i \int_{W_i} d\alpha_i , \qquad W_i = \varphi_i(U_i), \quad \alpha_i = \big(\varphi_i^{-1}\big)^{\ast}(\chi_i\,\eta) ,
> $$
>
> because $d$ and the pullback commute (Theorem [[§81 The Exterior Derivative#^thm-81-8|§81.8]](4)). This is the point of localizing $\eta$: $d$ is applied to $\chi_i\eta$ as a whole, so no product rule and no second term appear. Now $\alpha_i$ is a smooth, compactly supported $(m-1)$-form on $W_i$; extended by zero outside $W_i$, it is a form in $\Omega^{m-1}_0(\mathbb{R}^m)$ with the same integral of $d\alpha_i$. So it suffices to show:
>
> $$
> \alpha \in \Omega^{m-1}_0(\mathbb{R}^m) \quad\Longrightarrow\quad \int_{\mathbb{R}^m} d\alpha = 0 .
> $$
>
> *Step 2: in coordinates.* Write $\alpha$ as in Lemma [[§93 Integration on Top-Degree Cohomology#^lem-93-2|§93.2]], with $f_j \in C^\infty_0(\mathbb{R}^m)$; then
>
> $$
> d\alpha = \Big( \sum_{j=1}^m \frac{\partial f_j}{\partial x^j} \Big)\, dx^1 \wedge \cdots \wedge dx^m ,
> $$
>
> and it suffices to show, for every $j$,
>
> $$
> \int_{\mathbb{R}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \wedge \cdots \wedge dx^m = 0 .
> $$
>
> *Step 3: Fubini.* By Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-2|§90.2]] (the identity chart is positive) the left side is the ordinary integral $\int_{\mathbb{R}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \cdots dx^m$, with no wedges. Do the $x^j$-integration first (Fubini):
>
> $$
> \int_{\mathbb{R}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \cdots dx^m = \int_{\mathbb{R}^{m-1}} \Big( \int_\mathbb{R} \frac{\partial f_j}{\partial x^j}\, dx^j \Big)\, dx^1 \cdots \widehat{dx^j} \cdots dx^m = 0 ,
> $$
>
> since for fixed values of the other coordinates, $x^j \mapsto f_j(x)$ is in $C^\infty_0(\mathbb{R})$, and the inner integral is $0$ by Lemma [[§93 Integration on Top-Degree Cohomology#^lem-93-1|§93.1]]. Summing over $j$, $\int_{\mathbb{R}^m} d\alpha = 0$.

^pf-93-3

*Uses:* [[§90 Integration of Forms on Oriented Manifolds#^def-90-5|Def. §90.5]], [[§90 Integration of Forms on Oriented Manifolds#^def-90-2|Def. §90.2]], [[§90 Integration of Forms on Oriented Manifolds#^prop-90-5|§90.5]], [[§81 The Exterior Derivative#^thm-81-8|§81.8]], [[§93 Integration on Top-Degree Cohomology#^lem-93-2|§93.2]], [[§93 Integration on Top-Degree Cohomology#^lem-93-1|§93.1]]

In Stokes' theorem the integral will be over a region with boundary, not over all of $\mathbb{R}^m$, and the same computation leaves a boundary term.

> [!theorem] Corollary §93.4: Integration on Top-Degree Cohomology
> Let $M$ be compact and oriented, of dimension $m$. Then
>
> $$
> \int_M : H^m(M) \longrightarrow \mathbb{R}, \qquad [\omega] \longmapsto \int_M \omega ,
> $$
>
> is well defined and linear.
>
> *Source: Lecture 37*
>
> *Lee: Corollary 16.13*

^cor-93-4

> [!proof]+ Proof
> Every form on the compact manifold $M$ has compact support, and every $m$-form is closed (Lemma [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]]), so $H^m(M) = \Omega^m(M)/B^m(M)$. If $[\omega] = [\omega']$, the two forms are *cohomologous*: there is $\eta \in \Omega^{m-1}(M)$ with $\omega - \omega' = d\eta$, and by Proposition [[§93 Integration on Top-Degree Cohomology#^prop-93-3|§93.3]], $\int_M \omega - \int_M \omega' = \int_M d\eta = 0$. So the integral depends only on the class, not on the representative. It is linear because $\int_M$ is linear on forms (proof of Proposition [[§93 Integration on Top-Degree Cohomology#^prop-93-3|§93.3]]).

^pf-93-4

*Uses:* [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]], [[§93 Integration on Top-Degree Cohomology#^prop-93-3|§93.3]]

*The theorem on top-degree cohomology.* If $M$ is compact, oriented and connected, this map is an isomorphism, so $b_m(M) = 1$ (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]], stated in Lecture 33). That $b_m(M) = b_0(M)$ is no coincidence: it is an instance of Poincaré duality. The proof shows that the map is onto and injective; surjectivity is easy.

> [!theorem] Proposition §93.5: The Integral on Top-Degree Cohomology Is Onto
> Let $M \neq \varnothing$ be compact and oriented, of dimension $m \ge 1$. Then there is $\omega \in \Omega^m(M)$ with $\int_M \omega > 0$, and $\int_M : H^m(M) \to \mathbb{R}$ is onto.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Proposition 16.6(c); Theorem 17.31*

^prop-93-5

> [!proof]+ Proof
> Take a positive chart $(U, \varphi = (x^1, \ldots, x^m))$ and a bump function: $\chi \in C^\infty(M)$ with $\chi \ge 0$, $\operatorname{supp}\chi \subseteq U$, and $\chi$ not identically zero (Corollary [[§56 Vector Fields#^cor-56-7|§56.7]]). Let $\omega = \chi\, dx^1 \wedge \cdots \wedge dx^m$, extended by zero outside $U$; it is smooth because $\operatorname{supp}\chi$ is closed in $M$ and contained in $U$. Computing with the single chart $\varphi$,
>
> $$
> \int_M \omega = \int_{\varphi(U)} (\chi \circ \varphi^{-1})\; dx^1 \cdots dx^m > 0 ,
> $$
>
> the integral of a continuous function that is $\ge 0$ and positive somewhere. So the linear map of Corollary [[§93 Integration on Top-Degree Cohomology#^cor-93-4|§93.4]] is not zero, and a nonzero linear map to the one-dimensional space $\mathbb{R}$ is onto: $\int_M \big[\tfrac{c}{\int_M \omega}\,\omega\big] = c$.

^pf-93-5

*Uses:* [[§56 Vector Fields#^cor-56-7|§56.7]], [[§93 Integration on Top-Degree Cohomology#^cor-93-4|§93.4]]

Such *bump forms* will be used again: in Lemma [[§94 Injectivity of the Integral on Top-Degree Cohomology#^lem-94-6|§94.6]] and in the proof of Theorem [[§95 The Degree of a Map#^thm-95-6|§95.6]].

**Transcription note (Lecture 37).** The handwritten notes write the positive chart as “$\varphi : U \to M$”; the chart goes from $U \subseteq M$ to $\varphi(U) \subseteq \mathbb{R}^m$ (its inverse is the parametrization). They also take $\eta \in \Omega^{m-1}_0(M)$ in the proof of Corollary [[§93 Integration on Top-Degree Cohomology#^cor-93-4|§93.4]]; on a compact $M$ every form has compact support, so $\Omega^{m-1}_0(M) = \Omega^{m-1}(M)$.

*Injectivity* is the hard part, which Lecture 37 postponed; the proof is delicate, and it is the next section ([[§94 Injectivity of the Integral on Top-Degree Cohomology|§94]]). It is an existence statement: if $\int_M \omega = 0$, there is $\eta \in \Omega^{m-1}(M)$ with $\omega = d\eta$. One has to solve $d\eta = \omega$ for the unknown $\eta$, with the sole assumption that the integral is zero.
