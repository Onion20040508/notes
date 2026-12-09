---
type: subject
discipline: math
course: MATH 556
term: Fall 2026
instructor: Sijue Wu
textbook: "Lax, Functional Analysis"
status: current
aliases: ["MATH 556", "Applied Functional Analysis"]
tags: [subject, functional-analysis]
---
# Functional Analysis

MATH 556, *Applied Functional Analysis* (Fall 2026, Sijue Wu); text Lax, *Functional Analysis* (Chapters 1, 3, 5, 6 and 15). Prerequisites: linear algebra, some complex analysis, advanced calculus; Lebesgue theory is not assumed. Section numbers §1–§58 are the notes' own; every box with a counterpart in Lax ends with it (*Lax: …*), and [[Functional Analysis Lax Concordance]] reads the two side by side. [[Functional Analysis Problem-Solving Techniques]] collects the recurring proof strategies; [[Functional Analysis Course Log]] records the lectures and the homework. LaTeX source (still being extended during the term): `tex/math556_notes.tex`.

## Roadmap
The course moves through three stages of structure on a linear space: pure algebra, with no topology at all (Chapters 1–2); a norm, bringing distance, limits and completeness (Chapters 3–4); and an inner product, bringing angles and orthogonality (Chapter 5). Four threads run across the stages, and most theorems of the course are a step along one of them or a point where two of them meet: [[· 6 Bounded Linear Maps|Chapter 6]] begins the study of linear maps between normed spaces, and [[· 7 Inverses, Open Maps, and Baire Category|Chapter 7]] asks when $Mx = y$ can be solved stably (Banach's inverse mapping theorem, the Baire category theorem), and [[· 8 Weak Convergence|Chapter 8]] weakens convergence to recover some of the compactness lost in infinite dimensions (weak and weak-star convergence, Mazur's theorem; the theorems of Helly and Eberlein on convergent subsequences, closest points in reflexive spaces; the three modes of convergence of operators and the transpose of a bounded map), and [[· 9 Spectral Theory|Chapter 9]] begins spectral theory (Dunford's theorem on weakly analytic vector-valued functions; the resolvent and the spectrum of an operator, with its point, continuous and residual parts; the geometric series for operators, by which the resolvent set is open and the resolvent analytic; the spectrum is nonempty, closed and bounded; the spectral radius formula, and the spectrum of the left shift), and [[· 10 Compact Operators|Chapter 10]] introduces the compact operators (precompact sets, operators of finite rank and their limits, integral operators with continuous kernel, weak convergence turned into strong convergence), proves Schauder's theorem (an operator is compact exactly when its transpose is), approximates compact operators into a Hilbert space by operators of finite rank, and shows that an operator and its transpose have the same spectrum.
- **Functionals**: linear functionals are constructed by Hahn–Banach in the algebraic stage and, on a Hilbert space, are all identified by the Riesz representation theorem.
- **Convexity**: convex sets correspond to positive homogeneous subadditive functions through the gauge; a norm is the gauge of its unit ball; in a Hilbert space a closed convex set has closest points.
- **Completeness**: limits must be produced, not assumed — the completion, the Banach spaces $\ell^p$ and $L^p$, and the convergence of orthonormal expansions.
- **Dimension**: what survives from finite dimensions and what fails — only finite sums in a bare linear space, equivalence of all norms in finite dimensions, the non-compact unit ball, countable orthonormal bases.

The line under each section heading records its stage and thread. [[· 11 Functional Analysis and Quantum Mechanics|Chapter 11]] is a companion, not course material: it translates the results into the language of quantum mechanics.

![[m556-0-1.svg]]
*The roadmap: the four threads (rows) through the three stages (columns). Solid arrows follow a thread from one stage to the next; dashed red arrows mark where threads meet: the separation theorem (Hahn–Banach applied to a gauge), the projection theorem (convexity needing completeness), and the Riesz representation theorem (built on the orthogonal decomposition).*

The boxes, as links: linear functionals ([[§3 Linear Maps, Convexity, and Linear Functionals|§3]]); [[Hahn–Banach Theorem|Hahn–Banach, §5.2]]; [[Norms Are Gauges|a norm is an admissible p, §11.1]]; [[Riesz Representation Theorem (Hilbert spaces)|Riesz representation, §26.4]]; the gauge ([[§7 Convex Sets and the Gauge|§7]]); [[Hyperplane Separation Theorem|separation, §8.1]]; [[Closest Point in a Closed Convex Set|closest point, §25.2]]; [[Completion of a Normed Space|completion, §13.1]]; [[ℓᵖ Is a Banach Space|§18.5]] and [[§19 The Function Spaces Lᵖ(Ω)#^thm-19-3|§19.3]]; [[Orthogonal Decomposition Theorem|orthogonal decomposition, §25.4]]; [[§27 Orthonormal Sets and Bases#^prop-27-6|expansions converge, §27.6]]; only finite sums ([[§1 Linear Spaces#Linear Span|§1.4]]); [[All Norms on a Finite-Dimensional Space Are Equivalent|§14.3]]; [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact|§20.5]]; [[Characterizations of an Orthonormal Basis|Bessel, Parseval, orthonormal bases, §27.8]].

## How the chapters build on each other
Solid arrows: a chapter's proofs rely on the earlier chapter (arrows implied by others are omitted; exact counts are in each chapter note). Dashed arrows labelled "on credit": results used before they are proved (forward references in the notes). Dashed arrows from other subjects: citations of their results, labelled with the number (only arrows with 2 or more citations are drawn).

```mermaid
graph TD
  C1["1 Linear Spaces"]
  C2["2 The Hahn–Banach Theorem"]
  C3["3 Normed Linear Spaces"]
  C4["4 Infinite-Dimensional Spaces: ℓᵖ, Lᵖ, and Compactness"]
  C5["5 Inner Product Spaces"]
  C6["6 Bounded Linear Maps"]
  C7["7 Inverses, Open Maps, and Baire Category"]
  C8["8 Weak Convergence"]
  C9["9 Spectral Theory"]
  C10["10 Compact Operators"]
  C11["11 Functional Analysis and Quantum Mechanics"]
  X1["Linear Algebra (LADR)"]
  X2["Measure Theory (551)"]
  X3["Topology (590)"]
  X4["Single Variable Analysis (451)"]
  X5["Multivariable Analysis (452)"]
  C1 --> C2
  C2 --> C3
  C3 --> C4
  C4 --> C5
  C5 --> C6
  C6 --> C7
  C7 --> C8
  C8 --> C9
  C8 --> C11
  C9 --> C10
  C2 -.->|on credit| C1
  C3 -.->|on credit| C2
  C4 -.->|on credit| C3
  C5 -.->|on credit| C1
  C5 -.->|on credit| C4
  C6 -.->|on credit| C2
  C6 -.->|on credit| C5
  X1 -.->|2| C6
  X2 -.->|12| C4
  X2 -.->|13| C5
  X2 -.->|13| C6
  X2 -.->|3| C8
  X2 -.->|3| C11
  X5 -.->|2| C6
  X4 -.->|2| C2
  X4 -.->|10| C3
  X4 -.->|11| C4
  X4 -.->|6| C5
  X4 -.->|11| C6
  X4 -.->|2| C10
```

## Chapters
- [[· 1 Linear Spaces]]
- [[· 2 The Hahn–Banach Theorem]]
- [[· 3 Normed Linear Spaces]]
- [[· 4 Infinite-Dimensional Spaces꞉ ℓᵖ, Lᵖ, and Compactness]]
- [[· 5 Inner Product Spaces]]
- [[· 6 Bounded Linear Maps]]
- [[· 7 Inverses, Open Maps, and Baire Category]]
- [[· 8 Weak Convergence]]
- [[· 9 Spectral Theory]]
- [[· 10 Compact Operators]]
- [[· 11 Functional Analysis and Quantum Mechanics]] (companion chapter, not lecture material)

## Central results
- [[Every Subspace Has a Complement]] (§2.4)
- [[X ≅ X∕Y ⊕ Y]] (§2.7)
- [[Hahn–Banach Theorem]] (§5.3)
- [[One-Step Extension Lemma]] (§6.1)
- [[Zorn's Lemma]] (§6.2)
- [[The Gauge Is Positive Homogeneous and Subadditive]] (§7.6)
- [[Interior Points via the Gauge]] (§7.7)
- [[Hyperplane Separation Theorem]] (§8.1)
- [[Complex Hahn–Banach Theorem]] (§9.2)
- [[Norms Are Gauges]] (§11.1)
- [[Continuous Functions with the Sup Norm Form a Banach Space]] (§12.1)
- [[Completion of a Normed Space]] (§13.1)
- [[All Norms on a Finite-Dimensional Space Are Equivalent]] (§14.4)
- [[Quotient Norm]] (§14.9)
- [[ℓᵖ Is a Banach Space]] (§18.5)
- [[Riesz's Lemma]] (§20.2)
- [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]] (§20.5)
- [[Jordan–von Neumann Theorem]] (§24.2)
- [[Closest Point in a Closed Convex Set]] (§25.2)
- [[Orthogonal Decomposition Theorem]] (§25.4)
- [[Riesz Representation Theorem (Hilbert spaces)]] (§26.5)
- [[Bessel's Inequality]] (§27.5)
- [[Characterizations of an Orthonormal Basis]] (§27.8)
- [[Existence of Orthonormal Bases]] (§28.1)
- [[Separable Hilbert Spaces Have Countable Orthonormal Bases]] (§28.3)
- [[Bounded Linear Maps Are Continuous]] (§30.2)
- [[Bounded Linear Maps into a Banach Space Form a Banach Space]] (§30.8)
- [[Bounded Sesquilinear Forms Are Bounded Operators]] (§32.1)
- [[Lax–Milgram Theorem]] (§32.2)
- [[Poincaré Inequality]] (§33.11)
- [[Weak Solutions of the Dirichlet Problem]] (§34.3)
- [[Radon–Nikodym Theorem]] (§35.1)
- [[Hahn–Banach Theorem for Normed Spaces]] (§36.1)
- [[The Norm as a Maximum over the Dual]] (§36.2)
- [[The Dual of ℓᵖ]] (§36.4)
- [[Distance to a Subspace via Functionals]] (§36.10)
- [[Spanning Criterion]] (§37.1)
- [[Separable Dual Implies Separable Space]] (§37.3)
- [[Closed Subspaces of Reflexive Spaces are Reflexive]] (§37.8)
- [[Banach's Inverse Mapping Theorem]] (§39.2)
- [[Baire Category Theorem]] (§40.4)
- [[Open Mapping Theorem]] (§41.2)
- [[Closed Graph Theorem]] (§41.4)
- [[Uniform Boundedness Principle]] (§42.6)
- [[Banach–Steinhaus Theorem]] (§42.7)
- [[Lax Equivalence Theorem]] (§42.9)
- [[Criterion for Weak Convergence]] (§43.5)
- [[Hyperplane Separation in a Normed Space]] (§43.8)
- [[Mazur's Theorem]] (§43.10)
- [[Helly's Theorem]] (§44.1)
- [[Eberlein's Theorem]] (§44.4)
- [[Alaoglu's Theorem]] (§44.9)
- [[Closest Point in a Reflexive Space]] (§44.10)
- [[Hilbert–Schmidt Operators Are Bounded]] (§46.3)
- [[The Transpose Has the Same Norm]] (§46.5)
- [[Null Spaces and Ranges of a Map and its Transpose]] (§46.7)
- [[Dunford's Theorem]] (§47.3)
- [[Neumann Series]] (§49.3)
- [[First Resolvent Identity]] (§49.6)
- [[The Spectrum Is Nonempty, Closed and Bounded]] (§49.8)
- [[Spectral Radius Formula]] (§50.4)
- [[Properties of Compact Operators]] (§51.5)
- [[Arzelà–Ascoli Theorem]] (§51.10)
- [[Compact Operators Turn Weak Convergence into Strong Convergence]] (§51.12)
- [[Schauder's Theorem]] (§52.5)
- [[Compact Operators into a Hilbert Space Are Limits of Operators of Finite Rank]] (§53.2)
- [[An Operator and Its Transpose Have the Same Spectrum]] (§54.4)

## Summaries
- [[Functional Analysis Lax Concordance]]: notation, where the course's route differs from Lax's, the chapter map, and every Lax result cited in these notes with its counterpart here.
- [[Functional Analysis Problem-Solving Techniques]]: fifteen recurring proof strategies, each with the homework and lecture results that use it.
- [[Functional Analysis Course Log]]: lectures and homework, and where each is in these notes.

## Prerequisites from other subjects
The results from other subjects that this course's proofs and definitions cite most, with the number of citing items. Chapters 1 and 5 re-prove in infinite dimensions much of [[Linear Algebra]] (quotients, complements, inner products, orthogonal complements, Riesz representation); Chapter 4 re-proves or cites the $L^p$ theory of [[Measure Theory]] §34–§35. Their Connections callouts point to those homes.

**[[Linear Algebra]]**
- [[§4 Span and Linear Independence#^ladr-2-22|Theorem 2.22: Length of linearly independent list ≤ length of spanning list]] (1)
- [[Triangle inequality]] (1)
- [[§5 Bases#^ladr-2-26|Definition 2.26: Basis]] (1)
- [[§6 Dimension#^ladr-2-35|Definition 2.35: Dimension, dim V]] (1)

**[[Measure Theory]]**
- [[Countable Union of Countable Sets is Countable]] (5)
- [[Dominated Convergence Theorem]] (4)
- [[§35 Lᵖ as a Banach Space#^thm-35-12|Theorem §35.12: Density in Lᵖ]] (3)
- [[Minkowski's Inequality]] (2)
- [[Monotone Convergence Theorem (Lebesgue)]] (2)
- [[Riesz–Fischer Theorem]] (2)
- [[§3 Countability of Rationals and Unions#^cor-3-2|Corollary §3.2: ℚ is countable]] (2)
- [[§13 Approximation and Continuity of Measure#^prop-13-4|Proposition §13.4: Continuity of Measure from Below]] (2)

**[[Topology]]**
- [[§19 Limit Point Compactness#^thm-19-4|Theorem §19.4: Equivalence for Metrizable Spaces]] (1)
- [[§18 Compact Spaces#^thm-18-3|Theorem §18.3: Continuous Image of Compact is Compact]] (1)

**[[Single Variable Analysis]]**
- [[§10a Cauchy Sequences#^thm-10a-3|Theorem §10a.3: Cauchy Implies Convergent]] (7)
- [[Bolzano–Weierstrass Theorem]] (4)
- [[§34 Fundamental Theorem of Calculus#^thm-34-1|Theorem §34.1: Fundamental Theorem of Calculus I]] (4)
- [[§33 Properties of the Riemann Integral#^thm-33-3|Theorem §33.3: Monotonicity of the Integral]] (3)
- [[§34 Fundamental Theorem of Calculus#^thm-34-3|Theorem §34.3: Integration by Parts]] (3)
- [[Fundamental Theorem of Calculus]] (2)
- [[§27 Weierstrass's Approximation Theorem (Not Covered)]] (2)
- [[§33 Properties of the Riemann Integral#^thm-33-4|Theorem §33.4: Absolute Values]] (2)

**[[Multivariable Analysis]]**
- [[§28 The Divergence Theorem in Higher Dimensions and Green's Identities#^thm-28-1|Theorem §28.1: Divergence Theorem in ℝⁿ]] (2)

## Workhorse examples
- [[Norms on ℝⁿ and their unit balls]]: the 1-, 2- and max norms; disk, square and diamond as unit balls and gauges
- [[Sequence spaces ℓᵖ]]: nested Banach spaces of sequences; ℓ² the sequence Hilbert space
- [[Standard unit vectors eₙ]]: the separated sequence; non-compact unit ball, inequivalent norms, basis of ℓ²
- [[Finitely supported sequences c₀₀]]: dense but not closed in ℓᵖ; why closedness hypotheses are needed
- [[Continuous functions on a closed interval]]: C[a,b], complete in the sup norm, completed to Lᵖ in the Lᵖ norms
- [[L² function spaces]]: inner product, even and odd functions, Fourier basis, position in quantum mechanics
