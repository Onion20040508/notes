---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 51.12", "completely continuous", "weak to strong", "Lax §21.2, Thm 9"]
tags: [functional-analysis, hub]
---
![[§51 Compact Operators#^prop-51-12]]

## Treated in
- [[§51 Compact Operators#^prop-51-12|Proposition §51.12: Compact Operators Turn Weak Convergence into Strong Convergence]], in [[§51 Compact Operators]]

## Its proof uses
- [[§43 Weak and Weak-Star Convergence#^prop-43-1|Proposition §43.1: Basic Properties of Weak Limits]]
- [[§43 Weak and Weak-Star Convergence#^thm-43-6|Theorem §43.6: The Norm of a Weak Limit]]
- [[§51 Compact Operators#^prop-51-4|Proposition §51.4: Compactness through the Image of the Unit Ball]]
- [[§51 Compact Operators#^prop-51-5|Proposition §51.5: Properties of Compact Operators]]
- [[§51 Compact Operators#^lem-51-11|Lemma §51.11: Bounded Operators Preserve Weak Convergence]]

## Used in (Functional Analysis)
- [[§51 Compact Operators#^cor-51-15|Corollary §51.15: Diagonal Entries of a Compact Operator Tend to 0]]

## Connections
- **What it says.** If $A$ is compact and $x_n \rightharpoonup x_0$, then $A x_n \to A x_0$ in norm.
- **How.** A bounded operator already gives $A x_n \rightharpoonup A x_0$ ([[§51 Compact Operators#^lem-51-11|Lem. §51.11]], through the transpose). Weakly convergent sequences are bounded ([[§43 Weak and Weak-Star Convergence#^thm-43-6|Thm. §43.6]]), so every subsequence of $\{A x_n\}$ has a norm-convergent subsequence, and its limit must be the weak limit $A x_0$ ([[Functional Analysis Problem-Solving Techniques#^rem-t38|T38]]).
- **Converse.** True when $X$ is reflexive, by [[Eberlein's Theorem]] ([[§51 Compact Operators#^prop-51-13|Prop. §51.13]]).
- **Used as a test.** To show an operator is not compact, find a weakly convergent sequence whose images do not converge in norm: the identity and the shifts on $\ell^2$ with $e_n \rightharpoonup 0$ ([[§51 Compact Operators#^ex-51-6|Ex. §51.6]]).
- **In Lax.** §21.2, Thm 9; the proof is his Exercise 10.
