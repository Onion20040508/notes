---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 10
section: 69
tags: [differentiable-manifolds, math591]
---
← [[§68 Local Existence and Uniqueness]] · ↑ [[· 10 Integral Curves and Flows]] · [[§70 Complete Vector Fields]] →

*Stage: dynamics — The maximal integral curve through each point, and the flow: all maximal curves assembled into one smooth map on an open domain in $\mathbb{R} \times M$, which obeys the group law.*

*Lecture 24. Uniqueness on the common domain, Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]], allows one to define the maximal domain of an integral curve, given an initial condition.*

> [!definition] Definition §69.1: Maximal Domain
> Let $\mathbf{X} \in \mathfrak{X}(M)$ and $p \in M$. Define
>
> $$
> \big(\alpha(p), \beta(p)\big) = \bigcup_{I} I ,
> $$
>
> the union over the domains $I$ of all integral curves of $\mathbf{X}$ starting at $p$:
> an open interval containing $0$, possibly infinite or semi-infinite. It is the **maximal domain** of integral curves of $\mathbf{X}$ starting at $p$.
>
> *Lee: Theorem 9.12*

^def-69-1

The union is nonempty, since an integral curve starting at $p$ exists (Theorem [[§68 Local Existence and Uniqueness#^thm-68-2|§68.2]]). Each domain $I$ is an open interval containing $0$, because the curve starts at $p$, so the union is an open interval containing $0$.

> [!theorem] Proposition §69.1: The Maximal Integral Curve
> Let $\mathbf{X} \in \mathfrak{X}(M)$ and $p \in M$. There is an integral curve $\varphi^p : (\alpha(p), \beta(p)) \to M$ of $\mathbf{X}$ starting at $p$, and every integral curve $c : I \to M$ starting at $p$ satisfies $I \subseteq (\alpha(p), \beta(p))$ and $c = \varphi^p|_I$. So $(\alpha(p), \beta(p))$ is the largest possible domain of such a curve, and $\varphi^p$ is the unique maximal integral curve starting at $p$. This proves Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](1).
>
> *Lee: Theorem 9.12*

^prop-69-1

> [!proof]+ Proof
> *(Lecture 24: a point $t$ of the maximal domain lies in some $I$, so some integral curve is defined near $t$; define $\varphi^p(t)$ by it. By Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]] the choice of $I$ does not matter. Details filled in.)* For $t \in (\alpha(p), \beta(p))$, choose an integral curve $c : I \to M$ starting at $p$ with $t \in I$, and set $\varphi^p(t) = c(t)$. *Well defined:* if $c' : I' \to M$ is another, then $c$ and $c'$ agree at time $0$, so by Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]] they agree on $I \cap I' \ni t$. *An integral curve:* near each $t$, $\varphi^p$ equals the smooth curve $c$ on the open interval $I \ni t$, so $\varphi^p$ is smooth and $\dot\varphi^p(t) = \dot c(t) = \mathbf{X}_{c(t)} = \mathbf{X}_{\varphi^p(t)}$, since velocity at $t$ only depends on the curve near $t$. And $\varphi^p(0) = p$. *Maximal:* if $c : I \to M$ starts at $p$, then $I$ is one of the domains in the union, so $I \subseteq (\alpha(p), \beta(p))$, and $c = \varphi^p|_I$ by the definition of $\varphi^p$.

^pf-69-1

*Uses:* [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]

> [!definition] Definition §69.2: Flow Domain
> Let $\mathbf{X} \in \mathfrak{X}(M)$, and for each $p \in M$ let $\varphi^p : (\alpha(p), \beta(p)) \to M$ be the maximal integral curve of $\mathbf{X}$ starting at $p$ (Definition [[§69 Maximal Integral Curves and Flows#^def-69-1|§69.1]], Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]). The **flow domain** of $\mathbf{X}$ is
>
> $$
> \mathcal{D} = \bigcup_{p \in M} \big(\alpha(p), \beta(p)\big) \times \{p\} \ \subseteq\ \mathbb{R} \times M .
> $$
>
> So $\mathcal{D} = \{ (t, p) \in \mathbb{R} \times M : t \in (\alpha(p), \beta(p)) \}$.
>
> *Source: Lecture 23 · Lecture 25*
>
> *Lee: Theorem 9.12*

^def-69-2

> [!definition] Definition §69.3: Flow
> Let $\mathbf{X} \in \mathfrak{X}(M)$, with maximal integral curves $\varphi^p : (\alpha(p), \beta(p)) \to M$ and flow domain $\mathcal{D}$ (Definition [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]]). The **flow** of $\mathbf{X}$ is
>
> $$
> \varphi : \mathcal{D} \longrightarrow M, \qquad (t, p) \longmapsto \varphi^p(t).
> $$
>
> In words, $\varphi(t, p)$ is the integral curve starting at $p$, evaluated at $t$. The notation of Definition [[§68 Local Existence and Uniqueness#^def-68-1|§68.1]] is kept: $\varphi_t(p) = \varphi(t, p) = \varphi^p(t)$.
>
> *Source: Lecture 23 · Lecture 25*
>
> *Lee: Theorem 9.12*

^def-69-3

Lecture 23 gave these inside the statement of Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2), and Lecture 25 recalled them; they are stated here as definitions.

The maximal domains of the examples: $\mathbb{R}$ for the rotation and Euler fields (Examples [[§68 Local Existence and Uniqueness#^ex-68-1|§68.1]] and [[§68 Local Existence and Uniqueness#^ex-68-5|§68.5]]); $(-\infty, 1/(x_0y_0))$ and $(-\infty, -x_0)$ for the two examples that follow.

In the next example integral curves escape to infinity in finite time, at a time that depends on the starting point; examples like it are why the flow is defined only on the flow domain $\mathcal{D}$, not on all of $\mathbb{R} \times M$.

> [!example] Example §69.1: Escape in Finite Time
> On the open first quadrant $M = \{x > 0,\ y > 0\}$ let $\mathbf{X} = y x^2\, \dfrac{\partial}{\partial x} + 0 \cdot \dfrac{\partial}{\partial y}$. (The same formula defines a vector field on $\mathbb{R}^2$; there the sign of $x_0y_0$ decides which end of the maximal domain is finite, and nothing new happens.) The integral curves solve
>
> $$
> \dot x = y(t)\, x(t)^2, \qquad \dot y = 0 .
> $$
>
> So $y(t) = y(0) = y_0$ for all $t$, and $dx/dt = y_0 x^2$ separates, since $x_0 > 0$, as $dx/x^2 = y_0\, dt$: $-1/x(t) = y_0 t + C$ with $C = -1/x_0$. Hence
>
> $$
> x(t) = \frac{x_0}{1 - x_0 y_0\, t}, \qquad y(t) = y_0 .
> $$
>
> *Observation:* the denominator is zero at $t = 1/(x_0y_0) > 0$. Fix $T > 0$, and let $q = (x_0, y_0)$ lie on the hyperbola $xy = 1/T$. Then
>
> $$
> \lim_{t \to T^-} x(t) = +\infty .
> $$
>
> For negative $t$ nothing goes wrong: the denominator only grows, and $x(t) \to 0$ as $t \to -\infty$. So the maximal domain of an integral curve of $\mathbf{X}$ starting at $(x_0, y_0)$ is
>
> $$
> \Big( -\infty,\ \frac{1}{x_0 y_0} \Big).
> $$
>
> The proof that the curve cannot be continued past $1/(x_0y_0)$, and the flow of $\mathbf{X}$ on the quadrant, are in Example [[§69 Maximal Integral Curves and Flows#^ex-69-3|§69.3]].
>
> *Lee: Example 9.10*

^ex-69-1

![[m591-67-3.svg]]

![[m591-67-a2.gif|480]]

*(Not from lecture; animation added, vault only.)* Four integral curves of $\mathbf{X} = yx^2\,\partial_x$, all starting at $x_0 = 1/2$, on the lines $y_0 = 2, 1.5, 1, 0.5$, so they escape at $T = 1/(x_0y_0) = 1, 1.33, 2, 4$. Each point moves slowly at first and then runs off to $x = \infty$ just before its time $T$: $x(t) = x_0/(1 - x_0y_0t)$. (The arrows' lengths grow like $\log(1 + yx^2)$, not $yx^2$, so that they fit.)

The integral curves lie on horizontal lines. Starting at $q$ the point moves to the right for $t > 0$, and the velocity $y_0x^2$ grows quadratically in $x$: the point gets to infinity in finite time. Backwards in time the point moves against the arrows, towards the $y$-axis, where the field vanishes: it creeps towards the axis, but there is no blowing up. The escape time $1/(x_0y_0)$ depends on the initial condition, through the hyperbola $xy = 1/T$ on which it lies. So, by inspection, not all integral curves are defined for all time. (The curve does not continue past $T$, even inside $\mathbb{R}^2$: its $x$-coordinate is unbounded. No other integral curve from $q$ does either, by uniqueness on the whole common domain: two integral curves starting at $q$ agree wherever both are defined (Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]; Lee, Theorem D.4). The uniqueness in Theorem [[§68 Local Existence and Uniqueness#^thm-68-1|§68.1]] alone gives this only for $|t| < \varepsilon$.)

![[m591-68-1.svg]]

*(Not from lecture; figure added.)* The flow domain of Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]], sliced at $y_0 = 1$. Over each initial point $p = (x_0, 1)$ the domain is the vertical half-line $t < 1/x_0$, open at the top. These segments fill the region below the hyperbola $t = 1/x_0$, which is open.

> [!example] Example §69.2: Running Off the Edge
> Let $M = (-\infty, 0)$ and $\mathbf{X} = \dfrac{d}{dx}$. The integral curves solve $\dot c(t) = 1$, so the integral curve starting at $x_0$ is
>
> $$
> \varphi_t(x_0) = x_0 + t ,
> $$
>
> translation by time $t$, with $\varphi_t(x_0)|_{t=0} = x_0$. It stays in $M$ exactly while $x_0 + t < 0$. So for every $x_0 \in (-\infty, 0)$ the maximal domain in $t$ is
>
> $$
> \{ t : x_0 + t < 0 \} = (-\infty, -x_0) .
> $$

^ex-69-2

![[m591-67-6.svg]]

*(Not from lecture; figure added.)* The field $d/dx$ on $M = (-\infty, 0)$ and the integral curve from $x_0$, which reaches the end $0$ of $M$ at time $-x_0$.

A much easier example than Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]] of integral curves not defined for all $t$. Here the curve does not run to infinity; it runs into the end of the manifold, and there is no manifold beyond it to continue in. Again the domain depends on the initial condition; this complication is what makes the theory much longer than it would be otherwise.

![[m591-68-2.svg]]

*(Not from lecture; figure added.)* The maximal domains of Example [[§69 Maximal Integral Curves and Flows#^ex-69-2|§69.2]], assembled into the flow domain $\mathcal{D} = \{ (t, x_0) : x_0 < 0,\ t < -x_0 \}$ (Definition [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]]), an open set (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)). Compare the flow domain of Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]] above: there $\beta(p) = 1/(x_0y_0)$ blows up as $x_0 \to 0$, here $\beta(x_0) = -x_0$ shrinks to $0$ at the end of $M$. Neither field is complete (Definition [[§70 Complete Vector Fields#^def-70-1|§70.1]]).

![[m591-68-a2.gif|460]]

*(Not from lecture; animation added, vault only.)* Five integral curves of $d/dx$ on $(-\infty, 0)$, starting at $x_0 = -3, \ldots, -0.4$, run right at unit speed and leave $M$ at time $-x_0$. Right, their maximal domains filling the region $t < -x_0$ of the figure (drawn for $t \ge 0$): the field is not complete.

> [!theorem] Proposition §69.2: Non-Injective Maximal Integral Curves Are Periodic
> Let $\mathbf{X} \in \mathfrak{X}(M)$, $p \in M$, and let $\varphi^p : (\alpha(p), \beta(p)) \to M$ be the maximal integral curve of $\mathbf{X}$ starting at $p$. If $\varphi^p$ is not injective, say $\varphi^p(t_1) = \varphi^p(t_2)$ with $T = t_2 - t_1 > 0$, then $(\alpha(p), \beta(p)) = \mathbb{R}$ and
>
> $$
> \varphi^p(t + T) = \varphi^p(t) \qquad \text{for all } t \in \mathbb{R} .
> $$
>
> *Lee: Problem 9-1*

^prop-69-2

> [!proof]+ Proof
> *(Not from lecture: the argument sent by email, Corollary [[§68 Local Existence and Uniqueness#^cor-68-4|§68.4]], completed by maximality.)* Write $I = (\alpha, \beta) = (\alpha(p), \beta(p))$ and $c = \varphi^p$. By Corollary [[§68 Local Existence and Uniqueness#^cor-68-4|§68.4]],
>
> $$
> c(s + T) = c(s) \qquad \text{whenever } s \in I \text{ and } s + T \in I . \tag{$\dagger$}
> $$
>
> Since $\alpha < t_1 < t_2 < \beta$, we have $T < \beta - \alpha$.
>
> *$\beta = +\infty$.* Suppose $\beta < +\infty$. The intervals $I = (\alpha, \beta)$ and $I + T = (\alpha + T, \beta + T)$ overlap, because $\alpha + T < \beta$, and their union is $(\alpha, \beta + T)$. Define $\tilde c$ on it by
>
> $$
> \tilde c(t) = c(t) \ \ (t \in I), \qquad \tilde c(t) = c(t - T) \ \ (t \in I + T) .
> $$
>
> This is well defined: if $t \in I \cap (I + T)$, then $s = t - T$ has $s \in I$ and $s + T = t \in I$, so $c(t - T) = c(t)$ by $(\dagger)$. On the open interval $I$, $\tilde c$ is the integral curve $c$; on the open interval $I + T$, it is the integral curve $t \mapsto c(t - T)$ (Lemma [[§67 Integral Curves#^lem-67-4|§67.4]](1) with $t_0 = -T$). Smoothness and the equation $\dot{\tilde c}(t) = \mathbf{X}_{\tilde c(t)}$ only involve $\tilde c$ near $t$, so $\tilde c$ is an integral curve of $\mathbf{X}$. It starts at $p$, as $0 \in I$ and $\tilde c(0) = c(0) = p$. Its domain $(\alpha, \beta + T)$ is not contained in $(\alpha, \beta)$, which contradicts Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]. So $\beta = +\infty$.
>
> *$\alpha = -\infty$.* In the same way, if $\alpha > -\infty$, then $\tilde c(t) = c(t)$ on $I$ and $\tilde c(t) = c(t + T)$ on $I - T = (\alpha - T, \beta - T)$ define an integral curve starting at $p$ on $(\alpha - T, \beta)$: on the overlap $I \cap (I - T)$ the two agree by $(\dagger)$ with $s = t$. This again contradicts Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]].
>
> *Periodicity.* Now $I = \mathbb{R}$, so $(\dagger)$ holds for every $s \in \mathbb{R}$.

^pf-69-2

*Uses:* [[§68 Local Existence and Uniqueness#^cor-68-4|§68.4]], [[§67 Integral Curves#^lem-67-4|§67.4]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]

So a maximal integral curve is either injective or periodic and defined for all time. Lee's Problem 9-1 separates out the constant curves, which are periodic with every period.

*Lecture 25. A recap of the flow domain, with the cartoon redrawn.* Given $\mathbf{X} \in \mathfrak{X}(M)$, every $p \in M$ has its maximal domain $(\alpha(p), \beta(p)) \ni 0$, which can be all of $\mathbb{R}$; when it is, things simplify. The flow domain and the flow (Definitions [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]] and [[§69 Maximal Integral Curves and Flows#^def-69-3|§69.3]]) are

$$
\mathcal{D} = \{ (t, p) \in \mathbb{R} \times M : t \in (\alpha(p), \beta(p)) \}, \qquad \varphi : \mathcal{D} \to M, \quad (t, p) \longmapsto \varphi(t, p),
$$

where, in words, $\varphi(t, p)$ is the integral curve starting at $p$, evaluated at $t$.

![[m591-69-3.svg]]

*(Figure after the board.)* Time is horizontal and $M$ vertical here: over each $p$ the open segment $(\alpha(p), \beta(p)) \times \{p\}$, which always contains $(0, p)$; together they fill $\mathcal{D}$. The figure after Lemma [[§70 Complete Vector Fields#^lem-70-1|§70.1]] in [[§70 Complete Vector Fields|§70]] is the same cartoon with the axes exchanged.

*Careful.* The definition of integral curve allows any curve $c : I \to M$ with $\dot c(t) = \mathbf{X}_{c(t)}$ for all $t \in I$ (Definition [[§67 Integral Curves#^def-67-1|§67.1]]), so $I$ need not contain $0$: translating an integral curve (Lemma [[§67 Integral Curves#^lem-67-4|§67.4]](1)) gives one whose domain misses $0$. The curve $t \mapsto \varphi^p(t)$, in the notation $\varphi_t(p) = \varphi(t, p) = \varphi^p(t)$ (Definition [[§68 Local Existence and Uniqueness#^def-68-1|§68.1]] and the paragraph after it), is an integral curve that is defined at $t = 0$, where it is $p$. The flow $\varphi$ is the local maps of Theorem [[§68 Local Existence and Uniqueness#^thm-68-2|§68.2]] glued together; they fit together by uniqueness.

That $\mathcal{D}$ is open and $\varphi$ smooth (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)) was not proved in class; the proof, from Lee, is filled in after the theorem.

> [!definition] Definition §69.4: Flow Box
> Let $\mathbf{X} \in \mathfrak{X}(M)$ with flow $\varphi : \mathcal{D} \to M$ (Definition [[§69 Maximal Integral Curves and Flows#^def-69-3|§69.3]]), and $p \in M$. A **flow box** (or **local domain**) at $p$ is a product $(-\varepsilon, \varepsilon) \times U \subseteq \mathcal{D}$, with $\varepsilon > 0$ and $U$ an open neighbourhood of $p$, on which $\varphi$ is smooth; together with the restriction $\varphi| : (-\varepsilon, \varepsilon) \times U \to M$.
>
> *Lee: Ch. 9, Flows*

^def-69-4

Both names are in use. Every point has such a box, by the next lemma.

> [!theorem] Lemma §69.3: Flow Boxes Exist
> Let $\mathbf{X} \in \mathfrak{X}(M)$. Every $p \in M$ has a flow box $(-\varepsilon, \varepsilon) \times U$.
>
> *Lee: Theorem 9.12 (proof)*

^lem-69-3

> [!proof]+ Proof
> *(Lecture 25, recalled from Theorem [[§68 Local Existence and Uniqueness#^thm-68-2|§68.2]]; the identification with the maximal flow is filled in.)* Theorem [[§68 Local Existence and Uniqueness#^thm-68-2|§68.2]] gives $\varepsilon > 0$, an open $U \ni p$ and a smooth $\varphi' : (-\varepsilon, \varepsilon) \times U \to M$ such that, for $q \in U$, $\varphi'(\cdot, q)$ is an integral curve starting at $q$. By Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], $(-\varepsilon, \varepsilon) \subseteq (\alpha(q), \beta(q))$ and $\varphi'(t, q) = \varphi^q(t) = \varphi(t, q)$. So $(-\varepsilon, \varepsilon) \times U \subseteq \mathcal{D}$, and $\varphi$ restricted to it is $\varphi'$, which is smooth.

^pf-69-3

*Uses:* [[§68 Local Existence and Uniqueness#^thm-68-2|§68.2]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]

*The flow. Lecture 23, the last minutes: the bigger picture, stated before it is proved; a large part of it is proved in Lecture 24.*

> [!theorem] Theorem §69.4: Maximal Integral Curves and the Flow
> Let $M$ be a smooth manifold and $\mathbf{X} \in \mathfrak{X}(M)$.
>
> 1. For every $p \in M$ there is a unique *maximal* integral curve of $\mathbf{X}$ starting at $p$, maximal with respect to its domain. Write it $\varphi^p$ and its domain $(\alpha(p), \beta(p))$, where $\alpha(p) \in [-\infty, 0)$ and $\beta(p) \in (0, +\infty]$, so either may be infinite.
> 2. The flow domain $\mathcal{D} \subseteq \mathbb{R} \times M$ of $\mathbf{X}$ is open in $\mathbb{R} \times M$, and the flow $\varphi : \mathcal{D} \to M$, $(t, p) \mapsto \varphi^p(t)$, is smooth (Definitions [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]] and [[§69 Maximal Integral Curves and Flows#^def-69-3|§69.3]]).
>
> *Lee: Theorem 9.12*

^thm-69-4

> [!proof]+ Proof
> *(1)* is Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]] above, proved in Lecture 24. The indication for (1) given in Lecture 23: by uniqueness and the translation lemma, which is easy, there is only one way to continue the curve forwards in time and then backwards in time until either it never stops or it runs into the edge of the manifold. Openness of $\mathcal{D}$ is surprisingly long to prove.
>
> *(2)* *(Lecture 25: not proved in detail in class. That $\mathcal{D}$ is open is the hard part and takes quite a bit of work; once it is known, smoothness follows from local ODE theory. Filled in, following Lee's proof of Theorem 9.12; the argument gives openness and smoothness together.)* Let $W$ be the set of $(t, p) \in \mathcal{D}$ that have a neighbourhood of the form $J \times U \subseteq \mathcal{D}$, with $J \subseteq \mathbb{R}$ an open interval containing $0$ and $t$ and $U \subseteq M$ open, on which $\varphi$ is smooth. Every point $(t', p')$ of such a $J \times U$ is again in $W$, with the same $J \times U$, since $J \ni 0, t'$. So $W$ is open in $\mathbb{R} \times M$, and $\varphi$ is smooth on $W$, smoothness being local. It suffices to show $W = \mathcal{D}$.
>
> By the flow boxes of Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]], every $p \in M$ has $\varepsilon > 0$ and an open $U \ni p$ with $(-\varepsilon, \varepsilon) \times U \subseteq W$. Suppose $(\tau, p_0) \in \mathcal{D} \setminus W$. Then $\tau \neq 0$; say $\tau > 0$ (for $\tau < 0$ the argument is the same, with the supremum of the times $t \le 0$ where $(t, p_0) \notin W$). Let
>
> $$
> t_0 = \inf\{ t \ge 0 : (t, p_0) \notin W \} .
> $$
>
> The flow box at $p_0$ gives $t_0 > 0$; and $t_0 \le \tau$, so $t_0$ lies in the interval $(\alpha(p_0), \beta(p_0))$, which contains $0$ and $\tau$. By the definition of $t_0$, $(t, p_0) \in W$ for $0 \le t < t_0$.
>
> Let $q_0 = \varphi(t_0, p_0)$, and take a flow box $(-\varepsilon, \varepsilon) \times U_0 \subseteq W$ at $q_0$. The curve $\varphi^{p_0}$ is continuous at $t_0$, so there is $t_1$ with $\max(0, t_0 - \varepsilon) < t_1 < t_0$ and $\varphi(t_1, p_0) \in U_0$. As $(t_1, p_0) \in W$, there is $J_1 \times U_1 \subseteq \mathcal{D}$ around it, with $J_1 \ni 0, t_1$, on which $\varphi$ is smooth; shrinking $U_1$, by continuity, $\varphi(\{t_1\} \times U_1) \subseteq U_0$.
>
> Fix $p \in U_1$ and let $q = \varphi_{t_1}(p) \in U_0$. The curve $t \mapsto \varphi_{t - t_1}(q)$ is defined for $|t - t_1| < \varepsilon$ (flow box at $q_0$), it is an integral curve (translation lemma, Lemma [[§67 Integral Curves#^lem-67-4|§67.4]](1)), and at $t = t_1$ it equals $q = \varphi^p(t_1)$. By Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]] it agrees with $\varphi^p$ on the common domain, and the two together form an integral curve starting at $p$ on the open interval $\tilde J = J_1 \cup (t_1 - \varepsilon, t_1 + \varepsilon)$. By Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], $\tilde J \subseteq (\alpha(p), \beta(p))$ and this curve is $\varphi^p$. Hence $\tilde J \times U_1 \subseteq \mathcal{D}$, and
>
> $$
> \varphi(t, p) = \varphi\big(t - t_1, \varphi(t_1, p)\big) \qquad \text{for } (t, p) \in (t_1 - \varepsilon, t_1 + \varepsilon) \times U_1 ,
> $$
>
> a composite of smooth maps ($\varphi$ on $J_1 \times U_1$, then $\varphi$ on the flow box $(-\varepsilon, \varepsilon) \times U_0$). So $\varphi$ is smooth on the two open sets $J_1 \times U_1$ and $(t_1 - \varepsilon, t_1 + \varepsilon) \times U_1$, which cover $\tilde J \times U_1$. Now $\tilde J$ is an open interval containing $0$ and every $t \in [0, t_1 + \varepsilon)$, so $(t, p_0) \in W$ for all these $t$. As $t_1 + \varepsilon > t_0$, this contradicts the definition of $t_0$. Hence $W = \mathcal{D}$: $\mathcal{D}$ is open and $\varphi$ is smooth.

^pf-69-4

*Uses:* [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]], [[§67 Integral Curves#^lem-67-4|§67.4]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]

![[m591-68-a1.gif|480]]

*(Not from lecture; animation added, vault only.)* The flow of a complete field, the pendulum field $y\,\partial_x - \sin x\,\partial_y$ (chosen for the picture; gray: its integral curves), integrated numerically. A disc of initial points with a grid is carried along: each $\varphi_t$ moves it as a diffeomorphism would. Then flowing $1.2$ and then $s$ more (green) is compared with flowing $2.2$ at once (red dashed); at $s = 1$ they coincide, $\varphi_s \circ \varphi_t = \varphi_{s+t}$. This group law is Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]] below, and the diffeomorphism property, for a complete field, is Proposition [[§70 Complete Vector Fields#^prop-70-7|§70.7]] (Lee, Theorem 9.12).

$\varphi$ is just flowing along integral curves, as before, except that the domain of the time variable depends on the point, as in Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]]. The theorem is the local picture of Theorem [[§68 Local Existence and Uniqueness#^thm-68-1|§68.1]], with its rectangles $(-\varepsilon, \varepsilon) \times U$, put together on the whole manifold. In the two examples:
- Rotation (Example [[§68 Local Existence and Uniqueness#^ex-68-1|§68.1]]): $\alpha \equiv -\infty$, $\beta \equiv +\infty$, $\mathcal{D} = \mathbb{R} \times \mathbb{R}^2$.
- Escape (Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]]): $\alpha \equiv -\infty$, $\beta(x, y) = 1/(xy)$, so $\mathcal{D} = \{ (t, (x, y)) : x, y > 0,\ t\,xy < 1 \}$, open, and $\varphi(t, (x, y)) = \big(x/(1 - xyt),\ y\big)$, smooth on $\mathcal{D}$.

The first property of the flow is the group law, which is easy to prove.

> [!theorem] Proposition §69.5: The Group Law
> Let $\mathbf{X} \in \mathfrak{X}(M)$, $p \in M$ and $s \in (\alpha(p), \beta(p))$, and put $q = \varphi_s(p)$. Then:
>
> 1. $(\alpha(q), \beta(q)) = (\alpha(p) - s, \beta(p) - s)$;
> 2. $\varphi_t(\varphi_s(p)) = \varphi_{t+s}(p)$ for every $t$ with $t + s \in (\alpha(p), \beta(p))$.
>
> *Lee: Theorem 9.12(b)*

^prop-69-5

> [!proof]+ Proof
> *(Lecture 25. On the board: fix $s$; $t \mapsto \varphi_t(\varphi_s(p))$ is an integral curve starting at $\varphi_s(p)$; so is $t \mapsto \varphi_{t+s}(p) = \varphi^p(t + s)$, by the translation lemma (the variable $t$ is translated by $s$); by uniqueness, these curves agree. The domains in (1) are filled in.)* Let
>
> $$
> c(t) = \varphi^p(t + s), \qquad t \in (\alpha(p) - s, \beta(p) - s).
> $$
>
> By the translation lemma (Lemma [[§67 Integral Curves#^lem-67-4|§67.4]](1)), $c$ is an integral curve of $\mathbf{X}$, and $c(0) = \varphi^p(s) = q$. So $c$ starts at $q$, and by Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]
>
> $$
> (\alpha(p) - s, \beta(p) - s) \subseteq (\alpha(q), \beta(q)) \qquad\text{and}\qquad \varphi^q(t) = \varphi^p(t + s) \ \text{ for } t \in (\alpha(p) - s, \beta(p) - s). \tag{$\ast\ast$}
> $$
>
> In particular $-s \in (\alpha(q), \beta(q))$ and $\varphi_{-s}(q) = \varphi^p(0) = p$. The same argument with $q$ and $-s$ in place of $p$ and $s$ gives $(\alpha(q) + s, \beta(q) + s) \subseteq (\alpha(p), \beta(p))$, that is, $(\alpha(q), \beta(q)) \subseteq (\alpha(p) - s, \beta(p) - s)$. This proves (1). Then (2) is $(\ast\ast)$: if $t + s \in (\alpha(p), \beta(p))$, then $\varphi_t(\varphi_s(p)) = \varphi^q(t) = \varphi^p(t + s) = \varphi_{t+s}(p)$.

^pf-69-5

*Uses:* [[§67 Integral Curves#^lem-67-4|§67.4]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]

> [!theorem] Corollary §69.6: Flows Commute with Themselves
> When $s$, $t$ and $s + t$ all lie in $(\alpha(p), \beta(p))$,
>
> $$
> \varphi_t\big(\varphi_s(p)\big) = \varphi_s\big(\varphi_t(p)\big) = \varphi_{t + s}(p) .
> $$

^cor-69-6

> [!proof]+ Proof
> Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]] for the pair $(s, t)$, and for the pair $(t, s)$, as $s + t = t + s$.

^pf-69-6

*Uses:* [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]]

The hypothesis that $s$, $t$ and $s + t$ lie in the domain is needed: with flows one always has to check where things are defined.

![[m591-69-4.svg]]

*(Not from lecture; figure added.)* The group law along one integral curve: flowing for time $s$ (red) and then for time $t$ (green) from where one has arrived lands at the same point as flowing for time $t + s$ from $p$ (dashed). The curve is a spiral, $\varphi^p(\tau) = 2.2\,e^{-0.12\tau}(\cos\tau, \sin\tau)$, chosen for the picture.

![[m591-69-a1.gif|560]]

*(Not from lecture; animation added, vault only.)* The group law as an identity of maps. A disc of initial points under the spiral flow $\dot x = -0.12x - y$, $\dot y = x - 0.12y$ (chosen for the picture). Left, $\varphi_t \circ \varphi_s$: the disc flows for time $s = 1.7$ (red trail), then the clock is restarted and it flows for time $t = 1.9$ (green). Right, $\varphi_{t+s}$: one clock runs for $3.6$. Both end in the same place.

> [!theorem] Lemma §69.7: $\varphi_t$ Is a Diffeomorphism from $M_t$ onto $M_{-t}$
> Let $\mathbf{X} \in \mathfrak{X}(M)$ with flow $\varphi : \mathcal{D} \to M$ (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]). For $t \in \mathbb{R}$ let $M_t = \{ p \in M : (t, p) \in \mathcal{D} \}$. Then $M_t$ is open, and $\varphi_t$ maps $M_t$ diffeomorphically onto $M_{-t}$, with inverse $\varphi_{-t}$.
>
> *Lee: Theorem 9.12(c)*

^lem-69-7

> [!proof]+ Proof
> *(Not from lecture; Lee's argument, for every time $t$. It is used in [[§72 Lie Derivatives|§72]], where Corollary [[§72 Lie Derivatives#^cor-72-2|§72.2]] is the case of a flow box, with $|t|$ small.)* *Open and smooth.* The map $j_t : M \to \mathbb{R} \times M$, $j_t(p) = (t, p)$, is smooth, its components being a constant and the identity (Proposition [[§19 Smooth Functions and Smooth Maps#^prop-19-12|§19.12]]); in particular it is continuous, and $M_t = j_t^{-1}(\mathcal{D})$ is open because $\mathcal{D}$ is (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)); $\varphi_t = \varphi \circ j_t$ is smooth on $M_t$, a composite of smooth maps, $\varphi$ being smooth on $\mathcal{D}$ (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)).
>
> *$\varphi_t(M_t) \subseteq M_{-t}$.* Let $p \in M_t$, i.e. $t \in (\alpha(p), \beta(p))$, and $q = \varphi_t(p)$. By Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]](1), $(\alpha(q), \beta(q)) = (\alpha(p) - t, \beta(p) - t)$, which contains $-t$ because $0 \in (\alpha(p), \beta(p))$. So $q \in M_{-t}$.
>
> *Inverse.* For $p \in M_t$, Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]](2) with $s = t$ and time $-t$ (allowed, since $-t + t = 0 \in (\alpha(p), \beta(p))$) gives $\varphi_{-t}(\varphi_t(p)) = \varphi_0(p) = p$, the maximal integral curve starting at $p$ being at $p$ at time $0$. The same argument with $-t$ in place of $t$ shows that $\varphi_{-t}$ maps $M_{-t}$ into $M_t$ and $\varphi_t(\varphi_{-t}(q)) = q$ for $q \in M_{-t}$. So $\varphi_t : M_t \to M_{-t}$ and $\varphi_{-t} : M_{-t} \to M_t$ are smooth and inverse to each other.

^pf-69-7

*Uses:* [[§72 Lie Derivatives#^cor-72-2|§72.2]], [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]], [[§19 Smooth Functions and Smooth Maps#^prop-19-12|§19.12]]

> [!example] Example §69.3: A Flow Whose Domain Is Not a Product
> Let $M = \{ (x, y) \in \mathbb{R}^2 : x > 0,\ y > 0 \}$ be the open first quadrant and $\mathbf{X} = y x^2\, \partial/\partial x$, the field of Example [[§69 Maximal Integral Curves and Flows#^ex-69-1|§69.1]].
>
> 1. The maximal integral curve starting at $p = (x_0, y_0)$ is
>
> $$
> \varphi^p(t) = \Big( \frac{x_0}{1 - x_0 y_0\, t},\ y_0 \Big), \qquad t \in \big( \alpha(p), \beta(p) \big) = \Big( -\infty,\ \frac{1}{x_0 y_0} \Big) .
> $$
>
> 2. The flow domain and the flow (Definitions [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]] and [[§69 Maximal Integral Curves and Flows#^def-69-3|§69.3]]) are
>
> $$
> \mathcal{D} = \big\{ \big(t, (x, y)\big) \in \mathbb{R} \times M : t\,x\,y < 1 \big\}, \qquad \varphi\big(t, (x, y)\big) = \Big( \frac{x}{1 - xy\, t},\ y \Big) .
> $$
>
> $\mathcal{D}$ is open in $\mathbb{R} \times M$ and $\varphi$ is smooth, as Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2) asserts for every vector field. $\mathcal{D}$ is not a product $I \times M$: for $t > 0$ the map $\varphi_t$ is defined only on $\{ (x, y) \in M : xy < 1/t \}$.
> 3. For $s < \beta(p)$, the escape time of $\varphi_s(p)$ is $\beta(\varphi_s(p)) = \beta(p) - s$.
> 4. For $s < \beta(p)$ and $t + s < \beta(p)$, both sides of $\varphi_t(\varphi_s(p)) = \varphi_{t+s}(p)$ are defined, and they are equal.
>
> Parts (3) and (4) are Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]] for this field, obtained by direct computation.

^ex-69-3

> [!proof]+ Proof
> *(Assignment 8, Problem 1: the submitted solution.)*
>
> *(1), the integral curves.* Let $p = (x_0, y_0) \in M$ and let $c = (c_1, c_2) : J \to M$ be a smooth curve with $c(0) = p$. By Proposition [[§67 Integral Curves#^prop-67-2|§67.2]], $c$ is an integral curve of $\mathbf{X}$ if and only if
>
> $$
> \dot c_1 = c_2\, c_1^2, \qquad \dot c_2 = 0 .
> $$
>
> The second equation and $c_2(0) = y_0$ give $c_2(t) = y_0$ for all $t \in J$, and the first becomes $\dot c_1 = y_0\, c_1^2$ with $c_1(0) = x_0$. Since $c_1 > 0$ on $J$, we may divide by $c_1^2$:
>
> $$
> \frac{d}{dt}\Big( -\frac{1}{c_1} \Big) = \frac{\dot c_1}{c_1^2} = y_0, \qquad \text{so} \qquad -\frac{1}{c_1(t)} = y_0 t - \frac{1}{x_0} ,
> $$
>
> the constant being fixed by $c_1(0) = x_0$. Hence
>
> $$
> c_1(t) = \frac{x_0}{1 - x_0 y_0\, t}, \qquad c_2(t) = y_0 .
> $$
>
> Each step is reversible as long as $c_1 > 0$; so conversely this formula defines an integral curve of $\mathbf{X}$ starting at $p$ on any interval around $0$ on which it is defined and positive.
>
> *(1), the maximal interval.* Let $T = 1/(x_0 y_0) > 0$. The formula for $c_1$ is defined for $t \neq T$; the largest interval containing $0$ and avoiding $T$ is $(-\infty, T)$, and for $t < T$ we have $1 - x_0 y_0\, t > 0$, so $c_1(t) > 0$ and $c(t) \in M$. So the formula defines an integral curve $c : (-\infty, T) \to M$ starting at $p$. It is maximal: suppose $\tilde c : \tilde J \to M$ is an integral curve starting at $p$ on an interval $\tilde J \ni 0$ with $T \in \tilde J$. By uniqueness (Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]), $\tilde c = c$ on $[0, T)$, so $\tilde c_1(t) = c_1(t) \to +\infty$ as $t \to T^-$, contradicting the continuity of $\tilde c$ at $T$. Hence $c = \varphi^p$, $\alpha(p) = -\infty$ and $\beta(p) = 1/(x_0 y_0)$ (Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]).
>
> *(2), the flow.* By Definitions [[§69 Maximal Integral Curves and Flows#^def-69-2|§69.2]] and [[§69 Maximal Integral Curves and Flows#^def-69-3|§69.3]] and (1),
>
> $$
> \mathcal{D} = \bigcup_{(x, y) \in M} \Big( -\infty,\ \frac{1}{xy} \Big) \times \{ (x, y) \} = \Big\{ \big(t, (x, y)\big) \in \mathbb{R} \times M : t < \frac{1}{xy} \Big\} ,
> $$
>
> and $\varphi(t, (x, y)) = \varphi^{(x, y)}(t)$ is the formula of the statement. Since $xy > 0$ on $M$, the condition $t < 1/(xy)$ is equivalent to $t\,x\,y < 1$.
>
> *(2), $\mathcal{D}$ is open.* The function $f : \mathbb{R} \times M \to \mathbb{R}$, $f(t, x, y) = t\,x\,y$, is a polynomial, hence continuous, and $\mathcal{D} = f^{-1}\big( (-\infty, 1) \big)$ is the preimage of an open set.
>
> *(2), $\varphi$ is smooth.* On $\mathcal{D}$ the denominator $1 - xy\, t$ is positive. So the first component of $\varphi$ is a rational function of $(t, x, y)$ whose denominator does not vanish on the open set $\mathcal{D} \subseteq \mathbb{R}^3$, hence smooth; the second component, $y$, is smooth.
>
> *(2), not a product.* If $\mathcal{D}$ were $I \times M$ for a set $I \subseteq \mathbb{R}$, then $I$ would contain no $t > 0$, since the point $(x, y) = (2/t, 1)$ of $M$ has $t\,x\,y = 2 \ge 1$; and it would contain every $t \le 0$. But $\mathcal{D} \neq (-\infty, 0] \times M$: $\big(\tfrac12, (1, 1)\big) \in \mathcal{D}$.
>
> *(3).* Let $s < \beta(p)$, so that $1 - x_0 y_0\, s > 0$, and put $p' = \varphi_s(p) = (x', y_0)$ with $x' = x_0/(1 - x_0 y_0\, s)$. By (1),
>
> $$
> \beta(p') = \frac{1}{x' y_0} = \frac{1 - x_0 y_0\, s}{x_0 y_0} = \beta(p) - s .
> $$
>
> *(4), both sides are defined.* Since $t + s < \beta(p)$, we get $t < \beta(p) - s = \beta(p')$ by (3); so $(t, p') \in \mathcal{D}$ and $\varphi_t(\varphi_s(p))$ is defined. Also $(t + s, p) \in \mathcal{D}$, so $\varphi_{t+s}(p)$ is defined.
>
> *(4), the group law.* Multiplying numerator and denominator by $1 - x_0 y_0\, s > 0$,
>
> $$
> \frac{x'}{1 - x' y_0\, t} = \frac{\dfrac{x_0}{1 - x_0 y_0\, s}}{1 - \dfrac{x_0 y_0\, t}{1 - x_0 y_0\, s}} = \frac{x_0}{(1 - x_0 y_0\, s) - x_0 y_0\, t} = \frac{x_0}{1 - x_0 y_0\, (t + s)} .
> $$
>
> Hence
>
> $$
> \varphi_t\big( \varphi_s(p) \big) = \varphi_t(x', y_0) = \Big( \frac{x'}{1 - x' y_0\, t},\ y_0 \Big) = \Big( \frac{x_0}{1 - x_0 y_0\, (t + s)},\ y_0 \Big) = \varphi_{t+s}(p) .
> $$

^pf-ex-69-3

*Uses:* [[§67 Integral Curves#^prop-67-2|§67.2]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], [[§69 Maximal Integral Curves and Flows#^def-69-2|Def. §69.2]], [[§69 Maximal Integral Curves and Flows#^def-69-3|Def. §69.3]]

> [!remark]- Connections
> - The domain $M_t$ of the time-$t$ map of a flow: [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]]; the care needed with two incomplete fields: [[§72 Lie Derivatives#^rem-72-5|Remark: Commuting Flows of Incomplete Fields]].
> - An integral curve that stops in finite time must leave every compact set: [[§70 Complete Vector Fields#^thm-70-4|§70.4]].

The assignment asks for (4) when $t$, $s$ and $t + s$ are all less than $\beta(p)$. The computation uses only $s < \beta(p)$ and $t + s < \beta(p)$, as in Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]](2); $t$ itself may be larger than $\beta(p)$ when $s$ is negative.

![[m591-77-1.svg]]

*(Not from lecture; figure added.)* Example [[§69 Maximal Integral Curves and Flows#^ex-69-3|§69.3]]. Left: the integral curves of $\mathbf{X} = y x^2\, \partial/\partial x$ in the quadrant run to the right along the lines $y = y_0$, faster and faster; all points of the hyperbola $xy = 1/T$ (dashed) escape at the same time $\beta = T$. Right: the slice $y = 1$ of the flow domain, $\{ (x, t) : t < 1/x \}$ (shaded), an open set that is not a product; over $x = 1$ it contains the interval $(-\infty, 1)$, the maximal domain of the integral curve starting at $(1, 1)$.

![[m591-77-a1.gif|620]]

*(Not from lecture; animation added, vault only.)* Example [[§69 Maximal Integral Curves and Flows#^ex-69-3|§69.3]] in motion. Six points start on the line $x_0 = 0.6$ and run to the right along $y = y_0$; the point at height $y_0$ leaves the quadrant at its escape time $\beta = 1/(x_0y_0)$, the higher ones first. The dashed hyperbola $xy = 1/t$ sweeps towards the axes: at time $t$ the points on it are the ones escaping, and the time-$t$ map $\varphi_t$ is defined only below it.
