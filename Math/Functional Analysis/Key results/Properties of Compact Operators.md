---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 52.5", "compact operators form a closed ideal", "limits of compact operators are compact", "Lax §21.1, Thm 1"]
tags: [functional-analysis, hub]
---
![[§52 Compact Operators#^prop-52-5]]

## Treated in
- [[§52 Compact Operators#^prop-52-5|Proposition §52.5: Properties of Compact Operators]], in [[§52 Compact Operators]]

## Its proof uses
- [[§30 Boundedness and Continuity#^def-30-2|Definition §30.2: Bounded Linear Map]]
- [[§30 Boundedness and Continuity#^def-30-3|Definition §30.3: Operator Norm]]
- [[§52 Compact Operators#^prop-52-1|Proposition §52.1: Criteria for Precompactness]]
- [[§52 Compact Operators#^lem-52-2|Lemma §52.2: Precompact Sets are Bounded]]
- [[§52 Compact Operators#^prop-52-4|Proposition §52.4: Compactness through the Image of the Unit Ball]]

## Used in (Functional Analysis)
- [[§52 Compact Operators#^cor-52-7|Corollary §52.7: Limits of Operators of Finite Rank are Compact]]
- [[§52 Compact Operators#^cor-52-8|Corollary §52.8: A Compact Operator on an Infinite-Dimensional Space Has No Bounded Inverse]]
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|Proposition §53.3: Compact Operators Turn Weak Convergence into Strong Convergence]]
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-6|Proposition §53.6: An Interpolation Inequality for a Compact Embedding]]
- [[§57 The Fredholm Alternative#^lem-57-6|Lemma §57.6: If I − K is One-to-One, it is Onto]]
- [[§57 The Fredholm Alternative#^lem-57-11|Lemma §57.11: The Codimension of the Range is at Most the Dimension of the Null Space]]
- [[§58 The Spectrum of a Compact Operator#^thm-58-2|Theorem §58.2: The Riesz–Schauder Theorem]]

## Connections
- **What it says.** A compact operator ([[§52 Compact Operators#^def-52-2|Def. §52.2]]) is bounded; compact operators form a linear subspace of $\mathcal{L}(X, Y)$ that is closed in the operator norm; a product of a compact operator with a bounded one, on either side, is compact.
- **How.** Bounded: precompact sets are bounded ([[§52 Compact Operators#^lem-52-2|Lem. §52.2]]). Closed: an $\frac{\varepsilon}{2}$-net for $A_k(B(0,1))$ is an $\varepsilon$-net for $A(B(0,1))$ once $\|A_k - A\| < \frac{\varepsilon}{2}$ ([[Functional Analysis Problem-Solving Techniques#^rem-t39|T39]]), using the criteria of [[§52 Compact Operators#^prop-52-1|Prop. §52.1]].
- **Used for.** Limits of operators of finite rank are compact ([[§52 Compact Operators#^cor-52-7|Cor. §52.7]]), e.g. diagonal operators with entries tending to $0$ ([[§52 Compact Operators#^ex-52-3|Ex. §52.3]]).
- **Consequence.** The compact operators on $X$ are a closed two-sided ideal of $\mathcal{L}(X, X)$; on an infinite-dimensional space a compact operator is never invertible, because the identity is not compact ([[§52 Compact Operators#^ex-52-2|Ex. §52.2]], [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]).
- **In Lax.** §21.1, Thm 1 (i)–(v).
