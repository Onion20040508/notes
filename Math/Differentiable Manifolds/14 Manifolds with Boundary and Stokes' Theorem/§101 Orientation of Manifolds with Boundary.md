---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 101
tags: [differentiable-manifolds, math591]
---
← [[§100 Tangent Spaces at Boundary Points]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]] · [[§102 Stokes' Theorem]] →

*Stage: boundary — Orientations of manifolds with boundary are defined exactly as before. An orientation of $M$ induces one on $\partial M$ by the rule “outward-pointing vector first”. On the half-space this rule orients $\partial\mathbb{H}^m = \mathbb{R}^{m-1}$ by $(-1)^m dx^1 \wedge \cdots \wedge dx^{m-1}$, the sign that makes Stokes' theorem come out right.*

*(Lecture 40, the last lecture of the course.)* The definition of an orientation does not change for manifolds with boundary. At every point, boundary points included, the tangent space is $m$-dimensional, with the frame $\partial/\partial x^1|_p, \ldots, \partial/\partial x^m|_p$ of a chart (Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-1|§100.1]]), and the transition functions have $m \times m$ Jacobians. So oriented atlases, orientations and positive bases are defined as in Definitions [[§90 Orientability#^def-90-2|§90.2]], [[§90 Orientability#^def-90-3|§90.3]] and [[§92 Orientation Forms#^def-92-3|§92.3]], with charts into $\mathbb{H}^m$ and Jacobians at boundary points taken as in Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]. What is new is an orientation of the boundary.

> [!remark] Remark: Notation of Lecture 40
> - *Bases.* $(v_1, \ldots, v_{m-1})$ is an ordered basis of $T_p(\partial M)$ and $w \in T_pM$ an outward-pointing vector (Definition [[§100 Tangent Spaces at Boundary Points#^def-100-1|§100.1]]); $(w, v_1, \ldots, v_{m-1})$ is the basis of $T_pM$ with $w$ put first.
> - *Inclusion.* $\iota : \partial M \hookrightarrow M$ is the inclusion. The board writes $\int_{\partial M} \omega$ for $\int_{\partial M} \iota^{\ast}\omega$.
> - *Components of an $(m-1)$-form.* In the half-space, $\omega = \sum_j (-1)^{j+1} f_j\, dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$, as in Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]]; the board writes $f^j$ with an upper index. $x' = (x^1, \ldots, x^{m-1})$.
> - *Maps.* $\tilde F : M \to N$ is a map on a manifold with boundary and $F = \tilde F|_{\partial M}$ its restriction; the tilde marks the extension, as in Lecture 39. $\eta$ is a top-degree form on $N$, of degree $m - 1$.
> - *Brouwer.* In Brouwer's theorem the dimension is $n$ and $\bar B^n \subseteq \mathbb{R}^n$ is the closed unit ball; $n$ there is unrelated to the manifold $N$. $G$ there is a map to the sphere, neither the Gauss map nor a second map of a composite; $\Phi$ is a homotopy.
> - *Boundary components.* $B_1$, $B_2$ are components of $\partial M$ in the paragraph on disconnected boundaries in [[§103 Applications of Stokes' Theorem|§103]]; they are not balls.

^rem-101-1

> [!theorem] Proposition §101.1: The Boundary Orientation
> Let $M$ be an oriented manifold with boundary of dimension $m \ge 2$. Then $\partial M$ is orientable, and it has the following orientation, the *boundary orientation* (or induced orientation): for $p \in \partial M$, an ordered basis $(v_1, \ldots, v_{m-1})$ of $T_p(\partial M)$ is positive if and only if, for every outward-pointing $w \in T_pM$,
>
> $$
> (w, v_1, \ldots, v_{m-1}) \ \text{ is a positive basis of } T_pM .
> $$
>
> The condition does not depend on the outward vector $w$: it holds for every $w$ if it holds for one. The rule to remember: “outward-pointing vector first”.
>
> *Source: Lecture 40 · filled in*
>
> *Lee: Proposition 15.24*

^prop-101-1

The lecture stated two facts and accepted them without proof: the condition does not depend on $w$, and the rule is an orientation of $\partial M$. The independence is checked right below; that the rule is an orientation is Corollary [[§101 Orientation of Manifolds with Boundary#^cor-101-3|§101.3]], after the computation on the half-space. The rule generalizes the orientation of $S^n$ as the boundary of the ball ([[§93 Orientation-Preserving Maps|§93]], the remark after Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]]).

> [!proof]+ Proof of the independence of $w$
> Let $w$, $w'$ be outward pointing. In a chart, their last components $a^m$, $a'^m$ are negative, so $c = a'^m / a^m > 0$ and $u = w' - c\,w$ has last component $0$: $u \in T_p(\partial M)$ (Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-2|§100.2]]), say $u = \sum_i u^i v_i$. The matrix expressing $(w', v_1, \ldots, v_{m-1})$ in the basis $(w, v_1, \ldots, v_{m-1})$ is
>
> $$
> \begin{pmatrix} c & 0 \\ u & I_{m-1} \end{pmatrix} , \qquad \det = c > 0 ,
> $$
>
> so the two bases are consistently oriented (Definition [[§92 Orientation Forms#^def-92-2|§92.2]]), and one is positive exactly when the other is. For a given $w$, exactly one of the two orientation classes of bases of $T_p(\partial M)$ satisfies the condition, since changing the class of $(v_1, \ldots, v_{m-1})$ changes the class of $(w, v_1, \ldots, v_{m-1})$. So the rule chooses an orientation of each tangent space $T_p(\partial M)$.

^pf-101-1

*Uses:* [[§100 Tangent Spaces at Boundary Points#^prop-100-2|§100.2]], [[§92 Orientation Forms#^def-92-2|Def. §92.2]]

![[m591-101-1.svg]]

*(Figure after the board.)* Proposition [[§101 Orientation of Manifolds with Boundary#^prop-101-1|§101.1]] for $m = 2$: $v_1$ spans $T_p(\partial M)$ and $w$ points out of $M$. The basis $(v_1)$ of $T_p(\partial M)$ is positive when $(w, v_1)$ is positive in $T_pM$; for the standard orientation of the plane, the boundary orientation of a region runs counterclockwise around it, keeping the region on the left.

![[m591-101-a1.gif|480]]

*(Not from lecture; animation added, vault only.)* [[§101 Orientation of Manifolds with Boundary#^prop-101-1|Proposition §101.1]] on the annulus $M = \{1 \le |x| \le 2\}$ with the standard orientation of the plane. On the outer circle the outward vector $w$ (red) points away from the origin and the positive tangent $v$ (blue), with $\det(w, v) > 0$, runs counterclockwise; on the inner circle $w$ points toward the origin, and $v$ runs clockwise. In both cases a walker in the direction $v$ has $M$ on the left. The two boundary circles receive opposite orientations as circles in the plane, as the two ends of the cylinder in [[§103 Applications of Stokes' Theorem|§103]].

> [!theorem] Lemma §101.2: The Boundary Orientation of the Half-Space
> Orient $\mathbb{H}^m$ ($m \ge 2$) as usual, with orientation form $dx^1 \wedge \cdots \wedge dx^m$, and identify $\mathbb{R}^{m-1}$ with $\partial\mathbb{H}^m$ by $x' \mapsto (x', 0)$. Then
>
> $$
> (-1)^m\, dx^1 \wedge \cdots \wedge dx^{m-1}
> $$
>
> is an orientation form for the boundary orientation of $\partial\mathbb{H}^m$. So the boundary orientation of $\mathbb{R}^{m-1}$ is the standard one if $m$ is even and the opposite one if $m$ is odd.
>
> *Source: Lecture 40*
>
> *Lee: Example 15.26*

^lem-101-2

> [!proof]+ Proof
> The vector $-\partial/\partial x^m$ is outward pointing. By definition, $\partial/\partial x^1, \ldots, \partial/\partial x^{m-1}$ is positive for the boundary orientation if and only if
>
> $$
> -\frac{\partial}{\partial x^m}, \ \frac{\partial}{\partial x^1}, \ \ldots, \ \frac{\partial}{\partial x^{m-1}}
> $$
>
> is positive in $\mathbb{H}^m$ for its standard orientation. Moving $\partial/\partial x^m$ past the other $m - 1$ vectors takes $m - 1$ transpositions, and there is one more sign from the minus: the basis is $(-1)^m$ times positive. So $\partial/\partial x^1, \ldots, \partial/\partial x^{m-1}$ is positive exactly when $(-1)^m = 1$. The form $(-1)^m dx^1 \wedge \cdots \wedge dx^{m-1}$ takes the value $(-1)^m$ on this basis, so it is positive exactly on the positive bases of the boundary orientation, and it vanishes nowhere: it is an orientation form for it (Definition [[§92 Orientation Forms#^def-92-1|§92.1]]). The sign has two sources: the minus sign of the outward vector, and the $m - 1$ positions that $\partial/\partial x^m$ moves past.

^pf-101-2

*Uses:* [[§92 Orientation Forms#^def-92-1|Def. §92.1]]

![[m591-101-2.svg]]

*(Figure after the board.)* Lemma [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]]: along $\partial\mathbb{H}^m$ the outward direction is $-\partial/\partial x^m$, and it is put first.

> [!theorem] Corollary §101.3: The Boundary Orientation Is an Orientation
> Let $M$ be an oriented manifold with boundary, $m \ge 2$.
>
> 1. If $(U, \varphi)$ is a positive chart of $M$ that meets $\partial M$, then the restriction $\varphi|_{U \cap \partial M} : U \cap \partial M \to \varphi(U) \cap \partial\mathbb{H}^m$ is orientation preserving, for the boundary orientations of $\partial M$ and of $\partial\mathbb{H}^m$.
> 2. The pointwise rule of Proposition [[§101 Orientation of Manifolds with Boundary#^prop-101-1|§101.1]] is an orientation of $\partial M$: the charts $R \circ \varphi|_{U \cap \partial M}$, with $(U, \varphi)$ positive and $R$ the identity if $m$ is even and $R(x^1, x^2, \ldots, x^{m-1}) = (-x^1, x^2, \ldots, x^{m-1})$ if $m$ is odd, form an oriented atlas of $\partial M$ whose positive bases are those of the rule.
>
> *Source: not from lecture · filled in*
>
> *Lee: Proposition 15.24*

^cor-101-3

> [!proof]+ Proof
> Positive charts cover $M$: near any point a chart can be made positive on a connected neighbourhood by composing with $(x^1, \ldots, x^m) \mapsto (-x^1, x^2, \ldots, x^m)$, which preserves $\mathbb{H}^m$ since $m \ge 2$.
>
> (1) Let $p \in U \cap \partial M$ and $L = d\varphi_p$. It maps positive bases of $T_pM$ to positive bases of $\mathbb{R}^m$ (the chart is positive), maps $T_p(\partial M)$ onto $T_{\varphi(p)}(\partial\mathbb{H}^m)$ (it is the differential of the restriction there), and maps an outward vector $w$ to an outward vector, since in the chart $\varphi$ the components of $w$ and of $Lw$ are the same numbers. So for a basis $(v_i)$ of $T_p(\partial M)$:
>
> $$
> \begin{aligned}
> (v_i) \text{ positive} &\iff (w, v_1, \ldots, v_{m-1}) \text{ positive} \\
> &\iff (Lw, Lv_1, \ldots, Lv_{m-1}) \text{ positive} \iff (Lv_i) \text{ positive},
> \end{aligned}
> $$
>
> the last step by the definition of the boundary orientation of $\partial\mathbb{H}^m$.
>
> (2) By (1) and Lemma [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]], the chart $R \circ \varphi|_{U \cap \partial M}$ maps positive bases of the boundary orientation to bases on which $dx^1 \wedge \cdots \wedge dx^{m-1}$ is positive: $R$ changes the sign of this form exactly when $(-1)^m = -1$. So all these charts are positive for the pointwise rule, and the transition map between two of them maps standard-positive bases to standard-positive bases: its Jacobian determinant is positive. They cover $\partial M$, so they form an oriented atlas, which determines an orientation (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]]); its positive bases are those of the rule.

^pf-101-3

*Uses:* [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]]

*(Not from lecture.)* *Dimension $1$.* For $m = 1$ the boundary is a $0$-manifold, a discrete set of points, and an orientation of it is a choice of sign $\pm 1$ at each point; the rule says that $p \in \partial M$ is positive when an outward vector at $p$ is a positive basis of $T_pM$. For $M = [a, b]$ with the standard orientation, $b$ is positive and $a$ is negative. (In dimension $1$ the charts into $\mathbb{H}^1 = [0, \infty)$ cannot always be chosen positive, as at the right end of $[a, b]$, which is why Lee states orientations pointwise.)

*The link with Calculus III.* *(Not from lecture.)* For a surface $S \subseteq \mathbb{R}^3$ oriented by a unit normal $\mathbf{n}$, a basis $(a, b)$ of $T_qS$ is positive when $\det(a, b, \mathbf{n}) > 0$ ([[§98 Applications of the Degree|§98]]). For the orthonormal vectors $\nu$ (outward, tangent to $S$) and $T$ (tangent to $\partial S$), $(\nu, T)$ is positive exactly when $\nu \times T = \mathbf{n}$. By Lemma [[§73 Stokes' Theorem in Calculus III#^lem-73-1|§73.1]], that is the condition for $T$ to be the direction of the induced orientation of Lecture 28. So the walker's rule of Calculus III is the rule “outward-pointing vector first”.

**Transcription note (Lecture 40, orientation).** In Lemma [[§101 Orientation of Manifolds with Boundary#^lem-101-2|§101.2]], the handwritten check ends “$(-1)^m \frac{\partial}{\partial x^1}, \ldots, \frac{\partial}{\partial x^m}$ is positive”: the meaning is that the basis $(-\partial/\partial x^m, \partial/\partial x^1, \ldots, \partial/\partial x^{m-1})$ has the orientation of $(-1)^m$ times the standard basis $(\partial/\partial x^1, \ldots, \partial/\partial x^m)$.
