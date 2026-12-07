---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 95
tags: [differentiable-manifolds, math591]
---
← [[§94 The Degree of a Map]] · ↑ [[· 13 Orientation and Integration]]

*Stage: forms — The degree is unchanged by homotopies and multiplies under composition. Counting preimages of a regular value gives two applications: the Gauss–Bonnet theorem for surfaces in $\mathbb{R}^3$, by pictures, and the fundamental theorem of algebra, by way of the maps $z \mapsto z^k$ of the Riemann sphere.*

*(Lecture 38.)* The lecture began with a review of the degree (Definition [[§94 The Degree of a Map#^def-94-1|§94.1]]) and of its computation at a regular value (Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]]), added two properties of the degree, and gave applications. The lecture ended with the proof that the integral is injective on top-degree cohomology (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]), on which the definition of the degree rests; that proof is [[§93 Injectivity of the Integral on Top-Degree Cohomology|§93]], placed before the degree.

> [!remark] Remark: Notation of Lecture 38
> - *Two uses of $G$.* In Proposition [[§95 Properties and Applications of the Degree#^prop-95-2|§95.2]], $G : L \to M$ is a second map, composed as on the board, $F \circ G$. From [[§95 Properties and Applications of the Degree|§95]] on, $G : S \to S^2$ is the Gauss map. For homotopic maps the board writes $F \sim G$; these notes write $F_0 \sim F_1$, as in Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]].
> - *Genus and regular value.* $g$ is the genus of a surface (the number of holes), a number. The regular value of the Gauss map is $q \in S^2$, as in Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]]. $K$ is the number of preimage points, as in Lecture 37, not to be confused with the Gaussian curvature $\kappa$.
> - *Area forms.* $dA_S$ and $dA_{S^2}$ are the area forms of $S$ and of the unit sphere $S^2$ (Definition [[§80 Differential Forms on Manifolds#^def-80-10|§80.10]], where the area form is called $\alpha$). The $d$ is part of the name: $dA_S$ is not the exterior derivative of a one-form $A_S$ (it cannot be, since its integral is not $0$; Proposition [[§92 Integration on Top-Degree Cohomology#^prop-92-3|§92.3]]).
> - *Homogeneous coordinates.* The board writes points of $\mathbb{CP}^1$ as $[z_1 : z_2]$, with $z = z_1/z_2$. These notes keep the convention of Definition [[§18 Projective Spaces as Smooth Manifolds#^def-18-2|§18.2]]: points are $[z_0 : z_1]$, the coordinate near $0 = [0 : 1]$ is $z = z_0/z_1$ (the chart $\varphi_1$), and the coordinate near $\infty = [1 : 0]$ is $w = z_1/z_0 = 1/z$ (the chart $\varphi_0$).
> - *Complex coordinates as real ones.* $z$ and $w$ are complex numbers, regarded as points of $\mathbb{R}^2$ by $\mathbb{C} \cong \mathbb{R}^2$, $x + iy \mapsto (x, y)$; $\mathbb{CP}^1$ is a real $2$-manifold, written in complex coordinates.
> - *The maps $F_k$.* $F_k$ is $z \mapsto z^k$ on $\mathbb{CP}^1$ (the board also writes $F^k$); it is not a power or an iterate of a map $F$. On the unit circle it restricts to the map $F_k$ of Example [[§94 The Degree of a Map#^ex-94-1|§94.1]].

^rem-95-1

> [!theorem] Proposition §95.1: Homotopic Maps Have the Same Degree
> Let $M$ and $N$ be compact, connected, oriented manifolds of the same dimension $m$. If $F_0 \sim F_1 : M \to N$ are homotopic smooth maps (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]]), then $\deg F_0 = \deg F_1$.
>
> *Source: Lecture 38*
>
> *Lee: Proposition 17.36(c)*

^prop-95-1

> [!proof]+ Proof (to be filled after the homework)
> The lecture gave the reason in one line: the pullback maps on cohomology induced by homotopic maps are the same, $F_0^{\ast} = F_1^{\ast}$ (Theorem [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-5|§87.5]]). The written-out argument is part of Assignment 11, so it is added here after the homework is handed in.

^pf-95-1

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^thm-87-5|§87.5]]

> [!theorem] Proposition §95.2: The Degree of a Composite
> Let $L$, $M$, $N$ be compact, connected, oriented manifolds of the same dimension $m$, and $G : L \to M$, $F : M \to N$ smooth maps. Then
>
> $$
> \deg(F \circ G) = \deg F \cdot \deg G .
> $$
>
> *Source: Lecture 38*
>
> *Lee: Proposition 17.36(a)*

^prop-95-2

> [!proof]+ Proof
> *(The reason, $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$, is from the lecture; written out.)* Let $\omega \in \Omega^m(N)$. By Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]], $(F \circ G)^{\ast}\omega = G^{\ast}(F^{\ast}\omega)$. Apply Definition [[§94 The Degree of a Map#^def-94-1|§94.1]] first to $G$, with the form $F^{\ast}\omega \in \Omega^m(M)$, and then to $F$:
>
> $$
> \int_L (F \circ G)^{\ast}\omega = \int_L G^{\ast}(F^{\ast}\omega) = \deg G \int_M F^{\ast}\omega = \deg G \cdot \deg F \int_N \omega .
> $$
>
> So the number $\deg F \cdot \deg G$ has the property that defines $\deg(F \circ G)$, and that number is unique (Definition [[§94 The Degree of a Map#^def-94-1|§94.1]]).

^pf-95-2

*Uses:* [[§81 The Exterior Derivative#^lem-81-4|§81.4]], [[§94 The Degree of a Map#^def-94-1|Def. §94.1]]

![[m591-94-1.svg]]

*(Not from lecture; diagram added.)* Proposition [[§95 Properties and Applications of the Degree#^prop-95-2|§95.2]]: the two squares commute by Definition [[§94 The Degree of a Map#^def-94-1|§94.1]], so the outer rectangle does, and its top row is $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$. The degree is the $1 \times 1$ matrix of the pullback map after integration, and the matrix of a composite is the product of the matrices.

## The Gauss–Bonnet Theorem

The first application is the Gauss–Bonnet theorem for surfaces, with a proof by pictures. Throughout this subsection, a *surface* is a $2$-dimensional regular submanifold $S \subseteq \mathbb{R}^3$ with a smooth unit normal field $\mathbf{n}$, as in [[§80 Differential Forms on Manifolds|§80]]: $\mathbf{n}_p \perp T_pS$ and $|\mathbf{n}_p| = 1$ for every $p \in S$. Tangent vectors to $S$ are vectors of $\mathbb{R}^3$, and $T_pS = \mathbf{n}_p^\perp$, the plane orthogonal to $\mathbf{n}_p$. The examples of the lecture are compact surfaces without boundary: a peanut, and a surface with $g$ holes (figure below).

> [!theorem] Proposition §95.3: Compact Surfaces in $\mathbb{R}^3$ Have a Unit Normal Field
> Every compact $2$-dimensional regular submanifold $S \subseteq \mathbb{R}^3$ has a smooth unit normal field.
>
> *Source: Lecture 38 · stated, not proved*

^prop-95-3

> [!proof]+ Proof (not given in this course)
> The lecture stated this and went on. The standard argument: a compact connected surface in $\mathbb{R}^3$ separates $\mathbb{R}^3$ into a bounded inside and an unbounded outside (the Jordan–Brouwer separation theorem), and the unit normal pointing to the outside is smooth.

^pf-95-3

> [!definition] Definition §95.1: The Orientation of a Surface by Its Area Form
> A surface $S$ with unit normal $\mathbf{n}$ is oriented, as a manifold, by the orientation for which its area form $dA_S$ (Definition [[§80 Differential Forms on Manifolds#^def-80-10|§80.10]]) is an orientation form. The unit sphere $S^2$ is oriented in this way by the outward normal, $\mathbf{n}_u = u$.
>
> *Source: Lecture 38 · filled in*

^def-95-1

The definition makes sense. By Lemma [[§80 Differential Forms on Manifolds#^lem-80-8|§80.8]](3), the number $(dA_S)_p(v, w) = \det(v, w, \mathbf{n}_p)$ is nonzero for every basis $(v, w)$ of $T_pS$. So $dA_S$ vanishes nowhere and determines an orientation (Proposition [[§90 Orientation Forms#^prop-90-2|§90.2]]). By Lemma [[§91 Orientation-Preserving Maps#^lem-91-1|§91.1]](1), a basis $(e_1, e_2)$ of $T_pS$ is positive exactly when $\det(e_1, e_2, \mathbf{n}_p) > 0$, that is, when $(e_1, e_2, \mathbf{n}_p)$ is right-handed; the lecture's positive bases are “right-handed with respect to $\mathbf{n}$”.

> [!definition] Definition §95.2: Gauss Map
> The **Gauss map** of a surface $S$ with unit normal $\mathbf{n}$ is
>
> $$
> G : S \to S^2, \qquad G(p) = \mathbf{n}_p ,
> $$
>
> the unit normal at $p$, translated to the origin.
>
> *Source: Lecture 38*

^def-95-2

$G$ is smooth: $\mathbf{n}$ is smooth as a map into $\mathbb{R}^3$, with values in the regular submanifold $S^2$. The translation to the origin uses that $\mathbb{R}^3$ has translations: all the tangent spaces $T_p\mathbb{R}^3$ are the one space $\mathbb{R}^3$.

The curvature is defined by comparing two top-degree forms on $S$, which is possible by the following general fact.

> [!theorem] Lemma §86.5: Top-Degree Forms Are Multiples of a Nowhere-Vanishing Form
> Let $M$ be a manifold of dimension $m$ and $\nu \in \Omega^m(M)$ with $\nu_p \neq 0$ for every $p$. For every $\omega \in \Omega^m(M)$ there is exactly one function $f : M \to \mathbb{R}$ with $\omega = f\, \nu$, and $f$ is smooth.
>
> *Source: not from lecture · filled in*

^lem-86-5

> [!proof]+ Proof
> For each $p$, the space $\Lambda^m T_p^{\ast}M$ has dimension $\binom{m}{m} = 1$ (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]), and $\nu_p \neq 0$ is a basis of it. So $\omega_p = f(p)\, \nu_p$ for exactly one number $f(p)$. In a chart $(U, (x^i))$, $\omega = a\, dx^1 \wedge \cdots \wedge dx^m$ and $\nu = b\, dx^1 \wedge \cdots \wedge dx^m$ with $a, b \in C^\infty(U)$ (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]) and $b$ nowhere zero, so $f = a/b$ on $U$, which is smooth.

^pf-86-5

*Uses:* [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]]

> [!definition] Definition §95.3: Gaussian Curvature
> The **Gaussian curvature** of a surface $S$ is the function $\kappa : S \to \mathbb{R}$ such that
>
> $$
> G^{\ast}\big(dA_{S^2}\big) = \kappa \; dA_S ,
> $$
>
> where $G$ is the Gauss map and $dA_{S^2}$ is the area form of the unit sphere. By Lemma [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]], with $\nu = dA_S$ and $\omega = G^{\ast}(dA_{S^2})$, there is exactly one such function, and it is smooth.
>
> *Source: Lecture 38*

^def-95-3

This is how Gauss defined the curvature. Picture the unit normals along a small patch of $S$, translated to the origin: as the base point moves over the patch, their tips sweep out a patch of the sphere, and $\kappa$ is the ratio of the two signed areas, the area form of the sphere pulled back, divided by the area form of the surface.

> [!theorem] Lemma §95.4: The Gaussian Curvature Is a Determinant
> Let $p \in S$. The tangent planes $T_pS$ and $T_{G(p)}S^2$ are the same plane $\mathbf{n}_p^\perp$, so $dG_p$ is a linear map of this plane to itself, and
>
> $$
> \kappa(p) = \det\big( dG_p \big) .
> $$
>
> Consequently:
>
> 1. $p$ is a regular point of $G$ if and only if $\kappa(p) \neq 0$;
> 2. $G$ is orientation preserving at $p$ if and only if $\kappa(p) > 0$, and orientation reversing at $p$ if and only if $\kappa(p) < 0$.
>
> *Source: not from lecture · filled in*

^lem-95-4

> [!proof]+ Proof
> *(It makes the signs in the proof by pictures below precise.)* $S^2$ is the level set $|x|^2 = 1$, so $T_uS^2 = u^\perp$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]), and $T_{G(p)}S^2 = \mathbf{n}_p^\perp = T_pS$. Let $L = dG_p$, a linear map of this plane, and $(e_1, e_2)$ a basis of it. The area form of the sphere at the point $G(p) = \mathbf{n}_p$ is $(a, b) \mapsto \det(a, b, \mathbf{n}_p)$, so by the definition of the pullback (Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]])
>
> $$
> \big(G^{\ast} dA_{S^2}\big)_p(e_1, e_2) = \det\big(Le_1, Le_2, \mathbf{n}_p\big) = \det L \cdot \det\big(e_1, e_2, \mathbf{n}_p\big) = \det L \cdot (dA_S)_p(e_1, e_2) .
> $$
>
> The middle step: in the basis $(e_1, e_2, \mathbf{n}_p)$ of $\mathbb{R}^3$, the linear map that is $L$ on the plane and fixes $\mathbf{n}_p$ has a block diagonal matrix, with blocks the matrix of $L$ and $1$, hence determinant $\det L$; it sends $(e_1, e_2, \mathbf{n}_p)$ to $(Le_1, Le_2, \mathbf{n}_p)$. Since $(dA_S)_p(e_1, e_2) \neq 0$, comparing with Definition [[§95 Properties and Applications of the Degree#^def-95-3|§95.3]] gives $\kappa(p) = \det L$.
>
> (1) $L$ is onto if and only if $\det L \neq 0$.
>
> (2) A basis $e = (e_1, e_2)$ of $T_pS$ is positive if and only if $(dA_S)_p(e_1, e_2) > 0$ (Lemma [[§91 Orientation-Preserving Maps#^lem-91-1|§91.1]](1)). If $\kappa(p) \neq 0$, then $(Le_1, Le_2)$ is a basis of $T_{G(p)}S^2$, and by the display it is positive if and only if $\kappa(p)\,(dA_S)_p(e_1, e_2) > 0$. So $L$ maps positive bases to positive bases if $\kappa(p) > 0$, and to negative bases if $\kappa(p) < 0$ (Definition [[§91 Orientation-Preserving Maps#^def-91-2|§91.2]]). If $\kappa(p) = 0$, $L$ maps no basis to a basis, and $G$ is neither.

^pf-95-4

*Uses:* [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§95 Properties and Applications of the Degree#^def-95-3|Def. §95.3]], [[§91 Orientation-Preserving Maps#^lem-91-1|§91.1]], [[§91 Orientation-Preserving Maps#^def-91-2|Def. §91.2]]

> [!example] Example §95.1: The Curvature of the Sphere and the Plane and the Cylinder
> 1. The sphere of radius $r$ centered at the origin, with the outward normal, has $\kappa = 1/r^2$.
> 2. A plane has $\kappa = 0$.
> 3. The cylinder $x^2 + y^2 = 1$ has $\kappa = 0$, and no point of it is a regular point of its Gauss map.
>
> *Source: Lecture 38 · filled in*

^ex-95-1

> [!proof]+ Proof
> *(The lecture mentioned the cylinder, as a surface whose normal does not change along a line; the rest is filled in.)* By Lemma [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]], $\kappa(p) = \det(dG_p)$, and $dG_p(v)$ is the derivative of $\mathbf{n}$ along a curve in $S$ through $p$ with velocity $v$. (1) $\mathbf{n}_p = p/r$, so $G(p) = p/r$ and $dG_p(v) = v/r$: $dG_p = \tfrac{1}{r}\,\mathrm{id}$ on the plane $T_pS$, with determinant $1/r^2$. (2) $\mathbf{n}$ is constant, so $dG_p = 0$. (3) $\mathbf{n}_{(x, y, z)} = (x, y, 0)$ does not change along the vertical line $t \mapsto (x, y, z + t)$, which lies in the cylinder; so $dG_p$ kills the tangent vector $(0, 0, 1)$ and $\det(dG_p) = 0$. By Lemma [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]](1), no point is a regular point.

^pf-ex-95-1

*Uses:* [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]]

The signs in the pictures come from the following computation at a point where the tangent plane is horizontal.

> [!theorem] Lemma §95.5: The Gauss Map of a Graph at a Critical Point
> Suppose that near $p = (x_0, y_0, h(x_0, y_0))$ the surface $S$ is the graph $z = h(x, y)$ of a smooth function $h$, that $\nabla h(x_0, y_0) = 0$, and that $\mathbf{n}_p = (0, 0, 1)$. Then $T_pS$ is the horizontal plane, and in its basis $e_1 = (1, 0, 0)$, $e_2 = (0, 1, 0)$,
>
> $$
> dG_p = -\begin{pmatrix} h_{xx} & h_{xy} \\ h_{xy} & h_{yy} \end{pmatrix}(x_0, y_0) , \qquad \kappa(p) = \big( h_{xx} h_{yy} - h_{xy}^2 \big)(x_0, y_0) .
> $$
>
> In particular:
>
> 1. at a nondegenerate local maximum of $h$ (the top of a bump), $\kappa(p) > 0$ and $G$ is orientation preserving at $p$;
> 2. at a nondegenerate saddle point of $h$, $\kappa(p) < 0$ and $G$ is orientation reversing at $p$.
>
> *Source: not from lecture · filled in*

^lem-95-5

> [!proof]+ Proof
> The graph is the level set $z - h(x, y) = 0$, whose gradient $(-h_x, -h_y, 1)$ is normal to it (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]); at $p$ it is $(0, 0, 1)$, so $T_pS$ is horizontal. The unit normal with positive third component is
>
> $$
> \mathbf{n} = \frac{(-h_x, -h_y, 1)}{\sqrt{1 + h_x^2 + h_y^2}} ,
> $$
>
> and it is the given one near $p$: two unit normals differ at each point by a sign, the sign is their inner product, which is continuous, and at $p$ it is $+1$. In the parametrization $(x, y) \mapsto (x, y, h(x, y))$, $e_1$ and $e_2$ are the velocities at $p$ of the coordinate curves, since $h_x = h_y = 0$ there. The derivative of $1/\sqrt{1 + h_x^2 + h_y^2}$ at $(x_0, y_0)$ is zero, again since $h_x = h_y = 0$ there, and its value is $1$. So by the product rule
>
> $$
> dG_p(e_1) = \frac{\partial \mathbf{n}}{\partial x}(x_0, y_0) = (-h_{xx}, -h_{xy}, 0) , \qquad dG_p(e_2) = \frac{\partial \mathbf{n}}{\partial y}(x_0, y_0) = (-h_{xy}, -h_{yy}, 0) ,
> $$
>
> which is the matrix in the statement, and $\kappa(p) = \det(dG_p) = h_{xx}h_{yy} - h_{xy}^2$ (Lemma [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]]; the two minus signs cancel). At a nondegenerate local maximum the Hessian matrix is negative definite, with positive determinant; at a nondegenerate saddle its eigenvalues have opposite signs, and the determinant is negative. The statements on orientation are Lemma [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]](2).

^pf-95-5

*Uses:* [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]], [[§95 Properties and Applications of the Degree#^lem-95-4|§95.4]]

So at the top of a bump, moving the base point in any direction tips the normal toward that direction; at a saddle, the normal tips toward the direction of motion along the direction in which the surface curves down, and against it along the direction in which the surface curves up.

![[m591-94-2.svg]]

*(Figure after the board.)* The signs at a top and at a saddle, drawn in the common plane $T_pS = T_qS^2$, seen from the tip of the normal. A positive basis $(e_1, e_2)$ (dark) and its images under $dG_p$ (dashed). At a top the images turn the same way as the basis: a positive basis, sign $+$ (blue). At a saddle the second image is reversed: a negative basis, sign $-$ (red).

![[m591-94-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* Lemma [[§95 Properties and Applications of the Degree#^lem-95-5|§95.5]] in motion. The base point (black) goes once counterclockwise around $p$, on a bump (top) and on a saddle (bottom); the grey arrow is the normal $q$ at $p$. On the right, the tip of the normal at the base point, seen from above $q$. On the bump the tip goes around $q$ the same way: $G$ preserves orientation, sign $+$ (blue). On the saddle the tip goes around the other way: $G$ reverses orientation, sign $-$ (red).

The proof of the theorem needs the total area of the sphere.

> [!theorem] Lemma §95.6: The Area of the Unit Sphere
> $\displaystyle\int_{S^2} dA_{S^2} = 4\pi$.
>
> *Source: Lecture 38 · stated, not proved*
>
> *Lee: Example 16.9; Proposition 16.8*

^lem-95-6

> [!proof]+ Proof (not given in this course)
> In the coordinates longitude and height of Example [[§80 Differential Forms on Manifolds#^ex-80-4|§80.4]], the area form is $d\theta \wedge dz$ on the rectangle $(-\pi, \pi) \times (-1, 1)$, with integral $2\pi \cdot 2 = 4\pi$; the coefficient is positive, so the chart is positive. The chart misses one meridian, a set of measure zero, and such a set does not change the integral (the remark *Computing Integrals in Practice*, [[§89 Integration of Forms on Oriented Manifolds|§89]]). This last step has not been proved in the course; it is Lee's Proposition 16.8, and Lee's Example 16.9 computes the same integral in spherical coordinates.

^pf-95-6

*Uses:* [[§80 Differential Forms on Manifolds#^ex-80-4|Ex. §80.4]]

> [!theorem] Lemma §95.7: The Total Curvature Is $4\pi$ Times the Degree of the Gauss Map
> Let $S$ be a compact connected surface, with Gauss map $G$ and Gaussian curvature $\kappa$. Then
>
> $$
> \int_S \kappa \; dA_S = 4\pi \deg G .
> $$
>
> *Source: Lecture 38*

^lem-95-7

> [!proof]+ Proof
> $S$ and $S^2$ are compact, connected, oriented manifolds of dimension $2$ (Definition [[§95 Properties and Applications of the Degree#^def-95-1|§95.1]]), so $G$ has a degree. By Definition [[§95 Properties and Applications of the Degree#^def-95-3|§95.3]], Definition [[§94 The Degree of a Map#^def-94-1|§94.1]] and Lemma [[§95 Properties and Applications of the Degree#^lem-95-6|§95.6]],
>
> $$
> \int_S \kappa\, dA_S = \int_S G^{\ast}\big(dA_{S^2}\big) = \deg G \int_{S^2} dA_{S^2} = 4\pi \deg G .
> $$

^pf-95-7

*Uses:* [[§95 Properties and Applications of the Degree#^def-95-1|Def. §95.1]], [[§95 Properties and Applications of the Degree#^def-95-3|Def. §95.3]], [[§94 The Degree of a Map#^def-94-1|Def. §94.1]], [[§95 Properties and Applications of the Degree#^lem-95-6|§95.6]]

> [!theorem] Theorem §95.8: Gauss–Bonnet Theorem
> Let $S \subseteq \mathbb{R}^3$ be a compact connected surface with $g$ holes, with Gaussian curvature $\kappa$. Then
>
> $$
> \int_S \kappa \; dA_S = (2 - 2g) \cdot 2\pi = 4\pi(1 - g) .
> $$
>
> The number $\chi(S) = 2 - 2g$ is the *Euler characteristic* of $S$.
>
> *Source: Lecture 38*

^thm-95-8

> [!remark]- Connections
> - In general relativity the scalar curvature of a surface is $R = 2K$, and the theorem says that the two-dimensional Einstein–Hilbert action does not depend on the metric: [[§C5.2 The Einstein–Hilbert Action#^ex-c5-2-1|Relativity §C5.2]]; the curvature of a torus, positive outside and negative inside: [[§C3.11 The Ricci and Einstein Tensors#^ex-c3-11-3|Relativity §C3.11]].

> [!proof]+ Proof (by pictures)
> *(The lecture's argument, for a peanut and for a vertical string of beads; the signs are those of Lemma [[§95 Properties and Applications of the Degree#^lem-95-5|§95.5]].)* By Lemma [[§95 Properties and Applications of the Degree#^lem-95-7|§95.7]], the theorem is equivalent to
>
> $$
> \deg G = 1 - g .
> $$
>
> Pick a regular value $q \in S^2$ of $G$ and compute $\deg G$ by Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]]. In the pictures, $q$ is the vector pointing straight up, and $G^{-1}(q) = \{p_1, \ldots, p_K\}$ consists of the points where the normal points straight up. That $q$ is a regular value means that near each such point the tips of the normals sweep out a patch of the sphere: there is no direction in which the normal does not move. (A cylindrical piece of surface would fail this, Example [[§95 Properties and Applications of the Degree#^ex-95-1|§95.1]](3).)
>
> *The peanut.* Lying on its side, the peanut has three points with normal $q$: the tops $p_1$, $p_3$ of the two bumps, and the saddle point $p_2$ between them. At the bottom the normal is $-q$. For the signs, take a positive basis $(e_1, e_2)$ of $T_{p_3}S$, right-handed with respect to $\mathbf{n}$. Moving the base point from $p_3$ in the direction $e_1$ tips the normal in the direction $e_1$, and likewise for $e_2$: the images $dG(e_1)$, $dG(e_2)$ form a positive basis of $T_qS^2$, which is the same plane with the same normal. So $G$ is orientation preserving at $p_3$: sign $+$. The geometry at $p_1$ is identical: $+$. At the saddle $p_2$, one direction curves down and the other up: moving in the direction $e_1$ tips the normal toward $e_1$, but moving in the direction $e_2$ tips it toward $-e_2$. The images are a negative basis: sign $-$. Hence
>
> $$
> \deg G = 1 + 1 - 1 = 1 = 1 - 0 .
> $$
>
> *Genus $g$.* For a symmetric vertical string of beads with $g$ holes, the normal points straight up at the top, with sign $+$ as for the bumps of the peanut, and at one saddle point inside each hole, at its lowest point, with sign $-$ as for the saddle of the peanut. No other point has normal $q$: at the bottom of the surface and at the highest point of each hole the normal is $-q$, and on the necks between the beads it is horizontal. Hence
>
> $$
> \deg G = 1 - g ,
> $$
>
> and the theorem follows.

^pf-95-8

*Uses:* [[§95 Properties and Applications of the Degree#^lem-95-5|§95.5]], [[§95 Properties and Applications of the Degree#^lem-95-7|§95.7]], [[§94 The Degree of a Map#^thm-94-6|§94.6]], [[§95 Properties and Applications of the Degree#^ex-95-1|Ex. §95.1]]

The left-hand side of the theorem is built from the curvature, a local quantity, defined point by point; the right-hand side is a topological invariant. Integrating a local quantity over the whole surface gives something topological. For the sphere of radius $r$, $g = 0$ and $\int_S \kappa\, dA_S = \frac{1}{r^2} \cdot 4\pi r^2 = 4\pi$, with the area $4\pi r^2$ of the sphere.

![[m591-94-3.svg]]

*(Figure after the board.)* The proof by pictures of Theorem [[§95 Properties and Applications of the Degree#^thm-95-8|§95.8]], with $q$ pointing straight up. The arrows are the normals equal to $q$, coloured by the sign of $G$ at their base points: blue, $+$, at the tops of bumps; red, $-$, at saddle points. At the bottom of the peanut the normal is $-q$ (grey), which is not a preimage of $q$. On the right, a vertical string of beads with $g$ holes: $+$ at the top and $-$ at the saddle point at the bottom of each hole.

> [!remark] Remark: Which Points Count in the Pictures
> *Why only these points?* By Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]], one regular value suffices, but all of its preimages must be found. In the pictures the points listed are all the points where the normal is $q$; the normals at the bottoms are $-q$, a different point of the sphere. *Two kinds of saddles.* The waist between two beads is also saddle-shaped, but its normals are horizontal, so it contributes no preimage of $q$; only the saddle point inside each hole counts. A model of a saddle helps to check the signs: with the normal at the center of the saddle, moving along the horse tips the normal one way, and moving across tips it the other way.
>
> *Source: Lecture 38 · question in class*

^rem-95-2

## Maps of the Riemann Sphere

The next applications are self-maps of $\mathbb{CP}^1 \cong S^2 = \mathbb{C} \cup \{\infty\}$, the extended complex plane (Proposition [[§18 Projective Spaces as Smooth Manifolds#^prop-18-4|§18.4]]). A point $[z_0 : z_1]$ is the complex line in $\mathbb{C}^2$ spanned by $(z_0, z_1)$ (the remark *$\mathbb{CP}^n$ as the Space of Lines*, [[§9 Complex Projective Space|§9]]). There are two coordinate patches: near $0 = [0 : 1]$ the coordinate $z = z_0/z_1$, defined where $z_1 \neq 0$, and near $\infty = [1 : 0]$ the coordinate $w = z_1/z_0$, defined where $z_0 \neq 0$. Both ratios depend only on the line, and the transition function is $w = 1/z$ (Example [[§18 Projective Spaces as Smooth Manifolds#^ex-18-1|§18.1]]).

![[m591-94-4.svg]]

*(Figure after the board; the roots of unity are added.)* $\mathbb{CP}^1$ as the sphere $\mathbb{C} \cup \{\infty\}$: the coordinate $z$ covers everything except $\infty$, and $w = 1/z$ everything except $0$. The equator is the unit circle $|z| = 1$; on it lie the three cube roots of unity (blue, the one on the back paler), the preimage of $1$ under $F_3 : z \mapsto z^3$ (Example [[§95 Properties and Applications of the Degree#^ex-95-2|§95.2]]). Blue marks sign $+$, as before.

To apply degree theory, $\mathbb{CP}^1$ must be oriented; the lecture orients the plane “in the standard way”. That this gives an orientation of $\mathbb{CP}^1$ follows from the next lemma.

> [!theorem] Lemma §95.9: Holomorphic Maps Preserve Orientation
> Let $U \subseteq \mathbb{C}$ be open and $f : U \to \mathbb{C}$ holomorphic (Definition [[§7 The Regular Value Theorem#^def-7-5|§7.5]]). Regarded as a map between open subsets of $\mathbb{R}^2$, its real Jacobian determinant is
>
> $$
> \det Df_p = |f'(p)|^2 \qquad (p \in U) .
> $$
>
> So $f$ is orientation preserving at every point where $f'(p) \neq 0$, for the standard orientation of $\mathbb{R}^2$. Complex conjugation $z \mapsto \bar z$ has real Jacobian determinant $-1$ everywhere.
>
> *Source: Lecture 38 · filled in*

^lem-95-9

> [!remark]- Connections
> - The real Jacobian matrix of an analytic function, from the Cauchy–Riemann equations: [[§21 Cauchy–Riemann Equations#^def-21-1|Complex Variables §21]]; the same matrix as a rotation and a scaling, hence angle-preserving: [[§112★ Preservation of Angles and Scale Factors|Complex Variables §112★]].

> [!proof]+ Proof
> *(The lecture named holomorphy as the general reason why the maps below preserve orientation; the computation is filled in.)* $Df_p$ is $\mathbb{C}$-linear, multiplication by $f'(p) = a + ib$, so by Lemma [[§7 The Regular Value Theorem#^lem-7-9|§7.9]] its real matrix is $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$, with determinant $a^2 + b^2 = |f'(p)|^2$. The identity chart of $\mathbb{R}^2$ is positive for the standard orientation, so the sign of this determinant decides (Lemma [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]). The matrix of conjugation is $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ (Example [[§7 The Regular Value Theorem#^ex-7-8|§7.8]]).

^pf-95-9

*Uses:* [[§7 The Regular Value Theorem#^lem-7-9|§7.9]], [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]], [[§7 The Regular Value Theorem#^ex-7-8|Ex. §7.8]]

> [!theorem] Proposition §95.10: The Standard Orientation of $\mathbb{CP}^1$
> The two charts $z$ and $w$ of $\mathbb{CP}^1$ form an oriented atlas. With the orientation it determines, both charts are positive, and $\mathbb{CP}^1$ is a compact, connected, oriented $2$-manifold.
>
> *Source: Lecture 38 · filled in*

^prop-95-10

> [!proof]+ Proof
> The transition function $w = 1/z$, in either direction, is holomorphic on $\mathbb{C} \setminus \{0\}$ with derivative $-1/z^2 \neq 0$, so its real Jacobian determinant is $|z|^{-4} > 0$ (Lemma [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]]). So the two charts form an oriented atlas (Definition [[§88 Orientability#^def-88-2|§88.2]]), which determines an orientation containing both (Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-3|§89.3]]). $\mathbb{CP}^1$ is compact (Proposition [[§9 Complex Projective Space#^prop-9-2|§9.2]]) and connected, being homeomorphic to $S^2$ (Proposition [[§18 Projective Spaces as Smooth Manifolds#^prop-18-4|§18.4]]).

^pf-95-10

*Uses:* [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]], [[§88 Orientability#^def-88-2|Def. §88.2]], [[§89 Integration of Forms on Oriented Manifolds#^lem-89-3|§89.3]], [[§9 Complex Projective Space#^prop-9-2|§9.2]], [[§18 Projective Spaces as Smooth Manifolds#^prop-18-4|§18.4]]

So smooth self-maps of $\mathbb{CP}^1$ have degrees.

> [!example] Example §95.2: The Maps $z \mapsto z^k$
> For $k = 1, 2, \ldots$ let
>
> $$
> F_k : \mathbb{CP}^1 \to \mathbb{CP}^1, \qquad F_k[z_0 : z_1] = [z_0^k : z_1^k] .
> $$
>
> In the coordinates, $F_k$ is $z \mapsto z^k$ and $\infty \mapsto \infty$, and near $\infty$ it is $w \mapsto w^k$. It is smooth, also at $\infty$, and
>
> $$
> \deg F_k = k .
> $$
>
> *Source: Lecture 38 · filled in*

^ex-95-2

> [!proof]+ Proof
> *(The lecture stated the regular value, its preimage and the signs; the computation is filled in.)* *Well defined and smooth.* $(\lambda z_0)^k = \lambda^k z_0^k$ and $(\lambda z_1)^k = \lambda^k z_1^k$, so the class $[z_0^k : z_1^k]$ depends only on $[z_0 : z_1]$, and $(z_0^k, z_1^k) \neq (0, 0)$. $F_k$ maps the domain $\{z_1 \neq 0\}$ of the chart $z$ into itself, and there $z_0^k / z_1^k = z^k$; it maps the domain $\{z_0 \neq 0\}$ of the chart $w$ into itself, and there $z_1^k / z_0^k = w^k$. Both coordinate representations are polynomials, hence smooth (and holomorphic, Lemma [[§7 The Regular Value Theorem#^lem-7-10|§7.10]]); in particular $F_k(\infty) = \infty$ and $F_k$ is smooth at $\infty$, which is $w = 0$.
>
> *The degree.* Take $q = 1$, that is $[1 : 1]$. The point $\infty$ is not a preimage, since $F_k(\infty) = \infty \neq 1$, so $F_k^{-1}(1) = \{z \in \mathbb{C} : z^k = 1\}$, the $k$-th roots of unity $e^{2\pi i j/k}$, $j = 0, \ldots, k - 1$: there are $k$ of them. At each of them the derivative of $z \mapsto z^k$ is $kz^{k-1} \neq 0$, so by Lemma [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]] the real Jacobian determinant is $|kz^{k-1}|^2 = k^2 > 0$ in the positive chart $z$. So $dF_k$ is invertible at every preimage, $1$ is a regular value, and $F_k$ is orientation preserving at each root of unity (Lemma [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]). By Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]], $\deg F_k = 1 + \cdots + 1 = k$.

^pf-ex-95-2

*Uses:* [[§7 The Regular Value Theorem#^lem-7-10|§7.10]], [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]], [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]], [[§94 The Degree of a Map#^thm-94-6|§94.6]]

The fundamental theorem of algebra follows, by comparing a polynomial with its leading term.

> [!theorem] Lemma §95.11: Monic Polynomials as Maps of the Riemann Sphere
> Let $F(z) = z^k + \sum_{j=0}^{k-1} a_j z^j$ with $k \ge 1$ and $a_j \in \mathbb{C}$, extended to $\mathbb{CP}^1$ by $F(\infty) = \infty$.
>
> 1. $F : \mathbb{CP}^1 \to \mathbb{CP}^1$ is smooth, also at $\infty$.
> 2. $F$ is homotopic to $F_k$, by the homotopy
>
> $$
> \Phi_t(z) = (1 - t)\Big(z^k + \sum_{j=0}^{k-1} a_j z^j\Big) + t\, z^k = z^k + (1 - t)\sum_{j=0}^{k-1} a_j z^j , \qquad \Phi_t(\infty) = \infty ,
> $$
>
> with $\Phi_0 = F$ and $\Phi_1 = F_k$.
>
> 3. $\deg F = k$.
>
> *Source: Lecture 38 · filled in*

^lem-95-11

> [!proof]+ Proof
> *(The statements and the homotopy are from the lecture, which left the smoothness at $\infty$ as a check in the $w$ chart; the check is filled in.)* (1) In homogeneous coordinates, $F[z_0 : z_1] = \big[z_0^k + \sum_j a_j z_0^j z_1^{k-j} : z_1^k\big]$. Both entries are homogeneous of degree $k$, so the class depends only on $[z_0 : z_1]$; they do not both vanish, since $z_1 = 0$ forces $z_0 \neq 0$ and the first entry is then $z_0^k$. Where $z_1 \neq 0$ this is $[F(z) : 1]$, and at $[1 : 0]$ it is $[1 : 0] = \infty$. In the chart $z$, $F$ is the polynomial $z \mapsto F(z)$. Near $\infty$, put
>
> $$
> h(w) = 1 + \sum_{j=0}^{k-1} a_j w^{k-j} , \qquad\text{so that}\qquad F[1 : w] = [h(w) : w^k] .
> $$
>
> $h$ is a polynomial with $h(0) = 1$, so $h \neq 0$ on a disc $|w| < r$. There $F[1 : w]$ lies in the domain of the chart $w$, with coordinate
>
> $$
> w \longmapsto \frac{w^k}{h(w)} ,
> $$
>
> a smooth function (a quotient of polynomials in the real coordinates with nonvanishing denominator), which is $0$ at $w = 0$, consistent with $F(\infty) = \infty$. The domain of the chart $z$ and the disc $|w| < r$ cover $\mathbb{CP}^1$, so $F$ is smooth.
>
> (2) For each $t$, $\Phi_t$ is a polynomial of the same form, with coefficients $(1 - t)a_j$; so $\Phi_0 = F$ and $\Phi_1 = F_k$. It remains to see that $\Phi$ is smooth on $\mathbb{CP}^1 \times [0, 1]$, as Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|§87.2]] requires. The formula makes sense for all real $t$. In the chart $z$, $\Phi(z, t)$ is a polynomial in $(z, t)$. Near $\infty$, as in (1), the $w$-coordinate of $\Phi([1 : w], t)$ is $w^k / h_t(w)$ with $h_t(w) = 1 + (1 - t)\sum_j a_j w^{k-j}$. Choose $0 < r \le 1$ with $\sum_j |a_j|\, r^{k-j} \le \tfrac14$, which is possible because every exponent $k - j$ is at least $1$. For $|w| < r$ and $-1 < t < 2$, $|1 - t| < 2$ gives $|h_t(w)| \ge 1 - 2 \cdot \tfrac14 = \tfrac12$. So $\Phi$ is smooth on $\mathbb{CP}^1 \times (-1, 2)$, and its restriction to $\mathbb{CP}^1 \times [0, 1]$ is a homotopy from $F$ to $F_k$ (Definition [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|§87.1]]).
>
> (3) By (2), Proposition [[§95 Properties and Applications of the Degree#^prop-95-1|§95.1]] and Example [[§95 Properties and Applications of the Degree#^ex-95-2|§95.2]].

^pf-95-11

*Uses:* [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-2|Def. §87.2]], [[§87 Homotopy Invariance of De Rham Cohomology#^def-87-1|Def. §87.1]], [[§95 Properties and Applications of the Degree#^prop-95-1|§95.1]], [[§95 Properties and Applications of the Degree#^ex-95-2|Ex. §95.2]]

![[m591-94-a2.gif|600]]

*(Not from lecture; animation added, vault only.)* The homotopy of Lemma [[§95 Properties and Applications of the Degree#^lem-95-11|§95.11]](2) for a cubic, as a phase portrait (hue $= \arg$) of $\Phi_t(z) - 1$: its zeros (white dots) are the preimages of $q = 1$ under $\Phi_t$. As $t$ goes from $0$ to $1$ the lower-order terms are switched off and the three preimages move to the cube roots of unity (circles), the preimages under $z^3$. There are three at every $t$, each with sign $+$ since $\Phi_t$ is holomorphic ([[§95 Properties and Applications of the Degree#^lem-95-9|Lem. §95.9]]), and none escapes to $\infty$: the degree stays $3$.

> [!theorem] Theorem §95.12: Fundamental Theorem of Algebra
> Every polynomial
>
> $$
> F(z) = z^k + \sum_{j=0}^{k-1} a_j z^j \qquad (k \ge 1,\ a_j \in \mathbb{C})
> $$
>
> has a root: there is $\xi \in \mathbb{C}$ with $F(\xi) = 0$.
>
> *Source: Lecture 38*

^thm-95-12

> [!remark]- Connections
> - Other proofs of the same theorem in the vault: by Liouville's theorem, [[§58 Liouville's Theorem and the Fundamental Theorem of Algebra#^thm-58-2|Complex Variables §58]]; by Rouché's theorem, [[§94 Rouché's Theorem#^ex-94-2|Complex Variables §94]]; by the fundamental group of the circle, [[§33 The Fundamental Theorem of Algebra#^thm-33-1|Topology §33]], where the same homotopy to $z^k$ is used.
> - Where linear algebra uses it: [[Fundamental theorem of algebra, first version]].

> [!proof]+ Proof (by degree)
> Extend $F$ to $\mathbb{CP}^1$ by $F(\infty) = \infty$. By Lemma [[§95 Properties and Applications of the Degree#^lem-95-11|§95.11]], $F$ is a smooth map of $\mathbb{CP}^1$ with $\deg F = k \neq 0$. So $F$ is onto: otherwise the degree would be zero (Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]], the case of an empty preimage). In particular $0 = [0 : 1]$ is in the image: $F(\xi) = 0$ for some $\xi \in \mathbb{CP}^1$, and $\xi \neq \infty$ since $F(\infty) = \infty$. So $\xi \in \mathbb{C}$.

^pf-95-12

*Uses:* [[§95 Properties and Applications of the Degree#^lem-95-11|§95.11]], [[§94 The Degree of a Map#^thm-94-6|§94.6]]

The lecture used here that a map of nonzero degree is onto. A statement of this kind is on Assignment 11, so it gets its own box after the homework is handed in.

> [!example] Example §95.3: The Maps $z \mapsto \bar z^k$
> For $k = 1, 2, \ldots$, the map $\mathbb{CP}^1 \to \mathbb{CP}^1$ given by $z \mapsto \bar z^{\,k}$ and $\infty \mapsto \infty$ has degree $-k$.
>
> *Source: Lecture 38 · filled in*

^ex-95-3

> [!proof]+ Proof
> *(The lecture stated the degree; the computation is filled in.)* Let $c : \mathbb{CP}^1 \to \mathbb{CP}^1$, $c[z_0 : z_1] = [\bar z_0 : \bar z_1]$, complex conjugation. It is well defined ($\overline{\lambda z_j} = \bar\lambda\, \bar z_j$); it is $z \mapsto \bar z$ in the chart $z$ and $w \mapsto \bar w$ in the chart $w$, so it is smooth, with $c \circ c = \mathrm{id}$; and its Jacobian determinant in the positive charts is $-1$, so it is orientation reversing at every point (Lemma [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]], Lemma [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]). Every value is regular, and $c^{-1}(1) = \{1\}$, so $\deg c = -1$ by Theorem [[§94 The Degree of a Map#^thm-94-6|§94.6]]. The map in question is $c \circ F_k$, so by Proposition [[§95 Properties and Applications of the Degree#^prop-95-2|§95.2]] and Example [[§95 Properties and Applications of the Degree#^ex-95-2|§95.2]], its degree is $\deg c \cdot \deg F_k = -k$.

^pf-ex-95-3

*Uses:* [[§95 Properties and Applications of the Degree#^lem-95-9|§95.9]], [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]], [[§94 The Degree of a Map#^thm-94-6|§94.6]], [[§95 Properties and Applications of the Degree#^prop-95-2|§95.2]], [[§95 Properties and Applications of the Degree#^ex-95-2|Ex. §95.2]]

On the equator $|z| = 1$, the maps $z \mapsto z^k$ and $z \mapsto \bar z^{\,k}$ restrict to the circle maps $F_k$ and $F_{-k}$ of Example [[§94 The Degree of a Map#^ex-94-1|§94.1]], with the same degrees $k$ and $-k$.

**Transcription notes (Lecture 38, degree).** (1) The handwritten review writes $H^1(N) \xrightarrow{F^{\ast}} H^1(M)$; for maps of $m$-manifolds it is $H^m(N) \to H^m(M)$, as in Definition [[§94 The Degree of a Map#^def-94-1|§94.1]]. (2) The handwritten proof of Gauss–Bonnet writes $\deg G \cdot \int_S dA_{S^2}$; the area form of the sphere is integrated over the sphere, $\int_{S^2} dA_{S^2} = 4\pi$. (3) It continues “pick a reg value of $G$, $p \in S^2$, $G^{-1}(g) = \{p_1, \ldots, p_k\}$”. The regular value is $q \in S^2$ and the preimage is $G^{-1}(q)$, as corrected in the lecture after a question; $g$ is the genus, a number, and $p_j$ are the preimage points. (4) The lecture once said that the degree of the Gauss map should be $1$; that is the peanut, and the general statement is $\deg G = 1 - g$, as written on the board. (5) The board first wrote $\mathbb{CP}^2$ and was corrected to $\mathbb{CP}^1$. (6) The first homotopy given for the fundamental theorem of algebra had $\Phi_0 = F_k$; it was corrected aloud to $\Phi_t = (1 - t)\big(z^k + \sum_{j=0}^{k-1} a_j z^j\big) + t\,z^k$, so that $\Phi_0 = F$ and $\Phi_1 = F_k$. The handwritten line $\Phi_t = (1 - t)\big(z^k + t\sum a_j z^j\big) + t\,z^k$ has an extra factor $t$, which would give $\Phi_0 = z^k = F_k$.

The next lecture is on Stokes' theorem, which needs manifolds with boundary.
