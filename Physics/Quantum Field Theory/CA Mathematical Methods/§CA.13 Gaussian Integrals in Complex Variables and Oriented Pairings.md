---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.13
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors|§CA.12]] · ↑ [[· CA Mathematical Methods]] · [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine|§CA.14]] →

*Sources: Yu Zhao-Huan, 量子场论讲义, §11.2.6, eqs. (11.245)–(11.268) (the Gaussian integral over complex variables for a Hermitian positive-definite matrix, and its form with linear terms; page images of the current build checked) · PHY 513, Problem Set 14 (optional), Problem 1 (statement: "We can treat $\phi$ and $\phi^\ast$ as independent variables so we can also introduce an independent source for each") · the statements for a complex symmetric matrix and for two independent linear terms, the oriented pairings and their number, and all proofs are written here from [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]] and [[§CA.8 Pairings, Diagrams and Symmetry Factors|§CA.8]]; checked in `qft-C/tools/release1415/verify_A.py` (blocks A1, A2).*

A complex variable is two real ones, and a Gaussian integral over $\mathbb C^N$ is a Gaussian integral over $\mathbb R^{2N}$ ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]]). Written in the variables $z$ and $\bar z$ it has three features that the real integral lacks: the determinant of the kernel appears to the power $-1$ instead of $-\frac12$ ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-1|Theorem §CA.13.1]]); the linear terms that multiply $z$ and $\bar z$ can be chosen independently of each other ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-2|Theorem §CA.13.2]]); and a moment is a sum over the pairings that join a $z$ to a $\bar z$ only, the oriented pairings ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-3|Def. §CA.13.3]], [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]]), of which there are $n!$ for $n$ factors of each kind, against $(2n - 1)!!$ pairings of all $2n$ factors ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-3|Theorem §CA.13.3]]). The functional form of the moment formula is [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-6|Theorem §CA.13.6]].

**Setup.** The conventions of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]]: columns, $\xi^TM\xi = \sum_{i,j}\xi_iM_{ij}\xi_j$, a complex matrix $B$ is **symmetric** if $B^T = B$, and "positive-definite real part" means that the real symmetric matrix $\operatorname{Re}B$ is positive definite. For $z \in \mathbb C^N$ the bar denotes the complex conjugate, $\bar z_i = \overline{z_i}$, and $\bar z^TBz = \sum_{i,j}\bar z_iB_{ij}z_j$. The vectors $\bar a, b \in \mathbb C^N$ of the linear terms are two independent vectors: the bar on $\bar a$ is part of its name, and $\bar a$ is not assumed to be the conjugate of $b$.

## Gaussian integrals over complex variables

> [!definition] Definition §CA.13.1: The Measure on Complex Variables
> For $z = (z_1, \dots, z_N) \in \mathbb C^N$ with $z_i = x_i + iy_i$, $x_i, y_i$ real,
>
> $$
> d^{2N}z \equiv \prod_{i=1}^N dx_i\,dy_i ,
> $$
>
> the Lebesgue measure of $\mathbb R^{2N}$. With the real variables $\xi^1 = \sqrt2\operatorname{Re}z$ and $\xi^2 = \sqrt2\operatorname{Im}z$, so that
>
> $$
> z = \frac{\xi^1 + i\xi^2}{\sqrt2} , \qquad \bar z = \frac{\xi^1 - i\xi^2}{\sqrt2} ,
> $$
>
> it is $d^{2N}z = 2^{-N}\,d^N\xi^1\,d^N\xi^2$.
>
> *Source: written here · Yu §11.2.6, eqs. (11.250)–(11.252), uses the measure $d^Nv\,d^Nv^\ast = \prod_i(dv_i\,dv_i^\ast)$ with $dv_i\,dv_i^\ast = 2\,dv_{{\rm R},i}\,dv_{{\rm I},i}$, which is $2^N\,d^{2N}z$*

^def-ca-13-1

> [!theorem] Theorem §CA.13.1: The Gaussian Integral over Complex Variables
> Let $B$ be a complex symmetric $N\times N$ matrix with positive-definite real part. Then
>
> $$
> \int_{\mathbb C^N}d^{2N}z\;e^{-\bar z^TBz} = \frac{\pi^N}{\det B} ,
> $$
>
> and the integral converges absolutely.
>
> 1. **Two real integrals.** In the variables of [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-1|Def. §CA.13.1]], $\bar z^TBz = \frac12\,\xi^{1T}B\,\xi^1 + \frac12\,\xi^{2T}B\,\xi^2$: the integral is the product of two copies of the real integral of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]].
> 2. **The power of the determinant.** Each copy gives $(\det B)^{-1/2}$. A complex variable counts as two real ones, and the determinant appears to the power $-1$.
> 3. **Hermitian kernels.** The same formula holds for a Hermitian positive-definite $B$ (Yu (11.261), in his measure: $(2\pi)^N/\det B$), proved there by a unitary change of variables; it is cited and not used in these notes. For a real symmetric positive-definite $B$ the two statements coincide.
>
> *Source: Yu §11.2.6, eqs. (11.247)–(11.261) (Hermitian positive-definite $B$; item 3) · the statement for a complex symmetric $B$ and the proof written here; checked numerically for $N = 1$ with a complex $B$ (`verify_A.py`, A1)*

^thm-ca-13-1

> [!derivation]- Derivation
> **Step 1** (the exponent in real variables). Substitute $z = (\xi^1 + i\xi^2)/\sqrt2$ and $\bar z = (\xi^1 - i\xi^2)/\sqrt2$ and expand the product into its four terms:
>
> $$
> \bar z^TBz = \tfrac12\bigl(\xi^1 - i\xi^2\bigr)^TB\,\bigl(\xi^1 + i\xi^2\bigr) = \tfrac12\,\xi^{1T}B\,\xi^1 + \tfrac12\,\xi^{2T}B\,\xi^2 + \tfrac i2\bigl(\xi^{1T}B\,\xi^2 - \xi^{2T}B\,\xi^1\bigr) .
> $$
>
> **Step 2** (the cross terms cancel). $\xi^{2T}B\,\xi^1$ is a number, equal to its transpose $\xi^{1T}B^T\xi^2 = \xi^{1T}B\,\xi^2$ because $B^T = B$. The bracket is zero. This is item 1, and it is the only place where the symmetry of $B$ is used.
>
> **Step 3** (the measure). By [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-1|Def. §CA.13.1]], $d^{2N}z = 2^{-N}d^N\xi^1\,d^N\xi^2$ (the change of variables $x = \xi^1/\sqrt2$, $y = \xi^2/\sqrt2$ has the constant Jacobian $(1/\sqrt2)^{2N}$).
>
> **Step 4** (two real Gaussians). The integrand factorizes, and each factor is the integral of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]], 1 with $M = B$:
>
> $$
> \int d^{2N}z\;e^{-\bar z^TBz} = 2^{-N}\Bigl(\int d^N\xi^1\,e^{-\frac12\xi^{1T}B\xi^1}\Bigr)\Bigl(\int d^N\xi^2\,e^{-\frac12\xi^{2T}B\xi^2}\Bigr) = 2^{-N}\,\frac{(2\pi)^{N/2}}{\sqrt{\det B}}\cdot\frac{(2\pi)^{N/2}}{\sqrt{\det B}} = \frac{\pi^N}{\det B} .
> $$
>
> The two roots are the same number ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-1|Def. §CA.11.1]]), and their product is $\det B$. Absolute convergence is that of each factor.
>
> **What the derivation shows.**
> - ⚑ By-product: for a matrix that is not symmetric the cross term of Step 1 does not cancel, and the two real integrals do not separate; the Hermitian case needs a different argument (item 3).
> - No choice of a root of $\det B$ remains in the result.

^der-ca-13-1

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-1|Def. §CA.13.1]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-1|Def. §CA.11.1]]

> [!theorem] Theorem §CA.13.2: Two Independent Linear Terms
> Let $B$ be complex symmetric with positive-definite real part, and let $\bar a, b \in \mathbb C^N$ be any two vectors. Then
>
> $$
> \int_{\mathbb C^N}d^{2N}z\;e^{-\bar z^TBz + \bar a^Tz + \bar z^Tb} = \frac{\pi^N}{\det B}\;e^{\bar a^TB^{-1}b} .
> $$
>
> 1. **Completing the square.** For all $z, \bar z, \bar a, b$, treated as four independent vectors,
>
> $$
> -\bar z^TBz + \bar a^Tz + \bar z^Tb = -\bigl(\bar z - B^{-1}\bar a\bigr)^TB\,\bigl(z - B^{-1}b\bigr) + \bar a^TB^{-1}b .
> $$
>
> 2. **Two shifts.** The exponent is stationary at $z_\ast = B^{-1}b$ and $\bar z_\ast = B^{-1}\bar a$. These two vectors are complex conjugates of each other only in special cases, for instance when $B$ is real and $\bar a = \overline b$. In general the "shift of $\bar z$" is not the conjugate of the "shift of $z$": the statement is about the two real integration variables $\xi^1, \xi^2$, each of which is shifted by a complex vector, as [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]] allows.
> 3. **Bilinear, not quadratic.** The result depends on the linear terms only through the bilinear form $\bar a^TB^{-1}b$. It contains no term with two $\bar a$'s or two $b$'s.
> 4. **Conjugate linear terms.** For $\bar a = \overline u$, $b = u$ and Hermitian positive-definite $B$ this is Yu (11.262), $\frac{(2\pi)^N}{\det B}\exp[(u, B^{-1}u)]$ in his measure.
>
> *Source: Yu §11.2.6, eqs. (11.262)–(11.266) (conjugate linear terms, Hermitian $B$) · PHY 513, Problem Set 14 (optional), Problem 1 (statement: independent sources) · the statement with two independent vectors and the proof written here; checked symbolically, and numerically for $N = 1$ with complex $B$ and unrelated complex $\bar a$, $b$ (`verify_A.py`, A1)*

^thm-ca-13-2

> [!derivation]- Derivation
> **Step 1** (item 1, expanded). With $w = z - B^{-1}b$ and $\bar w = \bar z - B^{-1}\bar a$,
>
> $$
> \bar w^TBw = \bar z^TBz - \bar z^TB\,B^{-1}b - \bigl(B^{-1}\bar a\bigr)^TBz + \bigl(B^{-1}\bar a\bigr)^TB\,B^{-1}b = \bar z^TBz - \bar z^Tb - \bar a^Tz + \bar a^TB^{-1}b ,
> $$
>
> using $(B^{-1}\bar a)^TB = \bar a^T(B^{-1})^TB = \bar a^T$, since $B^{-1}$ is symmetric with $B$. Moving the terms across gives item 1.
>
> **Step 2** (the linear terms in real variables). With $z = (\xi^1 + i\xi^2)/\sqrt2$,
>
> $$
> \bar a^Tz + \bar z^Tb = \frac{(\bar a + b)^T}{\sqrt2}\,\xi^1 + \frac{i(\bar a - b)^T}{\sqrt2}\,\xi^2 \equiv j_1^T\xi^1 + j_2^T\xi^2 , \qquad j_1 = \frac{\bar a + b}{\sqrt2} , \quad j_2 = \frac{i(\bar a - b)}{\sqrt2} .
> $$
>
> **Step 3** (two real Gaussians with linear terms). By [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^der-ca-13-1|Derivation §CA.13.1]], Steps 1–3, and [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]] for each factor, with the complex vectors $j_1$, $j_2$:
>
> $$
> \int d^{2N}z\;e^{-\bar z^TBz + \bar a^Tz + \bar z^Tb} = 2^{-N}\,\frac{(2\pi)^{N/2}}{\sqrt{\det B}}\,e^{\frac12j_1^TB^{-1}j_1}\cdot\frac{(2\pi)^{N/2}}{\sqrt{\det B}}\,e^{\frac12j_2^TB^{-1}j_2} = \frac{\pi^N}{\det B}\;e^{\frac12j_1^TB^{-1}j_1 + \frac12j_2^TB^{-1}j_2} .
> $$
>
> **Step 4** (the exponent). With $C = B^{-1}$, symmetric, so that $\bar a^TCb = b^TC\bar a$:
>
> $$
> \tfrac12j_1^TCj_1 + \tfrac12j_2^TCj_2 = \tfrac14\bigl[(\bar a + b)^TC(\bar a + b) - (\bar a - b)^TC(\bar a - b)\bigr] = \tfrac14\bigl[2\,\bar a^TCb + 2\,b^TC\bar a\bigr] = \bar a^TCb .
> $$
>
> The terms $\bar a^TC\bar a$ and $b^TCb$ cancel between the two factors: item 3.
>
> **Step 5** (item 2). Differentiating item 1 with respect to $\bar z$ and $z$ gives $B(z - B^{-1}b) = 0$ and $(\bar z - B^{-1}\bar a)^TB = 0$. The two integrals of Step 3 have their stationary points at $\xi^1_\ast = B^{-1}j_1$ and $\xi^2_\ast = B^{-1}j_2$, complex vectors, and $(\xi^1_\ast + i\xi^2_\ast)/\sqrt2 = B^{-1}(j_1 + ij_2)/\sqrt2 = B^{-1}b$, $(\xi^1_\ast - i\xi^2_\ast)/\sqrt2 = B^{-1}\bar a$.
>
> **What the derivation shows.**
> - ⚑ By-product: "treating $z$ and $\bar z$ as independent variables" is a statement about the integrand, which is an analytic function of the two real variables $\xi^1$, $\xi^2$ continued to complex values; the integration is over real $\xi^1$, $\xi^2$ throughout.
> - The factor in front does not depend on $\bar a$ or $b$.

^der-ca-13-2

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-1|Theorem §CA.13.1]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]]

> [!definition] Definition §CA.13.2: Gaussian Average over Complex Variables
> For $B$ complex symmetric with positive-definite real part and a polynomial $F$ in $z$ and $\bar z$,
>
> $$
> \langle F\rangle_B \equiv \frac{\displaystyle\int d^{2N}z\;F(z, \bar z)\,e^{-\bar z^TBz}}{\displaystyle\int d^{2N}z\;e^{-\bar z^TBz}} .
> $$
>
> It is the average of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-2|Def. §CA.11.2]] over the $2N$ real variables $(\xi^1, \xi^2)$ with the block-diagonal kernel $\operatorname{diag}(B, B)$.
>
> *Source: written here*

^def-ca-13-2

## Oriented pairings

> [!definition] Definition §CA.13.3: Oriented Pairing
> Let $X$ and $Y$ be disjoint finite sets. An **oriented pairing** of $(X, Y)$ is a pairing of $X \sqcup Y$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]) each of whose blocks contains one element of $X$ and one element of $Y$. Equivalently, it is a bijection $\sigma: X \to Y$, with the blocks $\{x, \sigma(x)\}$, $x \in X$. $\mathcal P_{\to}(X, Y)$ denotes the set of oriented pairings.
>
> In graph theory an oriented pairing is a perfect matching of the complete bipartite graph on $X$ and $Y$.
>
> *Source: written here · the physical instance, lines "oriented in the direction of the charge flow": PHY 513, Problem Set 8, Problem 1(b) (statement)*

^def-ca-13-3

> [!theorem] Theorem §CA.13.3: The Number of Oriented Pairings
> Let $X$, $Y$ be disjoint finite sets.
>
> 1. If $|X| \ne |Y|$, there is no oriented pairing: $\mathcal P_\to(X, Y) = \varnothing$.
> 2. If $|X| = |Y| = n$, then $|\mathcal P_\to(X, Y)| = n!$.
> 3. Among the $(2n - 1)!!$ pairings of the $2n$ elements of $X \sqcup Y$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]]) the oriented ones are the fraction
>
> $$
> \frac{n!}{(2n - 1)!!} = \frac{2^n\,(n!)^2}{(2n)!} .
> $$
>
> | $n$ | 1 | 2 | 3 | 4 | 5 |
> |---|---|---|---|---|---|
> | oriented pairings, $n!$ | 1 | 2 | 6 | 24 | 120 |
> | all pairings of $2n$ elements, $(2n - 1)!!$ | 1 | 3 | 15 | 105 | 945 |
>
> *Source: written here; checked by enumerating all pairings for $n \le 5$ (`verify_A.py`, A2)*

^thm-ca-13-3

> [!derivation]- Derivation
> **Step 1** (item 1). The blocks of an oriented pairing are disjoint, each contains exactly one element of $X$ and one of $Y$, and together they cover $X \sqcup Y$: the number of blocks equals $|X|$ and equals $|Y|$.
>
> **Step 2** (item 2, by induction on $n$). For $n = 0$ there is one oriented pairing, the empty one, and $0! = 1$. Let $n \ge 1$ and fix $x_0 \in X$. An oriented pairing is the same thing as a choice of the partner $y \in Y$ of $x_0$ ($n$ choices) together with an oriented pairing of $(X \setminus \{x_0\}, Y \setminus \{y\})$, and different choices give different pairings. By the induction hypothesis the number is $n\cdot(n - 1)! = n!$.
>
> **Step 3** (item 3). By [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]], $(2n - 1)!! = (2n)!/(2^nn!)$, so $n!/(2n - 1)!! = 2^n(n!)^2/(2n)!$.
>
> **What the derivation shows.**
> - The first choice is among $n$ partners, where an unrestricted pairing offers $2n - 1$: at every step about half of the partners are forbidden, and the fraction of item 3 falls roughly like $2^{-n}$.

^der-ca-13-3

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-3|Def. §CA.13.3]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]]

## Moments

> [!theorem] Theorem §CA.13.4: Averages of Two Complex Variables
> For $B$ complex symmetric with positive-definite real part and the average of [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-2|Def. §CA.13.2]],
>
> $$
> \langle z_i\,\bar z_j\rangle_B = (B^{-1})_{ij} , \qquad \langle z_i\,z_j\rangle_B = 0 , \qquad \langle\bar z_i\,\bar z_j\rangle_B = 0 .
> $$
>
> *Source: written here from [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], 2 · Yu §11.2.6, eq. (11.271), for its use · checked (`verify_A.py`, A3.25)*

^thm-ca-13-4

> [!derivation]- Derivation
> **Step 1** (the averages of the real variables). The kernel in the $2N$ real variables $(\xi^1, \xi^2)$ is $\operatorname{diag}(B, B)$ ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-1|Theorem §CA.13.1]], 1), with inverse $\operatorname{diag}(B^{-1}, B^{-1})$. By [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], 2,
>
> $$
> \langle\xi^1_i\xi^1_j\rangle = (B^{-1})_{ij} , \qquad \langle\xi^2_i\xi^2_j\rangle = (B^{-1})_{ij} , \qquad \langle\xi^1_i\xi^2_j\rangle = 0 .
> $$
>
> **Step 2** (combine). With $z = (\xi^1 + i\xi^2)/\sqrt2$:
>
> $$
> \langle z_iz_j\rangle = \tfrac12\bigl[\langle\xi^1_i\xi^1_j\rangle - \langle\xi^2_i\xi^2_j\rangle + i\langle\xi^1_i\xi^2_j\rangle + i\langle\xi^2_i\xi^1_j\rangle\bigr] = \tfrac12\bigl[(B^{-1})_{ij} - (B^{-1})_{ij}\bigr] = 0 ,
> $$
>
> $$
> \langle z_i\bar z_j\rangle = \tfrac12\bigl[\langle\xi^1_i\xi^1_j\rangle + \langle\xi^2_i\xi^2_j\rangle - i\langle\xi^1_i\xi^2_j\rangle + i\langle\xi^2_i\xi^1_j\rangle\bigr] = \tfrac12\bigl[(B^{-1})_{ij} + (B^{-1})_{ij}\bigr] = (B^{-1})_{ij} ,
> $$
>
> and $\langle\bar z_i\bar z_j\rangle$ is the first line with $i \to -i$.
>
> **What the derivation shows.**
> - The average of two $z$'s vanishes by a cancellation between the real and the imaginary parts, which have the same kernel and enter $z^2$ with opposite signs.

^der-ca-13-4

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-1|Theorem §CA.13.1]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]]

> [!theorem] Theorem §CA.13.5: Moments of a Complex Gaussian Are Sums over Oriented Pairings
> Let $B$ be complex symmetric with positive-definite real part, $C = B^{-1}$ and $G(\bar a, b) = e^{\bar a^TCb}$.
>
> 1. **Moments as derivatives.** For all indices $i_1, \dots, i_n$ and $j_1, \dots, j_m$,
>
> $$
> \langle z_{i_1}\cdots z_{i_n}\,\bar z_{j_1}\cdots\bar z_{j_m}\rangle_B = \frac{\partial}{\partial\bar a_{i_1}}\cdots\frac{\partial}{\partial\bar a_{i_n}}\,\frac{\partial}{\partial b_{j_1}}\cdots\frac{\partial}{\partial b_{j_m}}\,G(\bar a, b)\Big|_{\bar a = b = 0} .
> $$
>
> 2. **Selection rule.** The moment vanishes unless $n = m$.
> 3. **Oriented pairings.** For $n = m$ it is the sum over the bijections from the $z$ positions to the $\bar z$ positions, the oriented pairings of [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-3|Def. §CA.13.3]]:
>
> $$
> \langle z_{i_1}\cdots z_{i_n}\,\bar z_{j_1}\cdots\bar z_{j_n}\rangle_B = \sum_{\sigma\in S_n}\;\prod_{k=1}^n C_{i_k\,j_{\sigma(k)}} .
> $$
>
> It has $n!$ terms ([[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-3|Theorem §CA.13.3]]), each with coefficient 1; it is the permanent of the $n\times n$ matrix with entries $C_{i_kj_l}$.
>
> *Source: Yu §11.2.6, eq. (11.236) (the correlation functions as derivatives with respect to the two sources), for its use · statement and proof written here, by the counting argument that the user's PHY 513 notes give for the real case (Lectures 23–24 update, App. A, "Moments") · checked symbolically for $n \le 3$ (`verify_A.py`, A2.7)*

^thm-ca-13-5

> [!derivation]- Derivation
> **Step 1** (item 1). Write $I(\bar a, b)$ for the left side of [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-2|Theorem §CA.13.2]]. The integrand and its derivatives with respect to $\bar a$ and $b$ are bounded in modulus, for $\bar a, b$ in a bounded set, by a polynomial times an integrable Gaussian, so the derivatives may be taken inside the integral ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2). Each $\partial/\partial\bar a_i$ brings down a factor $z_i$ and each $\partial/\partial b_j$ a factor $\bar z_j$. By [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-2|Theorem §CA.13.2]], $I(\bar a, b) = I(0, 0)\,G(\bar a, b)$; divide by $I(0, 0)$.
>
> **Step 2** (only one term of the exponential survives). $G = \sum_{p=0}^\infty\frac{1}{p!}\bigl(\bar a^TCb\bigr)^p$, and the term with index $p$ is a polynomial homogeneous of degree $p$ in $\bar a$ and of degree $p$ in $b$. After $n$ derivatives with respect to components of $\bar a$ and $m$ with respect to components of $b$, evaluated at zero, a homogeneous polynomial contributes only if its degree in $\bar a$ is exactly $n$ and its degree in $b$ exactly $m$. So the result is zero unless $n = m$ (item 2), and for $n = m$ only the term $p = n$ contributes:
>
> $$
> \frac{1}{n!}\Bigl(\sum_{i,j}\bar a_iC_{ij}b_j\Bigr)^n .
> $$
>
> **Step 3** (distribute the derivatives). The term is a product of $n$ identical factors $\bar a^TCb$, each linear in $\bar a$ and linear in $b$. By the product rule each of the $n$ derivatives $\partial/\partial\bar a_{i_k}$ must act on a different factor, and likewise each $\partial/\partial b_{j_l}$: a factor on which two derivatives of the same kind act gives zero, and a factor left without one of the two kinds still contains a component of $\bar a$ or $b$ and vanishes at zero. The surviving terms are labelled by a bijection $\pi$ from $\{1, \dots, n\}$ to the factors (where the $\bar a$-derivatives act) and a bijection $\rho$ (where the $b$-derivatives act); the factor that receives $\partial/\partial\bar a_{i_k}$ and $\partial/\partial b_{j_l}$ becomes $C_{i_kj_l}$:
>
> $$
> \frac{1}{n!}\sum_{\pi,\rho}\;\prod_{k=1}^nC_{i_k\,j_{\rho^{-1}(\pi(k))}} .
> $$
>
> **Step 4** (count). The product depends on $(\pi, \rho)$ only through $\sigma = \rho^{-1}\circ\pi \in S_n$, and each $\sigma$ arises from exactly $n!$ pairs $(\pi, \rho)$ (choose $\pi$ freely; then $\rho = \pi\circ\sigma^{-1}$). The $n!$ cancels the prefactor $\frac{1}{n!}$: item 3.
>
> **What the derivation shows.**
> - The $n!$ of the prefactor counts the orders in which the $n$ pairs can be assigned to the $n$ factors. In the real case the corresponding number is $2^{n/2}(n/2)!$ for $n$ variables, the extra $2^{n/2}$ counting the two ends of each pair, which are of the same kind there ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^der-ca-11-5b|Derivation §CA.11.5 (second route)]]). Here the two ends of a pair are of different kinds and there is no such factor: the exponent $\bar a^TCb$ has no $\frac12$.
> - Each oriented pairing occurs once whether or not some indices coincide.

^der-ca-13-5

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-2|Theorem §CA.13.2]], [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-2|Def. §CA.13.2]], [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^def-ca-13-3|Def. §CA.13.3]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]

> [!example] Example §CA.13.1: Two and Three Pairs
> With $C = B^{-1}$:
>
> $$
> \langle z_1z_2\,\bar z_3\bar z_4\rangle_B = C_{13}C_{24} + C_{14}C_{23} ,
> $$
>
> two terms; the third pairing of four objects, $\{1, 2\}\{3, 4\}$, joins two $z$'s and is absent. For three pairs,
>
> $$
> \langle z_1z_2z_3\,\bar z_4\bar z_5\bar z_6\rangle_B = C_{14}C_{25}C_{36} + C_{14}C_{26}C_{35} + C_{15}C_{24}C_{36} + C_{15}C_{26}C_{34} + C_{16}C_{24}C_{35} + C_{16}C_{25}C_{34} ,
> $$
>
> six terms, one for each permutation of $(4, 5, 6)$, out of the fifteen pairings of six objects.
>
> *Source: written here from [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]]; checked symbolically (`verify_A.py`, A2.7, A3.15, A3.18)*

^ex-ca-13-1

> [!theorem] Theorem §CA.13.6: Derivatives of the Exponential of a Bilinear Functional
> Let $A(x, y)$ be a kernel, $\bar J$ and $J$ two independent functions, and
>
> $$
> G[\bar J, J] = \exp\Bigl[\iint d^dx\,d^dy\;\bar J(x)\,A(x, y)\,J(y)\Bigr] .
> $$
>
> Then, with the functional derivative of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]] taken with respect to $\bar J$ and $J$ separately,
>
> 1. $\dfrac{\delta G}{\delta\bar J(x)} = \Bigl(\displaystyle\int d^dy\,A(x, y)J(y)\Bigr)G$ and $\dfrac{\delta G}{\delta J(y)} = \Bigl(\displaystyle\int d^dx\,\bar J(x)A(x, y)\Bigr)G$;
> 2. $\dfrac{\delta^2G}{\delta\bar J(x)\,\delta J(y)}\Big|_0 = A(x, y)$, and $\dfrac{\delta^2G}{\delta\bar J(x_1)\,\delta\bar J(x_2)}\Big|_0 = 0 = \dfrac{\delta^2G}{\delta J(y_1)\,\delta J(y_2)}\Big|_0$;
> 3. for $n$ derivatives with respect to $\bar J$ and $m$ with respect to $J$,
>
> $$
> \frac{\delta^{n+m}G}{\delta\bar J(x_1)\cdots\delta\bar J(x_n)\;\delta J(y_1)\cdots\delta J(y_m)}\Big|_{\bar J = J = 0} = \delta_{nm}\sum_{\sigma\in S_n}\;\prod_{k=1}^nA\bigl(x_k, y_{\sigma(k)}\bigr) .
> $$
>
> These are identities of distributions in the distinct points $x_1, \dots, x_n, y_1, \dots, y_m$, each product being a tensor product, as in [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-7|Theorem §CA.11.7]]. The kernel need not be symmetric.
>
> *Source: written here from [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]] and [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]] · the instances $n = m = 1, 2, 3, 4$ with $A = -D_F$ checked symbolically on finitely many points (`verify_A.py`, A3.12–A3.20)*

^thm-ca-13-6

> [!derivation]- Derivation
> **Step 1** (item 1). The exponent is linear in $\bar J$: by [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]], rule 2 with $f(x) = \int d^dy\,A(x, y)J(y)$, its derivative with respect to $\bar J(x)$ is $f(x)$; the chain rule (rule 4) gives the first formula. The second is the same with the roles of $\bar J$ and $J$ exchanged.
>
> **Step 2** (items 2 and 3). The steps of [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^der-ca-13-5|Derivation §CA.13.5]], Steps 2–4, apply word for word with $\bar a_i \to \bar J(x)$, $b_j \to J(y)$, $C_{ij} \to A(x, y)$, sums replaced by integrals and partial derivatives by functional derivatives: the term of order $p$ of the exponential is homogeneous of degree $p$ in $\bar J$ and in $J$; only $p = n = m$ survives; each factor $\iint\bar JAJ$ must receive one derivative of each kind, which turns it into $A(x_k, y_l)$ by rule 1 of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]] applied twice; and each bijection arises $n!$ times. On a lattice the statement is [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]] itself, with $\frac{\delta}{\delta J(x)} = \frac1\Delta\frac{\partial}{\partial J_i}$ ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]], 5).
>
> **What the derivation shows.**
> - Symmetry of the kernel is not needed, because the two arguments of $A$ are tied to functions of different kinds: $A(x_k, y_l)$ always has a $\bar J$ point first and a $J$ point second.

^der-ca-13-6

*Uses:* [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]]

> [!remark]- Connections
> - The real case, of which this section is the complex twin: the Gaussian integral with a linear term, its moments as sums over all pairings, and the exponential of a quadratic functional — [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-7|Theorem §CA.11.7]].
> - Pairings and their number $(2k - 1)!!$ — [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]].
> - For anticommuting variables the determinant moves to the numerator, and the sum over bijections acquires the sign of the permutation: a determinant in place of the permanent — [[§CB.23 Grassmann Algebras#^thm-cb-23-10|Theorem §CB.23.10]].
> - **Used in** (C18 places, Problem Set 14): Theorem §CA.13.2 — the generating functional of the complex scalar field with two sources, by shifting ([[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-4|Theorem §C18.12.4]], [[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-5|Theorem §C18.12.5]]); Theorem §CA.13.6 — its two-point and four-point functions and Wick's theorem for the complex field ([[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-6|Theorem §C18.12.6]], [[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-8|Theorem §C18.12.8]], [[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-9|Theorem §C18.12.9]]); Def. §CA.13.3, Theorem §CA.13.3 — the number of terms of the six- and eight-point functions ([[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-10|Theorem §C18.12.10]]); Theorem §CA.13.1 — the pair of real variables of each Fourier mode of a periodic path ([[§C18.13 Partition Functions as Euclidean Path Integrals꞉ the Bosonic Oscillator#^thm-c18-13-5|Theorem §C18.13.5]]).
