---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 50.3", "geometric series for operators", "perturbation of an invertible operator", "Lax §17.1"]
tags: [functional-analysis, hub]
---
![[§50 Elementary Spectral Theory#^lem-50-3]]

## Treated in
- [[§50 Elementary Spectral Theory#^lem-50-3|Lemma §50.3: The Neumann Series]], in [[§50 Elementary Spectral Theory]]

## Its proof uses
- [[§30 Boundedness and Continuity#^thm-30-8|Theorem §30.8: ℒ(X, Y) is a Normed Linear Space]]
- [[§47 The Transpose#^prop-47-13|Proposition §47.13: Composition and Transpose]]
- [[§50 Elementary Spectral Theory#^lem-50-2|Lemma §50.2: Inverses, Products and Commuting Factors]]

## Used in (Functional Analysis)
- [[§50 Elementary Spectral Theory#^lem-50-4|Lemma §50.4: Perturbation of an Invertible Operator]]
- [[§50 Elementary Spectral Theory#^prop-50-6|Proposition §50.6: The Resolvent Set is Open and Contains ∣lambda∣ > ∣M∣]]
- [[§51 The Spectral Radius#^lem-51-1|Lemma §51.1: The Series of the Resolvent for ∣lambda∣ > ∣M∣]]
- [[§51 The Spectral Radius#^cor-51-6|Corollary §51.6: Where the Series of the Resolvent Converges]]
- [[§56 The Spectrum of the Transpose#^ex-56-2|Example §56.2: The Spectrum of the Bilateral Shift]]

## Connections
- **What it says.** If $\|A\| < 1$ in $\mathcal{L}(X, X)$, $X$ a Banach space, then $I - A$ is invertible, $(I - A)^{-1} = \sum_n A^n$, and $\|(I - A)^{-1}\| \le 1/(1 - \|A\|)$: the geometric series $\frac{1}{1 - x} = \sum x^n$ for operators.
- **How.** The partial sums are Cauchy because $\|A^n\| \le \|A\|^n$, and $\mathcal{L}(X, X)$ is complete ([[Bounded Linear Maps into a Banach Space Form a Banach Space]]); the products with $I - A$ telescope to $I - A^{m+1}$.
- **The form used most.** Perturbation of an invertible operator, [[§50 Elementary Spectral Theory#^lem-50-4|Lem. §50.4]]: if $K$ is invertible and $\|A\| < 1/\|K^{-1}\|$, then $K - A = K(I - K^{-1}A)$ is invertible, with $\|(K - A)^{-1}\| \le \|K^{-1}\| / (1 - \|K^{-1}\|\,\|A\|)$. So the invertible operators form an open set ([[§50 Elementary Spectral Theory#^rem-50-1|Rem. in §50]]).
- **Used for.** The resolvent set is open and contains $|\lambda| > \|M\|$ ([[§50 Elementary Spectral Theory#^prop-50-6|Prop. §50.6]]); the local bound in the analyticity of the resolvent ([[§50 Elementary Spectral Theory#^prop-50-8|Prop. §50.8]]); the decay of the resolvent at infinity in [[The Spectrum Is Nonempty, Closed and Bounded]]. Method: [[Functional Analysis Problem-Solving Techniques#^rem-t35|T35]].
- **Why the hypotheses.** Completeness of $X$ makes $\mathcal{L}(X, X)$ complete, which is what the series needs.
- **In Lax.** §17.1, (9)–(9′) and Thm 2, for a Banach algebra with unit.
