---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 45.4", "weak sequential compactness in reflexive spaces", "Lax §10.2, Thm 7"]
tags: [functional-analysis, hub]
---
![[§45 Weak Sequential Compactness#^thm-45-4]]

## Treated in
- [[§45 Weak Sequential Compactness#^thm-45-4|Theorem §45.4: Eberlein's Theorem]], in [[§45 Weak Sequential Compactness]]

## Its proof uses
- [[§11 Normed Linear Spaces#^lem-11-8|Lemma §11.8: The Closed Linear Span is the Smallest Closed Subspace]]
- [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|Proposition §37.5: The Canonical Embedding X → X'']]
- [[§37 Separable Duals and Reflexive Spaces#^cor-37-9|Corollary §37.9: Separability of X and X' for Reflexive X]]
- [[§37 Separable Duals and Reflexive Spaces#^thm-37-10|Theorem §37.10: Closed Subspaces of Reflexive Spaces are Reflexive]]
- [[§45 Weak Sequential Compactness#^thm-45-1|Theorem §45.1: Helly's Theorem]]
- [[§45 Weak Sequential Compactness#^lem-45-3|Lemma §45.3: The Closed Span of a Countable Set is Separable]]

## Used in (Functional Analysis)
- [[§45 Weak Sequential Compactness#^cor-45-5|Corollary §45.5: Closed Balls of a Reflexive Space]]
- [[§45 Weak Sequential Compactness#^cor-45-7|Corollary §45.7: Bounded Closed Convex Sets in a Reflexive Space]]
- [[§45 Weak Sequential Compactness#^thm-45-11|Theorem §45.11: Closest Point in a Closed Convex Subset of a Reflexive Space]]
- [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-4|Proposition §53.4: The Converse in a Reflexive Space]]

## Connections
- **What it says.** In a reflexive Banach space every bounded sequence has a weakly convergent subsequence. This is the replacement for the Bolzano–Weierstrass theorem, which fails for strong convergence in infinite dimensions ([[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]).
- **How.** If $X$ is separable, so is $X'$ ([[§37 Separable Duals and Reflexive Spaces#^cor-37-9|Cor. §37.9]]); [[Helly's Theorem]] applied to $X'$ gives a weak-$\ast$ limit in $X'' = X$, which is a weak limit in $X$. In general, pass to the closed span of the sequence, which is separable ([[§45 Weak Sequential Compactness#^lem-45-3|Lemma §45.3]]) and reflexive ([[Closed Subspaces of Reflexive Spaces are Reflexive]]).
- **Why the hypotheses.** Reflexivity is exactly what is needed: if the closed unit ball is weakly sequentially compact, the space is reflexive ([[§45 Weak Sequential Compactness#^thm-45-6|Thm. §45.6]], not proved in these notes).
- **Used for.** With [[Mazur's Theorem]], bounded closed convex sets are weakly sequentially compact ([[§45 Weak Sequential Compactness#^cor-45-7|Cor. §45.7]]); with the norm bound for weak limits, [[Closest Point in a Reflexive Space]].
- **In Hilbert space.** A Hilbert space is reflexive ([[§37 Separable Duals and Reflexive Spaces#^ex-37-3|Ex. §37.3]]), so every bounded sequence in a Hilbert space has a weakly convergent subsequence; the orthonormal sequence $e_n \rightharpoonup 0$ ([[§43 Weak Convergence#^ex-43-1|Ex. §43.1]]) shows the limit can lose norm.
- **In Lax.** §10.2, Thm 7; Lax runs the diagonal process directly on a dense subset of the dual of the closed span.
