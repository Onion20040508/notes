---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 58.2", "Riesz-Schauder", "spectrum of a compact operator", "Lax §21.2, Thm 6"]
tags: [functional-analysis, hub]
---
![[§58 The Spectrum of a Compact Operator#^thm-58-2]]

## Treated in
- [[§58 The Spectrum of a Compact Operator#^thm-58-2|Theorem §58.2: The Riesz–Schauder Theorem]], in [[§58 The Spectrum of a Compact Operator]]

## Its proof uses
- [[§14 New Normed Spaces from Old#^cor-14-6|Corollary §14.6: Finite-Dimensional Subspaces are Closed]]
- [[§20 Compactness and the Unit Ball#^lem-20-2|Lemma §20.2: Riesz's Lemma]]
- [[§39 Solving Mx = y#^thm-39-2|Theorem §39.2: Banach's Inverse Mapping Theorem]]
- [[§49 The Resolvent and the Spectrum#^def-49-1|Definition §49.1: Resolvent Set]]
- [[§52 Compact Operators#^ex-52-1|Example §52.1: The Unit Ball: Precompact Only in Finite Dimensions]]
- [[§52 Compact Operators#^prop-52-4|Proposition §52.4: Compactness through the Image of the Unit Ball]]
- [[§52 Compact Operators#^prop-52-5|Proposition §52.5: Properties of Compact Operators]]
- [[§52 Compact Operators#^cor-52-8|Corollary §52.8: A Compact Operator on an Infinite-Dimensional Space Has No Bounded Inverse]]
- [[§57 The Fredholm Alternative#^thm-57-13|Theorem §57.13: The Fredholm Alternative]]
- [[§58 The Spectrum of a Compact Operator#^lem-58-1|Lemma §58.1: Eigenvectors for Distinct Eigenvalues are Linearly Independent]]

## Used in (Functional Analysis)
- [[§58 The Spectrum of a Compact Operator#^ex-58-1|Example §58.1: The Spectrum of a Compact Diagonal Operator]]
- [[§58 The Spectrum of a Compact Operator#^ex-58-2|Example §58.2: The Volterra Operator: a Spectrum Without Eigenvalues]]

## Connections
- **What it says.** Let $K$ be compact on a complex Banach space. Every nonzero point of $\sigma(K)$ is an eigenvalue with a finite-dimensional null space $N(\lambda I - K)$; outside every disk about $0$ there are only finitely many of them; and $0 \in \sigma(K)$ if $\dim X = \infty$.
- **How.** For $\lambda \neq 0$, $\lambda I - K = \lambda (I - \frac1\lambda K)$, and [[The Fredholm Alternative]] applies. Infinitely many eigenvalues with $|\lambda| \ge a$ would give a strictly increasing chain of spans of eigenvectors, and [[Riesz's Lemma]] a bounded sequence whose images stay at mutual distance at least $\frac12$ ([[Functional Analysis Problem-Solving Techniques#^rem-t43|T43]]). $0 \in \rho(K)$ would make $I$ compact.
- **Examples.** A diagonal operator with entries $d_j \to 0$ has the eigenvalues $d_j$ ([[§58 The Spectrum of a Compact Operator#^ex-58-1|Ex. §58.1]]); the Volterra operator has the spectrum $\{0\}$ and no eigenvalues ([[§58 The Spectrum of a Compact Operator#^ex-58-2|Ex. §58.2]]).
- **Compare.** The spectrum of a bounded operator is only known to be nonempty, closed and bounded ([[The Spectrum Is Nonempty, Closed and Bounded]]); for the left shift on $\ell^2$ it is a disk ([[§51 The Spectral Radius#^ex-51-2|Ex. §51.2]]).
- **In Lax.** §21.2, Thm 6(i)–(ii), with the same proof; not in these notes: the null spaces of the powers $(K - \lambda I)^k$ and the poles of the resolvent.
