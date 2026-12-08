---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 86
tags: [differentiable-manifolds, math591]
---
← [[§85 Lie Derivatives of Forms]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§87 Symplectic and Hamiltonian Vector Fields]] →

*Stage: forms — The Lie derivative of forms written with $d$ and the contraction alone: $\mathcal{L}_\mathbf{X} = d\,\iota_\mathbf{X} + \iota_\mathbf{X}\, d$. A chain homotopy, and the first step to homotopy invariance of de Rham cohomology.*

*(Lecture 34.)* Cartan's magic formula writes the Lie derivative of forms with the exterior derivative and the contraction $\iota_\mathbf{X}$ ([[§84 Contraction by Vector Fields|§84]]) alone. Contract the form by $\mathbf{X}$, which gives degree $k - 1$, and apply $d$, which returns to degree $k$; or do it in the opposite order, $d$ first, to degree $k + 1$, then $\iota_\mathbf{X}$, back to degree $k$. The sum of those two is the Lie derivative.

![[m591-81-3.svg]]

*(Figure after the board.)* Here $\mathbf{X} \in \mathfrak{X}(M)$. Two copies of the de Rham complex of one manifold $M$. The vertical arrows are $\mathcal{L}_\mathbf{X}$ (green on the board), and they commute with $d$ (Theorem [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]](3)): the squares commute. The diagonal arrows are $\iota_\mathbf{X}$, which go down one degree. Cartan's formula says that the vertical arrow out of $\Omega^k(M)$ is the sum of the two paths made of one $d$ and one $\iota_\mathbf{X}$: first $\iota_\mathbf{X}$ (the diagonal) and then the bottom $d$, plus first the top $d$ and then the next diagonal $\iota_\mathbf{X}$. There are different $d$'s and different $\iota$'s, in different degrees, all written the same way.

The proof uses one more property of the contraction, which Lecture 34 stated in the middle of the proof.

> [!theorem] Lemma §86.1: Contraction Is an Antiderivation
> For $\mathbf{X} \in \mathfrak{X}(M)$, $\alpha \in \Omega^k(M)$ and $\beta \in \Omega^l(M)$,
>
> $$
> \iota_\mathbf{X}(\alpha \wedge \beta) = (\iota_\mathbf{X}\alpha) \wedge \beta + (-1)^{|\alpha|}\, \alpha \wedge (\iota_\mathbf{X}\beta) .
> $$
>
> *Source: Lecture 34 · filled in*
>
> *Lee: Lemma 14.13(b)*

^lem-86-1

> [!proof]+ Proof
> *(The lecture stated this; the proof, a count of shuffles, is filled in.)* The identity is pointwise. Fix $p$, write $v = \mathbf{X}_p$, and let $\alpha \in \Lambda^k T_p^{\ast}M$, $\beta \in \Lambda^l T_p^{\ast}M$. If $k = 0$, $\alpha$ is a number $c$, $\alpha \wedge \beta = c\,\beta$ and $\iota_v\alpha = 0$, so both sides are $c\, \iota_v\beta$; the case $l = 0$ is the same with the roles exchanged. Let $k, l \ge 1$, let $v^2, \ldots, v^{k+l} \in T_pM$, and put $v^1 = v$. By Definition [[§77 The Wedge Product#^def-77-1|§77.1]],
>
> $$
> \big(\iota_v(\alpha \wedge \beta)\big)(v^2, \ldots, v^{k+l}) = \sum_{\sigma \in \mathrm{Sh}(k, l)} \operatorname{sgn}(\sigma)\, \alpha\big(v^{\sigma(1)}, \ldots, v^{\sigma(k)}\big)\, \beta\big(v^{\sigma(k+1)}, \ldots, v^{\sigma(k+l)}\big) .
> $$
>
> In a shuffle both blocks $\sigma(1) < \cdots < \sigma(k)$ and $\sigma(k+1) < \cdots < \sigma(k+l)$ increase, so the index $1$ is the first entry of one of them: $\sigma(1) = 1$ or $\sigma(k+1) = 1$.
>
> *Shuffles with $\sigma(1) = 1$.* The first factor is $\alpha(v, v^{\sigma(2)}, \ldots, v^{\sigma(k)}) = (\iota_v\alpha)(v^{\sigma(2)}, \ldots, v^{\sigma(k)})$. Deleting the entry $1$ leaves the list $\sigma(2), \ldots, \sigma(k);\ \sigma(k+1), \ldots, \sigma(k+l)$ of the indices $2, \ldots, k+l$, increasing in each block: a $(k-1, l)$-shuffle of these indices, and every such shuffle arises exactly once. The entry $1$, standing first, is in no inversion (Definition [[§11 Topological Groups and Classical Matrix Groups#^def-11-4|§11.4]]), so the sign does not change. So these terms add up to $\big((\iota_v\alpha) \wedge \beta\big)(v^2, \ldots, v^{k+l})$.
>
> *Shuffles with $\sigma(k+1) = 1$.* The second factor is
>
> $$
> \beta(v, v^{\sigma(k+2)}, \ldots, v^{\sigma(k+l)}) = (\iota_v\beta)(v^{\sigma(k+2)}, \ldots, v^{\sigma(k+l)}) .
> $$
>
> Deleting the entry $1$ leaves $\sigma(1), \ldots, \sigma(k);\ \sigma(k+2), \ldots, \sigma(k+l)$, a $(k, l-1)$-shuffle of the indices $2, \ldots, k+l$, and every such shuffle arises exactly once. The entry $1$ stands after the $k$ entries $\sigma(1), \ldots, \sigma(k)$, all larger than it, and before larger entries only: it is in exactly $k$ inversions, and the other inversions are those of the shorter list. So the sign changes by $(-1)^k$, and these terms add up to $(-1)^k \big(\alpha \wedge (\iota_v\beta)\big)(v^2, \ldots, v^{k+l})$.
>
> (Shuffles of the indices $2, \ldots, k+l$ correspond to shuffles of $1, \ldots, k+l-1$ by subtracting $1$, which preserves the order and the inversions; this is the relabeling $w^i = v^{i+1}$ of the vectors.)

^pf-86-1

*Uses:* [[§77 The Wedge Product#^def-77-1|Def. §77.1]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-4|Def. §11.4]]

For $k = 0$, $\alpha = f$, the formula reads $\iota_\mathbf{X}(f\beta) = f\, \iota_\mathbf{X}\beta$, consistent with $\iota_\mathbf{X} f = 0$ (Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]]) and with Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]].

> [!theorem] Theorem §86.2: Cartan's Magic Formula
> For $\mathbf{X} \in \mathfrak{X}(M)$ and $\alpha \in \Omega^k(M)$,
>
> $$
> \mathcal{L}_\mathbf{X}\alpha = d\big(\iota_\mathbf{X}\alpha\big) + \iota_\mathbf{X}\big(d\alpha\big) ,
> $$
>
> where $\iota_\mathbf{X}\alpha$ has degree $k - 1$ and $d\alpha$ has degree $k + 1$. In short, $\mathcal{L}_\mathbf{X} = d \circ \iota_\mathbf{X} + \iota_\mathbf{X} \circ d$ on $\Omega^k(M)$.
>
> *Lee: Theorem 14.35*

^thm-86-2

> [!remark]- Connections
> - The proof has the same format as the proof that the Lie derivative of a vector field is the bracket, through straightening coordinates: [[§72 Lie Derivatives#^thm-72-6|Thm. §72.6]], with [[§72 Lie Derivatives#^lem-72-5|Lem. §72.5]].
> - The contraction: [[§84 Contraction by Vector Fields#^def-84-1|Def. §84.1]]; the exterior derivative: [[§81 The Exterior Derivative#^thm-81-8|Thm. §81.8]].

The formula has several applications; the first is Corollary [[§86 Cartan's Magic Formula#^cor-86-4|§86.4]] below. In algebraic topology (MATH 592) an identity of this shape is called a *chain homotopy*: $\iota_\mathbf{X}$ is a chain homotopy between $\mathcal{L}_\mathbf{X}$ and the zero map. The proof below is different from Lee's (which uses induction on the degree, with the product rules); it has exactly the same format as the proof that the Lie derivative of a vector field is the bracket (Theorem [[§72 Lie Derivatives#^thm-72-6|§72.6]]), through the normal form of a non-vanishing field.

> [!proof]+ Proof
> *(Lecture 34; the details marked are filled in.)* Both sides are $k$-forms. Fix $p \in M$. *(Filled in.)* Both sides at $p$ depend only on $\alpha$ and $\mathbf{X}$ near $p$: the left side through the flow near $p$ for small $|t|$, the right side because $d$ and $\iota_\mathbf{X}$ are local (Corollary [[§81 The Exterior Derivative#^cor-81-7|§81.7]]; Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]] is pointwise).
>
> *1st: $\mathbf{X}_p \neq 0$.* Work locally near $p$, in coordinates $(x^1, \ldots, x^m)$ where $\mathbf{X} = \partial/\partial x^1$ (Lemma [[§72 Lie Derivatives#^lem-72-5|§72.5]]). Both sides are linear in $\alpha$ (Theorem [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]](1) in $\alpha$; $d$ and $\iota_\mathbf{X}$ are linear), so without loss of generality $\alpha = f_A\, dx^A$ is a monomial. The left-hand side was computed in Example [[§85 Lie Derivatives of Forms#^ex-85-1|§85.1]]:
>
> $$
> \mathcal{L}_\mathbf{X}\alpha = \frac{\partial f_A}{\partial x^1}\, dx^A .
> $$
>
> For the right-hand side there are two terms. Recall that $\iota_\mathbf{X}$ inserts $\mathbf{X}$ in the first slot, so it does nothing to the function $f_A$: $\iota_\mathbf{X}\alpha = f_A\, \iota_\mathbf{X}(dx^A)$. *(Filled in.)* The form $\iota_\mathbf{X}(dx^A) = \iota_{\partial/\partial x^1}(dx^A)$ has constant coefficients: by Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]] and Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], $(\iota_{\partial_1} dx^A)(v^1, \ldots, v^{k-1}) = \det$ of the $k \times k$ matrix whose first column is $\big(dx^{a_i}(\partial_1)\big)_i = (\delta^{a_i}_1)_i$; if $1 \notin A$ this column is zero, and if $1 \in A$ then $a_1 = 1$, the column is $e_1$, and expanding along it gives $dx^{a_2} \wedge \cdots \wedge dx^{a_k}$. Either way $d\big(\iota_\mathbf{X}(dx^A)\big) = 0$, and by the product rule (Theorem [[§81 The Exterior Derivative#^thm-81-8|§81.8]](2)),
>
> $$
> d\,\iota_\mathbf{X}\alpha = d\big(f_A\, \iota_\mathbf{X}(dx^A)\big) = df_A \wedge \iota_\mathbf{X}(dx^A) .
> $$
>
> The other term uses $d\alpha = df_A \wedge dx^A$ and Lemma [[§86 Cartan's Magic Formula#^lem-86-1|§86.1]], with $|df_A| = 1$:
>
> $$
> \iota_\mathbf{X}\, d\alpha = \iota_\mathbf{X}\big(df_A \wedge dx^A\big) = \big(\iota_\mathbf{X}\, df_A\big)\, dx^A - df_A \wedge \iota_\mathbf{X}(dx^A) .
> $$
>
> When the two are added, which is the right-hand side of Cartan's formula, the term $df_A \wedge \iota_\mathbf{X}(dx^A)$ cancels, so it never has to be computed. What remains is $(\iota_\mathbf{X}\, df_A)\, dx^A$, and since $\mathbf{X} = \partial/\partial x^1$,
>
> $$
> \iota_\mathbf{X}\, df_A = df_A\Big( \frac{\partial}{\partial x^1} \Big) = \sum_{j=1}^m \frac{\partial f_A}{\partial x^j}\, dx^j\Big( \frac{\partial}{\partial x^1} \Big) = \sum_{j=1}^m \frac{\partial f_A}{\partial x^j}\, \delta^j_1 = \frac{\partial f_A}{\partial x^1} .
> $$
>
> So the right-hand side is $\frac{\partial f_A}{\partial x^1}\, dx^A$, the left-hand side. This proves the formula on a neighbourhood of every point where $\mathbf{X}$ does not vanish.
>
> *2nd: $p \in M \setminus \operatorname{supp}\mathbf{X}$*, where $\operatorname{supp}\mathbf{X} = \overline{\{q \in M : \mathbf{X}_q \neq 0\}}$, as for functions (Definition [[§56 Vector Fields#^def-56-10|§56.10]]). Both sides are zero at $p$. *(Filled in.)* $\mathbf{X}$ vanishes on a neighbourhood $W$ of $p$, so the constant curves are its integral curves there, $\varphi_t = \mathrm{id}$ on $W$, $\alpha_p(t) = \alpha_p$ and $(\mathcal{L}_\mathbf{X}\alpha)_p = 0$; and $\iota_\mathbf{X}\alpha$ and $\iota_\mathbf{X}\,d\alpha$ vanish on $W$, so $d(\iota_\mathbf{X}\alpha)$ vanishes at $p$ as well.
>
> *The remaining points: $\mathbf{X}_p = 0$ and $p \in \operatorname{supp}\mathbf{X}$*, for instance $p$ on the boundary of the support. The formula follows by continuity. *(Filled in.)* Every neighbourhood of $p$ contains points $q$ with $\mathbf{X}_q \neq 0$, where the formula holds by the first case; both sides are smooth, in particular continuous, $k$-forms (Lemma [[§85 Lie Derivatives of Forms#^lem-85-3|§85.3]]), so in a chart at $p$ their components are continuous functions that agree at points accumulating at $p$, hence at $p$. This step, written out, is Lemma [[§85 Lie Derivatives of Forms#^lem-85-5|§85.5]], applied to the two sides of the formula.

^pf-86-2

*Uses:* [[§81 The Exterior Derivative#^cor-81-7|§81.7]], [[§84 Contraction by Vector Fields#^def-84-1|Def. §84.1]], [[§72 Lie Derivatives#^lem-72-5|§72.5]], [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]], [[§85 Lie Derivatives of Forms#^ex-85-1|Ex. §85.1]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§81 The Exterior Derivative#^thm-81-8|§81.8]], [[§86 Cartan's Magic Formula#^lem-86-1|§86.1]], [[§56 Vector Fields#^def-56-10|Def. §56.10]], [[§85 Lie Derivatives of Forms#^lem-85-3|§85.3]], [[§85 Lie Derivatives of Forms#^lem-85-5|§85.5]]

**Transcription notes (Lecture 34).** In the handwritten notes the first term appears as $d\,\iota_\mathbf{X}\alpha = df_A \wedge d\,\iota_\mathbf{X}(dx^A)$ and the second as $\iota_\mathbf{X} d\alpha = (\iota_\mathbf{X} df_A) \wedge dx^A - df_A \wedge d\big(\iota_\mathbf{X}(dx^A)\big)$; in both places the term is $df_A \wedge \iota_\mathbf{X}(dx^A)$, with no second $d$, as said in the lecture, and it cancels. In the second case the lecture first said the complement of the support of $\alpha$, and corrected it to the support of $\mathbf{X}$. The board's last case, “$p \in \partial\operatorname{supp}(\mathbf{X})$”, should include all zeros of $\mathbf{X}$ in its support, not only the boundary points: the three cases must cover $M$, and the continuity argument applies to all of them.

![[m591-81-4.svg]]

*(Not from lecture; figure added.)* The three kinds of points in the proof of Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]: at $p_1$, $\mathbf{X}_{p_1} \neq 0$ and there are straightening coordinates; $p_2 \notin \operatorname{supp}\mathbf{X}$, where both sides are $0$; at $p_3$, $\mathbf{X}_{p_3} = 0$ but $p_3$ is a limit of points of the first kind. The points of the third kind include the boundary of the support, and also zeros of $\mathbf{X}$ inside the support (such as the origin for $x\,\partial/\partial x$ on $\mathbb{R}$).

> [!theorem] Corollary §86.3: The Lie Derivative Is Linear in the Field
> Let $\alpha \in \Omega^k(M)$.
>
> 1. $\mathcal{L}_{\mathbf{X} + c\mathbf{Y}}\alpha = \mathcal{L}_\mathbf{X}\alpha + c\,\mathcal{L}_\mathbf{Y}\alpha$ for $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$ and $c \in \mathbb{R}$.
> 2. $d\,\mathcal{L}_\mathbf{X}\alpha = d\,\iota_\mathbf{X}\, d\alpha = \mathcal{L}_\mathbf{X}\, d\alpha$: Cartan's formula gives Theorem [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]](3) again.
>
> *Source: Lecture 34 · proof filled in*
>
> *Lee: Corollary 14.36*

^cor-86-3

> [!proof]+ Proof
> *(Not from lecture; filled in. Lecture 34 stated (1) together with Theorem [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]](1).)* (1) The right-hand side of Cartan's formula is linear in $\mathbf{X}$, because $\iota_{\mathbf{X} + c\mathbf{Y}} = \iota_\mathbf{X} + c\,\iota_\mathbf{Y}$ (Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]]) and $d$ is linear. (2) $d \circ d = 0$ kills one term on each side: $d\,\mathcal{L}_\mathbf{X} = d\,d\,\iota_\mathbf{X} + d\,\iota_\mathbf{X}\, d = d\,\iota_\mathbf{X}\, d$ and $\mathcal{L}_\mathbf{X}\, d = d\,\iota_\mathbf{X}\, d + \iota_\mathbf{X}\, d\, d = d\,\iota_\mathbf{X}\, d$. The proof of Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]] used only linearity in $\alpha$ from Theorem [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]], so there is no circularity.

^pf-86-3

*Uses:* [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]], [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]], [[§85 Lie Derivatives of Forms#^thm-85-6|§85.6]]

The first application concerns the maps induced on de Rham cohomology (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]).

> [!theorem] Corollary §86.4: A Flow Acts Trivially on Cohomology
> Suppose $\mathbf{X}$ is complete, with flow $\varphi$. Fix $t \in \mathbb{R}$ and $k$. Then the map
>
> $$
> \varphi_t^{\ast} : H^k(M) \longrightarrow H^k(M)
> $$
>
> induced by the time-$t$ map $\varphi_t : M \to M$ (Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]) is the identity.
>
> *Source: Lecture 34 · filled in*
>
> *Lee: Ch. 17, Homotopy Invariance*

^cor-86-4

> [!remark]- Connections
> - Diffeomorphisms induce isomorphisms on cohomology: [[§82 De Rham Cohomology#^prop-82-2|Prop. §82.2]]; the corollary says more for the time-$t$ map of a complete field, which is homotopic to the identity through the $\varphi_s$.
> - A complete field: [[§70 Complete Vector Fields|§70]].

> [!proof]+ Proof
> *(Lecture 34 stated this and announced the proof, by Cartan's formula and an integral involving $\iota_\mathbf{X}$, for the next lecture. Lecture 35 proved the general statement, Theorem [[§88 Homotopy Invariance of De Rham Cohomology#^thm-88-5|§88.5]], in that way; the deduction from it is filled in.)* Since $\mathbf{X}$ is complete, its flow $\varphi : \mathbb{R} \times M \to M$ is smooth (Theorem [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]]). Let
>
> $$
> \Phi : M \times \mathbb{R} \to M , \qquad \Phi(p, s) = \varphi_{st}(p) ,
> $$
>
> the composite of the smooth map $(p, s) \mapsto (st, p)$ with $\varphi$. Then $\Phi(p, 0) = \varphi_0(p) = p$ and $\Phi(p, 1) = \varphi_t(p)$, so the restriction of $\Phi$ to $M \times [0, 1]$ is a homotopy from $\mathrm{id}_M$ to $\varphi_t$ (Definition [[§88 Homotopy Invariance of De Rham Cohomology#^def-88-2|§88.2]]). By Theorem [[§88 Homotopy Invariance of De Rham Cohomology#^thm-88-5|§88.5]], $\varphi_t^{\ast} = (\mathrm{id}_M)^{\ast}$ on $H^k(M)$, and $(\mathrm{id}_M)^{\ast}$ is the identity.

^pf-86-4

*Uses:* [[§88 Homotopy Invariance of De Rham Cohomology#^thm-88-5|§88.5]], [[§69 Maximal Integral Curves and Flows#^thm-69-4|§69.4]], [[§88 Homotopy Invariance of De Rham Cohomology#^def-88-2|Def. §88.2]]

*What this is saying.* Not just that $\varphi_t^{\ast}$ is invertible on cohomology (which holds for any diffeomorphism), but that it is the identity. If $\alpha \in \Omega^k(M)$ with $d\alpha = 0$, so that $[\alpha] \in H^k(M)$, then there exists $\eta \in \Omega^{k-1}(M)$ such that

$$
\varphi_t^{\ast}\alpha - \alpha = d\eta \qquad \Longleftrightarrow \qquad [\varphi_t^{\ast}\alpha] = [\alpha] .
$$

At the level of forms, $\varphi_t^{\ast}\alpha - \alpha$ is exact, so its class is zero. Any $(k-1)$-form $\eta$ with this property will do, and the proof has to produce one. This is the beginning of the homotopy invariance property of de Rham cohomology: the time-$t$ map depends smoothly on $t$, and as $t$ changes back to $0$ it is deformed continuously, through the maps $\varphi_s$, to $\varphi_0 = \mathrm{id}_M$, which induces the identity on cohomology (in fact on forms). Because $\varphi_t$ can be connected smoothly to the identity, it also induces the identity in cohomology.

## Assignment 10, Problem 1: Volume Forms and the Divergence

*From Assignment 10, Problem 1 (submitted). A nowhere-vanishing top-degree form can be brought to the form $dx^1 \wedge \cdots \wedge dx^m$ by a choice of coordinates; with respect to such a form every vector field has a divergence, defined by the Lie derivative, and in those coordinates it is given by the usual formula. Steps of the submitted solution that are general statements are stated as lemmas.*

> [!definition] Definition §86.1: Volume Form
> A **volume form** on a manifold $M$ of dimension $m$ is a top-degree form $\nu \in \Omega^m(M)$ that does not vanish at any point.
>
> *Source: Assignment 10, Problem 1*

^def-86-1

The form $\mathrm{dvol}$ of an open subset of $\mathbb{R}^m$ (Definition [[§85 Lie Derivatives of Forms#^def-85-4|§85.4]]) is a volume form. Two facts used in both parts of the problem come first.

> [!theorem] Lemma §86.5: Top-Degree Forms Are Multiples of a Volume Form
> Let $M$ be a manifold of dimension $m$ and $\nu \in \Omega^m(M)$ with $\nu_p \neq 0$ for every $p$. For every $\omega \in \Omega^m(M)$ there is exactly one function $f : M \to \mathbb{R}$ with $\omega = f\, \nu$, and $f$ is smooth.
>
> *Source: Assignment 10, Problem 1(b) · filled in*

^lem-86-5

> [!proof]+ Proof
> *(The existence and uniqueness at each point are from the submitted solution; the smoothness is filled in.)* For each $p$, the space $\Lambda^m T_p^{\ast}M$ has dimension $\binom{m}{m} = 1$ (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]), and $\nu_p \neq 0$ is a basis of it. So $\omega_p = f(p)\, \nu_p$ for exactly one number $f(p)$. In a chart $(U, (x^i))$, $\omega = a\, dx^1 \wedge \cdots \wedge dx^m$ and $\nu = b\, dx^1 \wedge \cdots \wedge dx^m$ with $a, b \in C^\infty(U)$ (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]) and $b$ nowhere zero, so $f = a/b$ on $U$, which is smooth.

^pf-86-5

*Uses:* [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]]

> [!theorem] Corollary §86.6: The Lie Derivative of a Closed Form
> Let $\mathbf{X} \in \mathfrak{X}(M)$ and $\alpha \in \Omega^k(M)$ with $d\alpha = 0$. Then
>
> $$
> \mathcal{L}_\mathbf{X}\alpha = d\big(\iota_\mathbf{X}\alpha\big) .
> $$
>
> In particular this holds for every top-degree form $\alpha$.
>
> *Source: Assignment 10, Problem 1(b) · Assignment 10, Problem 3(a)*

^cor-86-6

> [!proof]+ Proof
> *(A step of both submitted solutions.)* By Cartan's formula (Theorem [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]]), $\mathcal{L}_\mathbf{X}\alpha = d(\iota_\mathbf{X}\alpha) + \iota_\mathbf{X}(d\alpha)$, and $\iota_\mathbf{X}(0) = 0$. A top-degree form is closed, because $d\alpha$ is a form of degree $m + 1$ on an $m$-manifold, hence zero (Corollary [[§80 Differential Forms on Manifolds#^cor-80-4|§80.4]]).

^pf-86-6

*Uses:* [[§86 Cartan's Magic Formula#^thm-86-2|§86.2]], [[§80 Differential Forms on Manifolds#^cor-80-4|§80.4]]

*Part (a): coordinates adapted to a volume form.* The assignment's hint is to start with any coordinates $(y^1, \ldots, y^m)$, write $\nu = f\, dy^1 \wedge \cdots \wedge dy^m$, and take for $x^1$ a partial antiderivative of $f$ with respect to $y^1$.

> [!theorem] Lemma §86.7: Partial Antiderivatives Are Smooth
> Let $B = I_1 \times \cdots \times I_m \subseteq \mathbb{R}^m$ be a product of open intervals, $F \in C^\infty(B)$ and $a \in I_1$. Then
>
> $$
> G(t) = \int_{a}^{t^1} F(s, t^2, \ldots, t^m)\, ds \qquad (t = (t^1, \ldots, t^m) \in B)
> $$
>
> is a smooth function on $B$, and $\partial G/\partial t^1 = F$.
>
> *Source: Assignment 10, Problem 1(a) · submitted solution*
>
> *Lee: Theorem C.14 (differentiation under an integral sign)*

^lem-86-7

> [!proof]+ Proof
> The integral is an ordinary integral in the single variable $s$, with $t^2, \ldots, t^m$ fixed; since $B$ is a box, the segment from $(a, t^2, \ldots, t^m)$ to $t$ lies in $B$, so the integrand is defined along it. For fixed $t^2, \ldots, t^m$ the integrand is continuous in $s$, so $\partial G/\partial t^1 = F$ by the fundamental theorem of calculus. For the smoothness, substitute $s = a + u\,(t^1 - a)$, $u \in [0, 1]$:
>
> $$
> G(t) = (t^1 - a) \int_0^1 F\big(a + u\,(t^1 - a), t^2, \ldots, t^m\big)\, du .
> $$
>
> The integrand is a smooth function of $(t, u) \in B \times [0, 1]$, so by differentiation under the integral sign (Lee, Theorem C.14), applied repeatedly, the integral is a smooth function of $t$.

^pf-86-7

> [!theorem] Proposition §86.8: Coordinates Adapted to a Volume Form
> Let $\nu$ be a volume form on $M$ and $p \in M$. Then there is a chart $(V, (x^1, \ldots, x^m))$ of $M$ with $p \in V$ such that
>
> $$
> \nu = dx^1 \wedge \cdots \wedge dx^m \qquad \text{on } V .
> $$
>
> *Source: Assignment 10, Problem 1(a) · submitted solution*

^prop-86-8

> [!proof]+ Proof
> *$\nu$ in a chart.* Let $(U, y = (y^1, \ldots, y^m))$ be a chart with $p \in U$. By Lemma [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]], applied on $U$ to the volume form $dy^1 \wedge \cdots \wedge dy^m$,
>
> $$
> \nu = f\; dy^1 \wedge \cdots \wedge dy^m \quad \text{on } U , \qquad f = \nu\Big(\frac{\partial}{\partial y^1}, \ldots, \frac{\partial}{\partial y^m}\Big) ,
> $$
>
> with $f$ smooth, and nowhere zero because $\nu$ is a volume form. Let $a = y(p)$. Shrinking $U$, we may assume that $y(U)$ is an open box $B = (a^1 - \delta, a^1 + \delta) \times \cdots \times (a^m - \delta, a^m + \delta)$. Write $F = f \circ y^{-1} : B \to \mathbb{R}$.
>
> *The new functions.* Let $X^1 \in C^\infty(B)$ be the partial antiderivative of $F$ of Lemma [[§86 Cartan's Magic Formula#^lem-86-7|§86.7]], starting at $a^1$: $X^1(t) = \int_{a^1}^{t^1} F(s, t^2, \ldots, t^m)\, ds$, with $\partial X^1/\partial t^1 = F$. Set
>
> $$
> x^1 = X^1 \circ y , \qquad x^i = y^i \quad (i = 2, \ldots, m) .
> $$
>
> The coordinate partial derivative of a function $g$ on $U$ is the ordinary partial derivative of its coordinate representation $g \circ y^{-1}$, and $x^1 \circ y^{-1} = X^1$, so for $q \in U$
>
> $$
> \frac{\partial x^1}{\partial y^1}(q) = \frac{\partial X^1}{\partial t^1}\big(y(q)\big) = F\big(y(q)\big) = f(q) .
> $$
>
> *$(x^1, \ldots, x^m)$ is a chart near $p$.* Let $\Phi : B \to \mathbb{R}^m$, $\Phi(t) = \big(X^1(t), t^2, \ldots, t^m\big)$, so that $(x^1, \ldots, x^m) = \Phi \circ y$ on $U$. Its Jacobian matrix is
>
> $$
> \Phi'(t) = \begin{pmatrix} F(t) & \ast & \cdots & \ast \\ 0 & 1 & & 0 \\ \vdots & & \ddots & \\ 0 & 0 & & 1 \end{pmatrix} ,
> $$
>
> where the entries $\ast = \partial X^1/\partial t^j$, $j \ge 2$, are not needed. It is upper triangular, so $\det \Phi'(a) = F(a) = f(p) \neq 0$. By the inverse function theorem (Theorem [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]]) there is an open set $B_0 \subseteq B$ containing $a$ such that $\Phi(B_0)$ is open and $\Phi|_{B_0} : B_0 \to \Phi(B_0)$ is a diffeomorphism. Let $V = y^{-1}(B_0)$ and $x = \Phi \circ y|_V$. Then $x$ is a homeomorphism of $V$ onto the open set $\Phi(B_0)$, and the transition maps $x \circ y^{-1} = \Phi|_{B_0}$ and $y \circ x^{-1} = (\Phi|_{B_0})^{-1}$ are smooth. Hence $(V, x)$ is a smooth chart of $M$ with $p \in V$.
>
> *$\nu$ in the new chart.* On $V$, by the coordinate formula for the differential of a function (Lemma [[§33 Covectors in Coordinates#^lem-33-1|§33.1]]),
>
> $$
> dx^1 = \sum_{j=1}^m \frac{\partial x^1}{\partial y^j}\, dy^j , \qquad dx^i = dy^i \quad (i = 2, \ldots, m) .
> $$
>
> Hence, by the multilinearity of the wedge product,
>
> $$
> dx^1 \wedge dx^2 \wedge \cdots \wedge dx^m = \sum_{j=1}^m \frac{\partial x^1}{\partial y^j}\; dy^j \wedge dy^2 \wedge \cdots \wedge dy^m .
> $$
>
> For $j \ge 2$ the term contains $dy^j$ twice and vanishes. Only $j = 1$ remains, and since $\partial x^1/\partial y^1 = f$,
>
> $$
> dx^1 \wedge \cdots \wedge dx^m = f\, dy^1 \wedge \cdots \wedge dy^m = \nu \qquad \text{on } V .
> $$

^pf-86-8

*Uses:* [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]], [[§86 Cartan's Magic Formula#^lem-86-7|§86.7]], [[§35 Local Diffeomorphisms#^thm-35-1|§35.1]], [[§33 Covectors in Coordinates#^lem-33-1|§33.1]]

![[m591-86-1.svg]]

*(Not from the assignment; figure added.)* Proposition [[§86 Cartan's Magic Formula#^prop-86-8|§86.8]] for $m = 2$. Only the first coordinate changes: the vertical grid lines $y^1 = \text{const}$ are respaced so that the $x$-width of a cell is its $\nu$-volume per unit height. The two orange cells have the same size in the coordinates $y$ and different $\nu$-volumes; in the coordinates $x$ their areas are their $\nu$-volumes.

*Part (b): the divergence.*

> [!definition] Definition §86.2: Divergence with Respect to a Volume Form
> Let $\nu$ be a volume form on $M$ and $\mathbf{X} \in \mathfrak{X}(M)$. The **divergence** of $\mathbf{X}$ with respect to $\nu$ is the function $\operatorname{div}(\mathbf{X}) : M \to \mathbb{R}$ such that
>
> $$
> \mathcal{L}_\mathbf{X}\,\nu = \operatorname{div}(\mathbf{X})\; \nu .
> $$
>
> By Lemma [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]], applied to the $m$-form $\omega = \mathcal{L}_\mathbf{X}\nu$, there is exactly one such function, and it is smooth.
>
> *Source: Assignment 10, Problem 1(b)*

^def-86-2

> [!remark]- Connections
> - The divergence of Calculus III on open subsets of $\mathbb{R}^m$, and the first proof that $\mathcal{L}_\mathbf{X}\,\mathrm{dvol} = (\operatorname{div}\mathbf{X})\,\mathrm{dvol}$: [[§85 Lie Derivatives of Forms#^def-85-3|Def. §85.3]], [[§85 Lie Derivatives of Forms#^prop-85-8|Prop. §85.8]].
> - A volume form is the same thing as an orientation form for the orientation it determines: [[§91 Orientation Forms#^prop-91-2|Prop. §91.2]].

For $\nu = \mathrm{dvol}$ on an open subset of $\mathbb{R}^m$ this is the divergence of Definition [[§85 Lie Derivatives of Forms#^def-85-3|§85.3]], by Proposition [[§85 Lie Derivatives of Forms#^prop-85-8|§85.8]]; Proposition [[§86 Cartan's Magic Formula#^prop-86-10|§86.10]] below proves the same on every manifold, in adapted coordinates.

> [!theorem] Lemma §86.9: Contracting a Field into a Coordinate Volume Form
> Let $(V, (x^1, \ldots, x^m))$ be a chart and $h_1, \ldots, h_m \in C^\infty(V)$.
>
> 1. For $i = 1, \ldots, m$,
>
> $$
> \iota_{\partial/\partial x^i}\big(dx^1 \wedge \cdots \wedge dx^m\big) = (-1)^{i-1}\, dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m .
> $$
>
> 2. For $\mathbf{X} = \sum_i h_i\, \partial/\partial x^i$,
>
> $$
> \iota_\mathbf{X}\big(dx^1 \wedge \cdots \wedge dx^m\big) = \sum_{i=1}^m (-1)^{i-1} h_i\; dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m ,
> $$
>
> 3. and the exterior derivative of this $(m-1)$-form is
>
> $$
> d\Big( \sum_{i=1}^m (-1)^{i-1} h_i\; dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m \Big) = \Big( \sum_{i=1}^m \frac{\partial h_i}{\partial x^i} \Big)\, dx^1 \wedge \cdots \wedge dx^m .
> $$
>
> *Source: Assignment 10, Problem 1(b) · submitted solution*

^lem-86-9

> [!proof]+ Proof
> (1) Let $q \in V$, $v_2, \ldots, v_m \in T_qM$ and $\partial_i = \partial/\partial x^i|_q$. By the determinant formula for wedge products of one-forms (Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]),
>
> $$
> \big(dx^1 \wedge \cdots \wedge dx^m\big)\big(\partial_i, v_2, \ldots, v_m\big) = \det\begin{pmatrix} dx^1(\partial_i) & dx^1(v_2) & \cdots & dx^1(v_m) \\ \vdots & \vdots & & \vdots \\ dx^m(\partial_i) & dx^m(v_2) & \cdots & dx^m(v_m) \end{pmatrix} .
> $$
>
> The first column has entries $dx^k(\partial_i) = \delta^k_i$. Expanding along it, only the entry $1$ in row $i$ contributes, with cofactor sign $(-1)^{i+1}$, and the remaining minor is, again by Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], $\big(dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m\big)(v_2, \ldots, v_m)$.
>
> (2) The contraction is $C^\infty$-linear in the field (Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]]), so this follows from (1).
>
> (3) By the coordinate formula for $d$ (Corollary [[§81 The Exterior Derivative#^cor-81-7|§81.7]]) and $dh_i = \sum_j \frac{\partial h_i}{\partial x^j}\, dx^j$, the left-hand side is
>
> $$
> \sum_{i=1}^m (-1)^{i-1} \sum_{j=1}^m \frac{\partial h_i}{\partial x^j}\; dx^j \wedge dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m .
> $$
>
> For $j \neq i$, $dx^j$ appears twice and the term vanishes. For $j = i$, moving $dx^i$ past the $i - 1$ factors $dx^1, \ldots, dx^{i-1}$ into its place costs a sign $(-1)^{i-1}$, and $(-1)^{i-1}(-1)^{i-1} = 1$.

^pf-86-9

*Uses:* [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]], [[§81 The Exterior Derivative#^cor-81-7|§81.7]]

Part (3) is the formula that Lecture 37 uses for Stokes' theorem (Lemma [[§93 Integration on Top-Degree Cohomology#^lem-93-2|§93.2]]).

> [!theorem] Proposition §86.10: The Divergence in Adapted Coordinates
> Let $\nu$ be a volume form on $M$ and $(V, (x^1, \ldots, x^m))$ a chart with $\nu = dx^1 \wedge \cdots \wedge dx^m$ on $V$ (Proposition [[§86 Cartan's Magic Formula#^prop-86-8|§86.8]]). If $\mathbf{X} = \sum_{i=1}^m f^i\, \partial/\partial x^i$ on $V$, then
>
> $$
> \operatorname{div}(\mathbf{X}) = \sum_{i=1}^m \frac{\partial f^i}{\partial x^i} \qquad \text{on } V ,
> $$
>
> the usual formula.
>
> *Source: Assignment 10, Problem 1(b) · submitted solution*

^prop-86-10

> [!proof]+ Proof
> By Corollary [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]], $\mathcal{L}_\mathbf{X}\nu = d(\iota_\mathbf{X}\nu)$. Both sides of the defining identity are evaluated pointwise, so it suffices to compute on $V$. By Lemma [[§86 Cartan's Magic Formula#^lem-86-9|§86.9]](2) and (3), with $h_i = f^i$,
>
> $$
> \mathcal{L}_\mathbf{X}\nu = d\Big( \sum_{i=1}^m (-1)^{i-1} f^i\, dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m \Big) = \Big( \sum_{i=1}^m \frac{\partial f^i}{\partial x^i} \Big)\, \nu \qquad \text{on } V .
> $$
>
> By the uniqueness of the factor in front of $\nu$ (Lemma [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]]), $\operatorname{div}(\mathbf{X}) = \sum_i \partial f^i/\partial x^i$ on $V$.

^pf-86-10

*Uses:* [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]], [[§86 Cartan's Magic Formula#^lem-86-9|§86.9]], [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]]

The assignment notes that this also proves the smoothness of $\operatorname{div}(\mathbf{X})$, since adapted charts exist around every point; Lemma [[§86 Cartan's Magic Formula#^lem-86-5|§86.5]] gives it directly.

> [!theorem] Corollary §86.11: The Divergence in Arbitrary Coordinates
> Let $\nu$ be a volume form on $M$, and $(U, (y^1, \ldots, y^m))$ any chart, with $\nu = \rho\; dy^1 \wedge \cdots \wedge dy^m$ on $U$. If $\mathbf{X} = \sum_i g^i\, \partial/\partial y^i$ on $U$, then
>
> $$
> \operatorname{div}(\mathbf{X}) = \frac{1}{\rho} \sum_{i=1}^m \frac{\partial (\rho\, g^i)}{\partial y^i} \qquad \text{on } U .
> $$
>
> *Source: not from the assignment*

^cor-86-11

> [!proof]+ Proof
> $\iota_\mathbf{X}\nu = \rho\; \iota_\mathbf{X}(dy^1 \wedge \cdots \wedge dy^m)$, so by Lemma [[§86 Cartan's Magic Formula#^lem-86-9|§86.9]](2) and (3), with $h_i = \rho\, g^i$, and Corollary [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]],
>
> $$
> \mathcal{L}_\mathbf{X}\nu = d(\iota_\mathbf{X}\nu) = \Big( \sum_{i=1}^m \frac{\partial (\rho\, g^i)}{\partial y^i} \Big)\, dy^1 \wedge \cdots \wedge dy^m = \frac{1}{\rho} \Big( \sum_{i=1}^m \frac{\partial (\rho\, g^i)}{\partial y^i} \Big)\, \nu .
> $$

^pf-86-11

*Uses:* [[§86 Cartan's Magic Formula#^lem-86-9|§86.9]], [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]]

For example, for $\nu = dx \wedge dy = r\, dr \wedge d\vartheta$ in polar coordinates, $\rho = r$, and a field $g^r\, \partial/\partial r + g^\vartheta\, \partial/\partial \vartheta$ has divergence $\frac{1}{r}\frac{\partial (r g^r)}{\partial r} + \frac{\partial g^\vartheta}{\partial \vartheta}$.

## Assignment 10, Problem 2: The Lie Derivative and the Contraction

*From Assignment 10, Problem 2 (submitted; Exercise 20.8 in Tu). The Lie derivative along $\mathbf{X}$ and the contraction by $\mathbf{Y}$ do not commute; their commutator is the contraction by the bracket. The submitted solution uses the formula for the Lie derivative of a form evaluated on vector fields, quoted from Tu; it is stated and proved first.*

> [!theorem] Lemma §86.12: The Lie Derivative of a Form Evaluated on Vector Fields
> Let $\mathbf{X} \in \mathfrak{X}(M)$, $\eta \in \Omega^\ell(M)$ with $\ell \ge 1$, and $\mathbf{W}_1, \ldots, \mathbf{W}_\ell \in \mathfrak{X}(M)$. Then
>
> $$
> (\mathcal{L}_\mathbf{X}\eta)(\mathbf{W}_1, \ldots, \mathbf{W}_\ell) = \mathbf{X}\big(\eta(\mathbf{W}_1, \ldots, \mathbf{W}_\ell)\big) - \sum_{i=1}^{\ell} \eta\big(\mathbf{W}_1, \ldots, [\mathbf{X}, \mathbf{W}_i], \ldots, \mathbf{W}_\ell\big) .
> $$
>
> *Source: not from the assignment · filled in*
>
> *Lee: Corollary 12.33*

^lem-86-12

> [!proof]+ Proof
> *(The submitted solution quotes this from Tu, Theorem 20.12.)* Fix $p \in M$, and let $\varphi$ be the flow of $\mathbf{X}$. For $|t|$ small put
>
> $$
> \eta_p(t) = (\varphi_t^{\ast}\eta)_p \in \Lambda^\ell T_p^{\ast}M , \qquad w_i(t) = d(\varphi_{-t})_{\varphi_t(p)}\big( (\mathbf{W}_i)_{\varphi_t(p)} \big) \in T_pM .
> $$
>
> These are smooth curves in fixed vector spaces, with $\eta_p(0) = \eta_p$, $w_i(0) = (\mathbf{W}_i)_p$, and derivatives at $t = 0$
>
> $$
> \eta_p'(0) = (\mathcal{L}_\mathbf{X}\eta)_p , \qquad w_i'(0) = (\mathcal{L}_\mathbf{X}\mathbf{W}_i)_p = [\mathbf{X}, \mathbf{W}_i]_p
> $$
>
> (Definition [[§85 Lie Derivatives of Forms#^def-85-2|§85.2]]; Definition [[§72 Lie Derivatives#^def-72-2|§72.2]], Lemma [[§72 Lie Derivatives#^lem-72-4|§72.4]] and Theorem [[§72 Lie Derivatives#^thm-72-6|§72.6]]).
>
> *One function, written in two ways.* Let $g = \eta(\mathbf{W}_1, \ldots, \mathbf{W}_\ell) \in C^\infty(M)$. Since $\varphi_t \circ \varphi_{-t}$ is the identity near $\varphi_t(p)$, $d(\varphi_t)_p\, w_i(t) = (\mathbf{W}_i)_{\varphi_t(p)}$. So by the definition of the pullback,
>
> $$
> \eta_p(t)\big(w_1(t), \ldots, w_\ell(t)\big) = \eta_{\varphi_t(p)}\big( d(\varphi_t)_p w_1(t), \ldots, d(\varphi_t)_p w_\ell(t) \big) = g\big(\varphi_t(p)\big) .
> $$
>
> *Differentiate at $t = 0$.* The right-hand side has derivative $\mathbf{X}_p g$, because $t \mapsto \varphi_t(p)$ is the integral curve of $\mathbf{X}$ through $p$. The left-hand side is the full contraction $\iota_{w_\ell(t)} \cdots \iota_{w_1(t)}\, \eta_p(t)$. Each contraction $(\beta, v) \mapsto \iota_v\beta$ is a bilinear map $\Lambda^j T_p^{\ast}M \times T_pM \to \Lambda^{j-1} T_p^{\ast}M$, so the product rule for bilinear maps (Lemma [[§85 Lie Derivatives of Forms#^lem-85-2|§85.2]](3)), applied $\ell$ times, gives
>
> $$
> \frac{d}{dt}\Big|_{t=0} \eta_p(t)\big(w_1(t), \ldots, w_\ell(t)\big) = \eta_p'(0)\big(w_1(0), \ldots, w_\ell(0)\big) + \sum_{i=1}^\ell \eta_p\big(w_1(0), \ldots, w_i'(0), \ldots, w_\ell(0)\big) .
> $$
>
> Inserting the derivatives,
>
> $$
> \mathbf{X}_p g = (\mathcal{L}_\mathbf{X}\eta)_p\big((\mathbf{W}_1)_p, \ldots, (\mathbf{W}_\ell)_p\big) + \sum_{i=1}^\ell \eta_p\big((\mathbf{W}_1)_p, \ldots, [\mathbf{X}, \mathbf{W}_i]_p, \ldots, (\mathbf{W}_\ell)_p\big) ,
> $$
>
> which is the statement at $p$.

^pf-86-12

*Uses:* [[§85 Lie Derivatives of Forms#^def-85-2|Def. §85.2]], [[§72 Lie Derivatives#^def-72-2|Def. §72.2]], [[§72 Lie Derivatives#^lem-72-4|§72.4]], [[§72 Lie Derivatives#^thm-72-6|§72.6]], [[§85 Lie Derivatives of Forms#^lem-85-2|§85.2]]

> [!theorem] Proposition §86.13: The Commutator of the Lie Derivative and the Contraction
> For $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$,
>
> $$
> \mathcal{L}_\mathbf{X} \circ \iota_\mathbf{Y} - \iota_\mathbf{Y} \circ \mathcal{L}_\mathbf{X} = \iota_{[\mathbf{X}, \mathbf{Y}]}
> $$
>
> as operators on forms.
>
> *Source: Assignment 10, Problem 2 · submitted solution*

^prop-86-13

> [!proof]+ Proof
> *Degree $0$.* For a function $g$, $\iota_\mathbf{Y} g = 0$ and $\iota_{[\mathbf{X}, \mathbf{Y}]} g = 0$ by definition, and $\mathcal{L}_\mathbf{X} g = \mathbf{X}g$ is again a function, so $\iota_\mathbf{Y}\mathcal{L}_\mathbf{X} g = 0$. Both sides vanish on $\Omega^0(M)$. Let $\omega \in \Omega^k(M)$ with $k \ge 1$.
>
> *Strategy.* Both sides are $(k-1)$-forms, and a form is determined by its values on vector fields (Proposition [[§84 Contraction by Vector Fields#^prop-84-3|§84.3]]). So it suffices to show, for all $\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1} \in \mathfrak{X}(M)$,
>
> $$
> \big(\mathcal{L}_\mathbf{X}\iota_\mathbf{Y}\omega\big)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) - \big(\iota_\mathbf{Y}\mathcal{L}_\mathbf{X}\omega\big)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) = \big(\iota_{[\mathbf{X}, \mathbf{Y}]}\,\omega\big)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) .
> $$
>
> Each term on the left is computed with Lemma [[§86 Cartan's Magic Formula#^lem-86-12|§86.12]]. (For $k = 1$ there are no fields $\mathbf{Z}_i$; the forms are functions, and the lemma is replaced by $\mathcal{L}_\mathbf{X} g = \mathbf{X}g$ where it would be applied to a function.)
>
> *The term $\iota_\mathbf{Y}\mathcal{L}_\mathbf{X}\omega$.* By the definition of $\iota_\mathbf{Y}$, $(\iota_\mathbf{Y}\mathcal{L}_\mathbf{X}\omega)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) = (\mathcal{L}_\mathbf{X}\omega)(\mathbf{Y}, \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})$. By the lemma with $\eta = \omega$ and the fields $(\mathbf{Y}, \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})$, writing the bracket in the first slot separately,
>
> $$
> \begin{aligned}(\iota_\mathbf{Y}\mathcal{L}_\mathbf{X}\omega)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) ={}& \mathbf{X}\big(\omega(\mathbf{Y}, \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})\big) - \omega\big([\mathbf{X}, \mathbf{Y}], \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}\big) \\
> &- \sum_{i=1}^{k-1} \omega\big(\mathbf{Y}, \mathbf{Z}_1, \ldots, [\mathbf{X}, \mathbf{Z}_i], \ldots, \mathbf{Z}_{k-1}\big) .\end{aligned}
> $$
>
> *The term $\mathcal{L}_\mathbf{X}\iota_\mathbf{Y}\omega$.* By the lemma with $\eta = \iota_\mathbf{Y}\omega$, a $(k-1)$-form, and the fields $(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})$, and then $(\iota_\mathbf{Y}\omega)(\ldots) = \omega(\mathbf{Y}, \ldots)$,
>
> $$
> (\mathcal{L}_\mathbf{X}\iota_\mathbf{Y}\omega)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) = \mathbf{X}\big(\omega(\mathbf{Y}, \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})\big) - \sum_{i=1}^{k-1} \omega\big(\mathbf{Y}, \mathbf{Z}_1, \ldots, [\mathbf{X}, \mathbf{Z}_i], \ldots, \mathbf{Z}_{k-1}\big) .
> $$
>
> *The difference.* Subtracting, the terms $\mathbf{X}\big(\omega(\mathbf{Y}, \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1})\big)$ cancel, and so do the sums over $i$. Only the middle term of the first display remains, with its sign reversed:
>
> $$
> \big(\mathcal{L}_\mathbf{X}\iota_\mathbf{Y}\omega - \iota_\mathbf{Y}\mathcal{L}_\mathbf{X}\omega\big)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) = \omega\big([\mathbf{X}, \mathbf{Y}], \mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}\big) = \big(\iota_{[\mathbf{X}, \mathbf{Y}]}\,\omega\big)(\mathbf{Z}_1, \ldots, \mathbf{Z}_{k-1}) .
> $$

^pf-86-13

*Uses:* [[§84 Contraction by Vector Fields#^prop-84-3|§84.3]], [[§86 Cartan's Magic Formula#^lem-86-12|§86.12]]

> [!theorem] Corollary §86.14: The Lie Derivative Commutes with the Contraction by the Same Field
> For $\mathbf{X} \in \mathfrak{X}(M)$, $\mathcal{L}_\mathbf{X} \circ \iota_\mathbf{X} = \iota_\mathbf{X} \circ \mathcal{L}_\mathbf{X}$.
>
> *Source: not from the assignment*

^cor-86-14

> [!proof]+ Proof
> Proposition [[§86 Cartan's Magic Formula#^prop-86-13|§86.13]] with $\mathbf{Y} = \mathbf{X}$, since $[\mathbf{X}, \mathbf{X}] = 0$ and $\iota_0 = 0$.

^pf-86-14

*Uses:* [[§86 Cartan's Magic Formula#^prop-86-13|§86.13]]
