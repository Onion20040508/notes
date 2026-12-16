---
type: subject
discipline: math
course: MATH 493
term: Fall 2026
instructor: David Speyer
textbook: "Pinter, A Book of Abstract Algebra"
status: current
aliases: ["MATH 493", "Honors Algebra I", "Abstract Algebra"]
tags: [subject, group-theory]
---
# Group Theory

MATH 493, *Honors Algebra I* (Fall 2026, David Speyer), taught about two-thirds inquiry-based: worksheets on Mondays and Wednesdays, a catch-up lecture and a quiz on Fridays. Classical group theory up to fall break, the representation theory of finite groups after it. Reference text: Pinter, *A Book of Abstract Algebra*. Section numbers §1–§79 are the notes' own; the notes are in logical order, and [[Group Theory Course Log]] records the order in which things were taught. Provenance: each item ends with a *Source* line — *Lecture N* (the N-th class meeting; the [[Group Theory Course Log]] lists the dates), *WS k.m* = worksheet problem, *PS k.m* = problem set — and items marked *not from lecture* or *cf. MATH 412* are supplementary. A *Pinter* line under an item points to the matching place in the textbook. LaTeX source (still being extended during the term): `tex/math493_algebra_notes.tex`. **Pace (from Oct 5):** about one IBL worksheet per week; the switch to representation theory may come around fall break but is no longer a fixed deadline. Next topic: the Sylow theorems. **Schedule (from Oct 14):** Sylow II and III on Fri Oct 16, then fall break. No problem set over the break or in the week after it, because of the midterm; the topic list for the exam is on Canvas. After the break: representation theory or more finite group theory (undecided as of Oct 14).

## Roadmap
These notes follow the course, and the course studies groups through two families of examples and one organizing idea. Along the *numbers* thread live $\mathbb{Z}$, $\mathbb{Z}/n\mathbb{Z}$ and the unit groups $U_n$: abelian, mostly cyclic, and governed by the [[Division Algorithm|division algorithm]]. Along the *symmetries* thread live $S_n$ and $GL_n(k)$: non-abelian, and computed with cycles and matrices. Chapters 1–3 set up both families; Chapters 4–5 compare them through *homomorphisms*, which [[Classification of Cyclic Groups|classify the cyclic groups]] and produce [[The Sign Homomorphism|the sign]] and the [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-5|permutation matrices]]. The organizing idea is the *group action* (Chapter 6): an action of $G$ on a set is the same thing as a homomorphism $G \to S_X$ ([[Actions Are Homomorphisms to S_X|§25.3]]). Cosets are the orbits of a subgroup acting by multiplication, which gives [[Lagrange's Theorem]]; conjugation is $G$ acting on itself, which gives conjugacy classes, the [[Class Equation|class equation]] and the [[§33 Conjugacy Classes#^def-33-5|center]] (Chapter 7); and the subgroups whose cosets can be multiplied are the normal ones, which gives [[Quotient Groups|quotient groups]] and the [[First Isomorphism Theorem for Groups|First Isomorphism Theorem]] (Chapter 8). The two threads meet again in the [[§46 Characters#^def-46-1|characters]] of Chapter 9: homomorphisms to abelian groups, of which the sign is the first example.

![[m493-0-1.svg]]
*The roadmap: the numbers thread (teal), the symmetries thread (violet), and actions (orange); arrow labels are the bridges.*

The labels on the arrows are the bridges. The classification of subgroups of $\mathbb{Z}$ ([[Subgroups of ℤ|§5.1]]) is what makes $\mathbb{Z}/n\mathbb{Z}$ the model finite group, and the [[Classification of Cyclic Groups]] shows every cyclic group is one of these. On the symmetries side, $\sigma \mapsto M(\sigma)$ ([[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-5|§20.5]]) turns permutations into matrices, and the determinant then gives the sign ([[The Sign Homomorphism|§21.3]]). The central bridge is [[Actions Are Homomorphisms to S_X]]: every construction below it — cosets and Lagrange ([[Lagrange's Theorem|§29.2]]), orbit–stabilizer ([[Orbit–Stabilizer Theorem|§30.3]]), conjugacy classes and the class equation ([[Class Equation|§34.4]]) — is an action in disguise. Normal subgroups are where the two lower branches meet: they are the unions of conjugacy classes ([[§39 Sources of Normal Subgroups#^prop-39-7|§39.7]]) and exactly the subgroups for which coset multiplication is well defined ([[§37 Multiplying Cosets#^prop-37-1|§37.1]]), which is what makes $G/N$ a group ([[Quotient Groups|§40.1]]). Finally, characters are constant on conjugacy classes and kill commutators, so they factor through the abelianization $G/[G,G]$ ([[§47 Commutators#^def-47-3|Def. §47.3]]); the sign, met on the symmetries thread, is the first nontrivial example.

**Stages.** Every section opens with a stage line naming the thread it belongs to: *groups* (Chapters 1–5: groups and subgroups, $\mathbb{Z}/n\mathbb{Z}$ and $U_n$, permutations, homomorphisms), *actions* (Chapters 6–7: actions, cosets and Lagrange, conjugacy and the center), *quotients* (Chapter 8: normal subgroups, quotient groups, the isomorphism theorems, simple groups), *structure* (Chapters 9–10: commutators, solvable groups, composition series, the Sylow theorems, semidirect products), *representations* (Chapter 11: representations and Maschke's theorem) and *characters* (Chapters 12–13: characters, the character table, the regular representation).

## How the chapters build on each other
Solid arrows: a chapter's proofs rely on the earlier chapter (arrows implied by others are omitted; exact counts are in each chapter note). Dashed arrows labelled "on credit": results used before they are proved (forward references in the notes). Dashed arrows from other subjects: citations of their results, labelled with the number (only arrows with 2 or more citations are drawn).

```mermaid
graph TD
  C1["1 Groups and Subgroups"]
  C2["2 Arithmetic Modulo n"]
  C3["3 Permutations"]
  C4["4 Homomorphisms and Isomorphisms"]
  C5["5 Homomorphisms at Work: Matrices, Signs, and Unit Groups"]
  C6["6 Group Actions, Cosets, and Lagrange's Theorem"]
  C7["7 Conjugacy and the Center"]
  C8["8 Normal Subgroups and Quotient Groups"]
  C9["9 Commutators, Solvable Groups and the Sylow Theorems"]
  C10["10 Semidirect Products"]
  C11["11 Representations and Maschke's Theorem"]
  C12["12 Characters"]
  C13["13 The Regular Representation"]
  X1["Linear Algebra (LADR)"]
  X2["Single Variable Analysis (451)"]
  X3["Topology (590)"]
  C1 --> C2
  C1 --> C3
  C2 --> C4
  C3 --> C4
  C4 --> C5
  C5 --> C6
  C6 --> C7
  C7 --> C8
  C8 --> C9
  C9 --> C10
  C9 --> C11
  C10 --> C13
  C11 --> C12
  C12 --> C13
  C2 -.->|on credit| C1
  C3 -.->|on credit| C1
  C4 -.->|on credit| C2
  C6 -.->|on credit| C1
  C6 -.->|on credit| C4
  C7 -.->|on credit| C3
  C7 -.->|on credit| C4
  C7 -.->|on credit| C6
  C8 -.->|on credit| C4
  C8 -.->|on credit| C6
  C9 -.->|on credit| C5
  C9 -.->|on credit| C6
  C9 -.->|on credit| C8
  C10 -.->|on credit| C9
  C12 -.->|on credit| C6
  C12 -.->|on credit| C11
  C13 -.->|on credit| C12
  X1 -.->|3| C1
  X1 -.->|17| C5
  X1 -.->|7| C6
  X1 -.->|2| C7
  X1 -.->|2| C9
  X1 -.->|8| C11
  X1 -.->|16| C12
  X1 -.->|4| C13
  X2 -.->|10| C1
  X2 -.->|5| C2
  X2 -.->|2| C4
```

## Chapters
- [[· 1 Groups and Subgroups]]
- [[· 2 Arithmetic Modulo n]]
- [[· 3 Permutations]]
- [[· 4 Homomorphisms and Isomorphisms]]
- [[· 5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups]]
- [[· 6 Group Actions, Cosets, and Lagrange's Theorem]]
- [[· 7 Conjugacy and the Center]]
- [[· 8 Normal Subgroups and Quotient Groups]]
- [[· 9 Commutators, Solvable Groups and the Sylow Theorems]]
- [[· 10 Semidirect Products]]
- [[· 11 Representations and Maschke's Theorem]]
- [[· 12 Characters]]
- [[· 13 The Regular Representation]]

## Planned topics (syllabus)
First half (before fall break): groups and group actions ✓; the orbit–stabilizer theorem ✓; normal subgroups and quotient groups ✓; the isomorphism theorems (first ✓, second ✓, third stated); the Sylow theorems ✓ (§54–§55); solvable groups ✓ (§48–§49); composition series and the Jordan–Hölder theorem ✓ (§50–§52); simplicity of alternating groups ✓ and of $PSL_n(F)$ (stated); classification of small simple groups ✓ (orders ≤ 100, §56; orders 30, 56, 90 and 60 on Problem Sets 7 and 8); solvable and nilpotent groups; direct and semidirect products ✓ (§57–§60); central and abelian extensions, ideally culminating in the Schur–Zassenhaus theorem. Second half: the representation theory of finite groups (begun: §61–§79; Maschke's theorem ✓, Schur's Lemma ✓, characters and the character table ✓; the character tables of the cyclic groups ✓, of $S_4$ ✓ and of $A_4$ ✓; the regular representation ✓, the Peter–Weyl theorem ✓; as many simple complex representations as conjugacy classes ✓; Frobenius's group determinant ✓; the character table is square, proved in class from the invariants of the diagonal subgroup (Worksheet 20.1) ✓; column orthogonality ✓ (Worksheet 20.2–20.3, not done in class; proofs written out)).

## Central results
- [[Cancellation Laws in Groups]] (§2.1)
- [[Subgroup Criteria]] (§4.2)
- [[Exponent Laws]] (§4.4)
- [[Subgroups of ℤ]] (§5.1)
- [[Bézout's Identity]] (§5.2)
- [[Division Algorithm]] (§6.1)
- [[Descent Lemma]] (§7.2)
- [[Euclid's Lemma]] (§8.3)
- [[Unique Prime Factorization]] (§9.1)
- [[Chinese Remainder Theorem]] (§9.2)
- [[Disjoint Cycle Decomposition]] (§11.3)
- [[Conjugation Relabels a Cycle]] (§12.1)
- [[Injective iff Trivial Kernel]] (§15.3)
- [[Classification of Cyclic Groups]] (§17.2)
- [[Subgroups of Cyclic Groups Are Cyclic]] (§17.5)
- [[The Sign Homomorphism]] (§21.3)
- [[Actions Are Homomorphisms to S_X]] (§25.3)
- [[Cayley's Theorem]] (§25.5)
- [[Cosets Partition a Group]] (§28.3)
- [[Lagrange's Theorem]] (§29.2)
- [[Groups of Prime Order Are Cyclic]] (§29.7)
- [[Orbit–Stabilizer Theorem]] (§30.3)
- [[Burnside's Lemma]] (§30.7)
- [[Conjugacy Classes of Sₙ Are Cycle Types]] (§33.3)
- [[Class Equation]] (§34.4)
- [[p-Groups Have Nontrivial Center]] (§35.2)
- [[Characterizations of Normality]] (§38.2)
- [[Kernels Are Normal]] (§39.2)
- [[Quotient Groups]] (§40.1)
- [[First Isomorphism Theorem for Groups]] (§41.1)
- [[Second Isomorphism Theorem for Groups]] (§41.6)
- [[Correspondence Theorem for Groups]] (§42.3)
- [[Third Isomorphism Theorem for Groups]] (§42.6)
- [[Aₙ Is Simple for n ≥ 5]] (§43.9)
- [[Extensions of Solvable Groups Are Solvable]] (§48.7)
- [[Jordan–Hölder Theorem]] (§52.1)
- [[Groups of Order p²]] (§54.8)
- [[First Sylow Theorem]] (§55.4)
- [[Second Sylow Theorem]] (§55.7)
- [[Third Sylow Theorem]] (§55.11)
- [[Groups of Order pq]] (§55.13)
- [[Groups of Order 2 mod 4 Are Not Simple]] (§56.7)
- [[Simple Groups of Order 60 Are A₅]] (§56.17)
- [[Internal Direct Product Theorem]] (§57.1)
- [[Internal and External Semidirect Products Agree]] (§58.6)
- [[Classification of Groups of Order pq]] (§60.5)
- [[Maschke's Theorem]] (§62.10)
- [[Dimension of the Invariants]] (§66.13)
- [[Dimension of Hom_G(V, W)]] (§68.6)
- [[Schur's Lemma]] (§70.6)
- [[Orthogonality of Characters]] (§71.7)
- [[Character Table of S4]] (§73.9)
- [[Character Table of A4]] (§74.11)
- [[Decomposition of the Regular Representation]] (§75.4)
- [[Sum of Squares of the Dimensions]] (§75.5)
- [[Peter–Weyl Theorem for Finite Groups]] (§76.8)
- [[Frobenius's Factorization of the Group Determinant]] (§77.2)
- [[Characters Separate Conjugacy Classes]] (§78.6)
- [[Number of Simple Representations Equals Number of Conjugacy Classes]] (§78.8)
- [[Column Orthogonality of the Character Table]] (§79.8)

## Summaries
- [[Group Theory Conventions and Notation]]: symbols and the course's conventions (right-to-left composition, $e$ for the identity, …), each linked to where it is defined.
- [[Group Theory Toolkit]]: how to show $H \le G$, well-definedness, (non-)isomorphism, normality; standard examples; exam traps.
- [[Group Theory Course Log]]: what was taught when, and where it is in these notes.
- [[Group Theory Midterm Review]]: midterm plan and checklist (definitions, core proofs, strategies, the example library), with [[Group Theory HW Drill]] (every problem-set problem broken into small questions) and [[Group Theory Notes Drill]] (definitions, worksheet problems and core proofs as questions, by priority).
- Problem sets: [[493 Problem Set 1|PS 1]], [[493 Problem Set 2|PS 2]], [[493 Problem Set 3|PS 3]], [[493 Problem Set 4|PS 4]], [[493 Problem Set 5|PS 5]], [[493 Problem Set 6|PS 6]], [[493 Problem Set 7|PS 7]], [[493 Problem Set 8|PS 8]], [[493 Problem Set 9|PS 9]], [[493 Problem Set 10|PS 10]], [[493 Problem Set 11|PS 11]], [[493 Problem Set 12|PS 12]].

## Prerequisites from other subjects
The results from other subjects that this course's proofs and definitions cite most, with the number of citing items. Each chapter note gives per-chapter counts; each hub note lists its own cross-subject dependencies. The group theory summarized in [[§26 Algebra Prerequisites꞉ Groups|Topology §26]] is developed here in full.

**[[Linear Algebra]]**
- [[§37 Determinants#^ladr-9-49|Theorem 9.49: Determinant is multiplicative]] (4)
- [[§7 Vector Space of Linear Maps#^ladr-3-4|Lemma 3.4: Linear map lemma]] (4)
- [[§37 Determinants#^ladr-9-50|Theorem 9.50: Invertible ⟺ nonzero determinant]] (3)
- [[§37 Determinants#^ladr-9-57|Theorem 9.57: Helpful results in evaluating determinants]] (3)
- [[§9 Matrices#^ladr-3-43|Theorem 3.43: Matrix of product of linear maps]] (2)
- [[Gram–Schmidt procedure]] (2)
- [[§15 The Minimal Polynomial#^ladr-5-27|Theorem 5.27: Eigenvalues are the zeros of the minimal polynomial]] (2)
- [[§15 The Minimal Polynomial#^ladr-5-29|Theorem 5.29: q(T) = 0 ⟺ q is a polynomial multiple of the minimal polynomial]] (2)

**[[Single Variable Analysis]]**
- [[§1 The Set ℕ of Natural Numbers#^thm-1-1|Theorem §1.1: Principle of Mathematical Induction]] (10)
- [[§1 The Set ℕ of Natural Numbers#^thm-1-2|Theorem §1.2: Well-Ordering Principle]] (4)
- [[§4 The Completeness Axiom#^cor-4-4|Corollary §4.4: Completeness for Infima]] (1)
- [[§4 The Completeness Axiom#^prop-4-3|Proposition §4.3: Characterization of the Supremum]] (1)
- [[§4 The Completeness Axiom#^thm-4-5|Theorem §4.5: Archimedean Property]] (1)
- [[§2 The Set ℚ of Rational Numbers#^thm-2-1|Theorem §2.1: Irrationality of √2]] (1)
- [[§1 The Set ℕ of Natural Numbers#^rem-1-3|Remark (strong induction)]] (1)

**[[Topology]]**
- [[§26 Algebra Prerequisites꞉ Groups#^prop-26-4|Proposition §26.4: Bijectivity via Two-Sided Inverse]] (2)
- [[§26 Algebra Prerequisites꞉ Groups#^rem-26-5|Remark: Contrast with Topology]] (1)

## Workhorse examples
- [[Matrix groups GLₙ, SLₙ and O(n)]]: $GL_n(k)$ and its subgroups $SL_n$, $O(n)$, $SO(n)$; the determinant as homomorphism and character
- [[Rotation group of the cube]]: the order-24 rotation group acting on faces, edges, vertices, colours and diagonals; $\cong S_4$
- [[S₄, A₄ and the Klein four-group]]: class equation and normal subgroups of $S_4$; $A_4$ has no subgroup of order 6 and is not simple
- [[The alternating group A₅]]: the smallest non-abelian simple group, proved simple from its class sizes
- [[The integers ℤ and the subgroups nℤ]]: the infinite cyclic group; its subgroups $n\mathbb{Z}$ underlie Bézout and the unit groups
- [[The symmetric group S₃]]: the smallest non-abelian group, the first test case for cosets, normality and conjugacy
- [[ℤ∕nℤ and the unit groups Uₙ]]: the cyclic groups $\mathbb{Z}/n\mathbb{Z}$ and unit groups $U_n$; tables, isomorphisms and CRT structure
