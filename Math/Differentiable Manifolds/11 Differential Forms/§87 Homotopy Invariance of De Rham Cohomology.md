---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 11
section: 87
tags: [differentiable-manifolds, math591]
---
← [[§86 Cartan's Magic Formula]] · ↑ [[· 11 Differential Forms]] · [[§88 Orientability]] →

*Stage: forms — The first application of Cartan's formula: the class of a closed form is constant along a smooth family of inclusions; homotopic maps induce the same map on cohomology; the homotopy type determines the Betti numbers, and the ball is as cohomologically trivial as a point.*

*(Lecture 35.)* This is the first application of Cartan's formula (Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]), and it finishes the invariance program of [[§82 De Rham Cohomology|§82]]: the Betti numbers announced there to be homotopy invariants (the remark after Definition [[§82 De Rham Cohomology#^def-82-4|§82.4]]) now are. The lecture called the following result the main lemma.

> [!theorem] Lemma §87.1: The Slice Cohomology Class Is Independent of the Height
> Let $M$ be a manifold, $(a,b) \subseteq \mathbb{R}$ an open interval, and $\omega \in \Omega^k(M \times (a,b))$ a closed form, $d\omega = 0$. For each $t \in (a,b)$ let $i_t : M \to M \times (a,b)$ be the inclusion of $M$ at height $t$, $i_t(p) = (p, t)$. Then $i_t^{\ast}\omega$ is closed, so it defines a class $[i_t^{\ast}\omega] \in H^k(M)$, and this class is independent of $t$.
>
> *Source: Lecture 35*
>
> *Lee: Lemma 17.9 (Existence of a Homotopy Operator)*

^lem-87-1

> [!proof]+ Proof
> *(Lecture 35; the steps marked are filled in.)* First, $i_t^{\ast}\omega$ is closed: by naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)), $d(i_t^{\ast}\omega) = i_t^{\ast}(d\omega) = i_t^{\ast}(0) = 0$, so $[i_t^{\ast}\omega] \in H^k(M)$ is well defined (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]).
>
> It is enough to compute the derivative of the form $i_t^{\ast}\omega$ in the parameter $t$: if that derivative is exact for every $t$, then the difference of the forms at two heights is exact, and the classes agree. The derivative makes sense pointwise, because for each $p \in M$ the assignment $t \mapsto (i_t^{\ast}\omega)_p$ is a curve in the vector space $\Lambda^k T_p^{\ast}M$ (Definition [[§85 Lie Derivatives of Forms#^def-85-1|§85.1]]). It is a smooth curve: in coordinates the coefficients of $i_t^{\ast}\omega$ are smooth functions of $(x, t)$, smoothness being inherited by the pullback (Proposition [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]](5)). Write
>
> $$
> \dot\omega_t := \frac{d}{ds}\bigg|_{s=t} i_s^{\ast}\omega
> $$
>
> for the derivative of the curve $s \mapsto i_s^{\ast}\omega$, taken component by component at each $p$ (Definition [[§85 Lie Derivatives of Forms#^def-85-1|§85.1]]).
>
> *1st: the derivative is a Lie derivative.* Introduce the vector field $\mathbf{X} = \partial/\partial t \in \mathfrak{X}(M \times (a,b))$, the unit field in the $t$-direction. Its flow is the translation $\varphi_s(p, t) = (p, t + s)$: for each $(p, t)$ the curve $s \mapsto (p, t+s)$ is an integral curve of $\mathbf{X}$ (Definition [[§67 Integral Curves#^def-67-1|§67.1]]), and the flow is unique (Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]). Then $i_{t+s} = \varphi_s \circ i_t$, so by Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]](1),
>
> $$
> i_{t+s}^{\ast}\omega = i_t^{\ast}\big( \varphi_s^{\ast}\omega \big) .
> $$
>
> Differentiating in $s$ at $s = 0$ and using the linearity of the pullback $i_t^{\ast}$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]](1)),
>
> $$
> \dot\omega_t = i_t^{\ast} \Big( \frac{d}{ds}\bigg|_{s=0} \varphi_s^{\ast}\omega \Big) = i_t^{\ast}(\mathcal{L}_\mathbf{X}\omega) ,
> $$
>
> the last equality by Definition [[§85 Lie Derivatives of Forms#^def-85-2|§85.2]]: the derivative at $s = 0$ of $s \mapsto \varphi_s^{\ast}\omega$ is the Lie derivative of $\omega$ with respect to $\mathbf{X}$. This is the step the lecture flagged for a moment's thought: it is the definition of the Lie derivative of a form, read with the flow of $\mathbf{X}$ in place of $\varphi$.
>
> *2nd: Cartan's formula.* Since $d\omega = 0$,
>
> $$
> \mathcal{L}_\mathbf{X}\omega = d\big( \iota_\mathbf{X}\omega \big) + \iota_\mathbf{X}(d\omega) = d\big( \iota_\mathbf{X}\omega \big)
> $$
>
> by Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]. Applying $i_t^{\ast}$ and commuting it with $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)),
>
> $$
> \dot\omega_t = d\big( i_t^{\ast}(\iota_\mathbf{X}\omega) \big) ,
> $$
>
> so $\dot\omega_t$ is exact for every $t$, as claimed.
>
> *3rd: integrate in $t$.* Fix $t_0, t_1 \in (a,b)$. The fundamental theorem of calculus, applied to the curve $t \mapsto i_t^{\ast}\omega$ at each point $p$, component by component (Definition [[§85 Lie Derivatives of Forms#^def-85-1|§85.1]]), gives
>
> $$
> i_{t_1}^{\ast}\omega - i_{t_0}^{\ast}\omega = \int_{t_0}^{t_1} \dot\omega_s \, ds = \int_{t_0}^{t_1} d\big( i_s^{\ast}(\iota_\mathbf{X}\omega) \big) \, ds = d\Big( \int_{t_0}^{t_1} i_s^{\ast}(\iota_\mathbf{X}\omega) \, ds \Big) .
> $$
>
> *(Filled in: $d$ commutes with the integral in $s$ because it is a componentwise derivative, and the integrand is a smooth curve of $(k{-}1)$-forms, so the integral is a smooth $(k{-}1)$-form; for $k = 0$ both sides are $0$, since $\Omega^{-1} = 0$ by convention in [[§82 De Rham Cohomology|§82]].)* Set
>
> $$
> \eta := \int_{t_0}^{t_1} i_s^{\ast}(\iota_\mathbf{X}\omega) \, ds \in \Omega^{k-1}(M) .
> $$
>
> Then $i_{t_1}^{\ast}\omega - i_{t_0}^{\ast}\omega = d\eta$ is exact, and the two pullbacks define the same class in $H^k(M)$ (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]).

^pf-87-1

*Uses:* [[§81 The Exterior Derivative#^thm-81-7|§81.7]], [[§82 De Rham Cohomology#^def-82-3|Def. §82.3]], [[§85 Lie Derivatives of Forms#^def-85-1|Def. §85.1]], [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]], [[§67 Integral Curves#^def-67-1|Def. §67.1]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]], [[§81 The Exterior Derivative#^lem-81-4|§81.4]], [[§85 Lie Derivatives of Forms#^def-85-2|Def. §85.2]], [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]

The form $\eta$ is the homotopy operator between the two inclusions: it is the integral, along the $t$-direction, of the contraction of $\omega$. This is also the tool announced at the end of [[§86 Cartan's Magic Formula|§86]] for Corollary [[§86 Cartan's Magic Formula#^cor-86-4|§86.4]] (a flow acts trivially on cohomology): the placeholder proof of that corollary can now be filled in from the main lemma.

The lemma is the engine; the definition that makes it a statement about maps is homotopy.

> [!definition] Definition §87.1: Homotopy
> Two smooth maps $F_0, F_1 : M \to N$ are **homotopic**, written $F_0 \sim F_1$, if there is a smooth map $\Phi : M \times [0,1] \to N$ such that
>
> $$
> F_i = \Phi \circ i_i \qquad \text{for } i = 0, 1,
> $$
>
> where $i_t : M \to M \times [0,1]$, $p \mapsto (p, t)$, is the inclusion at height $t$ (the $i_t$ of Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]], with $(a,b) = (0,1)$). The map $\Phi$ is called a **homotopy from $F_0$ to $F_1$**; the name homotopy is reserved for $\Phi$.
>
> *Source: Lecture 35*
>
> *Lee: p. 614*

^def-87-1

![[m591-87-1.svg]]

*(Figure after the board.)* Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]: the two inclusions $i_0, i_1 : M \hookrightarrow M \times [0,1]$ at the two heights, the homotopy $\Phi : M \times [0,1] \to N$, and the two maps $F_i = \Phi \circ i_i$ they compose to.

> [!remark] Remark: Smoothness on a Closed Interval
> For the first time a closed interval appears as the domain of a coordinate. In the lecture, smoothness of a map $\Phi : M \times [0,1] \to N$ is taken to mean that $\Phi$ extends to a $C^\infty$ map on $M \times (-\varepsilon, 1+\varepsilon)$ for some $\varepsilon > 0$.
>
> *Source: Lecture 35*

^rem-87-1

> [!remark] Remark: Homotopy Is an Equivalence Relation
> The relation $\sim$ on the set of smooth maps $M \to N$ is an equivalence relation.
>
> 1. *Reflexivity* is the constant homotopy $\Phi(p, t) = F(p)$.
> 2. *Symmetry* replaces $t$ by $1 - t$.
> 3. *Transitivity* glues two homotopies along the middle slice $M \times \{1/2\}$; in the smooth category the gluing must be done smoothly, which takes a little work.
>
> *Source: Lecture 35 · stated, not proved*

^rem-87-2

> [!theorem] Theorem §87.2: Homotopic Maps Induce the Same Map on Cohomology
> If $F_0 \sim F_1 : M \to N$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]), then for every $k$ the maps
>
> $$
> F_0^{\ast}, \; F_1^{\ast} : H^k(N) \longrightarrow H^k(M)
> $$
>
> induced on de Rham cohomology (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) are equal.
>
> *Source: Lecture 35*
>
> *Lee: Proposition 17.10*

^thm-87-2

> [!proof]+ Proof
> *(Lecture 35; written out.)* Let $[\eta] \in H^k(N)$, so $d\eta = 0$, and let $\Phi : M \times [0,1] \to N$ be a homotopy from $F_0$ to $F_1$. Set $\omega := \Phi^{\ast}\eta \in \Omega^k(M \times [0,1])$. Then $d\omega = \Phi^{\ast}(d\eta) = 0$ by naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)), so $\omega$ is closed and Lemma [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]] applies at the heights $0$ and $1$:
>
> $$
> [i_0^{\ast}\omega] = [i_1^{\ast}\omega] \in H^k(M) .
> $$
>
> But by Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]](1), $i_0^{\ast}\omega = (\Phi \circ i_0)^{\ast}\eta = F_0^{\ast}\eta$ and $i_1^{\ast}\omega = F_1^{\ast}\eta$. Hence $[F_0^{\ast}\eta] = [F_1^{\ast}\eta]$, and since $[\eta] \in H^k(N)$ was arbitrary, the two maps $F_0^{\ast} = F_1^{\ast}$ agree on all of $H^k(N)$.

^pf-87-2

*Uses:* [[§81 The Exterior Derivative#^thm-81-7|§81.7]], [[§87 Homotopy Invariance of De Rham Cohomology#^lem-87-1|§87.1]], [[§81 The Exterior Derivative#^lem-81-4|§81.4]]

> [!definition] Definition §87.2: Homotopy Type
> Two manifolds $M$ and $N$ **have the same homotopy type** (are **homotopy equivalent**) if there are smooth maps $F : M \to N$ and $G : N \to M$ such that
>
> $$
> G \circ F \sim \mathrm{id}_M, \qquad F \circ G \sim \mathrm{id}_N .
> $$
>
> Such maps $F$ and $G$ are **homotopy inverses** of each other. They are not required to be inverses of each other; that is the stronger notion of diffeomorphism (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-4|§19.4]]).
>
> *Source: Lecture 35*
>
> *Lee: p. 614*

^def-87-2

> [!remark] Remark: Smooth versus Topological Homotopy
> The same definition works with continuous maps in place of smooth ones, and with homeomorphisms in place of diffeomorphisms; the two theories cover the same invariants, since by the Whitney smoothing theorems continuous homotopies and homotopy equivalences can be approximated by smooth ones. The trade-off the lecture drew: the smooth theory works only with smooth manifolds — the nicest possible spaces — while the topological theory also covers more general spaces such as CW complexes (MATH 592); in exchange, the smooth theory uses differential forms as its objects, and the forms themselves carry geometric information.
>
> *Source: Lecture 35*

^rem-87-3

> [!definition] Definition §87.3: Contractible
> A manifold $M$ is **contractible** if $M$ has the same homotopy type as a point (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]]), that is, if $\mathrm{id}_M$ is homotopic to a constant map.
>
> *Source: Lecture 35*

^def-87-3

> [!example] Example §87.1: The Ball Is Contractible
> Let $B_R = \{ \bar{x} \in \mathbb{R}^m : |\bar{x}| < R \}$ be the open ball of radius $R > 0$. Then $B_R$ is contractible (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-3|§87.3]]).
>
> *Source: Lecture 35*

^ex-87-1

> [!proof]+ Proof
> *(Lecture 35; the two maps and the homotopy as on the board.)* Let $i : \{0\} \hookrightarrow B_R$ be the inclusion and $G : B_R \to \{0\}$ the unique map to the point, i.e. the constant map. Then $G \circ i = \mathrm{id}_{\{0\}}$ immediately. The other composition $i \circ G : B_R \to B_R$ is the constant map $\bar{x} \mapsto 0$, and it is homotopic to $\mathrm{id}_{B_R}$ by the homotopy
>
> $$
> \Phi(\bar{x}, t) = t\, \bar{x}, \qquad t \in [0,1].
> $$
>
> At $t = 1$ this is $\mathrm{id}_{B_R}$; at $t = 0$ it is the constant map. So $i \circ G \sim \mathrm{id}_{B_R}$, and $B_R \sim \{0\}$. In particular the same homotopy $\bar{x} \mapsto t\,\bar{x}$ works on all of $\mathbb{R}^m$, so $\mathbb{R}^m$ is contractible, and the point is contractible to itself. The lecture's point: the dimension $m$ is not a homotopy invariant, since $B_R$, $\mathbb{R}^m$ and $\{0\}$ all have the same homotopy type for every $m \ge 0$.

^pf-ex-87-1

> [!example] Example §87.2: Punctured Space and Sphere
> For $m \ge 1$, $\mathbb{R}^m \setminus \{0\}$ has the same homotopy type as the sphere $S^{m-1}$.
>
> *Source: Lecture 35 · not from lecture · filled in*

^ex-87-2

> [!proof]+ Proof
> *(Not from lecture; filled in. The lecture stated the example by a scaling argument.)* Let $F : \mathbb{R}^m \setminus \{0\} \to S^{m-1}$ be $F(\bar{x}) = \bar{x}/|\bar{x}|$ and $G : S^{m-1} \hookrightarrow \mathbb{R}^m \setminus \{0\}$ the inclusion. Then $F \circ G = \mathrm{id}_{S^{m-1}}$ immediately. The other composition $G \circ F : \bar{x} \mapsto \bar{x}/|\bar{x}|$ is homotopic to $\mathrm{id}$ by the homotopy
>
> $$
> H(\bar{x}, t) = (1 - t)\, \bar{x} + t\, \frac{\bar{x}}{|\bar{x}|} .
> $$
>
> Writing $\bar{x} = r\, \hat{x}$ with $r = |\bar{x}| > 0$ and $\hat{x} \in S^{m-1}$, this is $H(\bar{x}, t) = \big( (1-t)\, r + t \big)\, \hat{x}$, whose coefficient $(1-t)\, r + t > 0$ for all $t \in [0,1]$ (since $r > 0$); so $H$ never vanishes and is a homotopy through maps into $\mathbb{R}^m \setminus \{0\}$. At $t = 1$ it is $G \circ F$; at $t = 0$ it is $\mathrm{id}$.

^pf-ex-87-2

> [!theorem] Theorem §87.3: Cohomology Is a Homotopy Invariant
> If $M$ and $N$ have the same homotopy type (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]]), then for every $k$,
>
> $$
> H^k(M) \cong H^k(N) .
> $$
>
> In particular $M$ and $N$ have the same Betti numbers (Definition [[§82 De Rham Cohomology#^def-82-4|§82.4]]).
>
> *Source: Lecture 35*
>
> *Lee: Theorem 17.11 (Homotopy Invariance of de Rham Cohomology); Corollary 17.12*

^thm-87-3

> [!proof]+ Proof
> *(Lecture 35; written out.)* Let $F : M \to N$ and $G : N \to M$ be homotopy inverses, so $G \circ F \sim \mathrm{id}_M$ and $F \circ G \sim \mathrm{id}_N$. By Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-2|§87.2]],
>
> $$
> (G \circ F)^{\ast} = (\mathrm{id}_M)^{\ast} = \mathrm{id}_{H^k(M)}, \qquad (F \circ G)^{\ast} = (\mathrm{id}_N)^{\ast} = \mathrm{id}_{H^k(N)} .
> $$
>
> By Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]], $(G \circ F)^{\ast} = F^{\ast} \circ G^{\ast}$ and $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$. Hence
>
> $$
> F^{\ast} \circ G^{\ast} = \mathrm{id}_{H^k(N)}, \qquad G^{\ast} \circ F^{\ast} = \mathrm{id}_{H^k(M)},
> $$
>
> so $F^{\ast} : H^k(N) \to H^k(M)$ is a linear isomorphism with inverse $G^{\ast}$.

^pf-87-3

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-2|§87.2]], [[§82 De Rham Cohomology#^prop-82-2|§82.2]]

> [!theorem] Corollary §87.4: The Poincaré Lemma
> Let $B \subseteq \mathbb{R}^m$ be an open ball. Then
>
> $$
> H^k(B) = \begin{cases} \mathbb{R}, & k = 0, \\ 0, & k > 0. \end{cases}
> $$
>
> *Source: Lecture 35*
>
> *Lee: Theorem 17.14 (The Poincaré Lemma); Corollary 17.16*

^cor-87-4

> [!proof]+ Proof
> *(Lecture 35; written out.)* By Example [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-1|§87.1]] the ball $B$ has the same homotopy type as the point, so by Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-3|§87.3]], $H^k(B) \cong H^k(\{0\})$ for every $k$. On the point, the tangent space is $\{0\}$, so $\Lambda^k T^{\ast}\{0\} = 0$ for $k > 0$ and hence $H^k(\{0\}) = 0$ for $k > 0$. And $H^0(\{0\}) = \mathbb{R}$, since $\{0\}$ is connected and $b_0$ is the number of connected components (Proposition [[§82 De Rham Cohomology#^prop-82-3|§82.3]]).

^pf-87-4

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^ex-87-1|Ex. §87.1]], [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-3|§87.3]], [[§82 De Rham Cohomology#^prop-82-3|§82.3]]

*(Lecture 35.)* The lecture called this the Poincaré lemma and flagged it as a result that will be used in a later proof. In Lee the statement is for star-shaped open sets (Theorem 17.14), of which the ball is the first case; the ball case is the one proved here, by homotopy.
