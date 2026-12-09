---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 96
tags: [differentiable-manifolds, math591]
---
← [[§95 Injectivity of the Integral on Top-Degree Cohomology]] · ↑ [[· 13 Orientation and Integration]] · [[§97 Properties of the Degree]] →

*Stage: forms — A smooth map between compact connected oriented manifolds of the same dimension multiplies integrals of top-degree forms by one number, its degree. For circle maps it is the winding number; at a regular value it is a signed count of preimages, hence an integer.*

*(Lecture 37.)* Granted the theorem on top-degree cohomology (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]), the degree of a map can be defined.

> [!definition] Definition §96.1: Degree of a Map
> Let $M$ and $N$ be compact, connected, oriented manifolds of the same dimension $m \ge 1$ (possibly $M = N$; orientations are defined for $m \ge 1$, Definition [[§90 Orientability#^def-90-3|§90.3]]), and $F : M \to N$ any smooth map. The **degree** $\deg(F)$ is the number such that the diagram below commutes: $\int_M F^{\ast}[\omega] = \deg(F) \int_N [\omega]$ for every $[\omega] \in H^m(N)$. In other words, for every $\omega \in \Omega^m(N)$,
>
> $$
> \int_M F^{\ast}\omega = \deg(F) \int_N \omega .
> $$
>
> *Source: Lecture 37*
>
> *Lee: Theorem 17.35(a)*

^def-96-1

> [!remark]- Connections
> - Lifting and the degree of a loop in the circle, in topology: [[§32 Lifting and the Fundamental Group of the Circle#^lem-32-1|Topology §32]]; a consequence of degree theory is the fundamental theorem of algebra: [[§33 The Fundamental Theorem of Algebra#^thm-33-1|Topology §33]].
> - The winding number of complex analysis, counted by the argument principle: [[§93 Argument Principle#^def-93-3|Complex Variables §93]].

![[m591-93-1.svg]]

*(Diagram after the board.)* Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]: the vertical arrows are isomorphisms (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]), so there is exactly one linear map $\mathbb{R} \to \mathbb{R}$ at the bottom making the square commute; it is a $1 \times 1$ matrix, multiplication by a number, and that number is the degree.

> [!proof]+ Well-definedness
> *(Filled in.)* $F^{\ast} : H^m(N) \to H^m(M)$ pulls back classes by pulling back forms, $F^{\ast}[\omega] = [F^{\ast}\omega]$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]). By Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]], $\int_N : H^m(N) \to \mathbb{R}$ is an isomorphism, so $\int_M \circ F^{\ast} \circ \big(\int_N\big)^{-1} : \mathbb{R} \to \mathbb{R}$ is linear, hence multiplication by a number $d$. For $\omega \in \Omega^m(N)$, applying it to $\int_N \omega$ gives $\int_M F^{\ast}\omega = d \int_N \omega$. The number is unique: by Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]] there is $\omega$ with $\int_N \omega = 1$, and then $d = \int_M F^{\ast}\omega$.

^pf-def-96-1

*Uses:* [[§82 De Rham Cohomology#^prop-82-2|§82.2]], [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]

So, in practice: pull back any top-degree form and integrate over $M$, or integrate over $N$ and multiply by $\deg(F)$; it is the same number, for every $\omega$. The definition uses the injectivity of $\int_N$ (Corollary [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10|§95.10]]); Lecture 37 defined the degree before Lecture 38 proved that part of Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]. For $N = S^1$ the injectivity is also seen directly: by Lemma [[§96 The Degree of a Map#^lem-96-2|§96.2]] below, $\int_{S^1}$ on $H^1(S^1)$ is the isomorphism $\mathcal{S}$ of Proposition [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]].

*Maps of the circle* (Lecture 37). Let $M = N = S^1$, with the orientation for which $d\theta$ is an orientation form. The example can be done with much less machinery, but it shows the definition at work. A smooth map $S^1 \to S^1$ can be lifted to $\mathbb{R}$:

> [!theorem] Proposition §96.1: Lifts of Circle Maps
> For every smooth $F : S^1 \to S^1$ there is a smooth $\tilde F : \mathbb{R} \to \mathbb{R}$ with
>
> $$
> F(e^{it}) = e^{i\tilde F(t)} \qquad \text{for all } t \in \mathbb{R} ,
> $$
>
> that is, the diagram below commutes. $\tilde F$ is called a **lift** of $F$.
>
> *Source: Lecture 37 · stated, not proved*
>
> *Lee: Proposition A.78; Proposition 4.33(a)*

^prop-96-1

> [!proof]+ Proof (not given in this course)
> The map $\theta \mapsto e^{i\theta}$, $\mathbb{R} \to S^1$, is a covering map and $\mathbb{R}$ is simply connected, so the continuous map $t \mapsto F(e^{it})$ has a continuous lift through it (Lee, Proposition A.78). The lift is smooth because the covering map is a local diffeomorphism: near each $t$, $\tilde F$ is a smooth local inverse of $\theta \mapsto e^{i\theta}$ composed with $t \mapsto F(e^{it})$.

^pf-96-1

![[m591-93-2.svg]]

*(Diagram after the board.)* The lift $\tilde F$ of $F$: going down and then right gives $F(e^{it})$, going right and then down gives $e^{i\tilde F(t)}$.

> [!theorem] Lemma §96.2: Integrating over the Circle
> With the orientation of $S^1$ for which $d\theta$ is an orientation form,
>
> $$
> \int_{S^1} f\, d\theta = \int_0^{2\pi} f(e^{it})\, dt \qquad \text{for every } f \in C^\infty(S^1) .
> $$
>
> In particular $\int_{S^1} d\theta = 2\pi$, and $\int_{S^1} \alpha = \mathcal{S}(\alpha)$ for every $\alpha \in \Omega^1(S^1)$, with $\mathcal{S}$ as in Proposition [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]].
>
> *Source: not from lecture · filled in*

^lem-96-2

> [!proof]+ Proof
> The angle charts $\varphi_a$, $\varphi_b$ of Example [[§17 Differentiable Structures#^ex-17-4|§17.4]] have inverses $p|_{(0, 2\pi)}$ and $p|_{(\pi, 3\pi)}$, so their coordinate vector at $p(t)$ is $dp_t(\partial_t) = \partial_\theta|_{p(t)}$, and $d\theta(\partial_\theta) = 1 > 0$ (Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]](2)): they are positive charts (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)). Let $\chi_a, \chi_b$ be a partition of unity subordinate to $\{U_a, U_b\}$. Since $p^{\ast}(d\theta) = dt$, Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] gives
>
> $$
> \int_{S^1} f\, d\theta = \int_0^{2\pi} (\chi_a f)(p(t))\, dt + \int_\pi^{3\pi} (\chi_b f)(p(t))\, dt .
> $$
>
> The integrands are $2\pi$-periodic, and the integral of a periodic function over any interval of one period is the same, so the second integral may be taken over $[0, 2\pi]$ as well; the sum is $\int_0^{2\pi} \big((\chi_a + \chi_b) f\big)(p(t))\, dt = \int_0^{2\pi} f(p(t))\, dt$. For $\alpha = f\, d\theta$ this is $\mathcal{S}(\alpha)$, by the definition of $\mathcal{S}$.

^pf-96-2

*Uses:* [[§17 Differentiable Structures#^ex-17-4|Ex. §17.4]], [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]]

> [!theorem] Proposition §96.3: The Degree of a Circle Map
> Let $F : S^1 \to S^1$ be smooth with lift $\tilde F$.
>
> 1. $\tilde F(t + 2\pi) - \tilde F(t) = 2\pi k$ for an integer $k$ independent of $t$.
> 2. $\deg F = k$.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Ch. 17, Degree Theory*

^prop-96-3

> [!proof]+ Proof
> *(Lecture 37, with a few steps skipped there; filled in.)* (1) $\tilde F(t + 2\pi)$ and $\tilde F(t)$ are angles of the same point $F(e^{it}) = F(e^{i(t + 2\pi)})$, so $\tilde F(t + 2\pi) - \tilde F(t) = 2\pi k(t)$ with $k(t) \in \mathbb{Z}$. The left-hand side is a continuous function of $t$, so $k$ is a continuous integer-valued function on the connected space $\mathbb{R}$, hence constant.
>
> (2) Define $h(t) = \tilde F(t) - tk$. It is $2\pi$-periodic: $h(t + 2\pi) = \tilde F(t) + 2\pi k - tk - 2\pi k = h(t)$; and $\tilde F(t) = h(t) + tk$ for all $t$. Compute the degree from the definition, with $\omega = d\theta$. Pulled back to $\mathbb{R}$ by $p(t) = e^{it}$, with $\theta = \tilde F(t)$,
>
> $$
> p^{\ast}F^{\ast}(d\theta) = \big( h'(t) + k \big)\, dt , \qquad\text{that is,}\qquad F^{\ast}(d\theta) = g\, d\theta \quad\text{with}\quad g(e^{it}) = h'(t) + k .
> $$
>
> *(Filled in: precisely, $p^{\ast}F^{\ast}(d\theta) = (F \circ p)^{\ast} d\theta = (p \circ \tilde F)^{\ast} d\theta = \tilde F^{\ast}(dt) = \tilde F'(t)\, dt$ by Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]] and $p^{\ast}(d\theta) = dt$. By Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]](2), $F^{\ast}(d\theta) = g\, d\theta$ for a unique $g \in C^\infty(S^1)$, and $p^{\ast}(g\, d\theta) = (g \circ p)\, p^{\ast}(d\theta) = (g \circ p)\, dt$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](2)). Comparing the two expressions for $p^{\ast}F^{\ast}(d\theta)$ gives $g(e^{it}) = \tilde F'(t) = h'(t) + k$.)* By Lemma [[§96 The Degree of a Map#^lem-96-2|§96.2]],
>
> $$
> \int_{S^1} F^{\ast}(d\theta) = \int_0^{2\pi} h'(t)\, dt + 2\pi k = 2\pi k ,
> $$
>
> because $\int_0^{2\pi} h' = h(2\pi) - h(0) = 0$ by the periodicity of $h$. Since $\int_{S^1} d\theta = 2\pi$, Definition [[§96 The Degree of a Map#^def-96-1|§96.1]] gives $2\pi k = \deg F \cdot 2\pi$, so $\deg F = k$.

^pf-96-3

*Uses:* [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]], [[§96 The Degree of a Map#^lem-96-2|§96.2]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]

![[m591-93-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* Proposition [[§96 The Degree of a Map#^prop-96-3|§96.3]] for $\tilde F(t) = 2t + 0.9 \sin t$. While $e^{it}$ goes once around the domain circle (blue), $F(e^{it}) = e^{i\tilde F(t)}$ goes around the target circle twice (red), at a varying speed; below, the lift $\tilde F$ gains $2\pi k = 4\pi$ over one period. So $\deg F = 2$, the winding number.

> [!definition] Definition §96.2: Winding Number
> The degree of a smooth map $F : S^1 \to S^1$, the integer $k$ of Proposition [[§96 The Degree of a Map#^prop-96-3|§96.3]], is called its **winding number**.
>
> *Source: Lecture 37*

^def-96-2

> [!example] Example §96.1: Circle Maps of Every Degree
> For every $k \in \mathbb{Z}$, the map $F_k : S^1 \to S^1$, $F_k(e^{it}) = e^{ikt}$, has $\deg F_k = k$. So every integer is the winding number of some map of the circle.
>
> *Source: Lecture 37*

^ex-96-1

> [!proof]+ Computation
> $F_k$ is well defined, since $e^{it}$ determines $e^{ikt}$ for an integer $k$; it is $z \mapsto z^k$ for $k \ge 0$ and $z \mapsto \bar z^{\,|k|}$ for $k < 0$, the restriction of a polynomial map in $(x, y)$, hence smooth. $\tilde F_k(t) = kt$ is a lift, and $\tilde F_k(t + 2\pi) - \tilde F_k(t) = 2\pi k$; Proposition [[§96 The Degree of a Map#^prop-96-3|§96.3]] gives $\deg F_k = k$.

^pf-ex-96-1

*Uses:* [[§96 The Degree of a Map#^prop-96-3|§96.3]]

![[m591-93-3.svg]]

*(Not from lecture; figure added.)* A lift with $k = 2$, $\tilde F(t) = 2t + h(t)$ with $h$ periodic (blue), oscillating about the line $2t$ (dashed): over each period $\tilde F$ gains $2\pi k = 4\pi$, so $F(e^{it})$ goes around the circle twice while $e^{it}$ goes around once, and $\deg F = 2$.

The degree is remarkable because it can be computed in a second way, by counting. The count uses regular values (Definition [[§30 The Differential in Coordinates#^def-30-4|§30.4]]).

> [!theorem] Lemma §96.4: The Preimage of a Regular Value in Equal Dimensions
> Let $F : M \to N$ be smooth, $M$ compact, $\dim M = \dim N = m$, and $q \in N$ a regular value of $F$.
>
> 1. $F^{-1}(q)$ is a finite set.
> 2. At every $p \in F^{-1}(q)$, $dF_p$ is an isomorphism. If $M$ and $N$ are oriented, $F$ is orientation preserving or orientation reversing at $p$.
>
> *Source: Lecture 37 · question in class · filled in*
>
> *Lee: Theorem 17.35 (proof)*

^lem-96-4

> [!proof]+ Proof
> *(A question in class, answered in Lecture 37; details filled in.)* (1) By Corollary [[§30 The Differential in Coordinates#^cor-30-10|§30.10]], $F^{-1}(q)$ is a topological manifold of dimension $m - m = 0$ (or empty), so each of its points has a neighbourhood in $F^{-1}(q)$ that is a single point: $F^{-1}(q)$ is discrete. It is closed in $M$, as the preimage of a point under a continuous map, hence compact. The one-point sets form an open cover of $F^{-1}(q)$ with no proper subcover, so by compactness there are finitely many points.
>
> (2) $dF_p : T_pM \to T_qN$ is onto, since $q$ is a regular value, between spaces of the same dimension $m$, hence an isomorphism. In positive charts at $p$ and $q$, $\det \hat F'(\varphi(p)) \neq 0$ (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]), so it is positive or negative, and Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]] applies.

^pf-96-4

*Uses:* [[§30 The Differential in Coordinates#^cor-30-10|§30.10]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]

> [!theorem] Lemma §96.5: The Stack of Pancakes over a Regular Value
> Let $F : M \to N$ be smooth, $M$ compact, $\dim M = \dim N = m$, and $q \in N$ a regular value of $F$ with $F^{-1}(q) = \{p_1, \ldots, p_K\}$ (Lemma [[§96 The Degree of a Map#^lem-96-4|§96.4]]). Let $O \subseteq N$ be an open neighbourhood of $q$. Then there are an open neighbourhood $V \subseteq O$ of $q$ and open neighbourhoods $U_j$ of $p_j$, $j = 1, \ldots, K$, such that:
>
> 1. the $U_j$ are pairwise disjoint, and $F|_{U_j} : U_j \to V$ is a diffeomorphism for every $j$;
> 2. $F^{-1}(V) = U_1 \sqcup \cdots \sqcup U_K$; in particular, if $K = 0$, then $V$ is disjoint from $F(M)$;
> 3. if $M$ and $N$ are oriented, then for every $j$, $F$ is orientation preserving at every point of $U_j$, or orientation reversing at every point of $U_j$.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Theorem 17.35 (proof)*

^lem-96-5

> [!proof]+ Proof
> *(Lecture 37 described the pancakes and said that a little point-set topology gives them; that part is filled in.)* *Upstairs.* At each $p_j$, $dF_{p_j}$ is an isomorphism (Lemma [[§96 The Degree of a Map#^lem-96-4|§96.4]](2)), so by the inverse function theorem, applied to a coordinate representation of $F$ in charts at $p_j$ and $q$ (Theorem [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]]), there are open sets $U_j' \ni p_j$ and $V_j' \ni q$ such that $F|_{U_j'} : U_j' \to V_j'$ is a diffeomorphism. Since $M$ is Hausdorff and there are finitely many $p_j$, there are pairwise disjoint open sets $O_j \ni p_j$. If $M$ and $N$ are oriented, $F$ is orientation preserving or orientation reversing at $p_j$ (Lemma [[§96 The Degree of a Map#^lem-96-4|§96.4]](2)), and the $O_j$ can be shrunk so that $F$ is the same at every point of $O_j$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]]). Replace $U_j'$ by $U_j' \cap O_j$ and $V_j'$ by the image $F(U_j' \cap O_j)$, which is open in $N$ and contains $q$; $F|_{U_j'} : U_j' \to V_j'$ is still a diffeomorphism.
>
> *Downstairs.* $C = M \setminus \bigcup_j U_j'$ is closed in the compact $M$, so it is compact, and $F(C)$ is compact, hence closed in the Hausdorff space $N$. It does not contain $q$, since every preimage of $q$ lies in some $U_j'$. Let
>
> $$
> V = \Big( O \cap \bigcap_{j=1}^K V_j' \Big) \setminus F(C) ,
> $$
>
> an open neighbourhood of $q$ (for $K = 0$ this is $O \setminus F(M)$), and put $U_j = U_j' \cap F^{-1}(V)$.
>
> (1) The $U_j \subseteq U_j'$ are pairwise disjoint and open, and $p_j \in U_j$. Since $V \subseteq V_j'$, $F|_{U_j} : U_j \to V$ is the restriction of the diffeomorphism $F|_{U_j'}$ to the preimage of the open set $V$, a diffeomorphism onto $V$.
>
> (2) If $F(x) \in V$, then $x \notin C$, so $x \in U_j'$ for some $j$, and then $x \in U_j$. Conversely $F(U_j) = V$.
>
> (3) $U_j \subseteq O_j$.

^pf-96-5

*Uses:* [[§96 The Degree of a Map#^lem-96-4|§96.4]], [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]], [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]]

> [!theorem] Theorem §96.6: The Degree at a Regular Value
> Let $F : M \to N$ be as in Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], and let $q \in N$ be a regular value of $F$, with $F^{-1}(q) = \{p_1, \ldots, p_K\}$ (Lemma [[§96 The Degree of a Map#^lem-96-4|§96.4]]). For $j = 1, \ldots, K$ let
>
> $$
> (-1)^{p_j} = \begin{cases} \phantom{-}1 & \text{if } F \text{ is orientation preserving at } p_j, \\ -1 & \text{if } F \text{ is orientation reversing at } p_j \end{cases}
> $$
>
> (Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]]). Then
>
> $$
> \deg F = \sum_{j=1}^K (-1)^{p_j} .
> $$
>
> In particular $\deg F \in \mathbb{Z}$; if $F^{-1}(q) = \varnothing$, then $\deg F = 0$.
>
> *Source: Lecture 37*
>
> *Lee: Theorem 17.35(b)*

^thm-96-6

> [!proof]+ Proof
> *(The idea is from Lecture 37: integrate a bump form supported near $q$, whose pullback lives on the stack of pancakes over $q$; the details are filled in.)* *The pancakes.* Let $V \subseteq N$ and $U_1, \ldots, U_K$ be as in Lemma [[§96 The Degree of a Map#^lem-96-5|§96.5]], with $O = N$. Open subsets of $M$ and $N$ are oriented as in Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]].
>
> *A bump form at $q$.* By Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], with the point $q$ and the open set $V$, there is $\omega \in \Omega^m(N)$ with compact support in $V$ and $\int_N \omega = 1$. So $\deg F = \int_M F^{\ast}\omega$ (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]).
>
> *The pullback.* $(F^{\ast}\omega)_x = 0$ unless $\omega_{F(x)} \neq 0$, so $\operatorname{supp} F^{\ast}\omega \subseteq F^{-1}(\operatorname{supp}\omega) \subseteq F^{-1}(V) = U_1 \sqcup \cdots \sqcup U_K$. If $K = 0$ (the case of an empty preimage was a question in class), $F^{-1}(V) = \varnothing$, so $F^{\ast}\omega = 0$ and $\deg F = 0$. Let $K \ge 1$, and let $\omega_j$ be the form on $M$ that equals $F^{\ast}\omega$ on $U_j$ and $0$ outside $U_j$. On $U_j$ it is the pullback $(F|_{U_j})^{\ast}(\omega|_V)$ by the diffeomorphism $F|_{U_j} : U_j \to V$, whose support $(F|_{U_j})^{-1}(\operatorname{supp}\omega)$ is compact. So $\omega_j$ is the extension by zero of a compactly supported form on $U_j$, which is smooth (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]), and
>
> $$
> F^{\ast}\omega = \sum_{j=1}^K \omega_j ,
> $$
>
> since the $U_j$ are disjoint and $F^{\ast}\omega$ vanishes outside their union.
>
> *One pancake.* $F$ is orientation preserving at every point of $U_j$ if $(-1)^{p_j} = 1$, and orientation reversing at every point of $U_j$ if $(-1)^{p_j} = -1$ (Lemma [[§96 The Degree of a Map#^lem-96-5|§96.5]](3)). The same holds for the diffeomorphism $F|_{U_j} : U_j \to V$ of oriented manifolds, because the positive charts of $U_j$ and $V$ are positive charts of $M$ and $N$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]](2)), so the criterion of Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]] gives the same answer. By Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], used on $M$ and on $N$, and Corollary [[§93 Orientation-Preserving Maps#^cor-93-6|§93.6]],
>
> $$
> \int_M \omega_j = \int_{U_j} (F|_{U_j})^{\ast}(\omega|_V) = (-1)^{p_j} \int_V \omega|_V = (-1)^{p_j} \int_N \omega = (-1)^{p_j} .
> $$
>
> *Conclusion.* $\deg F = \int_M F^{\ast}\omega = \sum_{j=1}^K \int_M \omega_j = \sum_{j=1}^K (-1)^{p_j}$.

^pf-96-6

*Uses:* [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], [[§93 Orientation-Preserving Maps#^cor-93-6|§93.6]], [[§96 The Degree of a Map#^lem-96-5|§96.5]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]]

![[m591-93-4.svg]]

*(Figure after the board's cartoon.)* The stack of pancakes (Lemma [[§96 The Degree of a Map#^lem-96-5|§96.5]]) in the proof of Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]]: a bump form $\omega$ (orange) with integral $1$ near the regular value $q$ pulls back to a bump form on each pancake $U_j$, with integral $+1$ or $-1$.

![[m591-93-a2.gif|600]]

*(Not from lecture; animation added, vault only.)* Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]] on a circle map of degree $1$ with folds, lift $\tilde F(t) = t + 1.3 \sin 2t$. The point $q$ (orange) moves around the target circle; its preimages are the intersections of the graph of $\tilde F$ with the lines $\theta_q + 2\pi n$. Blue points: $\tilde F' > 0$, $F$ orientation preserving there, sign $+1$; red: $\tilde F' < 0$, orientation reversing, sign $-1$ ([[§93 Orientation-Preserving Maps#^lem-93-3|Lem. §93.3]]). The number of preimages jumps between $1$ and $3$ when $q$ crosses a critical value; the signed count stays $1 = \deg F$.

By Sard's theorem (Theorem [[§63 Sard's Theorem#^thm-63-3|§63.3]]) regular values exist, so the formula always applies. The degree is defined globally, by integrals over the whole manifold, and the theorem computes it locally. Something global remains: finding the preimage points, that is, solving $F(p) = q$; once the $p_j$ are known, the signs $(-1)^{p_j}$ are signs of Jacobian determinants (Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]). In particular the degree is an integer, which was not visible from the definition. Consequences include the fundamental theorem of algebra and the Gauss–Bonnet theorem ([[§98 Applications of the Degree|§98]]).

**Transcription note (Lecture 37).** The handwritten statement reads “$\forall\, i = 1, \ldots, k$ let $(-1)^{p_j} = \ldots$”; the index is $j$ throughout, and the number of points is written $K$ here (see the remark *Notation of Lecture 37*).
