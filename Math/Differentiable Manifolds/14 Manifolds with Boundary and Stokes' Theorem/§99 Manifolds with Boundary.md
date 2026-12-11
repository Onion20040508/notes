---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 99
tags: [differentiable-manifolds, math591]
---
← [[§98 Applications of the Degree]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]] · [[§100 Tangent Spaces at Boundary Points]] →

*Stage: boundary — The model space becomes the closed half-space $\mathbb{H}^m$. Smooth maps on its open subsets are restrictions of smooth maps on open subsets of $\mathbb{R}^m$, and diffeomorphisms carry boundary points to boundary points. Copying the definition of a manifold with $\mathbb{H}^m$ in place of $\mathbb{R}^m$ gives manifolds with boundary; the boundary $\partial M$ is a manifold of one dimension less, with empty boundary, and the interior is an ordinary manifold.*

*(Lecture 39, after the end of the injectivity proof, [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]].)* Stokes' theorem, the last topic of the course, needs manifolds with boundary. The plan is to go through the theory again, from the definition of a manifold on, and check what changes when the model space $\mathbb{R}^m$ is replaced by a half-space. Almost nothing changes, except at boundary points.

> [!remark] Remark: Notation of Lecture 39
> - *The half-space.* $\mathbb{H}^m$ is the closed upper half-space (Definition [[§99 Manifolds with Boundary#^def-99-1|§99.1]]), Lee's notation. It is unrelated to the quaternions $\mathbb{H}$ (Definition [[§43 The Unit Quaternions and SU(2)#^def-43-1|§43.1]]); with a superscript $m$, $\mathbb{H}^m$ always means the half-space. $\operatorname{Int}\mathbb{H}^m$ and $\partial\mathbb{H}^m$ are its interior and boundary as a subset of $\mathbb{R}^m$, and $\partial\mathbb{H}^m = \{x^m = 0\}$ is identified with $\mathbb{R}^{m-1}$ by dropping the last coordinate (the board writes $\partial\mathbb{H}^m = \mathbb{R}^{m-1}$).
> - *Open sets.* In the list of the two kinds of open subsets of $\mathbb{H}^m$ ([[§99 Manifolds with Boundary|§99]]), as on the board, $U$ denotes one of the first kind (inside $\operatorname{Int}\mathbb{H}^m$) and $V$ one of the second kind (meeting $\partial\mathbb{H}^m$), with $V = \tilde V \cap \mathbb{H}^m$ for an open $\tilde V \subseteq \mathbb{R}^m$. Elsewhere $V$, $V'$ are open subsets of $\mathbb{H}^m$ of either kind, and $U$, $U_\alpha$ are open subsets of a manifold with boundary, such as chart domains. For an open $V \subseteq \mathbb{H}^m$, $\partial V = V \cap \partial\mathbb{H}^m$. A tilde marks an extension to an open subset of $\mathbb{R}^m$: $\tilde V$, $\tilde F$, $\tilde f$, $\tilde\gamma$. The board's picture of the key fact calls the target of $F$ also $\tilde V$; these notes call it $V'$.
> - *The key fact.* $G = F^{-1} = (g^1, \ldots, g^m)$ is the inverse of a diffeomorphism and $g^m$ its last component; this $G$ has nothing to do with the Gauss map of [[§97 Properties of the Degree|§97]].
> - *Charts.* $(U_\alpha, \varphi_\alpha)$ are the charts of an atlas, with $\alpha$ an index; in the union lemma of [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]], recalled at the start of the lecture, $\alpha$ and $\beta$ are instead the primitives of two forms. $\psi_A$, $\psi_B$ there are a partition of unity, not charts.
> - *Components.* A tangent vector at a boundary point is $v = \sum_i a^i\, \partial/\partial x^i|_p$ in a chart $\varphi = (x^1, \ldots, x^m)$; its last component $a^m$ decides whether it points inward, outward, or along the boundary.
> - *Fields.* Vector fields are bold, as before; $\mathfrak{X}^b(M)$ is the space of fields tangent to the boundary (Definition [[§100 Tangent Spaces at Boundary Points#^def-100-3|§100.3]]).

^rem-99-1

## The Model Space

> [!definition] Definition §99.1: The Half-Space
> The (closed upper) **half-space** of dimension $m \ge 1$ is
>
> $$
> \mathbb{H}^m = \{ (x^1, \ldots, x^m) \in \mathbb{R}^m \mid x^m \ge 0 \} ,
> $$
>
> with the subspace topology. Its **interior** and **boundary**, as a subset of $\mathbb{R}^m$, are
>
> $$
> \operatorname{Int}\mathbb{H}^m = \{ x^m > 0 \} , \qquad \partial\mathbb{H}^m = \{ x^m = 0 \} \cong \mathbb{R}^{m-1} .
> $$
>
> *Source: Lecture 39*
>
> *Lee: Ch. 1, Manifolds with Boundary*

^def-99-1

An open subset of $\mathbb{H}^m$ is of one of *two kinds*:

1. $U \subseteq \operatorname{Int}\mathbb{H}^m$: then $U$ is also open in $\mathbb{R}^m$, and nothing is new;
2. $V = \tilde V \cap \mathbb{H}^m$ with $\tilde V \subseteq \mathbb{R}^m$ open, and $V \cap \partial\mathbb{H}^m \neq \varnothing$.

Every open subset of $\mathbb{H}^m$ is $\tilde V \cap \mathbb{H}^m$ for some open $\tilde V \subseteq \mathbb{R}^m$ (subspace topology); the second kind are those that meet the boundary. For an open $V \subseteq \mathbb{H}^m$ write $\partial V = V \cap \partial\mathbb{H}^m$, an open subset of $\partial\mathbb{H}^m \cong \mathbb{R}^{m-1}$.

![[m591-97-1.svg]]

*(Figure after the board.)* The two kinds of open subsets of $\mathbb{H}^2$ (shaded). $U$ lies in the interior and is open in $\mathbb{R}^2$. $V$ (blue) meets the boundary line: it is the part in $\mathbb{H}^2$ of an open set $\tilde V$ of the plane (the diamond, dashed below the line).

> [!definition] Definition §99.2: Smooth Maps on Open Subsets of the Half-Space
> Let $V \subseteq \mathbb{H}^m$ be open, of the second kind. A map $F : V \to \mathbb{R}^k$ is **smooth** if there are an open $\tilde V \subseteq \mathbb{R}^m$ with $V = \tilde V \cap \mathbb{H}^m$ and a smooth map $\tilde F : \tilde V \to \mathbb{R}^k$ with $F = \tilde F|_V$. On open sets of the first kind, smoothness has its usual meaning.
>
> *Source: Lecture 39*
>
> *Lee: Ch. 1, Smooth Structures on Manifolds with Boundary*

^def-99-2

> [!definition] Definition §99.3: Diffeomorphism between Open Subsets of the Half-Space
> Let $V, V' \subseteq \mathbb{H}^m$ be open. A **diffeomorphism** $F : V \to V'$ is a bijection such that $F$ and $F^{-1}$ are smooth (Definition [[§99 Manifolds with Boundary#^def-99-2|§99.2]]).
>
> *Source: Lecture 39*

^def-99-3

So the definition of a diffeomorphism extends to open sets of the second kind. *(Not from lecture.)* Lee asks for smooth extensions only near each point, not one extension on all of $V$; for maps into $\mathbb{R}^k$ the two versions agree, by gluing local extensions with a partition of unity. Only extensions near single points are used below.

> [!theorem] Lemma §99.1: Taylor Expansions at Boundary Points Are Well Defined
> Let $V \subseteq \mathbb{H}^m$ be open and $f : V \to \mathbb{R}$ smooth, and let $\tilde f$ be any smooth extension of $f$ to an open subset of $\mathbb{R}^m$. Then:
>
> 1. at every $p \in V$, all partial derivatives of $\tilde f$ at $p$ are determined by $f$: they do not depend on the extension, so $f$ has a complete, well-defined Taylor expansion at every point, the expansion of any smooth extension;
> 2. the chain rule holds at every point, boundary points included, for composites of smooth maps between open subsets of half-spaces and Euclidean spaces, with the partial derivatives of (1).
>
> *Source: Lecture 39 · proof filled in*
>
> *Lee: Ch. 1, Smooth Structures on Manifolds with Boundary*

^lem-99-1

> [!proof]+ Proof
> (1) Let $\tilde f : \tilde V \to \mathbb{R}$ be an extension. On the set $\tilde V \cap \operatorname{Int}\mathbb{H}^m = V \cap \operatorname{Int}\mathbb{H}^m$, which is open in $\mathbb{R}^m$, $\tilde f = f$, so every partial derivative $\partial^\alpha \tilde f$ equals $\partial^\alpha f$ there. If $p \in \operatorname{Int}\mathbb{H}^m$ this is the claim. If $p \in \partial\mathbb{H}^m$, then $p + t e_m \in V \cap \operatorname{Int}\mathbb{H}^m$ for small $t > 0$ ($\tilde V$ is open and $p + te_m$ has last coordinate $t > 0$), and by continuity of $\partial^\alpha \tilde f$,
>
> $$
> \partial^\alpha \tilde f(p) = \lim_{t \to 0^+} \partial^\alpha f(p + t e_m) ,
> $$
>
> a limit computed from $f$ alone.
>
> (2) Let $F$ and $G$ be smooth with $G \circ F$ defined near $p$, and let $\tilde F$, $\tilde G$ be smooth extensions near $p$ and near $F(p)$. Near $p$, $\tilde G \circ \tilde F$ is a smooth extension of $G \circ F$, so by (1) the derivative of $G \circ F$ at $p$ is that of $\tilde G \circ \tilde F$, which is $\tilde G'(F(p))\, \tilde F'(p)$ by the ordinary chain rule; by (1) again, $\tilde G'(F(p))$ and $\tilde F'(p)$ are the derivatives of $G$ and $F$.

^pf-99-1

> [!theorem] Lemma §99.2: Diffeomorphism Invariance of Boundary Points
> Let $F : V \to V'$ be a diffeomorphism between open subsets of $\mathbb{H}^m$. Then $F$ maps boundary points to boundary points and interior points to interior points:
>
> $$
> F(\partial V) = \partial V' , \qquad F(V \cap \operatorname{Int}\mathbb{H}^m) = V' \cap \operatorname{Int}\mathbb{H}^m ,
> $$
>
> and $F|_{\partial V} : \partial V \to \partial V'$ is a diffeomorphism of open subsets of $\mathbb{R}^{m-1}$.
>
> *Source: Lecture 39*
>
> *Lee: Theorem 1.46 (proved differently)*

^lem-99-2

> [!proof]+ Proof
> *(The chain-rule step is filled in.)* Suppose, for a contradiction, that $p \in \partial V$ and $q = F(p) \in \operatorname{Int}\mathbb{H}^m$. Let
>
> $$
> G = F^{-1} = (g^1, \ldots, g^m) : V' \to V .
> $$
>
> Since $q$ is an interior point, $V'$ contains an open ball $B \subseteq \operatorname{Int}\mathbb{H}^m$ around $q$, on which $G$ is smooth in the ordinary sense. The last component is nonnegative, $g^m \ge 0$, because $G$ maps back into the half-space; and $g^m(q) = x^m(p) = 0$. So $q$ is a minimum of $g^m$ at an interior point of $B$, and
>
> $$
> \nabla g^m(q) = \vec 0 .
> $$
>
> A whole row of the Jacobian matrix $G'(q)$ is zero, so $G'(q)$ is singular. On the other hand, let $\tilde F$ be a smooth extension of $F$ near $p$; shrinking $B$, $\tilde F \circ G = \mathrm{id}$ on $B$, and the chain rule (Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]](2)) gives $\tilde F'(p)\, G'(q) = I$, so $G'(q)$ is invertible. This contradicts the assumption that $F$ is a diffeomorphism. Hence $F(\partial V) \subseteq \partial V'$, and applying this to $F^{-1}$ gives equality; the statement about interior points follows by taking complements, since $F$ is a bijection. Finally $F|_{\partial V}$ is the restriction to the hyperplane of the smooth map $\tilde F$ (in its first $m - 1$ components), so it is smooth, and so is its inverse $F^{-1}|_{\partial V'}$.

^pf-99-2

*Uses:* [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]

Much of this theory can also be done in the continuous category, with homeomorphisms in place of diffeomorphisms, at the cost of considerably more point-set topology. *(Not from lecture: the topological invariance of the boundary is Lee's Theorem 1.37, whose proof uses de Rham cohomology, Lee's Problem 17-9; compare the invariance of dimension, Theorem [[§2 Topological Manifolds#^thm-2-1|§2.1]]. Lee's proof of the smooth version, Theorem 1.46, uses the inverse function theorem instead of the minimum.)*

![[m591-97-2.svg]]

*(Figure after the board.)* Lemma [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]: a diffeomorphism $F : V \to V'$ of open subsets of $\mathbb{H}^m$ takes a boundary point $p$ to a boundary point, never to an interior point $q$; it restricts to a diffeomorphism $\partial V \cong \partial V'$.

## Manifolds with Boundary

The definition of a manifold is copied, with $\mathbb{H}^m$ in place of $\mathbb{R}^m$.

> [!definition] Definition §99.4: Manifold with Boundary
> A (smooth) **manifold with boundary** of dimension $m$ is a second countable Hausdorff space $M$, locally homeomorphic to open subsets of $\mathbb{H}^m$, together with a maximal atlas $\{(U_\alpha, \varphi_\alpha)\}$ of homeomorphisms
>
> $$
> \varphi_\alpha : U_\alpha \to V_\alpha \subseteq \mathbb{H}^m \quad (V_\alpha \text{ open, of either kind})
> $$
>
> such that for all $\alpha, \beta$ the transition map $\varphi_\alpha \circ \varphi_\beta^{-1}$ is a diffeomorphism (Definition [[§99 Manifolds with Boundary#^def-99-3|§99.3]]).
>
> *Source: Lecture 39*
>
> *Lee: Ch. 1, Smooth Structures on Manifolds with Boundary*

^def-99-4

Here the transition map is defined on $\varphi_\beta(U_\alpha \cap U_\beta)$, as in Definition [[§17 Differentiable Structures#^def-17-4|§17.4]], and maximal atlases are as in Definition [[§17 Differentiable Structures#^def-17-10|§17.10]]. *(Not from lecture.)* Every manifold is a manifold with boundary, with empty boundary: $\mathbb{R}^m$ is diffeomorphic to $\operatorname{Int}\mathbb{H}^m$ by $(x', x^m) \mapsto (x', e^{x^m})$, so charts into $\mathbb{R}^m$ become charts into $\operatorname{Int}\mathbb{H}^m$. Smooth functions and smooth maps between manifolds with boundary are defined through charts exactly as in Definitions [[§19 Smooth Functions and Smooth Maps#^def-19-2|§19.2]] and [[§19 Smooth Functions and Smooth Maps#^def-19-3|§19.3]], with smoothness on open subsets of $\mathbb{H}^m$ as in Definition [[§99 Manifolds with Boundary#^def-99-2|§99.2]], applied to coordinate representations.

> [!theorem] Proposition §99.3: The Boundary Is Well Defined
> Let $M$ be a manifold with boundary and $p \in M$. If one chart $\varphi = (x^1, \ldots, x^m)$ at $p$ has $x^m(p) = 0$, then every chart at $p$ does. So the *boundary* of $M$,
>
> $$
> \partial M = \{ p \in M \mid \text{there is a smooth chart } \varphi : U \to \mathbb{H}^m,\ \varphi = (x^1, \ldots, x^m),\ p \in U,\ x^m(p) = 0 \} ,
> $$
>
> is a well-defined subset of $M$, and $\varphi(U \cap \partial M) = \varphi(U) \cap \partial\mathbb{H}^m$ for every chart $(U, \varphi)$.
>
> *Source: Lecture 39*
>
> *Lee: Theorem 1.46*

^prop-99-3

> [!proof]+ Proof
> If $(U, \varphi)$ and $(U', \varphi')$ are charts at $p$, the transition map $\varphi' \circ \varphi^{-1} : \varphi(U \cap U') \to \varphi'(U \cap U')$ is a diffeomorphism of open subsets of $\mathbb{H}^m$, so by Lemma [[§99 Manifolds with Boundary#^lem-99-2|§99.2]] it maps $\varphi(p)$ into $\partial\mathbb{H}^m$ if and only if $\varphi(p) \in \partial\mathbb{H}^m$. The last statement is the first applied at each point of $U$.

^pf-99-3

*Uses:* [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]

> [!theorem] Proposition §99.4: The Boundary Is a Manifold
> Let $M$ be an $m$-manifold with boundary. Restricting charts makes $\partial M$ a manifold of dimension $m - 1$: for each chart $(U, \varphi)$ of $M$ with $U \cap \partial M \neq \varnothing$, the map
>
> $$
> \varphi|_{U \cap \partial M} : U \cap \partial M \to \varphi(U) \cap \partial\mathbb{H}^m \subseteq \mathbb{R}^{m-1}
> $$
>
> is a chart, and these charts form a smooth atlas. In particular $\partial(\partial M) = \varnothing$.
>
> *Source: Lecture 39*
>
> *Lee: Theorem 5.11*

^prop-99-4

> [!proof]+ Proof
> *(The lecture gave the reason: charts map boundary points to boundary points, and restricting them to the boundary gives coordinates on the boundary; the details are filled in.)* $\partial M$ is Hausdorff and second countable as a subspace of $M$. By Proposition [[§99 Manifolds with Boundary#^prop-99-3|§99.3]], $\varphi(U \cap \partial M) = \varphi(U) \cap \partial\mathbb{H}^m$, an open subset of $\partial\mathbb{H}^m \cong \mathbb{R}^{m-1}$, and the restriction of the homeomorphism $\varphi$ is a homeomorphism onto it. The transition map between two such charts is the restriction of the transition map $\varphi' \circ \varphi^{-1}$ of $M$ to the boundary, a diffeomorphism by Lemma [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]. So the restricted charts form a smooth atlas of dimension $m - 1$. Their images are open subsets of $\mathbb{R}^{m-1}$, not of a half-space, so no point of $\partial M$ is a boundary point of $\partial M$.

^pf-99-4

*Uses:* [[§99 Manifolds with Boundary#^prop-99-3|§99.3]], [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]

> [!remark] Remark: Boundaries and the Operator $d$
> The rule $\partial(\partial M) = \varnothing$ is dual to $d \circ d = 0$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]]); the duality shows up in Stokes' theorem. Which manifolds arise as boundaries of compact manifolds is a much studied topological question. *(Not from lecture: the duality is between chains, with the boundary operator, and forms, with $d$, and Stokes' theorem $\int_M d\omega = \int_{\partial M} \omega$ is its statement; the second question is the subject of cobordism theory.)*

^rem-99-2

> [!definition] Definition §99.5: Interior of a Manifold with Boundary
> The **interior** of a manifold with boundary $M$ is $\operatorname{Int}(M) = M \setminus \partial M$.
>
> *Source: Lecture 39*
>
> *Lee: Exercise 1.44*

^def-99-5

> [!theorem] Proposition §99.5: The Interior Is a Manifold
> $\operatorname{Int}(M)$ is an open subset of $M$, and the charts of $M$, restricted to it, make it a manifold (without boundary) of dimension $m$.
>
> *Source: Lecture 39 · proof filled in*
>
> *Lee: Exercise 1.44*

^prop-99-5

> [!proof]+ Proof
> By Proposition [[§99 Manifolds with Boundary#^prop-99-3|§99.3]], $U \cap \operatorname{Int}(M) = \varphi^{-1}(\operatorname{Int}\mathbb{H}^m)$ for every chart $(U, \varphi)$, an open subset of $U$; so $\operatorname{Int}(M)$ is open in $M$. The restriction of $\varphi$ to this set maps onto $\varphi(U) \cap \operatorname{Int}\mathbb{H}^m$, an open subset of $\mathbb{R}^m$, so these restrictions are charts into $\mathbb{R}^m$. Their transition maps are restrictions of transition maps of $M$ to open subsets of $\operatorname{Int}\mathbb{H}^m$, where smoothness in the sense of Definition [[§99 Manifolds with Boundary#^def-99-2|§99.2]] is ordinary smoothness. $\operatorname{Int}(M)$ is Hausdorff and second countable as a subspace of $M$.

^pf-99-5

*Uses:* [[§99 Manifolds with Boundary#^prop-99-3|§99.3]], [[§99 Manifolds with Boundary#^def-99-2|Def. §99.2]]

So the interior of a manifold with boundary is a manifold of the kind studied so far, and nothing new happens at interior points.

> [!example] Example §99.1: The Closed Interval
> $M = [0, 1]$ is a $1$-manifold with boundary, with the two charts $\varphi_0(x) = x$ on $[0, 1)$ and $\varphi_1(x) = 1 - x$ on $(0, 1]$, both onto $[0, 1)$, open in $\mathbb{H}^1 = [0, \infty)$. The transition map is $x \mapsto 1 - x$ on $(0, 1)$, a diffeomorphism. $\partial M = \{0, 1\}$, a $0$-manifold, and $\operatorname{Int}(M) = (0, 1)$. Likewise, the closed unit ball $\overline{B} = \{ x \in \mathbb{R}^m : |x| \le 1 \}$ is an $m$-manifold with boundary $\partial\overline{B} = S^{m-1}$. *(Filled in.)* Its charts are the identity of the open ball $\{|x| < 1\}$ and, for each chart $(V, \sigma)$ of $S^{m-1}$, the map $x \mapsto \big( \sigma(x/|x|),\, 1 - |x| \big)$ on $\{ x : \tfrac12 < |x| \le 1,\ x/|x| \in V \}$. The latter is a homeomorphism onto $\sigma(V) \times [0, \tfrac12)$, which is open in $\mathbb{H}^m$, with inverse $(y, s) \mapsto (1 - s)\, \sigma^{-1}(y)$; its last coordinate $1 - |x|$ is $0$ exactly on $S^{m-1}$. The transition map between two such charts is $(y, s) \mapsto \big( \sigma' \circ \sigma^{-1}(y),\, s \big)$, which extends smoothly to $s \in (-\tfrac12, \tfrac12)$; the transition maps with the identity chart are defined on open subsets of $\{|x| < 1\}$, where they are smooth in the ordinary sense ($x \mapsto x/|x|$ is smooth into $S^{m-1}$, Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]]). Also $\mathbb{H}^m$ itself, with the identity chart, has boundary $\partial\mathbb{H}^m$ as in Definition [[§99 Manifolds with Boundary#^def-99-1|§99.1]].
>
> *Source: not from lecture*
>
> *Lee: Ch. 1, Manifolds with Boundary*

^ex-99-1

**Transcription notes (Lecture 39, boundary).** (1) The handwritten list of the two kinds of open sets ends “$V = \tilde V \cap \mathbb{H}^m$, $\tilde V \subseteq \mathbb{R}^m$ open and $V \cap \partial\mathbb{H}^m = \varnothing$”; the second kind are the open sets that *meet* the boundary, $V \cap \partial\mathbb{H}^m \neq \varnothing$ (those that miss it are of the first kind). (2) The statement and set-up of the key fact are from the board and the handwritten notes. (3) In the definition, “a topological manifold” was corrected to “a second countable Hausdorff space, locally homeomorphic to open sets in $\mathbb{H}^m$”. (4) In the picture of the key fact, the target of $F$ is labelled $\tilde V$ on the board and $V'$ here (see the notation remark).
