---
type: subject
discipline: math
course: MATH 591
term: Fall 2026
instructor: Alejandro Uribe
textbook: "Lee, Introduction to Smooth Manifolds (2nd ed.)"
status: current
aliases: ["MATH 591", "Smooth Manifolds", "Introduction to Differentiable Manifolds"]
tags: [subject, differentiable-manifolds]
---
# Differentiable Manifolds

MATH 591, *Introduction to Differentiable Manifolds* (Fall 2026, Alejandro Uribe), a first-year PhD course; text Lee, *Introduction to Smooth Manifolds* (2nd ed.), reference Tu, *An Introduction to Manifolds*. Section numbers §1–§104 are the notes' own; every box ends with its counterpart in Lee (*Lee: …*), and [[Differentiable Manifolds Lee Concordance]] reads the two side by side. [[Differentiable Manifolds Course Log]] records the lectures and the homework. LaTeX source (still being extended during the term): `tex/math591_manifolds_notes.tex`.

## Roadmap
These notes follow the course, and the course builds manifolds in two ways that run as parallel threads. Along the *equations* thread, manifolds are cut out of Euclidean space as level sets: spheres, then $\mathrm{SL}(n,\mathbb{R})$, $\mathrm{O}(n)$, $\mathrm{U}(n)$. Along the *quotients* thread, they are glued together by identifying points: $\mathbb{CP}^n$, orbit spaces, coset spaces $G/H$, Grassmannians. Chapters 1 and 2 develop the two threads side by side, and in Chapters 3 and 4 they part ways over tangent spaces. A manifold built by equations has an ambient space, and its tangent vectors can be taken as velocities inside it (the *geometric* stage). A manifold built by quotients has none, and needs the *abstract* tangent space of derivations. Between them sits a *linear* stage, the linear algebra that both need. The threads meet again in the theorem that the two tangent spaces agree wherever both exist. After that the notes turn to maps and what they build. Submersions come first ([[§36 Submersions|§36]]): their normal form makes the regular value theorem work on any manifold, completing the equations thread in submanifolds ([[§37 Regular Submanifolds|§37]]). Immersions, the maps dual to submersions ([[§40 Immersions|§40]]), lead to embeddings, the immersions whose images are submanifolds ([[§41 Embeddings|§41]]): a regular submanifold is the same thing as the image of an embedding. Then come the bundles: the submersions that are locally products are the fibrations ([[§45 Fibrations|§45]]), and the tangent spaces themselves assemble into one, the tangent bundle ([[§51 The Tangent Bundle|§51]]). (The lectures took fibrations and the tangent bundle before immersions and embeddings; the lecture numbers are kept on every section.) The notes are in four parts. The first map below covers Parts I and II; Parts III and IV, on fields, flows, forms and integration, have a second map further down.

![[m591-0-1.svg]]
*The first map, Parts I and II (Chapters 1–6): the equations thread (teal), the quotients thread (violet), the linear stage (orange), and the bundles (blue); arrow labels are the bridges.*

The labels on the arrows are the bridges. The regular value theorem ([[§7 The Regular Value Theorem|§7]]) turns equations into manifolds, and graph charts ([[Regular Level Sets Are Smooth Manifolds|§20.2]]) make them smooth. The differential between vector spaces ([[§21 Linear Algebra Toolkit|§21]]) gives $T^{\mathrm{geo}}_pM = \ker F'(p)$ ([[Geometric Tangent Space Is the Kernel of the Jacobian|§25.3]]). For the quotient-built manifolds, atlases are written down by hand ([[§17 Differentiable Structures|§17]]), and only the abstract tangent space reaches them. The two tangent spaces are identified by $v \mapsto D_v$ ([[Ambient and Abstract Tangent Spaces Agree|§29.9]]); the abstract differential agrees with the Jacobian ([[§30 The Differential in Coordinates#^prop-30-5|§30.5]]), and on any manifold the matrix of $F_{\ast p}$ in coordinates *is* the Jacobian of the coordinate representation ([[Matrix of the Differential|§30.2]]), because partial derivatives upstairs are defined downstairs ([[§30 The Differential in Coordinates#^prop-30-1|§30.1]]); and every abstract tangent vector is a velocity after all ([[Every Tangent Vector Is a Velocity|§31.4]]). At the bottom, the submersion normal form ([[Submersion Normal Form|§36.6]]) proves the regular value theorem for manifolds ([[Regular Value Theorem for Manifolds|§38.2]]), where the equations thread ends; immersions, whose normal form is the twin of the submersion normal form, have images that are locally submanifolds ([[§40 Immersions|§40]]), and globally so when they are embeddings ([[§41 Embeddings|§41]]); and fibrations and the tangent and cotangent spaces follow as bundles ([[§45 Fibrations|§45]], [[§51 The Tangent Bundle|§51]], [[§52 The Cotangent Bundle|§52]]).

*Parts III and IV.* The second map continues from the bundles. A section of $T^{\ast}M$ is a one-form, and a section of $TM$ is a vector field ([[§53 One-Forms|§53]], [[§56 Vector Fields|§56]]); vector fields act on functions as derivations and have a bracket, and on a Lie group the left-invariant ones form its Lie algebra ([[§58 Lie Bracket and Lie Algebra|§58]], [[§60 Lie Groups and Left-Invariant Vector Fields|§60]]). Sard's theorem ([[§63 Sard's Theorem|§63]]) says that almost every value of a smooth map is regular; with partitions of unity ([[§65 Partitions of Unity|§65]]) it gives the Whitney embedding theorem ([[§66 The Whitney Embedding Theorem|§66]]), and both tools return in Part IV. A vector field is also the velocity field of a flow ([[§69 Maximal Integral Curves and Flows|§69]]), and differentiating along the flow is the Lie derivative ([[§72 Lie Derivatives|§72]]).

Part IV starts again from linear algebra. Stokes' theorem of Calculus III shows that the natural integrands are alternating multilinear forms ([[§73 Stokes' Theorem in Calculus III|§73]]–[[§75 Multilinear Algebra|§75]]), whose product is the wedge product ([[§77 The Wedge Product|§77]]). Placed on the tangent spaces of a manifold, they are the differential forms, with the exterior derivative $d$ and the de Rham cohomology it defines ([[§80 Differential Forms on Manifolds|§80]]–[[§82 De Rham Cohomology|§82]]). Forms and vector fields meet in the contraction, the Lie derivative of forms and Cartan's formula ([[§84 Contraction by Vector Fields|§84]]–[[§87 Cartan's Magic Formula|§87]]), with symplectic geometry as a first application ([[§88 Symplectic and Hamiltonian Vector Fields|§88]]), and these give the homotopy invariance of cohomology ([[§89 Homotopy Invariance of De Rham Cohomology|§89]]). Finally, top-degree forms are integrated over oriented manifolds ([[§90 Orientability|§90]]–[[§92 Orientation Forms|§92]]); integration identifies the top cohomology of a compact, connected, oriented manifold with $\mathbb{R}$ ([[§94 Integration on Top-Degree Cohomology|§94]], [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]]), and this defines the degree of a map, with its applications ([[§96 The Degree of a Map|§96]], [[§97 Properties of the Degree|§97]]). Stokes' theorem needs manifolds with boundary, modelled on the half-space; at a boundary point the tangent space keeps its dimension and splits into vectors tangent to the boundary, inward and outward ([[§99 Manifolds with Boundary|§99]], [[§100 Tangent Spaces at Boundary Points|§100]]). An orientation of $M$ orients $\partial M$, outward vector first ([[§101 Orientation of Manifolds with Boundary|§101]]); with this orientation Stokes' theorem $\int_M d\omega = \int_{\partial M} \omega$ holds, and applied to degree theory it gives Brouwer's fixed point theorem ([[§102 Stokes' Theorem|§102]], [[§103 Applications of Stokes' Theorem|§103]]).

![[m591-0-2.svg]]
*The second map, Parts III and IV (Chapters 7–15): sections of bundles and forms (blue), vector fields and flows (red), linear algebra and analysis (orange). Dashed boxes are entry points from the first map.*

The bridges of the second map. One-forms and vector fields are sections of the bundles of Chapter 6. The Lie derivative of a vector field is the bracket ([[§72 Lie Derivatives#^thm-72-5|§72.5]]), which ties the dynamics of Chapter 10 to the algebra of Chapter 8. Cartan's formula $\mathcal{L}_\mathbf{X} = d\,\iota_\mathbf{X} + \iota_\mathbf{X}\, d$ ([[§87 Cartan's Magic Formula#^thm-87-2|§87.2]]) ties the flows to the forms, and it is the reason why homotopic maps induce the same map on cohomology ([[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5|§89.5]]). A special case of Stokes' theorem, $\int_M d\eta = 0$ ([[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]), makes the integral a function on cohomology, an isomorphism in top degree ([[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]). The degree, defined by integrals, is computed by counting the preimages of a regular value ([[§96 The Degree of a Map#^thm-96-6|§96.6]]), and regular values exist by Sard's theorem ([[§63 Sard's Theorem#^thm-63-3|§63.3]]). Stokes' theorem in full ([[§102 Stokes' Theorem#^thm-102-1|§102.1]]) needs the boundary orientation of Chapter 14, and it returns to the degree: a map that extends over $M$ has degree zero on $\partial M$ ([[§103 Applications of Stokes' Theorem#^thm-103-1|§103.1]]). Each section opens with a line placing it on these maps.

## How the chapters build on each other
Solid arrows: a chapter's proofs rely on the earlier chapter (arrows implied by others are omitted; exact counts are in each chapter note). Dashed arrows labelled "on credit": results used before they are proved (forward references in the notes). Dashed arrows from other subjects: citations of their results, labelled with the number (only arrows with 2 or more citations are drawn).

```mermaid
graph TD
  C1["1 Topological Manifolds"]
  C2["2 Topological Groups and Homogeneous Spaces"]
  C3["3 Smooth Structures"]
  C4["4 Tangent and Cotangent Spaces"]
  C5["5 Submersions, Immersions and Submanifolds"]
  C6["6 Fibrations and Bundles"]
  C7["7 One-Forms and Morse Functions"]
  C8["8 Vector Fields and Lie Groups"]
  C9["9 Sard's Theorem"]
  C10["10 Integral Curves and Flows"]
  C11["11 Multilinear Algebra and the Wedge Product"]
  C12["12 Differential Forms and De Rham Cohomology"]
  C13["13 Orientation and Integration"]
  C14["14 Manifolds with Boundary"]
  C15["15 Stokes' Theorem"]
  X1["Topology (590)"]
  X2["Multivariable Analysis (452)"]
  X3["Linear Algebra (LADR)"]
  X4["Group Theory (493)"]
  X5["Single Variable Analysis (451)"]
  C1 --> C2
  C2 --> C3
  C3 --> C4
  C4 --> C5
  C5 --> C6
  C5 --> C11
  C6 --> C7
  C7 --> C8
  C8 --> C9
  C8 --> C10
  C9 --> C12
  C10 --> C12
  C11 --> C12
  C12 --> C13
  C13 --> C14
  C14 --> C15
  C2 -.->|on credit| C1
  C3 -.->|on credit| C1
  C3 -.->|on credit| C2
  C4 -.->|on credit| C1
  C4 -.->|on credit| C2
  C5 -.->|on credit| C1
  C5 -.->|on credit| C3
  C6 -.->|on credit| C1
  C7 -.->|on credit| C6
  C8 -.->|on credit| C4
  C10 -.->|on credit| C8
  C12 -.->|on credit| C7
  C13 -.->|on credit| C12
  C15 -.->|on credit| C11
  X4 -.->|9| C2
  X4 -.->|7| C5
  X3 -.->|8| C1
  X3 -.->|16| C2
  X3 -.->|10| C3
  X3 -.->|15| C4
  X3 -.->|12| C5
  X3 -.->|2| C8
  X2 -.->|6| C1
  X2 -.->|6| C2
  X2 -.->|12| C3
  X2 -.->|10| C4
  X2 -.->|4| C5
  X2 -.->|2| C8
  X5 -.->|2| C4
  X1 -.->|69| C1
  X1 -.->|15| C2
  X1 -.->|17| C3
  X1 -.->|4| C4
  X1 -.->|38| C5
  X1 -.->|2| C6
  X1 -.->|2| C8
```

## Chapters
**Part I. Topological and Smooth Manifolds**
- [[· 1 Topological Manifolds]]
- [[· 2 Topological Groups and Homogeneous Spaces]]
- [[· 3 Smooth Structures]]

**Part II. Tangent Spaces, Maps and Bundles**
- [[· 4 Tangent and Cotangent Spaces]]
- [[· 5 Submersions, Immersions and Submanifolds]]
- [[· 6 Fibrations and Bundles]]

**Part III. Vector Fields and Flows**
- [[· 7 One-Forms and Morse Functions]]
- [[· 8 Vector Fields and Lie Groups]]
- [[· 9 Sard's Theorem]]
- [[· 10 Integral Curves and Flows]]

**Part IV. Differential Forms and Integration**
- [[· 11 Multilinear Algebra and the Wedge Product]]
- [[· 12 Differential Forms and De Rham Cohomology]]
- [[· 13 Orientation and Integration]]
- [[· 14 Manifolds with Boundary]]
- [[· 15 Stokes' Theorem]]

## Planned topics (syllabus)
Smooth manifolds ✓; tangent and cotangent bundles ✓; submanifolds ✓; immersions and submersions ✓; transversality ✓ ([[§26 Transversality|§26]] in Euclidean space, [[§64 Parametric Transversality|§64]]); vector fields ✓ ([[§56 Vector Fields|§56]]–[[§59 Related Vector Fields|§59]]); Lie groups and algebras ✓ ([[§60 Lie Groups and Left-Invariant Vector Fields|§60]]–[[§61 Lie Group Morphisms and Linear Groups|§61]], the exponential map [[§71 The Exponential Map|§71]]); Sard's theorem ✓ ([[§62 Sets of Measure Zero|§62]]–[[§66 The Whitney Embedding Theorem|§66]], with partitions of unity and the Whitney embedding theorem); integral curves and flows ✓ ([[§67 Integral Curves|§67]]–[[§72 Lie Derivatives|§72]]); differential forms ✓ ([[§75 Multilinear Algebra|§75]]–[[§81 The Exterior Derivative|§81]]); de Rham cohomology ✓ ([[§82 De Rham Cohomology|§82]]–[[§83 The First Cohomology of the Circle|§83]], [[§89 Homotopy Invariance of De Rham Cohomology|§89]]); orientation and integration ✓ ([[§90 Orientability|§90]]–[[§94 Integration on Top-Degree Cohomology|§94]]); degree theory ✓ ([[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]]–[[§97 Properties of the Degree|§97]]); manifolds with boundary ✓ ([[§99 Manifolds with Boundary|§99]]–[[§101 Orientation of Manifolds with Boundary|§101]]); Stokes' theorem ✓ ([[§102 Stokes' Theorem|§102]], with applications [[§103 Applications of Stokes' Theorem|§103]]); what the course did not do: [[§104 What We Did Not Do|§104]].

## Central results
- [[Topological Invariance of Dimension]] (§2.1)
- [[Connected Manifolds Are Path Connected]] (§2.8)
- [[Hausdorff Criterion for Open Quotients]] (§6.1)
- [[Second Countability of Open Quotients]] (§6.3)
- [[Implicit Function Theorem (vector-valued)]] (§7.2)
- [[Regular Value Theorem (Euclidean)]] (§7.6)
- [[ℂPⁿ Is Hausdorff and Second Countable]] (§9.1)
- [[Jacobi's Formula]] (§12.1)
- [[Classical Groups Are Manifolds]] (§12.6)
- [[Orbit Spaces of Compact Groups Are Hausdorff]] (§13.5)
- [[Homogeneous Spaces Are Coset Spaces]] (§15.3)
- [[Unique Maximal Atlas]] (§17.6)
- [[Smoothness Is Chart-Independent]] (§19.2)
- [[Regular Level Sets Are Smooth Manifolds]] (§20.2)
- [[Non-Degenerate Pairings]] (§21.5)
- [[Geometric Tangent Space Is the Kernel of the Jacobian]] (§25.3)
- [[Transverse Preimage Theorem]] (§26.1)
- [[Chain Rule for Differentials]] (§28.6)
- [[Hadamard's Lemma]] (§29.5)
- [[Basis Theorem for Tangent Spaces]] (§29.8)
- [[Ambient and Abstract Tangent Spaces Agree]] (§29.9)
- [[Matrix of the Differential]] (§30.2)
- [[Every Tangent Vector Is a Velocity]] (§31.4)
- [[Cotangent Space from Germs]] (§34.4)
- [[Local Diffeomorphism Criterion]] (§35.2)
- [[Submersion Normal Form]] (§36.6)
- [[Regular Value Theorem for Manifolds]] (§38.2)
- [[Transverse Preimage Theorem for Manifolds]] (§39.1)
- [[Immersion Normal Form]] (§40.1)
- [[Images of Embeddings Are Submanifolds]] (§41.1)
- [[Injective Proper Immersions Are Embeddings]] (§41.11)
- [[SU(2) Is a Double Cover of SO(3)]] (§44.5)
- [[Smooth Manifold Chart Lemma]] (§51.2)
- [[Tangent Bundle Is a Smooth Manifold]] (§51.3)
- [[The Lie Algebra Is the Tangent Space at the Identity]] (§60.9)
- [[Sard's Theorem]] (§63.3)
- [[Parametric Transversality Theorem]] (§64.1)
- [[Manifolds Are Paracompact]] (§65.5)
- [[Existence of Partitions of Unity]] (§65.7)
- [[Existence of Exhaustion Functions]] (§65.13)
- [[Whitney Embedding Theorem]] (§66.11)
- [[Local Existence and Uniqueness of Integral Curves]] (§68.2)
- [[Uniqueness of Integral Curves]] (§68.3)
- [[Fundamental Theorem on Flows]] (§69.4)
- [[Group Law of a Flow]] (§69.5)
- [[Uniform Time Lemma]] (§70.1)
- [[Vector Fields on Compact Manifolds Are Complete]] (§70.2)
- [[Every Smooth R-Action Has a Generator]] (§70.9)
- [[Naturality of Integral Curves]] (§70.10)
- [[Left-Invariant Vector Fields Are Complete]] (§70.11)
- [[One-Parameter Subgroups Are Integral Curves Through the Identity]] (§71.1)
- [[The Lie Group Exponential Is a Local Diffeomorphism]] (§71.13)
- [[The Lie Derivative Is the Bracket]] (§72.5)
- [[Commuting Vector Fields Have Commuting Flows]] (§72.8)
- [[Stokes' Theorem for Manifolds with Boundary]] (§102.1)
- [[Brouwer Fixed Point Theorem in All Dimensions]] (§103.3)

## Summaries
- [[Differentiable Manifolds Midterm Review]]: midterm plan and checklist (definitions, core proofs, strategies, counterexamples, past exams), with [[Differentiable Manifolds HW Drill]] (every homework problem broken into small questions) and [[Differentiable Manifolds Notes Drill]] (definitions, core proofs, class exercises, equivalences).
- [[Differentiable Manifolds Lee Concordance]]: notation, where the course's route differs from Lee's, the chapter map, and every Lee result cited in these notes with its counterpart here.
- [[Differentiable Manifolds Course Log]]: lectures and homework, and where each is in these notes.

## Prerequisites from other subjects
The results from other subjects that this course's proofs and definitions cite most, with the number of citing items. Chapter 1 re-proves much of [[Topology]] (the point-set review, subspaces, products, quotients) and §21 is a linear-algebra toolkit whose home is [[Linear Algebra]] 3E–3F; their Connections callouts point to those homes.

**[[Topology]]**
- [[Heine–Borel Theorem]] (10)
- [[§10 Continuous Functions#^thm-10-4|Theorem §10.4: Rules for Continuous Functions]] (8)
- [[Continuous Image of a Compact Space is Compact]] (7)
- [[Compact Subspace of a Hausdorff Space is Closed]] (5)
- [[§15 Connected Spaces#^def-15-2|Definition §15.2: Connected Space]] (5)
- [[§11 Product Topology on Arbitrary Products#^thm-11-1|Theorem §11.1: Continuity into Product Spaces]] (5)
- [[§10 Continuous Functions#^def-10-1|Definition §10.1: Continuous Function]] (4)
- [[Bijection from Compact to Hausdorff is a Homeomorphism]] (4)

**[[Multivariable Analysis]]**
- [[Multivariable Chain Rule]] (25)
- [[Inverse Function Theorem (several variables)]] (4)
- [[Schwarz–Clairaut Theorem]] (3)
- [[Polar and spherical coordinates]] (2)
- [[§3 Continuity and Limits of Functions#^thm-3-2|Theorem §3.2: Product of Continuous Functions]] (2)
- [[Implicit Function Theorem]] (1)
- [[§3 Continuity and Limits of Functions#^thm-3-1|Theorem §3.1: Sum and Difference of Continuous Functions]] (1)
- [[§3 Continuity and Limits of Functions#^thm-3-3|Theorem §3.3: Quotient of Continuous Functions]] (1)

**[[Linear Algebra]]**
- [[Fundamental theorem of linear maps]] (7)
- [[§37 Determinants#^ladr-9-49|Theorem 9.49: Determinant is multiplicative]] (6)
- [[Injectivity is equivalent to surjectivity (if dim V = dim W ＜ ∞)]] (5)
- [[Invertible ⟺ nonzero determinant]] (4)
- [[§9 Matrices#^ladr-3-57|Theorem 3.57: Column rank equals row rank]] (3)
- [[§37 Determinants#^ladr-9-56|Theorem 9.56: Determinant of transpose, dual, or adjoint]] (3)
- [[Linear map lemma]] (3)
- [[§37 Determinants#^ladr-9-46|Theorem 9.46: Formula for determinant of a matrix]] (2)

**[[Group Theory]]**
- [[§15 Homomorphisms#^def-15-1|Definition §15.1: Group Homomorphism]] (5)
- [[§4 Subgroups#^def-4-1|Definition §4.1: Subgroup]] (3)
- [[§21 The Sign Homomorphism and the Alternating Group#^cor-21-4|Corollary §21.4: Parity of a Permutation]] (1)
- [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|Theorem §21.2: Three Formulas for the Sign]] (1)
- [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|Theorem §21.3: The Sign Is a Homomorphism]] (1)
- [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-7|Theorem §21.7: Generators of Sₙ]] (1)
- [[§24 Equivalence Relations and Partitions#^prop-24-1|Proposition §24.1: Equivalence Classes Partition a Set]] (1)
- [[§28 Left and Right Cosets#^def-28-2|Definition §28.2: Left and Right Cosets]] (1)

**[[Single Variable Analysis]]**
- [[§28 Basic Properties of the Derivative#^thm-28-2|Theorem §28.2: Arithmetic of Derivatives]] (1)
- [[§31 Taylor's Theorem#^ex-31-3|Example §31.3: A Smooth Function That Is Not Its Taylor Series]] (1)
- [[Fundamental Theorem of Calculus]] (1)

## Workhorse examples
- [[The line with two origins]]: second countable and locally Euclidean but not Hausdorff, built from neighborhoods and as a quotient
- [[Spheres Sⁿ]]: hemisphere charts, regular level set, tangent space, homogeneous space, cover of projective space
- [[The circle S¹]]: three compatible atlases, no single chart, U(1) and ℝ/ℤ, covered by ℝ
- [[Real and complex projective spaces]]: the model quotient manifolds, with homogeneous-coordinate charts
- [[The Hopf fibration]]: S²ⁿ⁺¹ → ℂPⁿ as quotient, orbit map, submersion and fibration without a section
- [[Classical groups O(n), U(n), SL(n,ℝ)]]: matrix groups as level sets, with dimensions, tangent spaces and actions
- [[Grassmannians]]: k-planes in ℝⁿ as the homogeneous space O(n)/(O(k) × O(n−k))
