---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 54.4", "sigma(M) = sigma(M')", "spectrum of the transpose", "Lax §20.1, Thm 3"]
tags: [functional-analysis, hub]
---
![[§54 The Spectrum of the Transpose#^thm-54-4]]

## Treated in
- [[§54 The Spectrum of the Transpose#^thm-54-4|Theorem §54.4: σ(M) = σ(M')]], in [[§54 The Spectrum of the Transpose]]

## Its proof uses
- [[§31 Dual Spaces#^cor-31-1|Corollary §31.1: The Dual is Always a Banach Space]]
- [[§48 The Resolvent and the Spectrum#^def-48-1|Definition §48.1: Resolvent Set]]
- [[§48 The Resolvent and the Spectrum#^def-48-3|Definition §48.3: Spectrum]]
- [[§54 The Spectrum of the Transpose#^prop-54-2|Proposition §54.2: M is Invertible if and only if M' is]]
- [[§54 The Spectrum of the Transpose#^lem-54-3|Lemma §54.3: The Transpose of lambda I − M]]

## Used in (Functional Analysis)
- [[§54 The Spectrum of the Transpose#^ex-54-1|Example §54.1: The Spectrum of the Right Shift on ell²]]

## Connections
- **What it says.** For a bounded operator $M$ on a complex Banach space, $\sigma(M') = \sigma(M)$ ([[§48 The Resolvent and the Spectrum#^def-48-3|Def. §48.3]]), because $\lambda I - M$ is invertible exactly when $(\lambda I - M)' = \lambda I - M'$ is ([[§54 The Spectrum of the Transpose#^prop-54-2|Prop. §54.2]], [[§54 The Spectrum of the Transpose#^lem-54-3|Lem. §54.3]]).
- **How.** $M \Rightarrow M'$ by transposing $MM^{-1} = M^{-1}M = I$ (HW12). $M' \Rightarrow M$ goes through $M''$, which extends $M$: $M$ is one-to-one with closed range, and onto by [[Hahn–Banach Theorem for Normed Spaces|Hahn–Banach]] ([[Functional Analysis Problem-Solving Techniques#^rem-t41|T41]]).
- **The parts can differ.** $\sigma_r(M) \subset \sigma_p(M')$ ([[§54 The Spectrum of the Transpose#^cor-54-5|Cor. §54.5]]); for the shifts on $\ell^2$, the open disk is point spectrum of the left shift and residual spectrum of the right shift ([[§54 The Spectrum of the Transpose#^ex-54-1|Ex. §54.1]], [[§50 The Spectral Radius#^ex-50-2|Ex. §50.2]]).
- **In Lax.** §20.1, Thm 3; the shifts §20.2, Thm 4.
