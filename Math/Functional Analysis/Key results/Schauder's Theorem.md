---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 54.4", "the transpose of a compact operator is compact", "A compact iff A' compact", "Lax §21.2, Thm 7"]
tags: [functional-analysis, hub]
---
![[§54 Schauder's Theorem#^thm-54-4]]

## Treated in
- [[§54 Schauder's Theorem#^thm-54-4|Theorem §54.4: Schauder's Theorem]], in [[§54 Schauder's Theorem]]

## Its proof uses
- [[§30 Boundedness and Continuity#^prop-30-1|Proposition §30.1: The Operator Norm]]
- [[§31 Dual Spaces#^cor-31-1|Corollary §31.1: The Dual is Always a Banach Space]]
- [[§37 Separable Duals and Reflexive Spaces#^lem-37-6|Lemma §37.6: The Canonical Image of a Banach Space is Closed]]
- [[§47 The Transpose#^def-47-1|Definition §47.1: Transpose]]
- [[§47 The Transpose#^prop-47-7|Proposition §47.7: Properties of the Transpose]]
- [[§52 Compact Operators#^prop-52-1|Proposition §52.1: Criteria for Precompactness]]
- [[§52 Compact Operators#^def-52-2|Definition §52.2: Compact Operator]]
- [[§52 Compact Operators#^lem-52-2|Lemma §52.2: Precompact Sets are Bounded]]
- [[§52 Compact Operators#^prop-52-4|Proposition §52.4: Compactness through the Image of the Unit Ball]]
- [[§54 Schauder's Theorem#^thm-54-1|Theorem §54.1: Arzelà–Ascoli Theorem on a Compact Metric Space]]
- [[§54 Schauder's Theorem#^prop-54-2|Proposition §54.2: The Second Transpose Extends the Operator]]
- [[§54 Schauder's Theorem#^lem-54-3|Lemma §54.3: Restriction of a Compact Operator]]

## Used in (Functional Analysis)
- [[§57 The Fredholm Alternative#^lem-57-10|Lemma §57.10: The Codimension of the Range is the Dimension of N(T')]]

## Connections
- **What it says.** For Banach spaces $X, Y$ and $A \in \mathcal{L}(X, Y)$: $A$ is compact ([[§52 Compact Operators#^def-52-2|Def. §52.2]]) if and only if its transpose $A' : Y' \to X'$ ([[§47 The Transpose#^def-47-1|Def. §47.1]]) is compact.
- **How.** ($\Rightarrow$) $\|A'\ell_n - A'\ell_m\|$ is the supremum of $|\ell_n - \ell_m|$ over $A(\overline{B(0,1)})$; on its compact closure the $\ell_n$ are uniformly bounded and $1$-Lipschitz, so [[§54 Schauder's Theorem#^thm-54-1|Arzelà–Ascoli]] gives a uniformly convergent subsequence ([[Functional Analysis Problem-Solving Techniques#^rem-t40|T40]]). ($\Leftarrow$) $A''$ is compact by the first half, extends $A$ ([[§54 Schauder's Theorem#^prop-54-2|Prop. §54.2]]), and its restriction to the closed subspace $i(X)$ is compact ([[Functional Analysis Problem-Solving Techniques#^rem-t41|T41]]).
- **Compare.** For operators of finite rank the statement is linear algebra: $\dim R(A') \le \dim R(A)$ ([[§54 Schauder's Theorem#^prop-54-5|Prop. §54.5]]). The same trip through $M''$ proves that $M$ is invertible when $M'$ is ([[§56 The Spectrum of the Transpose#^prop-56-2|Prop. §56.2]]).
- **In Lax.** §21.2, Thm 7, with the same proof; the restriction step is §21.1, Thm 2(i).
