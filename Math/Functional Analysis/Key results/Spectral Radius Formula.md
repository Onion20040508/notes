---
subject: math
type: theorem
source: "[[Functional Analysis]]"
aliases: ["MATH 556 51.4", "Gelfand's formula", "spectral radius", "Lax §17.1, Thm 4"]
tags: [functional-analysis, hub]
---
![[§51 The Spectral Radius#^thm-51-4]]

## Treated in
- [[§51 The Spectral Radius#^thm-51-4|Theorem §51.4: The Spectral Radius Formula]], in [[§51 The Spectral Radius]]

## Its proof uses
- [[§36 Duality in Normed Spaces#^thm-36-2|Theorem §36.2: The Norm as a Maximum over the Dual]]
- [[§50 Elementary Spectral Theory#^prop-50-8|Proposition §50.8: The Resolvent is Analytic]]
- [[§50 Elementary Spectral Theory#^thm-50-9|Theorem §50.9: The Spectrum is Nonempty, Closed and Bounded]]
- [[§51 The Spectral Radius#^lem-51-2|Lemma §51.2: Powers and the Spectrum]]
- [[§51 The Spectral Radius#^lem-51-3|Lemma §51.3: A Contour Integral for Mⁿ]]

## Used in (Functional Analysis)
- [[§51 The Spectral Radius#^ex-51-2|Example §51.2: The Spectrum of the Left Shift on ell²]]
- [[§51 The Spectral Radius#^cor-51-5|Corollary §51.5: The Sequence ∣Mⁿ∣^(1/n)]]
- [[§51 The Spectral Radius#^cor-51-6|Corollary §51.6: Where the Series of the Resolvent Converges]]

## Connections
- **What it says.** For a bounded operator $M$ on a Banach space $X \neq \{0\}$ over $\mathbb{C}$, the largest absolute value of a point of the spectrum ([[§51 The Spectral Radius#^def-51-1|Def. §51.1]]) is $\lim_n \|M^n\|^{1/n}$; the limit exists, and it is also the infimum of these numbers ([[§51 The Spectral Radius#^cor-51-5|Cor. §51.5]]).
- **How.** Lower bound: if $\lambda \in \sigma(M)$ then $\lambda^n \in \sigma(M^n)$, by factoring $\lambda^n I - M^n$ ([[§51 The Spectral Radius#^lem-51-2|Lem. §51.2]]), so $|\lambda|^n \le \|M^n\|$. Upper bound: $M^n$ is a contour integral of the resolvent over a circle just outside the spectrum ([[§51 The Spectral Radius#^lem-51-3|Lem. §51.3]]), which gives $\|M^k\| \le c\,(|\sigma(M)| + \varepsilon)^k$.
- **Tools.** [[The Spectrum Is Nonempty, Closed and Bounded]]; the series of the resolvent, [[Neumann Series]]; deformation of the contour, [[Cauchy–Goursat Theorem]]; the return from functionals to the norm, [[The Norm as a Maximum over the Dual]]. Methods: [[Functional Analysis Problem-Solving Techniques#^rem-t36|T36]], [[Functional Analysis Problem-Solving Techniques#^rem-t37|T37]].
- **What it means.** The series $\sum M^n / \lambda^{n+1}$ of the resolvent converges exactly for $|\lambda| > |\sigma(M)|$ ([[§51 The Spectral Radius#^cor-51-6|Cor. §51.6]]): the spectral radius is the radius of convergence, as the root test gives it for a scalar power series.
- **Norm versus spectral radius.** $|\sigma(M)| \le \|M\|$, with equality for multiplication by $t$ and for the left shift, and strict inequality for a nilpotent matrix ([[§51 The Spectral Radius#^ex-51-1|Ex. §51.1]], [[§51 The Spectral Radius#^ex-51-2|Ex. §51.2]]).
- **In Lax.** §17.1, Thm 4(ii), formulas (12)–(18) (Gelfand).
