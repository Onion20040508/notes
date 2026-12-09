---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.10
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.9 Splitting Pairings and the Exponential Formula|§CA.9]] · ↑ [[· CA Mathematical Methods]] · [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]] →

*Sources: Yu Zhao-Huan, 量子场论讲义, §11.1, eqs. (11.18)–(11.34) (Weyl ordering by Fourier transform, the example (11.20), and the proof by induction of the midpoint rule for powers of $\xi q + \eta p$; page images of the current build checked) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §9.1, p. 281 (the example $\frac14(q^2p^2 + 2qp^2q + p^2q^2)$ and the statement that reordering introduces extra terms) · PHY 513 Lecture 23 (Larsen, 30 Nov 2026), slide 15 · the kernel formulation, Lemma §CA.10.1, Theorem §CA.10.3 and the proofs written here; every identity checked symbolically and on test functions (`qft-C/tools/l23/verify.py`).*

A polynomial in two letters that do not commute depends on the order of its letters. Among all the orders there is a symmetric one, the average over all of them, and for it the integral kernel takes a simple form: the classical polynomial evaluated at the midpoint of the two arguments, Fourier transformed in the momentum variable ([[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-2|Theorem §CA.10.2]]). This section proves that statement with the operators of one real variable and their integral kernels ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]]), Fourier's representation of the delta function ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]) and distributional derivatives ([[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]]). Every other order differs from the symmetric one by terms of lower degree ([[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-3|Theorem §CA.10.3]]). It is used for the matrix elements of a Hamiltonian between neighbouring time slices of a path integral ([[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form|§C11.1]]).

**Setup.** On the Schwartz space $\mathcal S(\mathbb R)$ ([[§CA.2 Generalized Functions#^def-ca-2-1|Def. §CA.2.1]]) the two operators
$$
(\hat x\psi)(x) = x\,\psi(x), \qquad (\hat p\psi)(x) = -i\,\psi'(x)
$$
map $\mathcal S$ into itself and satisfy $[\hat x, \hat p] = i$: $\hat x\hat p\psi - \hat p\hat x\psi = -ix\psi' + i(x\psi)' = i\psi$. Every finite product of them is a continuous map $B: \mathcal S \to \mathcal S$, so $(\varphi, \psi) \mapsto \int dx'\,\overline{\varphi(x')}\,(B\psi)(x')$ is a continuous bilinear form in $(\bar\varphi, \psi)$, and by the kernel theorem ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]]) it is given by one tempered distribution in two variables. This kernel is written $\langle x'|B|x\rangle$:
$$
\int dx'\,\overline{\varphi(x')}\,(B\psi)(x') = \iint dx'\,dx\;\overline{\varphi(x')}\,\langle x'|B|x\rangle\,\psi(x) .
$$
The bra–ket notation is only notation here; no eigenvectors are assumed. A **polynomial symbol** is a polynomial $a(x, p) = \sum_{a, b}c_{ab}\,x^ap^b$ in two commuting real variables, with complex coefficients.

## Symmetric ordering

> [!definition] Definition §CA.10.1: Weyl-Ordered (Symmetrized) Monomial and Operator
> For integers $a, b \ge 0$, the **Weyl-ordered monomial** $(x^ap^b)_W$ is the average of all distinct products of $a$ factors $\hat x$ and $b$ factors $\hat p$:
>
> $$
> (x^ap^b)_W = \binom{a + b}{a}^{-1}\sum_{w}w ,
> $$
>
> the sum running over the $\binom{a + b}{a}$ words $w$ of length $a + b$ with $a$ letters $\hat x$ and $b$ letters $\hat p$. For a polynomial symbol $a(x, p) = \sum c_{ab}x^ap^b$, the **Weyl-ordered operator** is $a_W(\hat x, \hat p) = \sum c_{ab}(x^ap^b)_W$, and $a$ is its **Weyl symbol**.
>
> Examples: $(xp)_W = \frac12(\hat x\hat p + \hat p\hat x)$; $(x^2p^2)_W$ is the average of the six words $\hat x\hat x\hat p\hat p$, $\hat x\hat p\hat x\hat p$, $\hat x\hat p\hat p\hat x$, $\hat p\hat x\hat x\hat p$, $\hat p\hat x\hat p\hat x$, $\hat p\hat p\hat x\hat x$; a monomial in one letter is its own Weyl form, $(x^a)_W = \hat x^a$, $(p^b)_W = \hat p^b$.
>
> *Source: Yu §11.1, eqs. (11.18)–(11.20) ("this procedure averages all possible orderings with equal weight") · PS §9.1, p. 281 · PHY 513 Lecture 23, slide 15 ("fully symmetrized")*

^def-ca-10-1

> [!theorem] Lemma §CA.10.1: Symmetrized Monomials Are the Coefficients of a Power
> For commuting numbers $\xi, \eta$ and every $k \ge 0$,
>
> $$
> (\xi\hat x + \eta\hat p)^k = \sum_{a + b = k}\binom{k}{a}\,\xi^a\eta^b\,(x^ap^b)_W .
> $$
>
> *Source: written here (Yu §11.1 uses the exponential $e^{i(\xi q + \eta p)}$, (11.19)–(11.22), which contains the same statement order by order); checked for $k = 4, 5$ (`verify.py`)*

^lem-ca-10-1

> [!derivation]- Derivation
> **Step 1** (expand without reordering). $(\xi\hat x + \eta\hat p)^k$ is a product of $k$ factors. Expanding it chooses from each factor either $\xi\hat x$ or $\eta\hat p$ and keeps the chosen letters in the order of the factors; no letters are moved past each other, so no commutator appears:
>
> $$
> (\xi\hat x + \eta\hat p)^k = \sum_{(c_1, \dots, c_k)\in\{\hat x, \hat p\}^k}\xi^{\#\hat x}\,\eta^{\#\hat p}\;c_1c_2\cdots c_k .
> $$
>
> **Step 2** (group by content). A choice with $a$ letters $\hat x$ and $b = k - a$ letters $\hat p$ is the same thing as a word with that content, and different choices give different words. There are $\binom ka$ such words, each with the coefficient $\xi^a\eta^b$:
>
> $$
> (\xi\hat x + \eta\hat p)^k = \sum_{a = 0}^{k}\xi^a\eta^{k - a}\sum_{w:\,a\ \hat x\text{'s}}w = \sum_{a = 0}^{k}\xi^a\eta^{k - a}\binom ka(x^ap^{k - a})_W ,
> $$
>
> the last step by [[§CA.10 Weyl Ordering and the Midpoint Rule#^def-ca-10-1|Def. §CA.10.1]] (a sum of $\binom ka$ words is $\binom ka$ times their average).
>
> **What the derivation shows.**
> - The binomial coefficient of the commutative binomial theorem survives; what is lost is only the freedom to collect the letters, and the average over orders is what replaces collecting.
> - Example, $k = 4$, $a = b = 2$: the coefficient of $\xi^2\eta^2$ is the sum of the six words of [[§CA.10 Weyl Ordering and the Midpoint Rule#^def-ca-10-1|Def. §CA.10.1]], $6\,(x^2p^2)_W$.

^der-ca-10-1

*Uses:* [[§CA.10 Weyl Ordering and the Midpoint Rule#^def-ca-10-1|Def. §CA.10.1]]

## The midpoint rule

> [!theorem] Theorem §CA.10.2: The Midpoint Rule for Weyl-Ordered Operators
> For every polynomial symbol $a(x, p)$, the kernel of the Weyl-ordered operator $a_W(\hat x, \hat p)$ ([[§CA.10 Weyl Ordering and the Midpoint Rule#^def-ca-10-1|Def. §CA.10.1]]) is
>
> $$
> \langle x'|\,a_W(\hat x, \hat p)\,|x\rangle = \int_{-\infty}^{\infty}\frac{dp}{2\pi}\;a\Bigl(\frac{x + x'}{2}, p\Bigr)\,e^{ip(x' - x)} ,
> $$
>
> an identity of tempered distributions in $(x', x)$: the $p$-integral of a polynomial in $p$ times the plane wave is a finite sum of derivatives of $\delta(x' - x)$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]) multiplied by polynomials in $(x + x')/2$ ([[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]). In words: the symbol is evaluated at the **midpoint** of the two position arguments and at the integration momentum.
>
> *Source: Yu §11.1, eqs. (11.23)–(11.34) (the statement for $(\xi q + \eta p)^k$, proved by induction, and for $H(q^S, p^S)$ by Fourier transform) · PS §9.1, eq. (9.10) and p. 281 (stated for $f(q)$, $f(p)$ and the example) · checked on test functions for $(x^ap^b)_W$, $(a, b) = (1, 1), (2, 2), (1, 2), (3, 1), (2, 3)$ (`verify.py`)*

^thm-ca-10-2

> [!derivation]- Derivation
> Write $\bar x = (x + x')/2$ and $I_k(x', x) = \int\frac{dp}{2\pi}(\xi\bar x + \eta p)^k\,e^{ip(x' - x)}$ for fixed numbers $\xi, \eta$.
>
> **Step 1** (the kernels of the building blocks). From the defining formula of the kernel:
> - the identity has the kernel $\langle x'|\mathbb 1|x\rangle = \delta(x' - x) = \int\frac{dp}{2\pi}e^{ip(x' - x)}$, by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]] with $n = 1$; this is $I_0$;
> - for any $B$ of the setup, $\hat xB$ has the kernel $x'\langle x'|B|x\rangle$ and $B\hat x$ the kernel $x\,\langle x'|B|x\rangle$: $\hat x$ multiplies the function on which it acts, which is $\varphi$'s argument on the left and $\psi$'s on the right (product with a smooth function, [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]);
> - $\hat pB$ has the kernel $-i\,\partial_{x'}\langle x'|B|x\rangle$: integrating by parts in $x'$, $\int dx'\,\bar\varphi\,(-i)(B\psi)' = i\int dx'\,\bar\varphi'\,(B\psi) = i\iint\bar\varphi'(x')\,K(x', x)\,\psi(x)$, and moving the derivative from $\bar\varphi$ onto $K$ costs another sign, $= \iint\bar\varphi(x')\,\bigl(-i\,\partial_{x'}K(x', x)\bigr)\,\psi(x)$ (the distributional derivative, [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]]);
> - $B\hat p$ has the kernel $+i\,\partial_x\langle x'|B|x\rangle$: $\iint\bar\varphi(x')\,K(x', x)\,(-i\psi'(x)) = \iint\bar\varphi(x')\,\bigl(i\,\partial_xK(x', x)\bigr)\,\psi(x)$, one sign from moving the derivative off $\psi$ ([[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]]).
>
> In particular $\langle x'|\hat p|x\rangle = -i\,\partial_{x'}\delta(x' - x) = \int\frac{dp}{2\pi}\,p\,e^{ip(x' - x)}$.
>
> Hence, for $L = \xi\hat x + \eta\hat p$,
>
> $$
> \langle x'|LB|x\rangle = \bigl(\xi x' - i\eta\,\partial_{x'}\bigr)\langle x'|B|x\rangle, \qquad \langle x'|BL|x\rangle = \bigl(\xi x + i\eta\,\partial_x\bigr)\langle x'|B|x\rangle .
> $$
>
> **Step 2** (induction hypothesis). Assume $\langle x'|L^m|x\rangle = I_m$ (true for $m = 0$ by Step 1).
>
> **Step 3** (act from the left). Differentiate under the $p$-integral (a distributional derivative of the pairing, [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]]; the integrand is a polynomial in $p$ times a plane wave): $\partial_{x'}$ acting on $(\xi\bar x + \eta p)^me^{ip(x' - x)}$ gives $\frac{m\xi}{2}(\xi\bar x + \eta p)^{m - 1}e^{ip(x' - x)} + ip\,(\xi\bar x + \eta p)^me^{ip(x' - x)}$, since $\partial_{x'}\bar x = \frac12$. So
>
> $$
> \langle x'|L^{m + 1}|x\rangle = \langle x'|L\,L^m|x\rangle = \int\frac{dp}{2\pi}\Bigl[(\xi x' + \eta p)(\xi\bar x + \eta p)^m - \frac{im\xi\eta}{2}(\xi\bar x + \eta p)^{m - 1}\Bigr]e^{ip(x' - x)} ,
> $$
>
> the term $\xi x'(\cdots)^m$ from $\xi x'$, and $-i\eta\cdot ip = \eta p$, $-i\eta\cdot\frac{m\xi}{2} = -\frac{im\xi\eta}{2}$ from $-i\eta\,\partial_{x'}$ (Yu (11.30)).
>
> **Step 4** (act from the right). In the same way $\partial_x$ gives $\frac{m\xi}{2}(\cdots)^{m - 1} - ip(\cdots)^m$ times the plane wave, so
>
> $$
> \langle x'|L^{m + 1}|x\rangle = \langle x'|L^m\,L|x\rangle = \int\frac{dp}{2\pi}\Bigl[(\xi x + \eta p)(\xi\bar x + \eta p)^m + \frac{im\xi\eta}{2}(\xi\bar x + \eta p)^{m - 1}\Bigr]e^{ip(x' - x)} ,
> $$
>
> with $i\eta\cdot(-ip) = \eta p$ and $i\eta\cdot\frac{m\xi}{2} = +\frac{im\xi\eta}{2}$ (Yu (11.31)).
>
> **Step 5** (average). The two left sides are the same kernel, because $L\,L^m = L^m\,L = L^{m + 1}$. Add the two right sides and divide by $2$: the terms $\mp\frac{im\xi\eta}{2}(\cdots)^{m - 1}$ cancel, and $\frac12(\xi x' + \eta p) + \frac12(\xi x + \eta p) = \xi\bar x + \eta p$:
>
> $$
> \langle x'|L^{m + 1}|x\rangle = \int\frac{dp}{2\pi}(\xi\bar x + \eta p)^{m + 1}e^{ip(x' - x)} = I_{m + 1} ,
> $$
>
> which completes the induction (Yu (11.32)).
>
> **Step 6** (coefficients). By [[§CA.10 Weyl Ordering and the Midpoint Rule#^lem-ca-10-1|Lemma §CA.10.1]] the left side of Step 5 with $m + 1 = k$ is $\sum_{a + b = k}\binom ka\xi^a\eta^b\langle x'|(x^ap^b)_W|x\rangle$, and by the binomial theorem for the commuting numbers $\bar x, p$ the right side is $\sum_{a + b = k}\binom ka\xi^a\eta^b\int\frac{dp}{2\pi}\bar x^ap^be^{ip(x' - x)}$. Both sides are polynomials in $(\xi, \eta)$ with distributions as coefficients, equal for all real $\xi, \eta$; applying $\partial_\xi^a\partial_\eta^b$ at $\xi = \eta = 0$ to both sides gives, after division by $a!\,b!\binom ka$,
>
> $$
> \langle x'|(x^ap^b)_W|x\rangle = \int\frac{dp}{2\pi}\,\bar x^a\,p^b\,e^{ip(x' - x)} .
> $$
>
> **Step 7** (linearity). Multiply by $c_{ab}$ and sum: the statement for $a(x, p) = \sum c_{ab}x^ap^b$.
>
> **What the derivation shows.**
> - Acting from the left evaluates $\hat x$ at $x'$, acting from the right at $x$; the symmetric order is the average of the two and puts every $\hat x$ at the midpoint. The commutator terms of Steps 3 and 4 are equal and opposite and drop out only in the average.
> - ⚑ By-product: for an order that is not symmetric the rule fails with the classical polynomial as symbol; the kernel is still of the same form with another symbol, which differs by terms of lower degree → [[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-3|Theorem §CA.10.3]], [[§CA.10 Weyl Ordering and the Midpoint Rule#^ex-ca-10-1|Example §CA.10.1]].
> - Used in the path integral: the Hamiltonian between neighbouring time slices ([[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-9|Theorem §C11.1.9]]).

^der-ca-10-2

*Uses:* [[§CA.10 Weyl Ordering and the Midpoint Rule#^lem-ca-10-1|Lemma §CA.10.1]], [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]

## Other orders

> [!theorem] Theorem §CA.10.3: Every Operator Polynomial Has a Weyl Symbol
> Every polynomial $B$ in $\hat x, \hat p$ of degree $k$ (a linear combination of words of length at most $k$) is Weyl ordered, $B = b_W(\hat x, \hat p)$, with a polynomial symbol
>
> $$
> b(x, p) = b_0(x, p) + (\text{terms of degree} \le k - 2) ,
> $$
>
> where $b_0$ is $B$ read with commuting letters. Each term of lower degree arises from commutators $[\hat x, \hat p] = i$ and carries one factor $i$ for each commutator used; so the symbol of an operator written in a given order generally differs from the classical polynomial with the same letters, and by [[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-2|Theorem §CA.10.2]] its kernel is the midpoint formula with $b$, not with $b_0$.
>
> *Source: PS §9.1, p. 281 ("Any Hamiltonian can be put into Weyl order by commuting $p$'s and $q$'s; in general this procedure will introduce some extra terms") · PHY 513 Lecture 23, slide 15 ("Reordering between $\hat H$ and its Weyl ordered form may yield extra terms") · Yu (11.20) for $q^3p$ · the statement and proof written here*

^thm-ca-10-3

> [!derivation]- Derivation
> By linearity it suffices to treat one word $w$ of length $k$ with $a$ letters $\hat x$ and $b$ letters $\hat p$. Induction on $k$; for $k \le 1$ every word is its own Weyl form.
>
> **Step 1** (two words of the same content differ by commutators). Any word $w'$ with the same content is reached from $w$ by a finite sequence of exchanges of two neighbouring different letters. One exchange changes $\cdots\hat p\hat x\cdots$ into $\cdots\hat x\hat p\cdots$ and costs $\cdots[\hat p, \hat x]\cdots = -i\,(\cdots\cdots)$, a word of length $k - 2$ times $-i$ (or $+i$ for the opposite exchange). So $w - w'$ is a linear combination of words of length $k - 2$, each with a factor $\pm i$.
>
> **Step 2** (subtract the average). Average Step 1 over the $\binom{k}{a}$ words $w'$ with the content of $w$: $w - (x^ap^b)_W = \binom ka^{-1}\sum_{w'}(w - w')$ is a combination of words of length $k - 2$.
>
> **Step 3** (induction). By the induction hypothesis each word of length $k - 2$ is $c_W$ for a symbol $c$ of degree $\le k - 2$. Hence $w = (x^ap^b)_W + c_W = (x^ap^b + c)_W$, and $x^ap^b$ is $w$ read with commuting letters.
>
> **What the derivation shows.**
> - The correction terms come only from commutators, two letters at a time, so the degree drops by two at each step. With $[\hat x, \hat p] = i\hbar$ each step brings a factor $\hbar$: the symbol is the classical polynomial plus corrections of order $\hbar$ and higher.
> - The worked case $\hat x^2\hat p^2$ is in [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^ex-c11-1-2|Example §C11.1.2]].

^der-ca-10-3

*Uses:* [[§CA.10 Weyl Ordering and the Midpoint Rule#^def-ca-10-1|Def. §CA.10.1]]

> [!example] Example §CA.10.1: The Product x̂p̂ and Its Weyl Symbol
> 1. **Reordering.** $\hat p\hat x = \hat x\hat p - i$, so $(xp)_W = \frac12(\hat x\hat p + \hat p\hat x) = \frac12(\hat x\hat p + \hat x\hat p - i) = \hat x\hat p - \frac i2$. Hence $\hat x\hat p = (xp)_W + \frac i2$: the Weyl symbol of $\hat x\hat p$ is $xp + \frac i2$, not $xp$ ([[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-3|Theorem §CA.10.3]], one commutator, one factor $i$).
> 2. **Kernels.** By Step 1 of [[§CA.10 Weyl Ordering and the Midpoint Rule#^der-ca-10-2|Derivation §CA.10.2]], $\langle x'|\hat x\hat p|x\rangle = x'\langle x'|\hat p|x\rangle = \int\frac{dp}{2\pi}\,x'\,p\,e^{ip(x' - x)}$: the left point $x'$, not the midpoint.
> 3. **Agreement.** By [[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-2|Theorem §CA.10.2]] with the symbol $xp + \frac i2$ the same kernel is $\int\frac{dp}{2\pi}\bigl(\bar xp + \frac i2\bigr)e^{ip(x' - x)}$. The difference of the two forms is $\int\frac{dp}{2\pi}\bigl((x' - \bar x)p - \frac i2\bigr)e^{ip(x' - x)}$, and $x' - \bar x = \frac12(x' - x)$. With $r = x' - x$: $\frac r2\int\frac{dp}{2\pi}\,p\,e^{ipr} = \frac r2(-i\,\delta'(r)) = \frac i2\,\delta(r)$, since $r\,\delta'(r) = -\delta(r)$ ([[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]: $(r\delta')[\varphi] = \delta'[r\varphi] = -(r\varphi)'(0) = -\varphi(0)$). It cancels $-\frac i2\int\frac{dp}{2\pi}e^{ipr} = -\frac i2\delta(r)$: the two forms agree.
>
> *Source: written here; the same mechanism for $q^3p$ is Yu (11.20): $(q^3p)_W = q^3p - \frac{3i}{2}q^2$ (checked, `verify.py`)*

^ex-ca-10-1

> [!remark]- Connections
> - The kernel of an operator is the distribution of the kernel theorem; here the theorem is applied to products of multiplication and differentiation, whose kernels are derivatives of $\delta$ times polynomials — [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-4|Theorem §CA.3.4]], [[§CA.2 Generalized Functions#^thm-ca-2-2|Theorem §CA.2.2]].
> - Fourier's plane-wave representation of $\delta$ is what turns a kernel supported on the diagonal into an integral over a momentum — [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]].
> - Weyl ordering is the symmetric choice among the orderings of a quantum operator whose classical form is given; the same question for fields, which ordering of $\hat\pi$ and $\hat\phi$ the Hamiltonian has, is settled in the course by normal ordering — [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^def-c2a-3-1|Def. §C2a.3.1]] (a physics pointer, on which nothing here rests).
> - **Used in** (C11 places): Definition §CA.10.1 — [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^def-c11-1-3|Def. §C11.1.3]]; Theorem §CA.10.2 — [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-9|Theorem §C11.1.9]]; Theorem §CA.10.2 — [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-1|Theorem §C11.3.1]] (the Hamiltonian of the lattice field between neighbouring slices, variable by variable); Theorem §CA.10.3 — [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^ex-c11-1-2|Example §C11.1.2]]; Lemma §CA.10.1, Theorems §CA.10.2–§CA.10.3 — [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form|§C11.1]] (Mathematical background).
> - The other mathematical tool of the path-integral chapter, Gaussian integrals in many variables and functional derivatives — [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]].
