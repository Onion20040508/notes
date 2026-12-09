---
subject: math
type: theorem
source: "[[Differentiable Manifolds]]"
aliases: ["MATH 591 29.5", "Lee Theorem C.15"]
tags: [differentiable-manifolds, hub]
---
![[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5]]

## Treated in
- [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5|Lemma §29.5: Hadamard's Lemma]], in [[§29 Coordinate Derivations and the Basis Theorem]]

## Its proof uses
- (only definitions)

## Its proof uses (other subjects)
- [[Multivariable Chain Rule]] (Multivariable Analysis)
- [[Fundamental Theorem of Calculus]] (Single Variable Analysis)

## Used in (Differentiable Manifolds)
- [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-6|Lemma §29.6: Taylor–Hadamard]]
- [[§34 The Cotangent Space from Germs#^prop-34-1|Proposition §34.1: Germs Vanishing to Second Order]]
- [[§55 Morse Functions and the Zero Section#^prop-55-13|Proposition §55.13: Jets Are Taylor Polynomials]]
- [[§100 Tangent Spaces at Boundary Points#^prop-100-1|Proposition §100.1: Bases at a Boundary Point]]

## Connections
- **Used for.** Applied twice it gives Taylor–Hadamard ([[§29 Coordinate Derivations and the Basis Theorem#^lem-29-6|§29.6]]), hence every derivation on ℝⁿ is Σ D[rⁱ] ∂/∂rⁱ ([[§29 Coordinate Derivations and the Basis Theorem#^cor-29-7|§29.7]]), hence the [[Basis Theorem for Tangent Spaces]]. It also shows that I_p² consists of the germs vanishing to second order ([[§34 The Cotangent Space from Germs#^prop-34-1|§34.1]]), the key step of [[Cotangent Space from Germs]].
- **What matters is that the fᵢ are smooth.** The remainder is a product of factors vanishing at a with smooth functions that do not blow up at a ([[§29 Coordinate Derivations and the Basis Theorem#^rem-29-2|§29, Remark]]). The remainder in 452's [[Multivariable Taylor's Theorem]] is evaluated at an unknown intermediate point, so it gives no such coefficient functions. The proof integrates along the segment from a to r, which is why the domain is a ball centred at a.
- **Same idea elsewhere.** The proof is the [[Fundamental Theorem of Calculus]] applied to t ↦ f(a + t(r − a)), with the [[Multivariable Chain Rule]]. For polynomials it is the factor theorem: p(a) = 0 gives p = (z − a)q ([[§13 Polynomials#^ladr-4-6|LADR 4.6]]). Hadamard says the same for smooth germs: a germ vanishing at a is a combination of the rⁱ − aⁱ with smooth coefficients.
