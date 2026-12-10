---
type: section
subject: "[[Group Theory]]"
chapter: 1
section: 5
tags: [group-theory, math493]
---
← [[§4 Subgroups]] · ↑ [[· 1 Groups and Subgroups]] · [[§6 Divisibility and Congruence]] →

*Stage: groups — Every subgroup of $\mathbb{Z}$ is some $n\mathbb{Z}$, which gives Bézout; a subgroup of $\mathbb{R}$ is cyclic or dense; subgroups of $\mathbb{Z}^2$ and $GL_n(\mathbb{R})$ are listed. The section closes by gathering the chapter's facts about $S_3$, $\mathbb{Z}$, $\mathbb{Z}/n\mathbb{Z}$, $U_n$ and $GL_n$.*

*Source: WS 1.7*

*Reference: Pinter Ch. 5, exercises.*

**WS 1.7** asks us to list as many subgroups as we can of $\mathbb{Z}$, $\mathbb{Z}^2$, $\mathbb{R}$, $S_3$, $GL_2(\mathbb{R})$, and $GL_3(\mathbb{R})$. For $\mathbb{Z}$ and $S_3$ ([[§13 Subgroups of S₃#^prop-13-1|§13.1]]) we can do better than list subgroups: we can *classify* them completely ($S_3$ in [[§13 Subgroups of S₃|§13]]); for $\mathbb{R}$ we prove a dichotomy (cyclic or dense) ($S_3$ in [[§13 Subgroups of S₃|§13]]); for $\mathbb{R}$ we prove a dichotomy (cyclic or dense); for $\mathbb{Z}^2$ and $GL_n(\mathbb{R})$ we give lists.

## Subgroups of $\mathbb{Z}$: Complete Classification

> [!theorem] Proposition §5.1: Subgroups of $\mathbb{Z}$
> The subgroups of $(\mathbb{Z}, +)$ are exactly the sets
>
> $$ n\mathbb{Z} = \{nk : k \in \mathbb{Z}\}, \qquad n = 0, 1, 2, 3, \ldots, $$
>
> and these are pairwise distinct ($n\mathbb{Z} = \langle n \rangle$ in additive notation, with $0\mathbb{Z} = \{0\}$ and $1\mathbb{Z} = \mathbb{Z}$).
>
> *Source: WS 1.7*

^prop-5-1

> [!proof]+ Proof
> *Idea:* Take the least positive element $n$ of $H$; remainders on division by $n$ must vanish.
>
> **Each $n\mathbb{Z}$ is a subgroup:** it is $\langle n \rangle$ in additive notation, so this is WS 1.5 (or directly: $0 = n \cdot 0$; $-(nk) = n(-k)$; $nk + nl = n(k + l)$).
>
> **Every subgroup has this form:** Let $H \leq \mathbb{Z}$. If $H = \{0\}$, then $H = 0\mathbb{Z}$. Otherwise $H$ contains some $h \neq 0$; since $-h \in H$ as well, $H$ contains a positive integer. By well-ordering, let $n$ be the *smallest* positive element of $H$. Then $n\mathbb{Z} \subseteq H$ (closure under addition and negation, by induction). Conversely, let $h \in H$. By the Division Algorithm (Lemma [[§6 Divisibility and Congruence#^lem-6-1|§6.1]], proved in [[§6 Divisibility and Congruence|§6]] from well-ordering alone), $h = qn + r$ with $0 \leq r < n$. Then
>
> $$
> r = h - qn \in H
> $$
>
> (since $h \in H$ and $qn \in n\mathbb{Z} \subseteq H$, and $H$ is closed under subtraction). But $0 \leq r < n$ and $n$ is the smallest *positive* element of $H$, so $r = 0$, i.e. $h = qn \in n\mathbb{Z}$. Hence $H = n\mathbb{Z}$.
>
> **Distinctness:** for $n \geq 1$, $n$ is the smallest positive element of $n\mathbb{Z}$, and $0\mathbb{Z}$ has no positive elements.

^pf-5-1

*Uses:* [[§4 Subgroups#^prop-4-5|§4.5]], [[§4 Subgroups#^prop-4-6|§4.6]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§6 Divisibility and Congruence#^lem-6-1|§6.1]], [[§1 The Set ℕ of Natural Numbers#^thm-1-2|451 §1.2]]

*Uses:* [[§4 Subgroups#^prop-4-5|§4.5]], [[§4 Subgroups#^prop-4-6|§4.6]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§6 Divisibility and Congruence#^lem-6-1|§6.1]], [[§1 The Set ℕ of Natural Numbers#^thm-1-2|451 §1.2]]

> [!remark]- Connections
> - Generalized from ℤ to every cyclic group: [[§17 Cyclic Groups#^thm-17-5|Subgroups of Cyclic Groups Are Cyclic]]; the same division-algorithm argument is sketched in MATH 590, [[§26 Algebra Prerequisites꞉ Groups#^prop-26-1|590 Proposition §26.1]] (2).
> - The well-ordering step: [[§5 The Induction Principle#^cor-5-7|250 Cor. §5.7]] (proved there from induction).

> [!theorem] Corollary §5.2: Generated Subgroups of $\mathbb{Z}$, and Bézout
> Let $a, b \in \mathbb{Z}$, not both zero, and let $d = \gcd(a, b)$ (Definition [[§8 Invertibility and Unit Groups#^def-8-1|§8.1]]; divisibility is Definition [[§6 Divisibility and Congruence#^def-6-1|§6.1]]) (Definition [[§8 Invertibility and Unit Groups#^def-8-1|§8.1]]; divisibility is Definition [[§6 Divisibility and Congruence#^def-6-1|§6.1]]). Then
>
> $$ \langle a, b \rangle = a\mathbb{Z} + b\mathbb{Z} = d\mathbb{Z}. $$
>
> In particular, there exist $x, y \in \mathbb{Z}$ with $ax + by = d$ (**Bézout's identity**), and $\langle a, b \rangle = \mathbb{Z}$ if and only if $\gcd(a, b) = 1$.
>
> *Pinter: Chapter 22, Theorem 3*

^cor-5-2

> [!proof]+ Proof
> *Idea:* Classify $a\mathbb{Z} + b\mathbb{Z}$ as $c\mathbb{Z}$; then $c$ is a common divisor divisible by $d$.
>
> In additive notation, the [[§4 Subgroups#^def-4-5|words of the generated subgroup]] are sums of copies of $\pm a$ and $\pm b$, so $\langle a, b \rangle = \{ax + by : x, y \in \mathbb{Z}\} = a\mathbb{Z} + b\mathbb{Z}$. This is a nonzero subgroup of $\mathbb{Z}$, so by [[§5 A Zoo of Subgroups#^prop-5-1|the classification]] it equals $c\mathbb{Z}$ for a unique $c > 0$. We show $c = d$. Since $a, b \in c\mathbb{Z}$, $c$ is a common divisor of $a$ and $b$, so $c \leq d$. Since $c \in a\mathbb{Z} + b\mathbb{Z}$, write $c = ax + by$; as $d \mid a$ and $d \mid b$, $d \mid c$, so $d \leq c$. Hence $c = d$, and $d = ax + by$ is Bézout. Finally $d\mathbb{Z} = \mathbb{Z}$ iff $d = 1$.

^pf-5-2

*Uses:* [[§5 A Zoo of Subgroups#^prop-5-1|§5.1]]

> [!remark] Remark: The Dependency of $U_n$ on Bézout
> The proof that $U_n$ is a group (Proposition [[§8 Invertibility and Unit Groups#^prop-8-2|§8.2]], [[§8 Invertibility and Unit Groups|§8]]) uses Bézout's identity. Generated Subgroups of $\mathbb{Z}$, and Bézout derives Bézout from the [[§5 A Zoo of Subgroups#^prop-5-1|classification of subgroups]] of $\mathbb{Z}$, which used only the division algorithm — so the dependency chain is: well-ordering $\Rightarrow$ division algorithm $\Rightarrow$ subgroups of $\mathbb{Z}$ $\Rightarrow$ Bézout $\Rightarrow$ $U_n$ is a group.
>
> *Source: not from lecture*

^rem-5-1

> [!example] Example §5.1: $\mathbb{Z}$ Is Generated by $5$ and $7$
> Pinter's Chapter 5 exercise “show $\mathbb{Z}$ is generated by $5$ and $7$” is the case $\gcd(5, 7) = 1$ of Corollary [[§5 A Zoo of Subgroups#^cor-5-2|§5.2]]. Indeed $5$ and $7$ are distinct primes, so their only common positive divisor is $1$, and the corollary gives $\langle 5, 7 \rangle = \mathbb{Z}$. Explicitly, $3 \cdot 5 + (-2) \cdot 7 = 15 - 14 = 1$, so $1 \in \langle 5, 7 \rangle$, and then every $m \in \mathbb{Z}$ is $m = (3m) \cdot 5 + (-2m) \cdot 7 \in \langle 5, 7 \rangle$.
>
> *Pinter: Chapter 5, Exercise E5*

^ex-5-1

*Uses:* [[§4 Subgroups#^def-4-5|Def. §4.5]], [[§5 A Zoo of Subgroups#^prop-5-1|§5.1]], [[§8 Invertibility and Unit Groups#^def-8-1|Def. §8.1]]

> [!remark]- Connections
> - Bézout is what makes the [[§8 Invertibility and Unit Groups#^prop-8-1|Invertibility Criterion]] and [[§8 Invertibility and Unit Groups#^lem-8-3|Euclid's Lemma]] work.
> - Linear-algebra analogue of $a\mathbb{Z} + b\mathbb{Z}$: [[§3 Subspaces#^ladr-1-40|Sum of subspaces is the smallest containing subspace]].
> - Elementary version: [[§17 Consequences of the Euclidean Algorithm#^thm-17-1|250 Thm. §17.1]] (constructive proof by the [[Euclidean Algorithm]], 250 Thm. §16.3); its folded [[§17 Consequences of the Euclidean Algorithm#^rem-17-1|250 Remark §17.1]] gives this smallest-positive-combination proof without subgroups.

> [!remark]- Connections
> - The full chain, extended to Euclid, unique factorization and CRT: [[§9 Unique Factorization and the Chinese Remainder Theorem#^rem-9-1|The Dependency Chain in ℤ]].

## Subgroups of $\mathbb{Z}^2$

> [!example] Example §5.2: Subgroups of $\mathbb{Z}^2$: a Partial List
> Unlike $\mathbb{Z}$, one generator no longer suffices. Some families:
> - The trivial subgroup $\{(0, 0)\}$ and $\mathbb{Z}^2$ itself.
> - **Cyclic subgroups** $\langle (a, b) \rangle = \{(ka, kb) : k \in \mathbb{Z}\}$: e.g. the diagonal $\langle (1, 1) \rangle$, or $\langle (2, 3) \rangle$. These are “lines of lattice points.”
> - **Products** $m\mathbb{Z} \times n\mathbb{Z}$ for $m, n \geq 0$ (a direct product of subgroups of the factors is a subgroup of the [[§3 Basic Examples of Groups#^def-3-2|direct product]] — check componentwise): e.g. $2\mathbb{Z} \times 3\mathbb{Z}$, $\mathbb{Z} \times \{0\}$ (the “$x$-axis”), $\{0\} \times 5\mathbb{Z}$.
> - **Rank-two lattices not of product form:** e.g. $\langle (3, 0), (1, 1) \rangle = \{(x, y) : x \equiv y \pmod 3\}$, or
>
>   $$ \langle (1, 1), (1, -1) \rangle = \{(x, y) \in \mathbb{Z}^2 : x \equiv y \pmod 2\}. $$
>
>   *Verification of the last equality:* $a(1,1) + b(1,-1) = (a + b, a - b)$, and $(a+b) - (a-b) = 2b$ is even; conversely, if $x \equiv y \pmod 2$, take $a = \frac{x + y}{2}$, $b = \frac{x - y}{2} \in \mathbb{Z}$. This subgroup (index $2$ in $\mathbb{Z}^2$, the “checkerboard sublattice”) is not a product $m\mathbb{Z} \times n\mathbb{Z}$: it contains $(1,1)$ but not $(1, 0)$, while any product containing $(1,1)$ has $m = n = 1$.
>
> *Source: WS 1.7*

^ex-5-2

![[m493-5-1.svg]]
*The checkerboard subgroup $\{(x,y) \in \mathbb{Z}^2 : x \equiv y \pmod 2\} = \langle (1,1), (1,-1) \rangle$ (blue points) inside $\mathbb{Z}^2$, with its two generators in red. The hollow points are its translate by $(1,0)$, so it has index $2$; it contains $(1,1)$ but not $(1,0)$, which is why it is not a product $m\mathbb{Z} \times n\mathbb{Z}$.*

> [!remark] Remark: Forward Pointer: Rank
> It is a theorem (not yet available to us) that *every* subgroup of $\mathbb{Z}^2$ is generated by at most two elements — more generally, every subgroup of $\mathbb{Z}^n$ is free abelian of rank $\leq n$. This is part of the structure theory of finitely generated abelian groups, which these notes do not cover. The checkerboard sublattice above is, incidentally, exactly the index-2 bipartite decomposition underlying the quadrupole checkerboard analysis in the thesis — the same lattice, in its natural habitat.
>
> *Source: not from lecture*

^rem-5-2

## Subgroups of $\mathbb{R}$

> [!example] Example §5.3: Subgroups of $\mathbb{R}$: a List
> Examples of subgroups of $(\mathbb{R}, +)$:
> - $\{0\}$ and $\mathbb{R}$;
> - **cyclic subgroups** $a\mathbb{Z} = \{ak : k \in \mathbb{Z}\}$ for any real $a$ (e.g. $\mathbb{Z}$, $\pi\mathbb{Z}$);
> - $\mathbb{Q}$, and intermediate rings such as the dyadic rationals $\mathbb{Z}[\tfrac12] = \{m/2^k : m \in \mathbb{Z},\, k \geq 0\}$ (closed under subtraction: common denominators);
> - **two-generator subgroups** $a\mathbb{Z} + b\mathbb{Z} = \{am + bn\}$, e.g. $\mathbb{Z} + \sqrt{2}\,\mathbb{Z}$.
>
> *Source: WS 1.7*

^ex-5-3

> [!theorem] Proposition §5.3: Dichotomy for Subgroups of $\mathbb{R}$
> Let $H$ be a subgroup of $(\mathbb{R}, +)$ with $H \neq \{0\}$. Then exactly one of the following holds:
> 1. $H = a\mathbb{Z}$ for a unique $a > 0$; or
> 2. $H$ is dense in $\mathbb{R}$ (every open interval contains a point of $H$).
>
> *Source: WS 1.7 · the dichotomy not from lecture · attribution uncertain*

^prop-5-3

> [!proof]+ Proof
> *Idea:* Let $a$ be the infimum of the positive elements: $a > 0$ gives $H = a\mathbb{Z}$, $a = 0$ density.
>
> Since $H \neq \{0\}$, pick $h \in H \setminus \{0\}$; as $-h \in H$, the set $P = \{x \in H : x > 0\}$ is nonempty and bounded below by $0$. Let $a = \inf P \geq 0$.
>
> **Case $a > 0$.** First, $a \in H$: if not, then $a \notin P$, so by definition of infimum there is $h \in P$ with $a < h < 2a$, and then again some $h' \in P$ with $a < h' < h$. Now $h - h' \in H$ and $0 < h - h' < 2a - a = a$, so $h - h' \in P$ is a positive element of $H$ smaller than $a = \inf P$ — contradiction. So $a \in H$, hence $a\mathbb{Z} \subseteq H$. Conversely, given $h \in H$, set $q = \lfloor h/a \rfloor$, so $r = h - qa \in [0, a)$. Since $h \in H$ and $qa \in a\mathbb{Z} \subseteq H$, we get $r \in H$; if $r > 0$ it would be an element of $P$ below $\inf P$, so $r = 0$ and $h = qa$. Hence $H = a\mathbb{Z}$. Uniqueness: $a$ is the smallest positive element.
>
> **Case $a = 0$.** Let $(x - \varepsilon, x + \varepsilon)$ be any open interval. Since $\inf P = 0$, choose $h \in P$ with $0 < h < \varepsilon$, and set $q = \lfloor x/h \rfloor$. Then $qh \in H$ and $x - qh \in [0, h) \subseteq [0, \varepsilon)$, so $qh \in (x - \varepsilon, x + \varepsilon)$. Hence $H$ is dense.
>
> The two cases are exclusive: $a\mathbb{Z}$ is not dense (it misses $(0, a)$).

^pf-5-3

*Uses:* [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§4 Subgroups#^prop-4-6|§4.6]], [[§4 The Completeness Axiom#^cor-4-4|451 §4.4]], [[§4 The Completeness Axiom#^prop-4-3|451 §4.3]], [[§4 The Completeness Axiom#^thm-4-5|451 §4.5]]

> [!remark]- Connections
> - $\mathbb{Q}$ is a subgroup of the second kind: [[§4 The Completeness Axiom#^thm-4-7|Density of ℚ in ℝ]] (MATH 451).

> [!example] Example §5.4: $\mathbb{Z} + \sqrt{2}\,\mathbb{Z}$ Is Dense
> [[§5 A Zoo of Subgroups#^prop-5-3|The dichotomy]] has teeth: $H = \mathbb{Z} + \sqrt{2}\,\mathbb{Z}$ is not cyclic — if $H = a\mathbb{Z}$, then $1 = am$ and $\sqrt{2} = an$ for integers $m, n$, whence $\sqrt{2} = n/m \in \mathbb{Q}$, [[§2 The Set ℚ of Rational Numbers#^thm-2-1|contradiction]] — so it is dense in $\mathbb{R}$. (This density is the additive shadow of the equidistribution of $n\sqrt{2} \bmod 1$, and the same mechanism behind quasiperiodic structures.)
>
> *Source: WS 1.7 · the density argument not from lecture · attribution uncertain*

^ex-5-4

![[m493-5-2.svg]]
*The two cases of the dichotomy. Top: if $a = \inf P > 0$, then $a \in H$ and $H = a\mathbb{Z}$ is evenly spaced; the gap $(0, a)$ (red) holds no point of $H$, since a point there would be a positive element below $\inf P$. Bottom: $H = \mathbb{Z} + \sqrt2\,\mathbb{Z}$ (the points $m + n\sqrt2$ with $\vert n \vert \leq 6$ are shown) contains arbitrarily small positive elements such as $h = 3 - 2\sqrt2 \approx 0.17$. Its multiples $qh$ march along in steps $h < \varepsilon$, so one of them, $qh$ with $q = \lfloor x/h \rfloor$ (red dot), lands in any interval $(x - \varepsilon, x + \varepsilon)$.*

![[m493-5-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* The fractional parts of $n\sqrt2$, $n \le N$, as $N$ grows to $400$. They are points of $\mathbb{Z} + \sqrt2\,\mathbb{Z}$ in $[0, 1]$, and the largest gap between them (below, log scale) shrinks toward $0$: the dense case of the dichotomy.

## Subgroups of $GL_2(\mathbb{R})$ and $GL_3(\mathbb{R})$

> [!example] Example §5.5: Subgroups of $GL_2(\mathbb{R})$ and $GL_3(\mathbb{R})$
> Here classification is hopeless; we settle for a long list. Each item comes with its closure/inverse verification in parentheses; $n \in \{2, 3\}$ throughout.
> - $\{I_n\}$ and $GL_n(\mathbb{R})$ itself.
> - *[[§3 Basic Examples of Groups#^def-3-7|Special linear group]]* $SL_n(\mathbb{R}) = \{A : \det A = 1\}$  ($\det(AB) = \det A \det B = 1$; $\det(A^{-1}) = (\det A)^{-1} = 1$; $\det I_n = 1$).
> - **Scalar matrices** $\{\lambda I_n : \lambda \in \mathbb{R}^\times\}$  ($\lambda I_n \cdot \mu I_n = \lambda\mu I_n$; inverse $\lambda^{-1} I_n$). This subgroup “is” $\mathbb{R}^\times$.
> - **Invertible diagonal matrices**  (products and inverses of diagonal matrices are diagonal, entrywise); this subgroup “is” $(\mathbb{R}^\times)^n$.
> - **Invertible upper-triangular matrices**  (the product of upper-triangulars is upper-triangular; the inverse of an invertible upper-triangular matrix is upper-triangular — solve $AX = I$ by back-substitution, column by column).
> - **Unipotent matrices**: upper-triangular with all diagonal entries $1$  (diagonal entries of a product of triangular matrices are the products of the diagonal entries, so $1$'s persist; same for the inverse by back-substitution).
> - Inside the unipotent group of $GL_2$: the **one-parameter subgroup** $\left\{ \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} : t \in \mathbb{R} \right\}$, which “is” $(\mathbb{R}, +)$: the product corresponds to $t + s$. So the additive real line embeds in $GL_2(\mathbb{R})$.
> - *[[§3 Basic Examples of Groups#^def-3-8|Orthogonal group]]* $O(n) = \{A : A^\mathsf{T} A = I_n\}$  (closure: $(AB)^\mathsf{T}(AB) = B^\mathsf{T} A^\mathsf{T} A B = B^\mathsf{T} B = I_n$; inverses: $A^\mathsf{T}A = I_n$ gives $A^{-1} = A^\mathsf{T}$, and $(A^\mathsf{T})^\mathsf{T} A^\mathsf{T} = A A^\mathsf{T} = A A^{-1} = I_n$).
> - *[[§3 Basic Examples of Groups#^def-3-9|Special orthogonal group]]* $SO(n) = O(n) \cap SL_n(\mathbb{R})$  ([[§4 Subgroups#^prop-4-3|an intersection of subgroups is a subgroup]]: each condition is preserved separately). For $n = 2$ these are the rotation matrices $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, with $R_\theta R_\varphi = R_{\theta + \varphi}$.
> - **Permutation matrices** ($0$/$1$ matrices with one $1$ per row and column)  (they compose like the permutations they encode); this subgroup “is” $S_n$ sitting inside $GL_n(\mathbb{R})$.
> - **Rational and integer points**: $GL_n(\mathbb{Q})$  (products of rational matrices are rational; inverses by Cramer's rule are rational), and $GL_n(\mathbb{Z}) = \{A \text{ integer}: \det A = \pm 1\}$  (Cramer: the inverse of an integer matrix is integer iff $\det A \mid 1$; closure since $\det(AB) = \pm 1$).
> - **Cyclic subgroups** $\langle A \rangle$ for any single $A$ ([[§4 Subgroups#^prop-4-5|WS 1.5]]), e.g. $\langle R_{2\pi/m} \rangle$ ($m \geq 1$), a copy of $C_m$ realized by rotations.
> - In $GL_3(\mathbb{R})$: **block copies of smaller groups**, e.g. $\left\{ \begin{pmatrix} A & 0 \\ 0 & 1 \end{pmatrix} : A \in GL_2(\mathbb{R}) \right\}$  (block multiplication is componentwise in the blocks), so every subgroup of $GL_2(\mathbb{R})$ reappears inside $GL_3(\mathbb{R})$.
>
> *(Not from lecture; from the student's worksheet solutions.)* Further subgroups, using $\det(AB) = \det A \det B$ and $\det(A^{-1}) = (\det A)^{-1}$:
> - $\{\pm I_n\}$ ($(\pm I_n)(\pm I_n) = \pm I_n$, and each element is its own inverse).
> - $\{A : \det A > 0\}$ and $\{A : \det A = \pm 1\}$ (closed under products and inverses by the two determinant identities, since $\mathbb{R}_{>0}$ and $\{\pm 1\}$ are closed under products and reciprocals).
> - $SL_n(\mathbb{Z}) = GL_n(\mathbb{Z}) \cap SL_n(\mathbb{R})$ ([[§4 Subgroups#^prop-4-3|an intersection of subgroups]]; for $GL_n(\mathbb{Z})$, the inverse $A^{-1} = (\det A)^{-1} \operatorname{adj} A$ has integer entries when $\det A = \pm 1$).
> - The **[[§26 Stabilizers and Fixed Points#^def-26-1|stabilizer]]** $\{A : A e_1 = e_1\}$ of the first standard basis vector $e_1$ (if $A e_1 = B e_1 = e_1$, then $AB e_1 = A e_1 = e_1$ and $A^{-1} e_1 = A^{-1} A e_1 = e_1$).
> - In $GL_2(\mathbb{R})$: the eight **signed permutation matrices** $\pm I_2$, $\pm\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $\pm\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, $\pm\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, the symmetries of the square $[-1, 1]^2$ (exactly one nonzero entry, equal to $\pm 1$, in each row and column; this is preserved by products and by inverses, which are transposes).
> - In $GL_3(\mathbb{R})$: the **rotations about the $z$-axis** $\left\{ \begin{pmatrix} R_\theta & 0 \\ 0 & 1 \end{pmatrix} : \theta \in \mathbb{R} \right\}$, a block copy of $SO(2)$ as in the previous list; and the **Heisenberg group** $\left\{ \begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix} : a, b, c \in \mathbb{R} \right\}$, which is the unipotent group above for $n = 3$.
>
> *Source: WS 1.7*

^ex-5-5

> [!remark]- Connections
> - The determinant facts used for $SL_n$ and $GL_n(\mathbb{Z})$: [[§37 Determinants#^ladr-9-49|Determinant is multiplicative]], [[§37 Determinants#^ladr-9-50|Invertible ⟺ nonzero determinant]]; a one-sided inverse of a square matrix is two-sided (used for $O(n)$): [[§10 Invertibility and Isomorphisms#^ladr-3-68|ST = I ⟺ TS = I]].
> - Permutation matrices made precise: [[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-5|§20.5]]; which of these subgroups are normal: [[§39 Sources of Normal Subgroups#^prop-39-9|Normal Subgroups of GL₂(ℝ)]].
> - Computational version of the matrix facts used: “inverses by Cramer's rule” is the inverse formula $A^{-1} = (\det A)^{-1} \operatorname{adj} A$, [[§27 Cramer’s Rule, Volume, and Linear Transformations#^thm-27-2|235 Thm. §27.2]] (derived from [[Cramer's Rule]]); the block copies use block multiplication and block-diagonal inverses, [[§17 Partitioned Matrices#^prop-17-2|235 Prop. §17.2]] and [[§17 Partitioned Matrices#^prop-17-5|235 Prop. §17.5]].

> [!remark] Remark: Summary of WS 1.7
> The six groups display the full spectrum: $\mathbb{Z}$ and $S_3$ admit complete, short classifications; $\mathbb{Z}^2$ is classifiable but needs more theory ([[§5 A Zoo of Subgroups#^rem-5-2|rank]]); $\mathbb{R}$ obeys a clean dichotomy but contains wild dense subgroups; and $GL_n(\mathbb{R})$ is inexhaustible — it contains copies of essentially every group we will meet ($C_n$, $S_n$, $(\mathbb{R}, +)$, $\mathbb{R}^\times$, circle rotations, lattice groups). This last fact is the seed of [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-7|representation theory]].
>
> *Source: WS 1.7*

^rem-5-3

*The groups that recur through the course, as Chapter 1 met them. Each part below gathers the chapter's appearances of one group, in order; the boxes stay where they are.*

## The Symmetric Group S₃

$S_3$ is the smallest non-abelian group, and Chapter 1 uses it to refute identities that hold only in abelian groups: cancelling on opposite sides, $(gh)^2 = g^2h^2$, and building $\langle g_1, g_2 \rangle$ from powers taken in a fixed order.

![[§2 First Consequences of the Axioms#^ex-2-1]]

![[§4 Subgroups#^rem-4-1]]

![[§4 Subgroups#^ex-4-3]]

![[§4 Subgroups#^lem-4-7]]

Its six subgroups, which WS 1.7 also asks for, are classified in [[§13 Subgroups of S₃|§13]].

*$S_3$ elsewhere:* first appearance · [[§13 Subgroups of S₃#S₃ Earlier in This Chapter|Chapter 3]] → · [[The symmetric group S₃|all appearances]]

## ℤ and nℤ

$(\mathbb{Z}, +)$ is the model infinite cyclic group: it is generated by $1$, which has infinite order. Its subgroups are exactly the $n\mathbb{Z}$, the fact behind Bézout and behind everything in [[· 2 Arithmetic Modulo n|Chapter 2]].

![[§3 Basic Examples of Groups#^def-3-1]]

![[§4 Subgroups#^prop-4-3]]

![[§4 Subgroups#^def-4-8]]

![[§4 Subgroups#^rem-4-4]]

The classification is the first subsection of this section: [[§5 A Zoo of Subgroups#^prop-5-1|Subgroups of ℤ]], [[§5 A Zoo of Subgroups#^cor-5-2|Generated Subgroups of ℤ, and Bézout]], and [[§5 A Zoo of Subgroups#^ex-5-2|Subgroups of ℤ²]].

*$\mathbb{Z}$ elsewhere:* first appearance · [[· 2 Arithmetic Modulo n|Chapter 2]] → · [[The integers ℤ and the subgroups nℤ|all appearances]]

## ℤ∕nℤ and Uₙ
Chapter 1 uses $\mathbb{Z}/n\mathbb{Z}$ and $U_n$ before constructing them in [[· 2 Arithmetic Modulo n|Chapter 2]]: as a group under addition, as the cyclic group generated by $[1]$, and, through $U_7$ and $U_8$, as the first test of whether a group is cyclic.

![[§3 Basic Examples of Groups#^ex-3-1]]

![[§4 Subgroups#^rem-4-5]]

$\mathbb{Z}/n\mathbb{Z} = \langle [1] \rangle$ is recorded in [[§4 Subgroups#^def-4-8|Cyclic Groups]] (previous part), and [[§5 A Zoo of Subgroups#^rem-5-1|The Dependency of Uₙ on Bézout]] in this section traces the proof that $U_n$ is a group back to the subgroups of $\mathbb{Z}$.

*$\mathbb{Z}/n\mathbb{Z}$ and $U_n$ elsewhere:* first appearance · [[· 2 Arithmetic Modulo n|Chapter 2]] → · [[ℤ∕nℤ and the unit groups Uₙ|all appearances]]

## GLₙ, SLₙ and O(n)

$GL_n(k)$ is the second fundamental family of non-abelian groups, next to $S_n$. Chapter 1 defines it with its subgroups $SL_n$, $O(n)$ and $SO(n)$, and the zoo of WS 1.7 shows that it contains copies of almost every group met later.

![[§3 Basic Examples of Groups#^def-3-6]]

![[§3 Basic Examples of Groups#^def-3-7]]

![[§3 Basic Examples of Groups#^def-3-8]]

![[§3 Basic Examples of Groups#^def-3-9]]

![[§3 Basic Examples of Groups#^rem-3-2]]

The subgroups of $GL_2(\mathbb{R})$ and $GL_3(\mathbb{R})$ are listed in this section: [[§5 A Zoo of Subgroups#^ex-5-5|Subgroups of GL₂(ℝ) and GL₃(ℝ)]] and [[§5 A Zoo of Subgroups#^rem-5-3|Summary of WS 1.7]].

*$GL_n$ elsewhere:* first appearance · [[§19 S₃, ℤ∕nℤ and Uₙ#GLₙ, SLₙ and O(n)|Chapter 4]] → · [[Matrix groups GLₙ, SLₙ and O(n)|all appearances]]
