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

MATH 556, *Applied Functional Analysis* (Fall 2026, Sijue Wu); text Lax, *Functional Analysis* (mainly Chapters 1, 3, 5, 6, 8, 10, 15, 17 and 20–22). Prerequisites: linear algebra, some complex analysis, advanced calculus; Lebesgue theory is not assumed. Section numbers §1–§62 are the notes' own; every box with a counterpart in Lax ends with it (*Lax: …*), and [[Functional Analysis Lax Concordance]] reads the two side by side. [[Functional Analysis Problem-Solving Techniques]] collects the recurring proof strategies; [[Functional Analysis Course Log]] records the lectures and the homework. LaTeX source (complete through the last lecture, Lecture 27): `tex/math556_notes.tex`.

## Roadmap
The course moves through four stages of structure: pure algebra, with no topology at all (Chapters 1–2); a norm, bringing distance, limits and completeness (Chapters 3–4); an inner product, bringing angles and orthogonality (Chapter 5); and bounded linear maps between such spaces, with their duals, inverses, spectra and compactness (Chapters 6–10). Six threads run across the stages, and most theorems of the course are a step along one of them or a point where two of them meet:
- **Functionals**: linear functionals are constructed by Hahn–Banach in the algebraic stage and, on a Hilbert space, are all identified by the Riesz representation theorem; among maps they form the dual space, which tests weak convergence and defines the transpose.
- **Convexity**: convex sets correspond to positive homogeneous subadditive functions through the gauge; a norm is the gauge of its unit ball; in a Hilbert space a closed convex set has closest points; in a normed space bounded functionals separate closed convex sets from points, which gives Mazur's theorem and closest points in reflexive spaces.
- **Completeness**: limits must be produced, not assumed — the completion, the Banach spaces $\ell^p$ and $L^p$, the convergence of orthonormal expansions, and then Baire's theorem with its consequences for maps: the open mapping, closed graph and uniform boundedness theorems.
- **Dimension**: what survives from finite dimensions and what fails — only finite sums in a bare linear space, equivalence of all norms in finite dimensions, countable orthonormal bases, and operators of finite rank, whose limits are the compact operators into a Hilbert space.
- **Compactness**: the unit ball of an infinite-dimensional space is not compact; weak and weak-$\ast$ convergence recover convergent subsequences (Helly, Eberlein), and compact operators are those that restore compactness, together with their transposes (Schauder); for them linear equations and spectra are as in finite dimensions (Fredholm, Riesz–Schauder).
- **Invertibility**: when $Mx = y$ can be solved stably — Banach's inverse mapping theorem, the Neumann series, the resolvent and the spectrum, the spectral radius, the spectrum of the transpose, and for compact operators the Fredholm alternative and the Riesz–Schauder theorem.

In the maps stage, [[· 6 Bounded Linear Maps|Chapter 6]] begins the study of linear maps between normed spaces, and [[· 7 Inverses, Open Maps, and Baire Category|Chapter 7]] asks when $Mx = y$ can be solved stably (Banach's inverse mapping theorem, the Baire category theorem), and [[· 8 Weak Convergence|Chapter 8]] weakens convergence to recover some of the compactness lost in infinite dimensions (weak and weak-star convergence, Mazur's theorem; the theorems of Helly and Eberlein on convergent subsequences, closest points in reflexive spaces; the three modes of convergence of operators and the transpose of a bounded map), and [[· 9 Spectral Theory|Chapter 9]] begins spectral theory (Dunford's theorem on weakly analytic vector-valued functions; the resolvent and the spectrum of an operator, with its point, continuous and residual parts; the geometric series for operators, by which the resolvent set is open and the resolvent analytic; the spectrum is nonempty, closed and bounded; the spectral radius formula, and the spectrum of the left shift), and [[· 10 Compact Operators|Chapter 10]] introduces the compact operators (precompact sets, operators of finite rank and their limits, integral operators with continuous kernel, weak convergence turned into strong convergence), proves Schauder's theorem (an operator is compact exactly when its transpose is), approximates compact operators into a Hilbert space by operators of finite rank, shows that an operator and its transpose have the same spectrum, and ends with the spectral theory of compact operators: the Fredholm alternative for $I - K$ and the Riesz–Schauder theorem.

The line under each section heading records its stage and thread. [[· 11 Functional Analysis and Quantum Mechanics|Chapter 11]] is a companion, not course material: it translates the results into the language of quantum mechanics.

![[m556-0-1.svg]]
*The roadmap: the six threads (rows) through the four stages (columns). Solid arrows follow a thread from one stage to the next; dashed red arrows mark where threads meet: the separation theorem (Hahn–Banach applied to a gauge), the projection theorem (convexity needing completeness), the Riesz representation theorem (built on the orthogonal decomposition), the compactness theorems for duals and transposes (Eberlein, Schauder), Banach's inverse mapping theorem (Baire's theorem applied to invertibility), the spectrum of the transpose, and the approximation of compact operators by operators of finite rank.*

The boxes, as links: **Functionals**: [[§3 Linear Maps, Convexity, and Linear Functionals|§3]], [[§5 Statement and Motivation#^thm-5-3|Thm. §5.3]], [[§11 Normed Linear Spaces#^prop-11-1|Prop. §11.1]], [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Thm. §26.5]], [[§31 Dual Spaces|§31]], [[§37 Separable Duals and Reflexive Spaces|§37]], [[§43 Weak Convergence|§43]], [[§47 The Transpose#^def-47-1|Def. §47.1]]; **Compactness**: [[§20 Compactness and the Unit Ball#^thm-20-5|Thm. §20.5]], [[§45 Weak Sequential Compactness#^thm-45-1|Thm. §45.1]], [[§45 Weak Sequential Compactness#^thm-45-4|Thm. §45.4]], [[§52 Compact Operators#^def-52-2|Def. §52.2]], [[§54 Schauder's Theorem#^thm-54-4|Thm. §54.4]]; **Convexity**: [[§7 Convex Sets and the Gauge|§7]], [[§8 The Hyperplane Separation Theorem#^thm-8-1|Thm. §8.1]], [[§11 Normed Linear Spaces#^prop-11-1|Prop. §11.1]], [[§25 Projection and Orthogonal Decomposition#^thm-25-2|Thm. §25.2]], [[§43 Weak Convergence#^thm-43-8|Thm. §43.8]], [[§43 Weak Convergence#^thm-43-12|Thm. §43.12]], [[§45 Weak Sequential Compactness#^thm-45-11|Thm. §45.11]]; **Completeness**: [[§13 The Completion of a Normed Space#^thm-13-1|Thm. §13.1]], [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-5|Thm. §18.5]], [[§19 The Function Spaces Lᵖ(Ω)#^thm-19-3|Thm. §19.3]], [[§25 Projection and Orthogonal Decomposition#^thm-25-4|Thm. §25.4]], [[§27 Orthonormal Sets and Bases#^prop-27-6|Prop. §27.6]], [[§40 The Baire Category Theorem#^thm-40-4|Thm. §40.4]], [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-2|Thm. §41.2]], [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-4|Thm. §41.4]], [[§42 Uniform Boundedness and Approximation#^thm-42-6|Thm. §42.6]]; **Invertibility**: [[§39 Solving Mx = y#^thm-39-2|Thm. §39.2]], [[§50 Elementary Spectral Theory#^thm-50-9|Thm. §50.9]], [[§51 The Spectral Radius#^thm-51-4|Thm. §51.4]], [[§56 The Spectrum of the Transpose#^thm-56-4|Thm. §56.4]], [[§57 The Fredholm Alternative#^thm-57-13|Thm. §57.13]], [[§58 The Spectrum of a Compact Operator#^thm-58-2|Thm. §58.2]]; **Dimension**: [[§1 Linear Spaces#Linear Span|§1.4]], [[§14 New Normed Spaces from Old#^thm-14-4|Thm. §14.4]], [[§27 Orthonormal Sets and Bases#^thm-27-8|Thm. §27.8]], [[§52 Compact Operators#^def-52-3|Def. §52.3]], [[§55 Approximation by Operators of Finite Rank#^thm-55-2|Thm. §55.2]].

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
```

## Chapters
**Part I. Spaces: Algebra, Norms and Inner Products**
- [[· 1 Linear Spaces]]
- [[· 2 The Hahn–Banach Theorem]]
- [[· 3 Normed Linear Spaces]]
- [[· 4 Infinite-Dimensional Spaces꞉ ℓᵖ, Lᵖ, and Compactness]]
- [[· 5 Inner Product Spaces]]

**Part II. Bounded Linear Maps**
- [[· 6 Bounded Linear Maps]]
- [[· 7 Inverses, Open Maps, and Baire Category]]

**Part III. Weak Convergence, Spectra and Compact Operators**
- [[· 8 Weak Convergence]]
- [[· 9 Spectral Theory]]
- [[· 10 Compact Operators]]

**Companion and appendices**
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
- [[Closed Subspaces of Reflexive Spaces are Reflexive]] (§37.10)
- [[Banach's Inverse Mapping Theorem]] (§39.2)
- [[Baire Category Theorem]] (§40.4)
- [[Open Mapping Theorem]] (§41.2)
- [[Closed Graph Theorem]] (§41.4)
- [[Uniform Boundedness Principle]] (§42.6)
- [[Banach–Steinhaus Theorem]] (§42.7)
- [[Lax Equivalence Theorem]] (§42.9)
- [[Criterion for Weak Convergence]] (§43.5)
- [[Hyperplane Separation in a Normed Space]] (§43.8)
- [[Mazur's Theorem]] (§43.12)
- [[Helly's Theorem]] (§45.1)
- [[Eberlein's Theorem]] (§45.4)
- [[Alaoglu's Theorem]] (§45.10)
- [[Closest Point in a Reflexive Space]] (§45.11)
- [[Hilbert–Schmidt Operators Are Bounded]] (§47.4)
- [[The Transpose Has the Same Norm]] (§47.7)
- [[Null Spaces and Ranges of a Map and its Transpose]] (§47.9)
- [[Dunford's Theorem]] (§48.3)
- [[Neumann Series]] (§50.3)
- [[First Resolvent Identity]] (§50.7)
- [[The Spectrum Is Nonempty, Closed and Bounded]] (§50.9)
- [[Spectral Radius Formula]] (§51.4)
- [[Properties of Compact Operators]] (§52.5)
- [[Arzelà–Ascoli Theorem]] (§53.1)
- [[Compact Operators Turn Weak Convergence into Strong Convergence]] (§53.3)
- [[Schauder's Theorem]] (§54.4)
- [[Compact Operators into a Hilbert Space Are Limits of Operators of Finite Rank]] (§55.2)
- [[An Operator and Its Transpose Have the Same Spectrum]] (§56.4)
- [[The Fredholm Alternative]] (§57.13)
- [[The Riesz–Schauder Theorem]] (§58.2)

## Summaries
- [[Functional Analysis Lax Concordance]]: notation, where the course's route differs from Lax's, the chapter map, and every Lax result cited in these notes with its counterpart here.
- [[Functional Analysis Problem-Solving Techniques]]: 44 recurring proof strategies, each with the homework and lecture results that use it.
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
