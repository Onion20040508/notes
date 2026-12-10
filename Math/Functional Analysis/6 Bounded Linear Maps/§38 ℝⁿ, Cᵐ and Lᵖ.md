---
type: section
subject: "[[Functional Analysis]]"
chapter: 6
section: 38
tags: [functional-analysis, math556]
---
← [[§37 Separable Duals and Reflexive Spaces]] · ↑ [[· 6 Bounded Linear Maps]] · [[§39 Solving Mx = y]] →

*Stage: maps — Examples revisited. Which maps between the course's spaces are bounded, and the duals of $L^p$ and $\ell^2$.*

*Examples from the chapter's lectures, collected here.*

## ℝⁿ

Every linear map out of a finite-dimensional space is bounded, so on $\mathbb{R}^n$ boundedness is automatic; a bilinear form on $\mathbb{R}^n$ is a matrix, $B(x, y) = (x, Ay)$, the finite-dimensional model of [[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^thm-32-1|bounded forms as operators]].

![[§30 Boundedness and Continuity#^prop-30-7]]

![[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^ex-32-1]]

*Chain:* ← [[§29 Sequence and Function Spaces|Chapter 5]]

## Cᵐ and C∞

Differentiation is the test case for boundedness. With the $C^m$ norm on the domain and the $C^{m-1}$ norm on the target it is bounded, with norm at most $1$; Proposition [[§30 Boundedness and Continuity#^prop-30-4|§30.4]] (completeness of $C^m(\overline{\Omega})$) generalizes the completeness of $C^1$ in Proposition [[§13 The Completion of a Normed Space#^prop-13-5|§13.5]]. The proposition below states the case of $C^\infty(\overline{\Omega})$ with the maximum norm on both sides, and Proposition [[§30 Boundedness and Continuity#^prop-30-6|§30.6]] the case of $\frac{d}{dt}$ on $C^1[0,1]$ (HW9, Problem 1).

![[§30 Boundedness and Continuity#^ex-30-1]]

![[§30 Boundedness and Continuity#^prop-30-5]]

*Chain:* ← [[§29 Sequence and Function Spaces|Chapter 5]]

## Lᵖ, L² and ℓ²

The Fourier transform is a bounded map $L^1(\mathbb{R}^n) \to L^\infty(\mathbb{R}^n)$ with norm at most $1$. By the Riesz representation theorem, $(L^2)' = L^2$ and $(\ell^2)' = \ell^2$; this is a Hilbert-space phenomenon ([[§31 Dual Spaces#^rem-31-3|remark]]), and for $1 \le p < \infty$ the dual of $L^p$ is $L^{p'}$.

![[§30 Boundedness and Continuity#^ex-30-2]]

![[§31 Dual Spaces#^ex-31-1]]

![[§31 Dual Spaces#^thm-31-4]]

Lecture 12 used $L^2$ twice more. The [[§34 Weak Solutions of the Dirichlet Problem#^def-34-1|Dirichlet problem]] is solved in $H^1_0(\Omega)$, a [[§33 Sobolev Spaces and Weak Derivatives#^def-33-9|completion]] inside $L^2$, where the source term $f \in L^2(\Omega)$ gives the [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^def-26-1|bounded functional]] $v \mapsto \int_\Omega f v$ (Theorem [[§34 Weak Solutions of the Dirichlet Problem#^thm-34-3|§34.3]]); and the [[§35 Measures and the Radon–Nikodym Theorem#^thm-35-1|Radon–Nikodym theorem]] applies the [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Riesz representation theorem]] in $L^2(\mu + \nu)$ for an abstract [[§35 Measures and the Radon–Nikodym Theorem#^def-35-3|measure]] (Theorem [[§35 Measures and the Radon–Nikodym Theorem#^thm-35-1|§35.1]]).

*(Not from lecture; summary of Lecture 14.)* Lecture 14 sorted the course's spaces by [[§37 Separable Duals and Reflexive Spaces#^def-37-1|reflexivity]]. Hilbert spaces, in particular $L^2$ and $\ell^2$, and $\ell^p$ for $1 < p < \infty$ are reflexive (Examples [[§37 Separable Duals and Reflexive Spaces#^ex-37-3|§37.3]] and [[§37 Separable Duals and Reflexive Spaces#^ex-37-4|§37.4]]); $C[0,1]$, $\ell^1$ and $c_0$ are not (Examples [[§37 Separable Duals and Reflexive Spaces#^ex-37-5|§37.5]] and [[§37 Separable Duals and Reflexive Spaces#^ex-37-6|§37.6]], Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-9|§37.9]]), and the duals of $\ell^\infty$ and $L^\infty$ are not [[§28 Existence of Orthonormal Bases and Separability#^def-28-1|separable]], so they are not $\ell^1$ and $L^1$ (Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-4|§37.4]]).

*Chain:* ← [[§29 Sequence and Function Spaces|Chapter 5]] · [[§59 Position Eigenstates and Continuous Resolutions#^thm-59-2|Chapter 11 (L² as a state space)]] →
