---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 85
tags: [differentiable-manifolds, math591]
---
← [[§84 Contraction by Vector Fields]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§86 Lie Derivatives of Forms]] →

*Stage: forms — On a Lie group, the forms invariant under left translations are determined by their values at the identity; the exterior derivative preserves them and becomes an algebraic operator on $\Lambda^\bullet\mathfrak{g}^{\ast}$, built from the Lie bracket by the global formula for $d$ ([[§84 Contraction by Vector Fields|§84]]). Its cohomology is the cohomology of the Lie algebra.*

*From Assignment 9, Problem 4 (submitted). On a Lie group, the forms that are invariant under all left translations are determined by their value at the identity, the exterior derivative preserves them, and on them $d$ becomes an algebraic operator built from the Lie bracket. The steps of the submitted solution that are general statements are stated as lemmas.*

Throughout, $G$ is a Lie group with identity $e$, $L_g$ is left translation by $g$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-2|§60.2]]), $\mathfrak{g} = T_eG$ with the bracket of Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]], and for $v \in \mathfrak{g}$, $\mathbf{X}^v$ is the left-invariant extension, $\mathbf{X}^v_g = d(L_g)_e v$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|§60.5]]). So $\Lambda^k\mathfrak{g}^{\ast} = \Lambda^k T_e^{\ast}G$ is the space of alternating $k$-linear maps on $T_eG$.

> [!definition] Definition §85.1: Left-Invariant Form
> A $k$-form $\omega$ on $G$ is **left-invariant** if $L_g^{\ast}\omega = \omega$ for all $g \in G$. The set of all smooth left-invariant $k$-forms is denoted $\Omega^k_G$; it is a linear subspace of $\Omega^k(G)$, because each $L_g^{\ast}$ is linear (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](1)).
>
> *Source: Assignment 9, Problem 4*

^def-85-1

> [!remark]- Connections
> - The same notion for vector fields, and the extension of a vector at $e$: [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-3|Def. §60.3]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|Def. §60.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9|Thm. §60.9]].

The definition makes sense for $k$-forms that are not assumed smooth (Definition [[§80 Differential Forms on Manifolds#^def-80-1|§80.1]]), since the pullback is defined pointwise (Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]]); this is used for the forms $\omega^\eta$ below before they are known to be smooth.

> [!theorem] Lemma §85.1: Left-Invariance at a Point
> Let $\omega$ be a $k$-form on $G$, not assumed smooth.
>
> 1. $\omega$ is left-invariant if and only if, for all $g, h \in G$ and $v^1, \ldots, v^k \in T_hG$,
>
> $$
> \omega_{gh}\big( d(L_g)_h v^1, \ldots, d(L_g)_h v^k \big) = \omega_h(v^1, \ldots, v^k) .
> $$
>
> 2. For every $g \in G$, $d(L_g)_e : T_eG \to T_gG$ is a linear isomorphism, with inverse $d(L_{g^{-1}})_g$.
> 3. If $\omega$ is left-invariant, then for all $g \in G$ and $w^1, \ldots, w^k \in T_gG$,
>
> $$
> \omega_g(w^1, \ldots, w^k) = \omega_e\big( d(L_{g^{-1}})_g w^1, \ldots, d(L_{g^{-1}})_g w^k \big) ,
> $$
>
> that is, $\omega_g = \big(d(L_{g^{-1}})_g\big)^{\ast}\omega_e$. So a left-invariant form is determined by its value at $e$.
>
> *Source: Assignment 9, Problem 4(a) · submitted solution*

^lem-85-1

> [!proof]+ Proof
> *(1)* $L_g(h) = gh$, so $d(L_g)_h : T_hG \to T_{gh}G$, and by Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]] the left-hand side of the displayed equation is $(L_g^{\ast}\omega)_h(v^1, \ldots, v^k)$. So the equation for all $h$ and all vectors is $L_g^{\ast}\omega = \omega$.
>
> *(2)* Since $L_{g^{-1}} \circ L_g = \mathrm{id}_G$ and $L_g \circ L_{g^{-1}} = \mathrm{id}_G$, with $L_g(e) = g$ and $L_{g^{-1}}(g) = e$, the chain rule (Theorem [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]]) gives
>
> $$
> d(L_{g^{-1}})_g \circ d(L_g)_e = \mathrm{id}_{T_eG}, \qquad d(L_g)_e \circ d(L_{g^{-1}})_g = \mathrm{id}_{T_gG} .
> $$
>
> *(3)* Put $v^i = d(L_{g^{-1}})_g w^i \in T_eG$, so that $w^i = d(L_g)_e v^i$ by (2). By (1) with $h = e$, $\omega_g(w^1, \ldots, w^k) = \omega_g\big(d(L_g)_e v^1, \ldots, d(L_g)_e v^k\big) = \omega_e(v^1, \ldots, v^k)$.

^pf-85-1

*Uses:* [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]]

> [!theorem] Lemma §85.2: A Left-Invariant Form on Left-Invariant Fields Is Constant
> Let $\omega$ be a left-invariant $k$-form on $G$, not assumed smooth, and $v_1, \ldots, v_k \in \mathfrak{g}$. Then the function $g \mapsto \omega_g\big(\mathbf{X}^{v_1}_g, \ldots, \mathbf{X}^{v_k}_g\big)$ on $G$ is constant, equal to $\omega_e(v_1, \ldots, v_k)$.
>
> *Source: Assignment 9, Problem 4(c) · submitted solution*

^lem-85-2

> [!proof]+ Proof
> *(The submitted solution, where this makes the first sum of the global formula vanish.)* By Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](3) and $\mathbf{X}^{v_l}_g = d(L_g)_e v_l$,
>
> $$
> \omega_g\big(\mathbf{X}^{v_1}_g, \ldots, \mathbf{X}^{v_k}_g\big) = \omega_e\big( d(L_{g^{-1}})_g\, d(L_g)_e v_1, \ldots, d(L_{g^{-1}})_g\, d(L_g)_e v_k \big) = \omega_e(v_1, \ldots, v_k) ,
> $$
>
> since $d(L_{g^{-1}})_g \circ d(L_g)_e = \mathrm{id}_{T_eG}$ (Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](2)). The value does not depend on $g$.

^pf-85-2

*Uses:* [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]]

> [!theorem] Proposition §85.3: Left-Invariant Forms and Forms on the Lie Algebra
> The map
>
> $$
> \Phi : \Omega^k_G \longrightarrow \Lambda^k\mathfrak{g}^{\ast}, \qquad \Phi(\omega) = \omega_e ,
> $$
>
> is an isomorphism of vector spaces. Its inverse is $\Psi(\eta) = \omega^\eta$, where for $g \in G$ and $w^1, \ldots, w^k \in T_gG$
>
> $$
> \omega^\eta_g(w^1, \ldots, w^k) = \eta\big( d(L_{g^{-1}})_g w^1, \ldots, d(L_{g^{-1}})_g w^k \big) .
> $$
>
> In particular $\dim \Omega^k_G = \binom{n}{k}$ for $n = \dim G$.
>
> *Source: Assignment 9, Problem 4(a)*

^prop-85-3

> [!proof]+ Proof
> *(Assignment 9, Problem 4(a), as submitted. The assignment does not ask for the smoothness of $\omega^\eta$; it is filled in at the end.)* *$\Phi$ is linear and injective.* $(a\omega + b\omega')_e = a\,\omega_e + b\,\omega'_e$. If $\omega_e = 0$, then $\omega_g = 0$ for every $g$ by Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](3), so $\omega = 0$.
>
> *The map back.* For $\eta \in \Lambda^k\mathfrak{g}^{\ast}$, the formula for $\omega^\eta_g$ reads Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](3) as a definition. Since $\eta$ is alternating and $k$-linear and $d(L_{g^{-1}})_g$ is linear, $\omega^\eta_g \in \Lambda^k T_g^{\ast}G$: $\omega^\eta$ is a $k$-form on $G$. It depends linearly on $\eta$.
>
> *$\omega^\eta$ is left-invariant.* Let $g, h \in G$ and $v^1, \ldots, v^k \in T_hG$. Since $L_{(gh)^{-1}} \circ L_g = L_{h^{-1}g^{-1}g} = L_{h^{-1}}$ and $L_g(h) = gh$, the chain rule gives $d(L_{(gh)^{-1}})_{gh} \circ d(L_g)_h = d(L_{h^{-1}})_h$. Hence
>
> $$
> \begin{aligned}\omega^\eta_{gh}\big( d(L_g)_h v^1, \ldots, d(L_g)_h v^k \big) &= \eta\big( d(L_{(gh)^{-1}})_{gh}\, d(L_g)_h v^1, \ldots, d(L_{(gh)^{-1}})_{gh}\, d(L_g)_h v^k \big) \\
> &= \eta\big( d(L_{h^{-1}})_h v^1, \ldots, d(L_{h^{-1}})_h v^k \big) = \omega^\eta_h(v^1, \ldots, v^k) ,\end{aligned}
> $$
>
> which is left-invariance by Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](1).
>
> *$\Phi \circ \Psi = \mathrm{id}$.* Since $L_{e^{-1}} = L_e = \mathrm{id}_G$, $d(L_{e^{-1}})_e = \mathrm{id}_{T_eG}$, so $\omega^\eta_e = \eta$. *$\Psi \circ \Phi = \mathrm{id}$.* For $\omega \in \Omega^k_G$, the definition of $\omega^{\omega_e}$ and Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](3) give $\omega^{\omega_e}_g = \omega_g$ for every $g$.
>
> *$\omega^\eta$ is smooth* *(not from the assignment; filled in)*. Let $(e_1, \ldots, e_n)$ be a basis of $\mathfrak{g}$ and $\mathbf{X}_i = \mathbf{X}^{e_i}$, smooth vector fields on $G$ (Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]]); at each $g$ the vectors $\mathbf{X}_i|_g = d(L_g)_e e_i$ form a basis of $T_gG$ (Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](2)). Let $(U, (x^j))$ be a chart of $G$. On $U$, $\mathbf{X}_i = \sum_j a^j_i\, \partial/\partial x^j$ with smooth $a^j_i$ (Proposition [[§56 Vector Fields#^prop-56-1|§56.1]]), and the matrix $a = (a^j_i)$ is invertible at each point. Its inverse $b = a^{-1}$ has smooth entries, by the cofactor formula: each entry is a polynomial in the $a^j_i$ divided by $\det a \neq 0$. So $\partial/\partial x^j = \sum_i b^i_j\, \mathbf{X}_i$ on $U$, and by multilinearity the component functions of $\omega^\eta$ in the chart (Definition [[§80 Differential Forms on Manifolds#^def-80-3|§80.3]]) are
>
> $$
> \omega^\eta\Big( \frac{\partial}{\partial x^{a_1}}, \ldots, \frac{\partial}{\partial x^{a_k}} \Big) = \sum_{i_1, \ldots, i_k} b^{i_1}_{a_1} \cdots b^{i_k}_{a_k}\; \omega^\eta\big( \mathbf{X}_{i_1}, \ldots, \mathbf{X}_{i_k} \big) = \sum_{i_1, \ldots, i_k} b^{i_1}_{a_1} \cdots b^{i_k}_{a_k}\; \eta(e_{i_1}, \ldots, e_{i_k}) ,
> $$
>
> by Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]]. These are smooth, so $\omega^\eta \in \Omega^k(G)$ (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]), and $\omega^\eta \in \Omega^k_G$.
>
> *The dimension.* $\dim \Lambda^k\mathfrak{g}^{\ast} = \binom{n}{k}$ (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]).

^pf-85-3

*Uses:* [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]], [[§56 Vector Fields#^prop-56-1|§56.1]], [[§80 Differential Forms on Manifolds#^def-80-3|Def. §80.3]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]], [[§75 Multilinear Algebra#^prop-75-6|§75.6]]

> [!theorem] Proposition §85.4: The Exterior Derivative Preserves Left-Invariant Forms
> $d$ maps $\Omega^k_G$ into $\Omega^{k+1}_G$.
>
> *Source: Assignment 9, Problem 4(b)*

^prop-85-4

> [!proof]+ Proof
> *(Assignment 9, Problem 4(b), as submitted.)* Let $\omega \in \Omega^k_G$. For every $g \in G$, $L_g^{\ast}(d\omega) = d(L_g^{\ast}\omega) = d\omega$: the first equality is the naturality of $d$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)) for the smooth map $L_g : G \to G$, and the second is $L_g^{\ast}\omega = \omega$.

^pf-85-4

*Uses:* [[§81 The Exterior Derivative#^thm-81-10|§81.10]]

> [!theorem] Theorem §85.5: The Exterior Derivative on the Lie Algebra
> Under the isomorphisms $\Phi$ of Proposition [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|§85.3]], $d : \Omega^k_G \to \Omega^{k+1}_G$ corresponds to the operator
>
> $$
> D = \Phi \circ d \circ \Psi : \Lambda^k\mathfrak{g}^{\ast} \longrightarrow \Lambda^{k+1}\mathfrak{g}^{\ast}, \qquad D\eta = \big(d\omega^\eta\big)_e ,
> $$
>
> and for $v_0, \ldots, v_k \in \mathfrak{g}$
>
> $$
> (D\eta)(v_0, \ldots, v_k) = \sum_{0 \le i < j \le k} (-1)^{i+j}\; \eta\big( [v_i, v_j], v_0, \ldots, \widehat{v_i}, \ldots, \widehat{v_j}, \ldots, v_k \big) .
> $$
>
> *Source: Assignment 9, Problem 4(c)*

^thm-85-5

> [!proof]+ Proof
> *(Assignment 9, Problem 4(c), as submitted.)* By Proposition [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-4|§85.4]], $d\omega^\eta \in \Omega^{k+1}_G$, so $D$ is well defined and $d\omega^\eta = \Psi(D\eta)$. Let $v_0, \ldots, v_k \in \mathfrak{g}$ and $\mathbf{X}_i = \mathbf{X}^{v_i}$, so that $\mathbf{X}_i|_e = v_i$. Since the value of a form at $e$ depends only on the vectors at $e$,
>
> $$
> (D\eta)(v_0, \ldots, v_k) = (d\omega^\eta)_e(v_0, \ldots, v_k) = \big( d\omega^\eta(\mathbf{X}_0, \ldots, \mathbf{X}_k) \big)(e) .
> $$
>
> *The global formula.* By Theorem [[§84 Contraction by Vector Fields#^thm-84-6|§84.6]],
>
> $$
> \begin{aligned}d\omega^\eta(\mathbf{X}_0, \ldots, \mathbf{X}_k) ={}& \sum_{i=0}^{k} (-1)^{i}\; \mathbf{X}_i\Big( \omega^\eta\big(\mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \mathbf{X}_k\big) \Big) \\
> &+ \sum_{0 \le i < j \le k} (-1)^{i+j}\; \omega^\eta\big( [\mathbf{X}_i, \mathbf{X}_j], \mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \widehat{\mathbf{X}_j}, \ldots, \mathbf{X}_k \big) .\end{aligned}
> $$
>
> *The first sum vanishes.* By Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]], for each $i$ the function
>
> $$
> \omega^\eta\big(\mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \mathbf{X}_k\big) = \eta(v_0, \ldots, \widehat{v_i}, \ldots, v_k)
> $$
>
> is constant on $G$, and a vector field applied to a constant function gives $0$.
>
> *The second sum at $e$.* Using $\omega^\eta_e = \eta$, $\mathbf{X}_l|_e = v_l$ and $[\mathbf{X}_i, \mathbf{X}_j]_e = [v_i, v_j]$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]),
>
> $$
> \omega^\eta\big( [\mathbf{X}_i, \mathbf{X}_j], \mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \widehat{\mathbf{X}_j}, \ldots, \mathbf{X}_k \big)(e) = \eta\big( [v_i, v_j], v_0, \ldots, \widehat{v_i}, \ldots, \widehat{v_j}, \ldots, v_k \big) .
> $$
>
> Adding these terms with their signs gives the formula.

^pf-85-5

*Uses:* [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-4|§85.4]], [[§84 Contraction by Vector Fields#^thm-84-6|§84.6]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|Def. §60.6]]

> [!theorem] Corollary §85.6: The Operator $D$ in Low Degrees
> 1. For $k = 0$: $D = 0$ on $\Lambda^0\mathfrak{g}^{\ast} = \mathbb{R}$. The left-invariant functions are the constants.
> 2. For $k = 1$: $(D\eta)(v, w) = -\eta([v, w])$ for $\eta \in \mathfrak{g}^{\ast}$. Equivalently, for a left-invariant one-form $\theta$ and left-invariant fields $\mathbf{X}, \mathbf{Y}$: $d\theta(\mathbf{X}, \mathbf{Y}) = -\theta([\mathbf{X}, \mathbf{Y}])$.
> 3. $D \circ D = 0$.
> 4. For $\eta \in \mathfrak{g}^{\ast}$: $\big(D(D\eta)\big)(u, v, w) = \eta\big( {[}[u, v], w] + {[}[v, w], u] + {[}[w, u], v] \big)$. So on $\mathfrak{g}^{\ast}$ the identity $D \circ D = 0$ is the Jacobi identity.
>
> *Source: not from the assignment*

^cor-85-6

> [!proof]+ Proof
> *(The formula of Theorem [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^thm-85-5|§85.5]] is read off for small $k$, together with what $d \circ d = 0$ gives.)* *(1)* For $k = 0$ the sum over $i < j$ in $\{0\}$ is empty. A left-invariant function $f$ satisfies $f \circ L_g = f$, so $f(g) = f(L_g(e)) = f(e)$. *(2)* For $k = 1$ the only pair is $(i, j) = (0, 1)$, with sign $(-1)^{0+1} = -1$: $(D\eta)(v_0, v_1) = -\eta([v_0, v_1])$. For $\theta = \omega^\eta$, $\mathbf{X} = \mathbf{X}^v$ and $\mathbf{Y} = \mathbf{X}^w$, both sides of the second formula are constant functions, by Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]]: $d\theta$ is left-invariant (Proposition [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-4|§85.4]]), and $[\mathbf{X}, \mathbf{Y}]$ is a left-invariant field (Corollary [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]]). Their values at $e$ are $(D\eta)(v, w)$ and $-\eta([v, w])$. *(3)* $D \circ D = \Phi \circ d \circ \Psi \circ \Phi \circ d \circ \Psi = \Phi \circ d \circ d \circ \Psi = 0$, by $\Psi \circ \Phi = \mathrm{id}$ and $d \circ d = 0$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](3)). *(4)* By the formula for $k = 2$ and then (2),
>
> $$
> \begin{aligned}\big(D(D\eta)\big)(v_0, v_1, v_2) &= -(D\eta)([v_0, v_1], v_2) + (D\eta)([v_0, v_2], v_1) - (D\eta)([v_1, v_2], v_0) \\
> &= \eta\big({[}[v_0, v_1], v_2]\big) - \eta\big({[}[v_0, v_2], v_1]\big) + \eta\big({[}[v_1, v_2], v_0]\big) ,\end{aligned}
> $$
>
> and $-{[}[v_0, v_2], v_1] = {[}[v_2, v_0], v_1]$. By (3) the left side is $0$ for every $\eta$, which says that the sum of the three double brackets is $0$: the Jacobi identity of $\mathfrak{g}$ (Corollary [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]]).

^pf-85-6

*Uses:* [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-2|§85.2]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-4|§85.4]], [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^thm-85-5|§85.5]]

> [!definition] Definition §85.2: Lie Algebra Cohomology
> Let $G$ be a Lie group with Lie algebra $\mathfrak{g}$, and let $D : \Lambda^k\mathfrak{g}^{\ast} \to \Lambda^{k+1}\mathfrak{g}^{\ast}$ be the operators of Theorem [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^thm-85-5|§85.5]], with $\Lambda^{-1}\mathfrak{g}^{\ast} = 0$. Since $D \circ D = 0$ (Corollary [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^cor-85-6|§85.6]](3)), the image of each $D$ lies in the kernel of the next. The **cohomology of the Lie algebra** $\mathfrak{g}$ is
>
> $$
> H^k(\mathfrak{g}) = \frac{\ker\big( D : \Lambda^k\mathfrak{g}^{\ast} \to \Lambda^{k+1}\mathfrak{g}^{\ast} \big)}{\operatorname{im}\big( D : \Lambda^{k-1}\mathfrak{g}^{\ast} \to \Lambda^k\mathfrak{g}^{\ast} \big)} .
> $$
>
> *Source: Assignment 9, Problem 4(c)*

^def-85-2

> [!remark]- Connections
> - De Rham cohomology, of which this is the left-invariant part on a Lie group: [[§82 De Rham Cohomology|§82]].

This is the construction of de Rham cohomology, where the image lies in the kernel by Lemma [[§82 De Rham Cohomology#^lem-82-1|§82.1]]. The formula of Theorem [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^thm-85-5|§85.5]] uses only the bracket, so it defines operators $D$ for any finite-dimensional Lie algebra $\mathfrak{g}$; for such an abstract Lie algebra, $D \circ D = 0$ follows from the Jacobi identity, a computation not done here (on $\mathfrak{g}^{\ast}$ it is Corollary [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^cor-85-6|§85.6]](4)), and $H^k(\mathfrak{g})$ is defined by the same quotient. $H^k(\mathfrak{g})$ is the cohomology of the complex of left-invariant forms on $G$, a subcomplex of the de Rham complex of $G$.

> [!example] Example §85.1: Lie Algebra Cohomology in the Simplest Cases
> 1. If $\mathfrak{g}$ is abelian, all brackets vanish, so $D = 0$ and $H^k(\mathfrak{g}) = \Lambda^k\mathfrak{g}^{\ast}$, of dimension $\binom{n}{k}$. On the group $\mathbb{R}^n$ the left-invariant forms are the forms $\sum_A c_A\, dx^A$ with constant coefficients, and they are all closed. Indeed, for $b \in \mathbb{R}^n$, $L_b(x) = x + b$ gives $L_b^{\ast}dx^i = d(x^i + b^i) = dx^i$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](3)), so by Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](2), $L_b^{\ast}\sum_A f_A\, dx^A = \sum_A (f_A \circ L_b)\, dx^A$. The components being unique (Definition [[§80 Differential Forms on Manifolds#^def-80-3|§80.3]]), this equals $\sum_A f_A\, dx^A$ for every $b$ exactly when each $f_A$ is constant. Finally $d\big(\sum_A c_A\, dx^A\big) = \sum_A dc_A \wedge dx^A = 0$ (Corollary [[§81 The Exterior Derivative#^cor-81-8|§81.8]]).
> 2. For any $\mathfrak{g}$, $H^0(\mathfrak{g}) = \mathbb{R}$, and $H^1(\mathfrak{g}) = \{\eta \in \mathfrak{g}^{\ast} : \eta([v, w]) = 0 \text{ for all } v, w\}$, the linear functions that vanish on all brackets: by Corollary [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^cor-85-6|§85.6]], $D$ is zero in degree $0$, so nothing is divided out in degree $1$, and $D\eta = 0$ means $\eta([v, w]) = 0$.
>
> *Source: not from the assignment*

^ex-85-1
