---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CB
section: CB.7
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra]] · ↑ [[· CB Lie Groups, Lie Algebras and Representations]] · [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors]] →

*Sources (proofs written from these, each checked against the text): K. E. Smith, Groups and their Representations, Ch. 3 §§5–9, Ch. 4 §1 · B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5 (https://arxiv.org/abs/math-ph/0005032) · P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, §§18.3, 34.4, 35.1, 37.1 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf) · J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Prop. 16.10 · J. H. Shapiro, Burnside's Theorem on Matrix Algebras (2014), after Lomonosov–Rosenthal (2004) (https://joelshapiro.org/Pubvit/Downloads/BurnsideThm/burnside.pdf) · the user's PHY 513 notes, Ch. 7 §§7.2–7.4 · Group Theory (493) §61–§72 (the finite-group case of each box) · Yu Zhao-Huan, 量子场论讲义, §3.3.1 · P. Woit, Quantum Theory, Groups and Representations, §2.1, Ch. 8 (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · the rest written here.*

Which tools reduce a representation to irreducible pieces, and when does the reduction work? Representations of groups and Lie algebras and their basic vocabulary are defined in [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings|§CB.3]] and [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification|§CB.4]] and recalled below (the course's use of them: [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]]). This section adds the general intertwiner, Schur's lemma and its corollaries, representations of associative algebras (needed for Clifford modules, §CB.14), Casimir elements, the compact-group theorems that make every representation unitary and completely reducible, Weyl's unitary trick that carries complete reducibility to the Lorentz algebra, and the theorem that a noncompact simple algebra has no nontrivial finite-dimensional unitary representation. Each general box names its finite-group case from Group Theory (493 §61–§72) in a *Finite groups* line, and [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^rem-cb-7-1|Remark: From finite groups to compact groups]] compares the finite, compact and Lorentz cases. It builds on [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras|§CB.1]]–[[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings|§CB.3]] and [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification|§CB.4]]–[[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra|§CB.6]].

## Recalled: representations and their vocabulary

Representations, their equivalence and irreducibility are defined in [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings|§CB.3]] (the Lie algebra version is [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-7|Def. §CB.3.7]]); for finite groups, [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-7|493 Def. §20.7]]:

![[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-6]]

![[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-8]]

![[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-9]]

Direct sums and complete reducibility, defined in [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification|§CB.4]] where they are first used, and unitarity, as the course defines them (PHY 513 Lecture 7, Part A; the user's PHY 513 notes, Ch. 7 §7.2):

![[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8]]

![[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9]]

> [!definition] Definition §CB.7.1: Unitary Representation
> A representation $D$ on $W$ is **unitary** if $W$ carries an inner product for which every $D(g)$ is unitary; a representation of an algebra is unitary if every $D(T_a)$ is Hermitian.
>
> *Finite groups:* every complex representation of a finite group is unitary for the summed form $\sum_h(hv, hw)$, [[§64 Sesquilinear and Hermitian Forms#^prop-64-5|493 Prop. §64.5]]; every real one orthogonal, [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|493 Cor. §63.7]].
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.2 (Definition, "Equivalence and reducibility") · Georgi §1.4, eqs. (1.10)–(1.14) · Hall, Defs. 16.37–16.38, 16.48, 16.50, Prop. 16.42*

^def-cb-7-1

## Intertwiners and Schur's lemma

> [!definition] Definition §CB.7.2: Intertwiner
> Let $D_1$, $D_2$ be representations of the same group or Lie algebra ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-6|Def. §CB.3.6]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-7|Def. §CB.3.7]]) on complex spaces $W_1$, $W_2$. An **intertwiner** is a linear map $S : W_1 \to W_2$ with $S\,D_1(x) = D_2(x)\,S$ for every element $x$ of the group (resp. algebra). They form a vector space $\operatorname{Hom}_G(W_1, W_2)$. $D_1$ and $D_2$ are equivalent ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-8|Def. §CB.3.8]]) iff an invertible intertwiner exists.
>
> *Finite groups:* homomorphisms of representations, [[§61 Representations and Subrepresentations#^def-61-4|493 Def. §61.4]], and the space $\operatorname{Hom}_G(V, W)$, [[§68 Homomorphisms Between Representations#^def-68-2|493 Def. §68.2]].
>
> *Source: Smith, Groups and their Representations, Ch. 3 §5 (Def. 5.1, "homomorphism of representations") · Woit, §2.1*

^def-cb-7-2

The version for the Clifford relation, intertwiners of Clifford representations, is defined where Clifford modules are available: [[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-7|Def. §CB.14.7]] (the general version for algebras is Def. §CB.7.9 below).

> [!theorem] Theorem §CB.7.3: Kernel and Image of an Intertwiner Are Invariant
> If $S : W_1 \to W_2$ is an intertwiner ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]), then $\ker S \subset W_1$ and $\operatorname{im}S \subset W_2$ are invariant subspaces ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-9|Def. §CB.3.9]]).
>
> *Finite groups:* kernels and images of homomorphisms are subrepresentations, [[§61 Representations and Subrepresentations#^prop-61-5|493 Prop. §61.5]].
>
> *Source: Smith, Groups and their Representations, Ch. 3 §6 (Prop. 6.2)*

^thm-cb-7-3

> [!proof]- Proof
> If $Sw = 0$ then $S\,D_1(x)w = D_2(x)\,Sw = 0$, so $D_1(x)w \in \ker S$. If $w' = Sw$ then $D_2(x)w' = D_2(x)Sw = S\,D_1(x)w \in \operatorname{im}S$.

^pf-cb-7-3

Schur's lemma, as the course uses it (Hall, Thm. 16.40; Georgi §1.11):

> [!theorem] Theorem §CB.7.4: Schur's Lemma
> Let $D_1$, $D_2$ be irreducible representations of a group or Lie algebra on $W_1$, $W_2$, and $S : W_1 \to W_2$ linear with $S\,D_1(\cdot) = D_2(\cdot)\,S$ (an intertwiner, [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]).
> 1. Either $S = 0$ or $S$ is invertible (so $D_1$ and $D_2$ are equivalent).
> 2. If $W_1 = W_2$ is a finite-dimensional complex space and $D_1 = D_2$, then $S = c\,\mathbb 1$ for a number $c$.
>
> *Finite groups:* [[§70 Schur's Lemma and Multiplicities#^prop-70-6|493 Prop. §70.6]] (part 1, for any group and field) and [[§70 Schur's Lemma and Multiplicities#^prop-70-9|493 Prop. §70.9]] (part 2, $\operatorname{Hom}_G(S, S) = \mathbb C\,\mathrm{Id}_S$), which give the multiplicity count [[§70 Schur's Lemma and Multiplicities#^cor-70-10|493 Cor. §70.10]].
>
> *Source: Hall, Thm. 16.40 · Georgi §1.11, Thm. 1.3 · the user's PHY 513 notes, Ch. 8 (uses it for the inequivalence of the two Weyl representations)*

^thm-cb-7-4

> [!derivation]- Derivation
> **1. Kernel and range are invariant.** This is [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]]; the two lines again: if $Sv = 0$ then $S\,D_1(g)v = D_2(g)\,Sv = 0$: $\ker S$ is invariant under $D_1$. If $w = Sv$ then $D_2(g)w = S\,D_1(g)v$ lies in the range: $\operatorname{ran}S$ is invariant under $D_2$.
>
> **2. Part 1.** By irreducibility $\ker S$ is $W_1$ (then $S = 0$) or $0$ (then $S$ is injective); and $\operatorname{ran}S$ is $0$ (then $S = 0$) or $W_2$. So if $S \ne 0$ it is injective and surjective.
>
> **3. Part 2.** $S$ is an operator on a finite-dimensional complex space, so it has an eigenvalue $c$ ([[§15 The Minimal Polynomial#^ladr-5-19|LADR Thm. 5.19]]). $S - c\mathbb 1$ is again an intertwiner ($\mathbb 1$ commutes with everything) and is not invertible, so by part 1 it is zero.
>
> **What the derivation shows**
> - Part 2 needs the complex field and finite dimension (existence of an eigenvalue); over $\mathbb R$ it fails.
> - Used next: Casimir operators are numbers on irreducible representations ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-13|Theorem §CB.7.13]]); $D(-\mathbb 1) = \pm\mathbb 1$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]); the inequivalence of $(\frac12, 0)$ and $(0, \frac12)$ ([[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-3|Theorem §C7.3.3]]).

^der-cb-7-4

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]], [[§15 The Minimal Polynomial#^ladr-5-19|LADR Thm. 5.19]]

> [!theorem] Theorem §CB.7.5: Central Elements Act as Scalars on Irreducible Representations
> Let $D$ be a finite-dimensional irreducible complex representation of a group $G$. If $z$ commutes with every element of $G$, then $D(z) = \lambda\,\mathbb 1$ for some $\lambda \in \mathbb C$. Likewise, any operator commuting with every $D(g)$ (or every $d(X)$, for a Lie algebra) is a multiple of $\mathbb 1$.
>
> *Source: Smith, Groups and their Representations, Ch. 4 §1.1 (the argument before Prop. 1.4) · Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Cor. 5.29 · corollary of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], 2*

^thm-cb-7-5

> [!proof]- Proof
> *Source: K. E. Smith, Groups and their Representations, Ch. 4 §1.1: "if $G$ is abelian, or more generally if $g$ is in its center, then the action of $g$ on $V$ is $G$-linear", followed by Schur's lemma (Lemma 1.1) · B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Cor. 5.29 (https://arxiv.org/abs/math-ph/0005032).*
>
> **Step 1** ($D(z)$ is an intertwiner). For every $h \in G$, $zh = hz$ gives $D(z)D(h) = D(zh) = D(hz) = D(h)D(z)$. So $D(z)$ is an intertwiner of $D$ with itself ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]).
>
> **Step 2** (Schur). $D$ is finite-dimensional, irreducible and complex, so by [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], 2, $D(z) = \lambda\mathbb 1$ for some $\lambda \in \mathbb C$.
>
> **Step 3** (the general form). An operator $T$ with $TD(g) = D(g)T$ for all $g$ (or $Td(X) = d(X)T$ for all $X$, for a Lie algebra) is by definition an intertwiner of the representation with itself, and Step 2 applies verbatim: $T = \lambda\mathbb 1$.
>
> **What the proof shows.**
> - Over $\mathbb R$ it fails: a rotation of the plane by $90°$ commutes with the irreducible action of the rotation group of the square and is not a multiple of $\mathbb 1$ (Smith, after Lemma 1.1); the eigenvalue needed in Schur's lemma exists only over $\mathbb C$.
> - Used for Casimirs (Theorem §CB.7.15) and for $D(-\mathbb 1) = \pm\mathbb 1$ on irreducible representations of $SU(2)$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]).

^pf-cb-7-5

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]]

> [!theorem] Theorem §CB.7.6: Irreducible Representations of Abelian Groups Are One-Dimensional
> Every finite-dimensional irreducible complex representation of an abelian group, or of an abelian Lie algebra, is one-dimensional.
>
> *Finite groups:* the simple complex representations of $\mathbb Z/N\mathbb Z$ are the $N$ one-dimensional $\mathbb C_k$, [[§72 Representations of Cyclic Groups#^thm-72-5|493 Thm. §72.5]].
>
> *Source: Smith, Groups and their Representations, Ch. 4 §1.1, Prop. 1.4 · Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Cor. 5.30*

^thm-cb-7-6

> [!proof]- Proof
> *Source: K. E. Smith, Groups and their Representations, Ch. 4 §1.1, Prop. 1.4 and its proof (stated there for groups; the Lie algebra case is the same argument with Theorem §CB.7.5 for algebras) · B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Cor. 5.30 (https://arxiv.org/abs/math-ph/0005032).*
>
> **Step 1** (every element acts as a scalar). In an abelian group every $g$ is central, so on a finite-dimensional irreducible complex representation $D(g) = \lambda(g)\mathbb 1$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]]). For an abelian Lie algebra, $[d(X), d(Y)] = d([X, Y]) = 0$, so each $d(X)$ commutes with all $d(Y)$ and $d(X) = \lambda(X)\mathbb 1$ by the last sentence of Theorem §CB.7.5.
>
> **Step 2** (every line is invariant). A scalar multiple of $\mathbb 1$ maps every subspace into itself; so every one-dimensional subspace of $W$ is invariant ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-9|Def. §CB.3.9]]). Irreducibility leaves no proper nonzero invariant subspace, so $W$ itself is a line: $\dim W = 1$.
>
> **What the proof shows.**
> - Irreducible representations of an abelian group are characters $\lambda : G \to \mathbb C^\times$; for $U(1)$, $e^{i\phi} \mapsto e^{in\phi}$ — the charges and helicities of [[§C5.7 Massless Particles and Helicity#^thm-c5-7-8|Theorem §C5.7.8]].
> - Finite dimension and $\mathbb C$ are both used (through Schur); over $\mathbb R$, rotations of the plane are an irreducible two-dimensional representation of the abelian $SO(2)$.

^pf-cb-7-6

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-9|Def. §CB.3.9]]

## Representations of associative algebras

> [!definition] Definition §CB.7.7: Associative Algebra
> An **associative algebra** over $\mathbb K = \mathbb R$ or $\mathbb C$ is a $\mathbb K$-vector space $A$ with a $\mathbb K$-bilinear associative product and a unit $1_A$. Examples: $M_n(\mathbb C)$, $\operatorname{End}(W)$, the quaternions $\mathbb H$ ([[§43 The Unit Quaternions and SU(2)#^def-43-1|591 Def. §43.1]]) over $\mathbb R$.
>
> *Source: written here*

^def-cb-7-7

> [!definition] Definition §CB.7.8: Algebra Homomorphism
> An **algebra homomorphism** between associative algebras over $\mathbb K$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-7|Def. §CB.7.7]]) is a $\mathbb K$-linear map $f : A \to B$ with $f(ab) = f(a)f(b)$ and $f(1_A) = 1_B$; a bijective one is an **isomorphism**.
>
> *Source: written here*

^def-cb-7-8

> [!definition] Definition §CB.7.9: Representation of an Associative Algebra
> A **representation** (or **module**) of an associative algebra $A$ over $\mathbb K$ on a complex vector space $W$ is an algebra homomorphism $\gamma : A \to \operatorname{End}_{\mathbb C}(W)$ that is $\mathbb K$-linear ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-8|Def. §CB.7.8]], with $\operatorname{End}_{\mathbb C}(W)$ regarded as a $\mathbb K$-algebra). Invariant subspaces, irreducibility, direct sums, intertwiners and equivalence are defined by the words of [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-8|Defs. §CB.3.8]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-9|§CB.3.9]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8|§CB.4.8]] and [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]], with elements of $A$ in place of group elements.
>
> *Source: written here*

^def-cb-7-9

> [!theorem] Theorem §CB.7.10: Schur's Lemma for Representations of an Associative Algebra
> [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]] and [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]] hold verbatim for representations of an associative algebra ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-9|Def. §CB.7.9]]): an intertwiner between irreducible representations is $0$ or invertible, and one from a finite-dimensional irreducible representation to itself is a multiple of $\mathbb 1$.
>
> *Source: Smith, Groups and their Representations, Ch. 3, Lemma 9.2, Ch. 4, Lemma 1.1 (the same proofs, there for groups) · [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-4|Derivation §CB.7.4]]*

^thm-cb-7-10

> [!proof]- Proof
> *Source: K. E. Smith, Groups and their Representations, Ch. 3, Lemma 9.2 ("a homomorphism of irreducible representations is either zero or an isomorphism") and Ch. 4, Lemma 1.1 (Schur's lemma over $\mathbb C$), whose proofs use only kernels, images and an eigenvalue, never inverses of group elements; and the vault's [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-4|Derivation §CB.7.4]], whose three steps are repeated here with elements $a \in A$ in place of group elements.*
>
> **Step 1** (kernel and image). Let $S : W_1 \to W_2$ intertwine $\gamma_1$, $\gamma_2$: $S\gamma_1(a) = \gamma_2(a)S$ for all $a \in A$. If $Sw = 0$ then $S\gamma_1(a)w = \gamma_2(a)Sw = 0$, so $\ker S$ is invariant; if $w' = Sw$ then $\gamma_2(a)w' = S\gamma_1(a)w \in \operatorname{im}S$. (This is [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]] with $a$ in place of $x$.)
>
> **Step 2** (zero or invertible). If $\gamma_1$, $\gamma_2$ are irreducible, $\ker S \in \{0, W_1\}$ and $\operatorname{im}S \in \{0, W_2\}$. If $S \ne 0$, then $\ker S \ne W_1$ and $\operatorname{im}S \ne 0$, so $\ker S = 0$ and $\operatorname{im}S = W_2$: $S$ is bijective.
>
> **Step 3** (scalars). Let $W_1 = W_2 = W$ be finite-dimensional, complex and irreducible, and $S$ an intertwiner of $\gamma$ with itself. $S$ has an eigenvalue $\lambda \in \mathbb C$ ([[§15 The Minimal Polynomial#^ladr-5-19|LADR 5.19]]). $S - \lambda\mathbb 1$ is again an intertwiner (each $\gamma(a)$ commutes with $\mathbb 1$) and is not invertible, so by Step 2 it is $0$: $S = \lambda\mathbb 1$. In particular, if $z \in A$ commutes with all of $A$, $\gamma(z)$ is an intertwiner and $\gamma(z) = \lambda\mathbb 1$ (the analogue of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]]).
>
> **What the proof shows.**
> - Nothing about groups was used: only that the represented objects act linearly and that an intertwiner commutes with each of them. So Schur's lemma holds for any set of operators, hence for Clifford modules ([[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-12|Theorem §CB.14.12]]).
> - Step 3 needs $\mathbb C$ and finite dimension (an eigenvalue); for the real algebra $\mathbb H$ acting on the real space $\mathbb H$ by left multiplication (irreducible, since $\mathbb H$ is a division algebra), multiplication by $i$ from the right commutes with all left multiplications and is not real-scalar.

^pf-cb-7-10

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-9|Def. §CB.7.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]], [[§15 The Minimal Polynomial#^ladr-5-19|LADR 5.19]]

> [!theorem] Theorem §CB.7.11: Burnside's Theorem
> Let $W$ be a finite-dimensional complex vector space and $A \subset \operatorname{End}(W)$ a complex subalgebra containing $\mathbb 1$. If the only subspaces of $W$ invariant under every element of $A$ are $0$ and $W$, then $A = \operatorname{End}(W)$.
>
> *Source: V. Lomonosov and P. Rosenthal, The simplest proof of Burnside's theorem on matrix algebras, Linear Algebra Appl. 383 (2004) 45–47, as written out in J. H. Shapiro, Burnside's Theorem on Matrix Algebras (2014) · Etingof et al., Introduction to Representation Theory, Thm. 2.5 (the density theorem, a second route)*

^thm-cb-7-11

> [!proof]- Proof
> *Source: J. H. Shapiro, Burnside's Theorem on Matrix Algebras (note, 2014), §§2.1(c), 3 (https://joelshapiro.org/Pubvit/Downloads/BurnsideThm/burnside.pdf), presenting the proof of V. Lomonosov and P. Rosenthal, Linear Algebra Appl. 383 (2004) 45–47. A second route is the density theorem, P. Etingof et al., Introduction to Representation Theory, Cor. 2.4 and Thm. 2.5 (https://arxiv.org/abs/0901.0827). Fix an inner product on $W$; $v \otimes w$ denotes the rank-one operator $x \mapsto \langle w, x\rangle v$ (inner product antilinear in the first slot, so that this map is linear; Shapiro, with the opposite convention, writes $\langle x, w\rangle v$).*
>
> **Step 1** (the case $\dim W = 1$). Then $\operatorname{End}(W) = \mathbb C\mathbb 1 \subset A$. From now on $n = \dim W \ge 2$.
>
> **Step 2** (irreducible means transitive; Shapiro, §2.1(c)). For $x \ne 0$, $Ax = \{ax : a \in A\}$ is a subspace (A is a vector space), invariant under $A$ ($b(ax) = (ba)x$), and contains $x = \mathbb 1x$. So $Ax = W$ by irreducibility.
>
> **Step 3** (the lemma). *Every subalgebra $B \ne 0$ of $\operatorname{End}(V)$, $V$ a finite-dimensional complex space, with $Bx = V$ for all $x \ne 0$ ("transitive"; $B$ need not contain $\mathbb 1$), contains an operator of rank one.* Induction on $\dim V$; for $\dim V = 1$ every nonzero operator has rank one. Let $\dim V = m > 1$.
> - *A non-invertible nonzero $S \in B$.* $B \not\subset \mathbb C\mathbb 1$: otherwise $Bx \subset \mathbb Cx \ne V$. Take $T \in B$, not a multiple of $\mathbb 1$ (so $T \ne 0$). If $T$ is not invertible, $S = T$. Otherwise $T$ has an eigenvalue $\lambda$ ([[§15 The Minimal Polynomial#^ladr-5-19|LADR 5.19]]), and $T - \lambda\mathbb 1$ is nonzero and not invertible; $S = T(T - \lambda\mathbb 1) = T^2 - \lambda T \in B$ is not invertible (its second factor is not) and nonzero ($T$ is invertible and $T - \lambda\mathbb 1 \ne 0$).
> - *Compress to $V_0 = S(V)$.* $0 < \dim V_0 < m$. Each $SA$ ($A \in B$) maps $V_0$ into $S(V) = V_0$; let $B_0 = \{SA|_{V_0} : A \in B\}$. It is a subalgebra: linear in $A$, and $(SA)(SA') = S(ASA')$ with $ASA' \in B$. It is transitive: for $0 \ne w \in V_0$, $Bw = V$, so $B_0w = S(Bw) = S(V) = V_0$; in particular $B_0 \ne 0$.
> - *Induction.* $B_0$ contains a rank-one operator: some $A \in B$ with $SA|_{V_0}$ of rank one. Then $SAS \in B$ has image $SA(S(V)) = SA(V_0)$, one-dimensional.
>
> **Step 4** (all rank-one operators lie in $A$). By Step 3 (with $B = A$, $V = W$, transitive by Step 2), $A \ni v \otimes w$ for some $v, w \ne 0$. For $T \in A$: $T(v\otimes w) = (Tv)\otimes w$, and as $T$ runs through $A$, $Tv$ runs through all of $W$ (Step 2); so $v'\otimes w \in A$ for every $v'$. Next, $(v'\otimes w)T : x \mapsto \langle w, Tx\rangle v' = \langle T^\dagger w, x\rangle v'$, i.e. $(v'\otimes w)T = v'\otimes(T^\dagger w) \in A$. The adjoint algebra $A^\dagger = \{T^\dagger : T \in A\}$ contains $\mathbb 1$ and is irreducible: if $M$ is invariant under all $T^\dagger$, then for $y \in M^\perp$, $m \in M$, $\langle m, Ty\rangle = \langle T^\dagger m, y\rangle = 0$, so $M^\perp$ is $A$-invariant, hence $0$ or $W$, and $M = (M^\perp)^\perp$ ([[§22 Orthogonal Complements and Minimization Problems#^ladr-6-52|LADR 6.52]]) is $W$ or $0$. By Step 2 for $A^\dagger$, $T^\dagger w$ runs through all of $W$. So $v'\otimes w' \in A$ for all $v', w' \in W$.
>
> **Step 5** (conclusion). In an orthonormal basis $e_1, \dots, e_n$, $e_i\otimes e_j$ has matrix $E_{ij}$ (a $1$ in row $i$, column $j$), and the $E_{ij}$ span all matrices. So $A = \operatorname{End}(W)$.
>
> **What the proof shows.**
> - The only use of $\mathbb C$ is the eigenvalue in Step 3; over $\mathbb R$ the theorem fails ($\mathbb C \subset M_2(\mathbb R)$ acts irreducibly on $\mathbb R^2$).
> - ⚑ By-product: an irreducible family of operators "sees" every matrix; for Clifford modules this forces the matrices of the generators to span $\operatorname{End}(W)$, which is Pauli's theorem's uniqueness argument (§CB.14).

^pf-cb-7-11

*Uses:* [[§15 The Minimal Polynomial#^ladr-5-19|LADR 5.19]], [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-52|LADR 6.52]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-7|Def. §CB.7.7]]

## Casimir operators

The course's Casimir operator and its constancy on irreducible representations:

> [!definition] Definition §CB.7.12: Casimir Operator
> A **Casimir operator** of a representation is an operator built polynomially from the generators $D(T_a)$ that commutes with every generator, $[C, D(T_a)] = 0$ for all $a$. For the rotation algebra the **quadratic Casimir** is
>
> $$
> \mathbf J^2 = J^iJ^i = (J^1)^2 + (J^2)^2 + (J^3)^2 .
> $$
>
> *Source: Yu §3.3.1, eqs. (3.118)–(3.119) ("2 阶 Casimir 算符") · the user's PHY 513 notes, Ch. 7 §7.2 (Derivation "Constructing every irreducible representation", Step 1) · the user's pre-course notes, §2.3 ("SU(2) representation theory")*

^def-cb-7-12

> [!theorem] Theorem §CB.7.13: Casimir Operators Are Constant on Irreducible Representations
> 1. In every representation of the rotation algebra, $[\mathbf J^2, J^i] = 0$.
> 2. In a finite-dimensional irreducible representation of a connected group or of its algebra, every Casimir operator is a multiple of the identity, $C = c\,\mathbb 1$; so its value labels the irreducible representation. (For spin $j$, $\mathbf J^2 = j(j+1)\mathbb 1$: [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], 3.)
>
> *Source: Yu §3.3.1, eq. (3.119) · the user's PHY 513 notes, Ch. 7 §7.2 (Step 1) · Hall, Prop. 17.8 · Georgi §1.11*

^thm-cb-7-13

> [!derivation]- Derivation
> **1. Expand the commutator.** With $[AB, C] = A[B, C] + [A, C]B$,
>
> $$
> [\mathbf J^2, J^i] = [J^jJ^j, J^i] = J^j[J^j, J^i] + [J^j, J^i]J^j = i\varepsilon^{jik}J^jJ^k + i\varepsilon^{jik}J^kJ^j .
> $$
>
> **2. Relabel the second term.** Rename the summed indices $j \leftrightarrow k$: $i\varepsilon^{jik}J^kJ^j = i\varepsilon^{kij}J^jJ^k$, and $\varepsilon^{kij} = -\varepsilon^{jik}$ (exchange of the first and third index). The two terms cancel: $[\mathbf J^2, J^i] = 0$. (Equivalently, an antisymmetric $\varepsilon^{jik}$ contracted with the symmetric $J^jJ^k + J^kJ^j$ vanishes.)
>
> **3. Part 2.** $C$ commutes with every $D(T_a)$, hence with every $d(X)$ (the $d(X)$ are the real combinations of the $-iD(T_a)$). If the irreducible representation is one of a connected group, $W$ is also irreducible under $d$ (same invariant subspaces, [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2). So in both cases $C$ is an intertwiner of an irreducible representation of the algebra with itself, and Schur's lemma ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], 2) gives $C = c\,\mathbb 1$.
>
> **What the derivation shows**
> - Step 2 uses only the antisymmetry of the structure constants $\varepsilon^{ijk}$ in their last two indices and the invariant form $\delta^{ij}$ used to contract; the same construction with $g_{\mu\nu}$ gives the Casimirs of the Lorentz algebra ($\mathbf J_\pm^2$, [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]]) and with the Poincaré algebra $P^2$ and $W^2$ ([[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-11|Theorem §C5.4.11]], [[§C5.6 Particle States and the Little Group#^thm-c5-6-12|Theorem §C5.6.12]]).
> - Mass and spin are Casimir eigenvalues; that is why they are the labels of a particle.

^der-cb-7-13

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-12|Def. §CB.7.12]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]]

> [!definition] Definition §CB.7.14: Invariant Bilinear Form on a Lie Algebra
> A bilinear form $B$ on a Lie algebra $\mathfrak g$ is **invariant** if $B([Z, X], Y) + B(X, [Z, Y]) = 0$ for all $X, Y, Z \in \mathfrak g$ (each $\mathrm{ad}_Z$, [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-16|Def. §CB.3.16]], is skew for $B$).
>
> *Source: Etingof, Lie Groups and Lie Algebras (MIT 18.755), §18.3 ("an invariant inner product on 𝔤") · written here*

^def-cb-7-14

> [!theorem] Theorem §CB.7.15: The Casimir Operator of an Invariant Form
> Let $B$ be a nondegenerate symmetric invariant bilinear form on $\mathfrak g$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]]), $\{X_a\}$ a basis and $\{X^a\}$ the dual basis, $B(X_a, X^b) = \delta_a{}^b$. For every representation $d$ of $\mathfrak g$ on $W$, $C_d = \sum_a d(X_a)\,d(X^a)$
> 1. does not depend on the basis;
> 2. commutes with every $d(Y)$, so it is a Casimir operator ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-12|Def. §CB.7.12]]);
> 3. is a multiple of $\mathbb 1$ if $d$ is irreducible and finite-dimensional ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]]).
>
> Examples (traces in the defining representations; physicists' generators $D(T_a) = i\,d(X_a)$ as in [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-7|Def. §CB.3.7]]): for $\mathfrak{su}(2)$ with $B(X, Y) = -2\operatorname{tr}(XY)$ on $2\times2$ matrices, $C_d = -\mathbf J^2$; for $\mathfrak{so}(1,3)$ with $B(X, Y) = -\frac12\operatorname{tr}(XY)$ on $4\times4$ matrices (equivalently $B = \frac12\omega_{\mu\nu}\omega'^{\mu\nu}$ in the parameters of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]]), $C_d = \mathbf K^2 - \mathbf J^2 = -2(\mathbf J_+^2 + \mathbf J_-^2)$.
>
> *Source: Etingof, Lie Groups and Lie Algebras (MIT 18.755), §18.3 (the quadratic Casimir element: basis independence, centrality) · Meinrenken, Lie Groups and Lie Algebras, Lemma 10.7 · normalizations of the examples computed here and checked against [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]] and [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^def-c1-7-2|Def. §C1.7.2]] · the values of the examples on spin $j$ and on $(j_+, j_-)$ are stated where the classifications are available: [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-5|Theorem §CB.10.5]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-4|Theorem §CB.18.4]] · The Poincaré algebra has no nondegenerate invariant form; its Casimirs $P^2$ and $W^2$ are found by hand, [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-11|Theorem §C5.4.11]], [[§C5.6 Particle States and the Little Group#^thm-c5-6-12|Theorem §C5.6.12]]*

^thm-cb-7-15

> [!proof]- Proof
> *Source: P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes (2024), §18.3: "Let $a_i$ be a basis of $\mathfrak g$ and $a^i$ the dual basis under an invariant inner product … $C := \sum_ia_ia^i$. It is easy to show that $C$ is independent on the choice of the basis … Also $C$ is central: $[y, C] = \sum_i([y, a_i]a^i + a_i[y, a^i]) = 0$" (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf); Steps 2–3 write out the two "easy" verifications, in a representation instead of the enveloping algebra. The examples (Steps 5–6) are computed here.*
>
> **Step 1** (the dual basis through the inverse matrix). Let $B_{ab} = B(X_a, X_b)$, invertible (nondegenerate) and symmetric, with inverse $B^{ab}$. Then $X^a = B^{ab}X_b$ (sum over $b$), since $B(X_c, B^{ab}X_b) = B^{ab}B_{cb} = \delta_c{}^a$. Hence $C_d = B^{ab}d(X_a)d(X_b)$.
>
> **Step 2** (part 1). Let $Y_i = P^a{}_iX_a$ be another basis, $P$ invertible. Then $B(Y_i, Y_j) = P^a{}_iP^b{}_jB_{ab}$, whose inverse is $(P^{-1})^i{}_c(P^{-1})^j{}_dB^{cd}$. So, by Step 1 for the new basis and linearity of $d$,
>
> $$
> \sum_{i,j}(P^{-1})^i{}_c(P^{-1})^j{}_dB^{cd}\,P^a{}_iP^b{}_j\,d(X_a)d(X_b) = \delta^a{}_c\,\delta^b{}_d\,B^{cd}\,d(X_a)d(X_b) = B^{ab}d(X_a)d(X_b) = C_d .
> $$
>
> **Step 3** (part 2: $C_d$ commutes with $d(Y)$). Every $Z \in \mathfrak g$ expands as $Z = \sum_bB(Z, X^b)X_b = \sum_bB(X_b, Z)X^b$ (pair with $X^c$, resp. $X_c$). Put $c_{ab} = B([Y, X_a], X^b)$, so $[Y, X_a] = \sum_bc_{ab}X_b$. By invariance ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]]) $B(X_b, [Y, X^a]) = -B([Y, X_b], X^a) = -c_{ba}$, so $[Y, X^a] = -\sum_bc_{ba}X^b$. Then, with $[d(Y), PQ] = [d(Y), P]Q + P[d(Y), Q]$ and $d$ a homomorphism,
>
> $$
> [d(Y), C_d] = \sum_a\Bigl(d([Y, X_a])\,d(X^a) + d(X_a)\,d([Y, X^a])\Bigr) = \sum_{a,b}c_{ab}\,d(X_b)d(X^a) - \sum_{a,b}c_{ba}\,d(X_a)d(X^b) .
> $$
>
> Renaming $a \leftrightarrow b$ in the second sum turns it into the first: $[d(Y), C_d] = 0$. So $C_d$ is a Casimir operator ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-12|Def. §CB.7.12]]).
>
> **Step 4** (part 3). By Step 3, $C_d$ commutes with every $d(Y)$; on a finite-dimensional irreducible representation it is a multiple of $\mathbb 1$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], last sentence).
>
> **Step 5** (the $\mathfrak{su}(2)$ example). Basis $X_a = -\frac i2\sigma^a$. $B$ is symmetric, invariant (the trace is cyclic: $-2\operatorname{tr}([Z, X]Y + X[Z, Y]) = -2\operatorname{tr}(ZXY - XYZ) = 0$) and $B(X_a, X_b) = -2\operatorname{tr}\bigl(-\frac14\sigma^a\sigma^b\bigr) = \frac12\cdot2\delta_{ab} = \delta_{ab}$, using $\operatorname{tr}(\sigma^a\sigma^b) = 2\delta_{ab}$ ([[§CB.0 Linear Algebra in Components꞉ Bases, Changes of Basis, Duals and Tensors#^thm-cb-0-22|Theorem §CB.0.22]]). So $X^a = X_a$, and with $d(X_a) = -i\,D(T_a) = -iJ^a$ (physicists' generators, $T_a = \frac12\sigma^a$): $C_d = \sum_a(-iJ^a)^2 = -\mathbf J^2$.
>
> **Step 6** (the Lorentz example). For the generators $M^{\alpha\beta}$ of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]], $(M^{\alpha\beta})^\mu{}_\nu = g^{\alpha\mu}\delta^\beta{}_\nu - g^{\beta\mu}\delta^\alpha{}_\nu$, multiplying out the four terms of the trace gives
>
> $$
> \operatorname{tr}(M^{\alpha\beta}M^{\gamma\delta}) = g^{\alpha\delta}g^{\gamma\beta} - g^{\alpha\gamma}g^{\delta\beta} - g^{\beta\delta}g^{\gamma\alpha} + g^{\beta\gamma}g^{\delta\alpha} = 2\bigl(g^{\alpha\delta}g^{\beta\gamma} - g^{\alpha\gamma}g^{\beta\delta}\bigr).
> $$
>
> For index pairs $\alpha < \beta$, $\gamma < \delta$ this vanishes unless $(\alpha, \beta) = (\gamma, \delta)$ ($g$ is diagonal), and then equals $-2g^{\alpha\alpha}g^{\beta\beta}$: $-2$ for a rotation pair ($g^{jj}g^{kk} = 1$), $+2$ for a boost pair ($g^{00}g^{ii} = -1$). With $B = -\frac12\operatorname{tr}$ and the basis $-iJ_i = M^{jk}$, $-iK_i = M^{0i}$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]): $B(-iJ_i, -iJ_j) = \delta_{ij}$, $B(-iK_i, -iK_j) = -\delta_{ij}$, mixed values $0$. ($B$ is invariant by the same trace argument as in Step 5, nondegenerate by this table.) Dual basis: $(-iJ_i)^\vee = -iJ_i$, $(-iK_i)^\vee = +iK_i$. So
>
> $$
> C_d = \sum_i\bigl(-iD(J_i)\bigr)^2 + \sum_i\bigl(-iD(K_i)\bigr)\bigl(iD(K_i)\bigr) = -\mathbf J^2 + \mathbf K^2 .
> $$
>
> In terms of $\mathbf J_\pm = \frac12(\mathbf J \pm i\mathbf K)$: $\mathbf J_+^2 + \mathbf J_-^2 = \frac14\bigl[(\mathbf J^2 + i(\mathbf J\cdot\mathbf K + \mathbf K\cdot\mathbf J) - \mathbf K^2) + (\mathbf J^2 - i(\mathbf J\cdot\mathbf K + \mathbf K\cdot\mathbf J) - \mathbf K^2)\bigr] = \frac12(\mathbf J^2 - \mathbf K^2)$, so $C_d = -2(\mathbf J_+^2 + \mathbf J_-^2)$.
>
> **What the proof shows.**
> - The Casimir depends on the choice of invariant form; only its multiples are canonical. On $\mathfrak{so}(1,3)$ a second, independent invariant form ($\propto\varepsilon_{\mu\nu\rho\sigma}\omega^{\mu\nu}\omega'^{\rho\sigma}$) gives the second Casimir, proportional to $\mathbf J\cdot\mathbf K$, i.e. to $\mathbf J_+^2 - \mathbf J_-^2 = i\,\mathbf J\cdot\mathbf K$; the two together determine $(j_+, j_-)$.
> - ⚑ By-product (convention check): the examples match the register of [[Larsen PHY 513]] ($\mathbf J^2 = j(j+1)$ with $[J^i, J^j] = i\varepsilon^{ijk}J^k$; $K_i = \mathcal J^{0i}$); with $K_i = \mathcal J^{i0}$ the result $\mathbf K^2 - \mathbf J^2$ is unchanged (quadratic in $\mathbf K$).

^pf-cb-7-15

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-12|Def. §CB.7.12]], [[§CB.0 Linear Algebra in Components꞉ Bases, Changes of Basis, Duals and Tensors#^thm-cb-0-22|Theorem §CB.0.22]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]]

## Compact groups: unitarity and complete reducibility

The course's statement for $SU(2)$ and $SO(3)$, proved by averaging over $S^3$; Theorems §CB.7.17–§CB.7.19 below prove the same for every compact group, with the Haar measure in place of the measure on $S^3$:

> [!theorem] Theorem §CB.7.16: Compact Groups: Unitarity and Complete Reducibility
> Let $D$ be a finite-dimensional representation of $SU(2)$ or $SO(3)$ on $W$. Then
> 1. $W$ carries an inner product for which every $D(g)$ is unitary; in it the generators $D(T_a)$ are Hermitian;
> 2. $D$ is completely reducible: $W$ is an orthogonal direct sum of irreducible invariant subspaces.
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.2 (Derivation "Constructing every irreducible representation": "Hermitian generators are no restriction for the rotation group: it is compact …") · Hall, Props. 16.42, 16.51, 16.52 · Georgi §1.9, Thms. 1.1–1.2 (the same argument for finite groups, with a sum in place of the integral)*

^thm-cb-7-16

> [!derivation]- Derivation
> **1. An invariant integral on $SU(2)$.** By [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 1, $U(a, b) = \begin{pmatrix} a & b \\ -b^{\ast} & a^{\ast} \end{pmatrix}$ with $a = x_0 + ix_3$, $b = x_2 + ix_1$ identifies $SU(2)$ with the unit sphere $S^3 \subset \mathbb R^4$. Matrices of this form with arbitrary $(a, b)$ form a real 4-dimensional space $\mathbb H$, closed under products (multiplying out, $U(a_1, b_1)U(a_2, b_2) = U(a_1a_2 - b_1b_2^{\ast},\ a_1b_2 + b_1a_2^{\ast})$ for all $a_i, b_i$, the formula of Theorem §CB.2.2, 2), with $\det U(a, b) = |a|^2 + |b|^2 = x_0^2 + x_1^2 + x_2^2 + x_3^2$. For fixed $V \in SU(2)$, $X \mapsto VX$ is real-linear on $\mathbb H \cong \mathbb R^4$ and preserves the Euclidean norm, $\det(VX) = \det V\det X = \det X$; so it is an orthogonal map of $\mathbb R^4$, which maps $S^3$ onto itself and preserves the normalized surface measure $d\mu$ (orthogonal maps preserve Lebesgue measure, hence the measure $\mu(A) \propto \operatorname{vol}\{tx : 0 < t \le 1, x \in A\}$ of the cone over $A$). The same holds for $X \mapsto XV$. Hence for every continuous $f$ on $SU(2)$
>
> $$
> \int_{SU(2)} d\mu(U)\,f(UV) = \int_{SU(2)} d\mu(U)\,f(U), \qquad \int_{SU(2)} d\mu(U) = 1 .
> $$
>
> ⚑ By-product: the invariant measure is *finite* because the group is compact; this is the only place compactness enters → [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^ex-cb-7-20|Example §CB.7.20]].
>
> **2. Average an inner product.** Take any inner product $\langle\cdot, \cdot\rangle_0$ on $W$ and define
>
> $$
> \langle v, w\rangle = \int_{SU(2)} d\mu(U)\,\langle D(U)v, D(U)w\rangle_0 .
> $$
>
> It is sesquilinear because $\langle\cdot, \cdot\rangle_0$ is, and positive definite: for $v \ne 0$ the integrand $\|D(U)v\|_0^2$ is continuous in $U$ and positive ($D(U)$ is invertible), so its integral over a set of measure $1$ is positive.
>
> **3. Invariance.** For $V \in SU(2)$, using $D(U)D(V) = D(UV)$ and then step 1 with $f(U) = \langle D(U)v, D(U)w\rangle_0$:
>
> $$
> \langle D(V)v, D(V)w\rangle = \int d\mu(U)\,\langle D(UV)v, D(UV)w\rangle_0 = \int d\mu(U)\,\langle D(U)v, D(U)w\rangle_0 = \langle v, w\rangle .
> $$
>
> So every $D(V)$ is unitary for $\langle\cdot, \cdot\rangle$.
>
> **4. Hermitian generators.** For each generator, $s \mapsto D(e^{-isT_a}) = e^{-isD(T_a)}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 1) is unitary for all $s$: $(e^{-isD(T_a)})^\dagger = e^{isD(T_a)^\dagger}$ equals the inverse $e^{isD(T_a)}$. Differentiating at $s = 0$ gives $D(T_a)^\dagger = D(T_a)$ (Hall Prop. 16.42).
>
> **5. Orthogonal complements are invariant.** Let $U \subset W$ be invariant and $w \in U^\perp$. For $u \in U$ and $V \in SU(2)$, $\langle u, D(V)w\rangle = \langle D(V)^{-1}u, w\rangle = \langle D(V^{-1})u, w\rangle = 0$, because $D(V^{-1})u \in U$. So $U^\perp$ is invariant, and $W = U \oplus U^\perp$ ([[§22 Orthogonal Complements and Minimization Problems#^ladr-6-49|LADR Thm. 6.49]]). If $W$ is reducible, split it this way; each piece has smaller dimension and inherits an invariant inner product, so repeating the split terminates in an orthogonal sum of irreducible pieces (part 2).
>
> **6. $SO(3)$.** For a representation $\bar D$ of $SO(3)$, $D = \bar D\circ R$ with the covering map $R$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-3|Theorem §CB.2.3]]) is a representation of $SU(2)$ with the same set of operators, since $R$ is onto. An inner product invariant under $D$ is invariant under $\bar D$, and the invariant subspaces are the same.
>
> **What the derivation shows**
> - Hermiticity of generators, assumed by the ladder construction in Quantum Mechanics, is here a theorem, with compactness as its only input.
> - The argument fails for the Lorentz group: it is not compact (the rapidities range over $\mathbb R^3$), so its invariant measure has infinite total volume and the average does not exist, and indeed no nontrivial finite-dimensional representation is unitary → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-15|Theorem §CB.18.15]]. Complete reducibility of Lorentz representations needs another route, through the compact $SU(2)\times SU(2)$ ("unitarian trick") → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]].
> - Used next: the classification ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]]) needs only irreducible pieces; complete reducibility then gives every finite-dimensional representation ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], 3).

^der-cb-7-16

*Uses:* [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-3|Theorem §CB.2.3]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-49|LADR Thm. 6.49]]

The proof of the next theorem uses three theorems of analysis. The first two have no home in the vault (checked 2026-11-12, again 2026-12-09: Measure Theory (551) has Fubini's theorem on $\mathbb R^n$ only, [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]; Functional Analysis (556) has the Riesz representation theorem for Hilbert spaces, not for $C(X)$); their statements are quoted here word for word, in the notation of the texts, each read on the page cited, and are not proved in CB. The third, on integrals of forms, is now proved in Differentiable Manifolds (591, which reached the integration of forms in §90–§94): item 3 embeds the 591 statements and keeps Lee's wording, which 591 follows.

> [!abstract] Recalled: three theorems of analysis used for the Haar measure
> 1. **Riesz representation theorem for positive functionals on $C(X)$** (Riesz–Markov–Kakutani). Suppose $X$ is a compact metric space and $\ell$ a positive linear functional on $C(X)$. Then there exists a unique finite (positive) Borel measure $\mu$ so that $\ell(f) = \int_Xf(x)\,d\mu(x)$ for all $f \in C(X)$.
>
>    In the text $C(X)$ is the space of continuous real-valued functions on $X$, $\ell : C(X) \to \mathbb R$ is *positive* if $\ell(f) \ge 0$ whenever $f(x) \ge 0$ for all $x \in X$, and a Borel measure is a measure on the smallest $\sigma$-algebra containing the open sets.
> 2. **Fubini's theorem for a product of two measures.** Suppose $(X, \mathcal S, \mu)$ and $(Y, \mathcal T, \nu)$ are $\sigma$-finite measure spaces. Suppose $f : X\times Y \to [-\infty, \infty]$ is $\mathcal S\otimes\mathcal T$-measurable and $\int_{X\times Y}|f|\,d(\mu\times\nu) < \infty$. Then $\int_Y|f(x, y)|\,d\nu(y) < \infty$ for almost every $x \in X$ and $\int_X|f(x, y)|\,d\mu(x) < \infty$ for almost every $y \in Y$. Furthermore, (a) $x \mapsto \int_Yf(x, y)\,d\nu(y)$ is an $\mathcal S$-measurable function on $X$, (b) $y \mapsto \int_Xf(x, y)\,d\mu(x)$ is a $\mathcal T$-measurable function on $Y$, and
>
> $$
> \int_{X\times Y}f\,d(\mu\times\nu) = \int_X\int_Yf(x, y)\,d\nu(y)\,d\mu(x) = \int_Y\int_Xf(x, y)\,d\mu(x)\,d\nu(y) .
> $$
>
>    In the text $\mathcal S\otimes\mathcal T$ is the smallest $\sigma$-algebra on $X\times Y$ that contains $\{A\times B : A \in \mathcal S, B \in \mathcal T\}$, the product measure is $(\mu\times\nu)(E) = \int_X\int_Y\chi_E(x, y)\,d\nu(y)\,d\mu(x)$ for $E \in \mathcal S\otimes\mathcal T$, and a measure is finite if $\mu(X) < \infty$, $\sigma$-finite if the whole space is a countable union of sets of finite measure; so finite measures are $\sigma$-finite.
> 3. **Integrals of forms: positivity and diffeomorphism invariance**, proved in MATH 591: (c) is [[§94 Integration on Top-Degree Cohomology#^lem-94-8|591 Lemma §94.8]] and (d) is [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]], embedded below. Lee's wording, quoted on 2026-11-12: Suppose $M$ and $N$ are nonempty oriented smooth $n$-manifolds with or without boundary, and $\omega, \eta$ are compactly supported $n$-forms on $M$. (c) Positivity: if $\omega$ is a positively oriented orientation form, then $\int_M\omega > 0$. (d) Diffeomorphism invariance: if $F : N \to M$ is an orientation-preserving or orientation-reversing diffeomorphism, then $\int_M\omega = \int_NF^{\ast}\omega$ if $F$ is orientation-preserving, and $\int_M\omega = -\int_NF^{\ast}\omega$ if $F$ is orientation-reversing. (Parts (a), linearity, and (b), orientation reversal $\int_{-M}\omega = -\int_M\omega$, of the same proposition are not quoted in full.)
>
> ![[§94 Integration on Top-Degree Cohomology#^lem-94-8]]
>
> ![[§93 Orientation-Preserving Maps#^cor-93-6]]
>
> *Source: 1: E. M. Stein and R. Shakarchi, Functional Analysis: Introduction to Further Topics in Analysis (Princeton Lectures in Analysis IV, 2011), Ch. 1 §7.1, Theorem 7.1, p. 29 (the definitions: pp. 28–29) · 2: S. Axler, Measure, Integration & Real Analysis (open-access version of 16 August 2025), 5.32 Fubini's Theorem, p. 132; Definitions 5.2 (p. 117), 5.18 (p. 123), 5.25 (p. 126) · 3: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Proposition 16.6 (Properties of Integrals of Forms), p. 407, = [[§94 Integration on Top-Degree Cohomology#^lem-94-8|591 Lemma §94.8]] ((c), for compact $M$) and [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]] ((d)) · all three read in the user's copies (OneDrive, Math/551 and Math/591 textbooks) on 2026-11-12; 1–2 quoted, not proved here; 3 proved in 591*

> [!theorem] Theorem §CB.7.17: Haar Measure on a Compact Group
> On every compact matrix Lie group $G$ there is a unique Borel probability measure $\mu$ invariant under left and right translations: $\int_Gf(hg)\,d\mu(g) = \int_Gf(gh)\,d\mu(g) = \int_Gf(g)\,d\mu(g)$ for every continuous $f$ and $h \in G$. For $SU(2) \cong S^3$ ([[§43 The Unit Quaternions and SU(2)#^prop-43-5|591 Prop. §43.5]]) it is the normalized round measure of $S^3$.
>
> *Source: Lee, Introduction to Smooth Manifolds, Prop. 16.10 (existence of a left-invariant volume form) · Etingof, Lie Groups and Lie Algebras (MIT 18.755), §34.4, Prop. 34.8 (compact groups are unimodular), Thm. 37.1 (uniqueness) · the same construction in MATH 591: [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|591 Prop. §85.3]] (left-invariant forms are determined by their value at the identity), [[§94 Integration on Top-Degree Cohomology#^lem-94-8|591 Lemma §94.8]], [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]] · cited in [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-16|Theorem §CB.7.16]] · Measure Theory (551) for the measure-theoretic background · the three theorems of analysis used in the proof: the Recalled block above (Stein–Shakarchi IV, Thm. 7.1; Axler, MIRA 5.32; Lee, Prop. 16.6)*

^thm-cb-7-17

> [!proof]- Proof
> *Source: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Prop. 16.10 and its proof (the Haar volume form) for Steps 1–3 · P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes (2024), §34.4 and Prop. 34.8 (right invariance: "the representation of G on $|\wedge^n\mathfrak g^\ast|$ defines a continuous homomorphism $\rho : G \to \mathbb R_+$. Since G is compact, the image … is a compact subgroup of $\mathbb R_+$ … the trivial group") for Step 4, and the last paragraph of the proof of Thm. 37.1 (a left-invariant and a right-invariant normalized integral agree) for Step 5 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf). Step 6 is the vault's [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], step 1.*
>
> **Step 1** (a left-invariant volume form; Lee; [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|591 Prop. §85.3]]). By [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-15|Theorem §CB.1.15]], $G$ is a Lie group of dimension $n = \dim\mathfrak g$. If $n = 0$, $G$ is discrete and compact, hence finite, and $\mu = \frac1{|G|}\times$counting measure works; let $n \ge 1$. Choose a basis $X_1, \dots, X_n$ of $\mathfrak g = T_{\mathbb 1}G$ and let $E_i$ be the left-invariant vector fields with $E_i(\mathbb 1) = X_i$ ([[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-3|591 Def. §60.3]]); they form a global frame. Let $\varepsilon^1, \dots, \varepsilon^n$ be the dual coframe. Then $(L_g^\ast\varepsilon^i)(E_j) = \varepsilon^i(L_{g\ast}E_j) = \varepsilon^i(E_j) = \delta^i{}_j$, so each $\varepsilon^i$, and hence $\omega = \varepsilon^1\wedge\cdots\wedge\varepsilon^n$, is left-invariant: $L_g^\ast\omega = \omega$. $\omega$ vanishes nowhere ($\omega(E_1, \dots, E_n) = 1$); orient $G$ so that $\omega$ is positive.
>
> **Step 2** (left-invariant forms are multiples of $\omega$; Lee; [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|591 Prop. §85.3]] for $k = n$: $\omega \mapsto \omega_{\mathbb 1}$ is an isomorphism from the left-invariant $n$-forms onto $\Lambda^n\mathfrak g^\ast$, of dimension $\binom nn = 1$). A left-invariant $n$-form $\tilde\omega$ satisfies $\tilde\omega_g = L_{g^{-1}}^\ast\tilde\omega_{\mathbb 1}$, and $\tilde\omega_{\mathbb 1} = c\,\omega_{\mathbb 1}$ for a real $c$ (the top exterior power of $T_{\mathbb 1}^\ast G$ is one-dimensional); so $\tilde\omega = c\,\omega$.
>
> **Step 3** (the measure and left invariance). $G$ is compact and oriented, so $\int_G\omega > 0$ (recalled above, 3(c): [[§94 Integration on Top-Degree Cohomology#^lem-94-8|591 Lemma §94.8]] with $f = 1$); put $\omega_G = \omega/\int_G\omega$ and $I(f) = \int_Gf\,\omega_G$ for continuous real-valued $f$ (complex-valued $f$ are integrated through their real and imaginary parts). $I$ is linear, positive ($f \ge 0 \Rightarrow I(f) \ge 0$) and $I(1) = 1$; $G$ is a compact metric space (a closed bounded subset of the $n\times n$ matrices), so by the Riesz representation theorem for positive functionals (Riesz–Markov–Kakutani; recalled above, 1; used in the same role in Etingof, §37.1) $I$ is integration against a unique finite Borel measure $\mu$, and $\mu(G) = I(1) = 1$: a Borel probability measure. (Lee states Prop. 16.6, and 591 its Lemma §94.8, for forms that are smooth by their convention; for a continuous $f$ the form $f\,\omega_G$ is continuous, and the definition of the integral, Lee eq. (16.2), which rests on integrals of continuous forms over domains of integration in $\mathbb R^n$, p. 402, and parts (c), (d) are used here in that generality: their proofs, Lee pp. 403–408, use the change of variables formula for continuous integrands and partitions of unity. This extension is not written out here.) Left invariance: $L_h$ is a diffeomorphism with $L_h^\ast\omega_G = \omega_G$, hence orientation-preserving, so $\int_G(f\circ L_h)\,\omega_G = \int_GL_h^\ast(f\,\omega_G) = \int_Gf\,\omega_G$ (diffeomorphism invariance of the integral, recalled above, 3(d): Lee, Prop. 16.6 = [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]], 1).
>
> **Step 4** (right invariance; Etingof, Prop. 34.8). Left and right translations commute, $L_gR_h = R_hL_g$, so $R_h^\ast\omega_G$ is left-invariant and by Step 2 $R_h^\ast\omega_G = \chi(h)\,\omega_G$ with $\chi(h) \ne 0$ ($R_h$ is a diffeomorphism). From $R_{hk} = R_k\circ R_h$, $R_{hk}^\ast = R_h^\ast R_k^\ast$ and $\chi(hk) = \chi(h)\chi(k)$. $\chi$ is continuous ($\chi(h) = (R_h^\ast\omega_G)_{\mathbb 1}(X_1, \dots, X_n)/(\omega_G)_{\mathbb 1}(X_1, \dots, X_n)$, and $(R_h^\ast\omega_G)_{\mathbb 1}(X_1, \dots, X_n) = (\omega_G)_h(X_1h, \dots, X_nh)$ depends continuously on $h$). So $|\chi| : G \to (\mathbb R_{>0}, \cdot)$ is a continuous homomorphism and $|\chi|(G)$ is a compact subgroup of $\mathbb R_{>0}$. If it contained $t \ne 1$, it would contain $t^k$ for all $k \in \mathbb Z$, which is unbounded or accumulates at $0$: not compact. So $|\chi| = 1$, $\chi(h) = \pm1$. If $\chi(h) = 1$, $R_h$ preserves orientation and $\int(f\circ R_h)\,\omega_G = \int R_h^\ast(f\,\omega_G) = \int f\,\omega_G$. If $\chi(h) = -1$, $R_h$ reverses it and $\int R_h^\ast(f\,\omega_G) = -\int f\,\omega_G$ (recalled above, 3(d), the orientation-reversing case: [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]], 2), i.e. $-\int(f\circ R_h)\,\omega_G = -\int f\,\omega_G$. Either way $\int f(gh)\,d\mu(g) = \int f\,d\mu$.
>
> **Step 5** (uniqueness; Etingof, Thm. 37.1). Let $\mu'$ be another Borel probability measure that is left-invariant. For continuous $f$, $F(g, h) = f(gh)$ is continuous and bounded on $G\times G$. It is measurable for the product $\sigma$-algebra $\mathcal B_G\otimes\mathcal B_G$ of the Borel sets: $G$, a subset of the $n\times n$ matrices, has a countable base $\{B_k\}$ of open sets, so every open subset of $G\times G$ is a countable union of sets $B_k\times B_l$ and lies in $\mathcal B_G\otimes\mathcal B_G$, and with it every preimage $F^{-1}(O)$ of an open set $O$. Moreover $\int|F|\,d(\mu\times\mu') \le \sup|f|\cdot(\mu\times\mu')(G\times G) = \sup|f| < \infty$. So Fubini's theorem for the product of the two finite measures applies (recalled above, 2; the $\mathbb R^n$ case is [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]):
>
> $$
> \int f\,d\mu = \int\Bigl(\int f(gh)\,d\mu(g)\Bigr)d\mu'(h) = \int\Bigl(\int f(gh)\,d\mu'(h)\Bigr)d\mu(g) = \int\Bigl(\int f\,d\mu'\Bigr)d\mu(g) = \int f\,d\mu',
> $$
>
> using right invariance of $\mu$ (Step 4) in the first equality and left invariance of $\mu'$ in the third. Integrals of all continuous functions determine a finite Borel measure on the compact metric space $G$ (the uniqueness in the theorem recalled above, 1), so $\mu' = \mu$. In particular the measure is unique even among merely left-invariant ones.
>
> **Step 6** ($SU(2)$). The normalized round measure on $S^3 \cong SU(2)$ is invariant under left and right multiplication, which act on $\mathbb R^4$ by orthogonal maps ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], step 1), and has total mass $1$; by Step 5 it is the Haar measure.
>
> **What the proof shows.**
> - ⚑ By-product: compactness enters twice: the total volume $\int_G\omega$ is finite (normalization), and the modular character $|\chi|$ must be trivial (right invariance). For a non-compact group such as $SO^+(1,3)$ an invariant measure exists but has infinite volume, so averaging (Theorem §CB.7.18) is impossible → [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^ex-cb-7-20|Example §CB.7.20]].
> - Used next: the averaged inner product (Theorem §CB.7.18), and the invariant integral on $SU(2)\times SU(2)$ in Weyl's trick (Theorem §CB.7.21).

^pf-cb-7-17

*Uses:* [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-15|Theorem §CB.1.15]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-3|591 Def. §60.3]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|591 Prop. §85.3]], [[§94 Integration on Top-Degree Cohomology#^lem-94-8|591 Lemma §94.8]], [[§93 Orientation-Preserving Maps#^cor-93-6|591 Cor. §93.6]], [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]]

> [!theorem] Theorem §CB.7.18: Representations of Compact Groups Are Unitary
> Every finite-dimensional representation $D$ of a compact matrix Lie group $G$ on $W$ is unitary ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]): if $\langle\cdot,\cdot\rangle_0$ is any inner product on $W$, then $\langle v, w\rangle = \int_G\langle D(g)v, D(g)w\rangle_0\,d\mu(g)$ (Haar, [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]]) is an inner product for which every $D(g)$ is unitary, and the physicists' generators are Hermitian.
>
> *Finite groups:* the average is a sum, $\langle v, w\rangle = \sum_{h \in G}(hv, hw)$, [[§63 Invariant Inner Products and Maschke over ℝ#^def-63-4|493 Def. §63.4]] and [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|493 Prop. §63.5]] (real), [[§64 Sesquilinear and Hermitian Forms#^prop-64-5|493 Prop. §64.5]] (complex).
>
> *Source: Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Props. 5.16–5.17 and Exercise 3 · Etingof, Lie Groups and Lie Algebras (MIT 18.755), Prop. 35.1 · Smith, Groups and their Representations, Ch. 3 §8 (the finite-group averaging)*

^thm-cb-7-18

> [!proof]- Proof
> *Source: B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5, Prop. 5.17 and its proof (averaging an inner product with Haar measure; Prop. 5.16 is the finite-group sum, as in K. E. Smith, Groups and their Representations, Ch. 3 §8) (https://arxiv.org/abs/math-ph/0005032) · P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, Prop. 35.1 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf). The Hermitian generators (Step 4) are Hall's Exercise 3 of Ch. 5, done as in [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], step 4.*
>
> **Step 1** (well defined). $D$ is continuous, so $g \mapsto \langle D(g)v, D(g)w\rangle_0$ is a continuous function on the compact $G$, and its integral against the probability measure $\mu$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]]) exists. ⚑ By-product: this is the only place compactness is used (a finite invariant measure).
>
> **Step 2** (an inner product). $\langle v, w\rangle$ is sesquilinear and Hermitian-symmetric because $\langle\cdot,\cdot\rangle_0$ is and the integral is linear. For $v \ne 0$, $g \mapsto \|D(g)v\|_0^2$ is continuous and positive ($D(g)$ is invertible), so it has a positive minimum $m$ on the compact $G$, and $\langle v, v\rangle \ge m\,\mu(G) = m > 0$.
>
> **Step 3** (invariance). For $h \in G$, using $D(g)D(h) = D(gh)$ and then right invariance of $\mu$ (Theorem §CB.7.17) with $F(g) = \langle D(g)v, D(g)w\rangle_0$:
>
> $$
> \langle D(h)v, D(h)w\rangle = \int_G\langle D(gh)v, D(gh)w\rangle_0\,d\mu(g) = \int_GF(gh)\,d\mu(g) = \int_GF(g)\,d\mu(g) = \langle v, w\rangle .
> $$
>
> So every $D(h)$ is unitary for $\langle\cdot,\cdot\rangle$, and $D$ is unitary ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]).
>
> **Step 4** (Hermitian generators). For $X \in \mathfrak g$, $D(e^{sX}) = e^{s\,d(X)}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]] with $H = GL(W)$) is unitary for every real $s$: $\langle e^{s\,d(X)}v, e^{s\,d(X)}w\rangle = \langle v, w\rangle$. Differentiating at $s = 0$ (product rule) gives $\langle d(X)v, w\rangle + \langle v, d(X)w\rangle = 0$: $d(X)^\dagger = -d(X)$. Hence $D(T_a) = i\,d(X_a)$ satisfies $D(T_a)^\dagger = -i\,d(X_a)^\dagger = i\,d(X_a) = D(T_a)$.
>
> **What the proof shows.**
> - Unitarity of a finite-dimensional representation of a compact group is a theorem, not an assumption; the generators of rotations are Hermitian for this reason.
> - The new inner product depends on the starting $\langle\cdot,\cdot\rangle_0$; on an irreducible representation it is unique up to a positive factor (two invariant inner products differ by an intertwiner, Theorem §CB.7.5).

^pf-cb-7-18

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]

> [!theorem] Theorem §CB.7.19: Unitary Representations Are Completely Reducible
> Let a finite-dimensional representation on a space with an inner product be either a unitary representation of a group or of a Lie algebra ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]), or a representation $\gamma$ of an associative algebra $A$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-9|Def. §CB.7.9]]) whose image is closed under adjoints, $\gamma(a)^\dagger \in \gamma(A)$ for every $a \in A$. Then the orthogonal complement of an invariant subspace is invariant, and the representation is an orthogonal direct sum of irreducible ones: completely reducible ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9|Def. §CB.4.9]]). Hence every finite-dimensional representation of a compact matrix Lie group is completely reducible ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]]).
>
> *Finite groups:* Maschke's theorem, [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|493 Thm. §62.10]], proved there by averaging a projection, [[§62 Direct Sums and Maschke's Theorem#^lem-62-9|493 Lemma §62.9]], and in inner-product form, [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-3|493 Cor. §63.3]] (any group preserving an inner product) and [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-6|493 Cor. §63.6]].
>
> *Source: Hall, An Elementary Introduction to Groups and Representations, Ch. 5 §5, Props. 5.14, 5.15, 5.17 · Smith, Groups and their Representations, Ch. 3 §8 (Thms. 8.1, 8.2) · Etingof, Lie Groups and Lie Algebras (MIT 18.755), Cor. 35.2*

^thm-cb-7-19

> [!proof]- Proof
> *Source: B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5 §5, Prop. 5.15 (the complement $U^\perp$ is invariant) and Prop. 5.14 (induction on dimension), with proofs (https://arxiv.org/abs/math-ph/0005032) · K. E. Smith, Groups and their Representations, Ch. 3 §8, Thms. 8.1–8.2 (the same induction, with an averaged projection instead of an inner product) · P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, Cor. 35.2 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf). The Lie-algebra and associative-algebra cases of Step 1 are the same computation with the adjoint in place of the inverse.*
>
> **Step 1** (the orthogonal complement is invariant; Hall, Prop. 5.15). Let $U \subset W$ be invariant and $w \in U^\perp$, $u \in U$.
> - *Group*, $D(g)$ unitary: $\langle u, D(g)w\rangle = \langle D(g)^\dagger u, w\rangle = \langle D(g^{-1})u, w\rangle = 0$, since $D(g)^\dagger = D(g)^{-1} = D(g^{-1})$ and $D(g^{-1})u \in U$.
> - *Lie algebra*, $D(T_a)$ Hermitian, i.e. $d(X)^\dagger = -d(X)$: $\langle u, d(X)w\rangle = \langle d(X)^\dagger u, w\rangle = -\langle d(X)u, w\rangle = 0$.
> - *Associative algebra* with $\gamma(a)^\dagger = \gamma(a')$ for some $a' \in A$: $\langle u, \gamma(a)w\rangle = \langle\gamma(a')u, w\rangle = 0$.
>
> In each case $U^\perp$ is invariant.
>
> **Step 2** (splitting). $W = U \oplus U^\perp$ ([[§22 Orthogonal Complements and Minimization Problems#^ladr-6-49|LADR 6.49]]), both summands invariant (Step 1), and each with the restricted inner product is again unitary. In a basis adapted to $U \oplus U^\perp$ every represented operator is block diagonal: the representation is equivalent to the direct sum of its restrictions ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8|Def. §CB.4.8]]).
>
> **Step 3** (induction on dimension; Hall, Prop. 5.14). If $\dim W = 1$, $W$ is irreducible. Suppose the claim holds below dimension $n$ and $\dim W = n$. If $W$ is irreducible, it is a direct sum with one summand. Otherwise there is an invariant $U$ with $0 \ne U \ne W$; by Step 2, $W = U \oplus U^\perp$ with $\dim U, \dim U^\perp < n$, both unitary, so each is an orthogonal direct sum of irreducible invariant subspaces, and so is $W$.
>
> **Step 4** (compact groups). By [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]] every finite-dimensional representation of a compact matrix Lie group is unitary for some inner product; Steps 1–3 apply.
>
> **What the proof shows.**
> - An invariant inner product is a machine for producing invariant complements; without it complements may not exist (the Galilean boosts of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^ex-cb-7-20|Example §CB.7.20]]).
> - The pieces are orthogonal; for the Lorentz algebra the complete reducibility comes instead from the compact real form (Theorem §CB.7.21), and the pieces are orthogonal only for an inner product that makes boosts non-unitary.

^pf-cb-7-19

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]], [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-49|LADR 6.49]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8|Def. §CB.4.8]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9|Def. §CB.4.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]

> [!remark] Remark: From finite groups to compact groups
> The 493 proofs — Maschke ([[§62 Direct Sums and Maschke's Theorem#^thm-62-10|493 Thm. §62.10]]), the averaged inner product ([[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|493 Prop. §63.5]]), the count of invariants ([[§66 Invariant Vectors#^thm-66-13|493 Thm. §66.13]]), orthogonality of characters ([[§71 The Character Table#^prop-71-7|493 Prop. §71.7]]) — use the group only through the average $\frac1{\lvert G\rvert}\sum_{g\in G}$: linear, positive, of total weight $1$, unchanged by $g \to hg$ and $g \to gh$. The Haar integral $\int_Gdg$ of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]] has the same four properties, so each proof runs with the sum replaced by the integral.
> - *Unchanged:* invariance of the averaged inner product (Theorem §CB.7.18, step 3, as 493 Prop. §63.5); invariant orthogonal complements and the induction on dimension (Theorem §CB.7.19, steps 1–3, as [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-2|493 Prop. §63.2]]); Schur's lemma (Theorem §CB.7.4), which never averages.
> - *Needs compactness:* that the average exists with total mass $1$ — a finite invariant measure, with trivial modular character (Theorem §CB.7.17, steps 3–4) — and continuity of the averaged integrand, which makes $\langle v, v\rangle > 0$ (Theorem §CB.7.18, steps 1–2).
> - *Fails for $SL(2, \mathbb C)$ and $SO^+(1,3)$:* they are noncompact, an invariant measure has infinite mass and nothing can be averaged; no nontrivial finite-dimensional representation is unitary ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]]; for the group, [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-15|Theorem §CB.18.15]], pointer), and for the noncompact $\mathbb R$ complements can fail (Example §CB.7.20, as [[§62 Direct Sums and Maschke's Theorem#^ex-62-3|493 Ex. §62.3]] for $\mathbb Z$). Complete reducibility comes back through Weyl's unitary trick ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]]): average over the compact $SU(2)\times SU(2)$, which has the same finite-dimensional representations; unitarity of boosts does not come back.
>
> | | finite $G$ (493) | compact $G$: $SU(2)$, $SO(3)$ | $SL(2, \mathbb C)$, $SO^+(1,3)$, finite-dim. |
> |---|---|---|---|
> | averaging | $\frac1{\lvert G\rvert}\sum_g$ | Haar $\int_Gdg$, mass $1$ | none (infinite mass); average over $SU(2)\times SU(2)$ |
> | invariant inner product | $\sum_h(hv, hw)$ | $\int(D(g)v, D(g)w)\,dg$ | none making boosts unitary |
> | unitarity | every representation | every representation | trivial representation only |
> | complete reducibility | Maschke | Theorem §CB.7.19 | unitary trick, Theorem §CB.7.21 |
> | Schur | 493 Props. §70.6, §70.9 | Theorem §CB.7.4 | Theorem §CB.7.4 |
> | characters | class functions on $G$ | of $SU(2)$: $\chi_j(\theta)$, one angle | $\chi_{j_+}(\theta - i\eta)\chi_{j_-}(\theta + i\eta)$, unbounded |
> | orthogonality | $\frac1{\lvert G\rvert}\sum_g\chi_U\overline{\chi_V} = \delta$ | $\frac1\pi\int_0^{2\pi}\chi_j\chi_{j'}\sin^2\frac\theta2\,d\theta = \delta_{jj'}$ | none on the group; on the compact form |
> | number of irreducibles | number of classes (493 Thm. §78.8) | $SU(2)$: one $V_j$ for each $j \in \frac12\mathbb Z_{\ge0}$; $SO(3)$: integer $j$ | one $(j_+, j_-)$ for each pair |
>
> The character rows are worked out in [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin|§CB.11]] and [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]] (pointers).
>
> *Source: K. E. Smith, Groups and their Representations, Ch. 3 §8 (finite-group averaging) · 493 §62–§71, §78 · the comparison written here*

^rem-cb-7-1

What fails without compactness, worked out for boosts:

> [!example] Example §CB.7.20: Galilean and Lorentz Boosts as Representations of ℝ
> Boosts along $z$ act on $(t, z)$. Compare the Galilean boost $G(v)$ with the active Lorentz boost $B(\eta)$ of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-5|Theorem §CB.5.5]], both representations of the additive group $\mathbb R$ (velocities, resp. rapidities, add).
>
> $$
> G(v) = \begin{pmatrix} 1 & 0 \\ v & 1 \end{pmatrix}, \qquad B(\eta) = \begin{pmatrix} \cosh\eta & \sinh\eta \\ \sinh\eta & \cosh\eta \end{pmatrix}, \qquad G(v)G(u) = G(u + v), \quad B(\eta)B(\eta') = B(\eta + \eta') .
> $$
>
> *Galilean.* The line $\{(0, z)\}$ is invariant: $G(v)(0, z) = (0, z)$. Any other line is spanned by some $(1, c)$, and $G(v)(1, c) = (1, c + v)$ is not a multiple of $(1, c)$ for $v \ne 0$. So $G$ is reducible but not completely reducible, and hence (by step 5 of Derivation §CB.7.16) has no invariant inner product.
>
> *Lorentz.* On the light-cone vectors $e_\pm = (1, \pm1)$, $B(\eta)e_\pm = (\cosh\eta \pm \sinh\eta)\,e_\pm = e^{\pm\eta}e_\pm$: $B$ is completely reducible, the sum of the one-dimensional representations $\eta \mapsto e^{\pm\eta}$. Neither is unitary: an invariant inner product would need $\|B(\eta)e_+\|^2 = e^{2\eta}\|e_+\|^2 = \|e_+\|^2$. In physicist's form $B(\eta) = e^{-i\eta K}$ with $Ke_\pm = \pm i\,e_\pm$, an anti-Hermitian generator.
>
> Both failures have the same root: $\mathbb R$ is not compact, and no finite invariant measure exists to average with (step 1 of Derivation §CB.7.16). Rotations of the $(x, y)$ plane, a compact group, are unitary.
>
> *Source: Georgi §1.8, eq. (1.23) (the additive group of the integers: reducible, not completely reducible); the boosts worked here*

^ex-cb-7-20

## Weyl's unitary trick

> [!theorem] Theorem §CB.7.21: Weyl's Unitary Trick
> Let $\mathfrak g$ be a real Lie algebra and $K$ a compact, simply connected matrix Lie group whose Lie algebra $\mathfrak k$ and $\mathfrak g$ are real forms of the same complex Lie algebra ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-14|Def. §CB.4.14]]). Then every finite-dimensional representation of $\mathfrak g$ on a complex space is completely reducible. In particular this holds for $\mathfrak g = \mathfrak{so}(1,3)$ and for $\mathfrak g = \mathfrak{sl}(2, \mathbb C)_{\mathbb R}$, with $K = SU(2)\times SU(2)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]]), and for $\mathfrak{su}(2)$ and $\mathfrak{sl}(2, \mathbb C)$ with $K = SU(2)$.
>
> *Source: Etingof, Lie Groups and Lie Algebras (MIT 18.755), §35.1 after Cor. 35.2 ("Weyl's unitary trick", for $\mathfrak{sl}_n$ via $SU(n)$) · the Lorentz case written in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]], Derivation, steps 1–5*

^thm-cb-7-21

> [!proof]- Proof
> *Source: P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, §35.1, the paragraph after Cor. 35.2: representations of the simply connected compact $SU(n)$ are the same as representations of $\mathfrak{su}(n)$ or of its complexification $\mathfrak{sl}_n$, so the compact-group theorem gives complete reducibility for $\mathfrak{sl}_n$ ("Weyl's unitary trick") (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf) · the vault's [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^der-cb-18-6|Derivation §CB.18.6]], steps 1–5, for the Lorentz case, generalized here. Step 2 uses the Lie correspondence, Theorem §CB.3.21, whose proof is still a placeholder; this proof is complete relative to it.*
>
> **Step 1** (move the representation to $\mathfrak k$). Let $d$ be a representation of $\mathfrak g$ on a finite-dimensional complex $W$. $\mathfrak g$ and $\mathfrak k$ are real forms of one complex algebra $\mathfrak h$, so by [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]] there is a representation $d_{\mathfrak k}$ of $\mathfrak k$ on the same $W$ (extend $d$ complex-linearly to $\mathfrak h$, restrict to $\mathfrak k$) with exactly the same invariant subspaces.
>
> **Step 2** (integrate to $K$). $K$ is simply connected, so by [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-21|Theorem §CB.3.21]] (with $H = GL(W)$) there is a representation $D$ of $K$ on $W$ with $D_\ast = d_{\mathfrak k}$, i.e. $D(e^X) = e^{d_{\mathfrak k}(X)}$.
>
> **Step 3** (complete reducibility for $K$). $K$ is compact, so $W = W_1\oplus\cdots\oplus W_r$ with each $W_i$ invariant and irreducible under $D$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-19|Theorem §CB.7.19]]).
>
> **Step 4** (back to $\mathfrak k$). $K$ is connected (simply connected includes connected), so a subspace is invariant under all $D(k)$ iff it is invariant under all $d_{\mathfrak k}(X)$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2). So the $W_i$ are invariant and irreducible under $d_{\mathfrak k}$.
>
> **Step 5** (back to $\mathfrak g$). By Step 1, the $W_i$ are invariant and irreducible under $d$: $d$ is completely reducible ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9|Def. §CB.4.9]]).
>
> **Step 6** (the instances). $K = SU(2)\times SU(2)$, realized as block-diagonal matrices in $GL(4, \mathbb C)$, is closed, compact (a product of compact sets) and simply connected ($SU(2) \cong S^3$, [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 1, is, [[§37 The Fundamental Group of Sⁿ#^thm-37-3|590 Thm. §37.3]], and $\pi_1$ of a product is the product, [[§29 The Fundamental Group#^thm-29-7|590 Thm. §29.7]]). Its Lie algebra is $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$ (block-diagonal exponentials $e^{s(X\oplus Y)} = e^{sX}\oplus e^{sY}$, [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]), a real form of $\mathfrak{sl}(2, \mathbb C)\oplus\mathfrak{sl}(2, \mathbb C)$ (componentwise [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-6|Theorem §CB.6.6]]: the fixed set of $(X, Y) \mapsto (-X^\dagger, -Y^\dagger)$). $\mathfrak{so}(1,3)$ is a real form of the same algebra ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], 1), and $\mathfrak{sl}(2, \mathbb C)_{\mathbb R} \cong \mathfrak{so}(1,3)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]]), an isomorphism carrying representations and their invariant subspaces along. For $\mathfrak{su}(2)$ take $K = SU(2)$ itself ($\mathfrak g = \mathfrak k$); complex-linear representations of $\mathfrak{sl}(2, \mathbb C) = \mathfrak{su}(2)_{\mathbb C}$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]]) are those of $\mathfrak{su}(2)$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]).
>
> **What the proof shows.**
> - ⚑ By-product: complete reducibility of non-unitary representations (Lorentz) is borrowed from a compact group with the same complexified algebra; unitarity is *not* borrowed: the boosts stay non-unitary ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]]).
> - The single input not proved in CB is the Lie correspondence (Step 2), quoted in the same way in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^der-cb-18-6|Derivation §CB.18.6]], step 2.

^pf-cb-7-21

*Uses:* [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-21|Theorem §CB.3.21]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-19|Theorem §CB.7.19]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], [[§37 The Fundamental Group of Sⁿ#^thm-37-3|590 Thm. §37.3]], [[§29 The Fundamental Group#^thm-29-7|590 Thm. §29.7]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-6|Theorem §CB.6.6]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]]

The Lorentz case — every finite-dimensional representation of the Lorentz algebra is a sum of representations $(j_+, j_-)$ — is [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]] in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)|§CB.18]]; its proof is the trick above.

## Noncompact simple algebras have no finite-dimensional unitary representations

> [!theorem] Theorem §CB.7.22: No Nontrivial Finite-Dimensional Unitary Representation of a Noncompact Simple Algebra
> Let $\mathfrak g$ be a real simple Lie algebra ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-13|Def. §CB.4.13]]) that has no positive-definite invariant inner product ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]]). Then every finite-dimensional unitary representation of $\mathfrak g$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]) is zero. $\mathfrak{so}(1,3)$ satisfies the hypothesis: $\mathrm{ad}$ of a boost generator has nonzero real eigenvalues, impossible for an operator that is skew for an inner product.
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.3 (Principle "Hermitian generators do not make boosts unitary", citing Weinberg vol. 1 ch. 2; statement) · the trace-form argument written here (cf. Etingof, Lie Groups and Lie Algebras, MIT 18.755, Lemma 18.6, which uses the same form $\operatorname{Tr}_V(xy)$)*

^thm-cb-7-22

> [!proof]- Proof
> *Written here. The form $B_V(x, y) = \operatorname{Tr}|_V(xy)$ of a representation and the fact that its kernel is an ideal are used the same way in P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, proof of Lemma 18.6 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf); the user's notes (Ch. 7 §7.3) state the result and cite Weinberg. The Lorentz group version, by eigenvalues, is [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-15|Theorem §CB.18.15]].*
>
> **Step 1** (unitary means anti-Hermitian). A unitary representation has $D(T_a) = i\,d(X_a)$ Hermitian ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]), i.e. $d(X_a)^\dagger = -d(X_a)$, and by real linearity $d(X)^\dagger = -d(X)$ for all $X \in \mathfrak g$.
>
> **Step 2** (the kernel is an ideal). If $d(A) = 0$, then $d([X, A]) = [d(X), d(A)] = 0$ for every $X$: $\ker d$ is an ideal ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]]). $\mathfrak g$ is simple, so $\ker d = \mathfrak g$ (then $d = 0$, the claim) or $\ker d = 0$.
>
> **Step 3** (a faithful unitary representation gives an invariant inner product). Suppose $\ker d = 0$ and put $B(X, Y) = -\operatorname{tr}(d(X)d(Y))$. It is real: $\overline{\operatorname{tr}(d(X)d(Y))} = \operatorname{tr}\bigl((d(X)d(Y))^\dagger\bigr) = \operatorname{tr}(d(Y)^\dagger d(X)^\dagger) = \operatorname{tr}(d(Y)d(X)) = \operatorname{tr}(d(X)d(Y))$. It is symmetric (cyclicity of the trace) and bilinear. It is positive definite: $B(X, X) = -\operatorname{tr}(d(X)^2) = \operatorname{tr}(d(X)^\dagger d(X)) = \sum_{ij}|d(X)_{ij}|^2 > 0$ for $X \ne 0$, since $d$ is injective. It is invariant ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]]): with $d([Z, X]) = [d(Z), d(X)]$,
>
> $$
> B([Z, X], Y) + B(X, [Z, Y]) = -\operatorname{tr}\bigl(d(Z)d(X)d(Y) - d(X)d(Z)d(Y) + d(X)d(Z)d(Y) - d(X)d(Y)d(Z)\bigr) = -\operatorname{tr}\bigl(d(Z)d(X)d(Y)\bigr) + \operatorname{tr}\bigl(d(X)d(Y)d(Z)\bigr) = 0 .
> $$
>
> This contradicts the hypothesis, so $\ker d = \mathfrak g$ and $d = 0$.
>
> **Step 4** ($\mathfrak{so}(1,3)$ is simple). [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], 3.
>
> **Step 5** (a skew operator has no nonzero real eigenvalue). If $B$ is a positive-definite invariant form and $\mathrm{ad}_ZX = \lambda X$ with $\lambda$ real, $X \ne 0$, then $\lambda B(X, X) = B([Z, X], X) = -B(X, [Z, X]) = -\lambda B(X, X)$, so $\lambda = 0$.
>
> **Step 6** (a boost has real eigenvalues $\pm1$). With $u = -iK_1$, $v = -iJ_2$, $Z = -iK_3$ in $\mathfrak{so}(1,3)$ and the brackets $[K_i, K_j] = -i\varepsilon_{ijk}J_k$, $[K_i, J_j] = i\varepsilon_{ijk}K_k$ (Step 1 of the proof of [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]]):
>
> $$
> \mathrm{ad}_Zu = -[K_3, K_1] = -(-i\varepsilon_{312}J_2) = iJ_2 = -v, \qquad \mathrm{ad}_Zv = -[K_3, J_2] = -i\varepsilon_{321}K_1 = iK_1 = -u .
> $$
>
> So $\mathrm{ad}_Z(u - v) = u - v$ and $\mathrm{ad}_Z(u + v) = -(u + v)$: real eigenvalues $\pm1$. By Step 5, $\mathfrak{so}(1,3)$ has no positive-definite invariant inner product, and Steps 1–3 apply.
>
> **What the proof shows.**
> - ⚑ By-product: for the Lorentz algebra every finite-dimensional representation in which all six generators are Hermitian is zero; physically, field-index representations are never unitary, and unitary representations on states are infinite-dimensional → [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^rem-c5-4-2|§C5.4, Remark: Two kinds of representation]].
> - Simplicity is used only in Step 2, to exclude a kernel that is a proper nonzero ideal; for a non-simple algebra a unitary representation can be nonzero on one ideal and vanish on another.

^pf-cb-7-22

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-14|Def. §CB.7.14]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]]

## Representations on spaces of functions

> [!theorem] Theorem §CB.7.23: A Group Action Gives a Representation on Functions
> Let a group $G$ act on a set $X$ ([[§25 Actions#^def-25-1|493 Def. §25.1]]) and let $W$ be a complex vector space. On the vector space of maps $f : X \to W$,
>
> $$
> (D(g)f)(x) = f(g^{-1}x)
> $$
>
> is a representation of $G$ (a homomorphism into the invertible linear maps). With an additional representation $S$ of $G$ on $W$, $(D(g)f)(x) = S(g)f(g^{-1}x)$ is again one.
>
> *Source: written here · the field laws: [[§C2.1 Fields and Their Transformation Laws#^thm-c2-1-1|Theorem §C2.1.1]] · why $g^{-1}$: the vector fields of a left action form an anti-homomorphism ([[§61 Lie Group Morphisms and Linear Groups#^prop-61-11|591 Prop. §61.11]]), and the inverse restores the homomorphism, [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^cau-c5-1-5|§C5.1, Caution: Why fields are moved with the inverse, and the sign of the generators of an action]]*

^thm-cb-7-23

> [!proof]- Proof
> Each $D(g)$ is linear in $f$. For $g, h \in G$ and every $x$: $(D(g)D(h)f)(x) = S(g)\,(D(h)f)(g^{-1}x) = S(g)S(h)\,f(h^{-1}g^{-1}x) = S(gh)\,f((gh)^{-1}x) = (D(gh)f)(x)$, using $(gh)^{-1} = h^{-1}g^{-1}$ and that $S$ is a homomorphism. $D(\mathbb 1) = \mathbb 1$ because $\mathbb 1x = x$ and $S(\mathbb 1) = \mathbb 1$. The inverse $g^{-1}$ in the argument is what makes the order come out right; $f(gx)$ would give an anti-homomorphism. The first formula is the case $S \equiv \mathbb 1$.

^pf-cb-7-23

> [!remark]- Connections
> - Theorem §CB.7.22 and Theorem §CB.7.18 are the two halves of [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^rem-c5-4-2|§C5.4, Remark: Two kinds of representation]]: field indices carry finite-dimensional, non-unitary representations; states carry unitary, infinite-dimensional ones.
> - Theorem §CB.7.11 (Burnside) is what makes Clifford modules rigid: an irreducible Clifford module sees all of $\operatorname{End}(W)$, which is Pauli's theorem in disguise (§CB.14).
> - **Used in**: Definition §CB.7.1 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (Mathematical background; Connections), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-19|Theorem §CB.7.19]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]]; Definition §CB.7.2 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (cited in [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-10|Theorem §C5.2.10]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^der-c5-2-13|Derivation §C5.2.13]]; Mathematical background), [[§61 Representations and Subrepresentations|493 §61]] (Connections), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-9|Def. §CB.7.9]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-5|Theorem §CB.8.5]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-9|Theorem §CB.8.9]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-17|Theorem §CB.8.17]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]], [[§CB.14 Complex Clifford Algebras and Clifford Modules|§CB.14]] (text), [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-28|Theorem §CB.15.28]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^def-cb-18-1|Def. §CB.18.1]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-2|Theorem §CB.18.2]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-7|Theorem §CB.18.7]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-9|Theorem §CB.19.9]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]]; Theorem §CB.7.3 — [[§61 Representations and Subrepresentations|493 §61]] (Connections), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-10|Theorem §CB.7.10]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-5|Theorem §CB.8.5]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-11|Theorem §CB.11.11]]; Theorem §CB.7.4 — [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (cited in [[§C5.3 How Fields Transform under the Lorentz Group#^der-c5-3-7c|Derivation §C5.3.7, third route]]; Mathematical background), [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation|§C5.5]] (cited in [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^der-c5-5-7|Derivation §C5.5.7]]; Mathematical background), [[§C7.2 Tensor Operators and the Wigner–Eckart Theorem|QM §C7.2]] (Connections), [[§C3.3 Primitive and Traceless Moments|EM §C3.3]] (cited in [[§C3.3 Primitive and Traceless Moments#^thm-c3-3-4|EM Theorem §C3.3.4]], [[§C3.3 Primitive and Traceless Moments#^der-c3-3-4|EM Derivation §C3.3.4]]), [[§20 Polynomial Rings, Permutation Matrices, and Representations|493 §20]] (Connections), [[§70 Schur's Lemma and Multiplicities|493 §70]] (Connections), [[§15 The Minimal Polynomial|LADR §15]] (Connections), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-10|Theorem §CB.7.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-13|Theorem §CB.7.13]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-5|Theorem §CB.8.5]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-7|Def. §CB.14.7]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-12|Theorem §CB.14.12]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-5|Theorem §CB.17.5]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-6b|Theorem §CB.11.6, second proof]]; Theorem §CB.7.5 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-6|Theorem §CB.7.6]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-10|Theorem §CB.7.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-15|Theorem §CB.7.15]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-10|Theorem §CB.21.10]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-15|Theorem §CB.21.15]]; Theorem §CB.7.6 — [[§C5.7 Massless Particles and Helicity|§C5.7]] (cited in [[§C5.7 Massless Particles and Helicity#^der-c5-7-8|Derivation §C5.7.8]]), [[§CB.22★ The Poincaré Group and Induced Representations|§CB.22]] (Connections); Definition §CB.7.7 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-8|Def. §CB.7.8]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-11|Theorem §CB.7.11]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^lem-cb-8-15|Lemma §CB.8.15]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-2|Def. §CB.12.2]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-7|Theorem §CB.12.7]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-10|Theorem §CB.12.10]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-4|Theorem §CB.13.4]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-1|Def. §CB.14.1]]; Definition §CB.7.8 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-9|Def. §CB.7.9]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-5|Theorem §CB.12.5]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-7|Theorem §CB.12.7]]; Definition §CB.7.9 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-10|Theorem §CB.7.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-19|Theorem §CB.7.19]], [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^thm-cb-9-10|Theorem §CB.9.10]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-9|Def. §CB.12.9]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-6|Theorem §CB.14.6]]; Theorem §CB.7.10 — [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^thm-cb-9-10|Theorem §CB.9.10]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-10|Theorem §CB.14.10]]; Theorem §CB.7.11 — [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-5|Theorem §CB.8.5]], [[§CB.14 Complex Clifford Algebras and Clifford Modules|§CB.14]] (text); Definition §CB.7.12 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (Mathematical background), [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (cited in [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^der-c5-4-11|Derivation §C5.4.11]]; Mathematical background), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-13|Theorem §CB.7.13]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-15|Theorem §CB.7.15]]; Theorem §CB.7.13 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (cited in [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-2|Theorem §C5.1.2]]; Mathematical background), [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (cited in [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^der-c5-4-11|Derivation §C5.4.11]]; Mathematical background), [[§C5.6 Particle States and the Little Group|§C5.6]] (cited in [[§C5.6 Particle States and the Little Group#^der-c5-6-3|Derivation §C5.6.3]], [[§C5.6 Particle States and the Little Group#^der-c5-6-13|Derivation §C5.6.13]]; Mathematical background), [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]]; Definition §CB.7.14 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-15|Theorem §CB.7.15]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]]; Theorem §CB.7.15 — [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-5|Theorem §CB.10.5]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-4|Theorem §CB.18.4]]; Theorem §CB.7.16 — [[§C1.7 Infinitesimal Lorentz Transformations and Generators|§C1.7]] (cited in [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^rem-c1-7-2|§C1.7, Remark: Hermitian generators do not make boosts unitary]]; Mathematical background), [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (cited in [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^rem-c5-1-3|§C5.1, Remark: Two uses of one theory: field indices and quantum states]], [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-2|Theorem §C5.1.2]]; Mathematical background; Connections), [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (Connections), [[§C7.4 SL(2,C) and the Group Action on Spinor Space|§C7.4]] (Mathematical background; Connections), [[§C5.6 Particle States and the Little Group|§C5.6]] (Connections), [[§C7.1 Addition of Angular Momenta and Clebsch–Gordan Coefficients|QM §C7.1]] (Connections), [[§11 Topological Groups and Classical Matrix Groups|591 §11]] (Connections), [[§70 Schur's Lemma and Multiplicities|493 §70]] (Connections), [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-12|Theorem §CB.14.12]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-11|Theorem §CB.21.11]]; Theorem §CB.7.17 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.7.18 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-19|Theorem §CB.7.19]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]]; Theorem §CB.7.19 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]]; Example §CB.7.20 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (Connections); Theorem §CB.7.21 — [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-6|Theorem §CB.10.6]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-2|Theorem §CB.18.2]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.7.22 — [[§C1.7 Infinitesimal Lorentz Transformations and Generators|§C1.7]] (cited in [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^rem-c1-7-2|§C1.7, Remark: Hermitian generators do not make boosts unitary]]), [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups|§CB.9]] (text), [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-22|Theorem §CB.15.22]]; Theorem §CB.7.23 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (cited in [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^cau-c5-1-5|§C5.1, Caution: Why fields are moved with the inverse, and the sign of the generators of an action]]), [[§C2.1 Fields and Their Transformation Laws|§C2.1]] (cited in [[§C2.1 Fields and Their Transformation Laws#^der-c2-1-1|Derivation §C2.1.1]]; Mathematical background), [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (cited in [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-2|Theorem §C5.3.2]]; Mathematical background), [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation|§C5.5]] (Mathematical background); §CB.7, Remark: From finite groups to compact groups — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin|§CB.11]] (opening).
