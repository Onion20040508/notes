---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 94
tags: [differentiable-manifolds, math591]
---
← [[§93 Orientation-Preserving Maps]] · ↑ [[· 13 Orientation and Integration]] · [[§95 Injectivity of the Integral on Top-Degree Cohomology]] →

*Stage: forms — A special case of Stokes' theorem, $\int_M d\eta = 0$ for compactly supported $\eta$, reduces to the fundamental theorem of calculus; so integration is a well-defined linear map on $H^m$ of a compact oriented manifold, and it is onto.*

*(Lecture 37.)* Degree theory begins with a special case of Stokes' theorem. The full theorem, which Lecture 37 announced for a later lecture (it is Theorem [[§102 Stokes' Theorem#^thm-102-1|§102.1]], Lecture 40), is for manifolds with boundary, and has a boundary term on the right-hand side; here there is no boundary, and the right-hand side is zero. The proof reduces to one variable:

> [!theorem] Lemma §94.1: A Compactly Supported Derivative Integrates to Zero
> If $f \in C^\infty_0(\mathbb{R})$, then $\displaystyle\int_\mathbb{R} f'(x)\, dx = 0$.
>
> *Source: Lecture 37*

^lem-94-1

> [!proof]+ Proof
> Choose $a < b$ with $\operatorname{supp} f \subseteq (a, b)$. Then $f'$ vanishes outside $[a, b]$, and by the fundamental theorem of calculus $\int_\mathbb{R} f' = \int_a^b f' = f(b) - f(a) = 0 - 0$.

^pf-94-1

![[m591-92-1.svg]]

*(Not from lecture; figure added.)* Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-1|§94.1]]: for $f \in C^\infty_0(\mathbb{R})$ (orange), choose $a < b$ outside the support; the positive area of $f'$ (red, where $f$ increases) and its negative area (blue, where $f$ decreases) cancel.

The second ingredient is the exterior derivative of an $(m-1)$-form on $\mathbb{R}^m$, written with signs; the same computation returns in Stokes' theorem.

> [!theorem] Lemma §94.2: The Exterior Derivative of an $(m-1)$-Form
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

^lem-94-2

> [!proof]+ Proof
> *(The count of the signs is filled in.)* The $m$ forms $dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$ are the forms $dx^A$ with $|A| = m - 1$, a basis of $\Lambda^{m-1}$ at every point (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]); so $\alpha$ has unique smooth coefficients (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]), and $(-1)^{j+1} f_j$ is the coefficient of the $j$-th one, which vanishes where $\alpha$ does. By Definition [[§81 The Exterior Derivative#^def-81-2|§81.2]],
>
> $$
> d\alpha = \sum_{j=1}^m (-1)^{j+1} \sum_{k=1}^m \frac{\partial f_j}{\partial x^k}\; dx^k \wedge dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m .
> $$
>
> For $k \neq j$, $dx^k$ already occurs among the remaining factors, maybe not next to the new one, and the product is $0$ (Lemma [[§81 The Exterior Derivative#^lem-81-3|§81.3]]). Only $k = j$ survives, the factor that is missing. Moving $dx^j$ to its place past $dx^1, \ldots, dx^{j-1}$ takes $j - 1$ exchanges, so $dx^j \wedge dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m = (-1)^{j-1}\, dx^1 \wedge \cdots \wedge dx^m$ (Lemma [[§81 The Exterior Derivative#^lem-81-3|§81.3]], with $j - 1$ elements of $A$ smaller than $j$). The sign $(-1)^{j-1}$ cancels the sign $(-1)^{j+1}$ put in.

^pf-94-2

*Uses:* [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]], [[§81 The Exterior Derivative#^def-81-2|Def. §81.2]], [[§81 The Exterior Derivative#^lem-81-3|§81.3]]

> [!theorem] Lemma §94.3: The Integral Is Linear
> Let $M$ be an oriented $m$-manifold. Then $\int_M : \Omega^m_0(M) \to \mathbb{R}$ is linear: for $\omega, \omega' \in \Omega^m_0(M)$ and $a, b \in \mathbb{R}$,
>
> $$
> \int_M \big( a\,\omega + b\,\omega' \big) = a \int_M \omega + b \int_M \omega' .
> $$
>
> *Source: not from lecture · filled in*

^lem-94-3

> [!proof]+ Proof
> The form $a\,\omega + b\,\omega'$ vanishes outside $\operatorname{supp}\omega \cup \operatorname{supp}\omega'$, so its support lies in this compact set $K$, and $a\,\omega + b\,\omega' \in \Omega^m_0(M)$. Cover $K$ by finitely many positive charts $(U_i, \varphi_i)_{i \in I}$, and let $(\chi_i)_{i \in I}$ be a partition of unity of $\bigcup_i U_i$ subordinate to $\{U_i\}$ (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]). These choices are admissible in Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] for each of the three forms $\omega$, $\omega'$ and $a\,\omega + b\,\omega'$, since each support lies in $K$; by Proposition [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]], all three integrals may be computed with them. For each $i$, write $(\varphi_i^{-1})^{\ast}(\chi_i\,\omega) = f_i\, dx^1 \wedge \cdots \wedge dx^m$ and $(\varphi_i^{-1})^{\ast}(\chi_i\,\omega') = f_i'\, dx^1 \wedge \cdots \wedge dx^m$ on $\varphi_i(U_i)$. The pullback is linear (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](1)), so
>
> $$
> \big(\varphi_i^{-1}\big)^{\ast}\big(\chi_i\,(a\,\omega + b\,\omega')\big) = \big( a f_i + b f_i' \big)\, dx^1 \wedge \cdots \wedge dx^m ,
> $$
>
> and by Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]] and the linearity of the ordinary integral of continuous functions with compact support,
>
> $$
> \int_{\varphi_i(U_i)} \big( a f_i + b f_i' \big)\, dx^1 \cdots dx^m = a \int_{\varphi_i(U_i)} f_i\, dx^1 \cdots dx^m + b \int_{\varphi_i(U_i)} f_i'\, dx^1 \cdots dx^m .
> $$
>
> Summing over the finite set $I$ gives the claim.

^pf-94-3

*Uses:* [[§65 Partitions of Unity#^thm-65-7|§65.7]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]], [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]]

> [!theorem] Proposition §94.4: The Integral of an Exact Form Vanishes
> Let $M$ be an oriented $m$-manifold and $\eta \in \Omega^{m-1}_0(M)$. Then
>
> $$
> \int_M d\eta = 0 .
> $$
>
> *Source: Lecture 37*
>
> *Lee: Theorem 16.11 (with $\partial M = \varnothing$); Corollary 16.13 (compact $M$)*

^prop-94-4

> [!proof]+ Proof
> *(The details marked are filled in.)* *Step 1: reduction to $M \subseteq \mathbb{R}^m$ open.* Let $(U_i, \varphi_i)$, $i \in I$, be a finite cover of $\operatorname{supp}\eta$ by positive charts and $(\chi_i)$ a subordinate partition of unity. Localize $\eta$ itself, not $d\eta$:
>
> $$
> \eta = \sum_i \chi_i\,\eta \qquad\Longrightarrow\qquad d\eta = \sum_i d(\chi_i\,\eta) ,
> $$
>
> since $\sum_i \chi_i = 1$ on $\operatorname{supp}\eta$, and $d$ is linear and the sum finite. The integral is linear (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]]). Each $d(\chi_i\eta)$ is supported in the compact set $\operatorname{supp}(\chi_i\eta) \subseteq U_i$, so it may be integrated with the single chart $\varphi_i$ (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] with a one-element cover). Hence
>
> $$
> \int_M d\eta = \sum_i \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast} d(\chi_i\,\eta) = \sum_i \int_{W_i} d\alpha_i , \qquad W_i = \varphi_i(U_i), \quad \alpha_i = \big(\varphi_i^{-1}\big)^{\ast}(\chi_i\,\eta) ,
> $$
>
> because $d$ and the pullback commute (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)). This is the point of localizing $\eta$: $d$ is applied to $\chi_i\eta$ as a whole, so no product rule and no second term appear. Now $\alpha_i$ is a smooth, compactly supported $(m-1)$-form on $W_i$; extended by zero outside $W_i$, it is a form in $\Omega^{m-1}_0(\mathbb{R}^m)$ with the same integral of $d\alpha_i$. So it suffices to show:
>
> $$
> \alpha \in \Omega^{m-1}_0(\mathbb{R}^m) \quad\Longrightarrow\quad \int_{\mathbb{R}^m} d\alpha = 0 .
> $$
>
> *Step 2: in coordinates.* Write $\alpha$ as in Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]], with $f_j \in C^\infty_0(\mathbb{R}^m)$; then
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
> *Step 3: Fubini.* By Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]] (the identity chart is positive) the left side is the ordinary integral $\int_{\mathbb{R}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \cdots dx^m$, with no wedges. Do the $x^j$-integration first (Fubini):
>
> $$
> \int_{\mathbb{R}^m} \frac{\partial f_j}{\partial x^j}\, dx^1 \cdots dx^m = \int_{\mathbb{R}^{m-1}} \Big( \int_\mathbb{R} \frac{\partial f_j}{\partial x^j}\, dx^j \Big)\, dx^1 \cdots \widehat{dx^j} \cdots dx^m = 0 ,
> $$
>
> since for fixed values of the other coordinates, $x^j \mapsto f_j(x)$ is in $C^\infty_0(\mathbb{R})$, and the inner integral is $0$ by Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-1|§94.1]]. Summing over $j$, $\int_{\mathbb{R}^m} d\alpha = 0$.

^pf-94-4

*Uses:* [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]], [[§94 Integration on Top-Degree Cohomology#^lem-94-1|§94.1]]

> [!remark]- Connections
> - Stokes' theorem of Calculus III, where a boundary term appears: [[§73 Stokes' Theorem in Calculus III|§73]]; the generalized Stokes theorem of MATH 452: [[§40 The Generalized Stokes' Theorem#^thm-40-1|452 §40]].

In Stokes' theorem the integral will be over a region with boundary, not over all of $\mathbb{R}^m$, and the same computation leaves a boundary term.

> [!theorem] Corollary §94.5: Integration on Top-Degree Cohomology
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

^cor-94-5

> [!proof]+ Proof
> Every form on the compact manifold $M$ has compact support, and every $m$-form is closed (Lemma [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]]), so $H^m(M) = \Omega^m(M)/B^m(M)$. If $[\omega] = [\omega']$, the two forms are *cohomologous*: there is $\eta \in \Omega^{m-1}(M)$ with $\omega - \omega' = d\eta$, and by Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], $\int_M \omega - \int_M \omega' = \int_M d\eta = 0$. So the integral depends only on the class, not on the representative. It is linear because $\int_M$ is linear on forms (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]]).

^pf-94-5

*Uses:* [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]]

*The theorem on top-degree cohomology.* If $M$ is compact, oriented and connected, this map is an isomorphism, so $b_m(M) = 1$ (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]], stated in Lecture 33). That $b_m(M) = b_0(M)$ is no coincidence: it is an instance of Poincaré duality. The proof shows that the map is onto and injective; surjectivity is easy.

> [!theorem] Lemma §94.6: Bump Forms Exist
> Let $W$ be an oriented manifold of dimension $m \ge 1$, $p \in W$, and $O \subseteq W$ an open neighbourhood of $p$. Then there is $\theta \in \Omega^m_0(W)$ with $\operatorname{supp}\theta \subseteq O$ and
>
> $$
> \int_W \theta = 1 .
> $$
>
> *Source: not from lecture · filled in*

^lem-94-6

> [!proof]+ Proof
> *A positive chart inside $O$.* The positive charts of $W$ form an atlas (Definition [[§90 Orientability#^def-90-3|§90.3]]), so there is a positive chart $(U_0, \varphi_0)$ at $p$. Then $U = U_0 \cap O$ is an open neighbourhood of $p$, and $(U, \varphi)$ with $\varphi = \varphi_0|_U = (x^1, \ldots, x^m)$ is a positive chart (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]](1)).
>
> *A nonnegative bump function.* By Corollary [[§56 Vector Fields#^cor-56-7|§56.7]] there is a bump function $\psi$ at $p$ with $\operatorname{supp}\psi \subseteq U$. The corollary does not say $\psi \ge 0$, so put $\chi = \psi^2$. Then $\chi \in C^\infty(W)$, $\chi \ge 0$, $\chi(p) = 1$ (since $\psi \equiv 1$ near $p$), and $\chi$ vanishes exactly where $\psi$ does, so $\operatorname{supp}\chi = \operatorname{supp}\psi$ is compact and contained in $U$.
>
> *The form.* Let $\theta_0 = \chi\, dx^1 \wedge \cdots \wedge dx^m$ on $U$ and $\theta_0 = 0$ on $W \setminus \operatorname{supp}\chi$. The set $\operatorname{supp}\chi$ is compact, hence closed in the Hausdorff space $W$, so these are two open sets; they cover $W$, and the two definitions agree on their intersection. So $\theta_0$ is a smooth $m$-form on $W$, and $\operatorname{supp}\theta_0 \subseteq \operatorname{supp}\chi$ is compact and contained in $U \subseteq O$.
>
> *Its integral.* Since $\operatorname{supp}\theta_0 \subseteq U$, the integral may be computed with the single positive chart $(U, \varphi)$ (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] with a one-element cover), and $(\varphi^{-1})^{\ast}\theta_0 = (\chi \circ \varphi^{-1})\, dx^1 \wedge \cdots \wedge dx^m$. By Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]],
>
> $$
> \int_W \theta_0 = \int_{\varphi(U)} (\chi \circ \varphi^{-1})\; dx^1 \cdots dx^m > 0 ,
> $$
>
> the integral of a continuous function that is $\ge 0$ everywhere and equal to $1$ at $\varphi(p)$, hence $\ge \tfrac12$ on a ball around $\varphi(p)$. Put $\theta = \theta_0 \big/ \int_W \theta_0$. Then $\operatorname{supp}\theta = \operatorname{supp}\theta_0 \subseteq O$ is compact, and $\int_W \theta = 1$ by Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]].

^pf-94-6

*Uses:* [[§90 Orientability#^def-90-3|Def. §90.3]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§56 Vector Fields#^cor-56-7|§56.7]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]], [[§94 Integration on Top-Degree Cohomology#^lem-94-3|§94.3]]

Forms as in Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]] are the *bump forms* of these notes. They are used in Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-3|§95.3]], Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]], Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-9|§95.9]] and Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]].

> [!theorem] Proposition §94.7: The Integral on Top-Degree Cohomology Is Onto
> Let $M \neq \varnothing$ be compact and oriented, of dimension $m \ge 1$. Then there is $\omega \in \Omega^m(M)$ with $\int_M \omega > 0$, and $\int_M : H^m(M) \to \mathbb{R}$ is onto.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Proposition 16.6(c); Theorem 17.31*

^prop-94-7

> [!proof]+ Proof
> Since $M \neq \varnothing$, pick $p \in M$. By Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], with $O = M$, there is $\omega \in \Omega^m(M)$ with $\int_M \omega = 1 > 0$; on the compact $M$ every form has compact support. So the linear map of Corollary [[§94 Integration on Top-Degree Cohomology#^cor-94-5|§94.5]] is not zero, and a nonzero linear map to the one-dimensional space $\mathbb{R}$ is onto: $\int_M [c\,\omega] = c$ for every $c \in \mathbb{R}$.

^pf-94-7

*Uses:* [[§56 Vector Fields#^cor-56-7|§56.7]], [[§94 Integration on Top-Degree Cohomology#^cor-94-5|§94.5]], [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]]

> [!theorem] Lemma §94.8: The Integral of an Orientation Form Is Positive
> Let $M \neq \varnothing$ be compact and oriented, of dimension $m \ge 1$, and $\nu$ an orientation form of $M$ (Definition [[§92 Orientation Forms#^def-92-1|§92.1]]). If $f \in C^\infty(M)$, $f \ge 0$, and $f(p) > 0$ for some $p \in M$, then
>
> $$
> \int_M f\nu > 0 .
> $$
>
> In particular $\int_M \nu > 0$.
>
> *Source: Assignment 11, Problem 3(b) · filled in*
>
> *Lee: Proposition 16.6(c)*

^lem-94-8

> [!proof]+ Proof
> *(The submitted solution cites this from Lee.)* Since $M$ is compact, finitely many positive charts $(U_i, \varphi_i)$ cover $M$; let $(\chi_i)$ be a subordinate partition of unity (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]). For each $i$, write $(\varphi_i^{-1})^{\ast}\nu = g_i\, dx^1 \wedge \cdots \wedge dx^m$ on $\varphi_i(U_i)$. By the definition of the pullback (Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]]), applied to the standard basis, whose image under $d(\varphi_i^{-1})$ is the coordinate basis of $\varphi_i$,
>
> $$
> g_i(r) = \nu_{\varphi_i^{-1}(r)}\Big( \frac{\partial}{\partial x^1}, \ldots, \frac{\partial}{\partial x^m} \Big) > 0 ,
> $$
>
> since the coordinate basis of a positive chart is positive (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)) and $\nu$ is positive on positive bases (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1)). By Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]],
>
> $$
> \int_M f\nu = \sum_i \int_{\varphi_i(U_i)} \big( (\chi_i f) \circ \varphi_i^{-1} \big)\, g_i \; dx^1 \cdots dx^m .
> $$
>
> Each integrand is continuous and $\ge 0$, so each term is $\ge 0$. Since $\sum_i \chi_i(p) = 1$, there is an $i$ with $\chi_i(p) > 0$; for that $i$ the integrand is positive at $\varphi_i(p)$, hence on a neighbourhood of it, and the $i$-th term is positive. So the sum is positive. For $f = 1$ this gives $\int_M \nu > 0$.

^pf-94-8

*Uses:* [[§65 Partitions of Unity#^thm-65-7|§65.7]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]]

**Transcription note (Lecture 37).** The handwritten notes write the positive chart as “$\varphi : U \to M$”; the chart goes from $U \subseteq M$ to $\varphi(U) \subseteq \mathbb{R}^m$ (its inverse is the parametrization). They also take $\eta \in \Omega^{m-1}_0(M)$ in the proof of Corollary [[§94 Integration on Top-Degree Cohomology#^cor-94-5|§94.5]]; on a compact $M$ every form has compact support, so $\Omega^{m-1}_0(M) = \Omega^{m-1}(M)$.

*Injectivity* is the hard part, which Lecture 37 postponed; the proof is delicate, and it is the next section ([[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]]). It is an existence statement: if $\int_M \omega = 0$, there is $\eta \in \Omega^{m-1}(M)$ with $\omega = d\eta$. One has to solve $d\eta = \omega$ for the unknown $\eta$, with the sole assumption that the integral is zero.
