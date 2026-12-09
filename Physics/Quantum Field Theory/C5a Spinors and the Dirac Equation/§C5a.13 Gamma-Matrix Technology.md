---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C5a
section: C5a.13
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C5a.12 Normalization and Spin Sums]] · ↑ [[· C5a Spinors and the Dirac Equation]] · [[§C5b.1 Canonical Quantization of the Dirac Field]] →

*Sources: the user's PHY 513 notes, Ch. 9 §9.6 (Supplement: $\gamma$-matrix technology (Problem Set 5)) · PHY 513, Problem Set 5, Problems 2, 3 and 5 (as the user wrote them) · Peskin & Schroeder, §3.4, pp. 49–52, eqs. (3.68)–(3.81) · Yu Zhao-Huan, 量子场论讲义, §7.1, eqs. (7.48)–(7.54), §8.2.2, eqs. (8.44)–(8.77). · PHY 513, Problem Set 7, Problem 1(c) (Larsen; the user's solution) · PHY 513 Lecture 19 (Larsen, 11 Nov 2026), slides 13–14, and transcript · the user's PHY 513 notes, Lecture 19 update, §19.3 "Traces of Dirac matrices" (Principle "Trace theorems", Derivation "Proofs") · Peskin & Schroeder, §5.1, pp. 133–135, eqs. (5.5), (5.8)–(5.9) · PHY 513 Lecture 20 (Larsen, 16 Nov 2026), slides 2, 14–16, and transcript.*

How are long products of $\gamma$ matrices shortened, traced and reduced, as every amplitude with spin-½ particles requires? Everything follows from the Clifford algebra ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]), the algebra of $\gamma^5$ ([[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]), the basis property of the sixteen products ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]]) and the slash of [[§C5a.7 The Dirac Equation and Its Lagrangian#^def-c5a-7-3|Def. §C5a.7.3]]. This section adds the working identities: slash algebra, contractions, traces, the $\varepsilon$-forms of $\gamma^5$ and its duality on $\sigma^{\mu\nu}$, the reduction of any product to the standard basis, and the Gordon identity. Problem Set 5 (submitted) proves several of them; its proofs appear as the user wrote them, and no other problem-set material is used. The algebra behind the identities — the Clifford relation, the sixteen products as a basis, Pauli's theorem, $\gamma^5$ as the volume element — is proved in [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules|§CB.12]]–[[§CB.14 Complex Clifford Algebras and Clifford Modules|§CB.14]] and [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵|§CB.19]], linked from each box and listed at the end; this section keeps the course's computational toolkit. Lecture 19 teaches the trace theorems ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]) and first uses them, for $e^+e^- \to \mu^+\mu^-$ ([[§C8a.7 The Spin-Averaged Squared Amplitude|§C8a.7]]). Lecture 20 teaches the $\gamma^5$ trace ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-4|Theorem §C5a.13.4]]) and uses it for the helicity amplitudes of the same process ([[§C8b.7 Polarized Cross Sections for Muon Pair Production#^thm-c8b-7-4|Theorem §C8b.7.4]]).

**Setup.** No field and no dynamics: Theorems §C5a.13.1–§C5a.13.8 are identities of the four-dimensional Clifford algebra and $\gamma^5$, exact, with commuting four-vector components and $\varepsilon^{0123} = +1$; they hold wherever the $\gamma$'s appear, in classical and quantum computations alike, and carry no *Model* line. The exception is the Gordon identity (Theorem §C5a.13.9): it holds only between on-shell c-number spinors of the free Dirac field ([[§C5a.7 The Dirac Equation and Its Lagrangian#^mod-c5a-7-3|Model §C5a.7.3]]), $m > 0$.

*Conventions:* $\varepsilon^{0123} = +1$, $\varepsilon_{0123} = -1$ ([[§C1a.5 Vectors, Tensors and Index Notation#^cau-c1a-5-5|§C1a.5, Caution: The sign of ε⁰¹²³]]); $\sigma^{\mu\nu} = \frac i2[\gamma^\mu, \gamma^\nu]$ ([[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-2|Def. §C5a.6.2]]; other normalizations: [[§C5a.6 The Dirac Conjugate and the Bilinears#^cau-c5a-6-1|§C5a.6, Caution: Three normalizations of σ^μν]]); components of four-vectors are numbers and commute with the $\gamma$'s; the identity matrix is often not written. Every identity here was checked numerically in the chiral basis in the user's notes.

## Products and slashes

The antisymmetrized products $\gamma^{[\mu_1\cdots\mu_k]}$ of $\gamma$ matrices used below (weight $1/k!$) are defined in [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-8|Def. §CB.13.8]] (recalled in [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]]).

The antisymmetrized product vanishes when two indices coincide (the terms cancel in pairs), and equals the plain product when all indices are distinct (each term, reordered by anticommuting distinct $\gamma$'s, carries the sign of its permutation twice). So $\gamma^{[\mu_1\cdots\mu_n]} = 0$ for $n \ge 5$: only four distinct $\gamma$'s exist.

> [!theorem] Theorem §C5a.13.1: Slash Algebra
> For four-vectors $a$, $b$, with slashes as in [[§C5a.7 The Dirac Equation and Its Lagrangian#^def-c5a-7-3|Def. §C5a.7.3]] and $\sigma^{\mu\nu} = \frac i2[\gamma^\mu, \gamma^\nu]$ ([[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-2|Def. §C5a.6.2]]):
>
> $$
> \gamma_\mu\gamma^\nu + \gamma^\nu\gamma_\mu = 2\delta_\mu{}^\nu, \qquad \gamma^\mu\slashed{a} = 2a^\mu - \slashed{a}\gamma^\mu, \qquad \slashed{a}\slashed{b} + \slashed{b}\slashed{a} = 2\,a\cdot b, \qquad \slashed{a}\slashed{b} = a\cdot b - i\sigma^{\mu\nu}a_\mu b_\nu .
> $$
>
> In particular $\slashed{a}\slashed{a} = a^2$.
>
> *Source: the user's PHY 513 notes, Ch. 9 §9.6 (opening paragraph), Ch. 8 §8.1 ("Square to ±1, or square root?") · PHY 513, Problem Set 5, Problems 2(c)–(d) and 3 (as the user wrote them) · Yu §8.2.2, eqs. (8.68)–(8.70)*

^thm-c5a-13-1

> [!derivation]- Derivation
> **1. Lower one index.** Multiply $\{\gamma^\rho, \gamma^\nu\} = 2g^{\rho\nu}$ by the constant $g_{\mu\rho}$ and sum: $\gamma_\mu\gamma^\nu + \gamma^\nu\gamma_\mu = 2g_{\mu\rho}g^{\rho\nu} = 2\delta_\mu{}^\nu$.
>
> **2. Move $\gamma^\mu$ past a slash.** $\gamma^\mu\slashed{a} = \gamma^\mu\gamma^\nu a_\nu = (2g^{\mu\nu} - \gamma^\nu\gamma^\mu)a_\nu = 2a^\mu - \slashed{a}\gamma^\mu$.
>
> **3. Two slashes.** Contract step 2 with $b_\mu$: $\slashed{b}\slashed{a} = 2a\cdot b - \slashed{a}\slashed{b}$.
>
> **4. Symmetric and antisymmetric parts.** $\gamma^\mu\gamma^\nu = \frac12\{\gamma^\mu, \gamma^\nu\} + \frac12[\gamma^\mu, \gamma^\nu] = g^{\mu\nu} - i\sigma^{\mu\nu}$ (the split of [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-1|Theorem §C5a.1.1]], 3, with $\frac12[\gamma^\mu, \gamma^\nu] = -i\cdot\frac i2[\gamma^\mu, \gamma^\nu]$). Contract with $a_\mu b_\nu$.
>
> **5. Equal vectors.** $\sigma^{\mu\nu}a_\mu a_\nu = 0$ (antisymmetric against symmetric), so $\slashed{a}\slashed{a} = a^2$, as in [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-1|Theorem §C5a.1.1]].
>
> **What the derivation shows**
> - Every rule is the Clifford algebra with indices moved by $g$; no representation is used.
> - Used next: each step of the contraction identities (Theorem §C5a.13.2) and of the Gordon identity (Theorem §C5a.13.9) is one application of step 2.

^der-c5a-13-1

*Uses:* [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]], [[§C5a.7 The Dirac Equation and Its Lagrangian#^def-c5a-7-3|Def. §C5a.7.3]], [[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-2|Def. §C5a.6.2]]

> [!remark] Remark: When slashes commute
> The components $a_\mu$, $b_\mu$ are numbers and commute; the matrices $\gamma^\mu$ do not. By [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]],
>
> $$
> \{\slashed a, \slashed b\} = 2a^\mu b_\mu, \qquad [\slashed a, \slashed b] = -2i\sigma^{\mu\nu}a_\mu b_\nu ,
> $$
>
> 1. $\slashed a$ and $\slashed b$ **commute** exactly when $\sigma^{\mu\nu}a_\mu b_\nu = 0$; the six $\sigma^{\mu\nu}$ are linearly independent ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-8|Theorem §C5a.13.8]]), so this means $a_\mu b_\nu - a_\nu b_\mu = 0$, i.e. $b = \lambda a$. In particular $\slashed a\slashed a = a^\mu a_\mu$, which is why $(\slashed p + m)(\slashed p - m) = p^2 - m^2$.
> 2. They **anticommute** exactly when $a^\mu b_\mu = 0$ (e.g. $\gamma^0$ and $\gamma^i$: orthogonal unit vectors).
> 3. Otherwise neither: move one past the other with $\slashed p\slashed k = 2p^\mu k_\mu - \slashed k\slashed p$; order matters inside traces and spinor sandwiches.
> 4. *Complex components.* Nothing changes: the product $a^\mu b_\mu = g_{\mu\nu}a^\mu b^\nu$ is bilinear (no complex conjugation) and symmetric, and $b = \lambda a$ with $\lambda \in \mathbb C$. New is that a complex $a \neq 0$ can have $a^\mu a_\mu = 0$, and then $\slashed a\slashed a = 0$ (nilpotent). The Hermitian product $(a^\mu)^{\ast}b_\mu$ is a different object, with $(a^\mu)^{\ast}b_\mu = \bigl((b^\mu)^{\ast}a_\mu\bigr)^{\ast}$; it enters only through adjoints, $\slashed a^\dagger = \gamma^0\slashed a^{\ast}\gamma^0$ with $\slashed a^{\ast} \equiv \gamma^\mu a_\mu^{\ast}$ ([[§C5a.2 The Dirac Form#^thm-c5a-2-1|Theorem §C5a.2.1]]).
> 5. *Operator components.* If $a_\mu$ is an operator (e.g. $\partial_\mu$) its components no longer commute with what follows: $\slashed\partial(f\psi) = (\slashed\partial f)\psi + f\slashed\partial\psi$.
>
> *Source: [[§C5a.13 Gamma-Matrix Technology#^der-c5a-13-1|Derivation §C5a.13.1]], steps 3–5 · user's question (2026-10-14)*

^rem-c5a-13-1

## Contractions

> [!theorem] Theorem §C5a.13.2: Contraction Identities
> For any four-vectors $k$, $p$, $q$, in four spacetime dimensions, with slashes as in [[§C5a.7 The Dirac Equation and Its Lagrangian#^def-c5a-7-3|Def. §C5a.7.3]],
>
> $$
> \gamma_\mu\gamma^\mu = 4, \qquad \gamma_\mu\slashed{k}\gamma^\mu = -2\slashed{k}, \qquad \gamma_\mu\slashed{p}\slashed{q}\gamma^\mu = 4\,p\cdot q, \qquad \gamma_\mu\slashed{k}\slashed{p}\slashed{q}\gamma^\mu = -2\slashed{q}\slashed{p}\slashed{k} .
> $$
>
> Equivalently, with free indices: $\gamma_\mu\gamma^\nu\gamma^\mu = -2\gamma^\nu$, $\gamma_\mu\gamma^\nu\gamma^\rho\gamma^\mu = 4g^{\nu\rho}$, $\gamma_\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu = -2\gamma^\sigma\gamma^\rho\gamma^\nu$.
>
> *Source: PHY 513, Problem Set 5, Problem 2 (as the user wrote it) · PHY 513, Problem Set 7, Problem 1(c) (the first two identities as a short response, as the user wrote them: $\gamma_\mu\gamma^\mu = (\gamma^0)^2 - \sum_i(\gamma^i)^2 = (1 + 3)\mathbb 1_4$; $\gamma_\mu\slashed k\gamma^\mu = k_\nu\gamma_\mu(2g^{\nu\mu} - \gamma^\mu\gamma^\nu) = 2\slashed k - 4\slashed k$) · the user's PHY 513 notes, Ch. 9 §9.6 (Principle "Contraction identities", eq. (contractions)) · PS eqs. (5.8)–(5.9) (cited in Problem Set 5) · Yu §8.2.2, eqs. (8.56)–(8.63), (8.71)–(8.73)*

^thm-c5a-13-2

> [!derivation]- Derivation (the covariant route of the user's notes)
> Each step moves the rightmost $\gamma^\mu$ one place to the left with $\slashed{a}\gamma^\mu = 2a^\mu - \gamma^\mu\slashed{a}$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], step 2 rearranged) and then uses the previous identity.
>
> **1. No $\gamma$ inside.** $\gamma_\mu\gamma^\mu = g_{\mu\nu}\gamma^\nu\gamma^\mu$. $g_{\mu\nu}$ is symmetric, so only the symmetric part of $\gamma^\nu\gamma^\mu$ survives: $= \frac12g_{\mu\nu}\{\gamma^\nu, \gamma^\mu\} = g_{\mu\nu}g^{\nu\mu}\mathbb 1 = \delta^\mu{}_\mu\mathbb 1 = 4\cdot\mathbb 1$. ⚑ By-product: the $4$ is the spacetime dimension $d$, not the size of the matrices; in $d$ dimensions $\gamma_\mu\gamma^\mu = d$ and the identities below change (Yu §8.2.2, used in dimensional regularization, the second semester, planned: PHY 513 Lecture 17, slide 26).
>
> **2. One slash.** $\gamma_\mu\slashed{k}\gamma^\mu = \gamma_\mu(2k^\mu - \gamma^\mu\slashed{k}) = 2\slashed{k} - (\gamma_\mu\gamma^\mu)\slashed{k} = 2\slashed{k} - 4\slashed{k} = -2\slashed{k}$, using $\gamma_\mu k^\mu = \slashed{k}$ and step 1.
>
> **3. Two slashes.** $\gamma_\mu\slashed{p}\slashed{q}\gamma^\mu = \gamma_\mu\slashed{p}(2q^\mu - \gamma^\mu\slashed{q}) = 2\slashed{q}\slashed{p} - (\gamma_\mu\slashed{p}\gamma^\mu)\slashed{q} = 2\slashed{q}\slashed{p} + 2\slashed{p}\slashed{q} = 2(\slashed{q}\slashed{p} + \slashed{p}\slashed{q}) = 4\,p\cdot q$, by step 2 and Theorem §C5a.13.1, step 3.
>
> **4. Three slashes.** $\gamma_\mu\slashed{k}\slashed{p}\slashed{q}\gamma^\mu = \gamma_\mu\slashed{k}\slashed{p}(2q^\mu - \gamma^\mu\slashed{q}) = 2\slashed{q}\slashed{k}\slashed{p} - (\gamma_\mu\slashed{k}\slashed{p}\gamma^\mu)\slashed{q} = 2\slashed{q}\slashed{k}\slashed{p} - 4(k\cdot p)\slashed{q}$ (step 3). Now $\slashed{k}\slashed{p} = 2k\cdot p - \slashed{p}\slashed{k}$, so $2\slashed{q}\slashed{k}\slashed{p} = 4(k\cdot p)\slashed{q} - 2\slashed{q}\slashed{p}\slashed{k}$. The $4(k\cdot p)\slashed{q}$ terms cancel: $-2\slashed{q}\slashed{p}\slashed{k}$.
>
> **5. Free-index forms.** Each identity is linear in each vector; take $k$, $p$, $q$ to be unit vectors along the coordinate axes (or differentiate with respect to $k_\nu$, $p_\rho$, $q_\sigma$).
>
> **What the derivation shows**
> - One rule, applied $n$ times, shortens a string of $n$ $\gamma$'s sandwiched by a contracted pair; the pattern continues to longer strings.
> - Assumption: four spacetime dimensions (step 1).

^der-c5a-13-2

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]

> [!derivation]- Derivation (second route: Problem Set 5, Problem 2, as the user wrote it)
> **(a) Components.** With $g_{00} = 1$, $g_{ii} = -1$: $\gamma_0 = \gamma^0$, $\gamma_i = -\gamma^i$. For each fixed $\mu$ (no sum) $\gamma^\mu\gamma^\mu = \frac12\{\gamma^\mu, \gamma^\mu\} = g^{\mu\mu}$. Hence $\gamma_\mu\gamma^\mu = \gamma^0\gamma^0 - \sum_{i=1}^3\gamma^i\gamma^i = g^{00} - \sum_ig^{ii} = 1 - (-3) = 4$.
>
> **(b) Components, time and space separately.** From $\gamma^\mu\gamma^\nu = 2g^{\mu\nu} - \gamma^\nu\gamma^\mu$: $\gamma^j\gamma^0 = -\gamma^0\gamma^j$, $\gamma^i\gamma^j = -2\delta^{ij} - \gamma^j\gamma^i$, $(\gamma^0)^2 = 1$, $(\gamma^i)^2 = -1$. Write $\slashed{k} = k_0\gamma^0 - \sum_jk_j\gamma^j$ in the user's index form ($k_\nu\gamma_\nu$ with the metric written out) and $\gamma_\mu\slashed{k}\gamma^\mu = \gamma^0\slashed{k}\gamma^0 - \sum_i\gamma^i\slashed{k}\gamma^i$.
> - Time component: $\gamma^0k_0\gamma^0\gamma^0 - \sum_j\gamma^0k_j\gamma^j\gamma^0 = k_0\gamma^0 + \sum_jk_j\gamma^j$ (one anticommutation, then $(\gamma^0)^2 = 1$).
> - Space component, fixed $i$: $\gamma^ik_0\gamma^0\gamma^i - \sum_j\gamma^ik_j\gamma^j\gamma^i = -k_0\gamma^0(\gamma^i)^2 - \sum_jk_j(-2\delta_{ij} - \gamma^j\gamma^i)\gamma^i = k_0\gamma^0 + 2k_i\gamma^i - \sum_jk_j\gamma^j$.
> - Sum over $i = 1, 2, 3$ (the $i$-independent terms triple): $3k_0\gamma^0 + 2\sum_ik_i\gamma^i - 3\sum_jk_j\gamma^j = 3k_0\gamma^0 - \sum_jk_j\gamma^j$.
> - Subtract from the time component: $k_0\gamma^0 + \sum_jk_j\gamma^j - 3k_0\gamma^0 + \sum_jk_j\gamma^j = -2\bigl(k_0\gamma^0 - \sum_jk_j\gamma^j\bigr) = -2\slashed{k}$.
>
> **(c) Lowering indices.** With $\slashed{p} = p_\nu\gamma^\nu$, $\slashed{q} = q_\sigma\gamma^\sigma$ and $\gamma^\nu\gamma^\mu$-reorderings $\gamma_\mu\gamma^\nu = 2\delta_\mu{}^\nu - \gamma^\nu\gamma_\mu$:
>
> $$
> \gamma_\mu\slashed{p}\slashed{q}\gamma^\mu = p_\nu q_\sigma\bigl(2\delta_\mu{}^\nu - \gamma^\nu\gamma_\mu\bigr)\gamma^\sigma\gamma^\mu = 2\slashed{q}\slashed{p} - p_\nu q_\sigma\gamma^\nu\bigl(2\delta_\mu{}^\sigma - \gamma^\sigma\gamma_\mu\bigr)\gamma^\mu = 2\slashed{q}\slashed{p} - 2\slashed{p}\slashed{q} + 4\slashed{p}\slashed{q} ,
> $$
>
> using $\gamma_\mu\gamma^\mu = 4$ from (a); then $2\slashed{q}\slashed{p} = 2(2p\cdot q - \slashed{p}\slashed{q})$ gives $4p\cdot q - 2\slashed{p}\slashed{q} - 2\slashed{p}\slashed{q} + 4\slashed{p}\slashed{q} = 4p\cdot q$.
>
> **(d) From (c).** $\gamma_\mu\slashed{k}\slashed{p}\slashed{q}\gamma^\mu = \gamma_\mu\slashed{k}\slashed{p}\,q^\sigma(2\delta_\sigma{}^\mu - \gamma^\mu\gamma_\sigma) = 2\gamma_\mu\slashed{k}\slashed{p}\,q^\mu - (\gamma_\mu\slashed{k}\slashed{p}\gamma^\mu)\slashed{q}$. The second term is $4(k\cdot p)\slashed{q}$ by (c). In the first, $\slashed{k}\slashed{p} = k_\nu p_\rho(2g^{\nu\rho} - \gamma^\rho\gamma^\nu)$, so $2\gamma_\mu\slashed{k}\slashed{p}\,q^\mu = 4(k\cdot p)\slashed{q} - 2\slashed{q}\slashed{p}\slashed{k}$. Total: $4(k\cdot p)\slashed{q} - 2\slashed{q}\slashed{p}\slashed{k} - 4(k\cdot p)\slashed{q} = -2\slashed{q}\slashed{p}\slashed{k}$.
>
> **What the derivation shows**
> - The component route of (a)–(b) needs only $(\gamma^0)^2 = 1$, $(\gamma^i)^2 = -1$ and anticommutation; the covariant route needs only the anticommutator and handles longer strings with the same pattern (the user's notes' comparison).

^der-c5a-13-2b

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]

These identities shorten strings in which an index is contracted across other $\gamma$'s, as happens in every amplitude with a photon exchanged between fermion lines ([[§C8a.4 Feynman Rules for QED#^ex-c8a-4-1|Example §C8a.4.1]]; QED processes: C8a, planned).

## Traces

> [!theorem] Theorem §C5a.13.3: Traces of γ Matrices
> $$
> \operatorname{tr}\mathbb 1 = 4, \qquad \operatorname{tr}(\text{odd number of }\gamma\text{'s}) = 0, \qquad \operatorname{tr}(\gamma^\mu\gamma^\nu) = 4g^{\mu\nu}, \qquad \operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = 4\bigl(g^{\mu\nu}g^{\rho\sigma} - g^{\mu\rho}g^{\nu\sigma} + g^{\mu\sigma}g^{\nu\rho}\bigr) .
> $$
>
> for the $4\times4$ Dirac matrices ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]). With slashes ([[§C5a.7 The Dirac Equation and Its Lagrangian#^def-c5a-7-3|Def. §C5a.7.3]]): $\operatorname{tr}(\slashed{a}\slashed{b}) = 4a\cdot b$, $\operatorname{tr}(\slashed{a}\slashed{b}\slashed{c}\slashed{d}) = 4\bigl[(a\cdot b)(c\cdot d) - (a\cdot c)(b\cdot d) + (a\cdot d)(b\cdot c)\bigr]$.
>
> *Source: PHY 513 Lecture 19 (Larsen, 11 Nov 2026), slide 13 ("Strategy: do not use explicit form of $\gamma$-matrices, use algebra"; Examples 1 and 2), slide 14 ("For elaborate traces: consult tables. The formula needed here: $\operatorname{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma = 4(g^{\mu\nu}g^{\rho\sigma} - g^{\mu\rho}g^{\nu\sigma} + g^{\mu\sigma}g^{\rho\nu})$") · the user's PHY 513 notes, Lecture 19 update, §19.3, Principle "Trace theorems", Derivation "Proofs" · Yu §7.1, eqs. (7.48)–(7.54), §8.2.2, eqs. (8.44)–(8.45), (8.49)–(8.52), (8.74)–(8.75) · PS §5.1, pp. 133–134, eq. (5.5), with derivations · the user's PHY 513 notes, Ch. 9 §9.1 (Derivation "Step 2": $\operatorname{tr}\gamma^\mu = 0$) · PHY 513, Problem Set 10, Problem 3(b) (the user's solution: $\operatorname{tr}\gamma^\mu\gamma^\nu = 4g^{\mu\nu}$ and $\operatorname{tr}\gamma^\mu = 0$ by the second route below; used in [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-2|Theorem §C8a.11.2]])*

^thm-c5a-13-3

> [!derivation]- Derivation
> The trace is cyclic, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ ([[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR Thm. 8.49]]), and linear.
>
> **1. $\operatorname{tr}\mathbb 1 = 4$**: the Dirac matrices are $4\times4$ ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]; four is the dimension of every irreducible realization, [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-3|Theorem §C5a.1.3]]).
>
> **2. Odd number.** Let $M = \gamma^{\mu_1}\cdots\gamma^{\mu_n}$ with $n$ odd. Insert $(\gamma^5)^2 = \mathbb 1$ ([[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]): $\operatorname{tr}M = \operatorname{tr}(M\gamma^5\gamma^5)$. Move the first $\gamma^5$ to the left through the $n$ factors of $M$, each anticommuting with it: $M\gamma^5 = (-1)^n\gamma^5M = -\gamma^5M$. So $\operatorname{tr}M = -\operatorname{tr}(\gamma^5M\gamma^5)$. By cyclicity $\operatorname{tr}(\gamma^5M\gamma^5) = \operatorname{tr}(M\gamma^5\gamma^5) = \operatorname{tr}M$. Hence $\operatorname{tr}M = -\operatorname{tr}M = 0$.
>
> **3. Two.** $\operatorname{tr}(\gamma^\mu\gamma^\nu) = \operatorname{tr}(2g^{\mu\nu}\mathbb 1 - \gamma^\nu\gamma^\mu) = 8g^{\mu\nu} - \operatorname{tr}(\gamma^\nu\gamma^\mu) = 8g^{\mu\nu} - \operatorname{tr}(\gamma^\mu\gamma^\nu)$ (cyclicity in the last step). So $2\operatorname{tr}(\gamma^\mu\gamma^\nu) = 8g^{\mu\nu}$.
>
> **4. Four: move $\gamma^\mu$ to the right through the other three.** Each move uses $\gamma^\mu\gamma^\alpha = 2g^{\mu\alpha} - \gamma^\alpha\gamma^\mu$:
>
> $$
> \gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma = 2g^{\mu\nu}\gamma^\rho\gamma^\sigma - \gamma^\nu\gamma^\mu\gamma^\rho\gamma^\sigma = 2g^{\mu\nu}\gamma^\rho\gamma^\sigma - 2g^{\mu\rho}\gamma^\nu\gamma^\sigma + \gamma^\nu\gamma^\rho\gamma^\mu\gamma^\sigma = 2g^{\mu\nu}\gamma^\rho\gamma^\sigma - 2g^{\mu\rho}\gamma^\nu\gamma^\sigma + 2g^{\mu\sigma}\gamma^\nu\gamma^\rho - \gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu .
> $$
>
> **5. Take the trace.** By step 3 the first three terms give $8g^{\mu\nu}g^{\rho\sigma} - 8g^{\mu\rho}g^{\nu\sigma} + 8g^{\mu\sigma}g^{\nu\rho}$; by cyclicity $\operatorname{tr}(\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu) = \operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)$. So $2\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = 8(g^{\mu\nu}g^{\rho\sigma} - g^{\mu\rho}g^{\nu\sigma} + g^{\mu\sigma}g^{\nu\rho})$.
>
> **6. Slashes.** Contract with $a_\mu b_\nu$ (and $c_\rho d_\sigma$): the components are numbers and come out of the trace.
>
> **What the derivation shows**
> - Only the Clifford algebra, $\gamma^5$ and cyclicity are used: the traces are basis independent. Tracelessness of $\gamma^\mu$ alone is also [[§C13.2★ The Dirac Equation#^thm-c13-2-2|QM Theorem §C13.2.2]], part 2 (with $\gamma^\nu$ in place of $\gamma^5$).
> - ⚑ By-product: $\operatorname{tr}(\Gamma_A\Gamma_B) = 0$ for distinct elements of the sixteen-element basis and $\ne 0$ for equal ones: the trace is an inner product in which the basis is orthogonal; this is how the basis property is proved ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-9|Theorem §CB.13.9]]) and how a matrix is expanded in it, $M = \frac14\sum_A\operatorname{tr}(\Gamma_A^{-1}M)\,\Gamma_A$.
> - Used next: spin sums turn squared amplitudes into traces ([[§C5a.13 Gamma-Matrix Technology#^rem-c5a-13-3|Remark: Why traces]]).

^der-c5a-13-3

*Uses:* [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]], [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]], [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR Thm. 8.49]]

> [!derivation]- Derivation (second route: Lecture 19, two γ's by averaging the two orders, odd traces in the chiral basis)
> The steps of the lecture and of its slide 13, where they differ from the derivation above.
>
> **1. Two $\gamma$'s.** By cyclicity $\operatorname{tr}(\gamma^\mu\gamma^\nu) = \operatorname{tr}(\gamma^\nu\gamma^\mu)$, so the trace equals the average of the two orders:
>
> $$
> \operatorname{tr}(\gamma^\mu\gamma^\nu) = \tfrac12\operatorname{tr}\{\gamma^\mu, \gamma^\nu\} = \tfrac12\cdot2g^{\mu\nu}\operatorname{tr}\mathbb 1 = 4g^{\mu\nu} .
> $$
>
> Step 3 above moves one term to the other side of the equation instead; the content is the same.
>
> **2. Odd number, in the chiral basis** (the lecture). In the chiral basis every $\gamma^\mu = \bigl(\begin{smallmatrix}0 & \sigma^\mu\\ \bar\sigma^\mu & 0\end{smallmatrix}\bigr)$ is block off-diagonal ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-4|Def. §C5a.1.4]]). The product of two block off-diagonal matrices is block diagonal, and a block diagonal matrix times a block off-diagonal one is block off-diagonal. So a product of an odd number of $\gamma$'s is block off-diagonal: its diagonal entries vanish, and so does its trace. Any other set of Dirac matrices is related to the chiral one by a change of basis ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-3|Theorem §C5a.1.3]]), which does not change a trace, so the result holds in every basis. PS p. 133 uses this argument for a single $\gamma^\mu$.
>
> **3. Odd number, without a basis** (slide 13, Example 2). $\operatorname{tr}\gamma^\mu = \operatorname{tr}(\gamma^\mu\gamma^5\gamma^5) = \operatorname{tr}(\gamma^5\gamma^\mu\gamma^5) = -\operatorname{tr}(\gamma^\mu\gamma^5\gamma^5) = -\operatorname{tr}\gamma^\mu$, by $(\gamma^5)^2 = \mathbb 1$, cyclicity and $\{\gamma^5, \gamma^\mu\} = 0$, and "more generally $\operatorname{tr}\gamma^{\mu_1}\cdots\gamma^{\mu_k} = 0$ for any odd number $k$": step 2 above, with the $\gamma^5$ carried the other way round. Moving $\gamma^5$ through an odd number of $\gamma$'s gives an odd number of minus signs.
>
> **4. Four $\gamma$'s.** Steps 4–5 above; the user's update fills in the same computation, and the lecture quotes the result.
>
> **What the derivation shows**
> - The chiral-basis argument shows why odd traces vanish: each $\gamma^\mu$ exchanges the two chiral blocks, and an odd number of exchanges has no diagonal part.
> - Used in: the electron and muon traces of $e^+e^- \to \mu^+\mu^-$ ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-5|Theorem §C8a.7.5]]).

^der-c5a-13-3b

*Uses:* [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-4|Def. §C5a.1.4]], [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-3|Theorem §C5a.1.3]], [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]

> [!remark] Remark: Why the four-γ trace has this form
> The form of $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)$ is no accident. The result has four indices and no $\gamma$'s, so it is a combination of products of two metrics, $a\,g^{\mu\nu}g^{\rho\sigma} + b\,g^{\mu\rho}g^{\nu\sigma} + c\,g^{\mu\sigma}g^{\nu\rho}$, and it must respect the cyclicity of the trace in all four indices; few expressions do. Under the cyclic shift $\mu\nu\rho\sigma \to \nu\rho\sigma\mu$ the first and third products are exchanged and the second is unchanged, so $c = a$; a term $\varepsilon^{\mu\nu\rho\sigma}$ is excluded, because it changes sign under the shift. The two numbers left follow from two contractions ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-2|Theorem §C5a.13.2]]): with $g_{\mu\nu}$, $\operatorname{tr}(\gamma_\mu\gamma^\mu\gamma^\rho\gamma^\sigma) = 16g^{\rho\sigma}$ gives $5a + b = 16$; with $g_{\mu\rho}$, $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma_\mu\gamma^\sigma) = -8g^{\nu\sigma}$ gives $2a + 4b = -8$; hence $a = 4$, $b = -4$. The order of the indices is learned by use: the adjacent pairing $(\mu\nu)(\rho\sigma)$ and the outer–inner pairing $(\mu\sigma)(\nu\rho)$ enter with a plus sign, the crossed pairing $(\mu\rho)(\nu\sigma)$ with a minus sign.
>
> *Source: the user's PHY 513 notes, Lecture 19 update, §19.3 (the paragraph after Derivation "Proofs": four indices, no $\gamma$'s, cyclicity) · PHY 513 Lecture 19, transcript · the argument for $c = a$, the exclusion of $\varepsilon$ and the two contractions written here*

^rem-c5a-13-6

> [!remark]- ★ Remark: Reversing the order inside a trace
> Beyond the lecture; PS §5.1, eq. (5.7). The trace of a product of $\gamma$ matrices is unchanged when the order of all its factors is reversed:
>
> $$
> \operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\cdots) = \operatorname{tr}(\cdots\gamma^\sigma\gamma^\rho\gamma^\nu\gamma^\mu) .
> $$
>
> PS's reason: the matrix $C \equiv \gamma^0\gamma^2$ satisfies $C^2 = \mathbb 1$ and $C\gamma^\mu C = -(\gamma^\mu)^{\mathsf T}$ (in the chiral basis; checked numerically). Inserting $C^2$ between the $n$ factors, $\operatorname{tr}(\gamma^\mu\gamma^\nu\cdots) = \operatorname{tr}(C\gamma^\mu C\,C\gamma^\nu C\cdots) = (-1)^n\operatorname{tr}\bigl[(\gamma^\mu)^{\mathsf T}(\gamma^\nu)^{\mathsf T}\cdots\bigr] = (-1)^n\operatorname{tr}\bigl[(\cdots\gamma^\nu\gamma^\mu)^{\mathsf T}\bigr] = \operatorname{tr}(\cdots\gamma^\nu\gamma^\mu)$: a matrix and its transpose have the same trace, and the trace vanishes unless $n$ is even. PS add that the identity stays valid when the trace contains factors of $\gamma^5$. With cyclicity it shows that $\operatorname{tr}(\slashed a\gamma^\mu\slashed b\gamma^\nu)$ is symmetric under $\mu \leftrightarrow \nu$, the fact behind [[§C8a.7 The Spin-Averaged Squared Amplitude#^cau-c8a-7-2|§C8a.7, Caution: The order inside the muon trace on the slide]].
>
> *Source: PS §5.1, p. 135, eq. (5.7) · the numerical check: `qft-C/tools/l19/verify.py`*

^rem-c5a-13-7

> [!theorem] Theorem §C5a.13.4: Traces with γ⁵
> $$
> \operatorname{tr}\gamma^5 = 0\ \text{(recalled)}, \qquad \operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^5) = 0, \qquad \operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = -4i\,\varepsilon^{\mu\nu\rho\sigma} \quad (\varepsilon^{0123} = +1),
> $$
>
> with $\gamma^5 = i\gamma^0\gamma^1\gamma^2\gamma^3$ ([[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]; $\operatorname{tr}\gamma^5 = 0$ is [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]) and $\varepsilon$ in the convention of [[§C1a.5 Vectors, Tensors and Index Notation#^cau-c1a-5-5|§C1a.5, Caution: The sign of ε⁰¹²³]]; the trace of $\gamma^5$ times an odd number of $\gamma$'s vanishes. The convention-free form of the last identity is $\operatorname{tr}(\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5) = -4i$.
>
> *Source: Yu §8.2.2, eqs. (8.46)–(8.48), (8.53)–(8.55) (with $\varepsilon^{0123} = +1$, Yu (1.104)) · PS §5.1, p. 134, eq. (5.5) and the paragraph before it · the user's PHY 513 notes, Lecture 19 update, §19.3, Principle "Trace theorems" ("Filled in, for later use"; not on the Lecture 19 slides) · PHY 513 Lecture 20 (Larsen, 16 Nov 2026), slide 2 (cheat sheet; written there without the factor 4, `qft-C/ERRATA.md`), slides 14–15 (first use, the projected traces of [[§C8b.7 Polarized Cross Sections for Muon Pair Production#^thm-c8b-7-4|Theorem §C8b.7.4]]), and transcript*

^thm-c5a-13-4

> [!derivation]- Derivation
> **1. Odd number with $\gamma^5$.** $\gamma^5 = i\gamma^0\gamma^1\gamma^2\gamma^3$ is a product of four $\gamma$'s, so $\gamma^5$ times an odd number of $\gamma$'s is an odd product: trace zero by [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]].
>
> **2. $\operatorname{tr}\gamma^5$.** Recalled from its home, [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-15|Theorem §CB.13.15]], where it is derived (insert $(\gamma^0)^2 = \mathbb 1$, anticommute, use cyclicity).
>
> **3. Two $\gamma$'s and $\gamma^5$.** If $\mu = \nu$: $\gamma^\mu\gamma^\mu = g^{\mu\mu}$ (no sum), and the trace is $g^{\mu\mu}\operatorname{tr}\gamma^5 = 0$. If $\mu \ne \nu$: pick $\alpha \ne \mu, \nu$, so $(\gamma^\alpha)^2 = g^{\alpha\alpha} = \pm1$ and $\gamma^\alpha$ anticommutes with $\gamma^\mu$, $\gamma^\nu$, $\gamma^5$. Then $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^5) = g^{\alpha\alpha}\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^5\gamma^\alpha\gamma^\alpha)$. Move the first $\gamma^\alpha$ to the front past three anticommuting factors: $= -g^{\alpha\alpha}\operatorname{tr}(\gamma^\alpha\gamma^\mu\gamma^\nu\gamma^5\gamma^\alpha) = -g^{\alpha\alpha}\operatorname{tr}(\gamma^\alpha\gamma^\alpha\gamma^\mu\gamma^\nu\gamma^5)$ (cyclicity) $= -\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^5)$. So it is $0$.
>
> **4. Four $\gamma$'s and $\gamma^5$, a repeated index.** If two of $\mu\nu\rho\sigma$ coincide, anticommute them next to each other (distinct ones anticommute, costing only signs), replace the pair by $g^{\alpha\alpha}$, and step 3 gives zero; so does $\varepsilon^{\mu\nu\rho\sigma}$.
>
> **5. Distinct indices.** Then $\mu\nu\rho\sigma$ is a permutation of $0123$, and reordering $\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma$ to $\gamma^0\gamma^1\gamma^2\gamma^3$ costs the sign of the permutation, which is $\varepsilon^{\mu\nu\rho\sigma}$ for $\varepsilon^{0123} = +1$. So $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = \varepsilon^{\mu\nu\rho\sigma}\operatorname{tr}(\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5)$.
>
> **6. The one number.** From the definition, $\gamma^0\gamma^1\gamma^2\gamma^3 = -i\gamma^5$, so $\operatorname{tr}(\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5) = -i\operatorname{tr}((\gamma^5)^2) = -i\operatorname{tr}\mathbb 1 = -4i$.
>
> **What the derivation shows**
> - ⚑ By-product: the sign of the $\varepsilon$ trace depends on the $\varepsilon$ convention, the number $-4i$ in step 6 does not → [[§C5a.13 Gamma-Matrix Technology#^cau-c5a-13-1|Caution: The sign of the ε trace across sources]].
> - $\gamma^5$ traces produce one $\varepsilon$, hence pseudoscalar structures such as $\varepsilon^{\mu\nu\rho\sigma}p_\mu k_\nu p'_\rho k'_\sigma$ in parity-violating amplitudes.

^der-c5a-13-4

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]], [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]

> [!remark] Remark: Cyclicity is not reordering
> $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ holds for any two matrices, and with $A$, $B$ products it moves a whole block from one end to the other: $\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB)$. It does **not** give $\operatorname{tr}(ABC) = \operatorname{tr}(BAC)$: swapping neighbours inside the product needs the algebra, here $\gamma^\mu\gamma^\nu = -\gamma^\nu\gamma^\mu + 2g^{\mu\nu}$. Example with Pauli matrices: $\operatorname{tr}(\sigma^1\sigma^2\sigma^3) = 2i$ but $\operatorname{tr}(\sigma^2\sigma^1\sigma^3) = -2i$.
> 1. In $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5)$ each swap of two neighbouring $\gamma$'s gives a sign plus a $g$-term proportional to $\operatorname{tr}(\gamma\gamma\gamma^5) = 0$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-4|Theorem §C5a.13.4]]); so the trace is totally antisymmetric, hence $\propto\varepsilon^{\mu\nu\rho\sigma}$, and the constant $-4i$ is fixed by $\gamma^0\gamma^1\gamma^2\gamma^3 = -i\gamma^5$ ([[§C5a.13 Gamma-Matrix Technology#^der-c5a-13-4|Derivation §C5a.13.4]], step 6).
> 2. The genuinely cyclic move agrees: $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = \operatorname{tr}(\gamma^\sigma\gamma^5\gamma^\mu\gamma^\nu\gamma^\rho) = -\operatorname{tr}(\gamma^\sigma\gamma^\mu\gamma^\nu\gamma^\rho\gamma^5)$ (one anticommutation of $\gamma^5$), and $\varepsilon^{\sigma\mu\nu\rho} = -\varepsilon^{\mu\nu\rho\sigma}$ (a cyclic shift of four indices is odd).
>
> *Source: [[§C5a.13 Gamma-Matrix Technology#^der-c5a-13-4|Derivation §C5a.13.4]] · user's question (2026-10-14)*

^rem-c5a-13-2

> [!caution] Caution: The sign of the ε trace across sources
> The convention-free statements are $\gamma^0\gamma^1\gamma^2\gamma^3 = -i\gamma^5$ and $\operatorname{tr}(\gamma^0\gamma^1\gamma^2\gamma^3\gamma^5) = -4i$. With $\varepsilon^{0123} = +1$ (these notes, the course, Yu, and Peskin–Schroeder, p. xx) they give $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = -4i\varepsilon^{\mu\nu\rho\sigma}$, $\gamma^{[\mu\nu\rho\sigma]} = -i\varepsilon^{\mu\nu\rho\sigma}\gamma^5$ and $\gamma^5 = -\frac i{4!}\varepsilon^{\mu\nu\rho\sigma}\gamma_\mu\gamma_\nu\gamma_\rho\gamma_\sigma$. So Peskin–Schroeder's (3.68), $\gamma^{\mu\nu\rho\sigma} = -i\varepsilon^{\mu\nu\rho\sigma}\gamma^5$ (p. 50) and the last line of (5.5), p. 134, $\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5) = -4i\epsilon^{\mu\nu\rho\sigma}$, hold as printed. The second equation on the line below (3.68), $\gamma^{\mu\nu\rho} = -i\varepsilon^{\mu\nu\rho\sigma}\gamma_\sigma\gamma^5$, is a misprint, listed in Peskin's corrections: "On the line just below eq. (3.68), the second equation should read $\gamma^{\mu\nu\rho} = +i\epsilon^{\mu\nu\rho\sigma}\gamma_\sigma\gamma^5$. The first equation on this line and the displayed equation (3.68) are correct." (corrected in later printings); the corrected form is Theorem §C5a.13.6. Check: $\gamma^0\gamma^1\gamma^2 = -i\gamma^3\gamma^5$ from the definition of $\gamma^5$, and $+i\varepsilon^{0123}\gamma_3\gamma^5 = -i\gamma^3\gamma^5$. Books with $\varepsilon^{0123} = -1$ (Bjorken–Drell) print each of these one-$\varepsilon$ formulas with the opposite sign; compare sources through the convention-free forms ([[§C1a.5 Vectors, Tensors and Index Notation#^cau-c1a-5-5|§C1a.5, Caution: The sign of ε⁰¹²³]]).
>
> *Source: PS "Notations and Conventions", p. xx; §3.4, p. 50, eq. (3.68); §5.1, p. 134, eq. (5.5) · Peskin's list of corrections to Peskin–Schroeder, entry for p. 50 (https://s3df.slac.stanford.edu/people/mpeskin/QFTold.html, read 2026-12-09) · Yu §8.2.2, eq. (8.48) · checked against Derivation §C5a.13.4, step 6*

^cau-c5a-13-1

> [!remark] Remark: Why traces
> An unpolarized squared amplitude sums over spins: $\sum_{s,s'}\lvert\bar u^{s'}(p')\Gamma u^s(p)\rvert^2 = \sum\bar u^{s'}\Gamma u^s\,\bar u^s\bar\Gamma u^{s'}$, and the spin sums $\sum_su^s\bar u^s = \slashed{p} + m$, $\sum_sv^s\bar v^s = \slashed{p} - m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]]) close the chain of matrices into a loop: $\operatorname{tr}[\Gamma(\slashed{p} + m)\bar\Gamma(\slashed{p}' + m)]$ (Casimir's trick, Yu (7.47); stated and proved in general, for any $\Gamma$ and any combination of $u$ and $v$, in [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]]). Every fermion line of an unpolarized cross section becomes a trace, and Theorems §C5a.13.2–§C5a.13.4 evaluate it without ever writing a spinor (first use: [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-3|Theorem §C8a.7.3]] and [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-5|Theorem §C8a.7.5]], for $e^+e^- \to \mu^+\mu^-$). Closed fermion loops give traces for the same reason ([[§C6d.4 First Order#^thm-c6d-4-6|§C6d.4, Theorem §C6d.4.6]]).
>
> *Source: Yu §7.1, eq. (7.47) and the paragraph after it; §8.2.1, eq. (8.43) · PHY 513 Lecture 19 (Larsen, 11 Nov 2026), slide 12 · PS §5.1, pp. 132–133*

^rem-c5a-13-3

## γ⁵ and the ε symbol

> [!theorem] Theorem §C5a.13.5: γ⁵ as a Totally Antisymmetric Product
> $$
> \gamma^5 = -\frac i{24}\,\varepsilon_{\kappa\lambda\mu\nu}\,\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu, \qquad \gamma^{[\kappa}\gamma^\lambda\gamma^\mu\gamma^{\nu]} = -i\,\varepsilon^{\kappa\lambda\mu\nu}\gamma^5 ,
> $$
>
> with $\gamma^5$ of [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]], the antisymmetrization of [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-8|Def. §CB.13.8]], and $\varepsilon^{0123} = +1 = -\varepsilon_{0123}$ ([[§C5a.13 Gamma-Matrix Technology#^cau-c5a-13-1|Caution: The sign of the ε trace across sources]]).
>
> *Source: PHY 513, Problem Set 5, Problem 5(c) (as the user wrote it) · the user's PHY 513 notes, Ch. 9 §9.6 (Principle "Properties of $\gamma^5$") · PS §3.4, p. 50, eq. (3.68)*

^thm-c5a-13-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 5, Problem 5(c))
> **1. Swapping neighbours.** For $\kappa \ne \lambda$, $\gamma^\kappa\gamma^\lambda = 2g^{\kappa\lambda} - \gamma^\lambda\gamma^\kappa = -\gamma^\lambda\gamma^\kappa$ ($g$ is diagonal). So in a product of $\gamma$'s with distinct indices each neighbour swap gives $-1$. If $(\kappa, \lambda, \mu, \nu)$ is a permutation of $(0, 1, 2, 3)$, reordering the $\gamma$'s to $\gamma^0\gamma^1\gamma^2\gamma^3$ gives the same sign as reordering the indices of $\varepsilon$ to $0123$:
>
> $$
> \varepsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu\ \text{(no sum)} = \varepsilon_{0123}\,\gamma^0\gamma^1\gamma^2\gamma^3 = -\gamma^0\gamma^1\gamma^2\gamma^3 .
> $$
>
> **2. First identity: count.** In the sum over $\kappa\lambda\mu\nu$, a term vanishes unless all four are distinct ($\varepsilon = 0$ otherwise). Fix $\kappa$ (4 options), $\lambda \ne \kappa$ (3), $\mu \ne \kappa, \lambda$ (2); then $\nu$ is the remaining index. Each of the $4\cdot3\cdot2 = 24$ terms equals $-\gamma^0\gamma^1\gamma^2\gamma^3$ by step 1. With $\gamma^0\gamma^1\gamma^2\gamma^3 = \gamma^5/i = -i\gamma^5$:
>
> $$
> \varepsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu = -24\,\gamma^0\gamma^1\gamma^2\gamma^3 = 24i\,\gamma^5, \qquad \gamma^5 = \frac1{24i}\varepsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu = -\frac i{24}\varepsilon_{\kappa\lambda\mu\nu}\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu .
> $$
>
> **3. Second identity, distinct indices.** Each of the 24 terms of the antisymmetrization (Def. §CB.13.8) is $\gamma^{\kappa'}\gamma^{\lambda'}\gamma^{\mu'}\gamma^{\nu'}$ for a permutation of $(\kappa, \lambda, \mu, \nu)$, weighted by its sign; reordering it back by neighbour swaps gives the same sign again, so every term equals $+\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu$ and $\gamma^{[\kappa\lambda\mu\nu]} = \frac1{24}\cdot24\,\gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu$. By the neighbour swaps relative to $0123$, this is $\varepsilon^{\kappa\lambda\mu\nu}\gamma^0\gamma^1\gamma^2\gamma^3$ (with $\varepsilon^{0123} = +1$) $= -i\varepsilon^{\kappa\lambda\mu\nu}\gamma^5$.
>
> **4. Repeated indices.** If two indices coincide, $\varepsilon^{\kappa\lambda\mu\nu} = 0$, and the antisymmetrization vanishes: pair each term with the one in which the positions of the two equal indices are exchanged; the products are identical and the signs opposite.
>
> **What the derivation shows**
> - The lower-index $\varepsilon_{0123} = -1$ in step 2 and the upper-index $\varepsilon^{0123} = +1$ in step 3 are the two places where the convention enters ([[§C5a.13 Gamma-Matrix Technology#^cau-c5a-13-1|Caution: The sign of the ε trace across sources]]).
> - ⚑ By-product: $\gamma^5 \propto \varepsilon$ is why bilinears with $\gamma^5$ are "pseudo" ([[§C5a.6 The Dirac Conjugate and the Bilinears#^thm-c5a-6-3|Theorem §C5a.6.3]]).

^der-c5a-13-5

*Uses:* [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-8|Def. §CB.13.8]], [[§C1a.5 Vectors, Tensors and Index Notation#^cau-c1a-5-5|§C1a.5, Caution: The sign of ε⁰¹²³]]

> [!theorem] Theorem §C5a.13.6: The Antisymmetric Product of Three γ's
> $$
> \gamma^{[\lambda}\gamma^\mu\gamma^{\nu]} = i\,\varepsilon^{\lambda\mu\nu\kappa}\,\gamma_\kappa\gamma^5 ,
> $$
>
> in the notation and $\varepsilon$ convention of [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-5|Theorem §C5a.13.5]].
>
> *Source: PHY 513, Problem Set 5, Problem 5(d), first identity (as the user wrote it) · the user's PHY 513 notes, Ch. 9 §9.6 · PS §3.4, p. 50 (printed $\gamma^{\mu\nu\rho} = -i\varepsilon^{\mu\nu\rho\sigma}\gamma_\sigma\gamma^5$, a misprint: Peskin's corrections give $+i$, [[§C5a.13 Gamma-Matrix Technology#^cau-c5a-13-1|Caution: The sign of the ε trace across sources]])*

^thm-c5a-13-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 5, Problem 5(d))
> **1. Only distinct indices matter.** If two of $\lambda, \mu, \nu$ coincide, both sides vanish (the antisymmetrization cancels in pairs; $\varepsilon = 0$). Let them be distinct: then each of the $3! = 6$ terms of $\gamma^{[\lambda\mu\nu]}$, reordered by neighbour swaps, gives the same sign twice, and $\gamma^{[\lambda\mu\nu]} = \gamma^\lambda\gamma^\mu\gamma^\nu$.
>
> **2. Multiply Theorem §C5a.13.5 by $\gamma_\kappa$ and sum over $\kappa$.** $\sum_\kappa\gamma_\kappa\gamma^{[\kappa\lambda\mu\nu]} = -i\varepsilon^{\kappa\lambda\mu\nu}\gamma_\kappa\gamma^5$.
>
> **3. Left side.** Only the one $\kappa$ distinct from $\lambda, \mu, \nu$ contributes (the other three terms vanish by step 4 of Derivation §C5a.13.5). For it, $\gamma^{[\kappa\lambda\mu\nu]} = \gamma^\kappa\gamma^\lambda\gamma^\mu\gamma^\nu = \gamma^\kappa\gamma^{[\lambda\mu\nu]}$, and $\gamma_\kappa\gamma^\kappa = g_{\kappa\kappa}g^{\kappa\kappa} = 1$ (no sum). The left side is $\gamma^{[\lambda\mu\nu]}$.
>
> **4. Right side.** Moving $\kappa$ to the last slot of $\varepsilon$ takes three neighbour swaps: $\varepsilon^{\kappa\lambda\mu\nu} = -\varepsilon^{\lambda\mu\nu\kappa}$. So $\gamma^{[\lambda\mu\nu]} = -i\varepsilon^{\kappa\lambda\mu\nu}\gamma_\kappa\gamma^5 = i\varepsilon^{\lambda\mu\nu\kappa}\gamma_\kappa\gamma^5$.
>
> **What the derivation shows**
> - The four antisymmetric products of three $\gamma$'s are the four $\gamma_\kappa\gamma^5$: nothing new beyond the axial-vector matrices.

^der-c5a-13-6

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-5|Theorem §C5a.13.5]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-8|Def. §CB.13.8]]

> [!theorem] Theorem §C5a.13.7: γ⁵ Dualizes σ^μν
> $$
> \gamma^5\sigma_{\mu\nu} = \frac i2\,\varepsilon_{\mu\nu\lambda\kappa}\,\sigma^{\lambda\kappa} ,
> $$
>
> for any normalization $\sigma^{\mu\nu} = c\,[\gamma^\mu, \gamma^\nu]$ (the identity is homogeneous; [[§C5a.6 The Dirac Conjugate and the Bilinears#^cau-c5a-6-1|§C5a.6, Caution: Three normalizations of σ^μν]]), with $\varepsilon^{0123} = +1$ ([[§C5a.13 Gamma-Matrix Technology#^cau-c5a-13-1|Caution: The sign of the ε trace across sources]]). $\gamma^5\sigma^{\mu\nu}$ is therefore not a new matrix.
>
> *Source: PHY 513, Problem Set 5, Problem 5(d), second identity (as the user wrote it, with $\sigma^{\mu\nu} = \frac1{4i}[\gamma^\mu, \gamma^\nu]$) · the user's PHY 513 notes, Ch. 9 §9.6 (Derivation "Proof of the properties of $\gamma^5$", "Duality")*

^thm-c5a-13-7

> [!derivation]- Derivation
> Write $\gamma^{[\mu\nu]} = \frac12[\gamma^\mu, \gamma^\nu]$; every normalization of $\sigma$ is a constant times it.
>
> **1. Both sides vanish for $\mu = \nu$.** Assume $\mu \ne \nu$.
>
> **2. Contract Theorem §C5a.13.6 with $\gamma_\lambda$.** Left: $\sum_\lambda\gamma_\lambda\gamma^{[\lambda\mu\nu]}$; the terms with $\lambda = \mu$ or $\nu$ vanish; for each of the two $\lambda$ distinct from $\mu, \nu$, $\gamma_\lambda\gamma^{[\lambda\mu\nu]} = \gamma_\lambda\gamma^\lambda\gamma^\mu\gamma^\nu = \gamma^\mu\gamma^\nu = \gamma^{[\mu\nu]}$ (no sum; distinct indices). The left side is $2\gamma^{[\mu\nu]}$.
>
> **3. Right side.** $i\varepsilon^{\lambda\mu\nu\kappa}\gamma_\lambda\gamma_\kappa\gamma^5 = i\varepsilon^{\mu\nu\lambda\kappa}\gamma_\lambda\gamma_\kappa\gamma^5$ (moving $\lambda$ past $\mu\nu$: two swaps). By antisymmetry of $\varepsilon$ in $\lambda\kappa$ (rename $\lambda \leftrightarrow \kappa$ and average), $\varepsilon^{\mu\nu\lambda\kappa}\gamma_\lambda\gamma_\kappa = \varepsilon^{\mu\nu\lambda\kappa}\gamma_{[\lambda\kappa]}$. So $2\gamma^{[\mu\nu]} = i\varepsilon^{\mu\nu\lambda\kappa}\gamma_{[\lambda\kappa]}\gamma^5$.
>
> **4. Move indices.** Both sides are tensors; lower $\mu\nu$ and raise $\lambda\kappa$ by contracting with $g_{\mu\alpha}g_{\nu\beta}$ and inserting $g^{\lambda\rho}g_{\rho\lambda'}$ pairs (the dummy pair $\lambda\kappa$ may be moved up and down together). The $\varepsilon$ with indices $\mu\nu$ down and $\lambda\kappa$ up is the same tensor with indices moved by $g$; with all four lowered, $\varepsilon_{0123} = g_{00}g_{11}g_{22}g_{33}\varepsilon^{0123} = -1$, consistently. Result: $\gamma_{[\mu\nu]} = \frac i2\varepsilon_{\mu\nu\lambda\kappa}\gamma^{[\lambda\kappa]}\gamma^5$.
>
> **5. Move $\gamma^5$ to the left.** $\gamma^5$ commutes with a product of two $\gamma$'s ($\gamma^5\gamma^\lambda\gamma^\kappa = (-1)^2\gamma^\lambda\gamma^\kappa\gamma^5$, [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]). Multiply on the left by $\gamma^5$ and use $(\gamma^5)^2 = \mathbb 1$: $\gamma^5\gamma_{[\mu\nu]} = \frac i2\varepsilon_{\mu\nu\lambda\kappa}\gamma^{[\lambda\kappa]}$.
>
> **6. Normalization.** Multiply both sides by the same constant $2c$: $\gamma^5\sigma_{\mu\nu} = \frac i2\varepsilon_{\mu\nu\lambda\kappa}\sigma^{\lambda\kappa}$ for $\sigma = c[\gamma, \gamma]$. (The user's write-up, with $\sigma = \frac1{4i}[\gamma, \gamma]$, runs steps 2–5 with $4i\sigma^{\mu\nu} = 2\gamma^{[\mu\nu]}$ in place of $\gamma^{[\mu\nu]}$.)
>
> **What the derivation shows**
> - $\gamma^5$ acts on the six $\sigma^{\mu\nu}$ as the Hodge dual: it exchanges the "electric" $\sigma^{0i}$ with the "magnetic" $\sigma^{jk}$, the matrix version of $\mathbf E \leftrightarrow \mathbf B$ duality ([[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-7|Theorem §C1a.5.7]]). Its eigenspaces $\gamma^5 = \mp1$ are the self-dual and anti-self-dual halves, $(1, 0)$ and $(0, 1)$: $\sigma^{\mu\nu}P_{L,R}$ is the tensor bilinear of a single chirality.

^der-c5a-13-7

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-6|Theorem §C5a.13.6]], [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]

## Reduction

> [!theorem] Theorem §C5a.13.8: Every Product of γ's Reduces to the Standard Basis
> For any indices, a product of Dirac matrices ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]) $\gamma^{\mu_1}\gamma^{\mu_2}\cdots\gamma^{\mu_n}$ is a linear combination, with coefficients built from $g^{\mu\nu}$ and $\varepsilon^{\mu\nu\rho\sigma}$, of the sixteen matrices
>
> $$
> \mathbb 1, \quad \gamma^\mu, \quad \sigma^{\mu\nu}\ (\mu < \nu), \quad \gamma^\mu\gamma^5, \quad \gamma^5 ,
> $$
>
> ($\sigma^{\mu\nu}$ of [[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-2|Def. §C5a.6.2]], $\gamma^5$ of [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]]), with only the terms of the parity of $n$ (even $n$: $\mathbb 1$, $\sigma^{\mu\nu}$, $\gamma^5$; odd $n$: $\gamma^\mu$, $\gamma^\mu\gamma^5$). The combination is unique.
>
> *Source: PHY 513, Problem Set 5, Problem 5 (closing paragraph of the problem statement) · the user's PHY 513 notes, Ch. 9 §9.6 (Principle "Reducing any product of $\gamma$'s") · PS §3.4, p. 49*

^thm-c5a-13-8

> [!derivation]- Derivation
> **1. One component at a time.** Fix numerical values of $\mu_1, \dots, \mu_n \in \{0, 1, 2, 3\}$. If some value occurs twice, anticommute one copy next to the other (each passage over a $\gamma$ with a different index costs $-1$; passing an equal one is not needed, take the nearest copy) and replace the pair by $\gamma^\alpha\gamma^\alpha = g^{\alpha\alpha} = \pm1$. Repeat. The result is $\pm\gamma^{\alpha_1}\cdots\gamma^{\alpha_k}$ with distinct $\alpha$'s, the values occurring an odd number of times; $k \le 4$ and $k \equiv n \pmod 2$ (each step removes two factors).
>
> **2. Distinct products are basis elements.** Order the $\alpha$'s increasingly (anticommuting, signs only). For $k = 0$: $\mathbb 1$. $k = 1$: $\gamma^\alpha$. $k = 2$: $\gamma^\alpha\gamma^\beta = \gamma^{[\alpha\beta]} = -i\sigma^{\alpha\beta}$ ($\alpha \ne \beta$; Def. §CB.13.8). $k = 3$: $\gamma^{[\alpha\beta\gamma]} = i\varepsilon^{\alpha\beta\gamma\kappa}\gamma_\kappa\gamma^5$ (Theorem §C5a.13.6), a single term. $k = 4$: $\gamma^0\gamma^1\gamma^2\gamma^3 = -i\gamma^5$.
>
> **3. Covariant form.** Steps 1–2 hold for every choice of index values, so the tensor $\gamma^{\mu_1}\cdots\gamma^{\mu_n}$ equals a sum of antisymmetrized products times products of $g$'s; the user's procedure does this covariantly: split each adjacent pair into its symmetric part, $g^{\mu\nu}\mathbb 1$ by the Clifford algebra, and its antisymmetric part, and repeat until every term is fully antisymmetric or a multiple of $\mathbb 1$. For three factors the result is $\gamma^\lambda\gamma^\mu\gamma^\nu = \gamma^{[\lambda\mu\nu]} + g^{\lambda\mu}\gamma^\nu - g^{\lambda\nu}\gamma^\mu + g^{\mu\nu}\gamma^\lambda$ (case check in [[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^der-c5a-9-9|Derivation §C5a.9.9]], step 1). Antisymmetrized products of five or more vanish; those of four and three are $\gamma^5$ and $\gamma_\kappa\gamma^5$ (Theorems §C5a.13.5–§C5a.13.6); $\gamma^5\sigma^{\mu\nu}$ is a combination of $\sigma$'s (Theorem §C5a.13.7).
>
> **4. Uniqueness.** The sixteen matrices are linearly independent ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]]; the standard ones differ from the products $\gamma^I$ by nonzero factors $\pm1, \pm i$), so the coefficients are unique, and can be read off with traces ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]], by-product).
>
> **What the derivation shows**
> - "Nothing beyond the sixteen is ever needed": the classification of bilinears ([[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-3|Def. §C5a.6.3]]) is complete.
> - ⚑ By-product: the parity of the number of $\gamma$'s is preserved by every step, which is why odd products are traceless and why $\gamma^5$ (even) commutes with $\sigma^{\mu\nu}$ and anticommutes with $\gamma^\mu$.

^der-c5a-13-8

*Uses:* [[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]], [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-5|Theorem §C5a.13.5]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-6|Theorem §C5a.13.6]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-7|Theorem §C5a.13.7]]

## The Gordon identity

> [!theorem] Theorem §C5a.13.9: The Gordon Identity
> Let $p^2 = p'^2 = m^2 > 0$, $q = p' - p$, and let $u(p)$, $u(p')$ be positive-frequency spinors ([[§C5a.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^def-c5a-10-1|Def. §C5a.10.1]]), $\bar u = u^\dagger\gamma^0$ ([[§C5a.2 The Dirac Form#^def-c5a-2-2|Def. §C5a.2.2]]), $(\slashed{p} - m)u(p) = 0$ and $(\slashed{p}' - m)u(p') = 0$ ([[§C5a.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c5a-10-1|Theorem §C5a.10.1]]). Then
>
> $$
> \bar u(p')\gamma^\mu u(p) = \bar u(p')\Bigl[\frac{p^\mu + p'^\mu}{2m} + \frac{i\sigma^{\mu\nu}q_\nu}{2m}\Bigr]u(p), \qquad \sigma^{\mu\nu} = \frac i2[\gamma^\mu, \gamma^\nu] .
> $$
>
> Here $\sigma^{\mu\nu}$ is Peskin–Schroeder's ([[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-2|Def. §C5a.6.2]]); with another normalization the coefficient of the second term changes ([[§C5a.6 The Dirac Conjugate and the Bilinears#^cau-c5a-6-1|§C5a.6, Caution: Three normalizations of σ^μν]]). It is not a matrix identity: it holds only between on-shell spinors.
>
> *Model:* [[§C5a.7 The Dirac Equation and Its Lagrangian#^mod-c5a-7-3|Model §C5a.7.3]]; *applies:* c-number positive-frequency spinors, both on shell, $m > 0$, exact; not a matrix identity.
>
> *Source: PHY 513, Problem Set 5, Problem 3 (as the user wrote it; based on PS Problem 3.2) · the user's PHY 513 notes, Ch. 9 §9.6 (Principle "The Gordon identity", eq. (gordon))*

^thm-c5a-13-9

> [!derivation]- Derivation (the user's notes: split γ^μ in half)
> **1. The Dirac equation from both sides.** $\slashed{p}\,u(p) = m\,u(p)$ by hypothesis. For $u(p')$: take the adjoint of $(\slashed{p}' - m)u(p') = 0$ with $p'_\mu$ real, $u^\dagger(p')(\gamma^{\mu\dagger}p'_\mu - m) = 0$; insert $\gamma^0\gamma^0 = \mathbb 1$ on the left of the bracket and multiply by $\gamma^0$ on the right: $\bar u(p')(\gamma^0\gamma^{\mu\dagger}\gamma^0p'_\mu - m) = 0$, and $\gamma^0\gamma^{\mu\dagger}\gamma^0 = \gamma^\mu$ ([[§C5a.2 The Dirac Form#^thm-c5a-2-1|Theorem §C5a.2.1]]): $\bar u(p')\slashed{p}' = m\,\bar u(p')$ (the home of this conjugate equation: [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]], 2, this step being its [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^der-c5a-11-2b|second route]]). Each acts only when the slashed momentum stands next to its own spinor.
>
> **2. Split $\gamma^\mu$ in half.** Using step 1 once on each side (with $m \ne 0$):
>
> $$
> \bar u(p')\gamma^\mu u(p) = \tfrac12\bar u(p')\gamma^\mu\tfrac{\slashed{p}}{m}u(p) + \tfrac12\bar u(p')\tfrac{\slashed{p}'}{m}\gamma^\mu u(p) = \frac1{2m}\bar u(p')\bigl(\gamma^\mu\slashed{p} + \slashed{p}'\gamma^\mu\bigr)u(p) .
> $$
>
> **3. Symmetric and antisymmetric parts.** $\gamma^\mu\gamma^\nu = g^{\mu\nu} - i\sigma^{\mu\nu}$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], step 4). Contracting with $p_\nu$: $\gamma^\mu\slashed{p} = p^\mu - i\sigma^{\mu\nu}p_\nu$. For the other order, $\slashed{p}'\gamma^\mu = p'_\nu\gamma^\nu\gamma^\mu = p'^\mu - i\sigma^{\nu\mu}p'_\nu = p'^\mu + i\sigma^{\mu\nu}p'_\nu$ ($\sigma$ antisymmetric).
>
> **4. Add.** $\gamma^\mu\slashed{p} + \slashed{p}'\gamma^\mu = p^\mu + p'^\mu + i\sigma^{\mu\nu}(p' - p)_\nu$. Insert into step 2.
>
> **What the derivation shows**
> - Only the two on-shell conditions and the Clifford algebra are used; $p^2 = m^2$ enters through the existence of $u$.
> - ⚑ By-product: the identity requires $m \ne 0$; for massless spinors the vector current cannot be split this way.

^der-c5a-13-9

*Uses:* [[§C5a.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c5a-10-1|Theorem §C5a.10.1]], [[§C5a.2 The Dirac Form#^thm-c5a-2-1|Theorem §C5a.2.1]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]]

> [!derivation]- Derivation (second route: Problem Set 5, Problem 3, as the user wrote it)
> **1. Expand the right side.** With $\sigma^{\mu\nu} = \frac i2[\gamma^\mu, \gamma^\nu]$ and $q = p' - p$, $i\sigma^{\mu\nu}q_\nu = i\cdot\frac i2(\gamma^\mu\gamma^\nu - \gamma^\nu\gamma^\mu)(p' - p)_\nu = -\frac12(\gamma^\mu\slashed{p}' - \slashed{p}'\gamma^\mu - \gamma^\mu\slashed{p} + \slashed{p}\gamma^\mu)$. So the bracket is $\frac1{2m}\bigl[p^\mu + p'^\mu - \frac12(\gamma^\mu\slashed{p}' - \slashed{p}'\gamma^\mu - \gamma^\mu\slashed{p} + \slashed{p}\gamma^\mu)\bigr]$.
>
> **2. Move $\slashed{p}'$ to the left and $\slashed{p}$ to the right**, where the Dirac equations act:
>
> $$
> \gamma^\mu\slashed{p}' - \slashed{p}'\gamma^\mu = (2p'^\mu - \slashed{p}'\gamma^\mu) - \slashed{p}'\gamma^\mu = 2p'^\mu - 2\slashed{p}'\gamma^\mu, \qquad -\gamma^\mu\slashed{p} + \slashed{p}\gamma^\mu = -\gamma^\mu\slashed{p} + (2p^\mu - \gamma^\mu\slashed{p}) = 2p^\mu - 2\gamma^\mu\slashed{p} .
> $$
>
> **3. Collect.** The bracket becomes $\frac1{2m}\bigl[p^\mu + p'^\mu - p'^\mu + \slashed{p}'\gamma^\mu - p^\mu + \gamma^\mu\slashed{p}\bigr] = \frac1{2m}(\slashed{p}'\gamma^\mu + \gamma^\mu\slashed{p})$: the $p^\mu + p'^\mu$ cancel.
>
> **4. The Dirac equation in momentum space.** The plane wave $\psi = u(p)e^{-ip\cdot x}$ obeys $(i\gamma^\mu\partial_\mu - m)\psi = 0$; $i\gamma^\mu\partial_\mu\psi = i\gamma^\mu(-ip_\mu)u\,e^{-ip\cdot x} = \slashed{p}\,u\,e^{-ip\cdot x}$, so $\slashed{p}\,u(p) = mu(p)$; at $p'$, its adjoint as in step 1 of the first route gives $\bar u(p')\slashed{p}' = m\bar u(p')$.
>
> **5. Conclude.** $\bar u(p')\bigl[\frac{\slashed{p}'}{2m}\gamma^\mu + \gamma^\mu\frac{\slashed{p}}{2m}\bigr]u(p) = \frac12\bar u(p')\gamma^\mu u(p) + \frac12\bar u(p')\gamma^\mu u(p) = \bar u(p')\gamma^\mu u(p)$.
>
> **What the derivation shows**
> - The same two ingredients as the first route, run from the right side to the left.

^der-c5a-13-9b

*Uses:* [[§C5a.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c5a-10-1|Theorem §C5a.10.1]], [[§C5a.2 The Dirac Form#^thm-c5a-2-1|Theorem §C5a.2.1]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], [[§C5a.7 The Dirac Equation and Its Lagrangian#^thm-c5a-7-6|Theorem §C5a.7.6]]

> [!remark] Remark: What the Gordon identity says
> The left side is the matrix element of the Dirac current $\bar\psi\gamma^\mu\psi$ ([[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-3|Theorem §C5a.9.3]]), the current a photon couples to. The identity splits it in two. The term $(p + p')^\mu/2m$ has the momentum structure of the current of a charged scalar, $i(\phi^*\partial^\mu\phi - \phi\partial^\mu\phi^*)$ ([[§C1b.6 Conserved Charges and Internal Symmetries#^thm-c1b-6-3|Theorem §C1b.6.3]], sign aside): pure convection. The term with $\sigma^{\mu\nu}q_\nu$ involves the spin ($\sigma^{ij} = 2S^{ij}$, twice the spin operator); coupled to $q_\nu A_\mu$, i.e. to $F_{\mu\nu}$, it is a magnetic-moment interaction $\propto\sigma^{\mu\nu}F_{\mu\nu}$, and its size relative to convection is what gives the Dirac electron $g = 2$ — the field-theoretic form of [[§C13.2★ The Dirac Equation#^thm-c13-2-5|QM Theorem §C13.2.5]]. With interactions the vertex becomes $\gamma^\mu F_1(q^2) + \frac{i\sigma^{\mu\nu}q_\nu}{2m}F_2(q^2)$, and the Gordon identity identifies $F_2(0)$ as the anomalous magnetic moment (PS §6.2; in QFT C12, Lecture 26: the vertex correction and its form factors, [[§C12.2 Loop Diagrams and Divergences#^def-c12-2-7|Def. §C12.2.7]], and the Pauli term, [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-6|Theorem §C12.2.6]], whose derivation uses this identity).
>
> *Source: the user's PHY 513 notes, Ch. 9 §9.6 (paragraph "What the Gordon identity says")*

^rem-c5a-13-4

> [!remark]- ★ Remark: The simplest Fierz identity
> Products of two bilinears can be rearranged by **Fierz identities**. The simplest rests on the $2\times2$ identity
>
> $$
> (\sigma^\mu)_{\alpha\beta}(\sigma_\mu)_{\gamma\delta} = 2\,\varepsilon_{\alpha\gamma}\varepsilon_{\beta\delta}
> $$
>
> (and the same for $\bar\sigma^\mu$; PS (3.77)). *Check.* $\{\mathbb 1, \sigma^i\}$ is a basis of $2\times2$ matrices orthogonal under $\operatorname{tr}(AB)$ with norm $2$, so for every $M$, $M = \frac12\operatorname{tr}(M)\mathbb 1 + \frac12\sum_i\operatorname{tr}(M\sigma^i)\sigma^i$; taking $M$ to be the matrix unit $E_{\delta\gamma}$ gives the completeness relation $\sum_i(\sigma^i)_{\alpha\beta}(\sigma^i)_{\gamma\delta} = 2\delta_{\alpha\delta}\delta_{\gamma\beta} - \delta_{\alpha\beta}\delta_{\gamma\delta}$. With $\sigma_\mu = (\mathbb 1, -\boldsymbol\sigma)$, the left side is $\delta_{\alpha\beta}\delta_{\gamma\delta} - \sum_i(\sigma^i)_{\alpha\beta}(\sigma^i)_{\gamma\delta} = 2(\delta_{\alpha\beta}\delta_{\gamma\delta} - \delta_{\alpha\delta}\delta_{\gamma\beta})$, and in two dimensions $\varepsilon_{\alpha\gamma}\varepsilon_{\beta\delta} = \delta_{\alpha\beta}\delta_{\gamma\delta} - \delta_{\alpha\delta}\delta_{\gamma\beta}$ (check the four index patterns; the sign convention of $\varepsilon$ cancels in the product). Sandwiched between commuting right-handed spinors it gives $(\bar u_{1R}\sigma^\mu u_{2R})(\bar u_{3R}\sigma_\mu u_{4R}) = -(\bar u_{1R}\sigma^\mu u_{4R})(\bar u_{3R}\sigma_\mu u_{2R})$ (PS (3.78)), antisymmetric under $2 \leftrightarrow 4$ because $\varepsilon_{\beta\delta}$ is; for anticommuting fields the reordering adds a sign. General four-component Fierz identities: PS Problem 3.6 (not used in the course).
>
> *Source: PS §3.4, pp. 51–52, eqs. (3.77)–(3.82)*

^rem-c5a-13-5

> [!abstract]- Mathematical background
> Proved in CB; each line says what the physics above relies on.
>
> The toolkit starts from the Clifford relation and its first consequences, the antisymmetrized products and the sixteen products as a basis:
> - [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-11|Def. §CB.12.11]] — Dirac matrices ([[§C5a.1 Spinor Space and the Clifford Action#^def-c5a-1-2|Def. §C5a.1.2]]).
> - [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-12|Theorem §CB.12.12]] with [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^der-cb-12-12|Derivation]] — squares, anticommutation, $\slashed a\slashed a = a^2$ ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-1|Theorem §C5a.1.1]]).
> - [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-8|Def. §CB.13.8]] — antisymmetrized products $\gamma^{[\mu_1\cdots\mu_k]}$.
> - [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-9|Theorem §CB.13.9]] with [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^der-cb-13-9|Derivation]] — the sixteen products are a basis, traceless ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]]; Theorem §C5a.13.8).
>
> Traces are basis-independent because any two sets of Dirac matrices are related by a change of basis; the traces with $\gamma^5$ use its properties:
> - [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-12|Theorem §CB.14.12]] with [[§CB.14 Complex Clifford Algebras and Clifford Modules#^der-cb-14-12|Derivation]] — Pauli's theorem ([[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-3|Theorem §C5a.1.3]]).
> - [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-14|Def. §CB.13.14]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-15|Theorem §CB.13.15]] with [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^der-cb-13-15|Derivation]] — $\gamma^5 = i\gamma^0\gamma^1\gamma^2\gamma^3$, $(\gamma^5)^2 = \mathbb 1$, $\{\gamma^5, \gamma^\mu\} = 0$, $\operatorname{tr}\gamma^5 = 0$ (Theorems §C5a.13.3–§C5a.13.4); physics form: [[§C5a.5 Chirality and Weyl Spinors#^thm-c5a-5-1|Theorem §C5a.5.1]].
>
> $\gamma^5$ is the volume element; Theorem §C5a.13.5 is its formula in the course's $\varepsilon$ convention:
> - [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-12|Def. §CB.13.12]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]] with [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^pf-cb-13-13|Proof]] — the volume element and its properties (it commutes with products of two $\gamma$'s, anticommutes with one).
> - [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-2|Theorem §CB.19.2]] with [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^pf-cb-19-2|Proof]] — $\gamma^5$ is the complex volume element of the Dirac module (of the opposite orientation).

> [!remark]- Connections
> - The trace is the inner product that makes the sixteen $\Gamma$'s an orthogonal basis; the same idea expands any $2\times2$ matrix in Pauli matrices (the Fierz check above) and underlies the basis theorem — [[§C5a.1 Spinor Space and the Clifford Action#^thm-c5a-1-4|Theorem §C5a.1.4]] (proof: [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-9|Theorem §CB.13.9]]), [[§B6.1 Spin One-Half and the Pauli Matrices#^thm-b6-1-4|QM Theorem §B6.1.4]].
> - Casimir's trick turns spin sums into traces: the spin sums of [[§C5a.12 Normalization and Spin Sums|§C5a.12]] are what the trace theorems are for; the Dirac propagator's numerator $\slashed{p} + m$ is the same spin sum, so loop traces use the same identities — [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]].
> - Lecture 19 uses the trace theorems for the first process of QED: the electron and muon traces of $e^+e^- \to \mu^+\mu^-$ and their contraction — [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-5|Theorem §C8a.7.5]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]]; the step in the procedure — [[P8 Unpolarized Cross Section from Diagrams#^p8-4|P8, step 4]].
> - The duality $\gamma^5\sigma_{\mu\nu} = \frac i2\varepsilon_{\mu\nu\lambda\kappa}\sigma^{\lambda\kappa}$ is the Hodge star of antisymmetric tensors in matrix form; its eigenspaces are the $(1, 0)$ and $(0, 1)$ halves, the same split as $\mathbf E \mp i\mathbf B$ — [[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-7|Theorem §C1a.5.7]], [[§C3.3 How Fields Transform under the Lorentz Group#^thm-c3-3-8|Theorem §C3.3.8]].
> - The Gordon split of the current into convection and spin magnetization is the relativistic version of the Pauli equation's $\frac{e}{2m}(\mathbf L + 2\mathbf S)\cdot\mathbf B$, with $g = 2$ — [[§C13.2★ The Dirac Equation#^thm-c13-2-5|QM Theorem §C13.2.5]], [[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-8|Theorem §C5a.9.8]].
> - $\gamma_\mu\gamma^\mu = d$ makes the contraction identities dimension dependent, the starting point of $\gamma$ algebra in dimensional regularization — the second semester (planned; PHY 513 Lecture 17, slide 26).
> - The $\varepsilon$ in $\gamma^5$ and its traces is the same pseudotensor whose sign convention these notes share with Peskin–Schroeder and Yu, but not with every book (Bjorken–Drell) — [[§C1a.5 Vectors, Tensors and Index Notation#^cau-c1a-5-5|§C1a.5, Caution: The sign of ε⁰¹²³]], [[Larsen PHY 513]].
> - The Gordon identity at $p' = p$: the vector vertex between helicity spinors of equal momentum is $2p^\mu\delta_{\lambda\lambda'}$, which decides the largest helicity amplitudes of $e^-e^- \to e^-e^-$ near the forward and backward directions (Problem Set 11, Problem 2) — [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-2|Theorem §C8b.12.2]].
