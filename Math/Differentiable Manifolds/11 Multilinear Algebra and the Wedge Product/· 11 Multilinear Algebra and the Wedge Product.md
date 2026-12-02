---
type: chapter
subject: "[[Differentiable Manifolds]]"
chapter: 11
tags: [chapter, differentiable-manifolds]
---
# 11 Differential Forms
↑ [[Differentiable Manifolds]]

*Lecture 28. This chapter, planned to run until Thanksgiving, is differential forms and Stokes' theorem; it follows Lee, Chapters 14–16. It will need manifolds with boundary, orientations, integrals of forms, and the general Stokes theorem $\int_{\partial S} \alpha = \int_S d\alpha$. It opens with the theorem to be generalized, recalled from Calculus III in this course's notation ([[§73 Stokes' Theorem in Calculus III|§73]]); [[§74 The Integrand Is a Two-Form|§74]] reads its surface integrand as a two-form, and the multilinear algebra of $k$-forms follows: [[§75 Multilinear Algebra|§75]] defines the linear $k$-forms on a vector space and finds a basis of $\Lambda^k V^{\ast}$, and [[§76 Shuffles|§76]]–[[§78 Properties of the Wedge Product|§78]] (Lectures 29–30) build the wedge product: the shuffles, the permutations over which it sums ([[§76 Shuffles|§76]]); its definition, why it is alternating, and the first cases ([[§77 The Wedge Product|§77]]); and its properties, bilinear, associative and graded anticommutative, with a product of one-forms a determinant ([[§78 Properties of the Wedge Product|§78]]). [[§79 Pullbacks of Linear Forms|§79]] (Lecture 31) pulls linear forms back by a linear map, by minors of its matrix and in top degree by its determinant; [[§80 Differential Forms on Manifolds|§80]] then puts the linear algebra on the tangent spaces of a manifold: $k$-forms, their smoothness, the spaces $\Omega^k(M)$, and the pullback by a smooth map, computed by substitution. [[§81 The Exterior Derivative|§81]] (Lecture 32) constructs the exterior derivative $d$, the one family of operators $\Omega^k(M) \to \Omega^{k+1}(M)$ that extends the differential of functions, satisfies a product rule and $d \circ d = 0$, and commutes with pullbacks; [[§82 De Rham Cohomology|§82]] defines the de Rham cohomology $H^k(M)$, closed forms modulo exact forms, and computes $H^0$. [[§83 The First Cohomology of the Circle|§83]] (Lecture 33) has the first example in positive degree: the angle form $d\theta$ on the punctured plane is closed but not exact, and on the circle integration identifies $H^1(S^1)$ with $\mathbb{R}$; [[§84 Contraction by Vector Fields|§84]] introduces the contraction $\iota_\mathbf{X}$ of a form by a vector field and states the global formula for $d$ on one-forms. [[§85 Lie Derivatives of Forms|§85]] (Lecture 34) differentiates forms along the flow of a vector field, and [[§86 Cartan's Magic Formula|§86]] writes this Lie derivative as $d\,\iota_\mathbf{X} + \iota_\mathbf{X}\, d$, the first step towards the homotopy invariance of de Rham cohomology. [[§87 Homotopy Invariance of De Rham Cohomology|§87]] (Lecture 35) takes that step: homotopic maps induce the same map on cohomology, so the Betti numbers are homotopy invariants and a ball has the cohomology of a point. [[§88 Orientability|§88]] begins orientability, the condition for integrating top-degree forms. [[§89 Integration of Forms on Oriented Manifolds|§89]] (Lecture 36) defines the integral of a compactly supported top-degree form on an oriented manifold, with positive charts and a partition of unity, and [[§90 Orientation Forms|§90]] replaces oriented atlases by nowhere-vanishing top-degree forms: a manifold is orientable exactly when it has one.*

**Builds on:** [[· 1 Topological Manifolds|1 Topological Manifolds]] (4), [[· 2 Topological Groups and Homogeneous Spaces|2 Topological Groups and Homogeneous Spaces]] (10), [[· 3 Smooth Structures|3 Smooth Structures]] (19), [[· 4 Tangent and Cotangent Spaces|4 Tangent and Cotangent Spaces]] (29), [[· 5 Submersions, Immersions and Submanifolds|5 Submersions, Immersions and Submanifolds]] (1), [[· 6 Fibrations and Bundles|6 Fibrations and Bundles]] (8), [[· 7 One-Forms and Morse Functions|7 One-Forms and Morse Functions]] (13), [[· 8 Vector Fields and Lie Groups|8 Vector Fields and Lie Groups]] (13), [[· 9 Sard's Theorem|9 Sard's Theorem]] (3), [[· 10 Integral Curves and Flows|10 Integral Curves and Flows]] (11)
**Used by:** —
**Builds on (other subjects):** —

## Sections
- [[§73 Stokes' Theorem in Calculus III]]
- [[§74 The Integrand Is a Two-Form]]
- [[§75 Multilinear Algebra]]
- [[§76 Shuffles]]
- [[§77 The Wedge Product]]
- [[§78 Properties of the Wedge Product]]
- [[§79 Pullbacks of Linear Forms]]
- [[§80 Differential Forms on Manifolds]]
- [[§81 The Exterior Derivative]]
- [[§82 De Rham Cohomology]]
- [[§83 The First Cohomology of the Circle]]
- [[§84 Contraction by Vector Fields]]
- [[§85 Lie Derivatives of Forms]]
- [[§86 Cartan's Magic Formula]]
- [[§87 Homotopy Invariance of De Rham Cohomology]]
- [[§88 Orientability]]
- [[§89 Integration of Forms on Oriented Manifolds]]
- [[§90 Orientation Forms]]

## Load-bearing results
Ranked by how many later results depend on them (through the proofs' citations).
- [[§74 The Integrand Is a Two-Form#^lem-74-1|Lemma §74.1: Properties of dx^i wedge dx^j]]: 62 later results
- [[§75 Multilinear Algebra#^lem-75-1|Lemma §75.1: Permuting the Entries of a k-Form]]: 61 later results
- [[§75 Multilinear Algebra#^lem-75-2|Lemma §75.2: Alternating Forms Vanish on Dependent Vectors]]: 57 later results
- [[§75 Multilinear Algebra#^cor-75-3|Corollary §75.3: No Nonzero k-Forms of Degree above the Dimension]]: 56 later results
