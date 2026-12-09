---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 55
tags: [functional-analysis, math556]
---
← [[§54 Schauder's Theorem]] · ↑ [[· 10 Compact Operators]] · [[§56 The Spectrum of the Transpose]] →

*Stage: maps — Thread: compactness $\times$ inner products. Into a Hilbert space, the compact operators are exactly the limits of operators of finite rank in the operator norm: project onto the span of a finite $\varepsilon$-net. In a general Banach space this fails.*

*Lecture 25 (Thu Dec 3), second part. Source: handwritten notes of the lecture; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. In the lecture the definition of an operator of finite rank is given again; here it is the one of [[§52 Compact Operators|§52]].*

## The Question

Recall from [[§52 Compact Operators|§52]]: an operator $A \in \mathcal{L}(X, Y)$ is of finite rank if $\dim R(A) < \infty$, and the operators of finite rank form $\mathcal{F}(X, Y)$ (Definition [[§52 Compact Operators#^def-52-3|§52.3]]). We know

$$
\mathcal{F}(X, Y) \subset \mathcal{C}(X, Y) , \qquad \overline{\mathcal{F}(X, Y)} \subset \overline{\mathcal{C}(X, Y)} = \mathcal{C}(X, Y) ,
$$

with the closures taken in the norm of $\mathcal{L}(X, Y)$: operators of finite rank are compact (Proposition [[§52 Compact Operators#^prop-52-6|§52.6]]), and $\mathcal{C}(X, Y)$ is closed (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](3)), so limits of operators of finite rank are compact (Corollary [[§52 Compact Operators#^cor-52-7|§52.7]]). The first inclusion can be strict: for $X = Y = \ell^2$ the diagonal operator $D$ with $d_j = \frac1j$ is compact (Example [[§52 Compact Operators#^ex-52-3|§52.3]](1)), and its range contains every $e_j = D(j e_j)$, so $D$ is not of finite rank. If $X$ or $Y$ is finite-dimensional, every $A \in \mathcal{L}(X, Y)$ has finite rank, and $\mathcal{F}(X, Y) = \mathcal{C}(X, Y)$.

*Question:* is $\overline{\mathcal{F}(X, Y)} = \mathcal{C}(X, Y)$, that is, is every compact operator a limit of operators of finite rank? *Answer:* not in general (Theorem [[§55 Approximation by Operators of Finite Rank#^thm-55-3|§55.3]] below), but it is when $Y$ is a Hilbert space.

## Compact Operators into a Hilbert Space

> [!theorem] Lemma §55.1: The Projection onto a Closed Subspace is Linear with Norm at Most 1
> Let $H$ be a Hilbert space, $Y \subset H$ a closed linear subspace, and $P = P_Y$ the orthogonal projection onto $Y$ (Definition [[§25 Projection and Orthogonal Decomposition#^def-25-4|§25.4]]), so that $Px \in Y$ and $x - Px \in Y^\perp$ for every $x \in H$ (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](1)). Then:
>
> 1. $P : H \to H$ is linear, and $R(P) = Y$;
> 2. $Py = y$ for every $y \in Y$;
> 3. $\|Px\| \le \|x\|$ for every $x \in H$; so $P \in \mathcal{L}(H, H)$ and $\|P\| \le 1$.
>
> *Source: not from lecture · filled in*

^lem-55-1

> [!proof]+ Proof
> (1) Let $x_1, x_2 \in H$ and $c_1, c_2 \in \mathbb{F}$. Then
>
> $$
> c_1 x_1 + c_2 x_2 = \bigl( c_1 P x_1 + c_2 P x_2 \bigr) + \bigl( c_1 (x_1 - P x_1) + c_2 (x_2 - P x_2) \bigr) ,
> $$
>
> where the first bracket lies in $Y$ and the second in $Y^\perp$, both being linear subspaces. By the uniqueness in Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](1), the first bracket is $P(c_1 x_1 + c_2 x_2)$. So $P$ is linear. $R(P) \subset Y$ by definition, and $R(P) = Y$ by (2).
>
> (2) For $y \in Y$, $y = y + 0$ with $y \in Y$ and $0 \in Y^\perp$; by uniqueness, $Py = y$.
>
> (3) $Px \in Y$ and $x - Px \in Y^\perp$ are orthogonal, so by Pythagoras (Lemma [[§27 Orthonormal Sets and Bases#^lem-27-1|§27.1]](a)) $\|x\|^2 = \|Px\|^2 + \|x - Px\|^2 \ge \|Px\|^2$. Hence $\|Px\| \le \|x\|$, and $\|P\| = \sup_{\|x\| \le 1} \|Px\| \le 1$.

^pf-55-1

*Uses:* [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]], [[§27 Orthonormal Sets and Bases#^lem-27-1|§27.1]]

> [!remark]- Connections
> - The decomposition: [[Orthogonal Decomposition Theorem]]; the same projection, named $P_Y$, in the quantum mechanics companion: [[§25 Projection and Orthogonal Decomposition#^def-25-4|Def. §25.4]].


> [!theorem] Theorem §55.2: Compact Operators into a Hilbert Space are Limits of Operators of Finite Rank
> Let $X$ be a Banach space and $Y = H$ a Hilbert space. Then
>
> $$
> \overline{\mathcal{F}(X, H)} = \mathcal{C}(X, H) ,
> $$
>
> that is, for every compact operator $A : X \to H$ there is a sequence of operators $A_n : X \to H$ of finite rank such that $\lim_{n \to \infty} \|A_n - A\|_{\mathcal{L}(X, H)} = 0$.
>
> *Source: Lecture 25*

^thm-55-2

> [!proof]+ Proof
> The inclusion $\overline{\mathcal{F}(X, H)} \subset \mathcal{C}(X, H)$ holds for every Banach space in place of $H$ (Corollary [[§52 Compact Operators#^cor-52-7|§52.7]]). What has to be shown is $\mathcal{C}(X, H) \subset \overline{\mathcal{F}(X, H)}$.
>
> Let $A \in \mathcal{C}(X, H)$; then $A(\overline{B(0,1)})$ is precompact in $H$ (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](3)). Let $\varepsilon > 0$ be given. By Proposition [[§52 Compact Operators#^prop-52-1|§52.1]], (1) $\Rightarrow$ (3), there are $y_1, \ldots, y_N \in H$ such that
>
> $$
> A(\overline{B(0,1)}) \subset \bigcup_{i=1}^N B(y_i, \varepsilon) .
> $$
>
> Let $H_\varepsilon = \operatorname{span}\{y_1, \ldots, y_N\}$. It is finite-dimensional, hence closed (Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]), so by Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]]
>
> $$
> H = H_\varepsilon \oplus H_\varepsilon^\perp ,
> $$
>
> with unique decomposition. Let $P_\varepsilon = P_{H_\varepsilon} : H \to H_\varepsilon$ be the orthogonal projection (Definition [[§25 Projection and Orthogonal Decomposition#^def-25-4|§25.4]]), i.e. for every $x \in H$, $P_\varepsilon x$ is the unique element of $H_\varepsilon$ such that
>
> $$
> x = \underbrace{P_\varepsilon x}_{\in H_\varepsilon} + \underbrace{(x - P_\varepsilon x)}_{\in H_\varepsilon^\perp} .
> $$
>
> By Lemma [[§55 Approximation by Operators of Finite Rank#^lem-55-1|§55.1]], $P_\varepsilon$ is linear, $\|P_\varepsilon x\| \le \|x\|$, so $\|P_\varepsilon\| \le 1$, and $P_\varepsilon y = y$ for $y \in H_\varepsilon$.
>
> *An operator of finite rank.* Let $A_\varepsilon = P_\varepsilon A$. It is linear and bounded, with $\|A_\varepsilon x\| \le \|P_\varepsilon\|\, \|Ax\| \le \|A\|\, \|x\|$, and $R(A_\varepsilon) \subset R(P_\varepsilon) = H_\varepsilon$, so $\dim R(A_\varepsilon) \le N < \infty$: $A_\varepsilon \in \mathcal{F}(X, H)$.
>
> *The distance to $A$.* By the definition of the operator norm,
>
> $$
> \|A_\varepsilon - A\| = \sup_{\|x\| \le 1} \|A_\varepsilon x - Ax\| = \sup_{\|x\| \le 1} \|P_\varepsilon(Ax) - Ax\| .
> $$
>
> Let $\|x\| \le 1$. Since $Ax \in A(\overline{B(0,1)}) \subset \bigcup_{i=1}^N B(y_i, \varepsilon)$, there is $y_j$ with $\|Ax - y_j\| < \varepsilon$. Since $y_j \in H_\varepsilon$, $P_\varepsilon y_j = y_j$, and by linearity of $P_\varepsilon$,
>
> $$
> P_\varepsilon(Ax) - Ax = P_\varepsilon(Ax - y_j) + P_\varepsilon y_j - (Ax - y_j) - y_j = P_\varepsilon(Ax - y_j) - (Ax - y_j) .
> $$
>
> Hence, by the triangle inequality and $\|P_\varepsilon\| \le 1$,
>
> $$
> \|P_\varepsilon(Ax) - Ax\| \le \|P_\varepsilon(Ax - y_j)\| + \|Ax - y_j\| \le 2\, \|Ax - y_j\| < 2\varepsilon .
> $$
>
> Taking the supremum over $\|x\| \le 1$,
>
> $$
> \|A_\varepsilon - A\| = \sup_{\|x\| \le 1} \|P_\varepsilon(Ax) - Ax\| \le 2\varepsilon .
> $$
>
> With $\varepsilon = \frac1n$, the operators $A_n = A_{1/n}$ have finite rank and $\|A_n - A\| \le \frac2n \to 0$. So $A \in \overline{\mathcal{F}(X, H)}$.

^pf-55-2

*Uses:* [[§52 Compact Operators#^cor-52-7|§52.7]], [[§52 Compact Operators#^prop-52-4|§52.4]], [[§52 Compact Operators#^prop-52-1|§52.1]], [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]], [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]], [[§25 Projection and Orthogonal Decomposition#^def-25-4|Def. §25.4]], [[§55 Approximation by Operators of Finite Rank#^lem-55-1|§55.1]]

> [!remark]- Connections
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t42|Technique 42]]; the converse inclusion, [[§52 Compact Operators#^cor-52-7|Cor. §52.7]], is [[Functional Analysis Problem-Solving Techniques#^rem-t39|Technique 39]].
> - Example: the truncations of a diagonal operator, [[§52 Compact Operators#^ex-52-3|Ex. §52.3]], are $P_\varepsilon D$ for the coordinate projections.

![[m556-53-1.svg]]

The proof of Theorem [[§55 Approximation by Operators of Finite Rank#^thm-55-2|§55.2]], schematically, with the span $H_\varepsilon$ seen edge-on as a line. The precompact set $A(\overline{B(0,1)})$ (grey; convex and symmetric about $0$, as the image of the ball under a linear map) is covered by finitely many balls of radius $\varepsilon$ with centres $y_1, \ldots, y_N$ (red). Their span $H_\varepsilon$ (blue) is finite-dimensional, and the orthogonal projection onto it moves a point $Ax$ no farther than twice its distance to the nearest centre, since the centre itself does not move. (Not from lecture; figure added.)

![[m556-53-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* The proof of Theorem [[§55 Approximation by Operators of Finite Rank#^thm-55-2|§55.2]] in the plane, for a set $K$ that is long and thin (an ellipse of half-width $b = 0.3$). While $\varepsilon > b$, centres on the long axis suffice: $H_\varepsilon$ is that line, and projecting onto it moves the points of $K$ by at most $b < 2\varepsilon$. Once $\varepsilon \le b$, the centres leave the axis, $H_\varepsilon$ is the whole plane, and the error is $0$. Right: $\sup_K \|P_\varepsilon y - y\|$ against the bound $2\varepsilon$.

> [!remark] Remark: Where the Hilbert Space is Used
> The inner product enters only through the projection $P_\varepsilon$: a linear map onto the span of the net that fixes the net and has norm at most $1$ (Lemma [[§55 Approximation by Operators of Finite Rank#^lem-55-1|§55.1]]). In a Banach space a finite-dimensional subspace $F$ still has bounded linear projections onto it (by Hahn–Banach), but their norms cannot always be kept bounded as $F$ grows, and the estimate $\|P_\varepsilon(Ax) - Ax\| \le 2\, \|Ax - y_j\|$ becomes $\le (1 + \|P_\varepsilon\|)\, \|Ax - y_j\|$, which gives nothing unless $\varepsilon\, \|P_\varepsilon\| \to 0$. In the spaces met in this course ($\ell^p$ and $L^p$ for $1 \le p < \infty$, $C[0,1]$) every compact operator into the space is still a limit of operators of finite rank, by a different construction; the counterexample of the next theorem is a space built for the purpose.

^rem-55-1

> [!theorem] Theorem §55.3: Not Every Compact Operator is a Limit of Operators of Finite Rank
> There are Banach spaces $X$ and $Y$ and a compact operator $A \in \mathcal{C}(X, Y)$ with $A \notin \overline{\mathcal{F}(X, Y)}$.
>
> *Source: not from lecture · stated, not proved*

^thm-55-3

> [!proof]+ Proof (not given in this course)
> This is P. Enflo's solution of the approximation problem (Acta Math. 130 (1973)): he constructed a separable Banach space $Y$ without the approximation property, and for such a $Y$ there is, by a theorem of Grothendieck, a Banach space $X$ and a compact operator from $X$ to $Y$ that is not a limit of operators of finite rank. The construction is long and is not part of the course.

^pf-55-3
