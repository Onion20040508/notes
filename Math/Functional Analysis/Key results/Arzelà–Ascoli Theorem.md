---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 51.10", "Arzela-Ascoli", "equicontinuous and uniformly bounded", "Lax §22.1, Thm 1"]
tags: [functional-analysis, hub]
---
![[§51 Compact Operators#^thm-51-10]]

## Treated in
- [[§51 Compact Operators#^thm-51-10|Theorem §51.10: Arzelà–Ascoli Theorem]], in [[§51 Compact Operators]]

## Its proof uses
- (only definitions)

## Used in (Functional Analysis)
- [[§51 Compact Operators#^ex-51-6|Example §51.6: An Integral Operator with Continuous Kernel is Compact]]
- [[§51 Compact Operators#^ex-51-9|Example §51.9: The Inclusion C¹[0,1] hookrightarrow C[0,1] is Compact]]
- [[§52 Schauder's Theorem#^thm-52-1|Theorem §52.1: Arzelà–Ascoli Theorem on a Compact Metric Space]]

## Connections
- **What it says.** A sequence of continuous functions on a compact set $\Omega \subset \mathbb{R}^n$ that is uniformly bounded and equicontinuous ([[§51 Compact Operators#^def-51-4|Def. §51.4]]) has a subsequence that converges uniformly. In other words: such a set of functions is precompact in $C(\Omega)$ ([[§51 Compact Operators#^def-51-1|Def. §51.1]]).
- **Why both hypotheses.** $\sin(mx)$ is uniformly bounded, not equicontinuous, and has no uniformly convergent subsequence ([[§43 Weak and Weak-Star Convergence#^ex-43-2|Ex. §43.2]] gives its weak limit $0$).
- **How (not given in the course).** A diagonal subsequence converging on a countable dense set ([[Functional Analysis Problem-Solving Techniques#^rem-t31|T31]]), then equicontinuity to make it uniformly Cauchy; the same process as in [[Helly's Theorem]].
- **Used for.** Integral operators with continuous kernel are compact ([[§51 Compact Operators#^ex-51-6|Ex. §51.6]]).
- **In Lax.** §22.1, Thm 1, for a compact Hausdorff space, quoted without proof.
