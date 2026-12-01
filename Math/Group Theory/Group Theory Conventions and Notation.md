---
type: summary
subject: "[[Group Theory]]"
tags: [group-theory, math493]
---
↑ [[Group Theory]]

# Conventions and Notation

| Symbol | Meaning | Where |
|---|---|---|
| $e$, $e_G$ | The identity element; the subscript names the group when several are in play ($\varphi(e_G) = e_H$). Worksheet 1 writes $1$. Exceptions by established convention: $0$ in additive groups, $[0]$ in $\mathbb{Z}/n\mathbb{Z}$, $[1]$ in $U_n$, $I_n$ for matrices, and the number $1$ in $k^\times$ and $\{\pm 1\}$. | [[§1 The Definition of a Group#^def-1-1\|Def. §1.1]]; [[§1 The Definition of a Group#^rem-1-1\|Notation]] |
| $gh$, $g^{-1}$, $g^n$ | Product, inverse, integer power. Additively: $g + h$, $-g$, $ng$. | [[§1 The Definition of a Group#^def-1-1\|Def. §1.1]], [[§4 Subgroups#^def-4-2\|Def. §4.2]]; [[§1 The Definition of a Group#^rem-1-1\|Notation]] |
| $\langle g \rangle$, $\langle g_1, \ldots, g_k \rangle$ | Subgroup generated. | [[§4 Subgroups#^def-4-3\|Def. §4.3]], [[§4 Subgroups#^def-4-5\|Def. §4.5]] |
| $\vert G \vert$, $\operatorname{ord}(g)$ | Order of a group; order of an element. | [[§4 Subgroups#^def-4-6\|Def. §4.6]], [[§4 Subgroups#^def-4-7\|Def. §4.7]] |
| $[G : H]$, $G/H$, $H\backslash G$ | Index; left cosets; right cosets. | [[§29 The Index and Lagrange's Theorem#^def-29-1\|Def. §29.1]], [[§28 Left and Right Cosets#^def-28-2\|Def. §28.2]] |
| $S_X$, $S_n$ | Bijections of $X$; of $\{1, \ldots, n\}$. Composition is right-to-left: $(\sigma\tau)(i) = \sigma(\tau(i))$. | [[§3 Basic Examples of Groups#^def-3-5\|Def. §3.5]]; [[§10 Cycle Notation and the Group S₃#^rem-10-1\|Convention Warning]] |
| $(a_1\ a_2\ \cdots\ a_r)$ | Cycle notation. | [[§10 Cycle Notation and the Group S₃#^def-10-2\|Def. §10.2]] |
| $\operatorname{sgn}$, $A_n$ | Sign of a permutation and its kernel. The problem sets write $\varepsilon$. | [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2\|Def. §21.2]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-3\|Def. §21.3]] |
| $GL_n(k)$, $SL_n(k)$, $O(n)$, $SO(n)$ | Linear groups; $M(\sigma)$ is the permutation matrix. | [[§3 Basic Examples of Groups#^def-3-6\|Def. §3.6]], [[§3 Basic Examples of Groups#^def-3-7\|Def. §3.7]], [[§3 Basic Examples of Groups#^def-3-8\|Def. §3.8]], [[§3 Basic Examples of Groups#^def-3-9\|Def. §3.9]]; [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-6\|Def. §20.6]] |
| $\mathbb{Z}/n\mathbb{Z}$, $U_n$ | Integers modulo $n$; unit group $(\mathbb{Z}/n\mathbb{Z})^\times$. | [[§7 The Group ℤ∕nℤ#^def-7-1\|Def. §7.1]], [[§8 Invertibility and Unit Groups#^def-8-4\|Def. §8.4]] |
| $\varphi(n)$ | Euler's totient $\vert U_n \vert$. (Elsewhere $\varphi$ usually denotes a homomorphism; context decides.) | [[§8 Invertibility and Unit Groups#^def-8-3\|Def. §8.3]] |
| $\operatorname{Ker}\varphi$, $\operatorname{Im}\varphi$, $\cong$ | Kernel, image, isomorphism. | [[§15 Homomorphisms#^def-15-3\|Def. §15.3]], [[§15 Homomorphisms#^def-15-2\|Def. §15.2]], [[§16 Isomorphisms#^def-16-1\|Def. §16.1]] |
| $c_a$, $\operatorname{Aut}(G)$ | Conjugation by $a$; automorphism group. | [[§18 Conjugation, Products, and Pointwise Products#^def-18-2\|Def. §18.2]], [[§18 Conjugation, Products, and Pointwise Products#^def-18-1\|Def. §18.1]] |
| $\operatorname{Conj}(g)$, $C_G(g)$, $Z(G)$ | Conjugacy class; centralizer (PS 3 writes $Z(g)$); center. | [[§33 Conjugacy Classes#^def-33-1\|Def. §33.1]], [[§34 Conjugation as an Action and the Class Equation#^def-34-1\|Def. §34.1]] ([[§34 Conjugation as an Action and the Class Equation#^rem-34-1\|notation]]), [[§35 The Center#^def-35-2\|Def. §35.2]] |
| $g \star x$, $G \curvearrowright X$, $X \curvearrowleft G$ | Action; left action; right action. | [[§25 Actions#^def-25-1\|Def. §25.1]], [[§25 Actions#^def-25-2\|Def. §25.2]], [[§25 Actions#^def-25-3\|Def. §25.3]] |
| $\operatorname{Stab}(x)$, $\operatorname{Fix}(g)$, $Gx$ | Stabilizer, fixed points, orbit. | [[§26 Stabilizers and Fixed Points#^def-26-1\|Def. §26.1]], [[§26 Stabilizers and Fixed Points#^def-26-2\|Def. §26.2]], [[§27 Orbits#^def-27-1\|Def. §27.1]] |
| $G\backslash X$, $X/G$ | Orbit spaces of a left and a right action. | [[§27 Orbits#^def-27-2\|Def. §27.2]], [[§27 Orbits#^def-27-4\|Def. §27.4]] |
| $H \trianglelefteq G$, $[G, G]$ | Normal subgroup; commutator subgroup, also written $D(G)$. | [[§38 Normal Subgroups#^def-38-1\|Def. §38.1]]; [[§47 Commutators#^def-47-2\|Def. §47.2]] |
| $D_k(G)$ | The $k$-th term of the derived series, $D_0(G) = G$, $D_{k+1}(G) = D(D_k(G))$. | [[§49 The Derived Series#^def-49-1\|Def. §49.1]] |
| $\#(G)$ | Worksheet 10's notation for $\vert G\vert$. | [[§54 p-Groups and Sylow Subgroups\|§54]] |
| $G^{\mathrm{ab}}$ | Abelianization $G/[G,G]$. | [[§47 Commutators#^def-47-3\|Def. §47.3]] |
| $G/N$, $\pi$ | Quotient group by a normal subgroup; canonical projection $g \mapsto gN$. | [[§40 Quotient Groups#^def-40-1\|Def. §40.1]] |
| $PSL_n(F)$ | Projective special linear group $SL_n(F)/Z$. | [[§43 Simple Groups#^def-43-2\|Def. §43.2]] |
| $n_p$, $N_G(H)$ | Number of Sylow $p$-subgroups; normalizer of $H$. | [[§56 Simple Groups of Small Order#^rem-56-2\|§56]], [[§56 Simple Groups of Small Order#^def-56-1\|Def. §56.1]] |
| $N \rtimes_\varphi S$, $S \ltimes_\varphi N$ | Semidirect product: $N$ normal, $S$ acting on $N$ via $\varphi: S \to \operatorname{Aut}(N)$. | [[§58 Semidirect Products#^def-58-2\|Def. §58.2]] |
| $\sigma_{(g, \lambda)}$, $\operatorname{Aff}(V)$ | The affine map $x \mapsto gx + \lambda$; the group of all affine maps of $V$, $\cong V \rtimes GL(V)$. | [[§59 Groups of Affine Maps#^prop-59-1\|Prop. §59.1]], [[§59 Groups of Affine Maps#^ex-59-1\|Ex. §59.1]] |
| $HN$ | Product set $\{hn : h \in H,\ n \in N\}$. | [[§41 The First and Second Isomorphism Theorems#^def-41-1\|Def. §41.1]] |
| $X \sqcup Y$ | Disjoint union: $X \cup Y$ with $X \cap Y = \varnothing$. | [[§40 Quotient Groups#^def-40-2\|Def. §40.2]] |
| $\hookrightarrow$, $\twoheadrightarrow$ | An injective map; a surjective map. | [[§40 Quotient Groups#^prop-40-5\|§40.5]] |
| $kX$ | Permutation representation on formal combinations of the $e_x$, $x \in X$. | [[§61 Representations and Subrepresentations#^def-61-2\|Def. §61.2]] |
| $U \oplus V$ | Internal direct sum of subspaces: $U \cap V = \{0\}$, $U + V = W$. | [[§62 Direct Sums and Maschke's Theorem#^def-62-1\|Def. §62.1]] |
| $U^\perp$, $P_U$ | Orthogonal complement of $U$; orthogonal projection onto $U$. | [[§63 Invariant Inner Products and Maschke over ℝ#^def-63-2\|Def. §63.2]], [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-1\|§63.1]] |
| $V_1 \oplus \cdots \oplus V_r$ | Direct sum of several subspaces: every $v$ is uniquely $v_1 + \cdots + v_r$, $v_i \in V_i$. | [[§65 Simple Representations#^def-65-3\|Def. §65.3]] |
| $M^\dagger = \bar M^T$ | Conjugate transpose ([[§64 Sesquilinear and Hermitian Forms#^def-64-4\|Def. §64.4]]); $M$ is Hermitian if $M = M^\dagger$, unitary if $M^\dagger M = I$. | [[§64 Sesquilinear and Hermitian Forms#^rem-64-1\|§64]] |
| $V^G$ | Invariant vectors of a representation: $gv = v$ for all $g$. | [[§66 Invariant Vectors#^def-66-3\|Def. §66.3]] |
| $\chi_V$ | Character of a representation, $\chi_V(g) = \operatorname{Tr}\rho_V(g)$; not a character in the sense of §46 unless $\dim V = 1$. | [[§67 Characters of Representations#^def-67-1\|Def. §67.1]] |
| $\operatorname{Hom}(V, W)$, $\operatorname{Hom}_G(V, W)$ | Linear maps $V \to W$, a representation by $g \ast \alpha = \rho_W(g) \circ \alpha \circ \rho_V(g^{-1})$; its invariant vectors, the homomorphisms of representations. | [[§68 Homomorphisms Between Representations#^def-68-1\|Def. §68.1]], [[§68 Homomorphisms Between Representations#^def-68-2\|§68.2]] |
| $V^\vee$, $\varphi^\vee$, $e_j^\ast$ | Dual space $\operatorname{Hom}(V, k)$; dual map $w^\vee \mapsto w^\vee \circ \varphi$; dual basis. As a representation, $\rho_{V^\vee}(g) = \rho_V(g^{-1})^\vee$, in matrices the inverse transpose. $U^\perp \subseteq V^\vee$ is the annihilator of a subspace $U \subseteq V$. | [[§69 Dual Representations#^def-69-1\|Def. §69.1]], [[§69 Dual Representations#^def-69-3\|§69.3]], [[§69 Dual Representations#^def-69-2\|§69.2]], [[§69 Dual Representations#^def-69-4\|§69.4]], [[§69 Dual Representations#^def-69-5\|§69.5]] |
| $V_1 \oplus \cdots \oplus V_r$, $V^{\oplus a}$ | External direct sum of representations: tuples, with $G$ acting on each coordinate; $V^{\oplus a}$ is the sum of $a$ copies of $V$. The same sign $\oplus$ is used for the internal direct sum of subspaces; the two are isomorphic. | [[§70 Schur's Lemma and Multiplicities#^def-70-1\|Def. §70.1]], [[§70 Schur's Lemma and Multiplicities#^def-70-2\|§70.2]], [[§70 Schur's Lemma and Multiplicities#^lem-70-1\|Lem. §70.1]], [[§62 Direct Sums and Maschke's Theorem#^def-62-1\|Def. §62.1]] |
| $\operatorname{Cl}(G)$, $\langle \alpha, \beta \rangle$ | Space of class functions on $G$ (functions constant on conjugacy classes), of dimension the number of conjugacy classes; the pairing $\frac{1}{\lvert G \rvert}\sum_i \lvert \operatorname{Conj}(g_i) \rvert\,\alpha(g_i^{-1})\beta(g_i)$, for which $\dim\operatorname{Hom}_G(V, W) = \langle \chi_V, \chi_W \rangle$. | [[§71 The Character Table#^def-71-1\|Def. §71.1]], [[§71 The Character Table#^prop-71-1\|Prop. §71.1]], [[§71 The Character Table#^def-71-2\|Def. §71.2]], [[§71 The Character Table#^cor-71-4\|Cor. §71.4]] |
| $\mathbb{C}_k$, $\chi_k$ | The vector space $\mathbb{C}$ on which $j \in \mathbb{Z}/N\mathbb{Z}$ acts by $e^{2\pi ijk/N}$, for $0 \leq k \leq N - 1$, and its character; these are all the simple complex representations of $\mathbb{Z}/N\mathbb{Z}$. In that section $k$ is an index, not the field. | [[§72 Representations of Cyclic Groups#^prop-72-4\|Prop. §72.4]], [[§72 Representations of Cyclic Groups#^thm-72-5\|Thm. §72.5]] |
| $V_2$, $V_3$, $V_4$; $\chi_0, \ldots, \chi_4$ | The simple representations of $S_4$ of dimensions $3$, $3$, $2$ (the vectors of $k^4$ with coordinate sum $0$; its twist $\operatorname{Hom}(\mathrm{sign}, V_2)$ by the sign; the two-dimensional representation that comes from $S_3 \cong S_4/K$), and the five rows of the character table of $S_4$, with $\chi_0$ trivial and $\chi_1$ the sign. | [[§73 The Character Table of S₄#^prop-73-4\|Prop. §73.4]], [[§73 The Character Table of S₄#^prop-73-8\|§73.8]], [[§73 The Character Table of S₄#^prop-73-9\|§73.9]], [[§73 The Character Table of S₄#^thm-73-10\|Thm. §73.10]] |
| $\varphi^\ast V$ | Pullback of a representation $V$ of $H$ along a homomorphism $\varphi: G \to H$: the space $V$ with $g$ acting by $\rho_V(\varphi(g))$. | [[§73 The Character Table of S₄#^def-73-1\|Def. §73.1]] |
| $kG$ | Regular representation of a finite group $G$: basis $e_h$, $h \in G$, with $g \star e_h = e_{gh}$. | [[§73 The Character Table of S₄#^def-73-2\|Def. §73.2]] |
| $\phi_V$, $\mathrm{PW}$ | The linear map $\mathbb{C}G \to \operatorname{Hom}(V, V)$, $\sum_g a_ge_g \mapsto \sum_g a_g\rho_V(g)$; the Peter–Weyl map $\mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$, $x \mapsto (\phi_{S_1}(x), \ldots, \phi_{S_r}(x))$. | [[§75 The Peter–Weyl Theorem#^def-75-2\|Def. §75.2]], [[§75 The Peter–Weyl Theorem#^def-75-3\|§75.3]] |
| $\operatorname{Tr}$ | Trace of a matrix or of a linear map. | [[§66 Invariant Vectors#^def-66-1\|Def. §66.1]], [[§66 Invariant Vectors#^def-66-2\|§66.2]] |
| *WS $k.m$*, *PS $k.m$* | Provenance tags: Worksheet $k$ / Problem Set $k$, Problem $m$. | [[493 Problem Set 1\|PS 1]], [[493 Problem Set 2\|PS 2]], [[493 Problem Set 3\|PS 3]] |
