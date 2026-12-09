---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 97
tags: [differentiable-manifolds, math591]
---
← [[§96 The Degree of a Map]] · ↑ [[· 13 Orientation and Integration]] · [[§98 Applications of the Degree]] →

*Stage: forms — The degree is unchanged by homotopies, multiplies under composition, and is zero for maps that are not onto. Homotopic local diffeomorphisms preserve or reverse orientation together, which gives the hairy ball theorem; a map of the torus shows what the degree does not see.*

*(Lecture 38.)* The lecture began with a review of the degree (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]) and of its computation at a regular value (Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]]), added two properties of the degree, and gave applications ([[§98 Applications of the Degree|§98]]). The lecture ended with the proof that the integral is injective on top-degree cohomology (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]), on which the definition of the degree rests; that proof is [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]], placed before the degree. Assignment 11 adds the proof that the degree is a homotopy invariant, the fact that a map of nonzero degree is onto, and the material of [[§97 Properties of the Degree|§97]] and [[§97 Properties of the Degree|§97]].

> [!remark] Remark: Notation of Lecture 38
> - *Two uses of $G$.* In Proposition [[§97 Properties of the Degree#^prop-97-3|§97.3]], $G : L \to M$ is a second map, composed as on the board, $F \circ G$. In [[§97 Properties of the Degree|§97]], $G : S \to S^2$ is the Gauss map (the remark *Notation for the Applications* there). For homotopic maps the board writes $F \sim G$; these notes write $F_0 \sim F_1$, as in Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]].

^rem-97-1

> [!theorem] Lemma §97.1: Homotopic Maps Pull a Closed Form Back to Forms with the Same Integral
> Let $M$ be a compact oriented manifold of dimension $m \ge 1$, $N$ a manifold, and $F_0 \sim F_1 : M \to N$ homotopic smooth maps (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]]). Then for every closed $\mu \in \Omega^m(N)$,
>
> $$
> \int_M F_0^{\ast}\mu = \int_M F_1^{\ast}\mu .
> $$
>
> If $\dim N = m$, every $\mu \in \Omega^m(N)$ is closed (Lemma [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]]).
>
> *Source: Assignment 11, Problem 3(a) · submitted solution*
>
> *Lee: Proposition 17.36(c)*

^lem-97-1

> [!proof]+ Proof
> Since $\mu$ is closed, it has a class $[\mu] \in H^m(N)$. By Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], $F_0^{\ast} = F_1^{\ast} : H^m(N) \to H^m(M)$, and $F_i^{\ast}[\mu] = [F_i^{\ast}\mu]$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]), so $[F_0^{\ast}\mu] = [F_1^{\ast}\mu]$: there is $\eta \in \Omega^{m-1}(M)$ with
>
> $$
> F_0^{\ast}\mu - F_1^{\ast}\mu = d\eta .
> $$
>
> $M$ is compact, so every form on $M$ has compact support and can be integrated, and $\int_M d\eta = 0$ (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]). By linearity of the integral,
>
> $$
> \int_M F_0^{\ast}\mu - \int_M F_1^{\ast}\mu = \int_M \big( F_0^{\ast}\mu - F_1^{\ast}\mu \big) = \int_M d\eta = 0 .
> $$

^pf-97-1

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], [[§82 De Rham Cohomology#^prop-82-2|§82.2]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]

The assignment states this for homotopic local diffeomorphisms between compact, connected, oriented manifolds of the same dimension. The proof uses only that $M$ is compact and oriented and that $\mu$ is closed.

> [!theorem] Proposition §97.2: Homotopic Maps Have the Same Degree
> Let $M$ and $N$ be compact, connected, oriented manifolds of the same dimension $m$. If $F_0 \sim F_1 : M \to N$ are homotopic smooth maps (Definition [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]]), then $\deg F_0 = \deg F_1$.
>
> *Source: Lecture 38*
>
> *Lee: Proposition 17.36(c)*

^prop-97-2

> [!proof]+ Proof
> *(The lecture gave the reason in one line: the pullback maps on cohomology induced by homotopic maps are the same, $F_0^{\ast} = F_1^{\ast}$ (Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]]). It enters through Lemma [[§97 Properties of the Degree#^lem-97-1|§97.1]], from Assignment 11.)* Here $m \ge 1$ (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]). Choose $\mu \in \Omega^m(N)$ with $\int_N \mu = 1$ (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]). By Definition [[§96 The Degree of a Map#^def-96-1|§96.1]] and Lemma [[§97 Properties of the Degree#^lem-97-1|§97.1]],
>
> $$
> \deg F_0 = \deg F_0 \int_N \mu = \int_M F_0^{\ast}\mu = \int_M F_1^{\ast}\mu = \deg F_1 \int_N \mu = \deg F_1 .
> $$

^pf-97-2

*Uses:* [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]], [[§97 Properties of the Degree#^lem-97-1|§97.1]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]]

> [!theorem] Proposition §97.3: The Degree of a Composite
> Let $L$, $M$, $N$ be compact, connected, oriented manifolds of the same dimension $m$, and $G : L \to M$, $F : M \to N$ smooth maps. Then
>
> $$
> \deg(F \circ G) = \deg F \cdot \deg G .
> $$
>
> *Source: Lecture 38*
>
> *Lee: Proposition 17.36(a)*

^prop-97-3

> [!proof]+ Proof
> *(The reason, $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$, is from the lecture; written out.)* Let $\omega \in \Omega^m(N)$. By Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]], $(F \circ G)^{\ast}\omega = G^{\ast}(F^{\ast}\omega)$. Apply Definition [[§96 The Degree of a Map#^def-96-1|§96.1]] first to $G$, with the form $F^{\ast}\omega \in \Omega^m(M)$, and then to $F$:
>
> $$
> \int_L (F \circ G)^{\ast}\omega = \int_L G^{\ast}(F^{\ast}\omega) = \deg G \int_M F^{\ast}\omega = \deg G \cdot \deg F \int_N \omega .
> $$
>
> So the number $\deg F \cdot \deg G$ has the property that defines $\deg(F \circ G)$, and that number is unique (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]).

^pf-97-3

*Uses:* [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]]

![[m591-94-1.svg]]

*(Not from lecture; diagram added.)* Proposition [[§97 Properties of the Degree#^prop-97-3|§97.3]]: the two squares commute by Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], so the outer rectangle does, and its top row is $(F \circ G)^{\ast} = G^{\ast} \circ F^{\ast}$. The degree is the $1 \times 1$ matrix of the pullback map after integration, and the matrix of a composite is the product of the matrices.

> [!theorem] Proposition §97.4: Maps of Nonzero Degree Are Onto
> Let $M$ and $N$ be compact, connected, oriented manifolds of the same dimension $m$, and $F : M \to N$ smooth. If $\int_M F^{\ast}\omega \neq 0$ for some $\omega \in \Omega^m(N)$, then $F$ is onto. Equivalently: if $\deg F \neq 0$, then $F$ is onto.
>
> *Source: Assignment 11, Problem 5(a) · submitted solution*
>
> *Lee: Problem 17-12*

^prop-97-4

> [!proof]+ The two hypotheses are equivalent
> By Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], $\int_M F^{\ast}\omega = \deg F \int_N \omega$ for every $\omega$. So if $\int_M F^{\ast}\omega \neq 0$ for some $\omega$, then $\deg F \neq 0$. Conversely, let $\deg F \neq 0$. If $m \ge 1$, there is $\omega$ with $\int_N \omega \neq 0$ (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]), and then $\int_M F^{\ast}\omega \neq 0$. If $m = 0$, $N$ is a single point, being compact and connected, and $F$ is onto.

^pf-97-4

*Uses:* [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]

> [!proof]+ Proof
> If $m = 0$, $N$ is a single point and there is nothing to prove; let $m \ge 1$. We show the contrapositive: if $F$ is not onto, then $\int_M F^{\ast}\omega = 0$ for every $\omega \in \Omega^m(N)$. So let $F$ not be onto, and let $\omega \in \Omega^m(N)$.
>
> *A region missed by $F$.* $M$ is compact and $F$ continuous, so $F(M)$ is compact, and closed in the Hausdorff space $N$. Hence $U = N \setminus F(M)$ is open, and it is nonempty.
>
> *A form supported in $U$.* Let $q \in U$ and $(V_0, \varphi)$ a positive chart of $N$ at $q$. Then $V = V_0 \cap U$ is open and contains $q$, and $(V, \varphi|_V)$ is a positive chart (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)). Choose a smooth $\hat\rho : \mathbb{R}^m \to [0, \infty)$ with compact support in $\varphi(V)$ and $\hat\rho(\varphi(q)) > 0$ (for instance $\hat\rho = \psi^2$ for a bump function $\psi$ at $\varphi(q)$ with support in $\varphi(V)$, Corollary [[§56 Vector Fields#^cor-56-7|§56.7]]). Let $\omega_0$ be $(\hat\rho \circ \varphi)\, dx^1 \wedge \cdots \wedge dx^m$ on $V$ and $0$ on $N \setminus V$; it is smooth, since it vanishes outside the compact set $\varphi^{-1}(\operatorname{supp}\hat\rho) \subseteq V$, as in the proof of Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]. Computing with the single chart $\varphi|_V$,
>
> $$
> \int_N \omega_0 = \int_{\varphi(V)} \hat\rho \; dx^1 \cdots dx^m > 0 ,
> $$
>
> the integral of a continuous function that is $\ge 0$ and positive near $\varphi(q)$. Let
>
> $$
> \omega' = \frac{\int_N \omega}{\int_N \omega_0}\; \omega_0 \in \Omega^m(N) .
> $$
>
> Then $\int_N \omega' = \int_N \omega$, and $\omega'_y = 0$ for every $y \in N \setminus U = F(M)$.
>
> *$\omega$ and $\omega'$ differ by an exact form.* $\omega - \omega' \in \Omega^m(N)$ and $\int_N (\omega - \omega') = 0$. Since $N$ is compact, connected and oriented, $\omega - \omega' = d\eta$ for some $\eta \in \Omega^{m-1}(N)$ (Corollary [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10|§95.10]]).
>
> *$F^{\ast}\omega' = 0$.* For $p \in M$ and $v^1, \ldots, v^m \in T_pM$, $F(p) \in F(M)$, so $\omega'_{F(p)} = 0$ and $(F^{\ast}\omega')_p(v^1, \ldots, v^m) = \omega'_{F(p)}(dF_p v^1, \ldots, dF_p v^m) = 0$.
>
> *Conclusion.* Pullback is linear and commutes with $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)), so $F^{\ast}\omega = F^{\ast}\omega' + d(F^{\ast}\eta) = d(F^{\ast}\eta)$, and by Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]
>
> $$
> \int_M F^{\ast}\omega = \int_M d(F^{\ast}\eta) = 0 .
> $$

^pf-97-4-2

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§56 Vector Fields#^cor-56-7|§56.7]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10|§95.10]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]

> [!proof]+ Second proof
> *(The argument of Lecture 38, in the proof of Theorem [[§98 Applications of the Degree#^thm-98-12|§98.12]].)* Let $F$ not be onto and $q \in N \setminus F(M)$. Then $F^{-1}(q) = \varnothing$, and $q$ is a regular value, since there is no point of $F^{-1}(q)$ at which the condition could fail. By Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]], $\deg F = 0$, so $\int_M F^{\ast}\omega = \deg F \int_N \omega = 0$ for every $\omega \in \Omega^m(N)$.

^pf-97-4-3

*Uses:* [[§98 Applications of the Degree#^thm-98-12|§98.12]], [[§96 The Degree of a Map#^thm-96-6|§96.6]]

The converse is false: an onto map can have degree zero (Example [[§97 Properties of the Degree#^ex-97-5|§97.5]]).

## Orientation and Homotopy

*From Assignment 11, Problems 3(b) and 6(b) (submitted). The integral of a pulled-back orientation form tells whether a local diffeomorphism preserves or reverses orientation, and it is unchanged by homotopies. So homotopic local diffeomorphisms do the same; for the identity and the antipodal map of a sphere, this is the hairy ball theorem.*

> [!theorem] Corollary §97.5: The Degree of a Local Diffeomorphism
> Let $M \neq \varnothing$ and $N$ be compact, connected, oriented manifolds of the same dimension $m \ge 1$, and $F : M \to N$ a local diffeomorphism; by Proposition [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], $F$ is orientation preserving or orientation reversing.
>
> 1. If $F$ is orientation preserving, then $\int_M F^{\ast}\mu > 0$ for every orientation form $\mu$ of $N$, and $\deg F > 0$.
> 2. If $F$ is orientation reversing, then $\int_M F^{\ast}\mu < 0$ for every orientation form $\mu$ of $N$, and $\deg F < 0$.
> 3. In either case $|\deg F|$ is the number of points of $F^{-1}(q)$, for every $q \in N$. In particular $F$ is onto.
>
> *Source: Assignment 11, Problem 3(b) · submitted solution*

^cor-97-5

> [!proof]+ Proof
> (1) By Lemma [[§93 Orientation-Preserving Maps#^lem-93-8|§93.8]](2), $F^{\ast}\mu$ is an orientation form of $M$, so $\int_M F^{\ast}\mu > 0$ (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-8|§94.8]]). By the same lemma $\int_N \mu > 0$, since $N \supseteq F(M)$ is nonempty. By Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], $\deg F = \int_M F^{\ast}\mu \big/ \int_N \mu > 0$.
>
> (2) Now $-F^{\ast}\mu$ is an orientation form of $M$, so $\int_M F^{\ast}\mu = -\int_M (-F^{\ast}\mu) < 0$, and $\deg F < 0$ as in (1).
>
> (3) *(Not from the assignment.)* $dF_p$ is invertible at every $p$ (Theorem [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]]), so every $q \in N$ is a regular value, and $F^{-1}(q)$ is finite, with $K$ points say (Lemma [[§96 The Degree of a Map#^lem-96-4|§96.4]]). All the signs in Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]] are $+1$ in case (1) and $-1$ in case (2), so $\deg F = K$, respectively $\deg F = -K$. Since $\deg F \neq 0$ by (1) and (2), $K \ge 1$ for every $q$.

^pf-97-5

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-8|§93.8]], [[§94 Integration on Top-Degree Cohomology#^lem-94-8|§94.8]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], [[§96 The Degree of a Map#^lem-96-4|§96.4]], [[§96 The Degree of a Map#^thm-96-6|§96.6]], [[§35 Local Diffeomorphisms#^thm-35-2|§35.2]]

> [!theorem] Proposition §97.6: Homotopic Local Diffeomorphisms Preserve or Reverse Orientation Together
> Let $M$ and $N$ be compact, connected, oriented manifolds of the same dimension $m \ge 1$, and $F_0 \sim F_1 : M \to N$ homotopic local diffeomorphisms. Then $F_0$ is orientation preserving if and only if $F_1$ is, and $F_0$ is orientation reversing if and only if $F_1$ is.
>
> *Source: Assignment 11, Problem 3(b) · submitted solution*
>
> *Lee: Problem 16-5 (for diffeomorphisms)*

^prop-97-6

> [!proof]+ Proof
> If $M = \varnothing$ there is nothing to prove; let $M \neq \varnothing$. Choose an orientation form $\mu$ of $N$ (Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]]). By Proposition [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], each $F_i$ is orientation preserving or orientation reversing. By Lemma [[§97 Properties of the Degree#^lem-97-1|§97.1]],
>
> $$
> \int_M F_0^{\ast}\mu = \int_M F_1^{\ast}\mu .
> $$
>
> By Corollary [[§97 Properties of the Degree#^cor-97-5|§97.5]](1) and (2), this number is positive if $F_i$ is orientation preserving and negative if $F_i$ is orientation reversing, for $i = 0$ and for $i = 1$. So $F_0$ is orientation preserving exactly when the number is positive, exactly when $F_1$ is; and likewise for orientation reversing.

^pf-97-6

*Uses:* [[§92 Orientation Forms#^lem-92-1|§92.1]], [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], [[§97 Properties of the Degree#^lem-97-1|§97.1]], [[§97 Properties of the Degree#^cor-97-5|§97.5]]

> [!proof]+ Second proof
> *(Not from the assignment.)* By Proposition [[§97 Properties of the Degree#^prop-97-2|§97.2]], $\deg F_0 = \deg F_1$, and by Corollary [[§97 Properties of the Degree#^cor-97-5|§97.5]] the sign of the degree of a local diffeomorphism is $+$ if it preserves orientation and $-$ if it reverses it.

^pf-97-6-2

*Uses:* [[§97 Properties of the Degree#^prop-97-2|§97.2]], [[§97 Properties of the Degree#^cor-97-5|§97.5]]

> [!example] Example §97.1: The Degree of the Antipodal Map
> For $n \ge 1$, with the orientation of Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]], the antipodal map $A : S^n \to S^n$ has
>
> $$
> \deg A = (-1)^{n+1} .
> $$
>
> *Source: not from the assignment*

^ex-97-1

> [!proof]+ Proof
> $S^n$ is compact, and connected for $n \ge 1$, being the image of the connected set $\mathbb{R}^{n+1} \setminus \{0\}$ under the continuous map $x \mapsto x / |x|$. $A$ is a diffeomorphism, $A \circ A = \mathrm{id}$, orientation preserving for odd $n$ and orientation reversing for even $n$ (Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]]). Each point $q$ has the single preimage $-q$, so Corollary [[§97 Properties of the Degree#^cor-97-5|§97.5]](3) gives $\deg A = 1$ for odd $n$ and $\deg A = -1$ for even $n$.

^pf-ex-97-1

*Uses:* [[§93 Orientation-Preserving Maps#^ex-93-1|Ex. §93.1]], [[§97 Properties of the Degree#^cor-97-5|§97.5]]

Tangent vectors to $S^n$ are vectors of $\mathbb{R}^{n+1}$, $T_pS^n = p^\perp$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]), and a vector field $\mathbf{X}$ on $S^n$ is regarded as the map $p \mapsto \mathbf{X}_p \in \mathbb{R}^{n+1}$. Its components are the functions $\mathbf{X}(x^i \circ \iota)$, $i = 1, \ldots, n + 1$, with $\iota : S^n \hookrightarrow \mathbb{R}^{n+1}$ the inclusion; they are smooth, so $p \mapsto \mathbf{X}_p$ is a smooth map $S^n \to \mathbb{R}^{n+1}$. $\langle \cdot, \cdot \rangle$ and $|\cdot|$ are the Euclidean inner product and norm.

> [!theorem] Theorem §97.7: Hairy Ball Theorem
> If there is a vector field $\mathbf{X} \in \mathfrak{X}(S^n)$ that vanishes nowhere, then $n$ is odd.
>
> *Source: Assignment 11, Problem 6(b) · submitted solution*
>
> *Lee: Problem 16-6*

^thm-97-7

> [!remark]- Connections
> - The antipodal map of $S^2$ as a homeomorphism, and the projective plane as the quotient by it: [[§38 Fundamental Group of Some Surfaces|Topology §38]].
> - The degree of the antipodal map, which the second proof uses: [[§97 Properties of the Degree#^ex-97-1|Example §97.1]].

> [!proof]+ Proof
> If $n = 0$, then $T_pS^0 = 0$ at both points of $S^0$, so every vector field on $S^0$ vanishes and there is nothing to prove. Let $n \ge 1$, so that $S^n$ is connected (proof of Example [[§97 Properties of the Degree#^ex-97-1|§97.1]]), and let $\mathbf{X}$ vanish nowhere.
>
> *Normalizing $\mathbf{X}$.* $p \mapsto |\mathbf{X}_p|^2$ is smooth and positive, so $|\mathbf{X}|$ is smooth and positive, and $\mathbf{Y} = \mathbf{X} / |\mathbf{X}|$ is a smooth vector field with $|\mathbf{Y}_p| = 1$ for every $p$. Replacing $\mathbf{X}$ by $\mathbf{Y}$, we may assume $|\mathbf{X}_p| = 1$ for all $p \in S^n$.
>
> *The maps $F_t$ land in $S^n$.* For $p \in S^n$ and $t \in \mathbb{R}$ let $F_t(p) = \cos t\; p + \sin t\; \mathbf{X}_p \in \mathbb{R}^{n+1}$. Since $|p| = 1$, $\langle p, \mathbf{X}_p \rangle = 0$ (as $\mathbf{X}_p \in p^\perp$) and $|\mathbf{X}_p| = 1$,
>
> $$
> |F_t(p)|^2 = \cos^2 t\, |p|^2 + 2 \cos t \sin t\, \langle p, \mathbf{X}_p \rangle + \sin^2 t\, |\mathbf{X}_p|^2 = \cos^2 t + \sin^2 t = 1 .
> $$
>
> *The homotopy.* Let $\Phi : S^n \times \mathbb{R} \to S^n$, $\Phi(p, s) = F_{\pi s}(p) = \cos(\pi s)\, p + \sin(\pi s)\, \mathbf{X}_p$. As a map into $\mathbb{R}^{n+1}$ it is smooth, since $p \mapsto \mathbf{X}_p$ is; its values lie in the regular submanifold $S^n$, so it is smooth into $S^n$ (Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]]). Its restriction to $S^n \times [0, 1]$ is therefore a homotopy (Definitions [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|§89.1]] and [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|§89.2]]) from $\Phi(\cdot, 0) = \mathrm{id}_{S^n}$ to $\Phi(\cdot, 1) = A$, the antipodal map.
>
> *Applying Proposition [[§97 Properties of the Degree#^prop-97-6|§97.6]].* $S^n$ is compact, connected and oriented (Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]]). The identity and $A$ are diffeomorphisms, in particular local diffeomorphisms, and they are homotopic. The identity is orientation preserving, since $d(\mathrm{id})_p$ is the identity of $T_pS^n$. So $A$ is orientation preserving, and by Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]], $n$ is odd.

^pf-97-7

*Uses:* [[§97 Properties of the Degree#^ex-97-1|Ex. §97.1]], [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-1|Def. §89.1]], [[§89 Homotopy Invariance of De Rham Cohomology#^def-89-2|Def. §89.2]], [[§97 Properties of the Degree#^prop-97-6|§97.6]], [[§93 Orientation-Preserving Maps#^ex-93-1|Ex. §93.1]]

> [!proof]+ Second proof
> *(Not from the assignment.)* With $n \ge 1$, $|\mathbf{X}| = 1$ and the homotopy $\mathrm{id}_{S^n} \sim A$ as above, Proposition [[§97 Properties of the Degree#^prop-97-2|§97.2]] gives $\deg A = \deg \mathrm{id}_{S^n} = 1$, the latter by Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]. By Example [[§97 Properties of the Degree#^ex-97-1|§97.1]], $\deg A = (-1)^{n+1}$, so $n$ is odd.

^pf-97-7-2

*Uses:* [[§97 Properties of the Degree#^prop-97-2|§97.2]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]], [[§97 Properties of the Degree#^ex-97-1|Ex. §97.1]]

![[m591-96-1.svg]]

*(Not from the assignment; figure added.)* Left: the proof of Theorem [[§97 Properties of the Degree#^thm-97-7|§97.7]]. For each $p$, $F_t(p) = \cos t\, p + \sin t\, \mathbf{X}_p$ runs along the great circle through $p$ in the direction $\mathbf{X}_p$ (red), the circle in the plane of $p$ and $\mathbf{X}_p$, and reaches $-p$ at $t = \pi$ (blue arc). So a nowhere-vanishing field gives a homotopy from the identity to the antipodal map. Right: Example [[§97 Properties of the Degree#^ex-97-2|§97.2]] for $n = 1$; here the homotopy rotates the circle by half a turn.

> [!example] Example §97.2: Odd-Dimensional Spheres Have Nowhere-Vanishing Vector Fields
> Let $n = 2k - 1$ with $k \ge 1$. The vector field on $\mathbb{R}^{2k}$
>
> $$
> \mathbf{Y} = \sum_{j=1}^{k} \Big( -x^{2j}\, \frac{\partial}{\partial x^{2j-1}} + x^{2j-1}\, \frac{\partial}{\partial x^{2j}} \Big)
> $$
>
> is tangent to $S^n$ (Definition [[§59 Related Vector Fields#^def-59-3|§59.3]]), and its restriction $\mathbf{X} = \mathbf{Y}|_{S^n}$ (Proposition [[§59 Related Vector Fields#^prop-59-6|§59.6]]) has $|\mathbf{X}_p| = 1$ for every $p \in S^n$. So the converse of Theorem [[§97 Properties of the Degree#^thm-97-7|§97.7]] holds: $S^n$ has a nowhere-vanishing vector field if and only if $n$ is odd. For this $\mathbf{X}$, the homotopy in the proof of the theorem is $\Phi(p, s) = R_{\pi s}\, p$, where $R_t$ rotates each of the coordinate planes $(x^{2j-1}, x^{2j})$ by the angle $t$.
>
> *Source: not from the assignment*
>
> *Lee: Problem 16-6*

^ex-97-2

> [!proof]+ Proof
> For $p \in S^n$, $\langle \mathbf{Y}_p, p \rangle = \sum_j \big( -p^{2j} p^{2j-1} + p^{2j-1} p^{2j} \big) = 0$, so $\mathbf{Y}_p \in p^\perp = T_pS^n$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]): $\mathbf{Y}$ is tangent to $S^n$. Moreover $|\mathbf{Y}_p|^2 = \sum_j \big( (p^{2j})^2 + (p^{2j-1})^2 \big) = |p|^2 = 1$. In the plane $(x^{2j-1}, x^{2j})$, $\cos t\, p + \sin t\, \mathbf{X}_p$ has the components $\big( \cos t\, p^{2j-1} - \sin t\, p^{2j},\ \sin t\, p^{2j-1} + \cos t\, p^{2j} \big)$, the rotation of $(p^{2j-1}, p^{2j})$ by the angle $t$.

^pf-ex-97-2

*Uses:* [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]

## Maps of the Torus

*From Assignment 11, Problems 4 and 5(b) (submitted). A map of the torus that is onto and not homotopic to a constant map, but has degree zero: the degree is read off from the top-degree cohomology, and the first cohomology sees more.*

Throughout, $T^2 = S^1 \times S^1$ is the product manifold (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-8|§19.8]]), with the projections $\mathrm{pr}_1, \mathrm{pr}_2 : T^2 \to S^1$ (the letter $\pi$ is kept for the number). Let $p(t) = (\cos t, \sin t)$ as in Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]], and

$$
P : \mathbb{R}^2 \to T^2 , \qquad P(s, t) = \big( p(s), p(t) \big) .
$$

The angle atlas of $S^1$ (Example [[§17 Differentiable Structures#^ex-17-4|§17.4]]) has the charts $\varphi_a$, $\varphi_b$ with inverses $p$ restricted to $I_a = (0, 2\pi)$ and $I_b = (\pi, 3\pi)$. So the four product charts $\varphi_\alpha \times \varphi_\beta$, $\alpha, \beta \in \{a, b\}$, have the inverses $P|_{I_\alpha \times I_\beta}$; their coordinates are the *angle coordinates* $(\theta, \phi)$, and a map of $T^2$ is described in angle coordinates by what it does to $(s, t)$ under $P$.

> [!definition] Definition §97.1: The Angle Forms of the Torus
> The **angle forms** of $T^2$ are the one-forms
>
> $$
> d\theta = \mathrm{pr}_1^{\ast}(d\theta) , \qquad d\phi = \mathrm{pr}_2^{\ast}(d\theta) ,
> $$
>
> where $d\theta$ on the right is the angle form of $S^1$ (Example [[§83 The First Cohomology of the Circle#^ex-83-2|§83.2]], Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]]); the same letter is used on $T^2$, as in the assignment.
>
> *Source: Assignment 11, Problem 4*

^def-97-1

> [!definition] Definition §97.2: The Angle Functions of the Torus
> The **functions** $\sin\phi$ and $\cos\phi$ on $T^2$ are $(q, (x, y)) \mapsto y$ and $(q, (x, y)) \mapsto x$.
>
> *Source: Assignment 11, Problem 4*

^def-97-2

> [!theorem] Lemma §97.8: The Angle Forms in Angle Coordinates
> 1. $d\theta$ and $d\phi$ are closed.
> 2. $P^{\ast}(d\theta) = ds$ and $P^{\ast}(d\phi) = dt$; in every product angle chart, $d\theta$ and $d\phi$ are the differentials of the two coordinates.
> 3. $\omega = d\theta \wedge d\phi$ vanishes nowhere, and $P^{\ast}\omega = ds \wedge dt$. With the orientation of $T^2$ in which $\omega$ is an orientation form, the four product angle charts are positive.
>
> *Source: Assignment 11, Problem 4(a) · submitted solution*

^lem-97-8

> [!proof]+ Proof
> (1) $d\theta$ is closed on $S^1$ (Lemma [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]]), and pullback commutes with $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)): $d(\mathrm{pr}_i^{\ast}\, d\theta) = \mathrm{pr}_i^{\ast}(d\, d\theta) = 0$.
>
> (2) $\mathrm{pr}_1 \circ P = p \circ \sigma_1$, with $\sigma_1(s, t) = s$. By Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]] and Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]](2), $P^{\ast}(d\theta) = \sigma_1^{\ast}\big(p^{\ast}(d\theta)\big) = \sigma_1^{\ast}(dt) = ds$; in the same way $P^{\ast}(d\phi) = dt$. On $I_\alpha \times I_\beta$, $P$ is the inverse of a chart, so its pullback is injective on forms; the coordinate functions $\theta$, $\phi$ of the chart satisfy $P^{\ast}(d\theta_{\mathrm{chart}}) = d(\theta_{\mathrm{chart}} \circ P) = ds$ and similarly for $\phi$, which proves the second claim.
>
> (3) $P^{\ast}\omega = P^{\ast}(d\theta) \wedge P^{\ast}(d\phi) = ds \wedge dt$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]). On each chart domain, the coordinate basis is $\big(dP(\partial_s), dP(\partial_t)\big)$, and $\omega\big(dP(\partial_s), dP(\partial_t)\big) = (ds \wedge dt)(\partial_s, \partial_t) = 1$. The chart domains cover $T^2$, so $\omega$ vanishes nowhere and determines an orientation (Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]]), for which the product angle charts are positive (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1) and (3)).

^pf-97-8

*Uses:* [[§83 The First Cohomology of the Circle#^lem-83-2|§83.2]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§92 Orientation Forms#^prop-92-2|§92.2]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]]

From now on $T^2$ is oriented by $\omega = d\theta \wedge d\phi$.

> [!theorem] Lemma §97.9: Integrating over the Torus
> For every $f \in C^\infty(T^2)$,
>
> $$
> \int_{T^2} f\; d\theta \wedge d\phi = \int_0^{2\pi} \!\! \int_0^{2\pi} f\big( P(s, t) \big)\; ds\, dt .
> $$
>
> In particular $\int_{T^2} d\theta \wedge d\phi = 4\pi^2$.
>
> *Source: Assignment 11, Problem 4(a) · filled in*

^lem-97-9

> [!proof]+ Proof
> *(The submitted solution integrates over the single chart $(0, 2\pi)^2$, whose complement has measure zero, citing Lee, Proposition 16.8; here the computation of Lemma [[§96 The Degree of a Map#^lem-96-2|§96.2]] is repeated in each variable.)* Let $\chi_a, \chi_b$ be a partition of unity on $S^1$ subordinate to $\{U_a, U_b\}$. The four functions $\chi_{\alpha\beta} = (\chi_\alpha \circ \mathrm{pr}_1)(\chi_\beta \circ \mathrm{pr}_2)$ are smooth, $\ge 0$, supported in $\operatorname{supp}\chi_\alpha \times \operatorname{supp}\chi_\beta \subseteq U_\alpha \times U_\beta$, and $\sum_{\alpha, \beta} \chi_{\alpha\beta} = (\chi_a + \chi_b)\circ\mathrm{pr}_1 \cdot (\chi_a + \chi_b)\circ\mathrm{pr}_2 = 1$: a partition of unity subordinate to the product angle charts, which are positive (Lemma [[§97 Properties of the Degree#^lem-97-8|§97.8]](3)). Since $P^{\ast}\omega = ds \wedge dt$, Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] gives
>
> $$
> \int_{T^2} f\omega = \sum_{\alpha, \beta \in \{a, b\}} \int_{I_\alpha \times I_\beta} \chi_\alpha\big(p(s)\big)\, \chi_\beta\big(p(t)\big)\, f\big(P(s, t)\big)\; ds\, dt .
> $$
>
> Each integrand is continuous with compact support in $I_\alpha \times I_\beta$, so its integral is the iterated integral over the closed square $\overline{I_\alpha} \times \overline{I_\beta}$. The integrands are $2\pi$-periodic in $s$ and in $t$, and the integral of a periodic function over any interval of one period is the same, so every interval may be replaced by $[0, 2\pi]$. The sum of the four integrands is $f(P(s, t))$, which gives the formula; for $f = 1$ it is $(2\pi)^2$.

^pf-97-9

*Uses:* [[§96 The Degree of a Map#^lem-96-2|§96.2]], [[§97 Properties of the Degree#^lem-97-8|§97.8]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]]

> [!theorem] Proposition §97.10: The First Cohomology of the Torus
> The classes $[d\theta]$ and $[d\phi]$ form a basis of $H^1(T^2)$. So $H^1(T^2) \cong \mathbb{R}^2$.
>
> *Source: Assignment 11, Problem 4(b) · given in the assignment*

^prop-97-10

> [!proof]+ Proof (independence; spanning not given in this course)
> *(The assignment gives this fact. That the two classes are linearly independent is filled in; that they span $H^1(T^2)$ needs the cohomology of a product, which is not part of the course.)* Fix $q_0 \in S^1$ and let $j_1, j_2 : S^1 \to T^2$, $j_1(q) = (q, q_0)$, $j_2(q) = (q_0, q)$. Then $\mathrm{pr}_1 \circ j_1 = \mathrm{id}$, and $\mathrm{pr}_2 \circ j_1$ is constant, with zero differential, so by Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]]
>
> $$
> j_1^{\ast}(d\theta) = d\theta , \qquad j_1^{\ast}(d\phi) = (\mathrm{pr}_2 \circ j_1)^{\ast}(d\theta) = 0 ;
> $$
>
> likewise $j_2^{\ast}(d\theta) = 0$ and $j_2^{\ast}(d\phi) = d\theta$. Suppose $a[d\theta] + b[d\phi] = 0$ in $H^1(T^2)$. Applying $j_1^{\ast}$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) gives $a[d\theta] = 0$ in $H^1(S^1)$. But $[d\theta] \neq 0$ in $H^1(S^1)$, since $\mathcal{S}(d\theta) = 2\pi \neq 0$ (Proposition [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]]); so $a = 0$. Applying $j_2^{\ast}$ gives $b = 0$.

^pf-97-10

*Uses:* [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§82 De Rham Cohomology#^prop-82-2|§82.2]], [[§83 The First Cohomology of the Circle#^prop-83-4|§83.4]]

> [!example] Example §97.3: A Map of the Torus of Degree Zero
> Let $F : T^2 \to T^2$ be the map given in angle coordinates by $F(\theta, \phi) = (\theta, \pi\sin\phi)$:
>
> $$
> F\big( q, (x, y) \big) = \big( q, (\cos \pi y, \sin \pi y) \big) , \qquad F\big( P(s, t) \big) = P(s, \pi\sin t) .
> $$
>
> With $g = \pi\sin\phi \in C^\infty(T^2)$ (Definition [[§97 Properties of the Degree#^def-97-2|§97.2]]),
>
> $$
> F^{\ast}(d\theta) = d\theta , \qquad F^{\ast}(d\phi) = dg = \pi\cos\phi\; d\phi , \qquad F^{\ast}(d\theta \wedge d\phi) = \pi\cos\phi\; d\theta \wedge d\phi ,
> $$
>
> and $\deg F = 0$.
>
> *Source: Assignment 11, Problem 4(a) · submitted solution*

^ex-97-3

> [!proof]+ Proof
> *$F$ is smooth.* *(Filled in.)* $(x, y) \mapsto (\cos \pi y, \sin \pi y)$ is smooth into $\mathbb{R}^2$ with values in $S^1$, hence smooth into $S^1$ (Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]]); so both components of $F$ are smooth. With $(x, y) = p(t)$, $y = \sin t$, which gives the formula in $(s, t)$.
>
> *The pullbacks.* $\mathrm{pr}_1 \circ F = \mathrm{pr}_1$, so $F^{\ast}(d\theta) = (\mathrm{pr}_1 \circ F)^{\ast}(d\theta) = d\theta$ (Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]]). $\mathrm{pr}_2 \circ F = p \circ g$, so by Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]](2) and since pullback commutes with $d$,
>
> $$
> F^{\ast}(d\phi) = (p \circ g)^{\ast}(d\theta) = g^{\ast}\big( p^{\ast}(d\theta) \big) = g^{\ast}(dt) = d(t \circ g) = dg .
> $$
>
> Both $dg$ and $\pi\cos\phi\, d\phi$ pull back by $P$ to $d(\pi\sin t) = \pi\cos t\, dt$ (Lemma [[§97 Properties of the Degree#^lem-97-8|§97.8]](2)), and $P$ restricted to each $I_\alpha \times I_\beta$ is the inverse of a chart, so they are equal. Pullback respects wedge products (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]), which gives $F^{\ast}(d\theta \wedge d\phi)$.
>
> *The degree.* By Lemma [[§97 Properties of the Degree#^lem-97-9|§97.9]],
>
> $$
> \int_{T^2} F^{\ast}\omega = \int_0^{2\pi} \!\! \int_0^{2\pi} \pi\cos t\; ds\, dt = 2\pi \cdot \pi \big[ \sin t \big]_{t = 0}^{t = 2\pi} = 0 , \qquad \int_{T^2} \omega = 4\pi^2 .
> $$
>
> By Definition [[§96 The Degree of a Map#^def-96-1|§96.1]], $0 = \deg F \cdot 4\pi^2$, so $\deg F = 0$.

^pf-ex-97-3

*Uses:* [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]], [[§97 Properties of the Degree#^lem-97-8|§97.8]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§97 Properties of the Degree#^lem-97-9|§97.9]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]]

> [!proof]+ Second proof
> *(Not from the assignment; no integral is computed.)* $F^{\ast}\omega = d\theta \wedge dg = -\,d(g\, d\theta)$, since $d(g\, d\theta) = dg \wedge d\theta$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]], $d\theta$ being closed). So $\int_{T^2} F^{\ast}\omega = 0$ (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]), while $\int_{T^2} \omega > 0$ (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-8|§94.8]]); hence $\deg F = 0$.

^pf-ex-97-3-2

*Uses:* [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], [[§94 Integration on Top-Degree Cohomology#^lem-94-8|§94.8]]

> [!proof]+ Third proof
> *(Not from the assignment; at a regular value.)* Let $q = P(2\pi, \pi/2)$. $F(P(s, t)) = q$ means $p(s) = p(2\pi)$ and $\pi\sin t \equiv \pi/2 \pmod{2\pi}$; since $\pi\sin t \in [-\pi, \pi]$, the second condition is $\sin t = 1/2$. So $F^{-1}(q) = \{ P(2\pi, \pi/6),\ P(2\pi, 5\pi/6) \}$. Near these points, in the positive chart with inverse $P|_{I_b \times I_a}$ on both sides, $F$ is $(s, t) \mapsto (s, \pi\sin t)$, with Jacobian determinant $\pi\cos t$: it is $\pi\sqrt3/2 > 0$ at $t = \pi/6$ and $-\pi\sqrt3/2 < 0$ at $t = 5\pi/6$. So $q$ is a regular value, $F$ is orientation preserving at the first preimage and orientation reversing at the second (Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]), and Theorem [[§96 The Degree of a Map#^thm-96-6|§96.6]] gives $\deg F = 1 - 1 = 0$.

^pf-ex-97-3-3

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], [[§96 The Degree of a Map#^thm-96-6|§96.6]]

![[m591-96-2.svg]]

*(Not from the assignment; figure added.)* Example [[§97 Properties of the Degree#^ex-97-3|§97.3]]: the second angle of $F$. As $t$ goes once around, the image angle $\pi\sin t$ goes out to $\pi$ and back, then out to $-\pi$ and back ($\pm\pi$ are the same point of the circle). The value $\pi/2$ is taken twice: at $t = \pi/6$ with positive slope, where $F$ preserves orientation (blue, sign $+$), and at $t = 5\pi/6$ with negative slope, where it reverses orientation (red, sign $-$). So $\deg F = 1 - 1 = 0$, as in the third proof.

![[m591-96-a1.gif|600]]

*(Not from the assignment; animation added, vault only.)* [[§97 Properties of the Degree#^ex-97-3|Example §97.3]] and the remark *What the Degree Does Not See* in motion: the second angle $t$ of a point of $T^2$ goes once around (left), and the second angle $\pi\sin t$ of its image (right) runs out to $\pi$ and back, then out to $-\pi$ and back. Blue while the image moves counterclockwise ($\cos t > 0$: $F$ preserves orientation there), red while it moves clockwise. The marked value $\pi/2$ is hit at $t = \pi/6$ (blue) and at $t = 5\pi/6$ (red), so the signs cancel and $\deg F = 0$; the image loop does not wind around the circle.

> [!example] Example §97.4: The Torus Map on the First Cohomology
> For the map $F$ of Example [[§97 Properties of the Degree#^ex-97-3|§97.3]], in the basis $[d\theta], [d\phi]$ of $H^1(T^2)$ (Proposition [[§97 Properties of the Degree#^prop-97-10|§97.10]]),
>
> $$
> F^{\ast} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} : H^1(T^2) \to H^1(T^2) .
> $$
>
> In particular $F$ is not homotopic to a constant map.
>
> *Source: Assignment 11, Problem 4(b) · submitted solution*

^ex-97-4

> [!proof]+ Proof
> $F^{\ast}[\alpha] = [F^{\ast}\alpha]$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]). By Example [[§97 Properties of the Degree#^ex-97-3|§97.3]], $F^{\ast}[d\theta] = [d\theta]$, and $F^{\ast}[d\phi] = [dg] = 0$, since $g$ is a smooth function on $T^2$. So the columns of the matrix are $(1, 0)$ and $(0, 0)$.
>
> Let $c : T^2 \to T^2$ be constant. Then $dc_x = 0$ at every $x$, so $(c^{\ast}\alpha)_x(v) = \alpha_{c(x)}(dc_x v) = 0$ for every one-form $\alpha$, and $c^{\ast} = 0$ on $H^1(T^2)$. If $F$ were homotopic to $c$, then $F^{\ast} = c^{\ast} = 0$ on $H^1(T^2)$ (Theorem [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]]). But $F^{\ast}[d\theta] = [d\theta] \neq 0$, a basis vector. So $F$ is not homotopic to a constant map.

^pf-ex-97-4

*Uses:* [[§82 De Rham Cohomology#^prop-82-2|§82.2]], [[§97 Properties of the Degree#^ex-97-3|Ex. §97.3]], [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]]

> [!example] Example §97.5: An Onto Map of Degree Zero
> The map $F$ of Example [[§97 Properties of the Degree#^ex-97-3|§97.3]] is onto, and $\int_{T^2} F^{\ast}\omega = 0$ for every $\omega \in \Omega^2(T^2)$. So the converse of Proposition [[§97 Properties of the Degree#^prop-97-4|§97.4]] is false.
>
> *Source: Assignment 11, Problem 5(b) · submitted solution*
>
> *Lee: Problem 17-12*

^ex-97-5

> [!proof]+ Proof
> *Onto.* Every point of $T^2$ is $P(s_0, t_0)$ with $t_0 \in [-\pi, \pi]$. Then $t_0 / \pi \in [-1, 1]$, so $t = \arcsin(t_0/\pi)$ is defined, $\pi\sin t = t_0$, and $F(P(s_0, t)) = P(s_0, t_0)$.
>
> *Integrals.* $T^2$ is compact, connected and oriented (Lemma [[§97 Properties of the Degree#^lem-97-8|§97.8]](3)), and $\deg F = 0$ (Example [[§97 Properties of the Degree#^ex-97-3|§97.3]]), so $\int_{T^2} F^{\ast}\omega = \deg F \int_{T^2} \omega = 0$ for every $\omega$ (Definition [[§96 The Degree of a Map#^def-96-1|§96.1]]).

^pf-ex-97-5

*Uses:* [[§97 Properties of the Degree#^lem-97-8|§97.8]], [[§97 Properties of the Degree#^ex-97-3|Ex. §97.3]], [[§96 The Degree of a Map#^def-96-1|Def. §96.1]]

> [!remark] Remark: What the Degree Does Not See
> The degree is the action of $F^{\ast}$ on the top-degree cohomology. For the torus map $F$, $F^{\ast} = 0$ on $H^2(T^2)$, since $\deg F = 0$, but $F^{\ast} \neq 0$ on $H^1(T^2)$; the first cohomology shows that $F$ is not homotopic to a constant map, which the degree cannot show. In the second angle, $F$ runs out to $\pi$ and back, then out to $-\pi$ and back: every point of the second circle is passed twice, once in each direction, and the loop does not wind around the circle. The first angle is kept, which is what $H^1$ detects.
>
> *Source: not from the assignment*

^rem-97-2
