---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 50.9", "the spectrum is compact", "spectrum is nonempty", "Lax §17.1, Thm 4"]
tags: [functional-analysis, hub]
---
![[§50 Elementary Spectral Theory#^thm-50-9]]

## Treated in
- [[§50 Elementary Spectral Theory#^thm-50-9|Theorem §50.9: The Spectrum is Nonempty, Closed and Bounded]], in [[§50 Elementary Spectral Theory]]

## Its proof uses
- [[§25 Projection and Orthogonal Decomposition#^def-25-1|Definition §25.1: Orthogonality]]
- [[§36 Duality in Normed Spaces#^cor-36-3|Corollary §36.3: Bounded Functionals Separate Points]]
- [[§48 Weak and Strong Analyticity#^prop-48-1|Proposition §48.1: Strongly Analytic Functions are Weakly Analytic]]
- [[§50 Elementary Spectral Theory#^lem-50-2|Lemma §50.2: Inverses, Products and Commuting Factors]]
- [[§50 Elementary Spectral Theory#^prop-50-6|Proposition §50.6: The Resolvent Set is Open and Contains ∣lambda∣ > ∣M∣]]
- [[§50 Elementary Spectral Theory#^lem-50-7|Lemma §50.7: The First Resolvent Identity]]
- [[§50 Elementary Spectral Theory#^prop-50-8|Proposition §50.8: The Resolvent is Analytic]]

## Used in (Functional Analysis)
- [[§51 The Spectral Radius#^ex-51-2|Example §51.2: The Spectrum of the Left Shift on ell²]]
- [[§51 The Spectral Radius#^thm-51-4|Theorem §51.4: The Spectral Radius Formula]]
- [[§56 The Spectrum of the Transpose#^ex-56-2|Example §56.2: The Spectrum of the Bilateral Shift]]

## Connections
- **What it says.** For a bounded operator $M$ on a Banach space $X \neq \{0\}$ over $\mathbb{C}$, $\sigma(M)$ is a nonempty, closed and bounded subset of $\mathbb{C}$, contained in the disk $|\lambda| \le \|M\|$.
- **How.** Closed and bounded come from the [[Neumann Series]] ([[§50 Elementary Spectral Theory#^prop-50-6|Prop. §50.6]]). Nonempty: if $\rho(M) = \mathbb{C}$, each $\ell((zI - M)^{-1})$ is a bounded entire function, hence constant by [[Liouville's Theorem]]; functionals separate points, so the resolvent is constant, which contradicts the [[First Resolvent Identity]]. Method: [[Functional Analysis Problem-Solving Techniques#^rem-t36|T36]].
- **Why the hypotheses.** Complex scalars (Liouville): a rotation of $\mathbb{R}^2$ has no real point in its spectrum ([[§49 The Resolvent and the Spectrum#^ex-49-2|Ex. §49.2]]). $X \neq \{0\}$ for the last step. Details: [[§50 Elementary Spectral Theory#^rem-50-3|Rem. in §50]].
- **What it does not say.** A point of the spectrum need not be an eigenvalue: multiplication by $t$ has spectrum $[0,1]$ and no eigenvalues ([[§49 The Resolvent and the Spectrum#^ex-49-3|Ex. §49.3]], [[§49 The Resolvent and the Spectrum#^ex-49-4|Ex. §49.4]]). The spectrum need not be convex.
- **In finite dimensions.** Every operator on a complex vector space has an eigenvalue, [[§15 The Minimal Polynomial#^ladr-5-19|LADR 5.19]].
- **In Lax.** §17.1, Thm 4(i) (Gelfand), proved by integrating the Laurent series of the resolvent at $\infty$; the nonemptiness is attributed to A. E. Taylor.
