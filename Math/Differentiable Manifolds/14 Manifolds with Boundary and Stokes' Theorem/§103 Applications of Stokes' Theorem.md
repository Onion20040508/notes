---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 103
tags: [differentiable-manifolds, math591]
---
← [[§102 Stokes' Theorem]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]] · [[§104 What We Did Not Do]] →

*Stage: Stokes — A map to an $(m-1)$-manifold that extends over $M$ has degree zero on a connected boundary $\partial M$; with several boundary components, the degrees add up to zero, the contour deformation of calculus. Consequences: $z \mapsto z^n$ does not extend from the sphere to the ball, and Brouwer's fixed point theorem.*

*(Lecture 40, continued.)* Of the many applications of Stokes' theorem, the lecture gave one to degree theory, which closes the circle of Chapter 13.

> [!theorem] Theorem §103.1: Maps That Extend over $M$ Have Degree Zero on $\partial M$
> Let $M$ be a compact, connected, oriented manifold with boundary of dimension $m \ge 2$, whose boundary $\partial M$ is nonempty and connected, with the boundary orientation. Let $N$ be a compact, connected, oriented manifold of dimension $m - 1$, and $\tilde F : M \to N$ a smooth map. Then $F = \tilde F|_{\partial M} : \partial M \to N$ has
>
> $$
> \deg F = 0 .
> $$
>
> *Source: Lecture 40*
>
> *Lee: Theorem 17.38*

^thm-103-1

$\partial M$ is compact, being closed in the compact $M$ (its complement $\operatorname{Int}(M)$ is open), and it is an oriented manifold of dimension $m - 1$, so $F$ is a map between compact, connected, oriented manifolds of the same dimension and has a degree (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]). The theorem is used backwards: given a map $F$ from a manifold to $N$ of the same dimension, if that manifold happens to be the boundary of some other manifold $M$, and $F$ extends to $M$, then the degree of $F$ is zero. The hypothesis that $\partial M$ is connected was added in the lecture after a student's question; without it, see Corollary [[§103 Applications of Stokes' Theorem#^cor-103-2|§103.2]].

> [!proof]+ Proof
> ![[m591-103-1.svg]]
>
> $$
> F = \tilde F \circ \iota .
> $$
>
> Let $\eta \in \Omega^{m-1}(N)$ be a top-degree form on $N$. By the characteristic property of the degree (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]), $\int_{\partial M} F^{\ast}\eta = \deg F \int_N \eta$. On the other hand, $F^{\ast}\eta = \iota^{\ast}\tilde F^{\ast}\eta$ (Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]]), and by Stokes' theorem (Theorem [[§102 Stokes' Theorem#^thm-102-1|§102.1]]) and since $d$ commutes with pullbacks,
>
> $$
> \int_{\partial M} F^{\ast}\eta = \int_{\partial M} \iota^{\ast}\big(\tilde F^{\ast}\eta\big) = \int_M d\big(\tilde F^{\ast}\eta\big) = \int_M \tilde F^{\ast}(d\eta) = 0 ,
> $$
>
> because $d\eta = 0$: it is an $m$-form on the $(m-1)$-manifold $N$. Choosing $\eta$ with $\int_N \eta = 1$ (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]) gives $\deg F = 0$.

^pf-103-1

*Uses:* [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§102 Stokes' Theorem#^thm-102-1|§102.1]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]

![[m591-103-2.svg]]

*(Figure after the board.)* Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]]: a map $F$ on the boundary of $M$ that extends to a map $\tilde F$ on all of $M$ has degree zero.

> [!example] Example §103.1: The Maps $z \mapsto z^n$ Do Not Extend to the Ball
> For $n \ge 1$, the map $F_n : \mathbb{CP}^1 \to \mathbb{CP}^1$, $z \mapsto z^n$ (Example [[§98 Applications of the Degree#^ex-98-2|§98.2]]), regarded as a map $S^2 \to \mathbb{CP}^1$ by $\mathbb{CP}^1 \cong S^2$ (Proposition [[§18 Projective Spaces as Smooth Manifolds#^prop-18-4|§18.4]]), does not extend to a smooth map from the closed ball $\bar B^3$ to $\mathbb{CP}^1$.
>
> *Source: Lecture 40*

^ex-103-1

> [!proof]+ Proof
> *(The orientation check is filled in.)* $\bar B^3$ is a compact, connected, oriented $3$-manifold with boundary $S^2$, which is connected (Example [[§99 Manifolds with Boundary#^ex-99-1|§99.1]]), and $\mathbb{CP}^1$ is a compact, connected, oriented $2$-manifold. Whatever orientation $S^2$ receives from the diffeomorphism with $\mathbb{CP}^1$ compared with the boundary orientation, the degree of $F_n$ is $\pm n \neq 0$: reversing the orientation of the domain changes the sign of every term in Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]]. By Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]], an extension would force degree $0$.

^pf-ex-103-1

*Uses:* [[§99 Manifolds with Boundary#^ex-99-1|Ex. §99.1]], [[§96 The Degree of a Map#^thm-96-6|§96.6]], [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]]

*Disconnected boundaries.* A student asked whether the boundary has to be connected, for instance for a cylinder. For the theorem as stated it does; without it, Stokes' theorem gives the contour-deformation arguments of calculus. Let $M$ be a cylinder, possibly with topology inside it, with $\partial M = B_1 \sqcup B_2$. Integration over the disconnected boundary is the sum of the integrals over its components. If $\eta$ is a closed $(m-1)$-form on $M$, Stokes' theorem gives

$$
\int_{B_1} \iota^{\ast}\eta + \int_{B_2} \iota^{\ast}\eta = \int_M d\eta = 0 ,
$$

and the boundary orientations of $B_1$ and $B_2$, compared by sliding one end along the cylinder to the other, are opposite: the outward directions at the two ends point in opposite senses along the cylinder. Reversing the orientation of $B_1$, the two integrals are *equal*: the flux of a closed form across $B_1$ is the flux across $B_2$. This is Gauss's law, and the contour deformation of complex analysis and calculus.

![[m591-103-3.svg]]

*(Figure after the board.)* A cylinder $M$ with topology inside; its boundary has two components, whose boundary orientations (arrows) are opposite when the two ends are compared along the cylinder. For a closed form the integrals over $B_1$ and $B_2$ cancel.

> [!theorem] Corollary §103.2: Several Boundary Components
> In Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]], drop the assumption that $\partial M$ is connected, and let $B_1, \ldots, B_k$ be its components, each with the boundary orientation. Then
>
> $$
> \sum_{i=1}^k \deg\big( \tilde F|_{B_i} \big) = 0 .
> $$
>
> *Source: not from lecture · filled in*

^cor-103-2

> [!proof]+ Proof
> The components of the compact manifold $\partial M$ are open and closed in it, hence compact and finite in number, and each is a compact, connected, oriented $(m-1)$-manifold, so the degrees are defined. With $\int_N \eta = 1$, the computation in the proof of Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]] gives $0 = \int_{\partial M} F^{\ast}\eta = \sum_i \int_{B_i} (\tilde F|_{B_i})^{\ast}\eta = \sum_i \deg(\tilde F|_{B_i})$.

^pf-103-2

*Uses:* [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]]

> [!theorem] Theorem §103.3: Brouwer Fixed Point Theorem
> Let $\bar B^n \subseteq \mathbb{R}^n$ be the closed unit ball, $n \ge 1$. Every smooth map $F : \bar B^n \to \bar B^n$ has a fixed point: there is $p \in \bar B^n$ with $F(p) = p$.
>
> *Source: Lecture 40 · filled in*
>
> *Lee: Theorem 17.39*

^thm-103-3

The theorem holds for every continuous map from the ball to itself (Lee, Theorem 17.39); the proof here, as in the lecture, is for smooth maps. *(Not from lecture: the continuous case follows, as in Lee, from the continuous version of Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]], Lee's Theorem 17.38, which approximates continuous maps by smooth ones.)* An illustration in dimension $2$: a map of Michigan lying somewhere in Michigan has a point lying exactly on top of the place that it represents.

> [!proof]+ Proof
> *(The case $n = 1$, the smoothness of the homotopy and the nonvanishing of its denominator are filled in.)* For $n = 1$, $x \mapsto F(x) - x$ is $\ge 0$ at $-1$ and $\le 0$ at $1$, so it vanishes somewhere by the intermediate value theorem. Let $n \ge 2$ and suppose, for a contradiction, that $F(p) \neq p$ for all $p$. Define
>
> $$
> G : \bar B^n \to S^{n-1} , \qquad G(p) = \frac{p - F(p)}{\| p - F(p) \|} .
> $$
>
> $G$ is smooth, because $p - F(p)$ never vanishes. By Theorem [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]], applied to $M = \bar B^n$, whose boundary $S^{n-1}$ is connected for $n \ge 2$, and $N = S^{n-1}$, the restriction $G|_{S^{n-1}} : S^{n-1} \to S^{n-1}$ has degree $0$. But it is homotopic to the identity, by putting a $t$ in front of $F$:
>
> $$
> \Phi(t, p) = \frac{p - tF(p)}{\| p - tF(p) \|} , \qquad \Phi(1, p) = G|_{S^{n-1}}(p) , \qquad \Phi(0, p) = p .
> $$
>
> The denominator does not vanish on $[0, 1] \times S^{n-1}$: for $t < 1$, $\|tF(p)\| \le t < 1 = \|p\|$; for $t = 1$, $F(p) \neq p$. By compactness, $\|p - tF(p)\|$ stays positive for $t$ in an open interval containing $[0, 1]$, so $\Phi$ is smooth there, as Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]] requires (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]]). With the same orientation on source and target, the identity has degree $1$, and the degree is a homotopy invariant (Proposition [[§97 Properties of the Degree#^prop-97-2|§97.2]]), so $0 = 1$, a contradiction.

^pf-103-3

*Uses:* [[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|Def. §89.2]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|Def. §89.1]], [[§97 Properties of the Degree#^prop-97-2|§97.2]]

> [!remark]- Connections
> - The case $n = 2$ for continuous maps, by the fundamental group and the no-retraction theorem: [[§34 Retractions and Fixed Points#^thm-34-7|Topology Thm. §34.7]].

![[m591-103-4.svg]]

*(Not from lecture; figure added.)* The map $G$ in the proof of Theorem [[§103 Applications of Stokes' Theorem#^thm-103-3|§103.3]]. If $F$ had no fixed point, $p - F(p)$ (dashed, from $F(p)$ to $p$) would never vanish, and its direction, the unit vector $G(p)$ drawn from the centre (blue), would be a smooth map from the ball to the sphere. Following the ray from $F(p)$ through $p$ to the sphere (dotted) gives instead a point $r(p)$ of the sphere, a retraction of the ball onto it; Lee's proof and the lecture use the unit vector $G(p)$, which needs no intersection with the sphere.

**Transcription notes (Lecture 40, applications).** (1) The handwritten theorem assumes $N$ connected and oriented; for the degree to be defined $N$ must also be compact, as in Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], and $\partial M$ must be connected (and nonempty), as Uribe added after the student's question. (2) The cylinder's boundary is written “$\partial M = B_1 \cap B_2$”; it is the disjoint union $B_1 \sqcup B_2$. (3) In the proof of Brouwer's theorem, the sign of the homotopy was first put in the wrong place and corrected in class; with $\Phi(t, p) = (p - tF(p))/\|p - tF(p)\|$, as written here and in the handwritten notes, $t = 0$ gives the identity and $t = 1$ gives $G|_{S^{n-1}}$. (4) “$F_n$ does not extend to the ball if $n \neq 0$”: here $n \ge 1$ as in Example [[§98 Applications of the Degree#^ex-98-2|§98.2]].
