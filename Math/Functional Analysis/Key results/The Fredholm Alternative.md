---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 57.13", "Fredholm alternative", "I - K one-to-one if and only if onto", "Lax §21.2, Thm 8"]
tags: [functional-analysis, hub]
---
![[§57 The Fredholm Alternative#^thm-57-13]]

## Treated in
- [[§57 The Fredholm Alternative#^thm-57-13|Theorem §57.13: The Fredholm Alternative]], in [[§57 The Fredholm Alternative]]

## Its proof uses
- [[§47 The Transpose#^thm-47-9|Theorem §47.9: Null Spaces and Ranges of M and M']]
- [[§47 The Transpose#^cor-47-10|Corollary §47.10: The Closure of the Range]]
- [[§57 The Fredholm Alternative#^lem-57-2|Lemma §57.2: The Null Space of I − K is Finite-Dimensional]]
- [[§57 The Fredholm Alternative#^lem-57-5|Lemma §57.5: The Range of I − K is Closed]]
- [[§57 The Fredholm Alternative#^lem-57-6|Lemma §57.6: If I − K is One-to-One, it is Onto]]
- [[§57 The Fredholm Alternative#^lem-57-10|Lemma §57.10: The Codimension of the Range is the Dimension of N(T')]]
- [[§57 The Fredholm Alternative#^lem-57-11|Lemma §57.11: The Codimension of the Range is at Most the Dimension of the Null Space]]
- [[§57 The Fredholm Alternative#^lem-57-12|Lemma §57.12: The Null Space of T is No Larger than that of T']]

## Used in (Functional Analysis)
- [[§57 The Fredholm Alternative#^cor-57-14|Corollary §57.14: Either Unique Solvability or Finitely Many Conditions]]
- [[§58 The Spectrum of a Compact Operator#^thm-58-2|Theorem §58.2: The Riesz–Schauder Theorem]]
- [[§58 The Spectrum of a Compact Operator#^cor-58-3|Corollary §58.3: Solvability of λ x − Kx = y for λ ≠ 0]]

## Connections
- **What it says.** For $K$ compact on a Banach space the equation $x - Kx = y$ is solved like a square system of linear equations. Either it has exactly one solution for every $y$, or $x - Kx = 0$ has nonzero solutions; then the two null spaces $N(T)$, $N(T')$ of $T = I - K$ have the same finite dimension $n$, and $y$ has to satisfy the $n$ conditions $\ell_i(y) = 0$, $\ell_i$ a basis of $N(T')$ ([[§57 The Fredholm Alternative#^cor-57-14|Cor. §57.14]]).
- **How.** Compactness gives $\dim N(T) < \infty$, a lower bound for $T$ modulo $N(T)$, and from it a closed range. One-to-one implies onto by [[Riesz's Lemma]] along the ranges of $T^n$ ([[Functional Analysis Problem-Solving Techniques#^rem-t43|T43]]). For the dimensions, $\operatorname{codim} R(T) = \dim N(T')$ by [[Schauder's Theorem]] and the duality of the quotient; $\operatorname{codim} R(T) \le \dim N(T)$ by adding an operator of finite rank ([[Functional Analysis Problem-Solving Techniques#^rem-t44|T44]]); and $\dim N(T) \le \dim N(T')$ through $T''$ ([[Functional Analysis Problem-Solving Techniques#^rem-t41|T41]]).
- **Compare.** For square matrices this is linear algebra ([[§57 The Fredholm Alternative#^prop-57-1|Prop. §57.1]], [[Injectivity is equivalent to surjectivity (if dim V = dim W ＜ ∞)]]). It fails for bounded operators in general: the right shift is one-to-one and not onto ([[§57 The Fredholm Alternative#^ex-57-1|Ex. §57.1]]). For boundary value problems the same alternative is [[§7★ Green's Functions#^thm-7-3|Thm. §7.3 in Ordinary Differential Equations]].
- **In Lax.** §21.2, Thm 8, deduced from the index $\dim N_T - \operatorname{codim} R_T = 0$ (§21.1, Thm 5), which Lax proves with the null spaces of the powers of $T$.
