---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 56.4", "sigma(M) = sigma(M')", "spectrum of the transpose", "Lax §20.1, Thm 3"]
tags: [functional-analysis, hub]
---
![[§56 The Spectrum of the Transpose#^thm-56-4]]

## Treated in
- [[§56 The Spectrum of the Transpose#^thm-56-4|Theorem §56.4: σ(M) = σ(M')]], in [[§56 The Spectrum of the Transpose]]

## Its proof uses
- [[§31 Dual Spaces#^cor-31-1|Corollary §31.1: The Dual is Always a Banach Space]]
- [[§49 The Resolvent and the Spectrum#^def-49-1|Definition §49.1: Resolvent Set]]
- [[§49 The Resolvent and the Spectrum#^def-49-3|Definition §49.3: Spectrum]]
- [[§56 The Spectrum of the Transpose#^prop-56-2|Proposition §56.2: M is Invertible if and only if M' is]]
- [[§56 The Spectrum of the Transpose#^lem-56-3|Lemma §56.3: The Transpose of lambda I − M]]

## Used in (Functional Analysis)
- [[§56 The Spectrum of the Transpose#^ex-56-1|Example §56.1: The Spectrum of the Right Shift on ell²]]

## Connections
- **What it says.** For a bounded operator $M$ on a complex Banach space, $\sigma(M') = \sigma(M)$ ([[§49 The Resolvent and the Spectrum#^def-49-3|Def. §49.3]]), because $\lambda I - M$ is invertible exactly when $(\lambda I - M)' = \lambda I - M'$ is ([[§56 The Spectrum of the Transpose#^prop-56-2|Prop. §56.2]], [[§56 The Spectrum of the Transpose#^lem-56-3|Lem. §56.3]]).
- **How.** $M \Rightarrow M'$ by transposing $MM^{-1} = M^{-1}M = I$ (HW12). $M' \Rightarrow M$ goes through $M''$, which extends $M$: $M$ is one-to-one with closed range, and onto by [[Hahn–Banach Theorem for Normed Spaces|Hahn–Banach]] ([[Functional Analysis Problem-Solving Techniques#^rem-t41|T41]]).
- **The parts can differ.** $\sigma_r(M) \subset \sigma_p(M')$ ([[§56 The Spectrum of the Transpose#^cor-56-5|Cor. §56.5]]); for the shifts on $\ell^2$, the open disk is point spectrum of the left shift and residual spectrum of the right shift ([[§56 The Spectrum of the Transpose#^ex-56-1|Ex. §56.1]], [[§51 The Spectral Radius#^ex-51-2|Ex. §51.2]]).
- **In Lax.** §20.1, Thm 3; the shifts §20.2, Thm 4.
