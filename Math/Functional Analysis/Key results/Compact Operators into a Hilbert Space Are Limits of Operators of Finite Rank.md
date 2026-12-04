---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 53.2", "finite-rank approximation", "approximation property"]
tags: [functional-analysis, hub]
---
![[§53 Approximation by Operators of Finite Rank#^thm-53-2]]

## Treated in
- [[§53 Approximation by Operators of Finite Rank#^thm-53-2|Theorem §53.2: Compact Operators into a Hilbert Space are Limits of Operators of Finite Rank]], in [[§53 Approximation by Operators of Finite Rank]]

## Its proof uses
- [[§14 New Normed Spaces from Old#^cor-14-6|Corollary §14.6: Finite-Dimensional Subspaces are Closed]]
- [[§25 Projection and Orthogonal Decomposition#^thm-25-4|Theorem §25.4: Orthogonal Decomposition]]
- [[§51 Compact Operators#^prop-51-1|Proposition §51.1: Criteria for Precompactness]]
- [[§51 Compact Operators#^prop-51-4|Proposition §51.4: Compactness through the Image of the Unit Ball]]
- [[§51 Compact Operators#^cor-51-7|Corollary §51.7: Limits of Operators of Finite Rank are Compact]]
- [[§53 Approximation by Operators of Finite Rank#^lem-53-1|Lemma §53.1: The Projection onto a Closed Subspace is Linear with Norm at Most 1]]

## Used in (Functional Analysis)
- (not cited later in the course)

## Connections
- **What it says.** If $H$ is a Hilbert space, every compact $A : X \to H$ is a limit in the operator norm of operators of finite rank, $\overline{\mathcal{F}(X, H)} = \mathcal{C}(X, H)$; the inclusion $\subset$ holds for every Banach space ([[§51 Compact Operators#^cor-51-7|Cor. §51.7]]).
- **How.** Cover $A(\overline{B(0,1)})$ by finitely many $\varepsilon$-balls ([[§51 Compact Operators#^prop-51-1|Prop. §51.1]]) and project orthogonally onto the span of the centres ([[§53 Approximation by Operators of Finite Rank#^lem-53-1|Lem. §53.1]], [[Orthogonal Decomposition Theorem]]); $\|P_\varepsilon A - A\| \le 2\varepsilon$ ([[Functional Analysis Problem-Solving Techniques#^rem-t42|T42]]).
- **Limits.** The projection of norm $\le 1$ is where the inner product is used ([[§53 Approximation by Operators of Finite Rank#^rem-53-1|remark in §53]]); in general Banach spaces the statement fails ([[§53 Approximation by Operators of Finite Rank#^thm-53-3|Thm. §53.3]], Enflo).
- **In Lax.** Not stated in Chapters 21–22.
