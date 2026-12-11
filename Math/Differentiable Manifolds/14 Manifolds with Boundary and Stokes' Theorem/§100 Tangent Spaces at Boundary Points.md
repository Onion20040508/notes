---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 100
tags: [differentiable-manifolds, math591]
---
← [[§99 Manifolds with Boundary]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]] · [[§101 Orientation of Manifolds with Boundary]] →

*Stage: boundary — At a boundary point, germs, cotangent spaces and tangent spaces are defined as before and have the full dimension $m$. Inside $T_pM$ sits the hyperplane $T_p(\partial M)$, which splits the rest into inward- and outward-pointing vectors. Two-sided curves through a boundary point have velocities tangent to the boundary; one-sided curves give the other directions. Forms and $d$ need no change, but flows of vector fields can fail at the boundary.*

*(Lecture 39, continued.)* At interior points nothing changes (Proposition [[§99 Manifolds with Boundary#^prop-99-5|§99.5]]); the discussion is about boundary points. Let $M$ be an $m$-manifold with boundary and $p \in \partial M$.

## Cotangent and Tangent Spaces

Germs of smooth functions at $p$, the algebra $C^\infty_p(M)$ and the ideal $I_p$ of germs vanishing at $p$ are defined exactly as in [[§27 Germs|§27]] (Definitions [[§27 Germs#^def-27-2|§27.2]] and [[§28 Derivations and the Abstract Tangent Space#^def-28-3|§28.3]]). Everything goes through as before, because smooth functions have complete Taylor expansions at boundary points too (Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]). So the cotangent space at $p$ is defined from germs, as in Assignment 3, Problem 3 ([[§34 The Cotangent Space from Germs|§34]]),

$$
T_p^{\ast}M = I_p / I_p^2 ,
$$

and the tangent space as the space of derivations of the germs at $p$ (Definition [[§28 Derivations and the Abstract Tangent Space#^def-28-2|§28.2]]), and the duality between the two ([[§34 The Cotangent Space from Germs|§34]]) still holds.

> [!theorem] Proposition §100.1: Bases at a Boundary Point
> Let $p \in \partial M$ and let $\varphi = (x^1, \ldots, x^m)$ be a chart at $p$. Then
>
> $$
> dx^1|_p, \ldots, dx^m|_p \ \text{ is a basis of } T_p^{\ast}M , \qquad \frac{\partial}{\partial x^1}\Big|_p, \ldots, \frac{\partial}{\partial x^m}\Big|_p \ \text{ is a basis of } T_pM ,
> $$
>
> where $\partial/\partial x^i|_p[f] = \partial(f \circ \varphi^{-1})/\partial r^i\,(\varphi(p))$ as in Definition [[§29 Coordinate Derivations and the Basis Theorem#^def-29-3|§29.3]], the partial derivative being taken as in Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]. In particular $\dim T_pM = m$, as at interior points.
>
> *Source: Lecture 39 · proof filled in*
>
> *Lee: Lemma 3.11, Proposition 3.12*

^prop-100-1

> [!proof]+ Proof
> The proofs of the Basis Theorem (Theorem [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8|§29.8]]) and of the basis of $I_p/I_p^2$ (Proposition [[§34 The Cotangent Space from Germs#^prop-34-2|§34.2]]) use only Hadamard's lemma (Lemmas [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5|§29.5]] and [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-6|§29.6]]) on a neighbourhood of $a = \varphi(p)$, and they go through verbatim on the half-ball $B \cap \mathbb{H}^m$, $B$ a small ball around $a$. Indeed, let $f$ be smooth near $a$ in $\mathbb{H}^m$ and $\tilde f$ a smooth extension to $B$. Hadamard's lemma for $\tilde f$ on $B$ gives
>
> $$
> \tilde f(r) = \tilde f(a) + \sum_{i=1}^m (r^i - a^i)\, f_i(r) \quad (r \in B), \qquad f_i(a) = \frac{\partial \tilde f}{\partial r^i}(a) ,
> $$
>
> and restricting to $B \cap \mathbb{H}^m$ gives the same identity for $f$, with smooth $f_i$ and $f_i(a) = \partial f/\partial r^i(a)$, independent of the extension by Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]. (The half-ball is convex, so the segments in Hadamard's formula stay in it; this is not even needed, since the formula is applied to $\tilde f$ on $B$.) The rest of both proofs only uses this identity and the Leibniz rule.

^pf-100-1

*Uses:* [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8|§29.8]], [[§34 The Cotangent Space from Germs#^prop-34-2|§34.2]], [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5|§29.5]], [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-6|§29.6]], [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]

![[m591-98-1.svg]]

*(Figure after the board.)* Left: a manifold with boundary $M$, a cap whose edge is the circle $\partial M$, with a chart box at an interior point and a boundary point $p$. Right: in a chart at a boundary point $p$, the whole tangent space is there; $\partial/\partial x^m|_p$ and $-\partial/\partial x^m|_p$ are perfectly good tangent vectors. The hyperplane $T_p(\partial M)$ (blue) separates the inward-pointing vectors from the outward-pointing ones.

> [!theorem] Proposition §100.2: The Tangent Space of the Boundary
> Let $p \in \partial M$ and $\iota : \partial M \hookrightarrow M$ the inclusion. Then $d\iota_p$ is injective, and its image, the tangent space $T_p(\partial M)$ regarded as a subspace of $T_pM$, is in any chart $\varphi = (x^1, \ldots, x^m)$ at $p$
>
> $$
> T_p(\partial M) = \Big\{ \sum_{i=1}^m a^i\, \frac{\partial}{\partial x^i}\Big|_p \ \Big|\ a^m = 0 \Big\} ,
> $$
>
> a hyperplane (codimension $1$). It is intrinsic: it does not depend on the chart.
>
> *Source: Lecture 39 · proof filled in*
>
> *Lee: Theorem 5.11*

^prop-100-2

> [!proof]+ Proof
> In the chart $\varphi$ of $M$ and the restricted chart $y = (x^1, \ldots, x^{m-1})|_{\partial M}$ of $\partial M$ (Proposition [[§99 Manifolds with Boundary#^prop-99-4|§99.4]]), $\iota$ is $(y^1, \ldots, y^{m-1}) \mapsto (y^1, \ldots, y^{m-1}, 0)$, smooth. For $j < m$ and $f$ smooth near $p$,
>
> $$
> d\iota_p\Big(\frac{\partial}{\partial y^j}\Big|_p\Big)[f] = \frac{\partial}{\partial y^j}\Big|_p [f \circ \iota] = \frac{\partial (f \circ \varphi^{-1})}{\partial r^j}\big(\varphi(p)\big) = \frac{\partial}{\partial x^j}\Big|_p [f] ,
> $$
>
> so $d\iota_p$ maps the basis of $T_p(\partial M)$ to the first $m - 1$ vectors of the basis of $T_pM$ (Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-1|§100.1]]). Hence it is injective, with image the span of $\partial/\partial x^1|_p, \ldots, \partial/\partial x^{m-1}|_p$, the vectors with $a^m = 0$. The image of $d\iota_p$ is defined without charts.

^pf-100-2

*Uses:* [[§99 Manifolds with Boundary#^prop-99-4|§99.4]], [[§100 Tangent Spaces at Boundary Points#^prop-100-1|§100.1]]

So $T_pM \setminus T_p(\partial M)$ is the union of two open half-spaces: $a^m > 0$ and $a^m < 0$.

> [!theorem] Lemma §100.3: The Sign of the Last Component Is Intrinsic
> Let $\varphi$, $\varphi'$ be charts at $p \in \partial M$, and $v \in T_pM$ with last components $a^m$ and $a'^m$ in the two charts. Then $a'^m = c\, a^m$ for a number $c > 0$.
>
> *Source: not from lecture*
>
> *Lee: Proposition 5.41*

^lem-100-3

> [!proof]+ Proof
> Let $\psi = \varphi' \circ \varphi^{-1} = (y^1, \ldots, y^m)$ be the transition map and $a = \varphi(p) \in \partial\mathbb{H}^m$. The component of $v$ along $\partial/\partial x'^m$ is $v[x'^m]$, so by the chain rule
>
> $$
> a'^m = v[x'^m] = \sum_{j=1}^m a^j\, \frac{\partial y^m}{\partial r^j}(a) .
> $$
>
> Now $y^m \ge 0$, since $\psi$ takes values in $\mathbb{H}^m$, and $y^m = 0$ on $\partial\mathbb{H}^m$ near $a$ (Lemma [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]). So $\partial y^m/\partial r^j(a) = 0$ for $j < m$, the derivatives along the hyperplane of a function vanishing on it, and
>
> $$
> c = \frac{\partial y^m}{\partial r^m}(a) = \lim_{t \to 0^+} \frac{y^m(a + te_m)}{t} \ge 0 .
> $$
>
> The last row of the invertible Jacobian matrix $\psi'(a)$ is $(0, \ldots, 0, c)$, so $c \neq 0$, and $c > 0$. Hence $a'^m = c\, a^m$.

^pf-100-3

*Uses:* [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]

> [!definition] Definition §100.1: Inward- and Outward-Pointing Vectors
> Let $p \in \partial M$ and $v = \sum_i a^i\, \partial/\partial x^i|_p \in T_pM$ in a chart $\varphi = (x^1, \ldots, x^m)$ at $p$. Then $v$ is **inward pointing** if $a^m > 0$ and **outward pointing** if $a^m < 0$.
>
> *Source: Lecture 39*
>
> *Lee: Proposition 5.41*

^def-100-1

The two half-spaces are intrinsic: by Lemma [[§100 Tangent Spaces at Boundary Points#^lem-100-3|§100.3]] the sign of $a^m$ does not depend on the chart, so $v$ is inward pointing in one chart if and only if it is in every other. Since $-v$ has last component $-a^m$, $v$ is inward pointing if and only if $-v$ is outward pointing.

## Velocities of Curves

Tangent vectors were introduced in two ways, dynamically as velocities of curves and as operators; the description above is the operator one. Velocities describe $T_pM$ at a boundary point only in part.

> [!theorem] Lemma §100.4: Two-Sided Curves Are Tangent to the Boundary
> Let $\gamma : (-\varepsilon, \varepsilon) \to M$ be a smooth curve with $\gamma(0) = p \in \partial M$. Then its velocity $\dot\gamma(0)$ lies in $T_p(\partial M)$. Conversely, every vector of $T_p(\partial M)$ is the velocity at $0$ of such a curve.
>
> *Source: Lecture 39 · converse filled in*

^lem-100-4

> [!proof]+ Proof
> In a chart at $p$, write $\varphi(\gamma(t)) = (x^1(t), \ldots, x^m(t))$. The curve stays in $M$, so $x^m(t) \ge 0$, with $x^m(0) = 0$. As in the proof of Lemma [[§99 Manifolds with Boundary#^lem-99-2|§99.2]], $t = 0$ is a minimum of $x^m(t)$ at an interior point of $(-\varepsilon, \varepsilon)$, so its derivative vanishes, and the last component of $\dot\gamma(0) = \sum_i \dot x^i(0)\, \partial/\partial x^i|_p$ is $\dot x^m(0) = 0$. In the model space, $\dot\gamma(0) \in T_p\mathbb{R}^{m-1}$. *(Converse, filled in.)* If $v = \sum_i a^i\, \partial/\partial x^i|_p$ with $a^m = 0$, then $\varphi(p) + ta$ stays in $\varphi(U) \cap \partial\mathbb{H}^m$ for small $|t|$, since $\varphi(U) \cap \partial\mathbb{H}^m$ is open in the hyperplane, and $\gamma(t) = \varphi^{-1}(\varphi(p) + ta)$ has $\dot\gamma(0) = v$.

^pf-100-4

*Uses:* [[§99 Manifolds with Boundary#^lem-99-2|§99.2]]

So the velocities of two-sided smooth curves through a boundary point are exactly the vectors tangent to the boundary. To reach the other vectors, the domain of the curve has to be one-sided.

> [!definition] Definition §100.2: Smooth One-Sided Curve
> Let $p \in \partial M$. A continuous map $\gamma : [0, \varepsilon) \to M$ with $\gamma(0) = p$ is a **smooth one-sided curve** if there are a chart $(U, \varphi)$ at $p$ and a number $0 < \delta \le \varepsilon$ with $\gamma([0, \delta)) \subseteq U$ such that $\varphi \circ \gamma|_{[0, \delta)}$ has a smooth extension $\tilde\gamma : (-\delta, \delta) \to \mathbb{R}^m$:
>
> ![[m591-98-2.svg]]
>
> Its **velocity** is $\dot\gamma(0) = \sum_i \dot{\tilde\gamma}{}^i(0)\, \partial/\partial x^i|_p$, that is, $\dot\gamma(0)[f] = \frac{d}{dt}\big|_{t = 0^+} f(\gamma(t))$, the one-sided derivative. Curves $\gamma : (-\varepsilon, 0] \to M$ are defined in the same way.
>
> *Source: Lecture 39 · velocity filled in*
>
> *Lee: Ch. 3, Velocity Vectors of Curves; Ch. 5, before Proposition 5.41*

^def-100-2

*(Filled in.)* The condition does not depend on the chart, since transition maps are restrictions of smooth maps on open subsets of $\mathbb{R}^m$ (Definition [[§99 Manifolds with Boundary#^def-99-2|§99.2]]). The velocity does not depend on the extension, since the one-sided derivative of $\varphi \circ \gamma$ at $0$ is determined by $\gamma$ (as in Lemma [[§99 Manifolds with Boundary#^lem-99-1|§99.1]]), and it does not depend on the chart, since $\dot\gamma(0)[f]$ is defined without one.

> [!remark] Remark: The Ghost Extension
> Smoothness at boundary points can be pictured as follows. Because diffeomorphisms of open subsets of $\mathbb{H}^m$ are defined by extensions, near a boundary point one may think of a *ghost extension* of the manifold beyond its boundary: a one-sided curve is smooth when it extends smoothly into the ghost region. An open set of $\mathbb{R}^m$ beyond the boundary always exists, since open subsets of $\mathbb{H}^m$ are open in the subspace topology; but none is distinguished, and it is not part of the space: the ghost region changes with the chosen extension.

^rem-100-1

> [!theorem] Proposition §100.5: Inward and Outward Vectors as Velocities
> Let $p \in \partial M$ and $v \in T_pM \setminus T_p(\partial M)$. Then $v$ is inward pointing if and only if $v = \dot\gamma(0)$ for a smooth one-sided curve $\gamma : [0, \varepsilon) \to M$ with $\gamma(0) = p$, and outward pointing if and only if $v = \dot\gamma(0)$ for one with $\gamma : (-\varepsilon, 0] \to M$.
>
> *Source: Lecture 39 · proof filled in*
>
> *Lee: Proposition 5.41*

^prop-100-5

> [!proof]+ Proof
> Work in a chart $\varphi = (x^1, \ldots, x^m)$ at $p$, and let $a^m$ be the last component of $v$. If $v = \dot\gamma(0)$ with $\gamma : [0, \varepsilon) \to M$, then $x^m(\gamma(t)) \ge 0 = x^m(\gamma(0))$, so
>
> $$
> a^m = \frac{d}{dt}\Big|_{t = 0^+} x^m(\gamma(t)) = \lim_{t \to 0^+} \frac{x^m(\gamma(t))}{t} \ge 0 ,
> $$
>
> and $a^m \neq 0$ because $v \notin T_p(\partial M)$ (Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-2|§100.2]]); so $a^m > 0$. Conversely, if $a^m > 0$, write $\varphi(U) = \tilde V \cap \mathbb{H}^m$; the points $\varphi(p) + ta$, $a = (a^1, \ldots, a^m)$, have last coordinate $ta^m \ge 0$ for $t \ge 0$, and lie in $\tilde V$ for small $t$. So $\gamma(t) = \varphi^{-1}(\varphi(p) + ta)$, $0 \le t < \varepsilon$, is a smooth one-sided curve, with extension $\tilde\gamma(t) = \varphi(p) + ta$ and velocity $v$. The outward case is the same with $t \le 0$, or follows by applying this to $-v$ and reversing time.

^pf-100-5

*Uses:* [[§100 Tangent Spaces at Boundary Points#^prop-100-2|§100.2]]

Velocities of one-sided curves $[0, \varepsilon) \to M$ starting at $p$ are thus the vectors with $a^m \ge 0$: the inward-pointing ones, and the ones tangent to $\partial M$, from curves that run along the boundary.

![[m591-98-3.svg]]

*(Figure after the board; the right panel is added.)* Left: a one-sided curve $\gamma : [0, \varepsilon) \to M$ leaving the boundary point $p$, with its velocity, an inward-pointing vector; the dotted part is a smooth extension into the “ghost” region. Right: a two-sided curve through $p$ stays in $M$ on both sides, so it touches $\partial M$ there and its velocity is tangent to the boundary (Lemma [[§100 Tangent Spaces at Boundary Points#^lem-100-4|§100.4]]).

## Forms and Vector Fields

Differential forms need no change, though identities that involve flows, such as Cartan's formula, need care. Forms, the wedge product, pullbacks and the exterior derivative are defined pointwise and in charts as before, with the bases of Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-1|§100.1]] at boundary points. Vector fields are also defined as before (Definition [[§56 Vector Fields#^def-56-1|§56.1]]), but flows change: a field that points out of $M$ at a boundary point cannot be followed forward, since there is no part of $M$ beyond the boundary to flow into.

> [!example] Example §100.1: No Flow Box at the Boundary
> On $M = \mathbb{H}^1 = [0, \infty)$, let $\mathbf{X} = -\,d/dx$, outward pointing at $0$. An integral curve $\gamma : (-\varepsilon, \varepsilon) \to M$ with $\gamma(0) = 0$ would satisfy $\dot\gamma = -1$, so $\gamma(t) = -t$, which leaves $M$ for $t > 0$. So there is no integral curve through $0$ on any interval $(-\varepsilon, \varepsilon)$, and no flow box at $0$ (Definition [[§69 Maximal Integral Curves and Flows#^def-69-4|§69.4]]); likewise for $\mathbf{X} = d/dx$, which cannot be followed backward. Flow boxes exist at interior points (Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]] on $\operatorname{Int}(M)$), but in general not at boundary points.
>
> *Source: Lecture 39 · filled in*

^ex-100-1

A distinguished class of fields is the following.

> [!definition] Definition §100.3: Fields Tangent to the Boundary
> A vector field $\mathbf{X}$ on a manifold with boundary $M$ is **tangent to the boundary** if $\mathbf{X}_p \in T_p(\partial M)$ for every $p \in \partial M$. They form the space
>
> $$
> \mathfrak{X}^b(M) = \{ \mathbf{X} \in \mathfrak{X}(M) \mid \mathbf{X} \text{ is tangent to } \partial M \} .
> $$
>
> *Source: Lecture 39*

^def-100-3

> [!theorem] Theorem §100.6: Fields Tangent to the Boundary Have Flows
> Let $M$ be a manifold with boundary and $\mathbf{X} \in \mathfrak{X}^b(M)$. Then the conclusions of Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]] hold for $\mathbf{X}$: it has a maximal flow, defined on an open subset of $\mathbb{R} \times M$ containing $\{0\} \times M$; in particular every point of $M$, boundary points included, has a flow box. Integral curves through boundary points may run along the boundary.
>
> *Source: Lecture 39 · stated, not proved*
>
> *Lee: Theorem 9.34*

^thm-100-6

> [!proof]+ Proof (not given in this course)
> Lee proves it by doubling $M$ along its boundary, extending $\mathbf{X}$ to the double, and restricting the flow of the extension, which preserves $M$ because $\mathbf{X}$ is tangent to $\partial M$.

^pf-100-6

> [!theorem] Corollary §100.7: Integral Curves through Boundary Points Force Tangency
> Let $M$ be a manifold with boundary and $\mathbf{X} \in \mathfrak{X}(M)$. If every $p \in \partial M$ is the starting point of an integral curve of $\mathbf{X}$ (Definition [[§67 Integral Curves#^def-67-1|§67.1]]), then $\mathbf{X} \in \mathfrak{X}^b(M)$.
>
> *Source: not from lecture · filled in*

^cor-100-7

> [!proof]+ Proof
> Let $p \in \partial M$, and let $c : (a, b) \to M$ be an integral curve of $\mathbf{X}$ with $a < 0 < b$ and $c(0) = p$. Choose $\varepsilon > 0$ with $(-\varepsilon, \varepsilon) \subseteq (a, b)$. The restriction of $c$ to $(-\varepsilon, \varepsilon)$ is a smooth curve through the boundary point $p$, so its velocity $\dot c(0)$ lies in $T_p(\partial M)$ by Lemma [[§100 Tangent Spaces at Boundary Points#^lem-100-4|§100.4]]. By the equation $(\ast)$ of Definition [[§67 Integral Curves#^def-67-1|§67.1]] at $t = 0$, $\dot c(0) = \mathbf{X}_p$. Hence $\mathbf{X}_p \in T_p(\partial M)$ for every $p \in \partial M$, that is, $\mathbf{X} \in \mathfrak{X}^b(M)$ (Definition [[§100 Tangent Spaces at Boundary Points#^def-100-3|§100.3]]).

^pf-100-7

*Uses:* [[§100 Tangent Spaces at Boundary Points#^lem-100-4|§100.4]], [[§67 Integral Curves#^def-67-1|Def. §67.1]], [[§100 Tangent Spaces at Boundary Points#^def-100-3|Def. §100.3]]

With Theorem [[§100 Tangent Spaces at Boundary Points#^thm-100-6|§100.6]]: a vector field on a manifold with boundary has an integral curve starting at every point if and only if it is tangent to the boundary. This is the precise sense in which fields need to be tangent to the boundary to have flows; Example [[§100 Tangent Spaces at Boundary Points#^ex-100-1|§100.1]] shows the failure for $\mp\, d/dx$ on $\mathbb{H}^1$.

> [!example] Example §100.2: A Field Tangent to the Boundary
> On $\mathbb{H}^m$ the field $\partial/\partial x^1$ is tangent to the boundary, and its flow $\varphi_t(x) = x + te_1$ is defined for all $t$ and preserves $\mathbb{H}^m$ and $\partial\mathbb{H}^m$. Integral curves through boundary points run along $\partial\mathbb{H}^m$.
>
> *Source: not from lecture*

^ex-100-2

![[m591-98-4.svg]]

*(Not from lecture; figure added.)* Left: a field pointing out of $M$ along the boundary; its integral curves through boundary points leave $M$ at once (Example [[§100 Tangent Spaces at Boundary Points#^ex-100-1|§100.1]]). Right: a field tangent to the boundary; its trajectories through boundary points run along $\partial M$.

![[m591-98-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* [[§100 Tangent Spaces at Boundary Points#^ex-100-1|Example §100.1]] and [[§100 Tangent Spaces at Boundary Points#^thm-100-6|Theorem §100.6]] in motion, on $M = \mathbb{H}^2$. Left: the flow $\varphi_t(x, y) = (x, y - t)$ of $-\partial/\partial y$ exists only while $y - t \ge 0$; a point that reaches $\partial M$ cannot go on (red cross), and points that start on $\partial M$ cannot move forward at all. Right: the flow $\varphi_t(x, y) = (x + t, y e^{-t})$ of the field $\partial/\partial x - y\, \partial/\partial y$, which is tangent to the boundary, stays in $M$ for all $t \ge 0$: boundary points (blue) slide along $\partial M$, and the others approach it without reaching it.

The last topic of the course, Stokes' theorem and its applications, uses this setting ([[§101 Orientation of Manifolds with Boundary|§101]]–[[§103 Applications of Stokes' Theorem|§103]]).

**Transcription notes (Lecture 39, tangent spaces).** (1) The handwritten cotangent space reads $T_p^{\ast}M = I_p^2/I_p$; it is the quotient $I_p/I_p^2$ (Definition [[§34 The Cotangent Space from Germs#^def-34-1|§34.1]]), with $I_p = \{[f] \mid f(p) = 0\}$. (2) The handwritten notes write the velocity of a two-sided curve as $\dot\gamma(0) \in T_p\mathbb{R}^{m-1}$: tangent to $\partial\mathbb{H}^m = \mathbb{R}^{m-1}$, i.e. with last component $0$. (3) “Inward pointing vectors in $T_pM$: velocities of such $\gamma : [0, \varepsilon) \to M$”: the velocities of such curves are the inward-pointing vectors together with the vectors tangent to $\partial M$ (curves along the boundary); the inward-pointing vectors are those velocities that are not tangent to $\partial M$, which is how Lee defines them (Proposition [[§100 Tangent Spaces at Boundary Points#^prop-100-5|§100.5]]).
