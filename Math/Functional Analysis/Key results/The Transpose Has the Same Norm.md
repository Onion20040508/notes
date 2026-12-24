---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 47.7", "norm of the transpose", "Lax §15.1, Thm 5"]
tags: [functional-analysis, hub]
---
![[§47 The Transpose#^prop-47-7]]

## Treated in
- [[§47 The Transpose#^prop-47-7|Proposition §47.7: Properties of the Transpose]], in [[§47 The Transpose]]

## Its proof uses
- [[§30 Boundedness and Continuity#^prop-30-1|Proposition §30.1: The Operator Norm]]
- [[§36 Duality in Normed Spaces#^thm-36-2|Theorem §36.2: The Norm as a Maximum over the Dual]]
- [[§47 The Transpose#^def-47-1|Definition §47.1: Transpose]]

## Used in (Functional Analysis)
- [[§54 Schauder's Theorem#^thm-54-4|Theorem §54.4: Schauder's Theorem]]
- [[§56 The Spectrum of the Transpose#^lem-56-1|Lemma §56.1: If M Has a Bounded Inverse, so Has M']]
- [[§56 The Spectrum of the Transpose#^lem-56-3|Lemma §56.3: The Transpose of λ I − M]]
- [[§58 The Spectrum of a Compact Operator#^cor-58-3|Corollary §58.3: Solvability of λ x − Kx = y for λ ≠ 0]]

## Connections
- **How.** $\|M'\| \le \|M\|$ is one line: $|(M'\ell)(x)| = |\ell(Mx)| \le \|\ell\|\,\|M\|\,\|x\|$. The reverse writes $\|Mx\|$ as a maximum over functionals of norm $1$ ([[The Norm as a Maximum over the Dual]], a consequence of Hahn–Banach) and exchanges the two suprema. Technique: [[Functional Analysis Problem-Solving Techniques#^rem-t33|T33]].
- **What it says.** $M \mapsto M'$ is a linear isometry of $\mathcal{L}(X, Y)$ into $\mathcal{L}(Y', X')$.
- **Finite dimensions.** For a matrix with the Euclidean norms, $\|A^T\| = \|A\|$ (both are the largest singular value): [[§28 Consequences of Singular Value Decomposition#^ladr-7-86|LADR 7.86]].
- **In Lax.** §15.1, Thm 5(i).
