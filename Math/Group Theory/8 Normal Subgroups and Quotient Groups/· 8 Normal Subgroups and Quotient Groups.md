---
type: chapter
subject: "[[Group Theory]]"
chapter: 8
tags: [chapter, group-theory]
---
# 8 Normal Subgroups and Quotient Groups
↑ [[Group Theory]]

*Source: Lecture (Mon Sept 21); Worksheet 6 (Wed Sept 23); Lecture (Fri Sept 25); Lecture and Worksheet 7 (Mon Sept 28); Lecture (Wed Sept 30); Lecture (Fri Oct 2); Lecture and Worksheet 8 (Mon Oct 5).*

Normal subgroups are exactly the subgroups for which multiplication of cosets is well defined ([[§37 Multiplying Cosets#^prop-37-1|§37.1]]), so that the cosets $G/N$ form a group. This chapter gives the equivalent characterizations of normality ([[§38 Normal Subgroups#^prop-38-2|§38.2]], [[§38 Normal Subgroups#^thm-38-4|§38.4]]), the main sources of normal subgroups (index two, kernels, unions of conjugacy classes; [[§39 Sources of Normal Subgroups|§39]]). It then constructs the quotient group $G/N$ ([[§40 Quotient Groups#^thm-40-1|§40.1]]) and proves the converse of “[[§39 Sources of Normal Subgroups#^prop-39-2|kernels are normal]]”: [[§40 Quotient Groups#^prop-40-2|every normal subgroup is a kernel]], namely of the projection $G \to G/N$. The [[§41 The First and Second Isomorphism Theorems#^thm-41-1|First Isomorphism Theorem]] shows that every homomorphic image of $G$ is, up to isomorphism, a quotient of $G$, and it yields the counting formula $|G| = |\operatorname{Ker}\alpha| \cdot |\operatorname{Im}\alpha|$ ([[§41 The First and Second Isomorphism Theorems#^cor-41-2|§41.2]]), the group-theoretic counterpart of [[§8 Null Spaces and Ranges#^ladr-3-21|rank–nullity]]; computing in $G/N$ with a [[§40 Quotient Groups#^def-40-2|set of representatives]] leads to the [[§41 The First and Second Isomorphism Theorems#^thm-41-6|Second Isomorphism Theorem]], $H/(H \cap N) \cong HN/N$, and to the correspondence between subgroups of $G/N$ and subgroups of $G$ containing $N$ ([[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-3|§42.3]]). It ends with [[§43 Simple Groups#^def-43-1|simple groups]], which cannot be broken into a normal subgroup and a quotient: the cyclic groups of prime order ([[§43 Simple Groups#^thm-43-1|§43.1]]), the alternating groups $A_n$ for $n \geq 5$ ([[§43 Simple Groups#^thm-43-9|§43.9]]), and the projective special linear groups ([[§43 Simple Groups#^thm-43-12|§43.12]]).

**Builds on:** [[· 1 Groups and Subgroups|1 Groups and Subgroups]] (21), [[· 2 Arithmetic Modulo n|2 Arithmetic Modulo n]] (2), [[· 3 Permutations|3 Permutations]] (13), [[· 4 Homomorphisms and Isomorphisms|4 Homomorphisms and Isomorphisms]] (29), [[· 5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups|5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups]] (10), [[· 6 Group Actions, Cosets, and Lagrange's Theorem|6 Group Actions, Cosets, and Lagrange's Theorem]] (49), [[· 7 Conjugacy and the Center|7 Conjugacy and the Center]] (12), [[· 9 Commutators, Solvable Groups and the Sylow Theorems|9 Commutators, Solvable Groups and the Sylow Theorems]] (6)
**Used by:** [[· 4 Homomorphisms and Isomorphisms|4 Homomorphisms and Isomorphisms]] (1), [[· 6 Group Actions, Cosets, and Lagrange's Theorem|6 Group Actions, Cosets, and Lagrange's Theorem]] (4), [[· 9 Commutators, Solvable Groups and the Sylow Theorems|9 Commutators, Solvable Groups and the Sylow Theorems]] (75), [[· 10 Semidirect Products|10 Semidirect Products]] (10), [[· 11 Representations and Maschke's Theorem|11 Representations and Maschke's Theorem]] (1), [[· 12 Characters|12 Characters]] (4)
**Builds on (other subjects):** —

## Sections
- [[§37 Multiplying Cosets]]
- [[§38 Normal Subgroups]]
- [[§39 Sources of Normal Subgroups]]
- [[§40 Quotient Groups]]
- [[§41 The First and Second Isomorphism Theorems]]
- [[§42 The Correspondence and Third Isomorphism Theorems]]
- [[§43 Simple Groups]]
- [[§44 Conjugacy in a Normal Subgroup]]
- [[§45 S₃, S₄, A₄ and A₅]]

## Central results
- [[Characterizations of Normality]] (§38.2)
- [[Kernels Are Normal]] (§39.2)
- [[Quotient Groups]] (§40.1)
- [[First Isomorphism Theorem for Groups]] (§41.1)
- [[Second Isomorphism Theorem for Groups]] (§41.6)
- [[Correspondence Theorem for Groups]] (§42.3)
- [[Third Isomorphism Theorem for Groups]] (§42.6)
- [[Aₙ Is Simple for n ≥ 5]] (§43.9)

## Load-bearing results
Ranked by how many later results depend on them (through the proofs' citations).
- [[Characterizations of Normality|Proposition §38.2: Characterizations of Normality]]: 51 later results
- [[Kernels Are Normal|Proposition §39.2: Kernels Are Normal]]: 49 later results
- [[First Isomorphism Theorem for Groups|Theorem §41.1: First Isomorphism Theorem]]: 41 later results
- [[§37 Multiplying Cosets#^prop-37-1|Proposition §37.1: When Coset Multiplication Is Well Defined]]: 32 later results
