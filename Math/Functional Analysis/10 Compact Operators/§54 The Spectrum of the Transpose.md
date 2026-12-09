---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 54
tags: [functional-analysis, math556]
---
← [[§53 Approximation by Operators of Finite Rank]] · ↑ [[· 10 Compact Operators]] · [[§55 Bras, Kets, and the Riesz Map]] →

*Stage: maps — Thread: invertibility $\times$ functionals. $M$ is invertible if and only if $M'$ is, so $\sigma(M) = \sigma(M')$. The way back from $M'$ to $M$ goes through $M''$ (injective, closed range) and Hahn–Banach (onto). The parts of the spectrum need not agree: for the shifts, eigenvalues of one are residual spectrum of the other.*

*Lecture 25 (Thu Dec 3), third part. Source: handwritten notes of the lecture; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. The section was checked against Lax §20.1 and §20.2. The spectral theory of compact operators (Lax §21.2, Thm 8; not yet in these notes) compares a compact operator with its transpose, and this section supplies the comparison of the spectra.*

## Invertibility Passes Between $M$ and $M'$

> [!definition] Definition §54.1: Invertible Operator
> Let $X, Y$ be Banach spaces. An operator $M \in \mathcal{L}(X, Y)$ is **invertible** if it is one-to-one and onto.

^def-54-1

For $Y = X$ and $\lambda I - M$ in place of $M$ this is the notion of Definition [[§48 The Resolvent and the Spectrum#^def-48-1|§48.1]]. The inverse $M^{-1} : Y \to X$ of an invertible $M$ is linear and bounded, by Banach's inverse mapping theorem (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]).

> [!theorem] Lemma §54.1: If $M$ Has a Bounded Inverse, so Has $M'$
> Let $X, Y$ be normed linear spaces and $M \in \mathcal{L}(X, Y)$. Assume $M^{-1}$ exists and $M^{-1} \in \mathcal{L}(Y, X)$. Then $M' : Y' \to X'$ is invertible, $(M')^{-1} \in \mathcal{L}(X', Y')$, and
>
> $$
> (M')^{-1} = (M^{-1})' .
> $$
>
> For Banach spaces $X, Y$ the hypothesis $M^{-1} \in \mathcal{L}(Y, X)$ holds whenever $M$ is invertible (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]).
>
> *Source: Lecture 25 · HW12, Problem 1 · filled in*
>
> *Lax: §20.1, proof of Thm 3, (9)–(9$'$)*

^lem-54-1

> [!proof]+ Proof
> By hypothesis $M^{-1} \in \mathcal{L}(Y, X)$, with
>
> $$
> M M^{-1} = I_Y , \qquad M^{-1} M = I_X ,
> $$
>
> where $I_X$, $I_Y$ are the identities of $X$ and $Y$. By Proposition [[§46 The Transpose#^prop-46-7|§46.7]](1), $(M^{-1})' \in \mathcal{L}(X', Y')$; it is the candidate for the inverse of $M' \in \mathcal{L}(Y', X')$.
>
> *The transpose of an identity is the identity.* For $m \in X'$ and $x \in X$, by the definition of the transpose (Definition [[§46 The Transpose#^def-46-1|§46.1]]), $\langle x, (I_X)'m \rangle = \langle I_X x, m \rangle = \langle x, m \rangle$; two functionals that agree at every $x$ are equal, so $(I_X)' m = m$ and $(I_X)' = I_{X'}$. In the same way $(I_Y)' = I_{Y'}$.
>
> *Transposing the two identities.* By Proposition [[§46 The Transpose#^prop-46-13|§46.13]](2), $(NM)' = M'N'$ for composable bounded maps. Applied to $M M^{-1} = I_Y$ (first $M^{-1} : Y \to X$, then $M : X \to Y$) and to $M^{-1} M = I_X$ (first $M$, then $M^{-1}$),
>
> $$
> (M^{-1})'\, M' = (M M^{-1})' = (I_Y)' = I_{Y'} , \qquad M'\, (M^{-1})' = (M^{-1} M)' = (I_X)' = I_{X'} .
> $$
>
> *Conclusion.* The first identity says that $(M^{-1})'$ is a left inverse of $M'$, so $M'$ is one-to-one: if $M'\ell = 0$, then $\ell = (M^{-1})' M' \ell = 0$. The second says that it is a right inverse, so $M'$ is onto: every $m \in X'$ equals $M'\bigl( (M^{-1})' m \bigr)$. So $M' : Y' \to X'$ is invertible, and its inverse is the two-sided inverse $(M^{-1})'$, which belongs to $\mathcal{L}(X', Y')$.

^pf-54-1

*Uses:* [[§46 The Transpose#^prop-46-7|§46.7]], [[§46 The Transpose#^def-46-1|Def. §46.1]], [[§46 The Transpose#^prop-46-13|§46.13]]

> [!theorem] Proposition §54.2: $M$ is Invertible if and only if $M'$ is
> Let $X, Y$ be Banach spaces and $M \in \mathcal{L}(X, Y)$. Then $M : X \to Y$ is invertible if and only if $M' : Y' \to X'$ is invertible.
>
> *Source: Lecture 25*
>
> *Lax: §20.1, the observation in the proof of Thm 3*

^prop-54-2

> [!proof]+ Proof
> **($\Rightarrow$)** $M^{-1} \in \mathcal{L}(Y, X)$ by Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]], and Lemma [[§54 The Spectrum of the Transpose#^lem-54-1|§54.1]] applies.
>
> **($\Leftarrow$)** Assume $M' : Y' \to X'$ is invertible. $Y'$ and $X'$ are Banach spaces (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), so $(M')^{-1} \in \mathcal{L}(X', Y')$ (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]), and Lemma [[§54 The Spectrum of the Transpose#^lem-54-1|§54.1]], applied to $M' \in \mathcal{L}(Y', X')$, gives that $M'' : X'' \to Y''$ is invertible. Let $i : X \to X''$ and $j : Y \to Y''$ be the isometric embeddings; by Proposition [[§52 Schauder's Theorem#^prop-52-3|§52.3]],
>
> $$
> M''(i(x)) = j(Mx) \qquad \text{for all } x \in X .
> $$
>
> What has to be shown: $M : X \to Y$ is one-to-one and onto.
>
> **Step 1: $M$ is one-to-one.** Assume $Mx = 0$. Then $M''(i(x)) = j(Mx) = j(0) = 0$, so $i(x) = 0$ since $M''$ is one-to-one, and $x = 0$ since $\|x\| = \|i(x)\|$.
>
> **Step 2: $R(M)$ is closed.** That is: if $Mx_n \to y$ for some $y \in Y$, then $y = Mx_0$ for some $x_0 \in X$. It is enough to show that $\{x_n\}$ is Cauchy in $X$; norms in $X$ can be computed in $X''$, since $\|x_n - x_m\|_X = \|i(x_n) - i(x_m)\|_{X''}$. Since $M'' : X'' \to Y''$ is invertible and $X'', Y''$ are Banach spaces, its inverse $B = (M'')^{-1}$ belongs to $\mathcal{L}(Y'', X'')$ (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]), and $BM'' = I$. Then, by linearity of $i$, $j$, $M$ and the identity above,
>
> $$
> i(x_n - x_m) = BM''\, i(x_n - x_m) = B\, j\, M(x_n - x_m) ,
> $$
>
> so, as $i$ and $j$ are isometries,
>
> $$
> \begin{aligned}\|x_n - x_m\|_X &= \|i(x_n - x_m)\|_{X''} = \|B\, j(Mx_n - Mx_m)\|_{X''} \\
> &\le \|B\|\, \|j(Mx_n - Mx_m)\|_{Y''} = \|B\|\, \|Mx_n - Mx_m\|_Y .\end{aligned}
> $$
>
> Since $\{Mx_n\}$ converges, it is Cauchy, and so $\{x_n\}$ is Cauchy. $X$ is complete, so there is $x_0 \in X$ with $x_n \to x_0$. Since $M \in \mathcal{L}(X, Y)$ is continuous, $Mx_n \to Mx_0$, and by uniqueness of limits $y = Mx_0 \in R(M)$.
>
> **Step 3: $R(M) = Y$.** Assume not: $R(M) \subsetneq Y$. Choose $y_0 \in Y$ with $y_0 \notin R(M)$; then $y_0 \neq 0$, since $0 = M0 \in R(M)$. Let
>
> $$
> Y_1 = \operatorname{span}\{y_0, R(M)\} = \{ a y_0 + z : a \in \mathbb{F},\ z \in R(M) \} ,
> $$
>
> and define $\ell_0$ on $Y_1$ by
>
> $$
> \ell_0(y_0) = 1, \qquad \ell_0(y) = 0 \quad \text{for all } y \in R(M) ,
> $$
>
> that is, $\ell_0(a y_0 + z) = a$.
> This is well defined: if $a y_0 + z = a' y_0 + z'$ with $z, z' \in R(M)$ and $a \neq a'$, then $y_0 = (z' - z)/(a - a') \in R(M)$, which is false; so $a = a'$ (and then $z = z'$). It is linear, since $(a y_0 + z) + c\,(a' y_0 + z') = (a + c a') y_0 + (z + c z')$.
>
> *$\ell_0 \in Y_1'$.* Let $y = a y_0 + z \in Y_1$, $a \in \mathbb{F}$, $z \in R(M)$, so that $\ell_0(y) = a$. Let
>
> $$
> d = \operatorname{dist}(y_0, R(M)) = \inf_{z' \in R(M)} \|y_0 - z'\| .
> $$
>
> Then $d > 0$, since $R(M)$ is closed (Step 2) and $y_0 \notin R(M)$: if $d = 0$, there would be $z_n' \in R(M)$ with $z_n' \to y_0$, and then $y_0 \in \overline{R(M)} = R(M)$. Assume $a \neq 0$. Since $-z/a \in R(M)$,
>
> $$
> \|a y_0 + z\| = |a|\, \Bigl\| y_0 + \frac{z}{a} \Bigr\| \ge |a| \operatorname{dist}(y_0, R(M)) = |a|\, d .
> $$
>
> Hence
>
> $$
> |\ell_0(a y_0 + z)| = |a| = \frac1d\, |a|\, d \le \frac1d\, \|a y_0 + z\| ,
> $$
>
> and the inequality also holds for $a = 0$, when its left side is $0$. So $\ell_0$ is bounded on $Y_1$, with $\|\ell_0\| \le \frac1d$: $\ell_0 \in Y_1'$.
>
> *Extension.* By Hahn–Banach (Theorem [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]]), $\ell_0$ can be extended to $Y$ as a bounded linear functional, called $\ell$: $\ell \in Y'$, $\ell(z) = 0$ for all $z \in R(M)$, and $\ell \neq 0$ since $\ell(y_0) = 1$. Then
>
> $$
> \ell(Mx) = 0 \quad \forall x \in X \implies \langle Mx, \ell \rangle = \langle x, M'\ell \rangle = 0 \quad \forall x \in X \implies M'\ell = 0 \implies \ell = 0 ,
> $$
>
> where the last step holds because $M'$ is one-to-one. This contradicts $\ell \neq 0$. So $R(M) = Y$.
>
> By Steps 1 and 3, $M$ is one-to-one and onto: $M$ is invertible.

^pf-54-2

*Uses:* [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§54 The Spectrum of the Transpose#^lem-54-1|§54.1]], [[§31 Dual Spaces#^cor-31-1|§31.1]], [[§52 Schauder's Theorem#^prop-52-3|§52.3]], [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]]

> [!remark]- Connections
> - [[Banach's Inverse Mapping Theorem]] (Step 2), [[Hahn–Banach Theorem for Normed Spaces]] (Step 3), [[§52 Schauder's Theorem#^prop-52-3|Prop. §52.3]] (the way back from $M''$).
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t41|Technique 41]]; the same pattern proves Schauder's theorem, [[§52 Schauder's Theorem#^thm-52-5|Thm. §52.5]].

![[m556-54-1.svg]]

Step 3 of the proof. The functional $\ell_0$ vanishes on $R(M)$ and equals $1$ at $y_0$; its level sets are the translates of $R(M)$. It is bounded because $y_0$ keeps a positive distance $d$ from the closed set $R(M)$ (Step 2); if $R(M)$ were not closed, $d$ could be $0$, and then $\ell_0$ would not be bounded. (Not from lecture; figure added.)

> [!remark] Remark: Step 3 and the Closure of the Range
> Step 3 is a special case of the closure of the range (Corollary [[§46 The Transpose#^cor-46-10|§46.10]](1)): $\overline{R(M)} = {}^\perp N(M') = {}^\perp \{0\} = Y$, because $M'$ is one-to-one; with Step 2, $R(M) = Y$. Its proof, through Theorem [[§36 Duality in Normed Spaces#^thm-36-10|§36.10]], is the same Hahn–Banach argument. So the direction ($\Leftarrow$) has two halves of different kinds: the injectivity of $M'$ makes $R(M)$ dense, the estimate $\|x_n - x_m\| \le \|B\|\, \|Mx_n - Mx_m\|$ of Step 2, which comes from the invertibility of $M''$, makes $R(M)$ closed, and the injectivity of $M''$ makes $M$ one-to-one (Step 1).

^rem-54-1

> [!remark] Remark: The Reflexive Case
> If $X$ and $Y$ are reflexive, then $i$ and $j$ are onto, and by Proposition [[§52 Schauder's Theorem#^prop-52-3|§52.3]] $M = j^{-1} M'' i$ is a composition of three invertible maps when $M''$ is invertible; Steps 1–3 are then not needed. They are needed in general because $M''$ is invertible on all of $X''$, while $X$ fills only the closed subspace $i(X)$ (Lax, §20.1, proof of Thm 3).

^rem-54-2

## The Spectrum of the Transpose

> [!theorem] Lemma §54.3: The Transpose of $\lambda I - M$
> Let $X$ be a normed linear space, $M \in \mathcal{L}(X, X)$ and $\lambda \in \mathbb{F}$. Then $(\lambda I - M)' = \lambda I - M'$, where on the left $I$ is the identity of $X$ and on the right that of $X'$.
>
> *Source: not from lecture · filled in*

^lem-54-3

> [!proof]+ Proof
> Both sides are maps from $X'$ to $X'$. Let $\ell \in X'$ and $x \in X$. By the definition of the transpose (Definition [[§46 The Transpose#^def-46-1|§46.1]]) and the linearity of $\ell$,
>
> $$
> \langle x, (\lambda I - M)'\ell \rangle = \langle (\lambda I - M)x, \ell \rangle = \lambda\, \ell(x) - \ell(Mx) = \lambda \langle x, \ell \rangle - \langle x, M'\ell \rangle = \langle x, (\lambda I - M')\ell \rangle .
> $$
>
> Two functionals on $X$ that agree at every $x$ are equal: $(\lambda I - M)'\ell = (\lambda I - M')\ell$ for every $\ell \in X'$.

^pf-54-3

*Uses:* [[§46 The Transpose#^def-46-1|Def. §46.1]]

> [!theorem] Theorem §54.4: $\sigma(M) = \sigma(M')$
> Let $X$ be a Banach space over $\mathbb{C}$ and $M : X \to X$ a bounded linear map, with transpose $M' : X' \to X'$. Then
>
> $$
> \sigma(M) = \sigma(M') .
> $$
>
> *Source: Lecture 25*
>
> *Lax: §20.1, Thm 3*

^thm-54-4

> [!proof]+ Proof
> $X'$ is a Banach space over $\mathbb{C}$ (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), so $\sigma(M')$ is defined (Definitions [[§48 The Resolvent and the Spectrum#^def-48-1|§48.1]] and [[§48 The Resolvent and the Spectrum#^def-48-3|§48.3]]). Let $\lambda \in \mathbb{C}$. By Lemma [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]], $(\lambda I - M)' = \lambda I - M'$. By Proposition [[§54 The Spectrum of the Transpose#^prop-54-2|§54.2]] with $Y = X$, applied to $\lambda I - M \in \mathcal{L}(X, X)$, $\lambda I - M$ is invertible if and only if $(\lambda I - M)' = \lambda I - M'$ is invertible. So $\lambda \in \rho(M)$ if and only if $\lambda \in \rho(M')$: $\rho(M) = \rho(M')$, and taking complements in $\mathbb{C}$, $\sigma(M) = \sigma(M')$.

^pf-54-4

*Uses:* [[§31 Dual Spaces#^cor-31-1|§31.1]], [[§48 The Resolvent and the Spectrum#^def-48-1|Def. §48.1]], [[§48 The Resolvent and the Spectrum#^def-48-3|Def. §48.3]], [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]], [[§54 The Spectrum of the Transpose#^prop-54-2|§54.2]]

> [!remark]- Connections
> - Resolvent set and spectrum: [[§48 The Resolvent and the Spectrum#^def-48-1|Def. §48.1]], [[§48 The Resolvent and the Spectrum#^def-48-3|Def. §48.3]]; [[The Spectrum Is Nonempty, Closed and Bounded]].

The theorem says nothing about the parts of the spectrum (Definitions [[§48 The Resolvent and the Spectrum#^def-48-5|§48.5]]–[[§48 The Resolvent and the Spectrum#^def-48-7|§48.7]]), and they can differ. One relation holds in general.

> [!theorem] Corollary §54.5: Residual Spectrum of $M$ Consists of Eigenvalues of $M'$
> Let $X$ be a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$. Then $\sigma_r(M) \subset \sigma_p(M')$.
>
> *Source: not from lecture · filled in*

^cor-54-5

> [!proof]+ Proof
> Let $\lambda \in \sigma_r(M)$, so $\overline{R(\lambda I - M)} \neq X$ (Definition [[§48 The Resolvent and the Spectrum#^def-48-7|§48.7]]). By Corollary [[§46 The Transpose#^cor-46-10|§46.10]](1), $\overline{R(\lambda I - M)} = {}^\perp N((\lambda I - M)')$. If $N((\lambda I - M)')$ were $\{0\}$, this would be ${}^\perp\{0\} = X$. So $N((\lambda I - M)') \neq \{0\}$, and since $(\lambda I - M)' = \lambda I - M'$ (Lemma [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]]), there is $\ell \neq 0$ in $X'$ with $M'\ell = \lambda \ell$: $\lambda \in \sigma_p(M')$.

^pf-54-5

*Uses:* [[§48 The Resolvent and the Spectrum#^def-48-7|Def. §48.7]], [[§46 The Transpose#^cor-46-10|§46.10]], [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]]

> [!remark]- Connections
> - [[Null Spaces and Ranges of a Map and its Transpose]]; the closure of the range: [[§46 The Transpose#^cor-46-10|Cor. §46.10]].

> [!example] Example §54.1: The Spectrum of the Right Shift on $\ell^2$
> Let $L$ be the left shift of Example [[§50 The Spectral Radius#^ex-50-2|§50.2]] and $S$ the right shift (Example [[§45 Convergence of Operators#^ex-45-2|§45.2]]), both with entries indexed from $0$:
>
> $$
> L(a_0, a_1, a_2, \ldots) = (a_1, a_2, a_3, \ldots) , \qquad S(a_0, a_1, a_2, \ldots) = (0, a_0, a_1, \ldots) .
> $$
>
> Let $J : \ell^2 \to (\ell^2)'$, $(Jb)(a) = \sum_{k=0}^\infty a_k b_k$. Then:
>
> 1. $J$ is linear, isometric and onto;
> 2. $L' J = J S$ and $S' J = J L$: under $J$, the transpose of each shift is the other shift;
> 3. $\sigma(S) = \sigma(L) = \{ \lambda : |\lambda| \le 1 \}$;
> 4. $\sigma_p(S) = \varnothing$;
> 5. $\sigma_r(S) = \{ \lambda : |\lambda| < 1 \}$ and $\sigma_c(S) = \{ \lambda : |\lambda| = 1 \}$.
>
> So $S$ and the transpose $L'$ have the same spectrum as $L$, but the open disk, which is point spectrum of $L$, is residual spectrum of $S$.
>
> *Source: HW12, Problem 2 · filled in*
>
> *Lax: §20.2, (12), Thm 4, Exercise 2*

^ex-54-1

> [!proof]+ Proof
> (1) For $c \in \ell^2$ write $\ell_c(a) = \sum_k a_k \overline{c_k}$. By Example [[§31 Dual Spaces#^ex-31-1|§31.1]] (there with the entries indexed from $1$), every element of $(\ell^2)'$ is $\ell_c$ for a unique $c \in \ell^2$, with $\|\ell_c\| = \|c\|_2$. Let $\bar b = (\overline{b_0}, \overline{b_1}, \ldots)$. Then $(Jb)(a) = \sum_k a_k \overline{\overline{b_k}}$, that is, $Jb = \ell_{\bar b}$. Since $b \mapsto \bar b$ is a bijection of $\ell^2$ with $\|\bar b\|_2 = \|b\|_2$, $J$ is onto and $\|Jb\| = \|b\|_2$. $J$ is linear, since $\sum_k a_k (\beta b_k + \gamma c_k) = \beta \sum_k a_k b_k + \gamma \sum_k a_k c_k$ (the series converge absolutely, by Cauchy–Schwarz).
>
> (2) For $a, b \in \ell^2$, shifting the index of summation,
>
> $$
> \sum_{k=0}^\infty (La)_k\, b_k = \sum_{k=0}^\infty a_{k+1} b_k = \sum_{m=1}^\infty a_m b_{m-1} = \sum_{m=0}^\infty a_m (Sb)_m ,
> $$
>
> since $(Sb)_0 = 0$ and $(Sb)_m = b_{m-1}$ for $m \ge 1$. In terms of $J$: $(L'Jb)(a) = (Jb)(La) = (JSb)(a)$, so $L'J = JS$; and $(S'Jb)(a) = (Jb)(Sa) = \sum_m (Sa)_m b_m = \sum_k a_k (Lb)_k = (JLb)(a)$, by the same identity with the roles of $a$ and $b$ exchanged, so $S'J = JL$.
>
> (3) By (2), $L' = J S J^{-1}$, so for $\lambda \in \mathbb{C}$, $\lambda I - L' = J (\lambda I - S) J^{-1}$, since $\lambda I = J (\lambda I) J^{-1}$; here $J^{-1}$ exists and is linear by (1). As $J$ is a bijection, $\lambda I - L'$ is one-to-one and onto exactly when $\lambda I - S$ is. So $\sigma(S) = \sigma(L') = \sigma(L)$, by Theorem [[§54 The Spectrum of the Transpose#^thm-54-4|§54.4]], and $\sigma(L)$ is the closed unit disk (Example [[§50 The Spectral Radius#^ex-50-2|§50.2]](4)).
>
> (4) Let $(\lambda I - S)a = 0$, i.e. $\lambda a_0 = 0$ and $\lambda a_k = a_{k-1}$ for $k \ge 1$. If $\lambda = 0$, then $a_{k-1} = 0$ for all $k \ge 1$, so $a = 0$. If $\lambda \neq 0$, then $a_0 = 0$, and $a_k = a_{k-1}/\lambda = 0$ by induction on $k$. So $\lambda I - S$ is one-to-one for every $\lambda$, and $S$ has no eigenvalues.
>
> (5) Let $\lambda \in \sigma(S)$; by (4), $\lambda I - S$ is one-to-one, so $\lambda$ is in $\sigma_c(S)$ or $\sigma_r(S)$ according as $R(\lambda I - S)$ is dense or not (Proposition [[§48 The Resolvent and the Spectrum#^prop-48-4|§48.4]]). By Corollary [[§46 The Transpose#^cor-46-10|§46.10]](1) and Lemma [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]], $R(\lambda I - S)$ is dense if and only if $N(\lambda I - S') = \{0\}$: if $N(\lambda I - S') = \{0\}$, the closure is ${}^\perp\{0\} = \ell^2$; if it contains some $\ell \neq 0$, the closure lies in $\{ a : \ell(a) = 0 \} \neq \ell^2$. By (2), $\lambda I - S' = J (\lambda I - L) J^{-1}$, so $N(\lambda I - S') = J\bigl( N(\lambda I - L) \bigr)$, which is $\{0\}$ exactly when $\lambda$ is not an eigenvalue of $L$. By Example [[§50 The Spectral Radius#^ex-50-2|§50.2]](2) the eigenvalues of $L$ are the $\lambda$ with $|\lambda| < 1$. So for $|\lambda| < 1$ the range is not dense, $\lambda \in \sigma_r(S)$; for $|\lambda| = 1$ it is dense, $\lambda \in \sigma_c(S)$.

^pf-ex-54-1

*Uses:* [[§31 Dual Spaces#^ex-31-1|Ex. §31.1]], [[§54 The Spectrum of the Transpose#^thm-54-4|§54.4]], [[§50 The Spectral Radius#^ex-50-2|Ex. §50.2]], [[§48 The Resolvent and the Spectrum#^prop-48-4|§48.4]], [[§46 The Transpose#^cor-46-10|§46.10]], [[§54 The Spectrum of the Transpose#^lem-54-3|§54.3]]

> [!remark]- Connections
> - The left shift: [[§50 The Spectral Radius#^ex-50-2|Ex. §50.2]]; one-sided inverses of the shifts: [[§49 Elementary Spectral Theory#^ex-49-1|Ex. §49.1]]; their powers: [[§45 Convergence of Operators#^ex-45-1|Ex. §45.1]], [[§45 Convergence of Operators#^ex-45-2|Ex. §45.2]].
> - Point, continuous and residual spectrum: [[§48 The Resolvent and the Spectrum#^prop-48-4|Prop. §48.4]].

![[m556-54-2.svg]]

The spectra of the two shifts on $\ell^2$: the same closed unit disk (Theorem [[§54 The Spectrum of the Transpose#^thm-54-4|§54.4]]), divided differently. The open disk is point spectrum of $L$ (blue) and residual spectrum of $S$ (red), as Corollary [[§54 The Spectrum of the Transpose#^cor-54-5|§54.5]] predicts; the circle is continuous spectrum of both (green). (Not from lecture; figure added.)

> [!example] Example §54.2: The Spectrum of the Bilateral Shift
> Let $\ell^2(\mathbb{Z}) = \{ x = (a_n)_{n \in \mathbb{Z}} : \sum_{n \in \mathbb{Z}} |a_n|^2 < \infty \}$ and $(Rx)_n = a_{n-1}$ for all $n \in \mathbb{Z}$. Then
>
> $$
> \sigma(R) = \{ \lambda \in \mathbb{C} : |\lambda| = 1 \} ,
> $$
>
> and $R$ has no eigenvalues.
>
> *Source: HW12, Problem 3 · filled in*

^ex-54-2

> [!proof]+ Proof
> $\ell^2(\mathbb{Z})$ is a Hilbert space, with $(x, y) = \sum_{n \in \mathbb{Z}} a_n \overline{b_n}$ for $x = (a_n)$, $y = (b_n)$ (the series converges absolutely, by Cauchy–Schwarz): listing the entries in the order $a_0, a_1, a_{-1}, a_2, a_{-2}, \ldots$ is a linear bijection onto $\ell^2$ that preserves the norm, and $\ell^2$ is complete, so $\ell^2(\mathbb{Z})$ is complete. Let $(Lx)_n = a_{n+1}$. Both $R$ and $L$ are linear, and $\|Rx\| = \|Lx\| = \|x\|$, since they only renumber the entries; $RL = LR = I$. So $R$ is invertible with $R^{-1} = L$, and $\|R\| = \|L\| = 1$.
>
> *$|\lambda| > 1$.* $\sigma(R) \subset \{ |\lambda| \le \|R\| = 1 \}$ (Theorem [[§49 Elementary Spectral Theory#^thm-49-9|§49.9]]).
>
> *$|\lambda| < 1$.* Since $RL = I$,
>
> $$
> \lambda I - R = -R\, (I - \lambda L) .
> $$
>
> $\|\lambda L\| = |\lambda| < 1$, so $I - \lambda L$ is invertible (Lemma [[§49 Elementary Spectral Theory#^lem-49-3|§49.3]]), and $R$ is invertible; a product of invertible operators is invertible, so $\lambda \in \rho(R)$.
>
> *$|\lambda| = 1$.* For $N \ge 1$ let $x_N$ have the entries $\frac{\lambda^{-n}}{\sqrt{2N+1}}$ for $|n| \le N$ and $0$ otherwise; $\|x_N\| = 1$. The entries of $(\lambda I - R) x_N$ are $\lambda (x_N)_n - (x_N)_{n-1}$: for $-N < n \le N$ this is $\frac{\lambda \lambda^{-n} - \lambda^{-n+1}}{\sqrt{2N+1}} = 0$; for $n = -N$ it is $\frac{\lambda^{N+1}}{\sqrt{2N+1}}$, for $n = N + 1$ it is $-\frac{\lambda^{-N}}{\sqrt{2N+1}}$, and $0$ elsewhere. So
>
> $$
> \|(\lambda I - R) x_N\| = \sqrt{\frac{2}{2N+1}} \to 0 , \qquad \|x_N\| = 1 .
> $$
>
> By Lemma [[§48 The Resolvent and the Spectrum#^lem-48-3|§48.3]](2), with the unit vectors $x_N$, $\lambda \in \sigma(R)$.
>
> *No eigenvalues.* If $Rx = \lambda x$, then $a_{n-1} = \lambda a_n$ for all $n$, so $|a_n| = |\lambda|^{-n} |a_0|$ ($\lambda \neq 0$, as $R$ is one-to-one). If $a_0 \neq 0$, the terms $|a_n|^2$ do not tend to $0$ as $n \to \infty$ (when $|\lambda| \le 1$) or as $n \to -\infty$ (when $|\lambda| \ge 1$), so $x \notin \ell^2(\mathbb{Z})$. Hence $a_0 = 0$, and then all $a_n = 0$.

^pf-ex-54-2

*Uses:* [[§49 Elementary Spectral Theory#^thm-49-9|§49.9]], [[§49 Elementary Spectral Theory#^lem-49-3|§49.3]], [[§48 The Resolvent and the Spectrum#^lem-48-3|§48.3]]

Compared with the one-sided shifts of Example [[§54 The Spectrum of the Transpose#^ex-54-1|§54.1]], the bilateral shift loses nothing at the start of the sequence: it is invertible, and the open disk drops out of its spectrum; only the circle remains. There $\lambda I - R$ has approximate eigenvectors: the unit vectors $x_N$ of the proof, with $\|(\lambda I - R) x_N\| \to 0$, as for multiplication by $t$ in Proposition [[§48 The Resolvent and the Spectrum#^prop-48-5|§48.5]].
