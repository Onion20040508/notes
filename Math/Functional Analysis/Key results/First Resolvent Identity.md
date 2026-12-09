---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 50.7", "resolvent identity", "Lax §17.2"]
tags: [functional-analysis, hub]
---
![[§50 Elementary Spectral Theory#^lem-50-7]]

## Treated in
- [[§50 Elementary Spectral Theory#^lem-50-7|Lemma §50.7: The First Resolvent Identity]], in [[§50 Elementary Spectral Theory]]

## Its proof uses
- [[§50 Elementary Spectral Theory#^lem-50-2|Lemma §50.2: Inverses, Products and Commuting Factors]]

## Used in (Functional Analysis)
- [[§50 Elementary Spectral Theory#^prop-50-8|Proposition §50.8: The Resolvent is Analytic]]
- [[§50 Elementary Spectral Theory#^thm-50-9|Theorem §50.9: The Spectrum is Nonempty, Closed and Bounded]]

## Connections
- **What it says.** For $\lambda, \mu \in \rho(M)$: $(\lambda I - M)^{-1} - (\mu I - M)^{-1} = (\mu - \lambda)(\lambda I - M)^{-1}(\mu I - M)^{-1}$, and the two resolvents commute.
- **How.** Multiply the difference by $\lambda I - M$ on the left and by $\mu I - M$ on the right; the result is $(\mu - \lambda) I$.
- **Used for.** It turns a difference of resolvents into a product with the small factor $\mu - \lambda$: continuity and the derivative $-(zI - M)^{-2}$ of the resolvent ([[§50 Elementary Spectral Theory#^prop-50-8|Prop. §50.8]]), and the final contradiction in [[The Spectrum Is Nonempty, Closed and Bounded]].
- **The resolvent.** [[§49 The Resolvent and the Spectrum#^def-49-2|Def. §49.2]].
- **In Lax.** §17.2, (24), where it is called the resolvent identity and is used for the functional calculus.
