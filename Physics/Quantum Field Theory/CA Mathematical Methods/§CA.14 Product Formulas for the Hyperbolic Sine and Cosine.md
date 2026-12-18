---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.14
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.13 Gaussian Integrals in Complex Variables and Oriented Pairings|§CA.13]] · ↑ [[· CA Mathematical Methods]]

*Sources: PHY 513, Problem Set 14 (optional), Problem 2 (statement: the two product formulas, "You may need the product formula $\sinh z = z\prod_{n=1}^\infty\bigl(1 + \frac{z^2}{n^2\pi^2}\bigr)$", "$\cosh z = \prod_{n=0}^\infty\bigl(1 + \frac{z^2}{(n + \frac12)^2\pi^2}\bigr)$"; page images checked) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 9.2(b), p. 313 (the identity for $\sinh z$; page image checked) · the proofs are written here: Euler's factorization through the roots of unity, with the passage to the limit by a dominated-convergence argument for products (Tannery's theorem); checked in `qft-C/tools/release1415/verify_A.py` (block A4).*

The partition function of an oscillator, computed as a path integral over Fourier modes, is an infinite product over the mode frequencies, and it is recognized as a hyperbolic function through the product formulas for $\sinh$ and $\cosh$ ([[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-5|Theorem §CA.14.5]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-6|Theorem §CA.14.6]]). This section proves them. The proof starts from two exact identities for finitely many factors, products over the $N$-th roots of $1$ and of $-1$ ([[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-1|Lemma §CA.14.1]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-3|Corollary §CA.14.3]]), and lets $N \to \infty$ under a summable bound ([[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-4|Lemma §CA.14.4]]). The finite identities are of use by themselves: they evaluate the path integral on a lattice of $N$ time slices exactly (the places are listed under "Used in" in the Connections).

**Setup.** $N$ and $M$ are positive integers, $z, u, x$ complex numbers. An infinite product $\prod_{k=1}^\infty(1 + a_k)$ is the limit of its partial products $\prod_{k=1}^K(1 + a_k)$ as $K \to \infty$; it **converges absolutely** if $\sum_k|a_k| < \infty$.

## Products over roots of unity

> [!theorem] Lemma §CA.14.1: Products over the Roots of 1 and of −1
> For every $x \in \mathbb C$ and every integer $N \ge 1$,
>
> $$
> \prod_{k=0}^{N-1}\bigl(x - e^{2\pi ik/N}\bigr) = x^N - 1 , \qquad \prod_{k=0}^{N-1}\bigl(x - e^{2\pi i(k + \frac12)/N}\bigr) = x^N + 1 .
> $$
>
> *Source: written here; checked numerically (`verify_A.py`, A4.3)*

^lem-ca-14-1

> [!derivation]- Derivation
> **Step 1** (the roots). The $N$ numbers $r_k = e^{2\pi ik/N}$, $k = 0, \dots, N - 1$, are distinct and satisfy $r_k^N = e^{2\pi ik} = 1$. The $N$ numbers $s_k = e^{2\pi i(k + \frac12)/N}$ are distinct and satisfy $s_k^N = e^{2\pi ik}e^{i\pi} = -1$.
>
> **Step 2** (factor). A polynomial that vanishes at $r$ is divisible by $x - r$ ([[§13 Polynomials#^ladr-4-6|LADR 4.6]]). Dividing $x^N - 1$ successively by the $N$ distinct factors $x - r_k$ leaves a polynomial of degree 0, a constant; comparing the coefficients of $x^N$ on both sides, the constant is 1. The same argument applies to $x^N + 1$ and the $s_k$.

^der-ca-14-1

*Uses:* [[§13 Polynomials#^ladr-4-6|LADR 4.6]]

> [!theorem] Theorem §CA.14.2: Two Finite Products of Hyperbolic and Circular Functions
> For every $u \in \mathbb C$ and every integer $N \ge 1$,
>
> $$
> \prod_{k=0}^{N-1}\Bigl(2\cosh u - 2\cos\frac{2\pi k}{N}\Bigr) = 4\sinh^2\frac{Nu}{2} , \qquad \prod_{k=0}^{N-1}\Bigl(2\cosh u - 2\cos\frac{2\pi(k + \frac12)}{N}\Bigr) = 4\cosh^2\frac{Nu}{2} .
> $$
>
> Each factor can be written as a sum of two squares: $2\cosh u - 2\cos\theta = 4\sinh^2\frac u2 + 4\sin^2\frac\theta2$.
>
> *Source: written here; checked numerically for real and complex $u$ and $N \le 13$ (`verify_A.py`, A4.1, A4.2, A4.4, A4.5)*

^thm-ca-14-2

> [!derivation]- Derivation
> **Step 1** (one pair of conjugate roots). For real $\theta$,
>
> $$
> \bigl(e^u - e^{i\theta}\bigr)\bigl(e^u - e^{-i\theta}\bigr) = e^{2u} - e^u\bigl(e^{i\theta} + e^{-i\theta}\bigr) + 1 = e^u\bigl(e^u + e^{-u} - 2\cos\theta\bigr) = e^u\,(2\cosh u - 2\cos\theta) .
> $$
>
> **Step 2** (the first product). Take the product over $\theta_k = 2\pi k/N$, $k = 0, \dots, N - 1$. On the left, $\prod_k(e^u - e^{i\theta_k}) = e^{Nu} - 1$ by [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-1|Lemma §CA.14.1]] with $x = e^u$; and $\prod_k(e^u - e^{-i\theta_k}) = e^{Nu} - 1$ as well, because $k \mapsto N - k$ (with $0 \mapsto 0$) permutes the roots, $e^{-i\theta_k} = e^{i\theta_{N-k}}$. On the right the factors $e^u$ give $e^{Nu}$. So
>
> $$
> \prod_{k=0}^{N-1}(2\cosh u - 2\cos\theta_k) = e^{-Nu}\bigl(e^{Nu} - 1\bigr)^2 = \bigl(e^{Nu/2} - e^{-Nu/2}\bigr)^2 = 4\sinh^2\frac{Nu}{2} .
> $$
>
> **Step 3** (the second product). With $\theta_k = 2\pi(k + \frac12)/N$ the numbers $e^{i\theta_k}$ are the roots of $x^N + 1$, and $e^{-i\theta_k} = e^{i\theta_{N-1-k}}$; both products on the left are $e^{Nu} + 1$, and
>
> $$
> \prod_{k=0}^{N-1}(2\cosh u - 2\cos\theta_k) = e^{-Nu}\bigl(e^{Nu} + 1\bigr)^2 = 4\cosh^2\frac{Nu}{2} .
> $$
>
> **Step 4** (two squares). $2\cosh u - 2 = (e^{u/2} - e^{-u/2})^2 = 4\sinh^2\frac u2$ and $2 - 2\cos\theta = 4\sin^2\frac\theta2$; add.
>
> **What the derivation shows.**
> - The two cases differ only in which polynomial is factored, $x^N - 1$ or $x^N + 1$: angles $2\pi k/N$ that include $\theta = 0$, or angles shifted by half a step that do not.

^der-ca-14-2

*Uses:* [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-1|Lemma §CA.14.1]]

> [!theorem] Corollary §CA.14.3: Finite Products for sinh and cosh
> For every $z \in \mathbb C$:
>
> 1. for odd $N = 2M + 1$,
>
> $$
> \sinh z = N\sinh\frac zN\;\prod_{k=1}^{M}\Bigl(1 + \frac{\sinh^2(z/N)}{\sin^2(\pi k/N)}\Bigr) ;
> $$
>
> 2. for even $N = 2M$,
>
> $$
> \cosh z = \prod_{k=0}^{M-1}\Bigl(1 + \frac{\sinh^2(z/N)}{\sin^2\bigl(\pi(k + \frac12)/N\bigr)}\Bigr) ;
> $$
>
> 3. $\displaystyle\prod_{k=1}^{M}4\sin^2\frac{\pi k}{2M + 1} = 2M + 1$, $\displaystyle\prod_{k=0}^{M-1}4\sin^2\frac{\pi(k + \frac12)}{2M} = 2$, and for every $N \ge 2$, $\displaystyle\prod_{k=1}^{N-1}2\sin\frac{\pi k}{N} = N$.
>
> *Source: written here from [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]]; checked numerically for real and complex $z$ (`verify_A.py`, A4.6–A4.9, A5.19)*

^thm-ca-14-3

> [!derivation]- Derivation
> Put $u = 2z/N$ and $s = \sinh(u/2) = \sinh(z/N)$, and use the second form of the factors, $4s^2 + 4\sin^2(\theta_k/2)$.
>
> **Step 1** ($N = 2M + 1$: pair the factors). In the first product of [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]] the factor $k = 0$ is $4s^2$. The factors $k$ and $N - k$ are equal, since $\sin^2\frac{\pi(N - k)}{N} = \sin^2\frac{\pi k}{N}$, and $k = 1, \dots, M$ runs over one member of each pair:
>
> $$
> 4\sinh^2z = 4s^2\prod_{k=1}^{M}\Bigl(4s^2 + 4\sin^2\frac{\pi k}{N}\Bigr)^2 .
> $$
>
> **Step 2** (the square root). For real $z > 0$ both $\sinh z$ and $s\prod_{k=1}^M(4s^2 + 4\sin^2\frac{\pi k}N)$ are positive, so they are equal. Both are polynomials in $t = e^{z/N}$ and $t^{-1}$; multiplied by $t^N$ they are polynomials in $t$ that agree for all $t > 1$, hence identically ([[§13 Polynomials#^ladr-4-8|LADR 4.8]]: a nonzero polynomial has finitely many zeros). So for all complex $z$
>
> $$
> \sinh z = \sinh\frac zN\;\prod_{k=1}^{M}\Bigl(4\sinh^2\frac zN + 4\sin^2\frac{\pi k}{N}\Bigr) .
> $$
>
> **Step 3** (the constant). Divide by $\sinh(z/N)$ and let $z \to 0$: the left side tends to $N$, the right side to $\prod_{k=1}^M4\sin^2\frac{\pi k}N$. This is the first formula of item 3. Dividing each factor by $4\sin^2\frac{\pi k}{N}$ and the whole by their product $N$ gives item 1.
>
> **Step 4** ($N = 2M$). In the second product of [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]] the factors $k$ and $N - 1 - k$ are equal, $\sin^2\frac{\pi(N - k - \frac12)}{N} = \sin^2\frac{\pi(k + \frac12)}{N}$, and $k = 0, \dots, M - 1$ runs over one member of each pair: $4\cosh^2z = \prod_{k=0}^{M-1}\bigl(4s^2 + 4\sin^2\frac{\pi(k + \frac12)}{N}\bigr)^2$. As in Step 2 (both sides positive for real $z$),
>
> $$
> 2\cosh z = \prod_{k=0}^{M-1}\Bigl(4\sinh^2\frac zN + 4\sin^2\frac{\pi(k + \frac12)}{N}\Bigr) .
> $$
>
> At $z = 0$: $2 = \prod_{k=0}^{M-1}4\sin^2\frac{\pi(k + \frac12)}{N}$, the second formula of item 3; dividing gives item 2.
>
> **Step 5** (the last formula of item 3). In the first product of [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]] divide by the factor $k = 0$ and let $u \to 0$: $\prod_{k=1}^{N-1}4\sin^2\frac{\pi k}{N} = \lim_{u\to0}\frac{\sinh^2(Nu/2)}{\sinh^2(u/2)} = N^2$; every $\sin\frac{\pi k}N$ with $1 \le k \le N - 1$ is positive, so the square root is $\prod_{k=1}^{N-1}2\sin\frac{\pi k}{N} = N$.
>
> **What the derivation shows.**
> - ⚑ By-product: the $\sinh$ formula has a factor in front, from the root $\theta = 0$; the $\cosh$ formula has none. In the first product one of the angles is $\theta = 0$; in the second none is.

^der-ca-14-3

*Uses:* [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-2|Theorem §CA.14.2]], [[§13 Polynomials#^ladr-4-8|LADR 4.8]]

## The limit of infinitely many factors

> [!theorem] Lemma §CA.14.4: Dominated Convergence for Products
> For each $N$ let complex numbers $a_k(N)$, $1 \le k \le K_N$, be given, with $K_N \to \infty$ as $N \to \infty$. Suppose that
>
> 1. for each fixed $k$, $a_k(N) \to a_k$ as $N \to \infty$;
> 2. $|a_k(N)| \le M_k$ for all $N$ and $k$, with $\sum_{k=1}^\infty M_k < \infty$.
>
> Then $\prod_{k=1}^\infty(1 + a_k)$ converges absolutely, and
>
> $$
> \lim_{N\to\infty}\prod_{k=1}^{K_N}\bigl(1 + a_k(N)\bigr) = \prod_{k=1}^\infty(1 + a_k) .
> $$
>
> *Source: written here (the statement is known as Tannery's theorem for products); the two bounds of the proof checked on random data (`verify_A.py`, A4.21, A4.22) · the same idea for integrals: [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 1*

^lem-ca-14-4

> [!derivation]- Derivation
> Write $S = \sum_kM_k$ and $t_K = \sum_{k>K}M_k$, so $t_K \to 0$ as $K \to \infty$. By hypothesis 1, $|a_k| \le M_k$ as well.
>
> **Step 1** (a product near 1). For any finite set of numbers $c_k$, expanding the product and using the triangle inequality term by term,
>
> $$
> \Bigl|\prod_k(1 + c_k) - 1\Bigr| \le \prod_k(1 + |c_k|) - 1 \le e^{\sum_k|c_k|} - 1 , \qquad \Bigl|\prod_k(1 + c_k)\Bigr| \le e^{\sum_k|c_k|} ,
> $$
>
> since $1 + t \le e^t$ for $t \ge 0$.
>
> **Step 2** (two products with the same number of factors). For $|a_k|, |b_k| \le M_k$, $k = 1, \dots, K$, the difference telescopes:
>
> $$
> \prod_{k=1}^K(1 + a_k) - \prod_{k=1}^K(1 + b_k) = \sum_{j=1}^K\Bigl[\prod_{k<j}(1 + a_k)\Bigr](a_j - b_j)\Bigl[\prod_{j<k\le K}(1 + b_k)\Bigr] ,
> $$
>
> and by Step 1 the two brackets together are bounded by $e^S$, so the modulus of the left side is at most $e^S\sum_{j=1}^K|a_j - b_j|$.
>
> **Step 3** (the infinite product exists). For $K' > K$, $\prod_{k\le K'}(1 + a_k) - \prod_{k\le K}(1 + a_k) = \prod_{k\le K}(1 + a_k)\bigl[\prod_{K<k\le K'}(1 + a_k) - 1\bigr]$, of modulus at most $e^S(e^{t_K} - 1)$ by Step 1. The partial products form a Cauchy sequence. Call the limit $P$; letting $K' \to \infty$, $\bigl|P - \prod_{k\le K}(1 + a_k)\bigr| \le e^S(e^{t_K} - 1)$.
>
> **Step 4** (the limit $N \to \infty$). Fix $K$ and take $N$ so large that $K_N > K$. Split $P_N \equiv \prod_{k\le K_N}(1 + a_k(N))$ into the factors $k \le K$ and the rest. By Steps 1–3,
>
> $$
> |P_N - P| \le \underbrace{e^S\bigl(e^{t_K} - 1\bigr)}_{\text{tail of }P_N} + \underbrace{e^S\sum_{k=1}^K|a_k(N) - a_k|}_{\text{first }K\text{ factors}} + \underbrace{e^S\bigl(e^{t_K} - 1\bigr)}_{\text{tail of }P} .
> $$
>
> As $N \to \infty$ with $K$ fixed the middle term tends to zero (hypothesis 1, finitely many terms), so $\limsup_N|P_N - P| \le 2e^S(e^{t_K} - 1)$ for every $K$. Let $K \to \infty$.
>
> **What the derivation shows.**
> - Termwise convergence alone is not enough: the summable bound controls the factors with large $k$ uniformly in $N$.

^der-ca-14-4

> [!theorem] Theorem §CA.14.5: The Product Formula for sinh
> For every $z \in \mathbb C$,
>
> $$
> \sinh z = z\prod_{n=1}^\infty\Bigl(1 + \frac{z^2}{n^2\pi^2}\Bigr) ,
> $$
>
> and the product converges absolutely.
>
> *Source: PHY 513, Problem Set 14 (optional), Problem 2(a) (statement) · PS Problem 9.2(b), p. 313 · proof written here; checked numerically for real and complex $z$ (`verify_A.py`, A4.14)*

^thm-ca-14-5

> [!derivation]- Derivation
> **Step 1** (start from finitely many factors). By [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-3|Corollary §CA.14.3]], 1, for every odd $N = 2M + 1$,
>
> $$
> \sinh z = N\sinh\frac zN\;\prod_{k=1}^{M}\bigl(1 + a_k(N)\bigr) , \qquad a_k(N) = \frac{\sinh^2(z/N)}{\sin^2(\pi k/N)} .
> $$
>
> **Step 2** (termwise limits). As $N \to \infty$, $N\sinh(z/N) \to z$ and $N\sin(\pi k/N) \to \pi k$, so
>
> $$
> a_k(N) = \frac{\bigl(N\sinh(z/N)\bigr)^2}{\bigl(N\sin(\pi k/N)\bigr)^2} \;\longrightarrow\; \frac{z^2}{\pi^2k^2} .
> $$
>
> **Step 3** (a summable bound). From the power series, $|\sinh w| \le \sinh|w| \le |w|\cosh|w|$, so $|\sinh(z/N)| \le \frac{|z|}{N}\cosh|z|$. For $1 \le k \le M$ the angle $\pi k/N$ lies in $(0, \pi/2)$, where $\sin x \ge 2x/\pi$ (the sine is concave there and equals $2x/\pi$ at both ends), so $\sin(\pi k/N) \ge 2k/N$. Hence
>
> $$
> |a_k(N)| \le \frac{|z|^2\cosh^2|z|}{N^2}\cdot\frac{N^2}{4k^2} = \frac{|z|^2\cosh^2|z|}{4k^2} \equiv M_k , \qquad \sum_kM_k < \infty .
> $$
>
> **Step 4** (the limit). By [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-4|Lemma §CA.14.4]] with $K_N = M$, the product tends to $\prod_{k=1}^\infty(1 + z^2/\pi^2k^2)$, and the prefactor to $z$. The left side does not depend on $N$.
>
> **What the derivation shows.**
> - The infinite product is the limit of an exact formula with finitely many factors, and the limit could not be taken factor by factor without the bound of Step 3.
> - The zeros of the right side, $z = 0$ and $z = \pm i\pi n$, are those of $\sinh z$.

^der-ca-14-5

*Uses:* [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-3|Corollary §CA.14.3]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-4|Lemma §CA.14.4]]

> [!theorem] Theorem §CA.14.6: The Product Formula for cosh
> For every $z \in \mathbb C$,
>
> $$
> \cosh z = \prod_{n=0}^\infty\Bigl(1 + \frac{z^2}{(n + \frac12)^2\pi^2}\Bigr) ,
> $$
>
> and the product converges absolutely.
>
> *Source: PHY 513, Problem Set 14 (optional), Problem 2(b) (statement) · proof written here; checked numerically for real and complex $z$ (`verify_A.py`, A4.15, A4.18)*

^thm-ca-14-6

> [!derivation]- Derivation
> **Step 1** (finitely many factors). By [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-3|Corollary §CA.14.3]], 2, for every even $N = 2M$, $\cosh z = \prod_{k=0}^{M-1}(1 + a_k(N))$ with $a_k(N) = \sinh^2(z/N)/\sin^2\bigl(\pi(k + \frac12)/N\bigr)$.
>
> **Step 2** (limits and bound). As in [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^der-ca-14-5|Derivation §CA.14.5]], Steps 2–3: $a_k(N) \to z^2/\bigl(\pi^2(k + \frac12)^2\bigr)$, and for $0 \le k \le M - 1$ the angle $\pi(k + \frac12)/N$ lies in $(0, \pi/2)$, so $\sin\bigl(\pi(k + \frac12)/N\bigr) \ge 2(k + \frac12)/N$ and $|a_k(N)| \le |z|^2\cosh^2|z|/\bigl(4(k + \frac12)^2\bigr)$, summable over $k \ge 0$.
>
> **Step 3** (the limit). [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-4|Lemma §CA.14.4]] (with the index shifted by one) gives the formula.

^der-ca-14-6

> [!derivation]- Derivation (second route: from the formula for sinh)
> $\cosh z = \dfrac{\sinh2z}{2\sinh z}$. By [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-5|Theorem §CA.14.5]], for $\sinh z \ne 0$,
>
> $$
> \frac{\sinh2z}{2\sinh z} = \frac{2z\prod_{n\ge1}\bigl(1 + \frac{4z^2}{n^2\pi^2}\bigr)}{2z\prod_{n\ge1}\bigl(1 + \frac{z^2}{n^2\pi^2}\bigr)} .
> $$
>
> In the numerator the factors with even $n = 2j$ are $1 + \frac{4z^2}{4j^2\pi^2} = 1 + \frac{z^2}{j^2\pi^2}$: they are the factors of the denominator, and cancel (both products converge absolutely, so their factors may be regrouped). The factors with odd $n = 2j + 1$ remain: $1 + \frac{4z^2}{(2j + 1)^2\pi^2} = 1 + \frac{z^2}{(j + \frac12)^2\pi^2}$, $j \ge 0$.

^der-ca-14-6b

*Uses:* [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-3|Corollary §CA.14.3]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^lem-ca-14-4|Lemma §CA.14.4]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-5|Theorem §CA.14.5]]

> [!theorem] Corollary §CA.14.7: The Circular Functions, and the Sums over the Mode Frequencies
> 1. For every $z \in \mathbb C$,
>
> $$
> \sin z = z\prod_{n=1}^\infty\Bigl(1 - \frac{z^2}{n^2\pi^2}\Bigr) , \qquad \cos z = \prod_{n=0}^\infty\Bigl(1 - \frac{z^2}{(n + \frac12)^2\pi^2}\Bigr) .
> $$
>
> 2. For real $z > 0$,
>
> $$
> \coth z = \frac1z + \sum_{n=1}^\infty\frac{2z}{z^2 + n^2\pi^2} , \qquad \tanh z = \sum_{n=0}^\infty\frac{2z}{z^2 + (n + \frac12)^2\pi^2} .
> $$
>
> *Source: written here; item 1 is Euler's product for the sine; checked numerically (`verify_A.py`, A4.16, A4.17, A4.19, A4.20)*

^thm-ca-14-7

> [!derivation]- Derivation
> **Step 1** (item 1). Replace $z$ by $iz$ in [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-5|Theorem §CA.14.5]] and [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-6|Theorem §CA.14.6]], which hold for all complex arguments: $\sinh(iz) = i\sin z$, $\cosh(iz) = \cos z$, $(iz)^2 = -z^2$.
>
> **Step 2** (item 2: logarithms). For real $z > 0$ every factor is positive, and $\ln\sinh z = \ln z + \sum_{n\ge1}\ln\bigl(1 + \frac{z^2}{n^2\pi^2}\bigr)$, the series converging because $0 \le \ln(1 + t) \le t$.
>
> **Step 3** (differentiate term by term). The series of derivatives is $\sum_n\frac{2z}{z^2 + n^2\pi^2}$; on an interval $[z_1, z_2] \subset (0, \infty)$ its terms are bounded by $\frac{2z_2}{n^2\pi^2}$, so it converges uniformly there. By [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-3|Theorem §CA.1.3]] the sum of the derivatives is the derivative of the sum: $\frac{d}{dz}\ln\sinh z = \coth z = \frac1z + \sum_n\frac{2z}{z^2 + n^2\pi^2}$. The same steps for $\ln\cosh z$ give $\tanh z$.

^der-ca-14-7

*Uses:* [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-5|Theorem §CA.14.5]], [[§CA.14 Product Formulas for the Hyperbolic Sine and Cosine#^thm-ca-14-6|Theorem §CA.14.6]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-3|Theorem §CA.1.3]]

> [!remark]- Connections
> - The integral counterpart of the lemma on products: dominated convergence — [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]].
> - The sums of item 2 of Corollary §CA.14.7 are sums over the poles of $\coth$ and $\tanh$ on the imaginary axis, $z = i\pi n$ and $z = i\pi(n + \frac12)$; closing a contour around poles is the method of [[§CA.5 Contour Integration|§CA.5]].
> - **Used in** (C18 places, Problem Set 14): Theorem §CA.14.5 — the partition function of the harmonic oscillator from the modes of a periodic path ([[§C18.13 Partition Functions as Euclidean Path Integrals꞉ the Bosonic Oscillator#^thm-c18-13-6|Theorem §C18.13.6]]); Theorem §CA.14.6 — the partition function of the fermionic oscillator from the modes of an antiperiodic Grassmann path ([[§C18.14 Partition Functions as Euclidean Path Integrals꞉ the Fermionic Oscillator#^thm-c18-14-5|Theorem §C18.14.5]]); Corollary §CA.14.7, 2 — the mean square displacement and the occupation number as sums over the mode frequencies ([[§C18.13 Partition Functions as Euclidean Path Integrals꞉ the Bosonic Oscillator#^thm-c18-13-8|Theorem §C18.13.8]], [[§C18.14 Partition Functions as Euclidean Path Integrals꞉ the Fermionic Oscillator#^thm-c18-14-6|Theorem §C18.14.6]]); Theorem §CA.14.2, Corollary §CA.14.3, 3 — the path integral on a lattice of $N$ time slices, evaluated exactly ([[§C18.13 Partition Functions as Euclidean Path Integrals꞉ the Bosonic Oscillator#^thm-c18-13-9|★ Theorem §C18.13.9]]); Lemma §CA.14.1 — the time-sliced Grassmann integral ([[§C18.14 Partition Functions as Euclidean Path Integrals꞉ the Fermionic Oscillator#^thm-c18-14-8|★ Theorem §C18.14.8]]).
