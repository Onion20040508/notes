---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 53.3", "completely continuous", "weak to strong", "Lax §21.2, Thm 9"]
tags: [functional-analysis, hub]
---
![[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3]]

## Treated in
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|Proposition §53.3: Compact Operators Turn Weak Convergence into Strong Convergence]], in [[§53 Integral Operators, Weak Convergence and Compact Embeddings]]

## Its proof uses
- [[§43 Weak Convergence#^prop-43-1|Proposition §43.1: Basic Properties of Weak Limits]]
- [[§43 Weak Convergence#^thm-43-6|Theorem §43.6: The Norm of a Weak Limit]]
- [[§52 Compact Operators#^prop-52-4|Proposition §52.4: Compactness through the Image of the Unit Ball]]
- [[§52 Compact Operators#^prop-52-5|Proposition §52.5: Properties of Compact Operators]]
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^lem-53-2|Lemma §53.2: Bounded Operators Preserve Weak Convergence]]

## Used in (Functional Analysis)
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^cor-53-5|Corollary §53.5: Diagonal Entries of a Compact Operator Tend to 0]]

## Connections
- **What it says.** If $A$ is compact and $x_n \rightharpoonup x_0$, then $A x_n \to A x_0$ in norm.
- **How.** A bounded operator already gives $A x_n \rightharpoonup A x_0$ ([[§53 Integral Operators, Weak Convergence and Compact Embeddings#^lem-53-2|Lem. §53.2]], through the transpose). Weakly convergent sequences are bounded ([[§43 Weak Convergence#^thm-43-6|Thm. §43.6]]), so every subsequence of $\{A x_n\}$ has a norm-convergent subsequence, and its limit must be the weak limit $A x_0$ ([[Functional Analysis Problem-Solving Techniques#^rem-t38|T38]]).
- **Converse.** True when $X$ is reflexive, by [[Eberlein's Theorem]] ([[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-4|Prop. §53.4]]).
- **Used as a test.** To show an operator is not compact, find a weakly convergent sequence whose images do not converge in norm: the identity and the shifts on $\ell^2$ with $e_n \rightharpoonup 0$ ([[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-4|Ex. §53.4]]).
- **In Lax.** §21.2, Thm 9; the proof is his Exercise 10.
