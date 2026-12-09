---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 45.11", "Lax §10.2, Thm 10"]
tags: [functional-analysis, hub]
---
![[§45 Weak Sequential Compactness#^thm-45-11]]

## Treated in
- [[§45 Weak Sequential Compactness#^thm-45-11|Theorem §45.11: Closest Point in a Closed Convex Subset of a Reflexive Space]], in [[§45 Weak Sequential Compactness]]

## Its proof uses
- [[§43 Weak Convergence#^thm-43-6|Theorem §43.6: The Norm of a Weak Limit]]
- [[§43 Weak Convergence#^thm-43-12|Theorem §43.12: Mazur's Theorem]]
- [[§45 Weak Sequential Compactness#^thm-45-4|Theorem §45.4: Eberlein's Theorem]]
- [[§45 Weak Sequential Compactness#^cor-45-7|Corollary §45.7: Bounded Closed Convex Sets in a Reflexive Space]]

## Used in (Functional Analysis)
- (not cited later in the course)

## Connections
- **What it says.** In a reflexive Banach space every nonempty closed convex set contains a point closest to any given point. Existence only: the point need not be unique ([[§45 Weak Sequential Compactness#^ex-45-3|Ex. §45.3]]).
- **How.** A minimizing sequence is bounded; [[Eberlein's Theorem]] gives a weakly convergent subsequence; [[Mazur's Theorem]] keeps the limit in the closed convex set; the norm of a weak limit is at most the $\liminf$ of the norms ([[§43 Weak Convergence#^thm-43-6|§43.6]]). This is technique [[Functional Analysis Problem-Solving Techniques#^rem-t32|T32]].
- **Why the hypotheses.** Without reflexivity the distance need not be attained: in $C[0,1]$ a closed hyperplane has no point closest to $0$ ([[§45 Weak Sequential Compactness#^ex-45-4|Ex. §45.4]]).
- **In Hilbert space.** [[Closest Point in a Closed Convex Set]]: there the parallelogram law makes the minimizing sequence Cauchy, and the closest point is unique.
- **In Lax.** §10.2, Thm 10; Lax also proves existence and uniqueness in uniformly convex spaces (§5.2, Thm 8), not covered.
