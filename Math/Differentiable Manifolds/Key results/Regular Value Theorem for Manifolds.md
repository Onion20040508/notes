---
subject: math
type: theorem
source: "[[Differentiable Manifolds]]"
aliases: ["MATH 591 38.2", "Lee Corollary 5.14", "Lee Proposition 5.38"]
tags: [differentiable-manifolds, hub]
---
![[§38 The Regular Value Theorem for Manifolds#^thm-38-2]]

## Treated in
- [[§38 The Regular Value Theorem for Manifolds#^thm-38-2|Theorem §38.2: The Regular Value Theorem for Manifolds]], in [[§38 The Regular Value Theorem for Manifolds]]

## Its proof uses
- [[§21 Linear Algebra Toolkit#^prop-21-1|Proposition §21.1: Standing Facts from Linear Algebra]]
- [[§25 The Geometric Tangent Space#^thm-25-3|Theorem §25.3: The Geometric Tangent Space Is the Kernel of the Jacobian]]
- [[§28 Derivations and the Abstract Tangent Space#^lem-28-10|Lemma §28.10: The Pushforward Along a Constant Map]]
- [[§36 Submersions#^thm-36-6|Theorem §36.6: Local Normal Form for Submersions]]
- [[§37 Regular Submanifolds#^prop-37-2|Proposition §37.2: Two Observations on Adapted Charts]]
- [[§37 Regular Submanifolds#^prop-37-3|Proposition §37.3: The Induced Smooth Structure]]
- [[§37 Regular Submanifolds#^prop-37-9|Proposition §37.9: Tangent Spaces of a Regular Submanifold]]
- [[§38 The Regular Value Theorem for Manifolds#^lem-38-1|Lemma §38.1: Level Sets Near a Regular Point]]

## Used in (Differentiable Manifolds)
- [[§38 The Regular Value Theorem for Manifolds#^cor-38-3|Corollary §38.3: Fibres of Submersions Are Regular Submanifolds]]
- [[§38 The Regular Value Theorem for Manifolds#^prop-38-4|Proposition §38.4: The Old and New Versions Agree]]
- [[§39 Transversality and Lagrange Multipliers#^thm-39-1|Theorem §39.1: Preimages of Transverse Submanifolds]]
- [[§39 Transversality and Lagrange Multipliers#^prop-39-7|Proposition §39.7: The Conormal Space of a Regular Level Set]]
- [[§39 Transversality and Lagrange Multipliers#^thm-39-8|Theorem §39.8: Lagrange Multipliers]]
- [[§39 Transversality and Lagrange Multipliers#^thm-39-9|Theorem §39.9: Transverse Intersections in a Manifold]]
- [[§43 The Unit Quaternions and SU(2)#^prop-43-4|Proposition §43.4: The Unit Quaternions]]
- [[§44 SU(2) → SO(3)꞉ The Double Cover#^lem-44-1|Lemma §44.1: SO(3) Is a Regular Submanifold]]
- [[§44 SU(2) → SO(3)꞉ The Double Cover#^prop-44-2|Proposition §44.2: Conjugation by Unit Quaternions Is Rotation]]
- [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^prop-48-1|Proposition §48.1: The Normal Bundle Is a Submanifold]]
- [[§63 Sard's Theorem#^thm-63-3|Theorem §63.3: Sard's Theorem]]
- [[§71 The Exponential Map#^ex-71-5|Example §71.5: Three One-Parameter Subgroups of SL(2,ℝ)]]
- [[§88 Homotopy Invariance of De Rham Cohomology#^prop-88-11|Proposition §88.11: Hypersurfaces Tangent to the Kernel of a Closed One-Form]]

## Connections
- **Used for.** Every fibre of a submersion is a submanifold ([[§38 The Regular Value Theorem for Manifolds#^cor-38-3|§38.3]]), in particular every fibre of a fibration ([[§45 Fibrations#^prop-45-2|§45.2]]). It contains the Euclidean versions, with the same smooth structure and tangent spaces ([[§38 The Regular Value Theorem for Manifolds#^prop-38-4|§38.4]], [[§38 The Regular Value Theorem for Manifolds#^rem-38-1|The Regular Value Theorems — Old and New]]).
- **Proof, and its limits.** Near each point of the level set F is a projection, by the [[Submersion Normal Form]], so the level set is a coordinate slice. Fibres of a submersion can still change type: (x, y) ↦ x on ℝ² ∖ {(0, 1)} has one broken fibre ([[§45 Fibrations#^ex-45-1|Ex. §45.1]]). Even all fibres diffeomorphic does not make a fibration ([[§45 Fibrations#^ex-45-2|Ex. §45.2]]), unless the map is also proper and the base connected ([[§45 Fibrations#^thm-45-3|Ehresmann]]).
- **Same idea elsewhere.** ι_*(T_pS) = ker F_*p generalizes [[Geometric Tangent Space Is the Kernel of the Jacobian]], and dim S = m − n is rank–nullity ([[Fundamental theorem of linear maps]]). The conormal space, of dimension the codimension ([[§37 Regular Submanifolds#^prop-37-13|§37.13]]), is LADR's annihilator ([[§12 Duality#^ladr-3-121|LADR 3.121]], [[§12 Duality#^ladr-3-125|LADR 3.125]]).
- **Later in the notes.** Transversality on manifolds: the preimage of a submanifold under a transverse map is a submanifold of the same codimension ([[§39 Transversality and Lagrange Multipliers#^thm-39-1|Thm. §39.1]]), and this theorem is the case of a point. Sard's theorem ([[§63 Sard's Theorem#^thm-63-3|Thm. §63.3]]) makes regular values, and transversality ([[§64 Parametric Transversality#^thm-64-1|Thm. §64.1]]), generic.
