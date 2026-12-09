---
type: section
subject: "[[Functional Analysis]]"
chapter: 9
section: 51
tags: [functional-analysis, math556]
---
← [[§50 Elementary Spectral Theory]] · ↑ [[· 9 Spectral Theory]] · [[§52 Compact Operators]] →

*Stage: maps — Thread: invertibility. The largest $|\lambda|$ in the spectrum is $\lim \|M^n\|^{1/n}$: one inequality from $\lambda^n \in \sigma(M^n)$, the other from a contour integral for $M^n$. The left shift on $\ell^2$: every point of the open unit disk is an eigenvalue, the unit circle is continuous spectrum.*

*Lecture 23 (Tue Nov 24). Source: the handwritten notes of the lecture; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. The section was checked against Lax §17.1 and §20.2. In the lecture the example of the left shift comes between the statement of the spectral radius formula and its proof; here the proof follows the statement and the example closes the section.*

Throughout this section $X \neq \{0\}$ is a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$, as in [[§50 Elementary Spectral Theory|§50]]. Recall from there: $\rho(M) = \{ \lambda \in \mathbb{C} : \lambda I - M : X \to X \text{ is invertible} \}$ and $\sigma(M) = \mathbb{C} \setminus \rho(M)$; the spectrum $\sigma(M)$ is bounded, closed and nonempty (Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]]); and every $\lambda$ with $|\lambda| > \|M\|$ belongs to $\rho(M)$ (Proposition [[§50 Elementary Spectral Theory#^prop-50-6|§50.6]](1)).

## The Spectral Radius and the Series of the Resolvent

> [!definition] Definition §51.1: Spectral Radius
> Let $X \neq \{0\}$ be a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$. The **spectral radius** of $M$ is
>
> $$
> |\sigma(M)| = \sup \{ |\lambda| : \lambda \in \sigma(M) \} .
> $$
>
> *Lax: §17.1, (12)*

^def-51-1

> [!remark]- Connections
> - The spectrum is nonempty, closed and bounded: [[The Spectrum Is Nonempty, Closed and Bounded]].
> - In finite dimensions the spectral radius is the largest absolute value of an eigenvalue ([[§49 The Resolvent and the Spectrum#^ex-49-2|Ex. §49.2]]).

Since $\sigma(M)$ is nonempty, closed and bounded (Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]]), the supremum is a maximum, and $0 \le |\sigma(M)| \le \|M\|$. The closed disk of radius $|\sigma(M)|$ about $0$ is the smallest closed disk about $0$ that contains the spectrum.

> [!remark] Remark: The Set in the Definition
> In the notes of the lecture the definition reads $|\sigma(M)| = \sup \{ |\lambda| : \lambda \in \rho(M) \}$. The set meant is $\sigma(M)$, as in the proof of the formula later in the same notes: the resolvent set contains every $\lambda$ with $|\lambda| > \|M\|$, so a supremum over $\rho(M)$ would be infinite.

^rem-51-1

![[m556-50-1.svg]]

The spectrum and the circle of radius $|\sigma(M)|$ about $0$: the circle passes through a point $\lambda$ of the spectrum of largest absolute value (dot), and everything outside it is in the resolvent set.

> [!theorem] Lemma §51.1: The Series of the Resolvent for $|\lambda| > \|M\|$
> For every $\lambda \in \mathbb{C}$ with $|\lambda| > \|M\|$, $\lambda I - M$ is invertible and
>
> $$
> (\lambda I - M)^{-1} = \sum_{n=0}^\infty \frac{M^n}{\lambda^{n+1}} ,
> $$
>
> where the series converges in $\mathcal{L}(X, X)$. For every $r > \|M\|$ the convergence is uniform on $\{ \lambda : |\lambda| \ge r \}$: for all such $\lambda$ and all $m$,
>
> $$
> \Bigl\| (\lambda I - M)^{-1} - \sum_{n=0}^m \frac{M^n}{\lambda^{n+1}} \Bigr\| \le \frac{1}{r - \|M\|} \Bigl( \frac{\|M\|}{r} \Bigr)^{m+1} .
> $$
>
> *Lax: §17.1, (13)*

^lem-51-1

> [!proof]+ Proof
> Let $|\lambda| > \|M\|$ and $A = \frac{1}{\lambda} M$, so that $\|A\| = \frac{\|M\|}{|\lambda|} < 1$. By Lemma [[§50 Elementary Spectral Theory#^lem-50-3|§50.3]], $I - A$ is invertible with $(I - A)^{-1} = \sum_{n=0}^\infty A^n$, and $\lambda I - M = \lambda (I - A)$, so
>
> $$
> (\lambda I - M)^{-1} = \frac{1}{\lambda} (I - A)^{-1} = \frac{1}{\lambda} \sum_{n=0}^\infty \frac{M^n}{\lambda^n} = \sum_{n=0}^\infty \frac{M^n}{\lambda^{n+1}} .
> $$
>
> *The uniform estimate.* Let $|\lambda| \ge r > \|M\|$. The remainder after the $m$-th term is $\sum_{n=m+1}^\infty \frac{M^n}{\lambda^{n+1}}$, and by $\|M^n\| \le \|M\|^n$ and the geometric series,
>
> $$
> \Bigl\| \sum_{n=m+1}^\infty \frac{M^n}{\lambda^{n+1}} \Bigr\| \le \sum_{n=m+1}^\infty \frac{\|M\|^n}{r^{n+1}} = \frac{1}{r} \Bigl( \frac{\|M\|}{r} \Bigr)^{m+1} \frac{1}{1 - \|M\|/r} = \frac{1}{r - \|M\|} \Bigl( \frac{\|M\|}{r} \Bigr)^{m+1} .
> $$

^pf-51-1

*Uses:* [[§50 Elementary Spectral Theory#^lem-50-3|§50.3]]

> [!remark]- Connections
> - The series: [[Neumann Series]]; method [[Functional Analysis Problem-Solving Techniques#^rem-t35|Technique 35]].
> - Scalar model: [[§73a The Geometric Series]], [[§66 Laurent Series]] (Complex Variables).

> [!remark] Remark: The Radius of Convergence
> The series of the lemma is a power series in $\frac{1}{\lambda}$ with operator coefficients. For a series of numbers the root test gives the exact region of convergence ([[§69★ Absolute and Uniform Convergence of Power Series|circle of convergence]]): the power series $\sum_{n=0}^\infty a_n x^n$ converges for
>
> $$
> |x| < \liminf_{n \to \infty} \frac{1}{|a_n|^{1/n}} = \frac{1}{\limsup_{n \to \infty} |a_n|^{1/n}} ,
> $$
>
> and so $\sum_n \frac{a_n}{\lambda^{n+1}}$ converges for $|\lambda| > \limsup_{n \to \infty} |a_n|^{1/n}$ and diverges for $|\lambda| < \limsup_{n \to \infty} |a_n|^{1/n}$. For the series of the resolvent the numbers $\|M^n\|$ take the place of $|a_n|$. This suggests that the series converges not only for $|\lambda| > \|M\|$ but for $|\lambda| > \limsup_n \|M^n\|^{1/n}$, and that this number is the radius of the smallest disk about $0$ outside of which the resolvent exists, that is, the spectral radius. The theorem of this section says so (Theorem [[§51 The Spectral Radius#^thm-51-4|§51.4]] and Corollary [[§51 The Spectral Radius#^cor-51-6|§51.6]]).

^rem-51-2

## The Spectral Radius Formula

> [!theorem] Lemma §51.2: Powers and the Spectrum
> Let $n \ge 1$ and $\lambda \in \mathbb{C}$.
>
> 1. If $\lambda^n \in \rho(M^n)$, then $\lambda \in \rho(M)$.
> 2. If $\lambda \in \sigma(M)$, then $\lambda^n \in \sigma(M^n)$.
>
> *Lax: §17.2, Thm 5(iii) (the spectral mapping theorem, of which this is a part for $f(\zeta) = \zeta^n$)*

^lem-51-2

> [!proof]+ Proof
> (1) Assume $\lambda^n \in \rho(M^n)$, that is, $\lambda^n I - M^n : X \to X$ is invertible. As for numbers, where $a^n - b^n = (a - b)(a^{n-1} + a^{n-2} b + \cdots + b^{n-1})$,
>
> $$
> \lambda^n I - M^n = (\lambda I - M) \bigl( \lambda^{n-1} I + \lambda^{n-2} M + \cdots + M^{n-1} \bigr) = (\lambda I - M)\, P(M) ,
> $$
>
> where $P(M) = \sum_{j=0}^{n-1} \lambda^{n-1-j} M^j \in \mathcal{L}(X, X)$. (Multiplying out, $(\lambda I - M) P(M) = \sum_{j=0}^{n-1} \lambda^{n-j} M^j - \sum_{j=0}^{n-1} \lambda^{n-1-j} M^{j+1}$, and all terms cancel except $\lambda^n I$ and $-M^n$.) The two factors commute, $(\lambda I - M) P(M) = P(M) (\lambda I - M)$, because both are sums of powers of $M$, and powers of $M$ commute with one another. So $\lambda I - M$ and $P(M)$ are commuting operators whose product is invertible. By Lemma [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]](3), $\lambda I - M$ is invertible, that is, $\lambda \in \rho(M)$.
>
> (2) This is the contrapositive of (1): if $\lambda^n \notin \sigma(M^n)$, then $\lambda^n \in \rho(M^n)$, so $\lambda \in \rho(M)$ by (1), that is, $\lambda \notin \sigma(M)$.

^pf-51-2

*Uses:* [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]]

> [!remark]- Connections
> - Commuting factors of an invertible product: [[§50 Elementary Spectral Theory#^lem-50-2|Lem. §50.2]](3); method [[Functional Analysis Problem-Solving Techniques#^rem-t37|Technique 37]].

The second half of the proof of the formula integrates the resolvent over circles. In the lecture the integrals are written for the operator-valued function itself. Here they are read through functionals, as in the proof that the spectrum is not empty: for $\ell \in \bigl( \mathcal{L}(X, X) \bigr)'$ the function $\ell\bigl( (\zeta I - M)^{-1} \bigr)$ is a scalar analytic function on $\rho(M)$ (Propositions [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]] and [[§48 Weak and Strong Analyticity#^prop-48-1|§48.1]]), and only integrals of scalar functions occur. Three further facts of complex analysis are used, besides those listed before Dunford's theorem in [[§48 Weak and Strong Analyticity|§48]]; they are not proved in this course. Let $C_r = \{ \zeta : |\zeta| = r \}$ denote the circle of radius $r$ about $0$, traversed counterclockwise.

1. *Powers.* $\frac{1}{2\pi i} \oint_{C_r} \frac{d\zeta}{\zeta} = 1$, and $\frac{1}{2\pi i} \oint_{C_r} \zeta^j\, d\zeta = 0$ for every integer $j \neq -1$.
2. *Term-by-term integration.* If continuous functions $g_m$ converge to $g$ uniformly on $C_r$, then $\oint_{C_r} g_m\, d\zeta \to \oint_{C_r} g\, d\zeta$.
3. *Deformation of the contour* ([[§53 Multiply Connected Domains#^cor-53-2|principle of deformation of paths]]). If $g$ is analytic on an open set that contains the closed ring $\{ r_1 \le |\zeta| \le r_2 \}$, then $\oint_{C_{r_1}} g\, d\zeta = \oint_{C_{r_2}} g\, d\zeta$.

> [!theorem] Lemma §51.3: A Contour Integral for $M^n$
> Let $\varepsilon > 0$ and let $C = \{ \zeta \in \mathbb{C} : |\zeta| = |\sigma(M)| + \varepsilon \}$, traversed counterclockwise. Then for every $n \ge 0$
>
> $$
> M^n = \frac{1}{2\pi i} \oint_C (\zeta I - M)^{-1}\, \zeta^n\, d\zeta ,
> $$
>
> in the sense that for every $\ell \in \bigl( \mathcal{L}(X, X) \bigr)'$
>
> $$
> \ell(M^n) = \frac{1}{2\pi i} \oint_C \ell\bigl( (\zeta I - M)^{-1} \bigr)\, \zeta^n\, d\zeta .
> $$
>
> *Lax: §17.1, (17)*

^lem-51-3

> [!proof]+ Proof
> Fix $\ell \in \bigl( \mathcal{L}(X, X) \bigr)'$ and $n \ge 0$, and put $g(\zeta) = \ell\bigl( (\zeta I - M)^{-1} \bigr)\, \zeta^n$ for $\zeta \in \rho(M)$.
>
> **Step 1: the formula on the circle $C_1 = \{ |\zeta| = \|M\| + 1 \}$.** For $|\zeta| > \|M\|$, by Lemma [[§51 The Spectral Radius#^lem-51-1|§51.1]],
>
> $$
> \zeta^n\, (\zeta I - M)^{-1} = \sum_{m=0}^\infty \frac{M^m}{\zeta^{m+1}}\, \zeta^n , \qquad \text{hence} \qquad g(\zeta) = \sum_{m=0}^\infty \ell(M^m)\, \zeta^{n - m - 1} ,
> $$
>
> because $\ell$ is linear and continuous. On $C_1$ the convergence is uniform: by the estimate of Lemma [[§51 The Spectral Radius#^lem-51-1|§51.1]] with $r = \|M\| + 1$, for every $p \ge 0$ the remainder of the series for $g$ after the terms with index $0, \ldots, p$ is at most $\|\ell\|\, (\|M\| + 1)^n \bigl( \frac{\|M\|}{\|M\| + 1} \bigr)^{p+1}$ at every point of $C_1$ (there $|\zeta|^n = (\|M\| + 1)^n$ and $\frac{1}{r - \|M\|} = 1$). So the series may be integrated term by term (fact (2)), and by fact (1)
>
> $$
> \frac{1}{2\pi i} \oint_{C_1} \frac{1}{\zeta}\, d\zeta = 1 , \qquad \frac{1}{2\pi i} \oint_{C_1} \zeta^{n - m - 1}\, d\zeta = 0 \quad \text{for all } m \neq n ,
> $$
>
> only the term with $m = n$ remains:
>
> $$
> \frac{1}{2\pi i} \oint_{C_1} g(\zeta)\, d\zeta = \ell(M^n) .
> $$
>
> **Step 2: from $C_1$ to $C$.** The function $g$ is analytic on $\rho(M)$: the resolvent is analytic there (Proposition [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]]), so $\ell\bigl( (\zeta I - M)^{-1} \bigr)$ is analytic (Proposition [[§48 Weak and Strong Analyticity#^prop-48-1|§48.1]]), and $\zeta^n$ is a polynomial. By Definition [[§51 The Spectral Radius#^def-51-1|§51.1]], every $\zeta$ with $|\zeta| > |\sigma(M)|$ is in $\rho(M)$. The closed ring between the circles $C$ and $C_1$ consists of points with $|\zeta| \ge \min(|\sigma(M)| + \varepsilon, \|M\| + 1) > |\sigma(M)|$, so it lies in the open set $\{ |\zeta| > |\sigma(M)| \} \subset \rho(M)$, on which $g$ is analytic. By fact (3),
>
> $$
> \ell(M^n) = \frac{1}{2\pi i} \oint_{C_1} \ell\bigl( (\zeta I - M)^{-1} \bigr)\, \zeta^n\, d\zeta = \frac{1}{2\pi i} \oint_{C} \ell\bigl( (\zeta I - M)^{-1} \bigr)\, \zeta^n\, d\zeta .
> $$

^pf-51-3

*Uses:* [[§51 The Spectral Radius#^lem-51-1|§51.1]], [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]], [[§48 Weak and Strong Analyticity#^prop-48-1|§48.1]], [[§51 The Spectral Radius#^def-51-1|Def. §51.1]]

> [!remark]- Connections
> - Tools from complex analysis: [[§53 Multiply Connected Domains#^cor-53-2|deformation of paths]], [[Cauchy–Goursat Theorem]]; the integrals of powers, [[§45 Some Examples (Contour Integrals)]].
> - Tools from this course: the resolvent is analytic, [[§50 Elementary Spectral Theory#^prop-50-8|Prop. §50.8]]; method [[Functional Analysis Problem-Solving Techniques#^rem-t36|Technique 36]].

![[m556-50-2.svg]]

The spectrum, the circle $C$ of radius $|\sigma(M)| + \varepsilon$ (dashed) and the larger circle $C_1$. The series of the resolvent is available on $C_1$; between the two circles the resolvent is analytic, so the integral may be moved from $C_1$ to $C$.

> [!theorem] Theorem §51.4: The Spectral Radius Formula
> Let $X \neq \{0\}$ be a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$. Then the limit $\lim_{n \to \infty} \|M^n\|^{1/n}$ exists, and
>
> $$
> |\sigma(M)| = \lim_{n \to \infty} \|M^n\|^{1/n} .
> $$
>
> *Lax: §17.1, Thm 4(ii), (12$'$)*

^thm-51-4

> [!proof]+ Proof
> **Part 1: $|\sigma(M)| \le \liminf_{n \to \infty} \|M^n\|^{1/n}$.** Let $\lambda \in \sigma(M)$ and $n \ge 1$. By Lemma [[§51 The Spectral Radius#^lem-51-2|§51.2]](2), $\lambda^n \in \sigma(M^n)$. The spectrum of the operator $M^n$ lies in the disk of radius $\|M^n\|$ (Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]], applied to $M^n$), so
>
> $$
> |\lambda^n| \le \|M^n\| , \qquad \text{that is,} \qquad |\lambda| \le \|M^n\|^{1/n} .
> $$
>
> Taking the supremum over $\lambda \in \sigma(M)$,
>
> $$
> |\sigma(M)| = \sup \{ |\lambda| : \lambda \in \sigma(M) \} \le \|M^n\|^{1/n} \qquad \text{for all } n \ge 1 ,
> $$
>
> and therefore $|\sigma(M)| \le \liminf_{n \to \infty} \|M^n\|^{1/n}$.
>
> **Part 2: $\limsup_{n \to \infty} \|M^n\|^{1/n} \le |\sigma(M)| + \varepsilon$ for every $\varepsilon > 0$.** Let $\varepsilon > 0$, $r = |\sigma(M)| + \varepsilon$ and $C = \{ |\zeta| = r \}$, counterclockwise. The resolvent is continuous on $\rho(M) \supset C$ (Proposition [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]]), and $C$ is compact, so
>
> $$
> c := \max_{\zeta \in C} \|(\zeta I - M)^{-1}\| < \infty .
> $$
>
> Let $k \ge 1$ and $\ell \in \bigl( \mathcal{L}(X, X) \bigr)'$. By Lemma [[§51 The Spectral Radius#^lem-51-3|§51.3]] and the bound for contour integrals (fact (3) of the list before Dunford's theorem in [[§48 Weak and Strong Analyticity|§48]]; the circle $C$ has length $2\pi r$),
>
> $$
> |\ell(M^k)| = \Bigl| \frac{1}{2\pi i} \oint_C \ell\bigl( (\zeta I - M)^{-1} \bigr)\, \zeta^k\, d\zeta \Bigr| \le \frac{1}{2\pi}\, \|\ell\|\, c\, r^k \cdot 2\pi r = \|\ell\|\, c\, r^{k+1} .
> $$
>
> The norm of an element of a normed space is the maximum of $|\ell(\cdot)|$ over the functionals with $\|\ell\| \le 1$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]], applied in $\mathcal{L}(X, X)$). Hence
>
> $$
> \|M^k\| \le c\, r^{k+1} = c(M)\, \bigl( |\sigma(M)| + \varepsilon \bigr)^k , \qquad c(M) := c\, r ,
> $$
>
> where $c(M)$ depends on $\varepsilon$ but not on $k$. Taking $k$-th roots,
>
> $$
> \|M^k\|^{1/k} \le \bigl( |\sigma(M)| + \varepsilon \bigr)\, c(M)^{1/k} ,
> $$
>
> and $c(M)^{1/k} \to 1$ as $k \to \infty$, since $c(M) > 0$: for $\zeta \in C$ the operator $(\zeta I - M)^{-1}$ is invertible, so it is not the zero operator on $X \neq \{0\}$, hence $c > 0$ and $c(M) = c\, r > 0$. So $\limsup_{k \to \infty} \|M^k\|^{1/k} \le |\sigma(M)| + \varepsilon$.
>
> **Conclusion.** Since $\varepsilon > 0$ is arbitrary, Part 2 gives $\limsup_n \|M^n\|^{1/n} \le |\sigma(M)|$. With Part 1,
>
> $$
> |\sigma(M)| \le \liminf_{n \to \infty} \|M^n\|^{1/n} \le \limsup_{n \to \infty} \|M^n\|^{1/n} \le |\sigma(M)| .
> $$
>
> So the limit exists and equals $|\sigma(M)|$.

^pf-51-4

*Uses:* [[§51 The Spectral Radius#^lem-51-2|§51.2]], [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]], [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]], [[§51 The Spectral Radius#^lem-51-3|§51.3]], [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]]

> [!remark]- Connections
> - The bound for contour integrals: [[ML-Inequality]]; the norm through functionals: [[The Norm as a Maximum over the Dual]].
> - Compare the radius of convergence of a scalar power series (the remark above).

> [!theorem] Corollary §51.5: The Sequence $\|M^n\|^{1/n}$
> Let $X \neq \{0\}$ be a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$.
>
> 1. $|\sigma(M)| \le \|M^n\|^{1/n} \le \|M\|$ for every $n \ge 1$, and $|\sigma(M)| = \inf_{n \ge 1} \|M^n\|^{1/n}$.
> 2. $\|M^{2n}\|^{1/(2n)} \le \|M^n\|^{1/n}$ for every $n \ge 1$.
>
> *Source: filled in*

^cor-51-5

> [!proof]+ Proof
> (1) The first inequality is Part 1 of the proof of Theorem [[§51 The Spectral Radius#^thm-51-4|§51.4]]; the second is $\|M^n\| \le \|M\|^n$ (Proposition [[§47 The Transpose#^prop-47-13|§47.13]](1)). So $|\sigma(M)|$ is a lower bound of the numbers $\|M^n\|^{1/n}$, and by the theorem it is their limit; a lower bound that is also the limit is the infimum.
>
> (2) This is the computation in the margin of the notes: $\|M^{2n}\| = \|M^n \cdot M^n\| \le \|M^n\|\, \|M^n\| = \|M^n\|^2$, so $\|M^{2n}\|^{1/(2n)} \le \bigl( \|M^n\|^2 \bigr)^{1/(2n)} = \|M^n\|^{1/n}$.

^pf-51-5

*Uses:* [[§51 The Spectral Radius#^thm-51-4|§51.4]], [[§47 The Transpose#^prop-47-13|§47.13]]

> [!theorem] Corollary §51.6: Where the Series of the Resolvent Converges
> Let $X \neq \{0\}$ be a Banach space over $\mathbb{C}$ and $M \in \mathcal{L}(X, X)$.
>
> 1. For every $\lambda$ with $|\lambda| > |\sigma(M)|$ the series $\sum_{n=0}^\infty \frac{M^n}{\lambda^{n+1}}$ converges in $\mathcal{L}(X, X)$, and its sum is $(\lambda I - M)^{-1}$.
> 2. For every $\lambda \neq 0$ with $|\lambda| < |\sigma(M)|$ the series does not converge.
>
> *Source: HW12, Problem 5 · filled in*

^cor-51-6

> [!proof]+ Proof
> (1) Let $|\lambda| > |\sigma(M)|$ and choose $q$ with $|\sigma(M)| < q < |\lambda|$. By Theorem [[§51 The Spectral Radius#^thm-51-4|§51.4]] there is $N$ with $\|M^n\|^{1/n} \le q$ for $n \ge N$, so $\bigl\| \frac{M^n}{\lambda^{n+1}} \bigr\| \le \frac{1}{|\lambda|} \bigl( \frac{q}{|\lambda|} \bigr)^n$ for $n \ge N$. The partial sums $S_m = \sum_{n=0}^m \frac{M^n}{\lambda^{n+1}}$ are therefore Cauchy in the Banach space $\mathcal{L}(X, X)$, by comparison with a geometric series, as in Step 1 of the proof of Lemma [[§50 Elementary Spectral Theory#^lem-50-3|§50.3]]; let $S$ be their limit. The products telescope,
>
> $$
> (\lambda I - M)\, S_m = S_m\, (\lambda I - M) = \sum_{n=0}^m \frac{M^n}{\lambda^n} - \sum_{n=0}^m \frac{M^{n+1}}{\lambda^{n+1}} = I - \frac{M^{m+1}}{\lambda^{m+1}} ,
> $$
>
> and, for $m + 1 \ge N$, $\bigl\| \frac{M^{m+1}}{\lambda^{m+1}} \bigr\| \le \bigl( \frac{q}{|\lambda|} \bigr)^{m+1}$, which tends to $0$ as $m \to \infty$. Letting $m \to \infty$, $(\lambda I - M) S = S (\lambda I - M) = I$, so $S = (\lambda I - M)^{-1}$ (Lemma [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]](1)).
>
> (2) Let $0 < |\lambda| < |\sigma(M)|$ and suppose the series converges. Then its terms tend to $0$, so they are bounded: there is $K$ with $\|M^n\| \le K |\lambda|^{n+1}$ for all $n$. Taking $n$-th roots and the limit, $|\sigma(M)| = \lim_n \|M^n\|^{1/n} \le |\lambda|$, a contradiction.

^pf-51-6

*Uses:* [[§51 The Spectral Radius#^thm-51-4|§51.4]], [[§50 Elementary Spectral Theory#^lem-50-3|§50.3]], [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]]

> [!example] Example §51.1: The Spectral Radius and the Norm
> 1. *Multiplication by $t$ on $C[0,1]$ or on $L^2[0,1]$.* Here $\sigma(M) = [0,1]$ (Examples [[§49 The Resolvent and the Spectrum#^ex-49-3|§49.3]] and [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]), so $|\sigma(M)| = 1$. Also $M^n$ is multiplication by $t^n$, with $\|M^n\| \le 1$, and $|\sigma(M)| \le \|M^n\|^{1/n}$ gives $\|M^n\| = 1$ for every $n$: the spectral radius equals the norm.
> 2. *A nilpotent matrix.* For $M = \bigl( \begin{smallmatrix} 0 & a \\ 0 & 0 \end{smallmatrix} \bigr)$ on $\mathbb{C}^2$ with the Euclidean norm and $a > 0$ (Example [[§50 Elementary Spectral Theory#^ex-50-2|§50.2]](3)), $\|M\| = a$ and $M^n = 0$ for $n \ge 2$. So $\|M^n\|^{1/n} = 0$ for $n \ge 2$ and $|\sigma(M)| = 0$, in agreement with $\sigma(M) = \{0\}$: the spectral radius can be much smaller than the norm, and the series of the resolvent, here $\frac{1}{\lambda} I + \frac{1}{\lambda^2} M$, converges for every $\lambda \neq 0$ and not only for $|\lambda| > \|M\| = a$.
> 3. *A matrix with two eigenvalues.* For $M = \bigl( \begin{smallmatrix} 0.5 & 2 \\ 0 & 0.8 \end{smallmatrix} \bigr)$ on $\mathbb{C}^2$ with the Euclidean norm, $\sigma(M) = \{0.5, 0.8\}$ and $|\sigma(M)| = 0.8$, while $\|M\| \approx 2.20$. The numbers $\|M^n\|^{1/n}$ decrease from $2.20$ towards $0.8$; the figure shows them.
>
> *Source: not from lecture · filled in*

^ex-51-1

![[m556-50-3.svg]]

The numbers $\|M^n\|^{1/n}$ for the matrix of Example [[§51 The Spectral Radius#^ex-51-1|§51.1]](3), $n = 1, \ldots, 24$: they start at $\|M\|$, stay above $|\sigma(M)|$ (Corollary [[§51 The Spectral Radius#^cor-51-5|§51.5]](1)) and tend to it. (Not from lecture; figure added, values computed.)

## The Spectrum of the Left Shift

In this example the entries of a sequence are numbered from $0$:

$$
\ell^2 = \Bigl\{ a = (a_0, a_1, a_2, \ldots) : \|a\| = \Bigl( \sum_{j=0}^\infty |a_j|^2 \Bigr)^{1/2} < \infty \Bigr\} , \qquad L a = (a_1, a_2, a_3, \ldots) .
$$

$L$ is the left shift; it is the operator $T$ of Examples [[§46 Convergence of Operators#^ex-46-1|§46.1]] and [[§50 Elementary Spectral Theory#^ex-50-1|§50.1]], where the entries are numbered from $1$.

> [!example] Example §51.2: The Spectrum of the Left Shift on $\ell^2$
> Let $L : \ell^2 \to \ell^2$ be the left shift, $L(a_0, a_1, a_2, \ldots) = (a_1, a_2, a_3, \ldots)$. Then:
>
> 1. $\|L^n\| = 1$ for every $n \ge 1$, so $|\sigma(L)| = \lim_{n \to \infty} \|L^n\|^{1/n} = 1$ and $\sigma(L) \subset \{ \lambda : |\lambda| \le 1 \}$.
> 2. Every $\lambda$ with $|\lambda| < 1$ is an eigenvalue of $L$, with the eigenvectors $a_0\, (1, \lambda, \lambda^2, \ldots)$, $a_0 \neq 0$; no $\lambda$ with $|\lambda| \ge 1$ is an eigenvalue. So $\sigma_p(L) = \{ \lambda : |\lambda| < 1 \}$.
> 3. Every $\lambda$ with $|\lambda| = 1$ belongs to the continuous spectrum: $\lambda I - L$ is one-to-one, its range is dense in $\ell^2$, and its range is not $\ell^2$. So $\sigma_c(L) = \{ \lambda : |\lambda| = 1 \}$.
> 4. $\sigma(L) = \{ \lambda : |\lambda| \le 1 \}$, the closed unit disk, and $\sigma_r(L) = \varnothing$.
>
> *Lax: §20.2, Thm 4 and its proof*

^ex-51-2

> [!proof]+ Proof
> **(1) The norms of the powers.** $L^2 a = (a_2, a_3, \ldots)$, and in general $L^n a = (a_n, a_{n+1}, \ldots)$. Hence
>
> $$
> \|L^n a\|_{\ell^2}^2 = \sum_{j=n}^\infty |a_j|^2 \le \|a\|_{\ell^2}^2 , \qquad \text{so} \qquad \|L^n\| \le 1 .
> $$
>
> For the unit vector $e_n = (0, \ldots, 0, 1, 0, \ldots)$, whose entry $1$ is preceded by $n$ zeros,
>
> $$
> L^n e_n = (1, 0, 0, \ldots) = e_0 , \qquad \|L^n e_n\| = \|e_0\| = 1 = \|e_n\| ,
> $$
>
> so $\|L^n\| \ge 1$. Together $\|L^n\| = 1$. By the spectral radius formula (Theorem [[§51 The Spectral Radius#^thm-51-4|§51.4]]), $|\sigma(L)| = \lim_n \|L^n\|^{1/n} = 1$, and therefore $\sigma(L) \subset \{ \lambda : |\lambda| \le 1 \}$.
>
> **(2) The eigenvalues.** For $\lambda \in \mathbb{C}$ and $a \in \ell^2$,
>
> $$
> (\lambda I - L) a = (\lambda a_0 - a_1,\ \lambda a_1 - a_2,\ \lambda a_2 - a_3,\ \ldots) .
> $$
>
> So $(\lambda I - L) a = 0$ if and only if $a_{j+1} = \lambda a_j$ for all $j \ge 0$, that is, $a_1 = \lambda a_0$, $a_2 = \lambda a_1 = \lambda^2 a_0$, and in general $a_{j+1} = \lambda^{j+1} a_0$:
>
> $$
> a = a_0\, (1, \lambda, \lambda^2, \ldots) .
> $$
>
> For $a_0 \neq 0$ this sequence belongs to $\ell^2$ if and only if $\sum_{k=0}^\infty |\lambda|^{2k} < \infty$, that is, if and only if $|\lambda| < 1$. Hence for $|\lambda| < 1$ the vector $(1, \lambda, \lambda^2, \ldots) \in \ell^2$ is an eigenvector and $\lambda \in \sigma_p(L)$; for $|\lambda| \ge 1$ the only solution in $\ell^2$ is $a = 0$, so $\lambda I - L$ is one-to-one and $\lambda \notin \sigma_p(L)$.
>
> **(3) The unit circle $|\lambda| = 1$.** By (2), $\lambda I - L : \ell^2 \to \ell^2$ is one-to-one.
>
> *$R(\lambda I - L) \neq \ell^2$.* The spectrum $\sigma(L)$ is closed (Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]]) and contains $\{ \lambda : |\lambda| < 1 \}$ by (2), so it contains the closure of this set: every $\lambda$ with $|\lambda| = 1$ is in $\sigma(L)$, and $\lambda I - L$ is not invertible. Since it is one-to-one, it is not onto. (If it were onto, it would be one-to-one and onto, and its inverse would be bounded by the open mapping theorem, in the form of Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]].)
>
> *Claim: $\overline{R(\lambda I - L)} = \ell^2$.* Let $b = (b_0, b_1, \ldots) \in \ell^2$. We look for $a \in \ell^2$ with $(\lambda I - L) a = b$, that is,
>
> $$
> (\lambda a_0 - a_1,\ \lambda a_1 - a_2,\ \ldots,\ \lambda a_j - a_{j+1},\ \ldots) = (b_0, b_1, \ldots, b_j, \ldots) , \qquad \text{so} \qquad b_j = \lambda a_j - a_{j+1} .
> $$
>
> Solving for $a_{j+1}$ and inserting the same relation for $a_j$, $a_{j-1}$, \ldots,
>
> $$
> \begin{aligned}a_{j+1} = \lambda a_j - b_j &= \lambda (\lambda a_{j-1} - b_{j-1}) - b_j \\
> &= \lambda^2 a_{j-1} - \lambda b_{j-1} - b_j \\
> &= \lambda^2 (\lambda a_{j-2} - b_{j-2}) - \lambda b_{j-1} - b_j \\
> &= \cdots \\
> &= \lambda^{j+1} a_0 - \sum_{k=0}^j \lambda^{j-k} b_k = \lambda^j \Bigl( \lambda a_0 - \sum_{k=0}^j \frac{b_k}{\lambda^k} \Bigr) .\end{aligned}
> $$
>
> So $a_0$ determines $a$, and since $|\lambda| = 1$,
>
> $$
> |a_{j+1}| = \Bigl| \lambda a_0 - \sum_{k=0}^j \frac{b_k}{\lambda^k} \Bigr| .
> $$
>
> *Claim: every finite sequence $b = (b_0, b_1, \ldots, b_N, 0, 0, \ldots)$ belongs to $R(\lambda I - L)$.* Let
>
> $$
> a_0 = \sum_{k=0}^N \frac{b_k}{\lambda^{k+1}} ,
> $$
>
> and find $a_1, \ldots, a_N$ from the recursion $a_{j+1} = \lambda a_j - b_j$. For $j \ge N$, since $b_k = 0$ for $k > N$,
>
> $$
> |a_{j+1}| = \Bigl| \lambda a_0 - \sum_{k=0}^N \frac{b_k}{\lambda^k} \Bigr| = 0 ,
> $$
>
> so $a_{N+1} = a_{N+2} = \cdots = 0$. Thus $a = (a_0, \ldots, a_N, 0, 0, \ldots) \in \ell^2$, and $(\lambda I - L) a = b$ by construction.
>
> *The finite sequences are dense in $\ell^2$.* For $b \in \ell^2$ let $b^{(N)} = (b_0, \ldots, b_N, 0, 0, \ldots)$. Then $\|b - b^{(N)}\|^2 = \sum_{j > N} |b_j|^2 \to 0$ as $N \to \infty$, the tail of a convergent series. So every $b \in \ell^2$ is a limit of elements of $R(\lambda I - L)$, and $\overline{R(\lambda I - L)} = \ell^2$. By Definition [[§49 The Resolvent and the Spectrum#^def-49-6|§49.6]], $\lambda \in \sigma_c(L)$.
>
> **(4) Conclusion.** By (1), $\sigma(L) \subset \{ |\lambda| \le 1 \}$; by (2) and (3) every $\lambda$ with $|\lambda| \le 1$ is in $\sigma_p(L)$ or in $\sigma_c(L)$. So $\sigma(L)$ is the closed unit disk, $\sigma_p(L)$ the open unit disk and $\sigma_c(L)$ the unit circle; by Proposition [[§49 The Resolvent and the Spectrum#^prop-49-4|§49.4]], $\sigma_r(L) = \varnothing$.

^pf-ex-51-2

*Uses:* [[§51 The Spectral Radius#^thm-51-4|§51.4]], [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]], [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§49 The Resolvent and the Spectrum#^def-49-6|Def. §49.6]], [[§49 The Resolvent and the Spectrum#^prop-49-4|§49.4]]

> [!remark]- Connections
> - The left shift before: powers converge strongly but not uniformly, [[§46 Convergence of Operators#^ex-46-1|Ex. §46.1]]; it has only a right inverse, [[§50 Elementary Spectral Theory#^ex-50-1|Ex. §50.1]].
> - The three parts of the spectrum: [[§49 The Resolvent and the Spectrum#^def-49-5|Def. §49.5]], [[§49 The Resolvent and the Spectrum#^def-49-6|Def. §49.6]], [[§49 The Resolvent and the Spectrum#^def-49-7|Def. §49.7]].
> - In finite dimensions eigenvectors for distinct eigenvalues are linearly independent, so there are at most $\dim V$ eigenvalues: [[§14 Invariant Subspaces#^ladr-5-11|LADR 5.11]].

![[m556-50-4.svg]]

The spectrum of the left shift on $\ell^2$: the open unit disk consists of eigenvalues (blue), the unit circle is continuous spectrum (red), and the outside is the resolvent set. (Not from lecture; figure added.)

![[m556-50-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* The sequence $(1, \lambda, \lambda^2, \ldots)$ as $|\lambda|$ increases from $0.3$ to $1$ (bars: $|\lambda|^j$ for $j < 40$). For $|\lambda| < 1$ the entries decay and the sequence is in $\ell^2$: an eigenvector of the left shift. Its norm $(1 - |\lambda|^2)^{-1/2}$ grows without bound as $|\lambda| \to 1$ (lower right). At $|\lambda| = 1$ every entry has absolute value $1$ (red) and the sequence is no longer in $\ell^2$: the points of the unit circle are in the spectrum without being eigenvalues.

> [!remark] Remark: What the Example Shows
> The spectrum of the left shift is a whole disk, and it has uncountably many eigenvalues: in infinite dimensions there is no bound on the number of eigenvalues. The radius $1$ of the disk is $\|L\|$, so here the bound $\sigma(M) \subset \{ |\lambda| \le \|M\| \}$ is attained in every direction. The boundary of the spectrum is not point spectrum: on the circle $|\lambda| = 1$ the would-be eigenvector $(1, \lambda, \lambda^2, \ldots)$ has entries of absolute value $1$ and is not in $\ell^2$, in the same way as the would-be eigenfunctions of multiplication by $t$ are not in $L^2[0,1]$ (the remark *The Position Operator* in [[§49 The Resolvent and the Spectrum|§49]]). Lax treats the two shifts together: the right shift has the same spectrum, the closed unit disk, and no eigenvalues (§20.2, Thm 4 and Exercise 2).

^rem-51-3
