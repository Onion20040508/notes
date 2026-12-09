---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 10
section: 72
tags: [differentiable-manifolds, math591]
---
← [[§71 The Exponential Map]] · ↑ [[· 10 Integral Curves and Flows]] · [[§73 Stokes' Theorem in Calculus III]] →

*Stage: dynamics — Differentiating along a flow: on functions the Lie derivative is the field itself, on vector fields it is the bracket; commuting fields are those invariant under each other's flows.*

*(Lecture 27.)* The Lie derivative is a general construction; it returns for differential forms in [[§86 Lie Derivatives of Forms|§86]].

*Motivation.* Go back to the definition of $\partial/\partial x^1$ on functions $f : \mathbb{R}^m \to \mathbb{R}$ (or on an open subset; the definition is local). If $p = (a^1, \ldots, a^m)$,

$$
\frac{\partial f}{\partial x^1}(p) = \lim_{t \to 0} \frac{1}{t}\Big( f(a^1 + t, a^2, \ldots, a^m) - f(a^1, \ldots, a^m) \Big) .
$$

*Observation:* the integral curve of $\mathbf{X} = \partial/\partial x^1$ starting at $p$ is $\varphi_t(p) = (a^1 + t, a^2, \ldots, a^m)$, exactly what sits inside the first $f$. So, with the pullback $(\varphi_t^{\ast}f)(p) = f(\varphi_t(p))$ (Definition [[§53 One-Forms#^def-53-7|§53.7]]),

$$
\frac{\partial f}{\partial x^1}(p) = \lim_{t \to 0} \frac{1}{t}\Big( (\varphi_t^{\ast}f)(p) - f(p) \Big) ,
$$

and the right-hand side now makes sense on a manifold.

> [!definition] Definition §72.1: Lie Derivative of a Function
> Let $\mathbf{X} \in \mathfrak{X}(M)$, with flow $\varphi$, and $p \in M$. For $f \in C^\infty(M)$, the **Lie derivative** of $f$ with respect to $\mathbf{X}$ at $p$ is
>
> $$
> (\mathcal{L}_{\mathbf{X}} f)(p) = \lim_{t \to 0} \frac{1}{t}\Big( (\varphi_t^{\ast}f)(p) - f(p) \Big) .
> $$
>
> The field differentiated along is the subscript. Only small $t$ enter, and $\varphi_t(p)$ is defined for $|t|$ small (Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]]), so $\mathbf{X}$ need not be complete.
>
> *Lee: Ch. 9, Lie Derivatives*

^def-72-1

> [!theorem] Proposition §72.1: On Functions $\mathcal{L}_{\mathbf{X}}$ Is $\mathbf{X}$
> For $\mathbf{X} \in \mathfrak{X}(M)$ and $f \in C^\infty(M)$, $\mathcal{L}_{\mathbf{X}} f = \mathbf{X}f$. So $\mathcal{L}_{\mathbf{X}}$, as an operator on $C^\infty(M)$, is $\mathbf{X}$ itself.
>
> *Lee: Ch. 9, Lie Derivatives*

^prop-72-1

> [!proof]+ Proof
> *(Lecture 27.)* The limit is the derivative at $t = 0$ of the real function $t \mapsto f(\varphi_t(p))$:
>
> $$
> (\mathcal{L}_{\mathbf{X}} f)(p) = \frac{d}{dt}\Big|_{t=0} f\big(\varphi_t(p)\big) = (\mathbf{X}f)(p),
> $$
>
> because $t \mapsto \varphi_t(p)$ is an integral curve of $\mathbf{X}$ starting at $p$, so its velocity at $0$, which acts on $f$ by this derivative (Definition [[§31 Tangent Vectors as Velocities of Curves#^def-31-3|§31.3]]), is $\mathbf{X}_p$.

^pf-72-1

*Uses:* [[§31 Tangent Vectors as Velocities of Curves#^def-31-3|Def. §31.3]]

> [!remark] Remark: The Flow and the Operator
> Proposition [[§72 Lie Derivatives#^prop-72-1|§72.1]] gives no new operator, but it connects the two descriptions of a vector field: the dynamical one, by its flow, and the algebraic one, as a derivation of $C^\infty(M)$. The Lie derivative of other objects is defined by the same formula.

^rem-72-1

> [!remark] Remark: Lie Derivatives of Other Objects
> In the definition, $f$ can be replaced by any object that can be pulled back by $\varphi_t$ (a tensor field; of the tensors, these notes define only the differential forms). In this course these are differential forms, which pull back naturally (for one-forms, Definition [[§53 One-Forms#^def-53-8|§53.8]]; in general, Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]], with the Lie derivative of forms in [[§86 Lie Derivatives of Forms|§86]]), and vector fields. A vector field cannot be pulled back by a general map, but each $\varphi_t$ is a diffeomorphism onto its image, so $d\varphi_t$ is invertible and its inverse carries the field back; this is Definition [[§72 Lie Derivatives#^def-72-2|§72.2]] below.

^rem-72-2

> [!remark] Remark: Where $\varphi_t$ Is Defined
> If $\mathbf{X}$ is incomplete, $\varphi_t$ is not defined on all of $M$. By the existence of flow boxes (Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]]), every $p$ has a neighbourhood $U$ and $\varepsilon > 0$ such that $\varphi_t$ is defined on $U$ for $|t| < \varepsilon$; $\varphi_t(U)$ need not lie in $U$, and $\varphi_{-t} : \varphi_t(U) \to U$ brings it back, by the group law (Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]]); moreover $\varphi_{-t}$ is defined and smooth on an open set containing $\varphi_t(U)$ (Corollary [[§72 Lie Derivatives#^cor-72-2|§72.2]] below, from Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]] in [[§69 Maximal Integral Curves and Flows|§69]]). An open domain is needed: the definition below takes the differential of $\varphi_{-t}$, which requires the map on a neighbourhood, not only along one trajectory.

^rem-72-3

> [!theorem] Corollary §72.2: The Inverse Flow Map $\varphi_{-t}$ Has an Open Domain
> Let $\mathbf{X} \in \mathfrak{X}(M)$ with flow $\varphi : \mathcal{D} \to M$ (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]), and let $(-\varepsilon, \varepsilon) \times U$ be a flow box (Definition [[§69 Maximal Integral Curves and Flows#^def-69-4|§69.4]]). For $|t| < \varepsilon$:
>
> 1. $M_{-t} = \{ q \in M : (-t, q) \in \mathcal{D} \}$ is open in $M$, and $\varphi_{-t} : M_{-t} \to M$ is smooth;
> 2. $\varphi_t(U) \subseteq M_{-t}$, and $\varphi_{-t}(\varphi_t(q)) = q$ for every $q \in U$.

^cor-72-2

> [!proof]+ Proof
> *(Filled in.)* *(1)* is Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]] at the time $-t$: $M_{-t}$ is open and $\varphi_{-t}$ is smooth on it.
>
> *(2)* Let $q \in U$. Since $(t, q) \in (-\varepsilon, \varepsilon) \times U \subseteq \mathcal{D}$, $q \in M_t$. By Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]], $\varphi_t$ maps $M_t$ into $M_{-t}$, with inverse $\varphi_{-t}$; so $\varphi_t(q) \in M_{-t}$ and $\varphi_{-t}(\varphi_t(q)) = q$.

^pf-72-2

*Uses:* [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]]

![[m591-72-1.svg]]

> [!definition] Definition §72.2: Lie Derivative of a Vector Field
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$, let $\varphi$ be the flow of $\mathbf{X}$, and $p \in M$. The **Lie derivative** of $\mathbf{Y}$ with respect to $\mathbf{X}$ at $p$ is
>
> $$
> (\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p = \lim_{t \to 0} \frac{1}{t}\Big( d(\varphi_{-t})_{\varphi_t(p)}\big(\mathbf{Y}_{\varphi_t(p)}\big) - \mathbf{Y}_p \Big) \in T_pM .
> $$
>
> *Lee: Ch. 9, Lie Derivatives*

^def-72-2

The two fields play different roles: $\mathbf{Y}$ is differentiated, along the flow of $\mathbf{X}$. Along the integral curve $t \mapsto \varphi_t(p)$, take the value of $\mathbf{Y}$ at $\varphi_t(p)$ and carry it back to $T_pM$ by $d(\varphi_{-t})_{\varphi_t(p)} : T_{\varphi_t(p)}M \to T_pM$; this uses $\varphi_{-t}$ near $\varphi_t(p)$, which it sends back to $p$ by the group law.

![[m591-72-2.svg]]

*(Figure after the board.)* The value of $\mathbf{Y}$ along the trajectory, carried back to $T_pM$ by the flow.

![[m591-72-a2.gif|620]]

*(Not from lecture; animation added, vault only.)* The definition in motion, for an explicit flow on $\mathbb{R}^2$: $\mathbf{X} = \partial_x + f(x)\,\partial_y$ with $f = F'$, $F(x) = \tfrac12 \sin(0.9x)$, whose flow $\varphi_t(x, y) = (x + t,\ y + F(x + t) - F(x))$ moves along the grey curves, and $\mathbf{Y} = (0.6 + 0.25y)\,\partial_x + (0.25 + 0.35x)\,\partial_y$. As $t$ runs down to $0$, the value $\mathbf{Y}_{\varphi_t(p)}$ (orange, right) is carried back by $d(\varphi_{-t})$ (here the shear $\begin{psmallmatrix} 1 & 0 \\ f(x_p) - f(x_p + t) & 1 \end{psmallmatrix}$) to $V_t \in T_pM$ (blue). Both $\mathbf{Y}_{\varphi_t(p)}$ and $V_t$ approach $\mathbf{Y}_p$, by continuity; what the Lie derivative measures is the rate. The gap $V_t - \mathbf{Y}_p$ (green, drawn at the tip of $\mathbf{Y}_p$ and again on the right) shrinks to $0$ like $t\,[\mathbf{X}, \mathbf{Y}]_p$, while the difference quotient $\frac1t(V_t - \mathbf{Y}_p)$ (red) does not shrink: it settles on $[\mathbf{X}, \mathbf{Y}]_p = \big(\tfrac14 f(x_p),\ 0.35 - \mathbf{Y}^1(p) f'(x_p)\big)$ (grey), computed from the bracket in coordinates, as Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]] predicts.

*Observation.* The limit is the limit of a curve of vectors

$$
V_t = d(\varphi_{-t})_{\varphi_t(p)}\big(\mathbf{Y}_{\varphi_t(p)}\big) \in T_pM
$$

in the fixed vector space $T_pM$, so it is taken in any linear coordinates on $T_pM$: $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p = \dot V_0$. Note that $V_t \to V_0 = \mathbf{Y}_p$ as $t \to 0$, by continuity, just as $\mathbf{Y}_{\varphi_t(p)} \to \mathbf{Y}_p$; the Lie derivative is not where $V_t$ goes but how fast it gets there: $V_t - \mathbf{Y}_p = t\,(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p + o(t)$. Letting $p$ vary, this defines $\mathcal{L}_{\mathbf{X}}\mathbf{Y}$, a vector field on $M$. (For differential forms no such construction is needed, since forms pull back.)

That the limit exists is not obvious; it is the content of the next lemma.

> [!theorem] Lemma §72.3: The Lie Derivative Exists and Is Smooth
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$, with $\varphi$ the flow of $\mathbf{X}$.
>
> 1. For every $p \in M$ there is $\delta > 0$ such that $t \mapsto V_t = d(\varphi_{-t})_{\varphi_t(p)}\big(\mathbf{Y}_{\varphi_t(p)}\big)$ is a smooth curve in $T_pM$ for $|t| < \delta$.
> 2. The limit in Definition [[§72 Lie Derivatives#^def-72-2|§72.2]] exists at every $p \in M$, and it is the derivative $\dot V_0$ of the curve of (1); $\mathcal{L}_{\mathbf{X}}\mathbf{Y}$ is a smooth vector field.
>
> *Lee: Lemma 9.36*

^lem-72-3

> [!proof]+ Proof
> *(Stated without proof in Lecture 27; Lee's proof, filled in.)* Fix $p \in M$ and a chart $(U, (x^i))$ at $p$. Since $\mathcal{D}$ is open and $\varphi$ is continuous (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)), with $(0, p) \in \mathcal{D}$ and $\varphi(0, p) = p$, there are $\delta > 0$ and open sets $U_1 \subseteq U_0 \subseteq U$ containing $p$ with $(-\delta, \delta) \times U_0 \subseteq \mathcal{D}$, $\varphi\big((-\delta, \delta) \times U_0\big) \subseteq U$ and $\varphi\big((-\delta, \delta) \times U_1\big) \subseteq U_0$. Write $\varphi^i(t, x)$ for the components of $\varphi$ on $(-\delta, \delta) \times U_0$ in the chart.
>
> Let $|t| < \delta$ and $x \in U_1$. Then $\varphi_t(x) \in U_0$, and on the open set $U_0$ the map $\varphi_{-t} = \varphi(-t, \cdot\,)$ is defined with values in $U$; the Jacobian of its coordinate representation at $\varphi_t(x)$ is the matrix $\big(\frac{\partial \varphi^i}{\partial x^j}(-t, \varphi(t, x))\big)$. Hence, by Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]] (the matrix of a differential in coordinates is the Jacobian of the coordinate representation),
>
> $$
> V_t(x) := d(\varphi_{-t})_{\varphi_t(x)}\big(\mathbf{Y}_{\varphi_t(x)}\big) = \sum_{i,j} \frac{\partial \varphi^i}{\partial x^j}\big(-t, \varphi(t, x)\big)\, Y^j\big(\varphi(t, x)\big)\, \frac{\partial}{\partial x^i}\Big|_x ,
> $$
>
> where $Y^j$ are the components of $\mathbf{Y}$. The coefficient of $\partial/\partial x^i|_x$ is a smooth function of $(t, x) \in (-\delta, \delta) \times U_1$, a composite of smooth functions. Therefore $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_x$, the $t$-derivative at $t = 0$ of this expression (Definition [[§72 Lie Derivatives#^def-72-2|§72.2]]), exists for each $x \in U_1$, and its coefficients $\frac{\partial}{\partial t}\big|_{t=0}$ of smooth functions of $(t, x)$ are smooth in $x$. As $p$ was arbitrary, $\mathcal{L}_{\mathbf{X}}\mathbf{Y}$ is defined everywhere and is a smooth vector field. This proves (2). Part (1) is the formula at $x = p$: the coefficients of $V_t(p)$ are smooth functions of $t \in (-\delta, \delta)$, so $t \mapsto V_t(p)$ is a smooth curve in $T_pM$.

^pf-72-3

*Uses:* [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]]

> [!example] Example §72.1: The Lie Derivative along $\partial/\partial x^1$
> On $\mathbb{R}^m$ let $\mathbf{X} = \partial/\partial x^1$ and $\mathbf{Y} = \sum_i g^i\, \partial/\partial x^i$. The flow is translation in the first variable,
>
> $$
> \varphi_t(x^1, \ldots, x^m) = (x^1 + t, x^2, \ldots, x^m), \qquad \text{i.e. } \varphi_t(x) = x + te_1, \quad e_1 = (1, 0, \ldots, 0) .
> $$
>
> Its differential is the identity everywhere, in the coordinate bases: $d(\varphi_{-t})_{x}(\partial/\partial x^i|_x) = \partial/\partial x^i|_{x - te_1}$. So
>
> $$
> (\mathcal{L}_{\partial/\partial x^1}\mathbf{Y})_p = \lim_{t \to 0} \frac{1}{t}\big( \mathbf{Y}_{p + te_1} - \mathbf{Y}_p \big) = \lim_{t \to 0} \frac{1}{t} \sum_{i=1}^m \big( g^i(p + te_1) - g^i(p) \big) \frac{\partial}{\partial x^i}\Big|_p = \sum_{i=1}^m \frac{\partial g^i}{\partial x^1}(p)\, \frac{\partial}{\partial x^i}\Big|_p .
> $$
>
> The flow is written down at every point $x$, not only along the trajectory of $p$, because the definition takes the differential of the time-$t$ map. Here the Lie derivative is componentwise differentiation of $\mathbf{Y}$ in the direction $x^1$; this case is the core of the proof of Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]].

^ex-72-1

The Lie derivative of a vector field turns out to be a known operation, the bracket. The proof uses a normal form for a vector field near a point where it does not vanish; its proof, by the flow, was postponed to Lecture 28 and is given after the lemma.

> [!theorem] Lemma §72.4: Canonical Form Near a Regular Point
> Let $\mathbf{X} \in \mathfrak{X}(M)$ and $p \in M$ with $\mathbf{X}_p \neq 0$. There is a coordinate chart $(U, x^1, \ldots, x^m)$ with $p \in U$ such that
>
> $$
> \mathbf{X}|_U = \frac{\partial}{\partial x^1} .
> $$
>
> *Lee: Theorem 9.22*

^lem-72-4

> [!proof]+ Proof
> *(Lecture 28, the last proof on vector fields in the course. Here $\varphi$ is the flow of $\mathbf{X}$, so the charts are called $\psi$ and $y$ along the way. Details marked are filled in.)* Start with any coordinates $\psi = (u^1, \ldots, u^m)$ at $p$, centred: $\psi(p) = 0$.
>
> *Step 1: a linear change of coordinates.* Find an invertible linear map $L : \mathbb{R}^m \to \mathbb{R}^m$ such that, for the new coordinates $(y^1, \ldots, y^m) = L(u^1, \ldots, u^m)$, i.e. $y^i = \sum_j a_{ij} u^j$,
>
> $$
> \mathbf{X}_p = \frac{\partial}{\partial y^1}\Big|_p \qquad (\text{at } p \text{ only}).
> $$
>
> This is possible because $\mathbf{X}_p \neq 0$: in the $u$-coordinates $\mathbf{X}_p$ is a nonzero vector of $\mathbb{R}^m$, and $L$ only has to send it to $e_1$; $L$ need not be a rotation, and may have to rescale.
>
> ![[m591-72-7.svg]]
>
> Let $V \subseteq M$ be the domain of $(y^1, \ldots, y^m)$, and introduce the hypersurface
>
> $$
> S = \{ y^1 = 0 \} \subseteq V , \qquad \dim S = m - 1 ,
> $$
>
> with coordinates $(y^2, \ldots, y^m)$. On $V$, $\mathbf{X}|_V = \sum_i f^i\, \partial/\partial y^i$ with $f^1(p) = 1$ and $f^i(p) = 0$ for $i = 2, \ldots, m$. Shrinking $V$, we may assume $f^1 \neq 0$ on $S$: then $\mathbf{X}$ is transverse to $S$ at every point of $S$. (The assumption is geometric, a field crossing $S$ everywhere; the argument below only uses $f^1(p) \neq 0$.)
>
> *Step 2: flow out $S$.* Flow out $S$ by the flow of $\mathbf{X}$: the integral curves through all the points of $S$ fill a neighbourhood of $p$. By a flow box at $p$ (Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]]), shrinking $S$ around $p$, there is $\varepsilon > 0$ such that
>
> $$
> \theta : (-\varepsilon, \varepsilon) \times S \longrightarrow M, \qquad (t, q) \longmapsto \varphi_t(q)
> $$
>
> is defined; it is smooth, as the restriction of the flow (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](2)).
>
> *Claim: $d\theta_{(0,p)} = \mathrm{Id}$,* in the coordinates $(t, y^2, \ldots, y^m)$ on $(-\varepsilon, \varepsilon) \times S$ and $(y^1, \ldots, y^m)$ on $V$. Since $\theta(0, q) = q$, the curves $t \mapsto \theta(0, y^2, \ldots, y^i + t, \ldots, y^m)$, $i = 2, \ldots, m$, are the coordinate curves of $S$, so in the $S$ directions $d\theta_{(0,p)}$ is the identity block. And $t \mapsto \theta(t, 0, \ldots, 0) = \varphi_t(p)$ is the integral curve through $p$, whose velocity at $t = 0$ is $\mathbf{X}_p = \partial/\partial y^1|_p$, by the choice of the $y$-coordinates. So $d\theta_{(0,p)}$ sends each coordinate vector to the coordinate vector of the same index. The dimensions match, $1 + (m - 1) = m$, so by the inverse function theorem (Theorem [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]] in charts, as in the proof of Theorem [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]], at the single point $(0, p)$), $\theta$ is a local diffeomorphism near $(0, p)$: there are a neighbourhood $U$ of $p$ and an inverse
>
> $$
> \theta^{-1} : U \longrightarrow (-\varepsilon, \varepsilon) \times S
> $$
>
> (onto an open neighbourhood of $(0, p)$, shrinking $\varepsilon$ and $S$ again).
>
> *Step 3: the coordinates.* Define
>
> $$
> (x^1, \ldots, x^m) = (t, y^2, \ldots, y^m) \circ \theta^{-1} \qquad \text{on } U .
> $$
>
> *(Filled in.)* This is a chart: a composite of the diffeomorphism $\theta^{-1}$ onto an open set and the coordinates $(t, y^2, \ldots, y^m)$, so a diffeomorphism of $U$ onto an open subset of $\mathbb{R}^m$ (Proposition [[§28 Derivations and the Abstract Tangent Space#^prop-28-9|§28.9]]). Geometrically: given $q \in U$, there is $(t, r) \in (-\varepsilon, \varepsilon) \times S$ with $q = \theta(t, r)$: the integral curve starting at $r \in S$ passes through $q$ at time $t$. So $x^1(q) = t$ is the time it takes to flow from $S$ to $q$, and $(x^2, \ldots, x^m)(q)$ are the $y$-coordinates of the point $r$ where the curve through $q$, traced back, meets $S$.
>
> *In these coordinates, $\mathbf{X} = \partial/\partial x^1$.* $\partial/\partial x^1|_q$ is the velocity of the curve that fixes all other coordinates and translates $x^1$ (Proposition [[§31 Tangent Vectors as Velocities of Curves#^prop-31-1|§31.1]]). That curve is $s \mapsto \theta(t + s, r) = \varphi_{t+s}(r)$, which equals $\varphi_s(q)$ by the group law (Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]]): the integral curve of $\mathbf{X}$ through $q$. Its velocity at $s = 0$ is $\mathbf{X}_q$. So the $x^1$-coordinate curves are exactly the integral curves of $\mathbf{X}$.

^pf-72-4

*Uses:* [[§69 Maximal Integral Curves and Flows#^lem-69-3|§69.3]], [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]], [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]], [[§28 Derivations and the Abstract Tangent Space#^prop-28-9|§28.9]], [[§31 Tangent Vectors as Velocities of Curves#^prop-31-1|§31.1]], [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]]

![[m591-72-8.svg]]

*(Figure after the board, redrawn from a computed field.)* The *flowout* of the transverse slice $S$, for the field $\mathbf{X} = \big(1 - 0.15 (y^2)^2\big)\, \partial/\partial y^1 + (0.5\, y^1 + 0.2\, y^2)\, \partial/\partial y^2$ on the plane, with $\mathbf{X}_p = \partial/\partial y^1|_p$ at $p = 0$. Left: the domain $(-\varepsilon, \varepsilon) \times S$ of $\theta$, with the lines $\{t\} \times S$ (grey) and $(-\varepsilon, \varepsilon) \times \{r\}$ (blue). Right: their images in $V$, the slices $\varphi_t(S)$ (grey, $t = \pm 0.5, \pm 1$) and the integral curves of $\mathbf{X}$ through points of $S$ (blue); the shaded region is $U = \theta\big((-\varepsilon, \varepsilon) \times S\big)$. Each point $q$ near $p$ is reached by exactly one integral curve from $S$, after a time $t$: here $q = \theta(t, r)$ with $t = 0.8$ (red). The chart $\theta^{-1}$ gives $q$ the coordinates $x^1(q) = t$, the time from $S$ to $q$, and $(x^2, \ldots, x^m)(q) = (y^2, \ldots, y^m)(r)$, the coordinates of the starting point. The construction reappears in classical mechanics, where $t$ is physical time. Lee proves the theorem with his flowout theorem (Theorem 9.20); the inverse function theorem above does the same job locally.

![[m591-72-a3.gif|620]]

*(Not from lecture; animation added, vault only.)* The flowout of the figure in motion, for the same field: as $t$ runs from $0$ to $\varepsilon = 1.1$, the slices $\varphi_t(S)$ and $\varphi_{-t}(S)$ (red) move off $S$ in both directions and the integral curves through points of $S$ (blue) grow behind them. On the left the same happens in $(-\varepsilon, \varepsilon) \times S$, with straight lines: the right picture is the image of the left one under $\theta$, and the grey slices $t = \pm 0.5, \pm 1$ left behind become the grid of the chart $(x^1, \ldots, x^m) = \theta^{-1}$.

![[m591-72-3.svg]]

*Lemma [[§72 Lie Derivatives#^lem-72-4|§72.4]] in a picture. Left: integral curves of $\mathbf{X}$ in $M$ near $p$ (continuing outside $U$), and the chart domain $U$. Right: in the chart $(x^1, \ldots, x^m)$, the same curves are the parallel lines on which $x^2, \ldots, x^m$ are constant, run at unit speed in $x^1$.*

A field that is nonzero at $p$ is nonzero on a neighbourhood of $p$, by continuity, and in suitable coordinates there it is the constant field $\partial_1$: its integral curves are straightened into parallel lines.

> [!theorem] Theorem §72.5: The Lie Derivative Is the Bracket
> For $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$,
>
> $$
> \mathcal{L}_{\mathbf{X}}\mathbf{Y} = [\mathbf{X}, \mathbf{Y}] .
> $$
>
> *Lee: Theorem 9.38*

^thm-72-5

> [!proof]+ Proof
> *(Lecture 27, modulo Lemmas [[§72 Lie Derivatives#^lem-72-3|§72.3]] and [[§72 Lie Derivatives#^lem-72-4|§72.4]]. The locality in Case 2 and the continuity argument in Case 3 are filled in.)* Take $p \in M$.
>
> *Case 1: $\mathbf{X}$ is zero in a neighbourhood $W$ of $p$.* Then $\varphi_t(q) = q$ for all $q \in W$, since $\mathbf{X} = 0$ there and so the constant curve is an integral curve there. So $\varphi_{-t}$ is the identity on the open set $W$, $d(\varphi_{-t})_p = \mathrm{id}$, $V_t = \mathbf{Y}_p$, and $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p = 0 \in T_pM$. Also $[\mathbf{X}, \mathbf{Y}]_p f = \mathbf{X}_p(\mathbf{Y}f) - \mathbf{Y}_p(\mathbf{X}f) = 0$, as $\mathbf{X}_p = 0$ and $\mathbf{X}f$ vanishes on $W$, so its germ at $p$ is $0$.
>
> *Case 2: $\mathbf{X}_p \neq 0$.* Take the chart $(U, x^1, \ldots, x^m)$ of Lemma [[§72 Lie Derivatives#^lem-72-4|§72.4]], with $\mathbf{X}|_U = \partial/\partial x^1$, and write $\mathbf{Y} = \sum_i g^i\, \partial/\partial x^i$ on $U$. *(Filled in.)* The Lie derivative at $p$ only involves $\varphi_t$ near $p$ and $\varphi_{-t}$ near $\varphi_t(p)$, for small $t$. Choose a neighbourhood $U' \subseteq U$ of $p$ and $\varepsilon > 0$ with $\varphi_t(U') \subseteq U$ for $|t| < \varepsilon$. For $q \in U'$, the curve $t \mapsto \varphi_t(q)$, $|t| < \varepsilon$, is an integral curve of $\partial/\partial x^1$ inside $U$, so in coordinates it is $x(q) + te_1$ (Lemma [[§67 Integral Curves#^lem-67-5|§67.5]] and uniqueness). So in the chart the flow is the translation of Example [[§72 Lie Derivatives#^ex-72-1|§72.1]], and the problem reduces to that Euclidean computation:
>
> $$
> \mathcal{L}_{\partial/\partial x^1}\mathbf{Y} = \sum_i \frac{\partial g^i}{\partial x^1}\, \frac{\partial}{\partial x^i} \qquad \text{at } p ,
> $$
>
> the left-hand side of the identity. The right-hand side, by Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]]:
>
> $$
> \Big[ \frac{\partial}{\partial x^1}, \sum_i g^i \frac{\partial}{\partial x^i} \Big] = \sum_i \frac{\partial g^i}{\partial x^1}\, \frac{\partial}{\partial x^i} ,
> $$
>
> since the other term, $\mathbf{Y}$ applied to the coefficients of $\partial/\partial x^1$, vanishes: they are constant. The two sides agree.
>
> *Case 3: $\mathbf{X}_p = 0$, but $\mathbf{X}$ is not zero on any neighbourhood of $p$.* Cases 1 and 2 do not cover every point: $p$ may lie on the boundary of the support of $\mathbf{X}$. This case follows by continuity, given that the Lie derivative is smooth. *(Filled in.)* Every neighbourhood of $p$ contains points $q$ with $\mathbf{X}_q \neq 0$, so $p$ is a limit of such points. At those points the two sides agree by Case 2, and both $\mathcal{L}_{\mathbf{X}}\mathbf{Y}$ (Lemma [[§72 Lie Derivatives#^lem-72-3|§72.3]]) and $[\mathbf{X}, \mathbf{Y}]$ (Lemma [[§58 Lie Bracket and Lie Algebra#^lem-58-1|§58.1]]) are continuous. In a chart around $p$ their components are continuous functions agreeing at the points $q$, hence at $p$.

^pf-72-5

*Uses:* [[§72 Lie Derivatives#^lem-72-3|§72.3]], [[§72 Lie Derivatives#^lem-72-4|§72.4]], [[§67 Integral Curves#^lem-67-5|§67.5]], [[§72 Lie Derivatives#^ex-72-1|Ex. §72.1]], [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], [[§58 Lie Bracket and Lie Algebra#^lem-58-1|§58.1]]

> [!remark] Remark: The Bracket Has a Dynamical Meaning
> The bracket was defined algebraically, as the commutator of two derivations (Lemma [[§58 Lie Bracket and Lie Algebra#^lem-58-1|§58.1]]). Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]] reaches it from the flow: $[\mathbf{X}, \mathbf{Y}]_p$ is the rate at which $\mathbf{Y}$, carried back along the flow of $\mathbf{X}$, changes at $p$. This has dynamical consequences, the first being Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]] below.

^rem-72-4

![[m591-72-4.svg]]

*(Not from lecture; figure added.)* A check of Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]] on $\mathbb{R}^2$ with the rotation field $\mathbf{X} = -y\,\partial/\partial x + x\,\partial/\partial y$, whose flow $\varphi_t$ is rotation by the angle $t$ (Example [[§68 Local Existence and Uniqueness#^ex-68-1|§68.1]]), and the constant field $\mathbf{Y} = \partial/\partial x$ (blue). Since $\varphi_{-t}$ is the linear rotation by $-t$, $d(\varphi_{-t})$ is that rotation too, so the value $\mathbf{Y}_{\varphi_t(p)} = (1, 0)$ carried back to $p$ is $V_t = (\cos t, -\sin t)$ (orange): the carried-back vectors turn clockwise. Their derivative at $t = 0$ is $(0, -1)$, so $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = -\partial/\partial y$ (red). By Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], $[\mathbf{X}, \mathbf{Y}] = \big(\mathbf{X}(1) - \mathbf{Y}(-y)\big)\partial/\partial x + \big(\mathbf{X}(0) - \mathbf{Y}(x)\big)\partial/\partial y = -\partial/\partial y$ as well. Here $\mathbf{X}_0 = 0$ while $\mathbf{X}$ vanishes on no neighbourhood of $0$: the origin is a point of Case 3 of the proof.

![[m591-72-a1.gif|620]]

*(Not from lecture; animation added, vault only.)* The same computation in motion, with $t$ running down from $1.4$ towards $0$. Left: the point $\varphi_t(p)$ on its circle, the value $\mathbf{Y}_{\varphi_t(p)} = \partial/\partial x$ there (blue), and that value carried back to $p$ by $d(\varphi_{-t})$ (orange, $V_t$). Right, in the fixed vector space $T_pM$: the difference quotient $\frac1t(V_t - \mathbf{Y}_p)$ (red) settling on $(0, -1)$, the Lie derivative $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = -\partial/\partial y = [\mathbf{X}, \mathbf{Y}]$ (grey).

> [!theorem] Corollary §72.6: Properties of the Lie Derivative
> For $\mathbf{X}, \mathbf{Y}, \mathbf{Z} \in \mathfrak{X}(M)$:
>
> 1. $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = -\mathcal{L}_{\mathbf{Y}}\mathbf{X}$;
> 2. $\mathcal{L}_{\mathbf{X}}[\mathbf{Y}, \mathbf{Z}] = [\mathcal{L}_{\mathbf{X}}\mathbf{Y}, \mathbf{Z}] + [\mathbf{Y}, \mathcal{L}_{\mathbf{X}}\mathbf{Z}]$.
>
> *Lee: Corollary 9.39*

^cor-72-6

> [!proof]+ Proof
> *(Not from lecture; the lecture named the tools. Filled in after Assignments 8 and 9, which did not ask for it.)* By Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]], $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = [\mathbf{X}, \mathbf{Y}]$ for all fields.
>
> *(1)* The bracket is antisymmetric (Corollary [[§58 Lie Bracket and Lie Algebra#^cor-58-5|§58.5]]): $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = [\mathbf{X}, \mathbf{Y}] = -[\mathbf{Y}, \mathbf{X}] = -\mathcal{L}_{\mathbf{Y}}\mathbf{X}$.
>
> *(2)* The left-hand side is $[\mathbf{X}, [\mathbf{Y}, \mathbf{Z}]{]}$. The Jacobi identity (Corollary [[§58 Lie Bracket and Lie Algebra#^cor-58-5|§58.5]]) reads $[\mathbf{X}, [\mathbf{Y}, \mathbf{Z}]{]} + [\mathbf{Y}, [\mathbf{Z}, \mathbf{X}]{]} + [\mathbf{Z}, [\mathbf{X}, \mathbf{Y}]{]} = 0$. Solving for the first term and using antisymmetry twice,
>
> $$
> [\mathbf{X}, [\mathbf{Y}, \mathbf{Z}]{]} = -[\mathbf{Z}, [\mathbf{X}, \mathbf{Y}]{]} - [\mathbf{Y}, [\mathbf{Z}, \mathbf{X}]{]} = {[}[\mathbf{X}, \mathbf{Y}], \mathbf{Z}] + [\mathbf{Y}, [\mathbf{X}, \mathbf{Z}]{]} = [\mathcal{L}_{\mathbf{X}}\mathbf{Y}, \mathbf{Z}] + [\mathbf{Y}, \mathcal{L}_{\mathbf{X}}\mathbf{Z}] .
> $$
>
> So (2) is the Jacobi identity, written as a product rule for $\mathcal{L}_{\mathbf{X}}$ with respect to the bracket.

^pf-72-6

*Uses:* [[§72 Lie Derivatives#^thm-72-5|§72.5]], [[§58 Lie Bracket and Lie Algebra#^cor-58-5|§58.5]]

**Transcription note (board 11/6 and Lecture 27).** On the board, the definition of $(\mathcal{L}_{\mathbf{X}} f)(p)$ repeats the left-hand side of the motivating formula, “$\frac{\partial f}{\partial x^1}(p) = \lim_{t \to 0} \ldots$”; the definition is the limit, as above. The board's single definition box of commuting fields and invariance is split here into Definitions [[§72 Lie Derivatives#^def-72-3|§72.3]] and [[§72 Lie Derivatives#^def-72-4|§72.4]]. Uribe cited this as Lee's Corollary 3.9, then 9.3, with a question mark; it is Lee's Corollary 9.39 (Lee's list also has $\mathcal{L}_{[\mathbf{X}, \mathbf{Y}]} = \mathcal{L}_{\mathbf{X}}\mathcal{L}_{\mathbf{Y}} - \mathcal{L}_{\mathbf{Y}}\mathcal{L}_{\mathbf{X}}$ and a product rule).

The derivative of the curve $V_t$ at $t = 0$ is $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p$ by definition. The next proposition computes it at every time; it is the key step in Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]].

> [!theorem] Proposition §72.7: The Derivative of the Pulled-Back Field at Any Time
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$, let $\varphi$ be the flow of $\mathbf{X}$, and $p \in M$. For $t \in (\alpha(p), \beta(p))$ put
>
> $$
> V_t = d(\varphi_{-t})_{\varphi_t(p)}\big(\mathbf{Y}_{\varphi_t(p)}\big) \in T_pM .
> $$
>
> Then $t \mapsto V_t$ is a smooth curve in $T_pM$, and for every $t_0 \in (\alpha(p), \beta(p))$
>
> $$
> \frac{d}{dt}\Big|_{t = t_0} V_t = d(\varphi_{-t_0})_{\varphi_{t_0}(p)}\Big( (\mathcal{L}_{\mathbf{X}}\mathbf{Y})_{\varphi_{t_0}(p)} \Big) .
> $$
>
> *Lee: Proposition 9.41*

^prop-72-7

> [!proof]+ Proof
> *(Reading assigned by email after Lecture 27: Lee, Proposition 9.41 and Theorems 9.42 and 9.44; not presented in lecture. Lee's proof.)* $V_t$ is defined: $\varphi_t(p) \in M_{-t}$, where $\varphi_{-t}$ is defined and smooth (Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]]). Fix $t_0$ and put $q = \varphi_{t_0}(p)$. For small $|s|$, write $W_s = d(\varphi_{-s})_{\varphi_s(q)}\big(\mathbf{Y}_{\varphi_s(q)}\big) \in T_qM$, the curve of Definition [[§72 Lie Derivatives#^def-72-2|§72.2]] at the point $q$.
>
> *Step 1: $V_{t_0 + s} = d(\varphi_{-t_0})_q (W_s)$ for small $|s|$.* By Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]](2), $\varphi_{t_0 + s}(p) = \varphi_s(q)$, for $|s|$ small enough that $t_0 + s \in (\alpha(p), \beta(p))$ and $s \in (\alpha(q), \beta(q))$. Near $\varphi_s(q)$ the two maps $\varphi_{-t_0 - s}$ and $\varphi_{-t_0} \circ \varphi_{-s}$ agree: both are defined on the open set of points $x$ with $\varphi_{-s}(x) \in M_{-t_0}$, which contains $\varphi_s(q)$ (since $\varphi_{-s}(\varphi_s(q)) = q \in M_{-t_0}$, Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]]), and there $\varphi_{-t_0}(\varphi_{-s}(x)) = \varphi_{-t_0 - s}(x)$ by the group law. By the chain rule, and because $\varphi_{-s}(\varphi_s(q)) = q$,
>
> $$
> d(\varphi_{-t_0 - s})_{\varphi_s(q)} = d(\varphi_{-t_0})_q \circ d(\varphi_{-s})_{\varphi_s(q)} .
> $$
>
> Applying this to $\mathbf{Y}_{\varphi_s(q)} = \mathbf{Y}_{\varphi_{t_0 + s}(p)}$ gives $V_{t_0 + s} = d(\varphi_{-t_0})_q(W_s)$.
>
> *Step 2: differentiate.* By Lemma [[§72 Lie Derivatives#^lem-72-3|§72.3]](1) at the point $q$, $s \mapsto W_s$ is a smooth curve in $T_qM$ near $s = 0$, and by Lemma [[§72 Lie Derivatives#^lem-72-3|§72.3]](2) its derivative at $s = 0$ is $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_q$. The map $d(\varphi_{-t_0})_q : T_qM \to T_pM$ is linear and does not depend on $s$, so $s \mapsto V_{t_0 + s}$ is smooth near $0$ and
>
> $$
> \frac{d}{ds}\Big|_{s = 0} V_{t_0 + s} = d(\varphi_{-t_0})_q\Big( \frac{d}{ds}\Big|_{s = 0} W_s \Big) = d(\varphi_{-t_0})_q\big( (\mathcal{L}_{\mathbf{X}}\mathbf{Y})_q \big) .
> $$
>
> As $t_0$ was arbitrary, $V_t$ is smooth on $(\alpha(p), \beta(p))$, with the stated derivative.

^pf-72-7

*Uses:* [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]], [[§69 Maximal Integral Curves and Flows#^prop-69-5|§69.5]], [[§72 Lie Derivatives#^lem-72-3|§72.3]]

![[m591-72-6.svg]]

*(Not from lecture; figure added, after Lee's Fig. 9.14.)* The proof of Proposition [[§72 Lie Derivatives#^prop-72-7|§72.7]]. To differentiate $V_t$ at $t_0$, move the base point to $q = \varphi_{t_0}(p)$: near $t_0$, $V_t$ is the curve $W_s$ of the Lie derivative at $q$, carried back to $T_pM$ by the one fixed linear map $d(\varphi_{-t_0})_q$. So the velocity of $V_t$ at $t_0$ is the Lie derivative at $q$, carried back.

*Commuting vector fields.* The main application of Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]] is to the case $[\mathbf{X}, \mathbf{Y}] = 0$.

> [!definition] Definition §72.3: Commuting Vector Fields
> Vector fields $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$ **commute** if $[\mathbf{X}, \mathbf{Y}] = 0$.
>
> *Lee: Ch. 9, Commuting Vector Fields*

^def-72-3

> [!definition] Definition §72.4: Invariance under a Flow
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$, and let $\varphi$ be the flow of $\mathbf{X}$. Then $\mathbf{Y}$ is **invariant under the flow** $\varphi$ of $\mathbf{X}$ if for every $t$, $\mathbf{Y}$ is $\varphi_t$-related to itself (Definition [[§59 Related Vector Fields#^def-59-2|§59.2]]): $d(\varphi_t)_p(\mathbf{Y}_p) = \mathbf{Y}_{\varphi_t(p)}$ for all $(t, p)$ in the flow domain $\mathcal{D}$. For incomplete $\mathbf{X}$ the condition is read where $\varphi_t$ is defined, on the open sets $M_t$ of Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]] above.
>
> *Lee: Ch. 9, Commuting Vector Fields*

^def-72-4

A complete field is invariant under its own flow (Lemma [[§70 Complete Vector Fields#^lem-70-8|§70.8]]); without completeness this is Corollary [[§72 Lie Derivatives#^cor-72-9|§72.9]] below (Lee, Corollary 9.43).

> [!theorem] Theorem §72.8: Commuting Fields: Invariance and Commuting Flows
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$, with flows $\varphi$ and $\psi$. The following are equivalent:
>
> 1. $[\mathbf{X}, \mathbf{Y}] = 0$;
> 2. $\mathbf{Y}$ is invariant under the flow of $\mathbf{X}$;
> 3. the flows commute: $\varphi_s \circ \psi_t = \psi_t \circ \varphi_s$. Precisely: for all open intervals $I, J \subseteq \mathbb{R}$ containing $0$ and every $p \in M$, if $\varphi_s \circ \psi_t(p)$ or $\psi_t \circ \varphi_s(p)$ exists for all $(s, t) \in I \times J$, then the other exists too, and they are equal.
>
> If $\mathbf{X}$ and $\mathbf{Y}$ are complete, (3) just says $\varphi_s \circ \psi_t = \psi_t \circ \varphi_s$ for all $s, t \in \mathbb{R}$. Since $[\mathbf{Y}, \mathbf{X}] = -[\mathbf{X}, \mathbf{Y}]$, (1)–(3) are also equivalent to: $\mathbf{X}$ is invariant under the flow $\psi$ of $\mathbf{Y}$ (Lee, Theorem 9.42(c)).
>
> *Lee: Theorems 9.42 and 9.44*

^thm-72-8

> [!proof]+ Proof
> *(Lecture 27's indication for (1)$\Rightarrow$(2).)* $[\mathbf{X}, \mathbf{Y}] = 0$ means, by Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]], that the derivative at $t = 0$ of the curve $V_t$ of pulled-back values of $\mathbf{Y}$ is zero, at every point; by the group law, the derivative of $V_t$ at any time $t$ is the derivative at time $0$ at the point $\varphi_t(p)$, carried back to $p$ (Proposition [[§72 Lie Derivatives#^prop-72-7|§72.7]]); so it vanishes for every $t$, $V_t$ is constant, and $\mathbf{Y}$ is invariant under the flow.
>
> *(Reading assigned by email after Lecture 27: Lee, Proposition 9.41 and Theorems 9.42 and 9.44; not presented in lecture. Lee's proof.)* Throughout, for $p \in M$ let $V_t = d(\varphi_{-t})_{\varphi_t(p)}\big(\mathbf{Y}_{\varphi_t(p)}\big)$, $t \in (\alpha(p), \beta(p))$, as in Proposition [[§72 Lie Derivatives#^prop-72-7|§72.7]]; $V_0 = \mathbf{Y}_p$. By Lemma [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]], $d(\varphi_{-t})_{\varphi_t(p)}$ and $d(\varphi_t)_p$ are inverse linear isomorphisms, so
>
> $$
> \mathbf{Y} \text{ is invariant at } (t, p), \text{ i.e. } d(\varphi_t)_p(\mathbf{Y}_p) = \mathbf{Y}_{\varphi_t(p)} \iff V_t = \mathbf{Y}_p . \tag{$\dagger$}
> $$
>
> *(1)$\Rightarrow$(2)* (Lee 9.42). Let $[\mathbf{X}, \mathbf{Y}] = 0$. Then $\mathcal{L}_{\mathbf{X}}\mathbf{Y} = 0$ everywhere (Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]]), so by Proposition [[§72 Lie Derivatives#^prop-72-7|§72.7]] the derivative of $V_t$ vanishes at every $t \in (\alpha(p), \beta(p))$. A curve in the vector space $T_pM$ with zero derivative on an interval is constant (apply the mean value theorem to each component in a basis), so $V_t = V_0 = \mathbf{Y}_p$ for all $t$, and by ($\dagger$) $\mathbf{Y}$ is invariant under $\varphi$.
>
> *(2)$\Rightarrow$(1)* (Lee 9.42). If $\mathbf{Y}$ is invariant under $\varphi$, then by ($\dagger$) $V_t = \mathbf{Y}_p$ for all $t$, so $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p = \frac{d}{dt}\big|_{t=0} V_t = 0$ (Definition [[§72 Lie Derivatives#^def-72-2|§72.2]]), and $[\mathbf{X}, \mathbf{Y}]_p = 0$ by Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]]. As $p$ was arbitrary, $[\mathbf{X}, \mathbf{Y}] = 0$.
>
> *The symmetric statement.* $[\mathbf{Y}, \mathbf{X}] = -[\mathbf{X}, \mathbf{Y}]$, so the same two arguments with the roles of $\mathbf{X}$ and $\mathbf{Y}$ exchanged show: $[\mathbf{X}, \mathbf{Y}] = 0$ if and only if $\mathbf{X}$ is invariant under $\psi$.
>
> *(1)$\Rightarrow$(3)* (Lee 9.44). Let $[\mathbf{X}, \mathbf{Y}] = 0$, $p \in M$, and $I, J$ open intervals containing $0$ such that $\psi_t \circ \varphi_s(p)$ is defined for all $(s, t) \in I \times J$. (If instead $\varphi_s \circ \psi_t(p)$ is defined on $I \times J$, exchange the roles of $\mathbf{X}$ and $\mathbf{Y}$.) By the symmetric statement, $\mathbf{X}$ is invariant under $\psi$. Fix $t \in J$ and let $\gamma(s) = \psi_t(\varphi_s(p))$, $s \in I$. Then $\gamma(0) = \psi_t(p)$, and by the chain rule (Corollary [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5|§31.5]]), the fact that $s \mapsto \varphi_s(p)$ is an integral curve of $\mathbf{X}$, and invariance of $\mathbf{X}$ under $\psi$ at the point $\varphi_s(p)$ (where $\psi_t$ is defined),
>
> $$
> \dot\gamma(s) = d(\psi_t)_{\varphi_s(p)}\big(\mathbf{X}_{\varphi_s(p)}\big) = \mathbf{X}_{\psi_t(\varphi_s(p))} = \mathbf{X}_{\gamma(s)} .
> $$
>
> So $\gamma : I \to M$ is an integral curve of $\mathbf{X}$ starting at $\psi_t(p)$. The maximal integral curve $\varphi^{\psi_t(p)}$ extends every integral curve starting at $\psi_t(p)$ (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]](1), Proposition [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]), so its domain contains $I$ and $\varphi_s(\psi_t(p)) = \gamma(s) = \psi_t(\varphi_s(p))$ for all $s \in I$. Hence both compositions are defined on $I \times J$ and agree.
>
> *(3)$\Rightarrow$(1)* (Lee 9.44). Assume the flows commute in the sense of (3), and let $p \in M$. The map $(s, t) \mapsto \psi_t(\varphi_s(p))$ is defined near $(0, 0)$: $\psi$ is defined on an open set $(-\varepsilon_2, \varepsilon_2) \times U$ around $(0, p)$ in its domain, and $\varphi_s(p) \in U$ for $|s| < \varepsilon_1$ by continuity. With $\varepsilon = \min(\varepsilon_1, \varepsilon_2)$ and $I = J = (-\varepsilon, \varepsilon)$, (3) gives $\varphi_s(\psi_t(p)) = \psi_t(\varphi_s(p))$ for $|s|, |t| < \varepsilon$. Fix $|s| < \varepsilon$ and differentiate in $t$ at $t = 0$. On the left, $t \mapsto \psi_t(p)$ has velocity $\mathbf{Y}_p$ at $t = 0$, so the chain rule (Corollary [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5|§31.5]]) gives $d(\varphi_s)_p(\mathbf{Y}_p)$; on the right, $t \mapsto \psi_t(\varphi_s(p))$ is the integral curve of $\mathbf{Y}$ through $\varphi_s(p)$, with velocity $\mathbf{Y}_{\varphi_s(p)}$ at $t = 0$. So $d(\varphi_s)_p(\mathbf{Y}_p) = \mathbf{Y}_{\varphi_s(p)}$, that is, $V_s = \mathbf{Y}_p$ for $|s| < \varepsilon$ by ($\dagger$). Hence $(\mathcal{L}_{\mathbf{X}}\mathbf{Y})_p = \frac{d}{ds}\big|_{s=0} V_s = 0$ and $[\mathbf{X}, \mathbf{Y}]_p = 0$ (Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]]).

^pf-72-8

*Uses:* [[§72 Lie Derivatives#^thm-72-5|§72.5]], [[§72 Lie Derivatives#^prop-72-7|§72.7]], [[§69 Maximal Integral Curves and Flows#^lem-69-7|§69.7]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]], [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5|§31.5]], [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§68 Local Existence and Uniqueness#^prop-68-3|§68.3]]

> [!theorem] Corollary §72.9: Every Vector Field Is Invariant under Its Own Flow
> Let $\mathbf{X} \in \mathfrak{X}(M)$ with flow $\varphi$. Then $d(\varphi_t)_p(\mathbf{X}_p) = \mathbf{X}_{\varphi_t(p)}$ for all $(t, p) \in \mathcal{D}$.
>
> *Lee: Corollary 9.43*

^cor-72-9

> [!proof]+ Proof
> *(Lee's proof; not presented in lecture.)* $[\mathbf{X}, \mathbf{X}] = 0$, so Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]] (1)$\Rightarrow$(2) with $\mathbf{Y} = \mathbf{X}$ gives the invariance. For complete $\mathbf{X}$ this is Lemma [[§70 Complete Vector Fields#^lem-70-8|§70.8]].

^pf-72-9

*Uses:* [[§72 Lie Derivatives#^thm-72-8|§72.8]], [[§70 Complete Vector Fields#^lem-70-8|§70.8]]

> [!remark] Remark: Commuting Flows of Incomplete Fields
> For incomplete fields, condition (3) is delicate: $\varphi_s \circ \psi_t(p)$ need not be defined for all $s, t$, which is why it is stated with intervals $I$, $J$ on which one of the two compositions exists. Example [[§69 Maximal Integral Curves and Flows#^ex-69-3|§69.3]] (Assignment 8, Problem 1) shows the care needed already for a single incomplete field: there $\varphi_t \circ \varphi_s(p)$ is defined only when $s$ and $t + s$ lie below the escape time of $p$.

^rem-72-5

![[m591-72-5.svg]]

*(Not from lecture; figure added.)* Condition (3) of Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]] in two examples on $\mathbb{R}^2$, with $s = 1.5$, $t = 1$. Left: the flows of $\partial_x$ and $\partial_y$ are translations, and the two routes around the rectangle end at the same point. Right: $\mathbf{Y} = x\,\partial_y$ has the flow $\psi_t(x, y) = (x, y + tx)$, a shear, so it lifts a point by $t$ times its distance from the axis $x = 0$. Moving out first (blue) gives $\psi_t \circ \varphi_s(p) = (x + s, y + t(x + s))$, moving up first (red) gives $\varphi_s \circ \psi_t(p) = (x + s, y + tx)$: they differ by $st$ in the $y$-direction. By Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], $[\partial_x, x\,\partial_y] = \partial_y \neq 0$, and the gap is exactly $st\,[\mathbf{X}, \mathbf{Y}]$ here.

*(Assignment 7, Problems 2 and 3.)* Condition (3) of Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]] has an infinitesimal version: the bracket is the mixed second derivative of the difference of the two compositions of the flows. In Lemma [[§72 Lie Derivatives#^lem-72-10|§72.10]], Proposition [[§72 Lie Derivatives#^prop-72-11|§72.11]] and Corollary [[§72 Lie Derivatives#^cor-72-12|§72.12]], as in the assignment, $t$ is the time of the flow $\varphi$ of $\mathbf{X}$ and $s$ the time of the flow $\psi$ of $\mathbf{Y}$: the letters are exchanged with respect to Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]].

> [!theorem] Lemma §72.10: The Mixed Derivative of Two Flows
> Let $U \subseteq \mathbb{R}^n$ be open, $\mathbf{X} = \sum_i f^i\, \partial/\partial x^i$ and $\mathbf{Y} = \sum_i g^i\, \partial/\partial x^i$ in $\mathfrak{X}(U)$, with flows $\varphi$ and $\psi$, and $p \in U$. Then $(s, t) \mapsto \psi_s \circ \varphi_t(p)$ is defined and smooth on a neighbourhood of $(0, 0)$ in $\mathbb{R}^2$, and
>
> $$
> \frac{\partial^2}{\partial t\, \partial s}\big(\psi_s \circ \varphi_t(p)\big)\Big|_{(s, t) = (0, 0)} = \sum_{i=1}^n \mathbf{X}(g^i)(p)\, \frac{\partial}{\partial x^i}\Big|_p ,
> $$
>
> the second derivative of a map into $\mathbb{R}^n$ being read as a vector at $\psi_0 \circ \varphi_0(p) = p$ through $\mathbb{R}^n \cong T_p\mathbb{R}^n$, $e_i \mapsto \partial/\partial x^i|_p$.

^lem-72-10

> [!proof]+ Proof
> *(Assignment 7, Problem 2(a): the submitted solution. The domain of definition is filled in.)* Write $\varphi(t, q) = \varphi_t(q)$ and $\psi(s, q) = \psi_s(q)$, with components $\varphi^j$ and $\psi^i$; they are smooth on the flow domains $\mathcal{D}_{\mathbf{X}}, \mathcal{D}_{\mathbf{Y}}$, open subsets of $\mathbb{R} \times U$ containing $\{0\} \times U$ (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]). *Domain* *(filled in)*: the set of $(s, t)$ with $(t, p) \in \mathcal{D}_{\mathbf{X}}$ and $(s, \varphi(t, p)) \in \mathcal{D}_{\mathbf{Y}}$ is open, as the preimage of the open set $\mathcal{D}_{\mathbf{Y}}$ under the continuous map $(s, t) \mapsto (s, \varphi(t, p))$ on the open set $\mathbb{R} \times \{t : (t, p) \in \mathcal{D}_{\mathbf{X}}\}$; it contains $(0, 0)$, and on it $F(s, t) = \psi_s \circ \varphi_t(p)$ is a composite of smooth maps. We write $\partial/\partial x^j$ for the partial derivative in the $j$-th coordinate of $\mathbb{R}^n$; for $\psi^i(s, q)$ it acts on the variable $q$. Let $f = (f^1, \ldots, f^n)$ and $g = (g^1, \ldots, g^n) : U \to \mathbb{R}^n$. Since $\varphi$ and $\psi$ are the flows of $\mathbf{X}$ and $\mathbf{Y}$, $\varphi(0, q) = \psi(0, q) = q$ and
>
> $$
> \frac{\partial \varphi^j}{\partial t}(t, q) = f^j(\varphi(t, q)), \qquad \frac{\partial \psi^i}{\partial s}(s, q) = g^i(\psi(s, q)) .
> $$
>
> By Clairaut's theorem the mixed partials of $F$ agree, so it suffices to compute $\frac{d}{ds}\big[\partial_t F(s, 0)\big]_{s=0}$. By the chain rule, using $\varphi(0, p) = p$ and $\frac{\partial \varphi}{\partial t}(0, p) = \mathbf{X}_p$,
>
> $$
> \frac{\partial}{\partial t}\, \psi_s(\varphi_t(p))\Big|_{t=0} = d(\psi_s)_p(\mathbf{X}_p) \in T_{\psi_s(p)}\mathbb{R}^n .
> $$
>
> As $s$ varies these vectors lie in different tangent spaces; to differentiate in $s$ we use $T_q\mathbb{R}^n \cong \mathbb{R}^n$ and compute in components. The matrix of $d(\psi_s)_p$ is $\big(\frac{\partial \psi^i}{\partial x^j}(s, p)\big)_{i, j}$, so
>
> $$
> d(\psi_s)_p(\mathbf{X}_p) = \sum_{i=1}^n \Big(\sum_{j=1}^n \frac{\partial \psi^i}{\partial x^j}(s, p)\, f^j(p)\Big)\, \frac{\partial}{\partial x^i}\Big|_{\psi_s(p)} .
> $$
>
> Fix $i$. The factors $f^j(p)$ do not depend on $s$. By Clairaut's theorem for $\psi^i$, $\partial_s$ and $\partial/\partial x^j$ commute; and since $\frac{\partial \psi^i}{\partial s}(0, q) = g^i(q)$ for all $q \in U$, $\frac{\partial^2 \psi^i}{\partial x^j\, \partial s}(0, p) = \frac{\partial g^i}{\partial x^j}(p)$. Hence the $i$-th component of the mixed partial is
>
> $$
> \frac{\partial}{\partial s}\Big[\sum_{j=1}^n \frac{\partial \psi^i}{\partial x^j}(s, p)\, f^j(p)\Big]_{s=0} = \sum_{j=1}^n f^j(p)\, \frac{\partial g^i}{\partial x^j}(p) = \mathbf{X}_p(g^i) = \mathbf{X}(g^i)(p) .
> $$
>
> Since $\psi_0(p) = p$, identifying $e_i$ with $\partial/\partial x^i|_p$ gives the formula.

^pf-72-10

*Uses:* [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]

> [!theorem] Proposition §72.11: The Bracket Measures the Failure of Flows to Commute
> In the setting of Lemma [[§72 Lie Derivatives#^lem-72-10|§72.10]],
>
> $$
> \frac{\partial^2}{\partial t\, \partial s}\big(\psi_s \circ \varphi_t(p) - \varphi_t \circ \psi_s(p)\big)\Big|_{(s, t) = (0, 0)} = [\mathbf{X}, \mathbf{Y}]_p .
> $$

^prop-72-11

> [!proof]+ Proof
> *(Assignment 7, Problem 2(b): the submitted solution. Its last step recomputes Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]].)* Both maps are smooth near $(0, 0)$ (Lemma [[§72 Lie Derivatives#^lem-72-10|§72.10]], and the same with the roles exchanged), so by linearity the left side is the difference of the two mixed partials. By Clairaut's theorem, $\frac{\partial^2}{\partial t\, \partial s}$ and $\frac{\partial^2}{\partial s\, \partial t}$ agree on $(s, t) \mapsto \varphi_t \circ \psi_s(p)$, and Lemma [[§72 Lie Derivatives#^lem-72-10|§72.10]] with the roles of $(\mathbf{X}, f, \varphi, t)$ and $(\mathbf{Y}, g, \psi, s)$ interchanged gives
>
> $$
> \frac{\partial^2}{\partial s\, \partial t}\big(\varphi_t \circ \psi_s(p)\big)\Big|_{(0, 0)} = \sum_{i=1}^n \mathbf{Y}(f^i)(p)\, \frac{\partial}{\partial x^i}\Big|_p .
> $$
>
> Together with the lemma, the left side is $\sum_i \big(\mathbf{X}(g^i)(p) - \mathbf{Y}(f^i)(p)\big)\, \partial/\partial x^i|_p$.
>
> It remains to identify this with $[\mathbf{X}, \mathbf{Y}]_p$. Let $h \in C^\infty(U)$. Then $\mathbf{Y}h = \sum_i g^i\, \frac{\partial h}{\partial x^i}$ and $\mathbf{X}h = \sum_j f^j\, \frac{\partial h}{\partial x^j}$, so by the product rule
>
> $$
> \mathbf{X}(\mathbf{Y}h) = \sum_{i=1}^n \mathbf{X}(g^i)\, \frac{\partial h}{\partial x^i} + \sum_{i, j=1}^n f^j g^i\, \frac{\partial^2 h}{\partial x^j\, \partial x^i}, \qquad \mathbf{Y}(\mathbf{X}h) = \sum_{i=1}^n \mathbf{Y}(f^i)\, \frac{\partial h}{\partial x^i} + \sum_{i, j=1}^n g^j f^i\, \frac{\partial^2 h}{\partial x^j\, \partial x^i} .
> $$
>
> Relabelling $i \leftrightarrow j$ in the last sum and using Clairaut's theorem for $h$, the second-order sums are equal and cancel in $[\mathbf{X}, \mathbf{Y}]h = \mathbf{X}(\mathbf{Y}h) - \mathbf{Y}(\mathbf{X}h)$:
>
> $$
> [\mathbf{X}, \mathbf{Y}]h = \sum_{i=1}^n \big(\mathbf{X}(g^i) - \mathbf{Y}(f^i)\big)\, \frac{\partial h}{\partial x^i} .
> $$
>
> Evaluating at $p$ for every $h$ gives $[\mathbf{X}, \mathbf{Y}]_p = \sum_i \big(\mathbf{X}(g^i)(p) - \mathbf{Y}(f^i)(p)\big)\, \partial/\partial x^i|_p$, the left side.

^pf-72-11

*Uses:* [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], [[§72 Lie Derivatives#^lem-72-10|§72.10]]

The statement is local, so on a manifold it holds in any chart at $p$, with the difference taken in the chart (the remark of the assignment); since the right side does not depend on the chart, neither does the left. In the second example of the figure above, $\psi_t \circ \varphi_s(p) - \varphi_s \circ \psi_t(p) = (0, st)$, whose mixed derivative is $(0, 1)$, that is $\partial_y = [\mathbf{X}, \mathbf{Y}]$.

> [!theorem] Corollary §72.12: Commuting Flows Have Zero Bracket
> Let $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$ with flows $\varphi$ and $\psi$. If for every $p \in M$ there is a neighbourhood $N$ of $(0, 0)$ in $\mathbb{R}^2$ with $\psi_s \circ \varphi_t(p) = \varphi_t \circ \psi_s(p)$ for all $(s, t) \in N$, then $[\mathbf{X}, \mathbf{Y}] = 0$.

^cor-72-12

> [!proof]+ Proof
> *(Filled in; a second proof of (3) $\Rightarrow$ (1) in Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]].)* Fix $p$ and a chart $(U, \chi)$ at $p$. The pushforwards of $\mathbf{X}|_U$ and $\mathbf{Y}|_U$ by the diffeomorphism $\chi : U \to \chi(U)$ are fields on $\chi(U) \subseteq \mathbb{R}^n$ whose integral curves are the images under $\chi$ of those of $\mathbf{X}$ and $\mathbf{Y}$ in $U$ (Proposition [[§70 Complete Vector Fields#^prop-70-10|§70.10]]); for $(s, t)$ near $(0, 0)$ all the points involved stay in $U$, so near $(0, 0)$ the compositions of their flows at $\chi(p)$ are $\chi(\psi_s \circ \varphi_t(p))$ and $\chi(\varphi_t \circ \psi_s(p))$, which agree by hypothesis. By Proposition [[§72 Lie Derivatives#^prop-72-11|§72.11]] the bracket of the pushed-forward fields vanishes at $\chi(p)$, and it is the pushforward of $[\mathbf{X}, \mathbf{Y}]$ (Corollary [[§59 Related Vector Fields#^cor-59-4|§59.4]]); so $[\mathbf{X}, \mathbf{Y}]_p = 0$.

^pf-72-12

*Uses:* [[§72 Lie Derivatives#^thm-72-8|§72.8]], [[§70 Complete Vector Fields#^prop-70-10|§70.10]], [[§72 Lie Derivatives#^prop-72-11|§72.11]], [[§59 Related Vector Fields#^cor-59-4|§59.4]]

> [!example] Example §72.2: Two Linear Fields with Non-Commuting Flows
> On $\mathbb{R}^2$ let $\mathbf{X} = x\, \partial/\partial x - y\, \partial/\partial y$ and $\mathbf{Y} = y\, \partial/\partial x + x\, \partial/\partial y$. Both are complete, and their flows are the linear maps
>
> $$
> \varphi_s = \begin{pmatrix} e^{s} & 0 \\ 0 & e^{-s} \end{pmatrix}, \qquad \psi_t = \begin{pmatrix} \cosh t & \sinh t \\ \sinh t & \cosh t \end{pmatrix} .
> $$
>
> They do not commute: for all $(s, t) \in J \times K = \mathbb{R} \times \mathbb{R}$ both compositions are defined, and
>
> $$
> \varphi_s \circ \psi_t - \psi_t \circ \varphi_s = 2 \sinh s\, \sinh t \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix},
> $$
>
> which is nonzero whenever $s \neq 0$ and $t \neq 0$.
>
> *Lee: Problem 9-18*

^ex-72-2

> [!proof]+ Proof
> *(Assignment 7, Problem 3: the submitted solution. The check against Proposition [[§72 Lie Derivatives#^prop-72-11|§72.11]] is filled in.)* Let $c(t) = (c_1(t), c_2(t))$ be a smooth curve with $c(0) = (x_0, y_0)$.
>
> *The flow of $\mathbf{X}$.* Since $\mathbf{X}_{c(t)} = c_1(t)\, \partial_x|_{c(t)} - c_2(t)\, \partial_y|_{c(t)}$, $c$ is an integral curve of $\mathbf{X}$ if and only if $\dot c_1 = c_1$, $\dot c_2 = -c_2$, whose solution with $c(0) = (x_0, y_0)$ is $c(t) = (x_0 e^{t}, y_0 e^{-t})$, defined for all $t$.
>
> *The flow of $\mathbf{Y}$.* Since $\mathbf{Y}_{c(t)} = c_2(t)\, \partial_x|_{c(t)} + c_1(t)\, \partial_y|_{c(t)}$, $c$ is an integral curve of $\mathbf{Y}$ if and only if $\dot c_1 = c_2$, $\dot c_2 = c_1$. Differentiating, $\ddot c_1 = c_1$ and $\ddot c_2 = c_2$, with $c_1(0) = x_0$, $\dot c_1(0) = y_0$, $c_2(0) = y_0$, $\dot c_2(0) = x_0$. The solutions of $u'' = u$ are $u = A \cosh t + B \sinh t$, so
>
> $$
> c(t) = (x_0 \cosh t + y_0 \sinh t,\ x_0 \sinh t + y_0 \cosh t), \qquad t \in \mathbb{R} ;
> $$
>
> indeed $\dot c_1 = c_2$ and $\dot c_2 = c_1$.
>
> Both integral curves are defined on $\mathbb{R}$, so they are the maximal ones (Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]), $\mathbf{X}$ and $\mathbf{Y}$ are complete, and the flows are the linear maps of the statement.
>
> *The flows do not commute.* Take $J = K = \mathbb{R}$. The compositions are the linear maps with matrices
>
> $$
> \varphi_s \circ \psi_t = \begin{pmatrix} e^{s} \cosh t & e^{s} \sinh t \\ e^{-s} \sinh t & e^{-s} \cosh t \end{pmatrix}, \qquad \psi_t \circ \varphi_s = \begin{pmatrix} e^{s} \cosh t & e^{-s} \sinh t \\ e^{s} \sinh t & e^{-s} \cosh t \end{pmatrix},
> $$
>
> whose difference is $\begin{psmallmatrix} 0 & (e^s - e^{-s}) \sinh t \\ (e^{-s} - e^s) \sinh t & 0 \end{psmallmatrix} = 2 \sinh s\, \sinh t \begin{psmallmatrix} 0 & 1 \\ -1 & 0 \end{psmallmatrix}$. For instance, at $(s, t) = (1, 1)$ and the point $(0, 1)$,
>
> $$
> \varphi_1 \circ \psi_1(0, 1) = (e \sinh 1,\ e^{-1} \cosh 1) \neq (e^{-1} \sinh 1,\ e^{-1} \cosh 1) = \psi_1 \circ \varphi_1(0, 1) .
> $$
>
> *Check against Proposition [[§72 Lie Derivatives#^prop-72-11|§72.11]]* *(filled in)*. By Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], with components $(x, -y)$ and $(y, x)$, $[\mathbf{X}, \mathbf{Y}] = (\mathbf{X}(y) - \mathbf{Y}(x))\, \partial_x + (\mathbf{X}(x) - \mathbf{Y}(-y))\, \partial_y = -2y\, \partial_x + 2x\, \partial_y$. In the proposition the flow of $\mathbf{Y}$ is applied last in the first term; here that is $\psi_t \circ \varphi_s - \varphi_s \circ \psi_t = -2 \sinh s\, \sinh t \begin{psmallmatrix} 0 & 1 \\ -1 & 0 \end{psmallmatrix}$, whose mixed derivative at $(0, 0)$, applied to $p = (x, y)$, is $-2(y, -x) = (-2y, 2x) = [\mathbf{X}, \mathbf{Y}]_p$.

^pf-ex-72-2

*Uses:* [[§72 Lie Derivatives#^prop-72-11|§72.11]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]]

> [!example] Example §72.3: A Lie Derivative Computed from the Definition
> On $\mathbb{R}^2$ let $\mathbf{Y} = y\, \partial/\partial x + x\, \partial/\partial y$, the second field of Example [[§72 Lie Derivatives#^ex-72-2|§72.2]], and let $\mathbf{X} = f\, \partial/\partial x + g\, \partial/\partial y$ be any smooth vector field. Computed directly from Definition [[§72 Lie Derivatives#^def-72-2|§72.2]], with the flow $\psi_t$ of $\mathbf{Y}$,
>
> $$
> \mathcal{L}_{\mathbf{Y}}\mathbf{X} = \big( \mathbf{Y}(f) - g \big)\, \frac{\partial}{\partial x} + \big( \mathbf{Y}(g) - f \big)\, \frac{\partial}{\partial y} ,
> $$
>
> and this is $[\mathbf{Y}, \mathbf{X}]$, as Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]] asserts.

^ex-72-3

> [!proof]+ Proof
> *(Assignment 8, Problem 4: the submitted solution.)*
>
> *The flow of $\mathbf{Y}$.* By Example [[§72 Lie Derivatives#^ex-72-2|§72.2]] (Assignment 7, Problem 3), $\mathbf{Y}$ is complete, with flow $\psi_t(x, y) = (x\cosh t + y\sinh t,\ x\sinh t + y\cosh t)$. Since $\cosh$ is even and $\sinh$ is odd,
>
> $$
> \psi_{-t}(x, y) = (x\cosh t - y\sinh t,\ -x\sinh t + y\cosh t) .
> $$
>
> *The differential of $\psi_{-t}$.* The Jacobian matrix of $\psi_{-t}$ at any point $q \in \mathbb{R}^2$ is
>
> $$
> \begin{pmatrix} \cosh t & -\sinh t \\ -\sinh t & \cosh t \end{pmatrix} ,
> $$
>
> independent of $q$. Hence, in the coordinate bases (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]),
>
> $$
> \begin{aligned}d(\psi_{-t})_q\Big( \frac{\partial}{\partial x}\Big|_q \Big) &= \cosh t\, \frac{\partial}{\partial x}\Big|_{\psi_{-t}(q)} - \sinh t\, \frac{\partial}{\partial y}\Big|_{\psi_{-t}(q)} , \\
> d(\psi_{-t})_q\Big( \frac{\partial}{\partial y}\Big|_q \Big) &= -\sinh t\, \frac{\partial}{\partial x}\Big|_{\psi_{-t}(q)} + \cosh t\, \frac{\partial}{\partial y}\Big|_{\psi_{-t}(q)} .\end{aligned}
> $$
>
> *Pulling $\mathbf{X}$ back to $p$.* Fix $p \in \mathbb{R}^2$ and $t \in \mathbb{R}$, and let $q = \psi_t(p)$, so that $\psi_{-t}(q) = p$ by the group law. By the linearity of $d(\psi_{-t})_{\psi_t(p)}$ and the formulas above,
>
> $$
> V(t) := d(\psi_{-t})_{\psi_t(p)}\big( \mathbf{X}_{\psi_t(p)} \big) = V^1(t)\, \frac{\partial}{\partial x}\Big|_p + V^2(t)\, \frac{\partial}{\partial y}\Big|_p \in T_p\mathbb{R}^2 ,
> $$
>
> where
>
> $$
> V^1(t) = \cosh t\, f(\psi_t(p)) - \sinh t\, g(\psi_t(p)), \qquad V^2(t) = -\sinh t\, f(\psi_t(p)) + \cosh t\, g(\psi_t(p)) .
> $$
>
> Since $\psi_0 = \mathrm{id}$, $V(0) = \mathbf{X}_p$.
>
> *The Lie derivative.* $V(t)$ and $\mathbf{X}_p$ lie in the same vector space $T_p\mathbb{R}^2$, with the fixed basis $\partial_x|_p$, $\partial_y|_p$; so by Definition [[§72 Lie Derivatives#^def-72-2|§72.2]]
>
> $$
> (\mathcal{L}_{\mathbf{Y}}\mathbf{X})_p = \lim_{t \to 0} \frac{1}{t}\big( V(t) - \mathbf{X}_p \big) = \dot V^1(0)\, \frac{\partial}{\partial x}\Big|_p + \dot V^2(0)\, \frac{\partial}{\partial y}\Big|_p ,
> $$
>
> the $V^i$ being smooth functions of $t$. Since $t \mapsto \psi_t(p)$ is the integral curve of $\mathbf{Y}$ starting at $p$,
>
> $$
> \frac{d}{dt}\Big|_{t=0} f(\psi_t(p)) = (\mathbf{Y} f)(p), \qquad \frac{d}{dt}\Big|_{t=0} g(\psi_t(p)) = (\mathbf{Y} g)(p)
> $$
>
> (Proposition [[§72 Lie Derivatives#^prop-72-1|§72.1]]). By the product rule, with $\cosh 0 = 1$, $\sinh 0 = 0$, $\cosh' = \sinh$, $\sinh' = \cosh$,
>
> $$
> \begin{aligned}\dot V^1(0) &= \sinh 0\, f(p) + \cosh 0\, (\mathbf{Y} f)(p) - \cosh 0\, g(p) - \sinh 0\, (\mathbf{Y} g)(p) = (\mathbf{Y} f)(p) - g(p) , \\
> \dot V^2(0) &= -\cosh 0\, f(p) - \sinh 0\, (\mathbf{Y} f)(p) + \sinh 0\, g(p) + \cosh 0\, (\mathbf{Y} g)(p) = (\mathbf{Y} g)(p) - f(p) .\end{aligned}
> $$
>
> This is the formula of the statement.
>
> *Comparison with $[\mathbf{Y}, \mathbf{X}]$.* By Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], $[\mathbf{Y}, \mathbf{X}] = \sum_i \big( \mathbf{Y}(\mathbf{X}^i) - \mathbf{X}(\mathbf{Y}^i) \big)\, \partial_i$. Here $\mathbf{Y}^1 = y$, $\mathbf{Y}^2 = x$, $\mathbf{X}^1 = f$, $\mathbf{X}^2 = g$, and $\mathbf{X}(y) = g$, $\mathbf{X}(x) = f$. Hence
>
> $$
> [\mathbf{Y}, \mathbf{X}] = \big( \mathbf{Y}(f) - \mathbf{X}(y) \big)\, \frac{\partial}{\partial x} + \big( \mathbf{Y}(g) - \mathbf{X}(x) \big)\, \frac{\partial}{\partial y} = \big( \mathbf{Y}(f) - g \big)\, \frac{\partial}{\partial x} + \big( \mathbf{Y}(g) - f \big)\, \frac{\partial}{\partial y} = \mathcal{L}_{\mathbf{Y}}\mathbf{X} .
> $$

^pf-ex-72-3

*Uses:* [[§72 Lie Derivatives#^ex-72-2|Ex. §72.2]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]], [[§72 Lie Derivatives#^prop-72-1|§72.1]], [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]]

> [!theorem] Proposition §72.13: The Lie Derivative along a Linear Field
> Let $A = (a_{ij})$ be an $n \times n$ real matrix and $\mathbf{X}^A$ the linear vector field $\mathbf{X}^A_p = pA$ on $\mathbb{R}^n$, points being row vectors (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-6|§61.6]]). Let $\mathbf{V} = \sum_i V^i\, \partial/\partial x^i \in \mathfrak{X}(\mathbb{R}^n)$, and write $V = (V^1, \ldots, V^n) : \mathbb{R}^n \to \mathbb{R}^n$ for its row of coefficients.
>
> 1. $\mathbf{X}^A$ is complete, with flow $\varphi_t(p) = p\, e^{tA}$.
> 2. The row of coefficients of $\mathcal{L}_{\mathbf{X}^A}\mathbf{V}$ at $p$ is
>
> $$
> \frac{d}{dt}\Big|_{t=0} V\big( p\, e^{tA} \big)\, e^{-tA} = \big( \mathbf{X}^A V \big)(p) - V(p)\, A , \qquad \mathbf{X}^A V = \big( \mathbf{X}^A V^1, \ldots, \mathbf{X}^A V^n \big) ;
> $$
>
> in components, $\big( \mathcal{L}_{\mathbf{X}^A}\mathbf{V} \big)^i = \mathbf{X}^A(V^i) - \sum_j V^j a_{ji}$.
>
> 3. For $\mathbf{V} = \mathbf{X}^B$: $\mathcal{L}_{\mathbf{X}^A}\mathbf{X}^B = \mathbf{X}^{[A, B]}$, in agreement with Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]] and Theorem [[§72 Lie Derivatives#^thm-72-5|§72.5]].

^prop-72-13

> [!remark]- Connections
> - The flow $p \mapsto p\,e^{tA}$ is the solution of the linear system $x' = xA$: [[Matrix Exponential Solution]].
> - The bracket of two linear fields, computed with derivations: [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]].

> [!proof]+ Proof
> *(Not from the assignment: the computation of Example [[§72 Lie Derivatives#^ex-72-3|§72.3]] for any matrix $A$. There $A = \begin{psmallmatrix} 0 & 1 \\ 1 & 0 \end{psmallmatrix}$, $pA = (y, x)$ and $V = (f, g)$, $VA = (g, f)$.)*
>
> *(1).* For $p \in \mathbb{R}^n$ the curve $c(t) = p\, e^{tA}$ is defined for all $t$, has $c(0) = p$, and by Lemma [[§71 The Exponential Map#^lem-71-5|§71.5]](2)
>
> $$
> \dot c(t) = p\, e^{tA} A = c(t)\, A = \mathbf{X}^A_{c(t)} .
> $$
>
> So it is the maximal integral curve starting at $p$ (Proposition [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]]), and $\mathbf{X}^A$ is complete.
>
> *(2).* The map $\varphi_{-t}$ is linear, $q \mapsto q\, e^{-tA}$, with components $\sum_j q^j (e^{-tA})_{ji}$; its Jacobian matrix is constant, and its differential at any point sends the vector with coefficient row $w$ to the vector with coefficient row $w\, e^{-tA}$ (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]). So the vector $d(\varphi_{-t})_{\varphi_t(p)}\big( \mathbf{V}_{\varphi_t(p)} \big) \in T_p\mathbb{R}^n$ has the coefficient row $V(p\, e^{tA})\, e^{-tA}$, a smooth function of $t$ with values in the fixed space $\mathbb{R}^n$, equal to $V(p)$ at $t = 0$. The limit of Definition [[§72 Lie Derivatives#^def-72-2|§72.2]] is its derivative at $t = 0$. By the product rule, with $\frac{d}{dt}\big|_{t=0} e^{-tA} = -A$ (Lemma [[§71 The Exponential Map#^lem-71-5|§71.5]](2)) and $\frac{d}{dt}\big|_{t=0} V^i(\varphi_t(p)) = (\mathbf{X}^A V^i)(p)$ (Proposition [[§72 Lie Derivatives#^prop-72-1|§72.1]]),
>
> $$
> \frac{d}{dt}\Big|_{t=0} V\big( p\, e^{tA} \big)\, e^{-tA} = \big( \mathbf{X}^A V \big)(p)\, e^{0} + V(p)\, (-A) = \big( \mathbf{X}^A V \big)(p) - V(p)\, A .
> $$
>
> The $i$-th entry of the row $V(p)A$ is $\sum_j V^j(p)\, a_{ji}$.
>
> *(3).* For $\mathbf{V} = \mathbf{X}^B$, $V(p) = pB$, and $V(p\, e^{tA}) = p\, e^{tA} B$ has derivative $pAB$ at $t = 0$; so $(\mathbf{X}^A V)(p) = pAB$ and, by (2), the row of $\mathcal{L}_{\mathbf{X}^A}\mathbf{X}^B$ at $p$ is $pAB - pBA = p\,[A, B]$.

^pf-72-13

*Uses:* [[§72 Lie Derivatives#^ex-72-3|Ex. §72.3]], [[§71 The Exponential Map#^lem-71-5|§71.5]], [[§69 Maximal Integral Curves and Flows#^prop-69-1|§69.1]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]], [[§72 Lie Derivatives#^prop-72-1|§72.1]]

*Back to the exponential map.* Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]] settles the case left open in the remark *Warning: $\exp(A + B) \neq \exp(A)\exp(B)$ in General* of [[§71 The Exponential Map|§71]]: the identity holds when $A$ and $B$ commute. The notation is that of [[§71 The Exponential Map|§71]]: $\mathbf{X}^A$ is the left-invariant field with $\mathbf{X}^A_e = A$, and $\varphi^A$ its flow.

> [!theorem] Corollary §72.14: The Exponential of a Sum of Commuting Elements
> Let $G$ be a Lie group with Lie algebra $\mathfrak{g} = T_eG$, and let $A, B \in \mathfrak{g}$ with $[A, B] = 0$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]). Then
>
> 1. $\exp(sA)\exp(tB) = \exp(tB)\exp(sA)$ for all $s, t \in \mathbb{R}$;
> 2. $\exp(A + B) = \exp(A)\exp(B)$.
>
> *Source: not from lecture · filled in*

^cor-72-14

> [!proof]+ Proof
> *(Filled in, by the method of the hint to Lee, Problem 20-8.)* *The fields commute.* The bracket $[\mathbf{X}^A, \mathbf{X}^B]$ is left-invariant (Corollary [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]]), and its value at $e$ is $[A, B] = 0$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]). The evaluation map $\mathbf{X} \mapsto \mathbf{X}_e$ is injective on left-invariant fields (Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9|§60.9]]), and the zero field is left-invariant with value $0$ at $e$; so $[\mathbf{X}^A, \mathbf{X}^B] = 0$.
>
> *(1).* $\mathbf{X}^A$ and $\mathbf{X}^B$ are complete (Theorem [[§70 Complete Vector Fields#^thm-70-11|§70.11]]), so Theorem [[§72 Lie Derivatives#^thm-72-8|§72.8]], (1)$\Rightarrow$(3), in its form for complete fields, gives $\varphi^A_s \circ \varphi^B_t = \varphi^B_t \circ \varphi^A_s$ for all $s, t \in \mathbb{R}$. By Theorem [[§70 Complete Vector Fields#^thm-70-11|§70.11]] and Proposition [[§71 The Exponential Map#^prop-71-2|§71.2]], the integral curve of $\mathbf{X}^A$ starting at $g$ is $\varphi^A_s(g) = g\, \varphi^A_s(e) = g \exp(sA)$, and likewise $\varphi^B_t(g) = g \exp(tB)$. Evaluating both sides at $e$, with $\varphi^B_t(e) = \exp(tB)$ and $\varphi^A_s(e) = \exp(sA)$:
>
> $$
> \exp(tB) \exp(sA) = \varphi^A_s\big(\varphi^B_t(e)\big) = \varphi^B_t\big(\varphi^A_s(e)\big) = \exp(sA) \exp(tB) .
> $$
>
> *(2).* Let $\gamma(t) = \exp(tA)\exp(tB)$, $t \in \mathbb{R}$. *$\gamma$ is smooth:* $t \mapsto \exp(tA)$ and $t \mapsto \exp(tB)$ are integral curves (Proposition [[§71 The Exponential Map#^prop-71-2|§71.2]]), hence smooth, and $\gamma = \mu \circ c$ with $c(t) = \big(\exp(tA), \exp(tB)\big) \in G \times G$ and the smooth multiplication $\mu$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|§60.1]]). *$\gamma$ is a group morphism from $(\mathbb{R}, +)$:* by Corollary [[§71 The Exponential Map#^cor-71-4|§71.4]] for $A$ and for $B$, then (1) with $s$ and $t$ exchanged, $\exp(tA)\exp(sB) = \exp(sB)\exp(tA)$, in the middle,
>
> $$
> \gamma(s + t) = \exp(sA)\exp(tA)\exp(sB)\exp(tB) = \exp(sA)\exp(sB)\exp(tA)\exp(tB) = \gamma(s)\, \gamma(t) .
> $$
>
> *Its velocity at $0$.* The components of $c$ pass through $e$ at $t = 0$ with velocities $\mathbf{X}^A_e = A$ and $\mathbf{X}^B_e = B$ (Proposition [[§71 The Exponential Map#^prop-71-2|§71.2]]), so $c$ passes through $(e, e)$ with velocity $(A, B) \in T_eG \oplus T_eG$ (Theorem [[§31 Tangent Vectors as Velocities of Curves#^thm-31-7|§31.7]]: the components of a velocity are the velocities of the components). By Corollary [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5|§31.5]] and Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-2|§60.2]],
>
> $$
> \dot\gamma(0) = d\mu_{(e,e)}(A, B) = A + B .
> $$
>
> By Proposition [[§71 The Exponential Map#^prop-71-3|§71.3]], $\gamma(t) = \exp\big(t(A + B)\big)$ for all $t \in \mathbb{R}$; at $t = 1$ this is $\exp(A + B) = \exp(A)\exp(B)$.

^pf-72-14

*Uses:* [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|Def. §60.6]], [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9|§60.9]], [[§70 Complete Vector Fields#^thm-70-11|§70.11]], [[§72 Lie Derivatives#^thm-72-8|§72.8]], [[§71 The Exponential Map#^prop-71-2|§71.2]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|Def. §60.1]], [[§71 The Exponential Map#^cor-71-4|§71.4]], [[§31 Tangent Vectors as Velocities of Curves#^thm-31-7|§31.7]], [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5|§31.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-2|§60.2]], [[§71 The Exponential Map#^prop-71-3|§71.3]]

For a linear group, $[A, B] = AB - BA$ (Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]]), so the corollary applies to commuting matrices; Example [[§71 The Exponential Map#^ex-71-1|§71.1]] is a pair with $AB \neq BA$ for which the identity fails.

\part{Differential Forms and Integration}
