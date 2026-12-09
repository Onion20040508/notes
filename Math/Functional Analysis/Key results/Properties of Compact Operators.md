---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 51.5", "compact operators form a closed ideal", "limits of compact operators are compact", "Lax §21.1, Thm 1"]
tags: [functional-analysis, hub]
---
![[§51 Compact Operators#^prop-51-5]]

## Treated in
- [[§51 Compact Operators#^prop-51-5|Proposition §51.5: Properties of Compact Operators]], in [[§51 Compact Operators]]

## Its proof uses
- [[§30 Boundedness and Continuity#^def-30-2|Definition §30.2: Bounded Linear Map]]
- [[§30 Boundedness and Continuity#^def-30-3|Definition §30.3: Operator Norm]]
- [[§51 Compact Operators#^prop-51-1|Proposition §51.1: Criteria for Precompactness]]
- [[§51 Compact Operators#^lem-51-2|Lemma §51.2: Precompact Sets are Bounded]]
- [[§51 Compact Operators#^prop-51-4|Proposition §51.4: Compactness through the Image of the Unit Ball]]

## Used in (Functional Analysis)
- [[§51 Compact Operators#^cor-51-7|Corollary §51.7: Limits of Operators of Finite Rank are Compact]]
- [[§51 Compact Operators#^cor-51-8|Corollary §51.8: A Compact Operator on an Infinite-Dimensional Space Has No Bounded Inverse]]
- [[§51 Compact Operators#^prop-51-12|Proposition §51.12: Compact Operators Turn Weak Convergence into Strong Convergence]]
- [[§51 Compact Operators#^prop-51-16|Proposition §51.16: An Interpolation Inequality for a Compact Embedding]]

## Connections
- **What it says.** A compact operator ([[§51 Compact Operators#^def-51-2|Def. §51.2]]) is bounded; compact operators form a linear subspace of $\mathcal{L}(X, Y)$ that is closed in the operator norm; a product of a compact operator with a bounded one, on either side, is compact.
- **How.** Bounded: precompact sets are bounded ([[§51 Compact Operators#^lem-51-2|Lem. §51.2]]). Closed: an $\frac{\varepsilon}{2}$-net for $A_k(B(0,1))$ is an $\varepsilon$-net for $A(B(0,1))$ once $\|A_k - A\| < \frac{\varepsilon}{2}$ ([[Functional Analysis Problem-Solving Techniques#^rem-t39|T39]]), using the criteria of [[§51 Compact Operators#^prop-51-1|Prop. §51.1]].
- **Used for.** Limits of operators of finite rank are compact ([[§51 Compact Operators#^cor-51-7|Cor. §51.7]]), e.g. diagonal operators with entries tending to $0$ ([[§51 Compact Operators#^ex-51-3|Ex. §51.3]]).
- **Consequence.** The compact operators on $X$ are a closed two-sided ideal of $\mathcal{L}(X, X)$; on an infinite-dimensional space a compact operator is never invertible, because the identity is not compact ([[§51 Compact Operators#^ex-51-2|Ex. §51.2]], [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]).
- **In Lax.** §21.1, Thm 1 (i)–(v).
