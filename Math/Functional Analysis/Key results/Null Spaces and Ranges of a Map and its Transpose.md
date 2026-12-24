---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 47.9", "N(M') = R(M)^perp", "Lax §15.1, Thm 5"]
tags: [functional-analysis, hub]
---
![[§47 The Transpose#^thm-47-9]]

## Treated in
- [[§47 The Transpose#^thm-47-9|Theorem §47.9: Null Spaces and Ranges of M and M']], in [[§47 The Transpose]]

## Its proof uses
- [[§36 Duality in Normed Spaces#^cor-36-3|Corollary §36.3: Bounded Functionals Separate Points]]

## Used in (Functional Analysis)
- [[§47 The Transpose#^cor-47-10|Corollary §47.10: The Closure of the Range]]
- [[§57 The Fredholm Alternative#^prop-57-1|Proposition §57.1: Solvability for a Square Matrix]]
- [[§57 The Fredholm Alternative#^lem-57-10|Lemma §57.10: The Codimension of the Range is the Dimension of N(T')]]
- [[§57 The Fredholm Alternative#^thm-57-13|Theorem §57.13: The Fredholm Alternative]]

## Connections
- **What it says.** $N(M') = R(M)^\perp$: a functional is killed by $M'$ exactly when it vanishes on the range of $M$. And $N(M) = {}^\perp R(M')$: a vector is killed by $M$ exactly when every functional $M'\ell$ vanishes on it.
- **How.** Both follow from $\langle Mx, \ell \rangle = \langle x, M'\ell \rangle$; the second half also needs functionals that separate points, a consequence of Hahn–Banach ([[§36 Duality in Normed Spaces#^cor-36-3|Cor. §36.3]]).
- **Used for.** The closure of the range is ${}^\perp N(M')$ ([[§47 The Transpose#^cor-47-10|Cor. §47.10]]); when the range is closed, $Mx = y$ is solvable exactly when $y$ is annihilated by $N(M')$, the infinite-dimensional form of the solvability criterion for matrices. Whether the range is closed: [[§41 The Open Mapping Theorem and Its Consequences#^prop-41-5|§41.5]].
- **Finite dimensions.** [[§12 Duality#^ladr-3-128|LADR 3.128]] and [[§12 Duality#^ladr-3-130|LADR 3.130]].
- **In Lax.** §15.1, Thm 5(ii)–(iii).
