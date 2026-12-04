---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 52.5", "the transpose of a compact operator is compact", "A compact iff A' compact", "Lax §21.2, Thm 7"]
tags: [functional-analysis, hub]
---
![[§52 Schauder's Theorem#^thm-52-5]]

## Treated in
- [[§52 Schauder's Theorem#^thm-52-5|Theorem §52.5: Schauder's Theorem]], in [[§52 Schauder's Theorem]]

## Its proof uses
- [[§30 Boundedness and Continuity#^prop-30-1|Proposition §30.1: The Operator Norm]]
- [[§31 Dual Spaces#^cor-31-1|Corollary §31.1: The Dual is Always a Banach Space]]
- [[§46 The Transpose#^def-46-1|Definition §46.1: Transpose]]
- [[§46 The Transpose#^prop-46-4|Proposition §46.4: Properties of the Transpose]]
- [[§51 Compact Operators#^prop-51-1|Proposition §51.1: Criteria for Precompactness]]
- [[§51 Compact Operators#^def-51-2|Definition §51.2: Compact Operator]]
- [[§51 Compact Operators#^lem-51-2|Lemma §51.2: Precompact Sets are Bounded]]
- [[§51 Compact Operators#^prop-51-4|Proposition §51.4: Compactness through the Image of the Unit Ball]]
- [[§52 Schauder's Theorem#^thm-52-1|Theorem §52.1: Arzelà–Ascoli Theorem on a Compact Metric Space]]
- [[§52 Schauder's Theorem#^lem-52-2|Lemma §52.2: The Canonical Image of a Banach Space is Closed]]
- [[§52 Schauder's Theorem#^prop-52-3|Proposition §52.3: The Second Transpose Extends the Operator]]
- [[§52 Schauder's Theorem#^lem-52-4|Lemma §52.4: Restriction of a Compact Operator]]

## Used in (Functional Analysis)
- (not cited later in the course)

## Connections
- **What it says.** For Banach spaces $X, Y$ and $A \in \mathcal{L}(X, Y)$: $A$ is compact ([[§51 Compact Operators#^def-51-2|Def. §51.2]]) if and only if its transpose $A' : Y' \to X'$ ([[§46 The Transpose#^def-46-1|Def. §46.1]]) is compact.
- **How.** ($\Rightarrow$) $\|A'\ell_n - A'\ell_m\|$ is the supremum of $|\ell_n - \ell_m|$ over $A(\overline{B(0,1)})$; on its compact closure the $\ell_n$ are uniformly bounded and $1$-Lipschitz, so [[§52 Schauder's Theorem#^thm-52-1|Arzelà–Ascoli]] gives a uniformly convergent subsequence ([[Functional Analysis Problem-Solving Techniques#^rem-t40|T40]]). ($\Leftarrow$) $A''$ is compact by the first half, extends $A$ ([[§52 Schauder's Theorem#^prop-52-3|Prop. §52.3]]), and its restriction to the closed subspace $i(X)$ is compact ([[Functional Analysis Problem-Solving Techniques#^rem-t41|T41]]).
- **Compare.** For operators of finite rank the statement is linear algebra: $\dim R(A') \le \dim R(A)$ ([[§52 Schauder's Theorem#^ex-52-1|Ex. §52.1]]). The same trip through $M''$ proves that $M$ is invertible when $M'$ is ([[§54 The Spectrum of the Transpose#^prop-54-2|Prop. §54.2]]).
- **In Lax.** §21.2, Thm 7, with the same proof; the restriction step is §21.1, Thm 2(i).
