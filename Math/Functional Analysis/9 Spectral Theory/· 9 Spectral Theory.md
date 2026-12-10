---
type: chapter
subject: "[[Functional Analysis]]"
chapter: 9
tags: [chapter, functional-analysis]
---
# 9 Spectral Theory
↑ [[Functional Analysis]]

*Lectures 21–23.* The eigenvalues of a matrix $A$ are the numbers $\lambda$ for which $\lambda I - A$ fails to be invertible. In infinite dimensions $\lambda I - M$ can fail to be invertible in more than one way, and the set of such $\lambda$, the spectrum of $M$, takes over the role of the eigenvalues. The inverse $(\lambda I - M)^{-1}$, where it exists, is a function of the complex variable $\lambda$ with values in the Banach space $\mathcal{L}(X, X)$, and complex analysis for functions with values in a Banach space is the tool for studying it. [[§48 Weak and Strong Analyticity|§48]] provides the tool: such a function can be tested for analyticity in the norm or through functionals, as convergence was in [[· 8 Weak Convergence|Chapter 8]], and here the two tests agree (Dunford's theorem). [[§49 The Resolvent and the Spectrum|§49]] defines the resolvent set, the resolvent and the spectrum, divides the spectrum into its point, continuous and residual parts, and computes them for multiplication by $t$ on $C[0,1]$ and on $L^2[0,1]$. [[§50 Elementary Spectral Theory|§50]] proves the first general facts about the spectrum of a bounded operator: operators close to an invertible operator are invertible, so the resolvent set is open; the resolvent is an analytic function on it; and the spectrum is a nonempty, closed and bounded subset of $\mathbb{C}$. [[§51 The Spectral Radius|§51]] measures the size of the spectrum: the largest absolute value of its points, the spectral radius, equals $\lim_n \|M^n\|^{1/n}$; the left shift on $\ell^2$ is worked out as an example, with a disk of eigenvalues and a circle of continuous spectrum.

**Builds on:** [[· 3 Normed Linear Spaces|3 Normed Linear Spaces]] (1), [[· 5 Inner Product Spaces|5 Inner Product Spaces]] (3), [[· 6 Bounded Linear Maps|6 Bounded Linear Maps]] (10), [[· 7 Inverses, Open Maps, and Baire Category|7 Inverses, Open Maps, and Baire Category]] (6), [[· 8 Weak Convergence|8 Weak Convergence]] (4)
**Used by:** [[· 10 Compact Operators|10 Compact Operators]] (10)
**Builds on (other subjects):** [[Measure Theory]] (1)

## Sections
- [[§48 Weak and Strong Analyticity]]
- [[§49 The Resolvent and the Spectrum]]
- [[§50 Elementary Spectral Theory]]
- [[§51 The Spectral Radius]]

## Central results
- [[Dunford's Theorem]] (§48.3)
- [[Neumann Series]] (§50.3)
- [[First Resolvent Identity]] (§50.7)
- [[The Spectrum Is Nonempty, Closed and Bounded]] (§50.9)
- [[Spectral Radius Formula]] (§51.4)

## Load-bearing results
Ranked by how many later results depend on them (through the proofs' citations).
- [[§50 Elementary Spectral Theory#^lem-50-1|Lemma §50.1: One-Sided Inverses]]: 14 later results
- [[§50 Elementary Spectral Theory#^lem-50-2|Lemma §50.2: Inverses, Products and Commuting Factors]]: 13 later results
- [[Neumann Series|Lemma §50.3: The Neumann Series]]: 10 later results
- [[§50 Elementary Spectral Theory#^lem-50-4|Lemma §50.4: Perturbation of an Invertible Operator]]: 8 later results
