---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.12
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]] · ↑ [[· CA Mathematical Methods]] · [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings|§CA.13]] →

*Sources: PHY 513 Lecture 25 (Larsen, 7 Dec 2026), slide 9, and transcript · Peskin & Schroeder, An Introduction to Quantum Field Theory, §9.4, p. 295, the display after eq. (9.53) · Yu Zhao-Huan, 量子场论讲义, §11.4.1, eq. (11.419) (page images checked) · the user's PHY 513 notes, Lecture 25 update, Derivation "The Faddeev–Popov identity" · the statements with a linear term and with general projectors, and the proofs, are written here; checked in `qft-C/tools/l25/verify.py` (block W1).*

The Gaussian integrals of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]] need a kernel without zero eigenvalues ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]]). Lecture 25 meets a kernel that has one, the Maxwell kernel, and removes it by fixing a gauge. This section collects the three facts of finite-dimensional analysis that this takes. The delta function of a map with its Jacobian, which inserts a gauge condition into an integral without changing its value ([[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors#^thm-ca-12-1|Theorem §CA.12.1]]); a Gaussian integral along a null direction of its kernel, which gives a volume rather than a Gaussian factor and forces the linear term to be orthogonal to that direction ([[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors#^thm-ca-12-2|Theorem §CA.12.2]]); and the inverse of a combination of complementary projectors, which is taken coefficient by coefficient ([[§CA.12 Delta Functions of Maps, Null Directions and Complementary Projectors#^thm-ca-12-3|Theorem §CA.12.3]]).

**Setup.** Finite-dimensional real or complex vector spaces; distributions on $\mathbb R^n$ as in [[§CA.2 Generalized Functions|§CA.2]]; the conventions of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]] for columns, transposes and roots ($\xi^TM\xi$, $J^T\xi$, no complex conjugation).

## Delta functions of maps, null directions and complementary projectors

> [!theorem] Theorem §CA.12.1: The Delta Function of a Map and Its Jacobian
> Let $f: \mathbb R^n \to \mathbb R^n$ be smooth with exactly one zero $x_\ast$, which is nondegenerate: $\det Df(x_\ast) \ne 0$, where $Df = (\partial f_i/\partial x_j)$. Assume also that $|f|$ is bounded below outside every neighbourhood of $x_\ast$. Let $\rho \in \mathcal D(\mathbb R^n)$ with $\int\rho = 1$ and $\rho_\varepsilon(y) = \varepsilon^{-n}\rho(y/\varepsilon)$ ([[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]]). Then $\delta^n(f(x)) \equiv \lim_{\varepsilon\to0^+}\rho_\varepsilon(f(x))$ exists in $\mathcal D'(\mathbb R^n)$, and
>
> $$
> \delta^n\bigl(f(x)\bigr) = \frac{\delta^n(x - x_\ast)}{|\det Df(x_\ast)|} , \qquad\text{so that}\qquad 1 = \int d^nx\;\delta^n\bigl(f(x)\bigr)\,\Bigl|\det\frac{\partial f_i}{\partial x_j}\Bigr| .
> $$
>
> 1. **One variable.** For $n = 1$ this is [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 2 for a function with a single simple zero: $1 = \int dx\,\delta(f(x))\,|f'(x)|$.
> 2. **Linear maps.** For $f(x) = Cx - \omega$ with $\det C \ne 0$ the Jacobian is the constant $|\det C|$: $1 = |\det C|\int d^nx\,\delta^n(Cx - \omega)$ for every $\omega \in \mathbb R^n$.
> 3. **A family.** If $g(a, \alpha)$ satisfies the hypotheses as a function of $\alpha \in \mathbb R^n$ for each fixed value of a parameter $a$, then $1 = \int d^n\alpha\;\delta^n\bigl(g(a, \alpha)\bigr)\,\bigl|\det(\partial g_i/\partial\alpha_j)\bigr|$ for every $a$.
> 4. **The modulus.** With $\det$ in place of $|\det|$ the integral is $\operatorname{sign}\det Df(x_\ast) = \pm1$. Where the determinant is a constant, its sign is one more constant factor.
>
> *Source: Peskin & Schroeder §9.4, p. 295, the display after eq. (9.53) ("$1 = (\prod_i\int da_i)\,\delta^{(n)}(\mathbf g(\mathbf a))\det(\partial g_i/\partial a_j)$ for discrete $n$-dimensional vectors") · Yu §11.4.1, eq. (11.419) (page images checked; both write $\det$ without the modulus) · the user's PHY 513 notes, Lecture 25 update, Derivation "The Faddeev–Popov identity" ("for $n$ variables the derivative becomes the Jacobian determinant") · hypotheses and proof written here; checked numerically for $n = 2$, including an orientation-reversing map (`qft-C/tools/l25/verify.py`, W1)*

^thm-ca-12-1

> [!derivation]- Derivation
> **Step 1** (localize). By the inverse function theorem there are neighbourhoods $U$ of $x_\ast$ and $V$ of $0$ such that $f: U \to V$ is a diffeomorphism. Outside $U$, $|f| \ge c > 0$ by hypothesis; $\rho$ has compact support, say in $|y| \le R$, so $\rho_\varepsilon(f(x)) = 0$ outside $U$ as soon as $\varepsilon R < c$.
>
> **Step 2** (change variables). For a test function $\varphi$ and such $\varepsilon$, substitute $y = f(x)$ on $U$, $d^nx = d^ny/|\det Df(f^{-1}(y))|$:
>
> $$
> \int d^nx\;\rho_\varepsilon\bigl(f(x)\bigr)\,\varphi(x) = \int_Vd^ny\;\rho_\varepsilon(y)\,\frac{\varphi\bigl(f^{-1}(y)\bigr)}{\bigl|\det Df\bigl(f^{-1}(y)\bigr)\bigr|} .
> $$
>
> **Step 3** (the limit and the identity). $\rho_\varepsilon \to \delta^n$ and the function multiplying it is continuous at $y = 0$, where $f^{-1}(0) = x_\ast$: the limit is $\varphi(x_\ast)/|\det Df(x_\ast)|$. This is the first formula. Pair with the smooth function $|\det Df(x)|$, which is nonzero near $x_\ast$ (the pairing uses only values near $x_\ast$): the result is $|\det Df(x_\ast)|/|\det Df(x_\ast)| = 1$. Items 2 and 3 are special cases; in item 4 the same pairing with $\det Df$ gives $\det Df(x_\ast)/|\det Df(x_\ast)|$.
>
> **What the derivation shows.**
> - The Jacobian is the price of using $f$, and not $x$, as the argument of the delta function. It is constant exactly when the map is affine.

^der-ca-12-1

*Uses:* [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]]

> [!theorem] Theorem §CA.12.2: A Gaussian Integral with a Null Direction
> Let $M$ be a real symmetric $N \times N$ matrix that is positive semidefinite, with kernel the line spanned by a unit vector $n$. For $J \in \mathbb C^N$ write $J_\parallel = n^TJ$ and $J_\perp = J - J_\parallel n$; let $M^+$ be the inverse of $M$ on the orthogonal complement of $n$, extended by $M^+n = 0$, and $\det{}'M$ the product of the $N - 1$ nonzero eigenvalues. Then, for $L > 0$,
>
> $$
> \int_{|n^Tx| \le L/2}d^Nx\;e^{-\frac12x^TMx + J^Tx} = \Bigl[\int_{-L/2}^{L/2}dt\;e^{J_\parallel t}\Bigr]\;\frac{(2\pi)^{(N-1)/2}}{\sqrt{\det{}'M}}\;e^{\frac12J_\perp^TM^+J_\perp} .
> $$
>
> 1. **No source along $n$** ($J_\parallel = 0$). The bracket is $L$, the length of the null direction inside the region: that integral is not Gaussian. The formula $(2\pi)^{N/2}/\sqrt{\det M}$ of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-1|Theorem §CA.11.1]] has no meaning, since $\det M = 0$, and the integral over $\mathbb R^N$ diverges. The ratio to the value at $J = 0$ is $e^{\frac12J^TM^+J}$, independent of $L$.
> 2. **A real component along $n$.** The bracket is $\frac{2}{J_\parallel}\sinh\frac{J_\parallel L}{2}$; its ratio to $L$ grows without bound as $L \to \infty$.
> 3. **An imaginary component along $n$**, $J_\parallel = i\kappa$. The bracket is $\frac{2}{\kappa}\sin\frac{\kappa L}{2}$, bounded in $L$, and tends to $2\pi\,\delta(\kappa)$ in $\mathcal S'(\mathbb R)$ as $L \to \infty$: the integral over the null direction enforces $J_\parallel = 0$.
>
> So the result of [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]] survives a null direction, with $M^+$ in place of $M^{-1}$ and a length in place of one factor $\sqrt{2\pi/\lambda}$, exactly when the linear term is orthogonal to that direction.
>
> *Source: PHY 513 Lecture 25 (Larsen, 7 Dec 2026), slide 9 ("Convergent Gaussian: $\int d\xi\,e^{-b\xi^2} = \sqrt{\pi/b}$ false for $b = 0$. Undamped Gaussian $\int dA\,e^{0\cdot A^2}$ = 'Volume of field space'") · statement with a linear term and proof written here; checked numerically for $N = 3$ (`qft-C/tools/l25/verify.py`, W1)*

^thm-ca-12-2

> [!derivation]- Derivation
> **Step 1** (adapted coordinates). Let $R$ be an orthogonal matrix whose last column is $n$ ([[§24 Spectral Theorem#^ladr-7-29|LADR 7.29]] gives one that diagonalizes $M$), and $x = R\binom{y}{t}$ with $y \in \mathbb R^{N-1}$, $t = n^Tx$; $|\det R| = 1$. Since $Mn = 0$ and $M^T = M$, $x^TMx = y^TM'y$ with $M'$ the $(N-1)\times(N-1)$ block of $R^TMR$, positive definite with $\det M' = \det{}'M$, and $J^Tx = J'^Ty + J_\parallel t$ with $J'$ the first $N - 1$ components of $R^TJ$.
>
> **Step 2** (the integral factorizes). $\int_{|t| \le L/2}d^{N-1}y\,dt\;e^{-\frac12y^TM'y + J'^Ty}\,e^{J_\parallel t} = \bigl[\int_{-L/2}^{L/2}dt\,e^{J_\parallel t}\bigr]\,(2\pi)^{(N-1)/2}(\det M')^{-1/2}\,e^{\frac12J'^TM'^{-1}J'}$ by [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]] in $N - 1$ variables; $J'^TM'^{-1}J' = J_\perp^TM^+J_\perp = J^TM^+J$.
>
> **Step 3** (the null direction). $\int_{-L/2}^{L/2}dt = L$; $\int_{-L/2}^{L/2}e^{jt}dt = \frac2j\sinh\frac{jL}{2}$; for $j = i\kappa$ this is $\frac2\kappa\sin\frac{\kappa L}{2} = \int_{-L/2}^{L/2}e^{i\kappa t}dt \to 2\pi\delta(\kappa)$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]).
>
> **What the derivation shows.**
> - A kernel of dimension $r$ gives $r$ such factors: a volume $L^r$ when the linear term is orthogonal to the kernel.

^der-ca-12-2

*Uses:* [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]

> [!theorem] Theorem §CA.12.3: Inverting a Combination of Complementary Projectors
> Let $P$ be a linear map on a finite-dimensional vector space $V$ with $P^2 = P$, and $Q = 1 - P$. Then:
>
> 1. $Q^2 = Q$ and $PQ = QP = 0$; $V$ is the direct sum of the ranges of $P$ and $Q$, and $\operatorname{tr}P = \dim\operatorname{ran}P$. Such $P$, $Q$ are **complementary projectors**.
> 2. For numbers $a$, $b$ the map $T = aP + bQ$ multiplies vectors of $\operatorname{ran}P$ by $a$ and vectors of $\operatorname{ran}Q$ by $b$, and $T^m = a^mP + b^mQ$.
> 3. If $P \ne 0 \ne Q$, then $T$ is invertible if and only if $a \ne 0$ and $b \ne 0$, and
>
> $$
> (aP + bQ)^{-1} = \frac1a\,P + \frac1b\,Q , \qquad \det(aP + bQ) = a^{\operatorname{tr}P}\,b^{\operatorname{tr}Q} .
> $$
>
> 4. If $b = 0$ and $a \ne 0$, the kernel of $T = aP$ is $\operatorname{ran}Q$ and $T$ has no inverse, but it is inverted on $\operatorname{ran}P$: $(a^{-1}P)\,T = P$.
>
> *Source: PHY 513 Lecture 25, transcript (a projector squares to itself; the two projectors of the gauge-fixed kernel are inverted coefficient by coefficient) · statement and proof written here; checked with random, not necessarily orthogonal, projectors (`qft-C/tools/l25/verify.py`, W1)*

^thm-ca-12-3

> [!derivation]- Derivation
> **Step 1** (item 1). $Q^2 = 1 - 2P + P^2 = 1 - P = Q$; $PQ = P - P^2 = 0 = QP$. Every $v = Pv + Qv$; if $v = Pu = Qw$ then $v = Pv = PQw = 0$: the sum is direct. On $\operatorname{ran}P$, $P$ is the identity, on $\operatorname{ran}Q$ it is zero, so its trace is $\dim\operatorname{ran}P$.
>
> **Step 2** (item 2). $T(Pv) = aP^2v + bQPv = a\,Pv$ and $T(Qv) = b\,Qv$. $(aP + bQ)^2 = a^2P^2 + ab(PQ + QP) + b^2Q^2 = a^2P + b^2Q$, and by induction for $m$.
>
> **Step 3** (items 3 and 4). $(aP + bQ)(a^{-1}P + b^{-1}Q) = P^2 + \frac ab PQ + \frac ba QP + Q^2 = P + Q = 1$. In a basis adapted to $V = \operatorname{ran}P \oplus \operatorname{ran}Q$ the matrix of $T$ is diagonal with $\operatorname{tr}P$ entries $a$ and $\operatorname{tr}Q$ entries $b$: this gives the determinant, and $T$ is not injective if $a = 0$ or $b = 0$. $aPv = 0$ if and only if $Pv = 0$, that is, $v = Qv$. $(a^{-1}P)(aP) = P^2 = P$.
>
> **What the derivation shows.**
> - The projectors need not be orthogonal with respect to any inner product: only $P^2 = P$ is used.

^der-ca-12-3

*Uses:* [[§3 Subspaces#^ladr-1-41|LADR 1.41]] (direct sum)

> [!remark]- Connections
> - The nondegenerate case, of which Theorem §CA.12.2 is the degenerate one: the Gaussian integral with a linear term and its moments — [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-4|Theorem §CA.11.4]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]].
> - The one-variable delta function of a function with simple zeros — [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]].
> - **Used in** (C18 places, Lecture 25): Theorem §CA.12.1 — the Faddeev–Popov identity in $n$ variables and its functional form ([[§C18.10 The Faddeev–Popov Procedure#^thm-c18-10-1|Theorem §C18.10.1]], [[§C18.10 The Faddeev–Popov Procedure#^thm-c18-10-2|Theorem §C18.10.2]]); Theorem §CA.12.2 — the undamped zero-mode direction of the Maxwell kernel and a source along it ([[§C18.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c18-9-7|Theorem §C18.9.7]]); Theorem §CA.12.3 — the inverse of the gauge-fixed kernel by projectors ([[§C18.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c18-11-4|Theorem §C18.11.4]], [[§C18.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c18-11-5|Theorem §C18.11.5]]) and the Maxwell kernel inverted on the transverse directions only ([[§C18.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing#^thm-c18-9-7|Theorem §C18.9.7]], item 3); in Problem Set 13 the same inversion by projectors ([[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-5|Theorem §C13.7.5]], [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-6|Theorem §C13.7.6]]).
> - **Used in** (Problem Set 15, optional): Theorem §CA.12.3 — the transverse and longitudinal projectors in three dimensions, extended by a third matrix $M$ with $M^2 = k^2T$ that the Chern–Simons term brings; the inverse $(aT + bL + cM)^{-1} = \frac{aT - cM}{a^2 - c^2k^2} + \frac1bL$ and the propagator of the topologically massive photon ([[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^lem-c6-14-8|Lemma §C6.14.8]], [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-9|★ Theorem §C6.14.9]]).
