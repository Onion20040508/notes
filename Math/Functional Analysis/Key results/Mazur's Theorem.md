---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 43.12", "weak limit in the closed convex hull", "Lax §10.1, Thm 6"]
tags: [functional-analysis, hub]
---
![[§43 Weak and Weak-Star Convergence#^thm-43-12]]

## Treated in
- [[§43 Weak and Weak-Star Convergence#^thm-43-12|Theorem §43.12: Mazur's Theorem]], in [[§43 Weak and Weak-Star Convergence]]

## Its proof uses
- [[§43 Weak and Weak-Star Convergence#^def-43-1|Definition §43.1: Weak and Strong Convergence]]
- [[§43 Weak and Weak-Star Convergence#^def-43-3|Definition §43.3: Closed Convex Hull]]
- [[§43 Weak and Weak-Star Convergence#^thm-43-8|Theorem §43.8: Hyperplane Separation in a Normed Space]]
- [[§43 Weak and Weak-Star Convergence#^cor-43-9|Corollary §43.9: Hyperplane Separation over ℂ]]
- [[§43 Weak and Weak-Star Convergence#^lem-43-11|Lemma §43.11: The Closed Convex Hull is the Smallest Closed Convex Set Containing S]]

## Used in (Functional Analysis)
- [[§44 Weak Sequential Compactness#^cor-44-7|Corollary §44.7: Bounded Closed Convex Sets in a Reflexive Space]]
- [[§44 Weak Sequential Compactness#^thm-44-11|Theorem §44.11: Closest Point in a Closed Convex Subset of a Reflexive Space]]

## Connections
- **How.** Let $K$ be the closed convex hull of the $x_n$. If $x_0 \notin K$, [[Hyperplane Separation in a Normed Space]] gives $\ell \in X'$ and $a$ with $\ell(x_0) > a > \ell(x_n)$ for all $n$, which contradicts $\ell(x_n) \to \ell(x_0)$. Over $\mathbb{C}$ use real parts ([[§43 Weak and Weak-Star Convergence#^cor-43-9|§43.9]]).
- **What it says.** A weak limit can be reached strongly, not by the sequence itself but by convex combinations of its terms. Equivalently, a closed convex set contains the weak limits of its sequences.
- **Example.** $e_n \rightharpoonup 0$ in $\ell^2$ but $\|e_n\| = 1$ ([[§43 Weak and Weak-Star Convergence#^ex-43-1|Ex. §43.1]]); the averages $\frac1n(e_1 + \cdots + e_n)$ have norm $n^{-1/2} \to 0$.
- **In Lax.** Lax proves it with support functions (§10.1, Thm 6); the lecture uses the separation theorem.
