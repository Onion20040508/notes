---
type: chapter
subject: "[[Group Theory]]"
chapter: 12
tags: [chapter, group-theory]
---
# 12 Characters
↑ [[Group Theory]]

*Source: Lecture and Worksheet 15 (Mon Nov 9); lecture and Worksheet 16 (Wed Nov 11); lecture (Fri Nov 13); lecture and Worksheet 17 (Mon Nov 16); lecture and Worksheet 18 (Wed Nov 18); lecture (Fri Nov 20); lecture (Mon Nov 23); Problem Sets 10 and 11.*

By [[· 11 Representations and Maschke's Theorem|Chapter 11]], finite-dimensional representations of a finite group break into simple pieces (over $\mathbb{R}$, and over any field in which $|G| \neq 0$). This chapter ([[§66 Invariant Vectors|§66]], [[§67 Characters of Representations|§67]]) starts on the remaining question, what the simple representations are, with the main tool: the character $\chi_V(g) = \operatorname{Tr}\rho_V(g)$. A first use counts the vectors that $G$ fixes. Averaging over a finite group is an idempotent onto them, so they split off as a direct summand, and their number is the average of the character, exactly when the field contains $\mathbb{Q}$. For a permutation representation this count is Burnside's Lemma, and the same averaging, applied to an arbitrary idempotent onto a subrepresentation, is the proof of Maschke's theorem ([[§62 Direct Sums and Maschke's Theorem|§62]]). Characters are constant on conjugacy classes and add over direct sums, so they are recorded in a character table with one column per conjugacy class; despite the name, a character is a homomorphism only in dimension $1$, where it is a character in the sense of Chapter 9. Applied to the representation $\operatorname{Hom}(V, W)$, the same count gives the number of independent homomorphisms between two representations, $\dim \operatorname{Hom}_G(V, W) = \frac{1}{|G|}\sum_g \chi_V(g)\chi_W(g^{-1})$ ([[§68 Homomorphisms Between Representations|§68]]). The factor $\chi_V(g^{-1})$ in this count is the character of the dual representation $V^\vee$, on which $g$ acts by the inverse transpose of its matrix on $V$ ([[§69 Dual Representations|§69]]). Combined with the decomposition into simple representations, the count becomes a dot product of multiplicities: by Schur's Lemma, non-isomorphic simple representations admit only the zero homomorphism, and over $\mathbb{C}$ the homomorphisms from a simple representation to itself are the multiples of the identity ([[§70 Schur's Lemma and Multiplicities|§70]]). In the character table, with one column per conjugacy class and one row per simple representation, this says that the rows are orthogonal for a pairing of class functions; hence they are linearly independent, and there are at most as many simple representations as conjugacy classes ([[§71 The Character Table|§71]]). For the cyclic group $\mathbb{Z}/N\mathbb{Z}$ over $\mathbb{C}$ this bound is attained by $N$ one-dimensional representations, one for each $N$-th root of unity, so every complex representation of $\mathbb{Z}/N\mathbb{Z}$ is a direct sum of one-dimensional ones and every complex matrix with $g^N = \mathrm{Id}$ is diagonalizable ([[§72 Representations of Cyclic Groups|§72]]). For $S_4$ the same tools find the simple representations: starting from the trivial, the sign and the permutation representation, products of characters and the pairing produce five simple representations, of dimensions $1$, $1$, $3$, $3$, $2$, one for each conjugacy class ([[§73 The Character Table of S₄|§73]]). Problem Set 11 adds two groups: the quaternion group $Q_8$, with a simple two-dimensional representation whose character is real although it cannot be written with real matrices, and $A_4$, with four conjugacy classes and simple representations of dimensions $1$, $1$, $1$, $3$ ([[§74 The Groups Q₈ and A₄|§74]]).

**Builds on:** [[· 1 Groups and Subgroups|1 Groups and Subgroups]] (4), [[· 2 Arithmetic Modulo n|2 Arithmetic Modulo n]] (1), [[· 3 Permutations|3 Permutations]] (2), [[· 5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups|5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups]] (2), [[· 6 Group Actions, Cosets, and Lagrange's Theorem|6 Group Actions, Cosets, and Lagrange's Theorem]] (10), [[· 7 Conjugacy and the Center|7 Conjugacy and the Center]] (24), [[· 8 Normal Subgroups and Quotient Groups|8 Normal Subgroups and Quotient Groups]] (4), [[· 11 Representations and Maschke's Theorem|11 Representations and Maschke's Theorem]] (113)
**Used by:** [[· 11 Representations and Maschke's Theorem|11 Representations and Maschke's Theorem]] (1), [[· 13 The Regular Representation|13 The Regular Representation]] (58)
**Builds on (other subjects):** [[Linear Algebra]] (15)

## Sections
- [[§66 Invariant Vectors]]
- [[§67 Characters of Representations]]
- [[§68 Homomorphisms Between Representations]]
- [[§69 Dual Representations]]
- [[§70 Schur's Lemma and Multiplicities]]
- [[§71 The Character Table]]
- [[§72 Representations of Cyclic Groups]]
- [[§73 The Character Table of S₄]]
- [[§74 The Groups Q₈ and A₄]]

## Central results
- [[Dimension of the Invariants]] (§66.13)
- [[Dimension of Hom_G(V, W)]] (§68.6)
- [[Schur's Lemma]] (§70.6)
- [[Orthogonality of Characters]] (§71.6)
- [[Character Table of S4]] (§73.8)
- [[Character Table of A4]] (§74.9)

## Load-bearing results
Ranked by how many later results depend on them (through the proofs' citations).
- [[§66 Invariant Vectors#^prop-66-1|Proposition §66.1: The Trace of a Product in Either Order]]: 65 later results
- [[§66 Invariant Vectors#^cor-66-2|Corollary §66.2: Conjugate Matrices Have the Same Trace]]: 63 later results
- [[§66 Invariant Vectors#^prop-66-9|Proposition §66.9: The Image of the Average Is the Invariants]]: 59 later results
- [[§68 Homomorphisms Between Representations#^lem-68-4|Lemma §68.4: The Trace of X ↦ RXS]]: 57 later results
