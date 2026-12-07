---
type: chapter
subject: "[[Group Theory]]"
chapter: 13
tags: [chapter, group-theory]
---
# 13 The Regular Representation
↑ [[Group Theory]]

*Source: Lectures and Worksheet 19 (Mon Nov 30, Wed Dec 2); Problem Set 11, Problem 11.3; lecture (Fri Dec 4); lecture and Worksheet 20 (Mon Dec 7: Problem 20.1; Problems 20.2–20.3 as statements).*

Chapters [[· 11 Representations and Maschke's Theorem|11]] and [[· 12 Characters|12]] developed the tools: decomposition into simple representations, characters, the dimension formula for $\operatorname{Hom}_G$, Schur's Lemma and the orthogonality of the rows of the character table. This chapter puts them together, over $\mathbb{C}$, through one representation in which, in the lecture's phrase, every simple representation is hiding: the group acting on itself. Its character is $|G|$ at $e$ and $0$ elsewhere, so it contains every simple representation $S$, with multiplicity $\dim S$, and $|G| = \sum_i (\dim S_i)^2$ ([[§75 The Regular Representation and Its Decomposition|§75]]). Regarded as a representation of $G \times G$, it is the domain of the Peter–Weyl map to $\bigoplus_i \operatorname{Hom}(S_i, S_i)$, which is an isomorphism of representations of $G \times G$: an element of $\mathbb{C}G$ that acts by $0$ on every simple representation is $0$ ([[§76 The Peter–Weyl Theorem|§76]]). The matrix of $\phi_{\mathbb{C}G}(x)$ has the coefficient $a_{g_1g_2^{-1}}$ of $x$ in position $(g_1, g_2)$, and its determinant, with the coefficients as variables, is Frobenius's group determinant: it factors into the determinants of the simple representations, each raised to the power of its dimension, which is where representations were first found ([[§77 Frobenius's Group Determinant|§77]]). In the form of functions on $G$, the regular representation contains subrepresentations $V_j$ whose characters count conjugates; they show that two elements with the same character values are conjugate, and from this that there are exactly as many simple representations as conjugacy classes ([[§78 Characters Separate Conjugacy Classes|§78]]). Worksheet 20 takes invariants and characters on both sides of the Peter–Weyl isomorphism: the invariants of the diagonal subgroup count the simple representations, which is the proof given in class that the character table is square, and the characters give the orthogonality of the columns of the character table ([[§79 Consequences of the Peter–Weyl Theorem|§79]]).

**Builds on:** [[· 1 Groups and Subgroups|1 Groups and Subgroups]] (3), [[· 6 Group Actions, Cosets, and Lagrange's Theorem|6 Group Actions, Cosets, and Lagrange's Theorem]] (4), [[· 7 Conjugacy and the Center|7 Conjugacy and the Center]] (3), [[· 11 Representations and Maschke's Theorem|11 Representations and Maschke's Theorem]] (18), [[· 12 Characters|12 Characters]] (72)
**Used by:** [[· 12 Characters|12 Characters]] (2)
**Builds on (other subjects):** [[Linear Algebra]] (4)

## Sections
- [[§75 The Regular Representation and Its Decomposition]]
- [[§76 The Peter–Weyl Theorem]]
- [[§77 Frobenius's Group Determinant]]
- [[§78 Characters Separate Conjugacy Classes]]
- [[§79 Consequences of the Peter–Weyl Theorem]]

## Central results
- [[Decomposition of the Regular Representation]] (§75.4)
- [[Sum of Squares of the Dimensions]] (§75.5)
- [[Peter–Weyl Theorem for Finite Groups]] (§76.8)
- [[Frobenius's Factorization of the Group Determinant]] (§77.2)
- [[Characters Separate Conjugacy Classes]] (§78.6)
- [[Number of Simple Representations Equals Number of Conjugacy Classes]] (§78.8)
- [[Column Orthogonality of the Character Table]] (§79.7)

## Load-bearing results
Ranked by how many later results depend on them (through the proofs' citations).
- [[§75 The Regular Representation and Its Decomposition#^prop-75-1|Proposition §75.1: The Character of the Regular Representation]]: 39 later results
- [[§76 The Peter–Weyl Theorem#^lem-76-1|Lemma §76.1: G × G Acts on G by Multiplication on Both Sides]]: 39 later results
- [[§78 Characters Separate Conjugacy Classes#^prop-78-5|Proposition §78.5: The Character of V_j by Conjugates]]: 39 later results
- [[§75 The Regular Representation and Its Decomposition#^prop-75-2|Proposition §75.2: Every Simple Representation Occurs in ℂG]]: 38 later results
