---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.11
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.10 Weyl Ordering and the Midpoint Rule|§CA.10]] · ↑ [[· CA Mathematical Methods]] · [[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors|§CA.12]] →

*Sources: the user's PHY 513 notes, Lectures 23–24 update, Appendix A, section "Gaussian integrals in many variables; functional derivatives" (Principle "Gaussian integrals in $N$ variables" with its proof, Definition "Functional derivatives and functional determinants") · Yu Zhao-Huan, 量子场论讲义, §11.2.2, eqs. (11.132)–(11.134), and §11.2.3, eqs. (11.158)–(11.177) (page images of the current build checked) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §9.2, pp. 286–287, eq. (9.24), and pp. 289–290, eqs. (9.31)–(9.33) (page images checked) · PHY 513 Lecture 24 (Larsen, 2 Dec 2026), slides 9, 13, 14 · the normal form of Lemma §CA.11.2, the recursion in the proof of Theorem §CA.11.5, Theorems §CA.11.6–§CA.11.8 and the proofs are written here; every formula checked in `qft-C/tools/l24/verify.py` (block W1).*

The Gaussian integral in one variable ([[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]]) has a version in $N$ variables, in which the coefficient of the square becomes a symmetric matrix and the result is governed by its determinant and its inverse. This section proves that version in the three forms that are used: for a real positive-definite matrix ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]]), for a complex symmetric matrix whose real part is positive definite ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]]), and with a linear term added to the exponent ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]]). Differentiating the last formula with respect to the coefficients of the linear term gives all the moments of the Gaussian as sums over pairings ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]]). The second half carries the same statements to functions in place of vectors: the functional derivative ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]]), its rules, the derivatives of the exponential of a quadratic functional ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-7|Theorem §CA.11.7]]), and the precise sense, on a lattice, of the inverse and the determinant of a kernel ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-8|Theorem §CA.11.8]]). It is used for the Gaussian path integrals of [[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants|§C18.5]] and [[§C18.6 The Generating Functional and Wick's Theorem|§C18.6]]. The three tools that Lecture 25 adds for gauge fields, the delta function of a map with its Jacobian, a Gaussian integral with a null direction, and the inversion of a combination of complementary projectors, are the next section, [[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors|§CA.12]].

**Setup.** Vectors $\xi, \eta \in \mathbb R^N$ and $J \in \mathbb C^N$ are columns; $\xi^TM\xi = \sum_{i,j}\xi_iM_{ij}\xi_j$ and $J^T\xi = \sum_iJ_i\xi_i$, with no complex conjugation anywhere. A complex matrix $M$ is **symmetric** if $M^T = M$; then $M = A + iB$ with $A = \operatorname{Re}M$ and $B = \operatorname{Im}M$ real symmetric matrices. A real symmetric $A$ is **positive definite** if $\xi^TA\xi > 0$ for every real $\xi \ne 0$, equivalently if all its eigenvalues are positive ([[§25 Positive Operators#^ladr-7-38|LADR 7.38]], with the real spectral theorem, [[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]]). Roots of complex numbers with positive real part are principal roots (positive real part).

## Real kernels

> [!theorem] Theorem §CA.11.1: The Gaussian Integral with a Real Positive-Definite Kernel
> Let $M$ be a real symmetric positive-definite $N \times N$ matrix with eigenvalues $m_1, \dots, m_N > 0$. Then
>
> $$
> \int_{\mathbb R^N}d^N\xi\;e^{-\frac12\xi^TM\xi} = \frac{(2\pi)^{N/2}}{\sqrt{\det M}} , \qquad \int_{\mathbb R^N}d^N\xi\;e^{-\xi^TM\xi} = \prod_{k=1}^N\sqrt{\frac{\pi}{m_k}} = \frac{\pi^{N/2}}{\sqrt{\det M}} .
> $$
>
> The integrals converge absolutely. Apart from a power of $2\pi$ or $\pi$ that depends only on $N$, the value is one over the square root of the determinant of the matrix that multiplies the square.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, Principle "Gaussian integrals in $N$ variables" and its proof ("Real $M$, $J = 0$") · Yu §11.2.3, eqs. (11.160)–(11.164) · PS §9.2, pp. 286–287, eq. (9.24) · PHY 513 Lecture 24, slide 9 · checked numerically for $N = 3$ (`verify.py`)*

^thm-ca-11-1

> [!derivation]- Derivation
> **Step 1** (diagonalize). By the real spectral theorem ([[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]]) there is a real orthogonal matrix $O$, $O^TO = 1$, with
>
> $$
> O^TMO = \operatorname{diag}(m_1, \dots, m_N) , \qquad m_k > 0 .
> $$
>
> **Step 2** (change of variables). Substitute $\xi = O\eta$. The map is linear with Jacobian $|\det O| = 1$, because $(\det O)^2 = \det O^T\det O = \det(O^TO) = 1$ ([[§37 Determinants#^ladr-9-49|LADR Thm. 9.49]], [[§37 Determinants#^ladr-9-56|LADR Thm. 9.56]]); so $d^N\xi = d^N\eta$ ([[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]) and the domain $\mathbb R^N$ is mapped onto itself. The exponent becomes
>
> $$
> \xi^TM\xi = \eta^TO^TMO\,\eta = \sum_{k=1}^Nm_k\eta_k^2 .
> $$
>
> **Step 3** (factorize). The integrand is a product of functions of one variable each, positive and integrable, so the integral is the product of the one-dimensional integrals, each given by [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]] with $a = m_k/2$, $b = 0$:
>
> $$
> \int d^N\eta\;e^{-\frac12\sum_km_k\eta_k^2} = \prod_{k=1}^N\int_{-\infty}^\infty d\eta_k\,e^{-\frac12m_k\eta_k^2} = \prod_{k=1}^N\sqrt{\frac{2\pi}{m_k}} = \frac{(2\pi)^{N/2}}{\sqrt{m_1\cdots m_N}} .
> $$
>
> **Step 4** (the determinant). $m_1\cdots m_N = \det(O^TMO) = \det M$ ([[§37 Determinants#^ladr-9-49|LADR Thm. 9.49]] and $\det O^T\det O = 1$). This gives the first formula; the second is the first with $2M$ in place of $M$, since $\det(2M) = 2^N\det M$.
>
> **What the derivation shows.**
> - The left side does not refer to the eigenvectors: the diagonalization is used only to evaluate it. The answer depends on $M$ through $\det M$ alone.
> - ⚑ Assumption: $M$ is symmetric. For real $\xi$ only the symmetric part of a matrix enters $\xi^TM\xi$ → [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^cau-ca-11-1|Caution: Symmetric, not Hermitian]].

^der-ca-11-1

*Uses:* [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]], [[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§37 Determinants#^ladr-9-49|LADR Thm. 9.49]]

> [!caution] Caution: Symmetric, not Hermitian
> The integration variables are real, and $\xi^TM\xi$ contains no complex conjugate. For any matrix, $\xi^TM\xi = \xi^T\bigl(\tfrac12(M + M^T)\bigr)\xi$: the antisymmetric part drops out. A Hermitian matrix $M = S + iA_-$ ($S$ real symmetric, $A_-$ real antisymmetric) therefore gives $\xi^TM\xi = \xi^TS\xi$, and the Gaussian integral is $\pi^{N/2}/\sqrt{\det S}$, which is not $\pi^{N/2}/\sqrt{\det M}$ unless $A_- = 0$. Example: $M = \begin{pmatrix}2 & i\\ -i & 2\end{pmatrix}$ has $\det M = 3$, $\det S = 4$, and $\int d^2\xi\,e^{-\xi^TM\xi} = \pi/2$. The condition under which "one over the square root of the determinant" holds is that the kernel is symmetric; it may then be complex ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]]). A real symmetric matrix is both symmetric and Hermitian, which is the case in which the two words agree.
>
> *Source: written here; the example checked numerically (`verify.py`) · PS §9.2, p. 286 ("where $B$ is a symmetric matrix with eigenvalues $b_i$") · PHY 513 Lecture 24, slide 9 ("kernel = Hermitean matrix $M$")*

^cau-ca-11-1

## Complex symmetric kernels

> [!theorem] Lemma §CA.11.2: Normal Form of a Complex Symmetric Matrix with Positive-Definite Real Part
> Let $M = A + iB$ be a complex symmetric $N \times N$ matrix with $A = \operatorname{Re}M$ positive definite. Then:
>
> 1. There are a real invertible matrix $P$ and real numbers $c_1, \dots, c_N$ with
>
> $$
> P^TAP = 1 , \qquad P^TBP = \operatorname{diag}(c_1, \dots, c_N) , \qquad\text{so}\qquad P^TMP = \operatorname{diag}(1 + ic_1, \dots, 1 + ic_N) .
> $$
>
> 2. $|\det P| = (\det A)^{-1/2}$, and $\det M = \det A\,\prod_{k=1}^N(1 + ic_k) \ne 0$.
> 3. $M$ is invertible, and $M^{-1} = P\,\operatorname{diag}\bigl(\tfrac{1}{1 + ic_1}, \dots, \tfrac{1}{1 + ic_N}\bigr)P^T$ is symmetric.
> 4. The numbers $c_k$ are the eigenvalues of $A^{-1}B$; as a set with multiplicities they do not depend on the choice of $P$.
>
> *Source: written here (simultaneous diagonalization of two real quadratic forms, one of them positive definite); the user's PHY 513 notes, Lectures 23–24 update, App. A, prove $\det M \ne 0$ by a different argument, kept as Step 5 · checked numerically for $N = 2, 3, 4$ (`verify.py`)*

^lem-ca-11-2

> [!derivation]- Derivation
> **Step 1** (make $A$ the unit matrix). $A$ is real symmetric and positive definite, so it has a positive-definite real symmetric square root $A^{1/2}$ ([[§25 Positive Operators#^ladr-7-39|LADR 7.39]]), which is invertible; write $A^{-1/2}$ for its inverse, again real and symmetric. Then $A^{-1/2}AA^{-1/2} = 1$.
>
> **Step 2** (diagonalize what is left of $B$). $C = A^{-1/2}BA^{-1/2}$ is real and symmetric, since $C^T = A^{-1/2}B^TA^{-1/2} = C$. By the real spectral theorem ([[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]]) there is a real orthogonal $O$ with $O^TCO = \operatorname{diag}(c_1, \dots, c_N)$, $c_k$ real. Put $P = A^{-1/2}O$. Then
>
> $$
> P^TAP = O^TA^{-1/2}AA^{-1/2}O = O^TO = 1 , \qquad P^TBP = O^TCO = \operatorname{diag}(c_k) .
> $$
>
> **Step 3** (determinants). $\det P = \det A^{-1/2}\det O = \pm(\det A)^{-1/2}$. From $P^TMP = \operatorname{diag}(1 + ic_k)$: $(\det P)^2\det M = \prod_k(1 + ic_k)$, so $\det M = \det A\prod_k(1 + ic_k)$. Each factor has real part 1, so none vanishes.
>
> **Step 4** (the inverse). $M = (P^T)^{-1}\operatorname{diag}(1 + ic_k)P^{-1}$, hence $M^{-1} = P\operatorname{diag}\bigl(\tfrac{1}{1 + ic_k}\bigr)P^T$, whose transpose is itself.
>
> **Step 5** (invertibility, second argument: the notes'). If $Mv = 0$ for a complex $v \ne 0$, then $\bar v^TMv = 0$. But $\bar v^TMv = \bar v^TAv + i\,\bar v^TBv$, and both $\bar v^TAv$ and $\bar v^TBv$ are real because $A$ and $B$ are real symmetric; so the real part is $\bar v^TAv = (\operatorname{Re}v)^TA\operatorname{Re}v + (\operatorname{Im}v)^TA\operatorname{Im}v > 0$, a contradiction.
>
> **Step 6** (part 4). $A^{-1}B = A^{-1/2}\,C\,A^{1/2}$ is similar to $C$, so it has the same eigenvalues $c_k$ with the same multiplicities; they are defined by $M$ alone.
>
> **What the derivation shows.**
> - A complex symmetric matrix is in general not diagonalized by a unitary or by an orthogonal matrix. What is used here is a real congruence $M \mapsto P^TMP$, which is exactly what a linear change of real integration variables does to a quadratic form.
> - The positive-definite real part is what makes the construction possible; it is also what makes the Gaussian integral converge ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]]).

^der-ca-11-2

*Uses:* [[§25 Positive Operators#^ladr-7-39|LADR 7.39]], [[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]], [[§37 Determinants#^ladr-9-49|LADR Thm. 9.49]]

> [!definition] Definition §CA.11.1: The Square Root of the Determinant
> For a complex symmetric matrix $M = A + iB$ with positive-definite real part $A$, and $c_1, \dots, c_N$ the eigenvalues of $A^{-1}B$ ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], 4),
>
> $$
> \sqrt{\det M} \equiv \sqrt{\det A}\;\prod_{k=1}^N\sqrt{1 + ic_k} ,
> $$
>
> with the positive root of $\det A > 0$ and the principal roots of the numbers $1 + ic_k$. Its square is $\det M$ ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], 2); for real $M$ it is the positive root. It is the branch of the square root of $\det M$ that is continuous on the set of such matrices and positive on the real ones: that set is convex, hence connected, and a continuous square root of a function without zeros on a connected set is fixed by its value at one point.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A ("with $\sqrt{\det M}$ the branch continuous from the positive root at real positive-definite $M$") · the explicit form written here*

^def-ca-11-1

> [!theorem] Theorem §CA.11.3: The Gaussian Integral with a Complex Symmetric Kernel
> 1. Let $M$ be a complex symmetric $N \times N$ matrix whose real part is positive definite. Then, with the root of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-1|Def. §CA.11.1]],
>
> $$
> \int_{\mathbb R^N}d^N\xi\;e^{-\frac12\xi^TM\xi} = \frac{(2\pi)^{N/2}}{\sqrt{\det M}} ,
> $$
>
> and the integral converges absolutely, $\bigl|e^{-\frac12\xi^TM\xi}\bigr| = e^{-\frac12\xi^T(\operatorname{Re}M)\xi}$.
> 2. (Boundary case.) Let $K$ be a real symmetric invertible matrix with eigenvalues $\kappa_1, \dots, \kappa_N$ of either sign. For $\epsilon > 0$ the matrix $M_\epsilon = \epsilon\,1 + iK$ satisfies part 1, and
>
> $$
> \lim_{\epsilon\to0^+}\int_{\mathbb R^N}d^N\xi\;e^{-\frac12\xi^T(\epsilon + iK)\xi} = (2\pi)^{N/2}\prod_{k=1}^N\frac{1}{\sqrt{i\kappa_k}} , \qquad \sqrt{i\kappa} = \sqrt{|\kappa|}\;e^{i\frac\pi4\operatorname{sgn}\kappa} .
> $$
>
> At $\epsilon = 0$ the integrand has modulus 1 and the integral does not converge absolutely; a Gaussian integral with a purely imaginary kernel means this limit.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, Principle "Gaussian integrals in $N$ variables" ("Let $M$ be a complex symmetric $N \times N$ matrix whose real part is positive definite") and its proof ("Complex $M$") · PS §9.2, p. 286 (the $i\epsilon$ "gives the necessary convergence factor for the Gaussian integrals") · the boundary case in one variable: [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]] and the Fresnel limit of [[§C4.1 Propagators#^thm-c4-1-3|QM Theorem §C4.1.3]] · checked numerically for $N = 2$ with a complex source, and the limit (`verify.py`)*

^thm-ca-11-3

> [!derivation]- Derivation
> **Step 1** (convergence). With $M = A + iB$ and real $\xi$, $\xi^TM\xi = \xi^TA\xi + i\,\xi^TB\xi$ with both terms real, so the modulus of the integrand is $e^{-\frac12\xi^TA\xi}$, integrable by [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]].
>
> **Step 2** (normal form). With the matrix $P$ of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]] substitute $\xi = P\eta$: a real linear change of variables with $d^N\xi = |\det P|\,d^N\eta = (\det A)^{-1/2}d^N\eta$ ([[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]), and
>
> $$
> \xi^TM\xi = \eta^TP^TMP\,\eta = \sum_{k=1}^N(1 + ic_k)\,\eta_k^2 .
> $$
>
> **Step 3** (one variable at a time). The integrand is a product of functions of one variable, each absolutely integrable; by [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]] with $a = \frac12(1 + ic_k)$, $\operatorname{Re}a = \frac12 > 0$, $b = 0$,
>
> $$
> \int_{-\infty}^\infty d\eta_k\,e^{-\frac12(1 + ic_k)\eta_k^2} = \sqrt{\frac{2\pi}{1 + ic_k}} = \frac{\sqrt{2\pi}}{\sqrt{1 + ic_k}} \qquad\text{(principal roots)} .
> $$
>
> **Step 4** (collect).
>
> $$
> \int d^N\xi\;e^{-\frac12\xi^TM\xi} = \frac{1}{\sqrt{\det A}}\prod_{k=1}^N\frac{\sqrt{2\pi}}{\sqrt{1 + ic_k}} = \frac{(2\pi)^{N/2}}{\sqrt{\det M}} .
> $$
>
> **Step 5** (part 2). For $M_\epsilon = \epsilon + iK$: $A = \epsilon\,1$, $A^{-1}B = K/\epsilon$, $c_k = \kappa_k/\epsilon$, and $\sqrt{\det A}\prod_k\sqrt{1 + i\kappa_k/\epsilon} = \prod_k\sqrt\epsilon\,\sqrt{1 + i\kappa_k/\epsilon} = \prod_k\sqrt{\epsilon + i\kappa_k}$ (principal roots; $\sqrt\epsilon > 0$). As $\epsilon \to 0^+$, $\epsilon + i\kappa_k \to i\kappa_k$ from the right half-plane, where the principal root is continuous: $\sqrt{\epsilon + i\kappa_k} \to \sqrt{|\kappa_k|}\,e^{i\frac\pi4\operatorname{sgn}\kappa_k}$.
>
> **What the derivation shows.**
> - The complex case needs no new integral: after a real change of variables it is the one-dimensional Gaussian with complex $a$, $N$ times.
> - ⚑ By-product: with a purely imaginary kernel the phase of the result is fixed by the side from which the imaginary axis is approached; a small positive real part selects $e^{-i\frac\pi4\operatorname{sgn}\kappa_k}$ for each variable.

^der-ca-11-3

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-1|Def. §CA.11.1]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]

> [!derivation]- Derivation (second route: analytic continuation in the entries of $M$, as in the user's notes)
> **Step 1.** For $\operatorname{Re}M$ positive definite the integral converges absolutely (Step 1 above), locally uniformly in the entries of $M$, so it is an analytic function of each entry ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2).
>
> **Step 2.** $\det M \ne 0$ on this set ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], Step 5). The set of complex symmetric matrices with positive-definite real part is convex, hence connected and simply connected, so $\sqrt{\det M}$ has a continuous, hence analytic, branch on it, fixed by being positive at real $M$.
>
> **Step 3.** Both sides of part 1 are analytic on this set and agree on the real matrices ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]]), which form a subset on which every entry is real; by the identity theorem applied in one entry at a time ([[§CA.5 Contour Integration#^thm-ca-5-3|Theorem §CA.5.3]]) they agree everywhere.
>
> **What the derivation shows.**
> - The same formula is obtained without the normal form, at the price of knowing in advance that both sides are analytic. The first route also says which branch of the root appears.

^der-ca-11-3b

*Uses:* [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], [[§CA.5 Contour Integration#^thm-ca-5-3|Theorem §CA.5.3]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]]

## A linear term: completing the square

> [!theorem] Theorem §CA.11.4: The Gaussian Integral with a Linear Term
> Let $M$ be a complex symmetric $N \times N$ matrix with positive-definite real part, and $J \in \mathbb C^N$. Then
>
> $$
> \int_{\mathbb R^N}d^N\xi\;e^{-\frac12\xi^TM\xi + J^T\xi} = \frac{(2\pi)^{N/2}}{\sqrt{\det M}}\;e^{\frac12J^TM^{-1}J} .
> $$
>
> 1. **Completing the square.** For every $\xi$, using $M^T = M$,
>
> $$
> -\tfrac12\xi^TM\xi + J^T\xi = -\tfrac12(\xi - M^{-1}J)^TM(\xi - M^{-1}J) + \tfrac12J^TM^{-1}J .
> $$
>
> 2. **Reading.** The exponent is stationary at $\xi_\ast = M^{-1}J$ and takes the value $\frac12J^TM^{-1}J$ there. The integral with the linear term is the integral without it, times the exponential of that stationary value: the linear term enters the result only through the inverse of the kernel.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, Principle "Gaussian integrals in $N$ variables", eq. (multigauss), and its proof ("The linear term") · Yu §11.2.3, eqs. (11.165)–(11.169) (real positive-definite $B$) · PHY 513 Lecture 24, slide 14 ("Finite Gaussian integral with source = 'shifted' Gaussian") · checked numerically for $N = 3$ (real) and $N = 2$ (complex $M$, complex $J$) (`verify.py`)*

^thm-ca-11-4

> [!derivation]- Derivation
> **Step 1** (the identity of part 1). Expand the square, with $c = M^{-1}J$ and $M^T = M$, $(M^{-1})^T = M^{-1}$ ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], 3):
>
> $$
> -\tfrac12(\xi - c)^TM(\xi - c) = -\tfrac12\xi^TM\xi + \tfrac12\xi^TMc + \tfrac12c^TM\xi - \tfrac12c^TMc .
> $$
>
> The two cross terms are equal: $c^TM\xi = (M^Tc)^T\xi = (Mc)^T\xi = J^T\xi$ and $\xi^TMc = \xi^TJ = J^T\xi$. The last term is $-\frac12J^TM^{-1}MM^{-1}J = -\frac12J^TM^{-1}J$. So
>
> $$
> -\tfrac12(\xi - c)^TM(\xi - c) = -\tfrac12\xi^TM\xi + J^T\xi - \tfrac12J^TM^{-1}J ,
> $$
>
> which is part 1 after moving the last term to the other side.
>
> **Step 2** (normal form). Substitute $\xi = P\eta$ with the $P$ of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], and put $j = P^TJ \in \mathbb C^N$:
>
> $$
> -\tfrac12\xi^TM\xi + J^T\xi = \sum_{k=1}^N\Bigl[-\tfrac12(1 + ic_k)\eta_k^2 + j_k\eta_k\Bigr] , \qquad d^N\xi = (\det A)^{-1/2}d^N\eta .
> $$
>
> **Step 3** (one variable at a time). [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]] with $a = \frac12(1 + ic_k)$ and the complex number $b = j_k$:
>
> $$
> \int_{-\infty}^\infty d\eta_k\,e^{-\frac12(1 + ic_k)\eta_k^2 + j_k\eta_k} = \frac{\sqrt{2\pi}}{\sqrt{1 + ic_k}}\;\exp\Bigl[\frac{j_k^2}{2(1 + ic_k)}\Bigr] .
> $$
>
> This is where the shift of the integration variable by a complex number is justified: it is contained in the one-dimensional theorem.
>
> **Step 4** (reassemble the exponent). By [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], 3,
>
> $$
> \sum_{k=1}^N\frac{j_k^2}{1 + ic_k} = j^T\operatorname{diag}\Bigl(\frac{1}{1 + ic_k}\Bigr)j = J^TP\operatorname{diag}\Bigl(\frac{1}{1 + ic_k}\Bigr)P^TJ = J^TM^{-1}J .
> $$
>
> **Step 5** (collect). The prefactors multiply to $(2\pi)^{N/2}/\sqrt{\det M}$ as in [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^der-ca-11-3|Derivation §CA.11.3]], Step 4.
>
> **What the derivation shows.**
> - For real $M$ and real $J$ the shift $\xi \to \xi + M^{-1}J$ is a translation of $\mathbb R^N$ and Step 1 alone proves the theorem (Yu (11.168)–(11.169)). For complex $M$ or $J$ the stationary point $M^{-1}J$ is complex and the translation leaves $\mathbb R^N$; the result is the same.
> - ⚑ By-product: the $J$-dependence of the integral is $e^{\frac12J^TM^{-1}J}$ exactly, a Gaussian in $J$ whose kernel is the inverse of $M$; the prefactor does not depend on $J$ → [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]].
> - The symmetry of $M$ is used in Step 1; for a non-symmetric matrix the two cross terms differ.

^der-ca-11-4

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-1|Def. §CA.11.1]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]]

## Moments

> [!definition] Definition §CA.11.2: Gaussian Average
> For a complex symmetric matrix $M$ with positive-definite real part and a polynomial $f$ on $\mathbb R^N$, the **Gaussian average** of $f$ with kernel $M$ is
>
> $$
> \langle f\rangle_M \equiv \frac{\displaystyle\int_{\mathbb R^N}d^N\xi\;f(\xi)\,e^{-\frac12\xi^TM\xi}}{\displaystyle\int_{\mathbb R^N}d^N\xi\;e^{-\frac12\xi^TM\xi}} .
> $$
>
> The averages $\langle\xi_{i_1}\cdots\xi_{i_n}\rangle_M$ of monomials are its **moments**. The indices $i_1, \dots, i_n \in \{1, \dots, N\}$ need not be distinct. For real $M$ the weight is positive and $\langle\cdot\rangle_M$ is the expectation of a centred Gaussian random vector with covariance $M^{-1}$; for complex $M$ it is a ratio of two convergent integrals with no probabilistic meaning.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A ("Writing $\langle\cdots\rangle$ for the average with weight $e^{-\frac12\xi^TM\xi}$")*

^def-ca-11-2

> [!theorem] Theorem §CA.11.5: Moments of a Gaussian Are Derivatives with Respect to the Linear Term
> Let $M$ be complex symmetric with positive-definite real part, and $G(J) = e^{\frac12J^TM^{-1}J}$.
>
> 1. **Moments as derivatives.** For all indices $i_1, \dots, i_n$,
>
> $$
> \langle\xi_{i_1}\cdots\xi_{i_n}\rangle_M = \frac{\partial}{\partial J_{i_1}}\cdots\frac{\partial}{\partial J_{i_n}}\,G(J)\Big|_{J=0} .
> $$
>
> 2. **Two factors.** $\langle\xi_i\xi_j\rangle_M = (M^{-1})_{ij}$.
> 3. **Recursion.** For $n \ge 2$,
>
> $$
> \langle\xi_{i_1}\cdots\xi_{i_n}\rangle_M = \sum_{k=1}^{n-1}(M^{-1})_{i_ki_n}\;\bigl\langle\xi_{i_1}\cdots\widehat{\xi_{i_k}}\cdots\xi_{i_{n-1}}\bigr\rangle_M ,
> $$
>
> the hat marking the omitted factor.
> 4. **Pairings.** For $n$ odd the moment vanishes. For $n$ even it is the sum over all pairings $\mathcal P$ of the positions $\{1, \dots, n\}$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]):
>
> $$
> \langle\xi_{i_1}\cdots\xi_{i_n}\rangle_M = \sum_{\mathcal P}\;\prod_{\{a,b\}\in\mathcal P}(M^{-1})_{i_ai_b} .
> $$
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, eq. (gaussmoments) and proof ("Moments": differentiate the formula with the linear term at $J = 0$; its counting argument is the second derivation below) · the recursion and the proof by the product rule written here · for real $M$, part 4 is Isserlis' theorem, stated in [[§CA.8 Pairings, Diagrams and Symmetry Factors#^rem-ca-8-1|§CA.8, Remark: The same sum is the moment formula of a Gaussian]] · checked symbolically for $n \le 6$, with repeated indices, and by direct integration (`verify.py`)*

^thm-ca-11-5

> [!derivation]- Derivation
> **Step 1** (part 1: differentiate under the integral). Write $I(J)$ for the left side of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]]. For $J$ in a bounded set the integrand and all its $J$-derivatives $\xi_{i_1}\cdots\xi_{i_n}e^{-\frac12\xi^TM\xi + J^T\xi}$ are bounded in modulus by a polynomial times $e^{-\frac12\xi^TA\xi + |J||\xi|}$, which is integrable; so derivatives with respect to $J$ may be taken inside ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2):
>
> $$
> \frac{\partial}{\partial J_{i_1}}\cdots\frac{\partial}{\partial J_{i_n}}I(J)\Big|_{J=0} = \int d^N\xi\;\xi_{i_1}\cdots\xi_{i_n}\,e^{-\frac12\xi^TM\xi} .
> $$
>
> By [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], $I(J) = I(0)\,G(J)$ with $I(0)$ independent of $J$. Divide by $I(0)$.
>
> **Step 2** (the first derivative of $G$). Write $C = M^{-1}$, symmetric ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^lem-ca-11-2|Lemma §CA.11.2]], 3). Then $\frac{\partial}{\partial J_i}\bigl(\tfrac12\sum_{k,l}J_kC_{kl}J_l\bigr) = \tfrac12\sum_lC_{il}J_l + \tfrac12\sum_kJ_kC_{ki} = (CJ)_i$, the two terms being equal by symmetry, so
>
> $$
> \frac{\partial G}{\partial J_i} = (CJ)_i\,G , \qquad (CJ)_i = \sum_lC_{il}J_l .
> $$
>
> **Step 3** (part 3: the product rule). Take the derivative with respect to $J_{i_n}$ first: $\partial_{i_n}G = (CJ)_{i_n}G$. Apply the remaining $n - 1$ derivatives to this product by the product rule. The factor $(CJ)_{i_n}$ is linear in $J$: its value at $J = 0$ is zero, its first derivatives are $\partial_{i_k}(CJ)_{i_n} = C_{i_ni_k}$, and its higher derivatives vanish. At $J = 0$ the only terms that survive are therefore those in which exactly one of the $n - 1$ derivatives, say $\partial_{i_k}$, acts on $(CJ)_{i_n}$ and all the others act on $G$:
>
> $$
> \partial_{i_1}\cdots\partial_{i_n}G\Big|_0 = \sum_{k=1}^{n-1}C_{i_ki_n}\;\Bigl[\prod_{l\ne k,\;l\le n-1}\partial_{i_l}\Bigr]G\Big|_0 .
> $$
>
> With part 1 on both sides this is part 3.
>
> **Step 4** (part 2 and the odd moments). $n = 2$: the sum has the single term $C_{i_1i_2}\,G(0) = C_{i_1i_2}$. $n = 1$: $\partial_iG|_0 = (CJ)_iG|_0 = 0$. By the recursion a moment of odd order $n$ is a combination of moments of order $n - 2$, hence, by induction, of order 1: zero.
>
> **Step 5** (part 4, by induction on even $n$). For $n = 2$ the only pairing is $\{1, 2\}$ and the claim is part 2. Assume the claim for $n - 2$. A pairing of $\{1, \dots, n\}$ is the same thing as a choice of the partner $k \in \{1, \dots, n - 1\}$ of the position $n$ together with a pairing of the remaining $n - 2$ positions, and different choices give different pairings. So
>
> $$
> \sum_{\mathcal P}\prod_{\{a,b\}\in\mathcal P}C_{i_ai_b} = \sum_{k=1}^{n-1}C_{i_ki_n}\sum_{\mathcal P'\text{ of the rest}}\;\prod_{\{a,b\}\in\mathcal P'}C_{i_ai_b} = \sum_{k=1}^{n-1}C_{i_ki_n}\,\bigl\langle\cdots\widehat{\xi_{i_k}}\cdots\bigr\rangle_M ,
> $$
>
> by the induction hypothesis, and the right side is $\langle\xi_{i_1}\cdots\xi_{i_n}\rangle_M$ by part 3.
>
> **What the derivation shows.**
> - The whole combinatorics is the product rule applied to $e^{\text{quadratic}}$: each derivative either brings down a linear factor or removes one that an earlier derivative brought down, and at $J = 0$ every linear factor that was brought down must have been removed.
> - Each pairing appears exactly once, with coefficient 1, whether or not some of the indices coincide; with coinciding indices several pairings give equal products.
> - The inverse matrix $M^{-1}$ plays the role of the elementary two-factor average out of which all others are built.

^der-ca-11-5

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-2|Def. §CA.11.2]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]

> [!derivation]- Derivation (second route for part 4: counting, as in the user's notes)
> The user's notes prove part 4 directly, without the recursion: "Differentiate [the formula with the linear term] with respect to $J_{i_1}, \dots, J_{i_n}$ at $J = 0$. Only the term $\frac{1}{(n/2)!}\bigl(\frac12J^TM^{-1}J\bigr)^{n/2}$ of the exponential survives; the derivatives produce each pairing $2^{n/2}(n/2)!$ times, which cancels the prefactor."
>
> **Step 1** (one term survives). With $C = M^{-1}$, $G(J) = \sum_{p\ge0}\frac{1}{p!}\bigl(\frac12J^TCJ\bigr)^p$, and the term with index $p$ is a homogeneous polynomial of degree $2p$. Its derivatives of order $n$ at $J = 0$ vanish unless $2p = n$. So odd moments vanish, and for even $n$ only $p = n/2$ contributes.
>
> **Step 2** (distribute the derivatives). The term $p = n/2$ is $\frac{1}{2^{n/2}(n/2)!}$ times the product of $n/2$ identical factors $\sum_{k,l}J_kC_{kl}J_l$, each containing two $J$'s. By the product rule the $n$ derivatives must act on the $n$ different $J$'s. Assigning the derivatives $\partial_{i_a}$ and $\partial_{i_b}$ to the first and the second $J$ of a factor turns it into $C_{i_ai_b}$. There are $n!$ assignments in all.
>
> **Step 3** (count). An assignment determines a pairing $\mathcal P$ of the positions $\{1, \dots, n\}$, the two positions sent to the same factor forming a block, and contributes $\prod_{\{a,b\}\in\mathcal P}C_{i_ai_b}$, which depends only on $\mathcal P$ because $C$ is symmetric. Each pairing arises from $(n/2)!$ ways to distribute its $n/2$ blocks over the $n/2$ factors and $2$ ways to order each block inside its factor: $2^{n/2}(n/2)!$ assignments. This number cancels the prefactor of Step 2, and each pairing appears with coefficient 1.
>
> **What the derivation shows.**
> - ⚑ By-product: the count of [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]] once more: $n!$ assignments, $2^{n/2}(n/2)!$ for each pairing, hence $n!/\bigl(2^{n/2}(n/2)!\bigr) = (n - 1)!!$ pairings.
> - The same argument for two independent linear terms, where the ends of a pair are of different kinds, has no factor $2^{n/2}$ — [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^der-ca-13-5|Derivation §CA.13.5]].
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, proof of Principle "Gaussian integrals in $N$ variables", paragraph "Moments" (quoted) · Steps 1–3 written out here; the count checked for $n \le 8$ (`qft-C/tools/release1415/verify_A.py`, A3.24)*

^der-ca-11-5b

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]

## Functional derivatives

**Setup for functions.** From here on $J$ is a real test function on $\mathbb R^d$, $J \in \mathcal S(\mathbb R^d)$ ([[§CA.2 Generalized Functions#^def-ca-2-1|Def. §CA.2.1]]), and a **functional** is a map $F$ from such functions to $\mathbb C$, written $F[J]$. Distributions are as in [[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]], with the integral notation $\int d^dx\,u(x)\eta(x)$ for the value of a distribution $u$ on a test function $\eta$. A **kernel** is a distribution $A(x, y)$ in two variables, $A \in \mathcal S'(\mathbb R^{2d})$, equivalently a continuous bilinear form $(\eta_1, \eta_2) \mapsto \iint d^dx\,d^dy\,\eta_1(x)A(x, y)\eta_2(y)$ on test functions ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]]); it is **symmetric** if $A(x, y) = A(y, x)$.

> [!definition] Definition §CA.11.3: Functional Derivative
> Let $F$ be a functional. If for every test function $\eta$ the derivative
>
> $$
> D_\eta F[J] \equiv \frac{d}{d\varepsilon}F[J + \varepsilon\eta]\Big|_{\varepsilon=0}
> $$
>
> exists and is linear and continuous in $\eta$, the **functional derivative** of $F$ at $J$ is the distribution $\dfrac{\delta F}{\delta J(x)}$ in the variable $x$ with
>
> $$
> D_\eta F[J] = \int d^dx\;\frac{\delta F}{\delta J(x)}\,\eta(x) \qquad\text{for every test function }\eta .
> $$
>
> Higher derivatives are defined in the same way from the mixed derivatives: $\dfrac{\delta^nF}{\delta J(x_1)\cdots\delta J(x_n)}$ is the distribution in $(x_1, \dots, x_n)$ whose value on a product $\eta_1(x_1)\cdots\eta_n(x_n)$ of test functions is $\dfrac{\partial^n}{\partial\varepsilon_1\cdots\partial\varepsilon_n}F\bigl[J + \sum_a\varepsilon_a\eta_a\bigr]\Big|_{\varepsilon=0}$; it is symmetric in its arguments when the mixed derivatives are continuous.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, Definition "Functional derivatives and functional determinants" ($F[J + \delta J] - F[J] = \int d^4x\,\frac{\delta F}{\delta J(x)}\delta J(x) + O(\delta J^2)$) · PS §9.2, pp. 289–290 ("the natural generalization, to continuous functions, of the rule for discrete vectors") · Yu §11.2.2, eq. (11.132) and the sentence after it · the formulation with distributions written here*

^def-ca-11-3

> [!theorem] Theorem §CA.11.6: Rules for Functional Derivatives
> 1. **Evaluation at a point.** For the functional $J \mapsto J(z)$: $\dfrac{\delta J(z)}{\delta J(x)} = \delta^d(x - z)$, an identity of distributions in $x$.
> 2. **A linear functional.** For a function $f$ of at most polynomial growth, $\dfrac{\delta}{\delta J(x)}\displaystyle\int d^dz\,J(z)f(z) = f(x)$.
> 3. **A quadratic functional.** For a symmetric kernel $A$, $\dfrac{\delta}{\delta J(x)}\,\dfrac12\displaystyle\iint d^dy\,d^dz\,J(y)A(y, z)J(z) = \displaystyle\int d^dz\,A(x, z)J(z)$.
> 4. **Product and chain rule.** If $F$ and $H$ have functional derivatives and $g$ is a differentiable function of one variable, then $\dfrac{\delta(FH)}{\delta J(x)} = \dfrac{\delta F}{\delta J(x)}H + F\dfrac{\delta H}{\delta J(x)}$ and $\dfrac{\delta}{\delta J(x)}g(F[J]) = g'(F[J])\,\dfrac{\delta F}{\delta J(x)}$. In particular $\dfrac{\delta}{\delta J(x)}e^{F[J]} = e^{F[J]}\dfrac{\delta F}{\delta J(x)}$.
> 5. **On a lattice.** Divide $\mathbb R^d$ into cells of volume $\Delta$, and let $J_i = \frac1\Delta\int_{\text{cell }i}d^dx\,J(x)$ be the cell averages. If $F[J] = f(J_1, J_2, \dots)$ depends on $J$ only through finitely many of them, with $f$ differentiable, then for $x$ in cell $i$
>
> $$
> \frac{\delta F}{\delta J(x)} = \frac{1}{\Delta}\,\frac{\partial f}{\partial J_i} .
> $$
>
> *Source: PS §9.2, eqs. (9.31)–(9.32) · Yu §11.2.2, eqs. (11.132)–(11.134) ("functional derivatives obey the rules of ordinary derivatives, such as the product rule and the chain rule") · the user's PHY 513 notes, Lectures 23–24 update, App. A ("On a lattice with cell volume $\Delta^4x$ … $\frac{\delta}{\delta J(x_i)} = \frac{1}{\Delta^4x}\frac{\partial}{\partial J_i}$") · PHY 513 Lecture 24, slide 13 · the proofs written here*

^thm-ca-11-6

> [!derivation]- Derivation
> **Step 1** (rule 1). $F[J] = J(z)$ gives $F[J + \varepsilon\eta] = J(z) + \varepsilon\eta(z)$, so $D_\eta F = \eta(z) = \int d^dx\,\delta^d(x - z)\eta(x)$ ([[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]]).
>
> **Step 2** (rule 2). $F[J + \varepsilon\eta] = \int J f + \varepsilon\int\eta f$, so $D_\eta F = \int d^dx\,f(x)\eta(x)$: the distribution is the function $f$.
>
> **Step 3** (rule 3). With $Q[J] = \frac12\iint JAJ$,
>
> $$
> Q[J + \varepsilon\eta] = Q[J] + \frac\varepsilon2\iint\bigl[\eta(y)A(y, z)J(z) + J(y)A(y, z)\eta(z)\bigr] + \varepsilon^2Q[\eta] .
> $$
>
> The two terms in the bracket are equal for symmetric $A$ (rename $y \leftrightarrow z$ in the second), so $D_\eta Q = \iint d^dx\,d^dz\,\eta(x)A(x, z)J(z)$, and the distribution is $x \mapsto \int d^dz\,A(x, z)J(z)$, the kernel applied to $J$ in its second variable. For a kernel that is not symmetric the result is $\frac12\int d^dz\,[A(x, z) + A(z, x)]J(z)$.
>
> **Step 4** (rule 4). $\varepsilon \mapsto F[J + \varepsilon\eta]$ and $\varepsilon \mapsto H[J + \varepsilon\eta]$ are differentiable functions of one variable; the product rule and the chain rule for them give $D_\eta(FH) = (D_\eta F)H + F\,D_\eta H$ and $D_\eta\,g(F) = g'(F)\,D_\eta F$, and the factors $H[J]$, $F[J]$, $g'(F[J])$ are numbers that multiply the distributions.
>
> **Step 5** (rule 5). $(J + \varepsilon\eta)_i = J_i + \varepsilon\eta_i$ with $\eta_i = \frac1\Delta\int_{\text{cell }i}\eta$, so by the chain rule in finitely many variables
>
> $$
> D_\eta F = \sum_i\frac{\partial f}{\partial J_i}\,\eta_i = \sum_i\frac{\partial f}{\partial J_i}\,\frac1\Delta\int_{\text{cell }i}d^dx\,\eta(x) = \int d^dx\,\Bigl[\frac1\Delta\sum_i\frac{\partial f}{\partial J_i}\,\mathbf 1_{\text{cell }i}(x)\Bigr]\eta(x) .
> $$
>
> **What the derivation shows.**
> - Rule 1 is the continuum form of $\partial J_j/\partial J_i = \delta_{ij}$: by rule 5, on the lattice $\delta J_j/\delta J(x) = \delta_{ij}/\Delta$ for $x$ in cell $i$, and $\delta_{ij}/\Delta$ is the lattice form of the delta function, with $\sum_j\Delta\,(\delta_{ij}/\Delta)\,g_j = g_i$.
> - ⚑ By-product: a functional derivative carries one factor $1/\Delta$ relative to a partial derivative; a sum over cells carries one factor $\Delta$. In any expression in which every functional derivative is paired with an integral, the factors cancel.

^der-ca-11-6

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]], [[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]]

> [!theorem] Theorem §CA.11.7: Derivatives of the Exponential of a Quadratic Functional
> Let $A$ be a symmetric kernel, $Q[J] = \frac12\iint d^dx\,d^dy\,J(x)A(x, y)J(y)$ and $G[J] = e^{Q[J]}$. Then:
>
> 1. $\dfrac{\delta G}{\delta J(x)} = \Bigl(\displaystyle\int d^dy\,A(x, y)J(y)\Bigr)\,G[J]$.
> 2. $\dfrac{\delta^2G}{\delta J(x_1)\,\delta J(x_2)}\Big|_{J=0} = A(x_1, x_2)$.
> 3. For $n$ odd, $\dfrac{\delta^nG}{\delta J(x_1)\cdots\delta J(x_n)}\Big|_{J=0} = 0$. For $n$ even,
>
> $$
> \frac{\delta^nG}{\delta J(x_1)\cdots\delta J(x_n)}\Big|_{J=0} = \sum_{\mathcal P}\;\prod_{\{a,b\}\in\mathcal P}A(x_a, x_b) ,
> $$
>
> the sum over all pairings of $\{1, \dots, n\}$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]), and it satisfies the recursion
>
> $$
> \frac{\delta^nG}{\delta J(x_1)\cdots\delta J(x_n)}\Big|_{0} = \sum_{k=1}^{n-1}A(x_k, x_n)\;\frac{\delta^{n-2}G}{\delta J(x_1)\cdots\widehat{\delta J(x_k)}\cdots\delta J(x_{n-1})}\Big|_{0} .
> $$
>
> These are identities of distributions in $(x_1, \dots, x_n)$. Each product is a product of distributions in disjoint pairs of variables (a tensor product), which always exists; the points $x_a$ are distinct variables, and nothing is said about the restriction to coinciding points, which exists only when $A$ is regular enough on the diagonal.
>
> *Source: written here from [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]] · the instances $n = 2, 4$ with $A = -D_F$: PS §9.2, eqs. (9.40)–(9.41); Yu §11.2.3, eqs. (11.193)–(11.196) · checked symbolically for $n \le 6$ (`verify.py`)*

^thm-ca-11-7

> [!derivation]- Derivation
> **Step 1** (part 1). [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]], rule 4 with $g = \exp$ and rule 3.
>
> **Step 2** (reduce to finitely many variables). Fix test functions $\eta_1, \dots, \eta_n$. By [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]] the value of the $n$-th derivative at $J = 0$ on $\eta_1(x_1)\cdots\eta_n(x_n)$ is the mixed derivative at $\varepsilon = 0$ of
>
> $$
> G\Bigl[\sum_a\varepsilon_a\eta_a\Bigr] = \exp\Bigl[\frac12\sum_{a,b}\varepsilon_a\bar A_{ab}\,\varepsilon_b\Bigr] , \qquad \bar A_{ab} = \iint d^dx\,d^dy\,\eta_a(x)A(x, y)\eta_b(y) ,
> $$
>
> a function of $n$ real variables $\varepsilon_a$ of the form $e^{\frac12\varepsilon^T\bar A\varepsilon}$ with the symmetric matrix $\bar A$.
>
> **Step 3** (apply the finite-dimensional result). Steps 2–5 of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^der-ca-11-5|Derivation §CA.11.5]] use only that the function has the form $e^{\frac12J^TCJ}$ with $C$ symmetric (they never use that $C$ is the inverse of a matrix with positive-definite real part). With $\varepsilon$ in place of $J$ and $\bar A$ in place of $C$, and the indices $1, \dots, n$ all distinct:
>
> $$
> \frac{\partial^n}{\partial\varepsilon_1\cdots\partial\varepsilon_n}e^{\frac12\varepsilon^T\bar A\varepsilon}\Big|_0 = \sum_{\mathcal P}\prod_{\{a,b\}\in\mathcal P}\bar A_{ab} \quad(n\text{ even}), \qquad = 0 \quad(n\text{ odd}) ,
> $$
>
> with the recursion of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], 3.
>
> **Step 4** (read as distributions). $\prod_{\{a,b\}\in\mathcal P}\bar A_{ab}$ is the value of the tensor product $\prod_{\{a,b\}\in\mathcal P}A(x_a, x_b)$ on $\eta_1(x_1)\cdots\eta_n(x_n)$. Two distributions on $\mathbb R^{nd}$ that agree on all products of test functions are equal ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]]), which gives parts 2 and 3.
>
> **What the derivation shows.**
> - The functional statement is the finite-dimensional one, applied to the $n$ directions in which the derivatives are taken: no limit of infinitely many variables is involved.
> - ⚑ By-product: the derivatives at $J = 0$ of the exponential of a quadratic functional are determined by its kernel alone; the kernel is recovered as the second derivative (part 2).

^der-ca-11-7

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-3|Def. §CA.11.3]], [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]]

## Kernels on a lattice: inverse and determinant

> [!definition] Definition §CA.11.4: Inverse Kernel and Determinant of a Kernel on a Lattice
> Let a region of $\mathbb R^d$ be divided into $N$ cells of volume $\Delta$ with centres $x_1, \dots, x_N$, and let $K_{ij} = K(x_i, x_j)$ be the values of a symmetric kernel, so that functions and integrals are replaced by
>
> $$
> \phi(x) \to \phi_i , \qquad \int d^dx \to \sum_i\Delta , \qquad \iint d^dx\,d^dy\,\phi(x)K(x, y)\phi(y) \to \sum_{i,j}\Delta^2\,\phi_iK_{ij}\phi_j .
> $$
>
> 1. The **inverse kernel** is the array $G_{ij} = G(x_i, x_j)$ with $\sum_j\Delta\,K_{ij}G_{jk} = \delta_{ik}/\Delta$, the lattice form of $\displaystyle\int d^dy\,K(x, y)G(y, z) = \delta^d(x - z)$.
> 2. The **determinant of the kernel** on this lattice is the determinant of the $N \times N$ matrix $\Delta^2K_{ij}$, the product of its eigenvalues ([[§37 Determinants#^ladr-9-55|LADR Thm. 9.55]]).
>
> The inverse kernel has a limit as the lattice is refined whenever the continuum equation has a unique solution; the determinant does not: it changes by a factor that depends on $N$ and $\Delta$ under every change of the lattice or of the normalization of the variables.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A, Definition "Functional derivatives and functional determinants" (the inverse kernel as "the solution of $\int d^4y\,M(x, y)M^{-1}(y, z) = \delta^4(x - z)$"; the functional determinant "is the product of its eigenvalues; it is defined only up to factors that depend on the discretization") · Yu §11.2.3, eqs. (11.170)–(11.177) ("continuous matrix") · PS §9.2, p. 287 · the lattice factors written here*

^def-ca-11-4

> [!theorem] Theorem §CA.11.8: The Gaussian Formula on a Lattice, and What the Constant Hides
> With the lattice of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-4|Def. §CA.11.4]], let $K_{ij}$ be complex symmetric with $\operatorname{Re}K$ positive definite, and $J_i$ complex numbers. Then
>
> $$
> \int\prod_{i=1}^Nd\phi_i\;\exp\Bigl[-\frac12\sum_{i,j}\Delta^2\phi_iK_{ij}\phi_j + \sum_i\Delta\,J_i\phi_i\Bigr] = \frac{(2\pi)^{N/2}}{\sqrt{\det(\Delta^2K)}}\;\exp\Bigl[\frac12\sum_{i,j}\Delta^2J_iG_{ij}J_j\Bigr] ,
> $$
>
> with $G$ the inverse kernel. In continuum notation:
>
> $$
> \int\mathcal D\phi\;e^{-\frac12\iint\phi K\phi + \int J\phi} = \frac{\text{const}}{\sqrt{\det K}}\;e^{\frac12\iint JGJ} , \qquad \int d^dy\,K(x, y)G(y, z) = \delta^d(x - z) .
> $$
>
> 1. **What "const" hides.** The factor $(2\pi)^{N/2}$; the powers of $\Delta$ in $\det(\Delta^2K) = \Delta^{2N}\det K_{ij}$; the Jacobian $|\det R|$ of any linear change of integration variables $\phi = R\chi$; and any constant by which the measure $\prod_id\phi_i$ is multiplied. All of them depend on $N$ and $\Delta$ and none on $J$.
> 2. **What does not depend on them.** The ratio of the integral to its value at $J = 0$, namely $e^{\frac12\iint JGJ}$, and with it every Gaussian average ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-2|Def. §CA.11.2]]). In terms of functional derivatives ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]], 5): $\dfrac{1}{\Delta^2}\dfrac{\partial^2}{\partial J_i\,\partial J_j}e^{\frac12\sum\Delta^2JGJ}\Big|_0 = G_{ij}$, with no power of $\Delta$ left.
> 3. **Rescaling the kernel.** Under $K \to cK$ with $c > 0$ the prefactor changes by $c^{-N/2}$ and $G \to G/c$.
>
> *Source: the user's PHY 513 notes, Lectures 23–24 update, App. A ("carry over with sums replaced by integrals and the matrix $M^{-1}$ by the inverse kernel $M^{-1}(x, y)$ … factors that depend on the discretization, which cancel in every ratio of path integrals") · Yu §11.2.3, eqs. (11.174)–(11.180) (the constant "absorbed into the redefinition of the functional measure") · PHY 513 Lecture 24, slides 9 and 14 ("const") · the lattice bookkeeping written here and checked numerically (`verify.py`)*

^thm-ca-11-8

> [!derivation]- Derivation
> **Step 1** (identify the finite-dimensional data). The exponent is $-\frac12\phi^TM\phi + J_{\rm f}^T\phi$ with
>
> $$
> M_{ij} = \Delta^2K_{ij} , \qquad (J_{\rm f})_i = \Delta\,J_i .
> $$
>
> $M$ is complex symmetric with positive-definite real part, so [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]] applies: the integral is $(2\pi)^{N/2}(\det M)^{-1/2}\,e^{\frac12J_{\rm f}^TM^{-1}J_{\rm f}}$.
>
> **Step 2** (the exponent). Put $G_{ij} = (M^{-1})_{ij}$. Then $\frac12J_{\rm f}^TM^{-1}J_{\rm f} = \frac12\sum_{i,j}\Delta J_i\,G_{ij}\,\Delta J_j$, the lattice form of $\frac12\iint JGJ$.
>
> **Step 3** ($G$ is the inverse kernel). $\sum_jM_{ij}G_{jk} = \delta_{ik}$ reads $\sum_j\Delta^2K_{ij}G_{jk} = \delta_{ik}$, that is, $\sum_j\Delta\,K_{ij}G_{jk} = \delta_{ik}/\Delta$.
>
> **Step 4** (parts 1–3). A change of variables $\phi = R\chi$ multiplies the measure by $|\det R|$ and replaces $M$ by $R^TMR$, $J_{\rm f}$ by $R^TJ_{\rm f}$; then $J_{\rm f}^TR\,(R^TMR)^{-1}R^TJ_{\rm f} = J_{\rm f}^TM^{-1}J_{\rm f}$, so the exponent is unchanged while the prefactor changes by a constant. Part 2: by [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], 2 with respect to $J_{\rm f}$, $\partial^2/\partial(J_{\rm f})_i\partial(J_{\rm f})_j$ gives $(M^{-1})_{ij} = G_{ij}$, and $\partial/\partial(J_{\rm f})_i = \Delta^{-1}\partial/\partial J_i$. Part 3: $(cM)^{-1} = M^{-1}/c$ and $\det(cM) = c^N\det M$.
>
> **What the derivation shows.**
> - The continuum formula is a statement about the lattice formula in which every power of $\Delta$ has been absorbed into the integrals, the delta function and the functional derivatives. The exponent $\frac12\iint JGJ$ survives the refinement of the lattice; the prefactor does not.
> - ⚑ By-product: quantities built from ratios need the inverse of the kernel and never its determinant.

^der-ca-11-8

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^def-ca-11-4|Def. §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-6|Theorem §CA.11.6]]

> [!remark]- Connections
> - The one-dimensional Gaussian with complex coefficients is the only integral evaluated in this section; the $N$-dimensional Gaussian of [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], 1 is the case $M = 2s\,1$, $J = i\mathbf x$ of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], up to its factor $(2\pi)^{-n}$ — [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-1|Theorem §CA.6.1]].
> - The sum over pairings of products of a symmetric array is the algebraic object of §CA.8; here it appears as the value of a Gaussian average, which proves the formula quoted there without proof for real kernels and extends it to complex symmetric ones — [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-1|Def. §CA.8.1]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^rem-ca-8-1|§CA.8, Remark: The same sum is the moment formula of a Gaussian]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]].
> - A purely imaginary kernel is the boundary case, defined by a small positive real part; in one variable this is the Fresnel integral — [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-3|Theorem §CA.11.3]], [[§C4.1 Propagators#^thm-c4-1-3|QM Theorem §C4.1.3]].
> - The inverse kernel of a differential operator is a fundamental solution; it is unique only when the homogeneous equation has no solution in the class considered, which a small positive real part of the kernel ensures — [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^def-ca-7-1|Def. §CA.7.1]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-7|Theorem §CA.7.7]].
> - The functional derivative of an action with respect to a field configuration is the same notion with other names for the function and the functional (a physics pointer, on which nothing here rests) — [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^def-c2-2-4|Def. §C2.2.4]], [[§C2.2 The Action Principle and the Euler–Lagrange Equations#^lem-c2-2-2|Lemma §C2.2.2]].
> - **Used in** (C18 places, Lecture 24): Theorem §CA.11.1 — the Gaussian in $N$ dimensions of slide 9 ([[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c18-5-6|Theorem §C18.5.6]]); Lemma §CA.11.2, Def. §CA.11.1 and Theorem §CA.11.3 — the damped Gaussians of the free path integral and its kernel $i(\partial^2 + m^2 - i\epsilon)$ ([[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c18-5-5|Theorem §C18.5.5]], [[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c18-5-6|Theorem §C18.5.6]], [[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^cau-c18-5-2|§C18.5, Caution: The kernel on slide 9]]); Theorem §CA.11.4 — completing the square with a source ([[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-3|Theorem §C18.6.3]], [[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-5|Theorem §C18.6.5]]); Theorem §CA.11.5 — the Gaussian averages behind Wick's theorem ([[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-8|Theorem §C18.6.8]]); Def. §CA.11.3 and Theorem §CA.11.6 — the derivative with respect to the source ([[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-1|Theorem §C18.6.1]], [[§C18.7 Feynman Rules from the Path Integral#^thm-c18-7-1|Theorem §C18.7.1]]); Theorem §CA.11.7 — the two-point, four-point and $n$-point functions of the free field ([[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-6|Theorem §C18.6.6]], [[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-7|Theorem §C18.6.7]], [[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-8|Theorem §C18.6.8]]) and the expansion in the interaction ([[§C18.7 Feynman Rules from the Path Integral#^thm-c18-7-2|Theorem §C18.7.2]], [[§C18.7 Feynman Rules from the Path Integral#^ex-c18-7-1|Example §C18.7.1]]); Def. §CA.11.4 and Theorem §CA.11.8 — the functional determinant, the inverse of the kernel and the cancellation of constants ([[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^def-c18-5-3|Def. §C18.5.3]], [[§C18.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c18-5-6|Theorem §C18.5.6]], [[§C18.6 The Generating Functional and Wick's Theorem#^thm-c18-6-4|Theorem §C18.6.4]], [[§C18.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c18-8-4|Theorem §C18.8.4]]).
> - The degenerate Gaussian (a kernel with a null direction) and the tools of gauge fixing: the delta function of a map, the null direction with a source, complementary projectors — [[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors|§CA.12]].
> - The complex twin: Gaussian integrals over $\mathbb C^N$ with two independent linear terms, whose moments are sums over oriented pairings — [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-2|Theorem §CA.13.2]], [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings#^thm-ca-13-5|Theorem §CA.13.5]].
> - **Used in** (C18 places, Problem Set 14): Theorem §CA.11.1 — the Gaussian of the time-sliced oscillator ([[§C18.13 Partition Functions as Euclidean Path Integrals꞉ the Bosonic Oscillator#^thm-c18-13-9|★ Theorem §C18.13.9]]); Def. §CA.11.3, Theorem §CA.11.6 — the functional derivatives with respect to the two sources of the complex field ([[§C18.12 The Complex Scalar Field꞉ Two Sources and Oriented Pairings#^thm-c18-12-2|Theorem §C18.12.2]]); Theorem §CA.11.5, second derivation — the number of terms of the $n$-point function ([[§C18.6 The Generating Functional and Wick's Theorem#^der-c18-6-8b|Derivation §C18.6.8 (second route)]]).
