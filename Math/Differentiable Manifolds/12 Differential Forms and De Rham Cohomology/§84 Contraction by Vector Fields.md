---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 84
tags: [differentiable-manifolds, math591]
---
← [[§83 The First Cohomology of the Circle]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§85 Left-Invariant Forms and Lie Algebra Cohomology]] →

*Stage: forms — Inserting a vector field into the first slot of a form lowers the degree by one; full contraction evaluates the form on fields; the global formula for $d$ on one-forms.*

*(Lecture 33.)* Back to operations with forms, which will have consequences for de Rham theory. Forms and vector fields can now be combined, doing things with both at the same time. The first such operation is the contraction by a vector field.

> [!definition] Definition §84.1: Contraction by a Vector Field
> Let $\alpha \in \Omega^k(M)$ and $\mathbf{X} \in \mathfrak{X}(M)$, with $k \ge 1$. The **contraction** of $\alpha$ by $\mathbf{X}$ is the $(k-1)$-form $\iota_\mathbf{X}\alpha \in \Omega^{k-1}(M)$ defined at each $p \in M$ by
>
> $$
> (\iota_\mathbf{X}\alpha)_p(v^1, \ldots, v^{k-1}) = \alpha_p\big(\mathbf{X}_p, v^1, \ldots, v^{k-1}\big) \qquad \text{for all } v^1, \ldots, v^{k-1} \in T_pM :
> $$
>
> the value $\mathbf{X}_p$ is inserted in the first slot. For $k = 0$, $\alpha = f \in C^\infty(M)$, define $\iota_\mathbf{X} f = 0$. Lee calls this interior multiplication and also writes $\mathbf{X} \mathbin{\lrcorner} \alpha = \iota_\mathbf{X}\alpha$.
>
> *Lee: Ch. 14, Interior Multiplication (Lemma 14.13 for vector spaces)*

^def-84-1

> [!remark]- Connections
> - The slots of a linear $k$-form: [[§75 Multilinear Algebra#^def-75-1|Def. §75.1]].
> - The Lie derivative along $\mathbf{X}$, the operation that $d$ and $\iota_\mathbf{X}$ combine to give in Cartan's magic formula: [[§72 Lie Derivatives#^def-72-2|Def. §72.2]]; for forms, [[§86 Lie Derivatives of Forms#^def-86-2|Def. §86.2]], and the formula, [[§87 Cartan's Magic Formula#^thm-87-2|Thm. §87.2]].

The first slot is a convention. There is a point-by-point version: for a vector $v \in T_pM$, $\iota_v : \Lambda^k T_p^{\ast}M \to \Lambda^{k-1} T_p^{\ast}M$ inserts $v$ in the first slot, and $(\iota_\mathbf{X}\alpha)_p = \iota_{\mathbf{X}_p}\alpha_p$. For $k = 0$ there is no slot for a vector field, so the expression makes no sense; it is very convenient to define it to be zero. The operators $\iota_\mathbf{X}$ go down by one in degree, $\Omega^k(M) \to \Omega^{k-1}(M)$, on a single manifold. The map $\alpha \mapsto \iota_\mathbf{X}\alpha$ is linear (Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]] below), and it is an antiderivation (Lemma [[§87 Cartan's Magic Formula#^lem-87-1|§87.1]]).

> [!theorem] Lemma §84.1: Contraction Gives a Smooth Form
> For $\alpha \in \Omega^k(M)$ and $\mathbf{X} \in \mathfrak{X}(M)$, $\iota_\mathbf{X}\alpha$ is a smooth $(k-1)$-form, and $\iota_\mathbf{X}\alpha$ is linear in $\alpha$, and $C^\infty(M)$-linear in $\mathbf{X}$: $\iota_{f\mathbf{X} + \mathbf{Y}}\alpha = f\, \iota_\mathbf{X}\alpha + \iota_\mathbf{Y}\alpha$.
>
> *Source: not from lecture · filled in*

^lem-84-1

> [!proof]+ Proof
> At each $p$, $(v^1, \ldots, v^{k-1}) \mapsto \alpha_p(\mathbf{X}_p, v^1, \ldots, v^{k-1})$ is multilinear, because $\alpha_p$ is, and alternating, because exchanging two of the $v^i$ exchanges two entries of $\alpha_p$ (Definition [[§75 Multilinear Algebra#^def-75-1|§75.1]]); so $(\iota_\mathbf{X}\alpha)_p \in \Lambda^{k-1} T_p^{\ast}M$. The linearity statements hold pointwise, by the multilinearity of $\alpha_p$. For smoothness, let $(U, (x^i))$ be a chart, $\mathbf{X} = \sum_i \mathbf{X}^i \partial_i$ on $U$ with smooth $\mathbf{X}^i$ (Proposition [[§56 Vector Fields#^prop-56-1|§56.1]]), and $C = \{c_1 < \cdots < c_{k-1}\}$. The $dx^C$-component of $\iota_\mathbf{X}\alpha$ (Definition [[§80 Differential Forms on Manifolds#^def-80-3|§80.3]]) is
>
> $$
> (\iota_\mathbf{X}\alpha)(\partial_{c_1}, \ldots, \partial_{c_{k-1}}) = \sum_i \mathbf{X}^i\; \alpha(\partial_i, \partial_{c_1}, \ldots, \partial_{c_{k-1}}) ,
> $$
>
> and $\alpha(\partial_i, \partial_{c_1}, \ldots, \partial_{c_{k-1}})$ is $0$ if $i \in C$ and $\pm f_{C \cup \{i\}}$ otherwise (Lemma [[§75 Multilinear Algebra#^lem-75-1|§75.1]]: sort the arguments). So the components are smooth on $U$, and $\iota_\mathbf{X}\alpha$ is smooth (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]).

^pf-84-1

*Uses:* [[§75 Multilinear Algebra#^def-75-1|Def. §75.1]], [[§56 Vector Fields#^prop-56-1|§56.1]], [[§80 Differential Forms on Manifolds#^def-80-3|Def. §80.3]], [[§75 Multilinear Algebra#^lem-75-1|§75.1]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]]

![[m591-80-4.svg]]

*(Not from lecture; diagram added.)* On one manifold $M$, $d$ raises the degree by one and $\iota_\mathbf{X}$ lowers it by one. The board drew the arrows $\iota_\mathbf{X}$ diagonally into the diagram of the induced maps (after Proposition [[§82 De Rham Cohomology#^prop-82-2|§82.2]]), to be used for Cartan's magic formula (Theorem [[§87 Cartan's Magic Formula#^thm-87-2|§87.2]]), announced for the next lecture; since the contraction acts on a single manifold, they are drawn here on the de Rham complex of $M$ alone.

*Contracting all the way.* If $\mathbf{X}_1, \ldots, \mathbf{X}_k$ are $k$ vector fields, the contraction can be repeated: contract $\alpha$ once by $\mathbf{X}_1$, then the result by $\mathbf{X}_2$, and so on, all the way down to a $0$-form, a function.

> [!theorem] Proposition §84.2: Full Contraction Is Evaluation
> For $\alpha \in \Omega^k(M)$ and $\mathbf{X}_1, \ldots, \mathbf{X}_k \in \mathfrak{X}(M)$,
>
> $$
> \iota_{\mathbf{X}_k} \cdots \iota_{\mathbf{X}_2}\, \iota_{\mathbf{X}_1}\alpha = \alpha(\mathbf{X}_1, \ldots, \mathbf{X}_k) \in C^\infty(M), \qquad \alpha(\mathbf{X}_1, \ldots, \mathbf{X}_k)(p) = \alpha_p\big(\mathbf{X}_1|_p, \ldots, \mathbf{X}_k|_p\big) ,
> $$
>
> the function obtained by pointwise evaluation of $\alpha$ on the fields: at each point, evaluate $\alpha$ and each of the fields $\mathbf{X}_j$ at that point; the scalar obtained is a function of the point.

^prop-84-2

> [!proof]+ Proof
> *(Filled in.)* By induction on $j$,
>
> $$
> (\iota_{\mathbf{X}_j} \cdots \iota_{\mathbf{X}_1}\alpha)_p(v^{j+1}, \ldots, v^k) = \alpha_p(\mathbf{X}_1|_p, \ldots, \mathbf{X}_j|_p, v^{j+1}, \ldots, v^k) :
> $$
>
> contracting by $\mathbf{X}_{j+1}$ inserts $\mathbf{X}_{j+1}|_p$ in the first remaining slot, which is slot $j + 1$ of $\alpha_p$. For $j = k$ no slots remain. The function is smooth by Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]], applied $k$ times.

^pf-84-2

*Uses:* [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]]

**Transcription note (Lecture 33).** The handwritten notes give the iterated contraction the target $\Omega^1(M)$, and write $(\iota_\mathbf{X}\alpha)_p(\ldots) = \alpha(\mathbf{X}_p, \ldots)$. After $k$ contractions a $k$-form has degree $0$: the target is $\Omega^0(M) = C^\infty(M)$; and the form evaluated at $p$ is $\alpha_p$.

> [!theorem] Proposition §84.3: A Form Is Determined by Its Values on Vector Fields
> If $\alpha, \beta \in \Omega^k(M)$ satisfy $\alpha(\mathbf{X}_1, \ldots, \mathbf{X}_k) = \beta(\mathbf{X}_1, \ldots, \mathbf{X}_k)$ for all $\mathbf{X}_1, \ldots, \mathbf{X}_k \in \mathfrak{X}(M)$, then $\alpha = \beta$: the full contractions with all vector fields determine the form.
>
> *Source: Lecture 33 · observation*

^prop-84-3

> [!proof]+ Proof
> *(Lecture 33: every tangent vector can be extended to a vector field, as in the homework, Theorem [[§65 Partitions of Unity#^thm-65-11|§65.11]]; the extension of a single vector is filled in.)* Let $p \in M$ and $v^1, \ldots, v^k \in T_pM$. Each $v^j$ extends to a smooth field: in a chart $(U, (x^i))$ at $p$ write $v^j = \sum_i a^i \partial_i|_p$, take a bump function $\chi$ at $p$ supported in $U$ (Corollary [[§56 Vector Fields#^cor-56-7|§56.7]]), and let $\mathbf{X}_j = \chi \sum_i a^i \partial_i$ on $U$ and $0$ outside $U$; it is smooth, since $\chi$ vanishes near the boundary of $U$ in $M$, and $\mathbf{X}_j|_p = v^j$ because $\chi(p) = 1$. Then $\alpha_p(v^1, \ldots, v^k) = \alpha(\mathbf{X}_1, \ldots, \mathbf{X}_k)(p) = \beta(\mathbf{X}_1, \ldots, \mathbf{X}_k)(p) = \beta_p(v^1, \ldots, v^k)$.

^pf-84-3

*Uses:* [[§65 Partitions of Unity#^thm-65-11|§65.11]], [[§56 Vector Fields#^cor-56-7|§56.7]]

*The global formula for $d$.* One reason to be interested in contractions is the *global formula* for $d$. For a one-form $\alpha$, $d\alpha$ is a two-form, so it can be contracted twice: putting the fields $\mathbf{X}$ and $\mathbf{Y}$ inside gives a function, and that function has a formula in terms of $\alpha$ alone.

Lecture 33 stated the next lemma as the first step of the proof of Theorem [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]]; the computation was not done on the board.

> [!theorem] Lemma §84.4: The Right-Hand Side of the Global Formula Is Bilinear over Functions
> Let $\alpha \in \Omega^1(M)$, and for $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$ put
>
> $$
> \mathcal{R}(\mathbf{X}, \mathbf{Y}) = \mathbf{X}\big(\alpha(\mathbf{Y})\big) - \mathbf{Y}\big(\alpha(\mathbf{X})\big) - \alpha\big([\mathbf{X}, \mathbf{Y}]\big) \in C^\infty(M) .
> $$
>
> 1. $\mathcal{R}$ is additive in $\mathbf{X}$ and in $\mathbf{Y}$.
> 2. $\mathcal{R}(f\mathbf{X}, g\mathbf{Y}) = fg\, \mathcal{R}(\mathbf{X}, \mathbf{Y})$ for all $f, g \in C^\infty(M)$.
> 3. $[f\mathbf{X}, g\mathbf{Y}] = fg\, [\mathbf{X}, \mathbf{Y}] + f\, (\mathbf{X}g)\, \mathbf{Y} - g\, (\mathbf{Y}f)\, \mathbf{X}$.
>
> *Source: Lecture 33 · filled in*

^lem-84-4

> [!proof]+ Proof
> *(Written out after Assignment 9; the lecture gave the statement.)* *(1)* Each term of $\mathcal{R}$ is additive in $\mathbf{X}$ and in $\mathbf{Y}$: $\alpha$ is pointwise linear, $\mathbf{X} \mapsto \mathbf{X}h$ is additive, and the bracket is bilinear.
>
> *(3) and (2).* Since $\alpha$ is pointwise linear, $\alpha(g\mathbf{Y}) = g\, \alpha(\mathbf{Y})$. The Leibniz rule for the derivation $\mathbf{X}$ (Lemma [[§56 Vector Fields#^lem-56-4|§56.4]]) gives
>
> $$
> f\mathbf{X}\big(g\, \alpha(\mathbf{Y})\big) = f\, (\mathbf{X}g)\, \alpha(\mathbf{Y}) + fg\, \mathbf{X}\big(\alpha(\mathbf{Y})\big), \qquad g\mathbf{Y}\big(f\, \alpha(\mathbf{X})\big) = g\, (\mathbf{Y}f)\, \alpha(\mathbf{X}) + gf\, \mathbf{Y}\big(\alpha(\mathbf{X})\big) .
> $$
>
> For the bracket, for every function $h$,
>
> $$
> [f\mathbf{X}, g\mathbf{Y}]h = f\mathbf{X}\big(g\, \mathbf{Y}h\big) - g\mathbf{Y}\big(f\, \mathbf{X}h\big) = f\, (\mathbf{X}g)\, \mathbf{Y}h + fg\, \mathbf{X}\mathbf{Y}h - g\, (\mathbf{Y}f)\, \mathbf{X}h - gf\, \mathbf{Y}\mathbf{X}h ,
> $$
>
> so $[f\mathbf{X}, g\mathbf{Y}] = fg\, [\mathbf{X}, \mathbf{Y}] + f\, (\mathbf{X}g)\, \mathbf{Y} - g\, (\mathbf{Y}f)\, \mathbf{X}$, and
>
> $$
> \alpha\big([f\mathbf{X}, g\mathbf{Y}]\big) = fg\, \alpha\big([\mathbf{X}, \mathbf{Y}]\big) + f\, (\mathbf{X}g)\, \alpha(\mathbf{Y}) - g\, (\mathbf{Y}f)\, \alpha(\mathbf{X}) .
> $$
>
> Subtracting, the terms $f\, (\mathbf{X}g)\, \alpha(\mathbf{Y})$ and $g\, (\mathbf{Y}f)\, \alpha(\mathbf{X})$ cancel, and $\mathcal{R}(f\mathbf{X}, g\mathbf{Y}) = fg\, \mathcal{R}(\mathbf{X}, \mathbf{Y})$.

^pf-84-4

*Uses:* [[§56 Vector Fields#^lem-56-4|§56.4]]

> [!theorem] Theorem §84.5: Global Formula for $d$ on One-Forms
> Let $\alpha \in \Omega^1(M)$ and $\mathbf{X}, \mathbf{Y} \in \mathfrak{X}(M)$. Then
>
> $$
> d\alpha(\mathbf{X}, \mathbf{Y}) = \mathbf{X}\big(\alpha(\mathbf{Y})\big) - \mathbf{Y}\big(\alpha(\mathbf{X})\big) - \alpha\big([\mathbf{X}, \mathbf{Y}]\big) .
> $$
>
> *Lee: Proposition 14.29*

^thm-84-5

> [!proof]+ Proof
> *(Lecture 33 gave the following plan, without the computations; they are written out below, after Assignment 9.)* Denote the right-hand side by $\mathcal{R}(\mathbf{X}, \mathbf{Y})$; $\alpha$ is fixed and does not enter the notation.
>
> 1. *First,* show that $\mathcal{R}(f\mathbf{X}, g\mathbf{Y}) = fg\, \mathcal{R}(\mathbf{X}, \mathbf{Y})$ for all $f, g \in C^\infty(M)$. If the theorem is to be true, this must hold: $d\alpha$ is a form, pointwise linear, so the $f$ and the $g$ come out of the left-hand side. It is a computation with the Leibniz rule, in which all the derivatives of $f$ and $g$ cancel.
> 2. *Second,* check the identity for $\mathbf{X} = \partial/\partial x^a$ and $\mathbf{Y} = \partial/\partial x^b$ in a coordinate system $(x^1, \ldots, x^m)$. These fields commute, so the bracket term goes away.
>
> These two imply the general case, because in coordinates any $\mathbf{X}$ and $\mathbf{Y}$ are linear combinations of the coordinate fields with smooth coefficients, and the right-hand side is linear over $C^\infty$.
>
> *The first step* is Lemma [[§84 Contraction by Vector Fields#^lem-84-4|§84.4]](2). The left-hand side has the same property, pointwise: $d\alpha(f\mathbf{X}, g\mathbf{Y})(p) = f(p)\, g(p)\, (d\alpha)_p(\mathbf{X}_p, \mathbf{Y}_p)$. Both sides are additive in $\mathbf{X}$ and in $\mathbf{Y}$ (Lemma [[§84 Contraction by Vector Fields#^lem-84-4|§84.4]](1)).
>
> *The second step.* Let $(U, (x^1, \ldots, x^m))$ be a chart, $\partial_a = \partial/\partial x^a$, and $\alpha = \sum_j \alpha_j\, dx^j$ on $U$. The coordinate fields commute, $[\partial_a, \partial_b] = 0$ (Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], with constant components), and $\alpha(\partial_b) = \alpha_b$, so $\mathcal{R}(\partial_a, \partial_b) = \partial_a \alpha_b - \partial_b \alpha_a$. On the other side, $d\alpha = \sum_{i, j} \partial_i \alpha_j\; dx^i \wedge dx^j$ (Corollary [[§81 The Exterior Derivative#^cor-81-8|§81.8]]), and $(dx^i \wedge dx^j)(\partial_a, \partial_b) = \delta^i_a \delta^j_b - \delta^i_b \delta^j_a$ (Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]), so
>
> $$
> d\alpha(\partial_a, \partial_b) = \partial_a \alpha_b - \partial_b \alpha_a = \mathcal{R}(\partial_a, \partial_b) .
> $$
>
> *Conclusion.* Both sides at a point $p$ depend only on $\alpha$, $\mathbf{X}$ and $\mathbf{Y}$ near $p$: the left side is pointwise, and on the right, $(\mathbf{X}h)(p) = \mathbf{X}_p[h]$ depends only on the germ of $h$, while the bracket commutes with restriction to open sets (Corollary [[§59 Related Vector Fields#^cor-59-8|§59.8]]). So both sides may be computed on a chart domain $U \ni p$, with $\alpha|_U$, $\mathbf{X}|_U$, $\mathbf{Y}|_U$, and the two steps hold on the manifold $U$. There $\mathbf{X} = \sum_a \mathbf{X}^a \partial_a$ and $\mathbf{Y} = \sum_b \mathbf{Y}^b \partial_b$ with smooth coefficients, and by Lemma [[§84 Contraction by Vector Fields#^lem-84-4|§84.4]](1) and (2),
>
> $$
> \mathcal{R}(\mathbf{X}, \mathbf{Y}) = \sum_{a, b} \mathbf{X}^a \mathbf{Y}^b\, \mathcal{R}(\partial_a, \partial_b) = \sum_{a, b} \mathbf{X}^a \mathbf{Y}^b\, d\alpha(\partial_a, \partial_b) = d\alpha(\mathbf{X}, \mathbf{Y}) \quad \text{on } U .
> $$

^pf-84-5

*Uses:* [[§84 Contraction by Vector Fields#^lem-84-4|§84.4]], [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], [[§81 The Exterior Derivative#^cor-81-8|§81.8]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§59 Related Vector Fields#^cor-59-8|§59.8]]

> [!remark]- Connections
> - The Lie bracket: [[§58 Lie Bracket and Lie Algebra#^def-58-1|Def. §58.1]]; in coordinates, where the coordinate fields commute: [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]].
> - $d$ in coordinates: [[§81 The Exterior Derivative#^cor-81-8|§81.8]].

> [!example] Example §84.1: A Check of the Global Formula
> For $\alpha = u\, dv$ with functions $u, v \in C^\infty(M)$, $d\alpha = du \wedge dv$, so by Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]
>
> $$
> d\alpha(\mathbf{X}, \mathbf{Y}) = (\mathbf{X}u)(\mathbf{Y}v) - (\mathbf{Y}u)(\mathbf{X}v) .
> $$
>
> The right-hand side of Theorem [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]] is $\mathbf{X}(u\, \mathbf{Y}v) - \mathbf{Y}(u\, \mathbf{X}v) - u\, [\mathbf{X}, \mathbf{Y}]v$. By the Leibniz rule this is $(\mathbf{X}u)(\mathbf{Y}v) + u\, \mathbf{X}\mathbf{Y}v - (\mathbf{Y}u)(\mathbf{X}v) - u\, \mathbf{Y}\mathbf{X}v - u\, (\mathbf{X}\mathbf{Y}v - \mathbf{Y}\mathbf{X}v)$, and the terms with $u$ undifferentiated cancel: the two sides agree. Every one-form is locally a sum of forms $u\, dv$, and Lee proves the theorem from this case.
>
> *Source: not from lecture*

^ex-84-1

*Reading the formula.* There are three terms, each a function. First, contract $\alpha$ with $\mathbf{Y}$, which gives the function $\alpha(\mathbf{Y})$, and apply $\mathbf{X}$ to it as an operator. Second, the same in the other order: contract with $\mathbf{X}$, then apply $\mathbf{Y}$. Third, the two fields have a commutator, the Lie bracket $[\mathbf{X}, \mathbf{Y}]$ (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-1|§58.1]]), another field, and $\alpha$ can be contracted with it. The gain: there is no $d$ on the right-hand side, only $\alpha$ by itself. The price: $\mathbf{X}$ and $\mathbf{Y}$ must be fields, and the right-hand side is not a pointwise calculation, since it differentiates. For $k$-forms there is a formula of the same kind, with many more ways of contracting on the right (Lee, Proposition 14.32); it was assigned as reading, and is stated as Theorem [[§84 Contraction by Vector Fields#^thm-84-6|§84.6]] below.

*Convention.* The formula depends on the determinant convention for the wedge product (the remark *Two Conventions for the Wedge Product* in [[§77 The Wedge Product|§77]]), which is also Lee's. With the Alt convention, where the wedge product of two one-forms is half of the one in Example [[§77 The Wedge Product#^ex-77-1|§77.1]] and $d$ is given by the same coordinate formula, the right-hand side acquires a factor $\frac12$:

$$
d\alpha(\mathbf{X}, \mathbf{Y}) = \tfrac12 \Big( \mathbf{X}\big(\alpha(\mathbf{Y})\big) - \mathbf{Y}\big(\alpha(\mathbf{X})\big) - \alpha\big([\mathbf{X}, \mathbf{Y}]\big) \Big) .
$$

## The Global Formula for $k$-Forms

> [!theorem] Theorem §84.6: Global Formula for $d$ on $k$-Forms
> Let $\omega \in \Omega^k(M)$ and $\mathbf{X}_0, \ldots, \mathbf{X}_k \in \mathfrak{X}(M)$. Then
>
> $$
> \begin{aligned}d\omega(\mathbf{X}_0, \ldots, \mathbf{X}_k) ={}& \sum_{i=0}^{k} (-1)^{i}\; \mathbf{X}_i\Big( \omega\big(\mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \mathbf{X}_k\big) \Big) \\
> &+ \sum_{0 \le i < j \le k} (-1)^{i+j}\; \omega\big( [\mathbf{X}_i, \mathbf{X}_j], \mathbf{X}_0, \ldots, \widehat{\mathbf{X}_i}, \ldots, \widehat{\mathbf{X}_j}, \ldots, \mathbf{X}_k \big) ,\end{aligned}
> $$
>
> where the hats mean that the fields are left out.
>
> *Source: Lecture 33 · reading · Assignment 9, Problem 4(c)*
>
> *Lee: Proposition 14.32*

^thm-84-6

> [!proof]+ Proof (not given in this course)
> The formula was assigned as reading (Lee, Proposition 14.32). Lee numbers the fields $\mathbf{X}_1, \ldots, \mathbf{X}_{k+1}$ and has the sign $(-1)^{i-1}$ in the first sum; numbering from $0$ turns it into $(-1)^i$ and leaves $(-1)^{i+j}$ unchanged, since $i + j$ changes by $2$. For $k = 1$ the formula is Theorem [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]]: $d\alpha(\mathbf{X}_0, \mathbf{X}_1) = \mathbf{X}_0\big(\alpha(\mathbf{X}_1)\big) - \mathbf{X}_1\big(\alpha(\mathbf{X}_0)\big) - \alpha\big([\mathbf{X}_0, \mathbf{X}_1]\big)$.

^pf-84-6

*Uses:* [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]]

## Assignment 10, Problem 4(a): The Kernel of a One-Form

*From Assignment 10, Problem 4(a) (submitted). A one-form that vanishes nowhere has a hyperplane of tangent vectors as its kernel at each point. The global formula for $d\alpha$ decides when brackets of fields in the kernel stay in the kernel. Part (b) of the problem, on the hypersurfaces tangent to the kernel, needs the Poincaré lemma and is in [[§89 Homotopy Invariance of De Rham Cohomology|§89]].*

> [!definition] Definition §84.2: Kernel of a One-Form
> Let $\alpha \in \Omega^1(M)$. Its **kernel** at $x \in M$ is $\mathcal{K}_x = \{ v \in T_xM : \alpha_x(v) = 0 \}$, and $\mathcal{K} = \bigcup_{x \in M} \{x\} \times \mathcal{K}_x \subseteq TM$. A vector field $\mathbf{X}$ on $M$ **takes values in $\mathcal{K}$** if $\mathbf{X}_x \in \mathcal{K}_x$ for every $x \in M$; equivalently, if the function $\alpha(\mathbf{X})$ is identically zero.
>
> *Source: Assignment 10, Problem 4*

^def-84-2

If $\alpha$ vanishes nowhere, as in the assignment, each $\mathcal{K}_x$ is a hyperplane in $T_xM$, the kernel of the nonzero linear functional $\alpha_x$.

> [!definition] Definition §84.3: Integrable Kernel
> The kernel $\mathcal{K}$ of a one-form is **integrable** (in the sense of Frobenius) if for every two vector fields $\mathbf{X}$, $\mathbf{Y}$ on $M$ with values in $\mathcal{K}$, their bracket $[\mathbf{X}, \mathbf{Y}]$ also takes values in $\mathcal{K}$.
>
> *Source: Assignment 10, Problem 4(a)*
>
> *Lee: Ch. 19, Involutivity (involutive distribution)*

^def-84-3

Lee calls this bracket condition *involutive*, and reserves *integrable* for the existence of an integral manifold through every point; the two agree by the Frobenius theorem (Lee, Theorem 19.12), which is the reason for the name used here. So in Example [[§84 Contraction by Vector Fields#^ex-84-2|§84.2]] below, “not integrable” is the bracket condition, and that no surface is tangent to the kernel is the separate statement of Example [[§59 Related Vector Fields#^ex-59-2|§59.2]].

> [!theorem] Lemma §84.7: The Exterior Derivative on Fields in the Kernel
> Let $\alpha \in \Omega^1(M)$ and let $\mathbf{X}, \mathbf{Y}$ be vector fields with values in its kernel $\mathcal{K}$. Then
>
> $$
> d\alpha(\mathbf{X}, \mathbf{Y}) = -\alpha\big([\mathbf{X}, \mathbf{Y}]\big) .
> $$
>
> *Source: Assignment 10, Problem 4(a) · submitted solution*

^lem-84-7

> [!proof]+ Proof
> By the global formula (Theorem [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]]), $d\alpha(\mathbf{X}, \mathbf{Y}) = \mathbf{X}\big(\alpha(\mathbf{Y})\big) - \mathbf{Y}\big(\alpha(\mathbf{X})\big) - \alpha([\mathbf{X}, \mathbf{Y}])$. The functions $\alpha(\mathbf{X})$ and $\alpha(\mathbf{Y})$ are identically zero (Definition [[§84 Contraction by Vector Fields#^def-84-2|§84.2]]), and a vector field applied to the zero function gives zero, by linearity. So the first two terms vanish.

^pf-84-7

*Uses:* [[§84 Contraction by Vector Fields#^thm-84-5|§84.5]], [[§84 Contraction by Vector Fields#^def-84-2|Def. §84.2]]

> [!theorem] Proposition §84.8: Integrability and the Exterior Derivative
> The kernel $\mathcal{K}$ of $\alpha \in \Omega^1(M)$ is integrable if and only if $d\alpha(\mathbf{X}, \mathbf{Y}) = 0$ for any two vector fields $\mathbf{X}, \mathbf{Y}$ with values in $\mathcal{K}$.
>
> *Source: Assignment 10, Problem 4(a) · submitted solution*
>
> *Lee: Proposition 19.8 (for distributions of any rank)*

^prop-84-8

> [!proof]+ Proof
> Let $\mathbf{X}, \mathbf{Y}$ have values in $\mathcal{K}$. By Definition [[§84 Contraction by Vector Fields#^def-84-2|§84.2]], applied to the field $[\mathbf{X}, \mathbf{Y}]$, and by Lemma [[§84 Contraction by Vector Fields#^lem-84-7|§84.7]],
>
> $$
> [\mathbf{X}, \mathbf{Y}] \text{ takes values in } \mathcal{K} \iff \alpha([\mathbf{X}, \mathbf{Y}]) = 0 \iff d\alpha(\mathbf{X}, \mathbf{Y}) = 0 .
> $$
>
> So the bracket of every such pair takes values in $\mathcal{K}$ if and only if $d\alpha$ vanishes on every such pair.

^pf-84-8

*Uses:* [[§84 Contraction by Vector Fields#^def-84-2|Def. §84.2]], [[§84 Contraction by Vector Fields#^lem-84-7|§84.7]]

The proof does not use that $\alpha$ vanishes nowhere. The assignment adds, as an optional exercise that was not handed in, that for a nowhere-vanishing $\alpha$ the condition is equivalent to $\alpha \wedge d\alpha = 0$, a pointwise statement. Integrability is the condition of the Frobenius theorem, mentioned after Corollary [[§59 Related Vector Fields#^cor-59-9|§59.9]]; for a closed $\alpha$ it holds trivially, and the hypersurfaces tangent to $\mathcal{K}$ are found in [[§89 Homotopy Invariance of De Rham Cohomology|§89]].

> [!example] Example §84.2: A Kernel That Is Not Integrable
> On $\mathbb{R}^3$ let $\alpha = dz + \frac{y}{2}\, dx - \frac{x}{2}\, dy$. Its kernel is spanned at every point by the fields $\mathbf{X} = \partial/\partial x - \frac{y}{2}\, \partial/\partial z$ and $\mathbf{Y} = \partial/\partial y + \frac{x}{2}\, \partial/\partial z$ of Example [[§59 Related Vector Fields#^ex-59-2|§59.2]], and
>
> $$
> d\alpha = -\,dx \wedge dy , \qquad d\alpha(\mathbf{X}, \mathbf{Y}) = -1 = -\alpha\big([\mathbf{X}, \mathbf{Y}]\big) .
> $$
>
> So the kernel is not integrable, in agreement with Example [[§59 Related Vector Fields#^ex-59-2|§59.2]]: no surface is tangent to it. Here $\alpha \wedge d\alpha = -\,dx \wedge dy \wedge dz \neq 0$.
>
> *Source: not from the assignment*

^ex-84-2

> [!proof]+ Proof
> $\alpha(\mathbf{X}) = -\frac{y}{2} + \frac{y}{2} = 0$ and $\alpha(\mathbf{Y}) = \frac{x}{2} - \frac{x}{2} = 0$, and $\mathbf{X}_p$, $\mathbf{Y}_p$ are linearly independent, so they span the plane $\mathcal{K}_p$. By Corollary [[§81 The Exterior Derivative#^cor-81-8|§81.8]], $d\alpha = \frac12\, dy \wedge dx - \frac12\, dx \wedge dy = -\,dx \wedge dy$, so $d\alpha(\mathbf{X}, \mathbf{Y}) = -\big(dx(\mathbf{X})\, dy(\mathbf{Y}) - dx(\mathbf{Y})\, dy(\mathbf{X})\big) = -1$ (Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]). By Example [[§59 Related Vector Fields#^ex-59-2|§59.2]](1), $[\mathbf{X}, \mathbf{Y}] = \partial/\partial z$, and $\alpha(\partial/\partial z) = 1$, as Lemma [[§84 Contraction by Vector Fields#^lem-84-7|§84.7]] predicts. Finally $\alpha \wedge d\alpha = -\,dz \wedge dx \wedge dy = -\,dx \wedge dy \wedge dz$, the other two terms of $\alpha$ containing $dx$ or $dy$ twice.

^pf-ex-84-2

*Uses:* [[§81 The Exterior Derivative#^cor-81-8|§81.8]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§59 Related Vector Fields#^ex-59-2|Ex. §59.2]], [[§84 Contraction by Vector Fields#^lem-84-7|§84.7]]
