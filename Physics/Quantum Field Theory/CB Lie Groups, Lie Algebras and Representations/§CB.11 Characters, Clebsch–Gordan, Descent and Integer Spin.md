---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CB
section: CB.11
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers]] · ↑ [[· CB Lie Groups, Lie Algebras and Representations]] · [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules]] →

*Sources: Group Theory (493) §66–§72 (characters, invariant vectors, Schur and multiplicities for finite groups: the model of the first part) · Quantum Mechanics §B6.3, §C7.1 · P. Woit, Quantum Theory, Groups and Representations, §§9.4, 9.6 (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · B. C. Hall, Quantum Theory for Mathematicians, §17.6 · Group Theory (493) and Topology (590), for the descent lemma · the user's PHY 513 notes, Ch. 7 §7.2 (the four-vector example) · the rest written here.*

How is a representation of $SU(2)$ recognized from its character, how do two representations multiply, which representations of a covering group are representations of the quotient, and how is integer spin built from vectors? [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers|§CB.10]] classified the irreducible representations of $\mathfrak{sl}(2, \mathbb C)$ by highest weight ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-6|Theorem §CB.10.6]]), showed that the weight multiplicities determine a representation ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]]) and realized spin $j$ as $\operatorname{Sym}^{2j}\mathbb C^2$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-15|Theorem §CB.10.15]]). This section first adds characters — the trace of a representation as a class function, the count of invariant vectors as the average of a character, the character of spin $j$, the Haar measure on the classes of $SU(2)$, orthogonality and the multiplicity formula — with the finite-group theory of 493 (§67–§72) as the model at each step. It then uses them for the Clebsch–Gordan series as a statement about tensor products (with a second proof by characters), with no inner product (Quantum Mechanics adds angular momenta in [[§C7.1 Addition of Angular Momenta and Clebsch–Gordan Coefficients#^thm-c7-1-2|QM Theorem §C7.1.2]]); for the descent lemma, which decides which representations of a covering group come from the quotient; and for the realization of every integer spin on traceless symmetric tensors of the vector representation. The Lorentz group uses all three in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)|§CB.18]], the three- and four-dimensional forms of the TA's theorem in [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half|§CB.16]] and [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵|§CB.19]].

## Characters

The finite-group theory of 493 (characters, the average over the group, Schur's lemma and multiplicities) carries over to compact groups with the sum $\frac1{|G|}\sum_g$ replaced by the Haar integral; for $SU(2)$ the integral over a class function reduces to one angle. The comparison of the three settings is [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^rem-cb-7-1|§CB.7, Remark: From finite groups to compact groups]].

> [!definition] Definition §CB.11.1: Character
> Let $D$ be a finite-dimensional representation of a group $G$ on a complex space $W$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-6|Def. §CB.3.6]]; for a matrix Lie group, continuous). Its **character** is the function
>
> $$
> \chi_W : G \to \mathbb C, \qquad \chi_W(g) = \operatorname{tr}D(g) ,
> $$
>
> the trace of the operator $D(g)$ ([[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-51|LADR Def. 8.51]]). For the spin-$j$ representation $V_j$ of $SU(2)$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]) it is written $\chi_j$.
>
> *Finite groups:* [[§67 Characters of Representations#^def-67-1|493 Def. §67.1]], the same trace $\chi_V(g) = \operatorname{Tr}\rho_V(g)$ of a representation of any group over any field.
>
> *Source: [[§67 Characters of Representations#^def-67-1|493 Def. §67.1]] · P. Woit, Quantum Theory, Groups and Representations, §9.4.2 (characters of $SU(2)$ in the proof of the Clebsch–Gordan series) (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · written here for matrix Lie groups*

^def-cb-11-1

> [!theorem] Theorem §CB.11.2: Properties of Characters
> Let $W$, $W'$ be finite-dimensional representations of a group $G$ with characters $\chi_W$, $\chi_{W'}$ ([[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^def-cb-11-1|Def. §CB.11.1]]).
> 1. $\chi_W(hgh^{-1}) = \chi_W(g)$ for all $g, h$: a character is a **class function**, constant on each conjugacy class.
> 2. $\chi_W(\mathbb 1) = \dim W$.
> 3. Equivalent representations ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-8|Def. §CB.3.8]]) have the same character.
> 4. $\chi_{W\oplus W'} = \chi_W + \chi_{W'}$ for the direct sum ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8|Def. §CB.4.8]]).
> 5. $\chi_{W\otimes W'} = \chi_W\,\chi_{W'}$ for the tensor product ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-1|Def. §CB.8.1]]).
> 6. $\chi_{W^\ast}(g) = \chi_W(g^{-1})$ for the dual ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-6|Def. §CB.8.6]]) and $\chi_{\bar W}(g) = \overline{\chi_W(g)}$ for the complex conjugate ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-7|Def. §CB.8.7]]). If $D$ is unitary ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]]), $\chi_W(g^{-1}) = \overline{\chi_W(g)}$, so $\chi_{W^\ast} = \chi_{\bar W} = \overline{\chi_W}$; for a compact group this holds for every representation ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]]).
>
> *Finite groups:* [[§67 Characters of Representations#^prop-67-1|493 Prop. §67.1]] (parts 1–2), [[§67 Characters of Representations#^lem-67-5|493 Lemma §67.5]] (part 3), [[§67 Characters of Representations#^prop-67-4|493 Prop. §67.4]] (part 4), [[§69 Dual Representations#^prop-69-5|493 Prop. §69.5]] and [[§67 Characters of Representations#^cor-67-7|493 Cor. §67.7]] (part 6, there because every $\rho(g)$ has finite order, here because $D(g)$ is unitary); part 5 appears there as the character of $\operatorname{Hom}(V, W) \cong V^\ast\otimes W$, [[§68 Homomorphisms Between Representations#^prop-68-5|493 Prop. §68.5]].
>
> *Source: the 493 statements listed · written here*

^thm-cb-11-2

> [!proof]- Proof
> *The arguments of 493 §67 and §69, with the trace facts of LADR §33.*
>
> **1. Class function.** $D(hgh^{-1}) = D(h)D(g)D(h)^{-1}$, and $\operatorname{tr}(ABA^{-1}) = \operatorname{tr}\bigl((AB)A^{-1}\bigr) = \operatorname{tr}\bigl(A^{-1}(AB)\bigr) = \operatorname{tr}B$ ([[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR Thm. 8.49]]).
>
> **2. Dimension.** $D(\mathbb 1) = \mathbb 1_W$, whose trace is $\dim W$.
>
> **3. Equivalence.** If $D'(g) = SD(g)S^{-1}$ with $S : W \to W'$ invertible, the matrix of $D'(g)$ in the basis $Se_1, \dots, Se_n$ of $W'$ equals the matrix of $D(g)$ in the basis $e_1, \dots, e_n$ of $W$ ($D'(g)Se_k = SD(g)e_k = \sum_lD(g)_{lk}Se_l$), and the trace does not depend on the basis ([[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-50|LADR Thm. 8.50]]).
>
> **4. Direct sum.** In a basis adapted to $W\oplus W'$ the matrix of $(D\oplus D')(g)$ is block diagonal with blocks $D(g)$, $D'(g)$; its diagonal is the two diagonals together.
>
> **5. Tensor product.** With bases $e_i$ of $W$, $f_k$ of $W'$, the $e_i\otimes f_k$ are a basis of $W\otimes W'$ ([[§38 Tensor Products#^ladr-9-74|LADR Thm. 9.74]]). If $D(g)e_i = \sum_la_{li}e_l$ and $D'(g)f_k = \sum_nb_{nk}f_n$, then $(D\otimes D')(g)(e_i\otimes f_k) = \sum_{l,n}a_{li}b_{nk}\,e_l\otimes f_n$, whose coefficient on $e_i\otimes f_k$ itself is $a_{ii}b_{kk}$. Summing over $i$ and $k$: $\operatorname{tr}(D\otimes D')(g) = \sum_ia_{ii}\sum_kb_{kk} = \chi_W(g)\chi_{W'}(g)$.
>
> **6. Dual and conjugate.** In the dual basis the matrix of $D^\ast(g) = D(g^{-1})'$ is the transpose of that of $D(g^{-1})$ (Def. §CB.8.6), with the same diagonal: $\chi_{W^\ast}(g) = \chi_W(g^{-1})$. The matrices of $\bar D(g)$ are the entrywise conjugates (Def. §CB.8.7): $\chi_{\bar W}(g) = \overline{\chi_W(g)}$. If $D(g)$ is unitary, $D(g^{-1}) = D(g)^{-1} = D(g)^\dagger$, and in an orthonormal basis the diagonal of $D(g)^\dagger$ is the conjugate of that of $D(g)$: $\chi_W(g^{-1}) = \overline{\chi_W(g)}$.
>
> **What the proof shows**
> - Characters see a representation only up to equivalence, and they turn $\oplus$ and $\otimes$ into $+$ and $\times$: decomposing a representation becomes decomposing a function.
> - Part 6 needs unitarity, not compactness as such; for the Lorentz group, whose finite-dimensional representations are not unitary, $\chi_W(g^{-1}) \ne \overline{\chi_W(g)}$ in general (a boost and its inverse have the same real character, [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]]).

^pf-cb-11-2

*Uses:* [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^def-cb-11-1|Def. §CB.11.1]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-8|Def. §CB.3.8]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-8|Def. §CB.4.8]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-1|Def. §CB.8.1]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-6|Def. §CB.8.6]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-7|Def. §CB.8.7]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-1|Def. §CB.7.1]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]], [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR Thm. 8.49]], [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-50|LADR Thm. 8.50]], [[§38 Tensor Products#^ladr-9-74|LADR Thm. 9.74]]

The number of invariant vectors, the question behind every invariant Lagrangian term, is read off from the decomposition and, for a compact group, from the average of the character:

> [!theorem] Theorem §CB.11.3: Invariant Vectors: the Trivial Summands and the Average of the Character
> Let $D$ be a finite-dimensional representation of a group $G$ on $W$, $W^G = \{w \in W : D(g)w = w \text{ for all } g\}$ its **invariant vectors**, and $\mathbb C$ the trivial representation ($g \mapsto 1$).
> 1. $\operatorname{Hom}_G(\mathbb C, W) \to W^G$, $T \mapsto T(1)$, is a linear isomorphism (intertwiners, [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]).
> 2. If $W$ is completely reducible ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9|Def. §CB.4.9]]), $W \cong S_1\oplus\cdots\oplus S_r$ with irreducible $S_i$, then $\dim W^G$ is the number of $S_i$ equivalent to $\mathbb C$: **the multiplicity of the trivial representation**.
> 3. If $G$ is a compact matrix Lie group with Haar measure $dg$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]]), then $P = \int_GD(g)\,dg$ is a projection onto $W^G$ commuting with every $D(h)$, and
>
> $$
> \dim W^G = \int_G\chi_W(g)\,dg .
> $$
>
> 4. For compact $G$, $\dim(W^\ast)^G = \dim W^G$. An invariant multilinear form $W_1\times\cdots\times W_k \to \mathbb C$ is an invariant vector of $(W_1\otimes\cdots\otimes W_k)^\ast$, so the number of linearly independent ones is $\dim(W_1\otimes\cdots\otimes W_k)^G$.
>
> *Finite groups:* [[§66 Invariant Vectors#^def-66-3|493 Def. §66.3]] (invariant vectors), [[§66 Invariant Vectors#^thm-66-13|493 Thm. §66.13]] ($\dim V^G = \frac1{|G|}\sum_g\operatorname{Tr}\rho_V(g)$, with the averaging operator of [[§66 Invariant Vectors#^def-66-4|493 Def. §66.4]] in place of $P$, [[§66 Invariant Vectors#^prop-66-9|493 Prop. §66.9]]); part 1 is [[§68 Homomorphisms Between Representations#^prop-68-2|493 Prop. §68.2]], 2, with $V$ trivial; part 2 is [[§70 Schur's Lemma and Multiplicities#^cor-70-10|493 Cor. §70.10]] with one summand trivial.
>
> *Source: the 493 statements listed · B. C. Hall, An Elementary Introduction to Groups and Representations, Ch. 5 (Haar averaging, as in [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-18|Theorem §CB.7.18]]) (https://arxiv.org/abs/math-ph/0005032) · written here*

^thm-cb-11-3

> [!proof]- Proof
> *Part 3 is 493's proof of Thm. §66.13 (493 Prop. §66.9–§66.10 and the trace of an idempotent) with $\frac1{|G|}\sum_g$ replaced by $\int_Gdg$; parts 1–2 are 493 §68 and §70 with the intertwiners of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs|§CB.7]].*
>
> **1. Part 1.** An intertwiner $T : \mathbb C \to W$ satisfies $T(1) = T(D_{\mathbb C}(g)1) = D(g)T(1)$, so $T(1) \in W^G$; it is fixed by $T(1)$ because $T(c) = cT(1)$. Conversely $w \in W^G$ defines $T_w(c) = cw$, an intertwiner since $D(g)T_w(c) = cD(g)w = cw = T_w(c)$. The two maps are inverse and linear.
>
> **2. Part 2: additivity.** Let $\pi_i : W \to S_i$ be the projections of the decomposition. Each commutes with every $D(g)$ (the summands are invariant, so $D(g)$ is block diagonal), so $T \mapsto (\pi_1T, \dots, \pi_rT)$ is a linear isomorphism $\operatorname{Hom}_G(\mathbb C, W) \to \bigoplus_i\operatorname{Hom}_G(\mathbb C, S_i)$, with inverse $(T_i) \mapsto \sum_iT_i$.
>
> **3. Part 2: Schur.** $\mathbb C$ and $S_i$ are irreducible, so a nonzero intertwiner $\mathbb C \to S_i$ is invertible ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], 1): $\operatorname{Hom}_G(\mathbb C, S_i) = 0$ unless $S_i \cong \mathbb C$. If $S_i \cong \mathbb C$ by $\phi$, $T \mapsto \phi^{-1}T$ identifies $\operatorname{Hom}_G(\mathbb C, S_i)$ with $\operatorname{Hom}_G(\mathbb C, \mathbb C) = \mathbb C\,\mathbb 1$ (Theorem §CB.7.4, 2), of dimension $1$. With step 2 and part 1, $\dim W^G = \#\{i : S_i \cong \mathbb C\}$.
>
> **4. Part 3: P lands in the invariants.** $P$ is the entrywise integral of the continuous matrix function $g \mapsto D(g)$ over the probability measure $dg$. For $h \in G$, by linearity of the integral and left invariance of $dg$,
>
> $$
> D(h)P = \int_GD(h)D(g)\,dg = \int_GD(hg)\,dg = \int_GD(g)\,dg = P ,
> $$
>
> and by right invariance $PD(h) = \int_GD(gh)\,dg = P$. So $D(h)Pw = Pw$: $\operatorname{im}P \subset W^G$, and $P$ commutes with $D(h)$.
>
> **5. Part 3: P fixes the invariants.** For $w \in W^G$, $Pw = \int_GD(g)w\,dg = \int_Gw\,dg = w\int_Gdg = w$. With step 4, $P^2w = P(Pw) = Pw$ (since $Pw \in W^G$): $P$ is a projection with image $W^G$.
>
> **6. Part 3: the trace.** A projection is diagonal with entries $1$ ($\dim\operatorname{im}P$ times) and $0$ in a basis adapted to $W = \operatorname{im}P\oplus\ker P$, so $\operatorname{tr}P = \dim W^G$. The trace is linear and commutes with the entrywise integral ([[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-56|LADR Thm. 8.56]] for finite sums; for the integral, $\operatorname{tr}P = \sum_k\int D(g)_{kk}\,dg = \int\sum_kD(g)_{kk}\,dg$): $\operatorname{tr}P = \int_G\chi_W(g)\,dg$.
>
> **7. Part 4.** By part 3 and [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], 6, $\dim(W^\ast)^G = \int_G\overline{\chi_W(g)}\,dg = \overline{\int_G\chi_W\,dg} = \overline{\dim W^G} = \dim W^G$. A multilinear form $\beta$ on $W_1\times\cdots\times W_k$ is the same as a linear functional on $W_1\otimes\cdots\otimes W_k$ ([[§38 Tensor Products#^ladr-9-92|LADR Thm. 9.92]] with values in $\mathbb C$); it is invariant, $\beta(D_1(g)w_1, \dots, D_k(g)w_k) = \beta(w_1, \dots, w_k)$, iff the functional is fixed by the dual representation $\varphi \mapsto \varphi\circ(D_1\otimes\cdots\otimes D_k)(g^{-1})$ (Def. §CB.8.6).
>
> **What the proof shows**
> - Counting invariants needs only complete reducibility and Schur's lemma (part 2); the character formula (part 3) needs a finite invariant measure, i.e. compactness — the role $\frac1{|G|}$ plays for a finite group.
> - ⚑ By-product: the number of independent invariant terms that can be built from given fields is the multiplicity of the trivial representation in their tensor product; for the Lorentz group this is the multiplicity of $(0, 0)$ → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]].
> - Used next: orthogonality of characters (Theorem §CB.11.6, second route) and multiplicities (Theorem §CB.11.7).

^pf-cb-11-3

*Uses:* [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-9|Def. §CB.4.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-6|Def. §CB.8.6]], [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-56|LADR Thm. 8.56]], [[§38 Tensor Products#^ladr-9-92|LADR Thm. 9.92]]

For $SU(2)$ every class contains a rotation about the 3-axis, and the character of spin $j$ is the sum of its weights:

> [!theorem] Theorem §CB.11.4: The Character of Spin j
> 1. Every $U \in SU(2)$ is conjugate in $SU(2)$ to exactly one $e^{-i\theta\sigma^3/2} = \operatorname{diag}(e^{-i\theta/2}, e^{i\theta/2})$ with $0 \le \theta \le 2\pi$, the **class angle** of $U$ (the angle of the rotation $U$ covers, [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 3); $\operatorname{tr}U = 2\cos\frac\theta2$.
> 2. On the class of angle $\theta$ the character of spin $j$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]) is
>
> $$
> \chi_j(\theta) = \sum_{m=-j}^{j}e^{im\theta} = \frac{\sin\frac{(2j+1)\theta}2}{\sin\frac\theta2} \quad (0 < \theta < 2\pi), \qquad \chi_j(0) = 2j + 1, \qquad \chi_j(2\pi) = (-1)^{2j}(2j + 1) ,
> $$
>
> a real function; $m$ runs over the weights of $V_j$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-2|Def. §CB.10.2]]) in integer steps.
>
> *Finite groups:* the analogue of a class angle is the eigenvalue list of $\rho(g)$, roots of unity ([[§67 Characters of Representations#^prop-67-9|493 Prop. §67.9]]); for the cyclic group $\mathbb Z/N\mathbb Z$ the characters are sums of $e^{2\pi ijk/N}$ ([[§72 Representations of Cyclic Groups#^cor-72-6|493 Cor. §72.6]]).
>
> *Source: P. Woit, Quantum Theory, Groups and Representations, §9.4.2 (the character of spin $j$ as a sum over weights, used for the Clebsch–Gordan series) · the class angle and the closed form written here*

^thm-cb-11-4

> [!proof]- Proof
> **1. Diagonalize in SU(2).** $U$ is unitary, so there is an orthonormal basis of eigenvectors ([[§24 Spectral Theorem#^ladr-7-31|LADR Thm. 7.31]], complex spectral theorem), with eigenvalues of modulus $1$ ([[§26 Isometries, Unitary Operators, and Matrix Factorization#^ladr-7-54|LADR Thm. 7.54]]): $V^{-1}UV = \operatorname{diag}(\lambda_1, \lambda_2)$ with $V \in U(2)$. Replacing $V$ by $(\det V)^{-1/2}V$ (either square root) gives $\det V = 1$, so $V \in SU(2)$, and the diagonal matrix is unchanged. $\lambda_1\lambda_2 = \det U = 1$ and $|\lambda_1| = 1$ give $\lambda_2 = \bar\lambda_1$; write $\lambda_1 = e^{-i\theta/2}$ with $0 \le \theta \le 2\pi$ if $\operatorname{Im}\lambda_1 \le 0$. If $\operatorname{Im}\lambda_1 > 0$, conjugate further by $i\sigma^2 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \in SU(2)$, which exchanges the two diagonal entries: $(i\sigma^2)^{-1}\operatorname{diag}(\lambda, \bar\lambda)(i\sigma^2) = \operatorname{diag}(\bar\lambda, \lambda)$.
>
> **2. Uniqueness.** Conjugate matrices have the same trace (Theorem §CB.11.2, 1), and $\operatorname{tr}e^{-i\theta\sigma^3/2} = 2\cos\frac\theta2$ is strictly decreasing on $[0, 2\pi]$; so one class contains one $\theta$. By [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 3, with $\hat{\mathbf n} = \hat{\mathbf z}$, $\phi = \theta$: $e^{-i\theta\sigma^3/2}$ covers the rotation by $\theta$ about the 3-axis.
>
> **3. The character from the weights.** By Theorem §CB.11.2, 1 it suffices to take $U = e^{-i\theta\sigma^3/2} = e^{-i\theta\tau^3}$, $\tau^3 = \frac12\sigma^3$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]]). For the representation $D$ of $SU(2)$ on $V_j$, $D(e^{-i\theta\tau^3}) = e^{-i\theta D(J^3)}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 1, physicists' form), and in the standard basis $D(J^3)|j, m\rangle = m|j, m\rangle$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], 3). So $D(U)$ is diagonal with entries $e^{-im\theta}$, and
>
> $$
> \chi_j(\theta) = \sum_{m=-j}^{j}e^{-im\theta} = \sum_{m=-j}^{j}e^{im\theta} ,
> $$
>
> the second form by relabelling $m \to -m$ (the weights $j, j - 1, \dots, -j$ are symmetric about $0$). Pairing $m$ with $-m$, $\chi_j(\theta) = \sum_m\cos m\theta$ is real.
>
> **4. Closed form.** The sum is geometric with ratio $e^{i\theta} \ne 1$ for $0 < \theta < 2\pi$, $2j + 1$ terms, first term $e^{-ij\theta}$:
>
> $$
> \sum_{m=-j}^{j}e^{im\theta} = e^{-ij\theta}\,\frac{1 - e^{i(2j+1)\theta}}{1 - e^{i\theta}} = \frac{e^{-i(j+\frac12)\theta} - e^{i(j+\frac12)\theta}}{e^{-i\theta/2} - e^{i\theta/2}} = \frac{-2i\sin\frac{(2j+1)\theta}2}{-2i\sin\frac\theta2} ,
> $$
>
> multiplying numerator and denominator by $e^{-i\theta/2}$ in the second step.
>
> **5. The end points.** At $\theta = 0$ every term is $1$: $\chi_j(0) = 2j + 1 = \dim V_j$ (Theorem §CB.11.2, 2). At $\theta = 2\pi$, $U = -\mathbb 1$ and $e^{2\pi im} = (-1)^{2m} = (-1)^{2j}$ for every weight ($m - j \in \mathbb Z$): $\chi_j(2\pi) = (-1)^{2j}(2j + 1)$, the trace of $D(-\mathbb 1) = (-1)^{2j}\mathbb 1$ (Theorem §CB.10.13, 1).
>
> **What the proof shows**
> - The character of spin $j$ is the generating function of its weights: the coefficient of $e^{im\theta}$ is the multiplicity of the weight $m$. For any representation $W$ of $SU(2)$, $\chi_W(\theta) = \sum_m\dim W_m\,e^{im\theta}$, so the character and the weight multiplicities ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]]) carry the same information.
> - A class of $SU(2)$ is a rotation angle; the axis is conjugated away. Class functions on $SU(2)$ are functions of one variable $\theta \in [0, 2\pi]$.

^pf-cb-11-4

*Uses:* [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§24 Spectral Theorem#^ladr-7-31|LADR Thm. 7.31]], [[§26 Isometries, Unitary Operators, and Matrix Factorization#^ladr-7-54|LADR Thm. 7.54]]

> [!theorem] Theorem §CB.11.5: The Haar Measure on the Classes of SU(2)
> Let $f$ be a continuous class function on $SU(2)$, written $f(\theta)$ through the class angle of [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]] ($0 \le \theta \le 2\pi$). With the Haar measure $dU$ of total mass $1$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]]),
>
> $$
> \int_{SU(2)}f(U)\,dU = \frac1\pi\int_0^{2\pi}f(\theta)\,\sin^2\frac\theta2\,d\theta .
> $$
>
> In $SU(2) \cong S^3$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 1) the class of angle $\theta$ is the latitude 2-sphere $x_0 = \cos\frac\theta2$, of radius $\sin\frac\theta2$; the weight $\sin^2\frac\theta2$ is its area up to a constant, largest for $\theta = \pi$ and zero at the two one-point classes $\pm\mathbb 1$.
>
> *Finite groups:* a class function is averaged class by class, $\frac1{|G|}\sum_i|\operatorname{Conj}(g_i)|\,\alpha(g_i)$ ([[§71 The Character Table#^lem-71-3|493 Lemma §71.3]]); the weight $\sin^2\frac\theta2$ plays the role of the class size $|\operatorname{Conj}(g_i)|$.
>
> *Source: written here (Weyl's integration formula for $SU(2)$), from the round measure of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], step 1 · the normalization checked in `qft-C/tools/rep493/verify.py`*

^thm-cb-11-5

> [!proof]- Proof
> **1. Classes are latitude spheres.** With $U(a, b)$, $a = x_0 + ix_3$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], 1), $\operatorname{tr}U = a + a^{\ast} = 2x_0$. By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], 1, the class of angle $\theta$ is $\{x \in S^3 : x_0 = \cos\frac\theta2\}$, a sphere of radius $\sqrt{1 - x_0^2} = \sin\frac\theta2$ in the hyperplane $x_0 = \cos\frac\theta2$.
>
> **2. The Haar measure is the round measure.** The normalized round measure $\mu(A) = \operatorname{vol}_4\{x : 0 < |x| \le 1,\ x/|x| \in A\}/\operatorname{vol}_4(B^4)$ is invariant under left and right multiplication ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], step 1) and is the Haar measure ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]], step 6). For $f$ the indicator of $A$ this definition reads $\int f\,d\mu = \operatorname{vol}_4(B^4)^{-1}\int_{0<|x|\le1}f(x/|x|)\,d^4x$; both sides are linear in $f$, so the formula holds for simple functions, and for continuous $f$ by uniform approximation.
>
> **3. Four-dimensional spherical coordinates.** Put $x = r\,(\cos\psi,\ \sin\psi\sin\alpha\cos\beta,\ \sin\psi\sin\alpha\sin\beta,\ \sin\psi\cos\alpha)$ with $0 < r \le 1$, $0 < \psi, \alpha < \pi$, $0 < \beta < 2\pi$. The four partial derivatives are mutually orthogonal, with lengths $|\partial_rx| = 1$, $|\partial_\psi x| = r$, $|\partial_\alpha x| = r\sin\psi$, $|\partial_\beta x| = r\sin\psi\sin\alpha$ (the last three move along the meridian of $\psi$, then within the 2-sphere of radius $r\sin\psi$, as for spherical coordinates in $\mathbb R^3$, [[§25 Change of Variables on General Domains#^ex-25-3|452 Ex. §25.3]]), so $|\det| = r^3\sin^2\psi\sin\alpha$, and by the change of variables formula ([[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]; the coordinate singularities $\psi, \alpha \in \{0, \pi\}$ form a set of measure zero)
>
> $$
> d^4x = r^3\sin^2\psi\,\sin\alpha\;dr\,d\psi\,d\alpha\,d\beta .
> $$
>
> **4. Integrate a class function.** On the unit sphere $x_0 = \cos\psi$, so by step 1 a class function is $f(x/|x|) = f(\theta)$ with $\theta = 2\psi$. The four integrals separate:
>
> $$
> \int_{0<|x|\le1}f\Bigl(\frac x{|x|}\Bigr)d^4x = \int_0^1r^3dr\int_0^\pi f(2\psi)\sin^2\psi\,d\psi\int_0^\pi\sin\alpha\,d\alpha\int_0^{2\pi}d\beta = \frac14\cdot2\cdot2\pi\int_0^\pi f(2\psi)\sin^2\psi\,d\psi = \pi\int_0^\pi f(2\psi)\sin^2\psi\,d\psi .
> $$
>
> **5. Normalize.** With $f = 1$, $\int_0^\pi\sin^2\psi\,d\psi = \frac\pi2$, so $\operatorname{vol}_4(B^4) = \frac{\pi^2}2$. Dividing, $\int f\,d\mu = \frac2\pi\int_0^\pi f(2\psi)\sin^2\psi\,d\psi$. Substitute $\psi = \frac\theta2$, $d\psi = \frac12d\theta$, limits $0$ and $2\pi$:
>
> $$
> \int_{SU(2)}f(U)\,dU = \frac2\pi\cdot\frac12\int_0^{2\pi}f(\theta)\sin^2\frac\theta2\,d\theta = \frac1\pi\int_0^{2\pi}f(\theta)\sin^2\frac\theta2\,d\theta ,
> $$
>
> and $\frac1\pi\int_0^{2\pi}\sin^2\frac\theta2\,d\theta = \frac1\pi\cdot\pi = 1$.
>
> **What the proof shows**
> - The weight is geometry, not representation theory: the area of the latitude sphere of radius $\sin\frac\theta2$ in $S^3$. Near $\theta = 0$ (rotations by small angles) the classes are small spheres, so little of the group lies there.
> - Only class functions reduce to one angle; that is enough for characters (Theorem §CB.11.2, 1).

^pf-cb-11-5

*Uses:* [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-2|Theorem §CB.2.2]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^der-cb-7-16|Derivation §CB.7.16]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-17|Theorem §CB.7.17]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§25 Change of Variables on General Domains#^ex-25-3|452 Ex. §25.3]]

> [!theorem] Theorem §CB.11.6: Orthogonality of the Characters of SU(2)
> For $j, j' \in \frac12\mathbb Z_{\ge0}$, with the characters of [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]] and the measure of [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]],
>
> $$
> \int_{SU(2)}\chi_j(U)\,\overline{\chi_{j'}(U)}\,dU = \frac1\pi\int_0^{2\pi}\chi_j(\theta)\,\chi_{j'}(\theta)\,\sin^2\frac\theta2\,d\theta = \delta_{jj'} .
> $$
>
> *Finite groups:* [[§71 The Character Table#^prop-71-7|493 Prop. §71.7]] (the rows of the character table are orthonormal), proved there from [[§68 Homomorphisms Between Representations#^thm-68-6|493 Thm. §68.6]] and Schur's lemma, [[§70 Schur's Lemma and Multiplicities#^prop-70-9|493 Prop. §70.9]] — the second route below.
>
> *Source: written here from Theorems §CB.11.4–§CB.11.5 · second route: the proof of 493 Prop. §71.7 with the Haar integral*

^thm-cb-11-6

> [!proof]- Proof
> **1. Reduce to sines.** The characters are real (Theorem §CB.11.4, 2), and $\chi_j(\theta)\sin\frac\theta2 = \sin\frac{a\theta}2$ with $a = 2j + 1$ for $0 < \theta < 2\pi$; the end points do not change the integral. With $b = 2j' + 1$, by Theorem §CB.11.5 the integral is $\frac1\pi\int_0^{2\pi}\sin\frac{a\theta}2\sin\frac{b\theta}2\,d\theta$.
>
> **2. Product to sum.** $\sin A\sin B = \frac12\bigl(\cos(A - B) - \cos(A + B)\bigr)$, so the integral is $\frac1{2\pi}\int_0^{2\pi}\Bigl(\cos\frac{(a-b)\theta}2 - \cos\frac{(a+b)\theta}2\Bigr)d\theta$.
>
> **3. Integrate.** $a + b \ge 2$ is an integer: $\int_0^{2\pi}\cos\frac{(a+b)\theta}2\,d\theta = \frac2{a+b}\sin\bigl((a + b)\pi\bigr) = 0$. If $a \ne b$, likewise $\int_0^{2\pi}\cos\frac{(a-b)\theta}2\,d\theta = \frac2{a-b}\sin\bigl((a - b)\pi\bigr) = 0$; if $a = b$ the integrand is $1$ and the integral $2\pi$. So the result is $\frac1{2\pi}\cdot2\pi\,\delta_{ab} = \delta_{jj'}$.
>
> **What the proof shows**
> - The weight $\sin^2\frac\theta2$ of the Haar measure exactly cancels the denominators of the characters: in the variable $\theta$, the $\chi_j\sin\frac\theta2$ are the Fourier sine modes of $[0, 2\pi]$.

^pf-cb-11-6

> [!proof]- Proof (second route: invariant vectors and Schur's lemma)
> *The route of 493 Prop. §71.7: the dimension of a Hom space as an average of characters.*
>
> **1. The integrand is a character.** By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], 5–6 (every representation of the compact $SU(2)$ is unitary), $\overline{\chi_j}\,\chi_{j'} = \chi_{V_j^\ast}\chi_{V_{j'}} = \chi_{V_j^\ast\otimes V_{j'}}$.
>
> **2. Average = invariants = intertwiners.** By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], 3, $\int\chi_{V_j^\ast\otimes V_{j'}}\,dU = \dim(V_j^\ast\otimes V_{j'})^{SU(2)}$, and by [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-9|Theorem §CB.8.9]] the invariants of $V_j^\ast\otimes V_{j'} \cong \operatorname{Hom}(V_j, V_{j'})$ are the intertwiners: the integral is $\dim\operatorname{Hom}_{SU(2)}(V_j, V_{j'})$.
>
> **3. Schur.** $V_j$, $V_{j'}$ are irreducible; for $j \ne j'$ they have different dimensions, so a nonzero intertwiner, being invertible ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]], 1), cannot exist; for $j = j'$ the intertwiners are the multiples of $\mathbb 1$ (Theorem §CB.7.4, 2), a space of dimension $1$.

^pf-cb-11-6b

*Uses:* [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]]; second route: [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-9|Theorem §CB.8.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-4|Theorem §CB.7.4]]

> [!theorem] Theorem §CB.11.7: Multiplicities from the Character; the Irreducibility Criterion
> Let $W$ be a finite-dimensional representation of $SU(2)$, $W \cong \bigoplus_jV_j^{\oplus m_j}$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], 3).
> 1. $\chi_W = \sum_jm_j\chi_j$, and the multiplicity of spin $j$ is
>
> $$
> m_j = \int_{SU(2)}\chi_W(U)\,\overline{\chi_j(U)}\,dU = \frac1\pi\int_0^{2\pi}\chi_W(\theta)\,\chi_j(\theta)\,\sin^2\frac\theta2\,d\theta .
> $$
>
> 2. $\int_{SU(2)}|\chi_W|^2\,dU = \sum_jm_j^2$; $W$ is irreducible iff $\int_{SU(2)}|\chi_W|^2\,dU = 1$.
> 3. Two finite-dimensional representations of $SU(2)$ are equivalent iff they have the same character. The same holds for $SO(3)$ with integer $j$.
>
> *Finite groups:* [[§71 The Character Table#^prop-71-11|493 Prop. §71.11]] (multiplicities from the character), [[§71 The Character Table#^cor-71-6|493 Cor. §71.6]] (simplicity iff $\frac1{|G|}\sum_g|\chi_V(g)|^2 = 1$), [[§71 The Character Table#^cor-71-12|493 Cor. §71.12]] (same character, isomorphic); for $\mathbb Z/N\mathbb Z$ explicitly, [[§72 Representations of Cyclic Groups#^prop-72-7|493 Prop. §72.7]].
>
> *Source: the 493 statements listed, with the integral of Theorem §CB.11.5 in place of $\frac1{|G|}\sum_g$ · written here*

^thm-cb-11-7

> [!proof]- Proof
> **1. The character of the sum.** By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], 3–4, $\chi_W = \sum_jm_j\chi_j$ (a finite sum).
>
> **2. Part 1.** Multiply by $\overline{\chi_{j'}}$, integrate, and use the orthogonality of [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]] term by term: $\int\chi_W\overline{\chi_{j'}}\,dU = \sum_jm_j\delta_{jj'} = m_{j'}$. The second form is Theorem §CB.11.5, the integrand being a class function (Theorem §CB.11.2, 1) with $\overline{\chi_j} = \chi_j$.
>
> **3. Part 2.** $|\chi_W|^2 = \sum_{j,j'}m_jm_{j'}\chi_j\overline{\chi_{j'}}$, so $\int|\chi_W|^2 = \sum_{j,j'}m_jm_{j'}\delta_{jj'} = \sum_jm_j^2$. The $m_j$ are non-negative integers: $\sum_jm_j^2 = 1$ iff exactly one $m_j$ is $1$ and the others are $0$, i.e. iff $W \cong V_j$ for one $j$, which is irreducible ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]]).
>
> **4. Part 3.** Equivalent representations have the same character (Theorem §CB.11.2, 3). Conversely, equal characters give equal $m_j$ by part 1, and two direct sums with the same summands are equivalent (block-diagonal equivalences). Representations of $SO(3)$ are those of $SU(2)$ with integer $j$ only, composed with the covering (Theorem §CB.10.13, 2–3), and a class of $SO(3)$ is again a rotation angle.
>
> **What the proof shows**
> - Every question about the decomposition of a representation of $SU(2)$ becomes an integral of one variable. The same proof works for any compact group with its Haar measure once the orthogonality of irreducible characters is known (second route of Theorem §CB.11.6 with [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]]).
> - Used next: the Clebsch–Gordan series by characters ([[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-9b|Theorem §CB.11.9, second proof]]); the Lorentz group through its compact real form ([[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]).

^pf-cb-11-7

*Uses:* [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]

## The Clebsch–Gordan series

The count of weights in a tensor product, first done in Quantum Mechanics for addition of angular momenta and restated here, since the Clebsch–Gordan series below rests on it:

> [!theorem] Lemma §CB.11.8: The Weight Count of a Tensor Product
> For $j_1, j_2 \in \frac12\mathbb Z_{\ge0}$ and $m$ with $m - (j_1 + j_2) \in \mathbb Z$, let $n(m)$ be the number of pairs $(m_1, m_2)$ with $m_i \in \{-j_i, -j_i + 1, \dots, j_i\}$ and $m_1 + m_2 = m$. Then $n(j) - n(j+1) = 1$ for $j = |j_1 - j_2|, |j_1 - j_2| + 1, \dots, j_1 + j_2$, and $n(j) - n(j+1) = 0$ for the other $j \ge 0$ with $j - (j_1 + j_2) \in \mathbb Z$.
>
> *Source: Griffiths §4.4.3; Greensite §14.1, eqs. (14.50)–(14.56); the user's series, Part IV, §15 · the course's version: step 2 of [[§B6.3 Addition of Angular Momenta#^der-b6-3-2|QM Derivation §B6.3.2]], where the same count, $N_j = n(j) - n(j+1)$, gives the multiplicity of total angular momentum $j$*

^lem-cb-11-8

> [!proof]- Proof
> *Step 2 of QM Derivation §B6.3.2, the counting part, unchanged except that the multiplets are not used.*
>
> Take $j_1 \ge j_2$. For given $m \ge 0$, $m_2$ runs over $[-j_2, j_2]$ subject to $m_1 = m - m_2 \in [-j_1, j_1]$. If $m \le j_1 - j_2$, every $m_2$ is allowed: $n(m) = 2j_2 + 1$. If $j_1 - j_2 \le m \le j_1 + j_2$, the condition is $m_2 \ge m - j_1$, so $n(m) = j_1 + j_2 - m + 1$. Above $j_1 + j_2$, $n = 0$. Hence $n(j) - n(j+1) = (j_1 + j_2 - j + 1) - (j_1 + j_2 - j) = 1$ for $j_1 - j_2 \le j \le j_1 + j_2$ (at $j = j_1 + j_2$: $1 - 0$; at $j = j_1 - j_2$: $(2j_2 + 1) - 2j_2$), and $n(j) - n(j+1) = (2j_2 + 1) - (2j_2 + 1) = 0$ for $0 \le j < j_1 - j_2$ (all $j$ here differ from $j_1 + j_2$ by integers, like the $m$'s). For $j_1 < j_2$ exchange the roles.
>
> **What the proof shows**
> - The count uses only the ranges of $m_1$, $m_2$; no inner product and no operator enters, which is why the Clebsch–Gordan series holds for $\mathfrak{sl}(2, \mathbb C)$ and $SL(2, \mathbb C)$ as well.
> - Equivalence: this is the counting half of QM Derivation §B6.3.2, step 2; the other half there ($n(m) = \sum_{j \ge |m|}N_j$) is [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]] in CB.

^pf-cb-11-8

> [!theorem] Theorem §CB.11.9: Clebsch–Gordan Series
> For $j_1, j_2 \in \frac12\mathbb Z_{\ge0}$, as representations of $\mathfrak{sl}(2, \mathbb C)$, $SU(2)$ or $SL(2, \mathbb C)$ ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-1|Def. §CB.8.1]]),
>
> $$
> V_{j_1}\otimes V_{j_2} \cong \bigoplus_{j = |j_1 - j_2|}^{j_1 + j_2}V_j \qquad (j \text{ in integer steps}) .
> $$
>
> *Source: the home of the series is Quantum Mechanics: [[§C7.1 Addition of Angular Momenta and Clebsch–Gordan Coefficients#^thm-c7-1-2|QM Theorem §C7.1.2]] (block form of $\mathscr D^{(j_1)}\otimes\mathscr D^{(j_2)}$) with the count of [[§B6.3 Addition of Angular Momenta#^thm-b6-3-2|QM Theorem §B6.3.2]] (Derivation, step 2), both for Hermitian angular momenta on inner-product spaces · P. Woit, Quantum Theory, Groups and Representations, §9.4.1 (Theorem 9.1, outline by highest weights) and §9.4.2 (proof by characters) · what is new here — no inner product, and the groups $SU(2)$, $SL(2, \mathbb C)$ — written here*

^thm-cb-11-9

> [!proof]- Proof
> *The count is QM's (QM Derivation §B6.3.2, step 2), restated in CB as Lemma §CB.11.8. What is added: the decomposition needs no inner product (it uses Theorem §CB.10.7 instead of Hermitian multiplets), and it holds for the groups $SU(2)$ and $SL(2, \mathbb C)$.*
>
> **1. Weights add.** Let $e_{m_1}$, $f_{m_2}$ be the weight bases of $V_{j_1}$, $V_{j_2}$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-6|Theorem §CB.10.6]], 3). On $V_{j_1}\otimes V_{j_2}$ the generator $J^3$ acts by $J^3\otimes\mathbb 1 + \mathbb 1\otimes J^3$ ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-3|Theorem §CB.8.3]]), so
>
> $$
> J^3(e_{m_1}\otimes f_{m_2}) = (m_1 + m_2)\,e_{m_1}\otimes f_{m_2} ,
> $$
>
> and the $e_{m_1}\otimes f_{m_2}$ are a basis ([[§38 Tensor Products#^ladr-9-74|LADR Thm. 9.74]]). The multiplicity $n(m)$ of the weight $m$ is the number of pairs $(m_1, m_2)$, $|m_1| \le j_1$, $|m_2| \le j_2$, $m_1 + m_2 = m$.
>
> **2. The count.** This is exactly the number $n(m)$ counted in [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^lem-cb-11-8|Lemma §CB.11.8]], which finds $n(j) - n(j+1) = 1$ for $j = |j_1 - j_2|, |j_1 - j_2| + 1, \dots, j_1 + j_2$ and $0$ for the other $j \ge 0$ with $j - (j_1 + j_2) \in \mathbb Z$. For $j$ with $j - (j_1 + j_2) \notin \mathbb Z$, no $m_1 + m_2$ equals $j$, so $n(j) = n(j+1) = 0$.
>
> **3. The algebra.** $V_{j_1}\otimes V_{j_2}$ is a complex-linear representation of $\mathfrak{sl}(2, \mathbb C)$ ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-2|Def. §CB.8.2]]: a sum of complex-linear maps of $X$). By [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]] the number of copies of $V_j$ in it is $n(j) - n(j+1)$, which step 2 evaluated: $V_{j_1}\otimes V_{j_2} \cong \bigoplus_{j=|j_1-j_2|}^{j_1+j_2}V_j$ as $\mathfrak{sl}(2, \mathbb C)$-representations, hence (restriction, [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]) as $\mathfrak{su}(2)$-representations. QM's proof used Hermitian $\mathbf J^2$, $J_z$ to produce the multiplets; here complete reducibility (Theorem §CB.10.6, 1) does it.
>
> **4. SU(2).** As group representations $V_j = \operatorname{Sym}^{2j}\mathbb C^2$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-15|Theorem §CB.10.15]]), and the differential of $V_{j_1}\otimes V_{j_2}$ is the tensor product of the differentials (Theorem §CB.8.3, 2). $SU(2)$ is connected ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]]), so two of its representations are equivalent iff their algebra representations are ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2). Step 3 gives the equivalence of the algebra representations, hence of the group representations.
>
> **5. SL(2, ℂ).** The differentials of $\operatorname{Sym}^{2j}\mathbb C^2$ are complex-linear on $\mathfrak{sl}(2, \mathbb C)$ (Theorem §CB.10.15, step 3), so the differential of $V_{j_1}\otimes V_{j_2}$, and of $\bigoplus V_j$, is the complex-linear representation of step 3 viewed on the real Lie algebra of $SL(2, \mathbb C)$. The intertwiner of step 3 commutes with every $d(X)$, $X \in \mathfrak{sl}(2, \mathbb C)$, so it intertwines the algebra representations of $SL(2, \mathbb C)$. $SL(2, \mathbb C)$ is connected ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]]), and Theorem §CB.3.10, 2 again gives the group equivalence.
>
> **What the proof shows**
> - The series is a statement about weights alone; inner products, Hermiticity and the Clebsch–Gordan coefficients are not needed for it (they are needed for the *unitary* change of basis, QM Definition §C7.1.1).
> - ⚑ By-product: because the argument never uses unitarity, it applies verbatim to each $\mathfrak{sl}(2, \mathbb C)$ factor of the complexified Lorentz algebra, where no invariant inner product exists → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-12|Theorem §CB.18.12]].
> - Woit's character proof (§9.4.2) is the same count written as a product of generating functions: $\chi_{V_{j_1}}\chi_{V_{j_2}} = \sum_j\chi_{V_j}$, written out as the second proof below.

^pf-cb-11-9

*Uses:* [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-2|Def. §CB.8.2]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-3|Theorem §CB.8.3]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-6|Theorem §CB.10.6]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-7|Theorem §CB.10.7]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-15|Theorem §CB.10.15]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^lem-cb-11-8|Lemma §CB.11.8]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]], [[§38 Tensor Products#^ladr-9-74|LADR Thm. 9.74]]

> [!proof]- Proof (second route: characters)
> *P. Woit, Quantum Theory, Groups and Representations, §9.4.2 (the proof of the series by characters); the telescoping identity written out here. The finite-group model of this route is the decomposition of a representation by its character, 493 Prop. §71.11.*
>
> **1. The character of the product.** By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], 5, and [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], the character of $V_{j_1}\otimes V_{j_2}$ on the class of angle $\theta$ is $\chi_{j_1}(\theta)\chi_{j_2}(\theta)$.
>
> **2. One character times $e^{i\theta/2} - e^{-i\theta/2}$.** From the weight sum,
>
> $$
> \chi_j(\theta)\bigl(e^{i\theta/2} - e^{-i\theta/2}\bigr) = \sum_{m=-j}^{j}\bigl(e^{i(m+\frac12)\theta} - e^{i(m-\frac12)\theta}\bigr) = e^{i(j+\frac12)\theta} - e^{-i(j+\frac12)\theta} :
> $$
>
> $m + \frac12$ runs over $-j + \frac12, \dots, j + \frac12$ and $m - \frac12$ over $-j - \frac12, \dots, j - \frac12$, so all terms cancel except the top one of the first list and the bottom one of the second.
>
> **3. The sum of the claimed characters.** Take $j_1 \ge j_2$ and apply step 2 to each $j$ from $j_1 - j_2$ to $j_1 + j_2$; substitute $j = j_1 + m_2$, $m_2 = -j_2, \dots, j_2$ in integer steps:
>
> $$
> \sum_{j=j_1-j_2}^{j_1+j_2}\chi_j(\theta)\bigl(e^{i\theta/2} - e^{-i\theta/2}\bigr) = \sum_{m_2=-j_2}^{j_2}\bigl(e^{im_2\theta}e^{i(j_1+\frac12)\theta} - e^{-im_2\theta}e^{-i(j_1+\frac12)\theta}\bigr) = \chi_{j_2}(\theta)\bigl(e^{i(j_1+\frac12)\theta} - e^{-i(j_1+\frac12)\theta}\bigr) ,
> $$
>
> using $\sum_{m_2}e^{-im_2\theta} = \sum_{m_2}e^{im_2\theta} = \chi_{j_2}(\theta)$ (the weights are symmetric). By step 2 for $j_1$, the right side is $\chi_{j_2}(\theta)\chi_{j_1}(\theta)\bigl(e^{i\theta/2} - e^{-i\theta/2}\bigr)$.
>
> **4. Divide.** For $0 < \theta < 2\pi$, $e^{i\theta/2} - e^{-i\theta/2} = 2i\sin\frac\theta2 \ne 0$, so
>
> $$
> \chi_{j_1}(\theta)\,\chi_{j_2}(\theta) = \sum_{j=|j_1-j_2|}^{j_1+j_2}\chi_j(\theta) ;
> $$
>
> both sides are finite sums of exponentials, continuous in $\theta$, so the identity holds at $\theta = 0, 2\pi$ too. For $j_1 < j_2$ exchange the two factors.
>
> **5. Multiplicities.** By [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], 1, and the orthogonality [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]], the multiplicity of $V_j$ in $V_{j_1}\otimes V_{j_2}$ is $\sum_{j'=|j_1-j_2|}^{j_1+j_2}\int\chi_{j'}\overline{\chi_j}\,dU$, i.e. $1$ for $j$ in the range and $0$ otherwise; by Theorem §CB.11.7, 3, $V_{j_1}\otimes V_{j_2} \cong \bigoplus_jV_j$ as representations of $SU(2)$.
>
> **6. The algebras and SL(2, ℂ).** $SU(2)$ is connected ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]]), so the equivalence of the group representations is one of their algebra representations ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2), and of the complex-linear extensions to $\mathfrak{sl}(2, \mathbb C)$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]); step 5 of the first proof carries it to $SL(2, \mathbb C)$.
>
> **What the proof shows**
> - Comparing coefficients of $e^{im\theta}$ in step 4 is exactly the weight count of [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^lem-cb-11-8|Lemma §CB.11.8]]: the character is the generating function of the weights (Theorem §CB.11.4, What the proof shows), and multiplying characters convolves the weight lists.
> - Step 2 is the reason for the closed form $\sin\frac{(2j+1)\theta}2/\sin\frac\theta2$: multiplied by the denominator, a character collapses to its two extreme terms.
> - Checked for all $j_1, j_2 \le 3$ in `qft-C/tools/rep493/verify.py`.

^pf-cb-11-9b

*Uses (second route):* [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]

Quantum Mechanics proves the same series for Hermitian angular momenta, with the explicit Clebsch–Gordan coefficients, in [[§C7.1 Addition of Angular Momenta and Clebsch–Gordan Coefficients|QM §C7.1]] ([[§C7.1 Addition of Angular Momenta and Clebsch–Gordan Coefficients#^thm-c7-1-2|QM Theorem §C7.1.2]]); Theorem §CB.11.9 is the same statement without an inner product.

## Descent to a quotient group

> [!theorem] Theorem §CB.11.10: Descent Lemma
> Let $p : \tilde G \to G$ be a surjective Lie group homomorphism ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]]) that is a covering map (e.g. Theorem §CB.3.20), with kernel $N$. A representation $\tilde D$ of $\tilde G$ is of the form $\tilde D = D\circ p$ for a representation $D$ of $G$ iff $\tilde D(n) = \mathbb 1$ for all $n \in N$; then $D$ is unique, and $D$ is irreducible iff $\tilde D$ is. Instances: $SU(2) \to SO(3)$ and $SL(2, \mathbb C) \to SO^+(1,3)$, $N = \{\pm\mathbb 1\}$, where the condition is $\tilde D(-\mathbb 1) = \mathbb 1$.
>
> *Source: [[§41 The First and Second Isomorphism Theorems#^thm-41-1|493 Thm. §41.1]] (the group part) · written here*

^thm-cb-11-10

> [!proof]- Proof
> **1. Necessity.** If $\tilde D = D\circ p$ and $n \in N$, then $\tilde D(n) = D(p(n)) = D(\mathbb 1) = \mathbb 1$.
>
> **2. Definition of D.** Suppose $\tilde D(N) = \{\mathbb 1\}$. For $g \in G$ pick $\tilde g$ with $p(\tilde g) = g$ ($p$ is onto) and put $D(g) = \tilde D(\tilde g)$. Another choice is $\tilde gn$ with $n \in N$ ([[§15 Homomorphisms#^def-15-3|493 Def. §15.3]]: $p(\tilde g') = p(\tilde g)$ iff $\tilde g^{-1}\tilde g' \in N$), and $\tilde D(\tilde gn) = \tilde D(\tilde g)\tilde D(n) = \tilde D(\tilde g)$; so $D$ is well defined. This is the first isomorphism theorem applied to $\tilde D$, whose kernel contains $N$ ([[§41 The First and Second Isomorphism Theorems#^thm-41-1|493 Thm. §41.1]]).
>
> **3. Homomorphism.** $p(\tilde g\tilde h) = gh$, so $D(gh) = \tilde D(\tilde g\tilde h) = \tilde D(\tilde g)\tilde D(\tilde h) = D(g)D(h)$, and $D(\mathbb 1) = \tilde D(\mathbb 1) = \mathbb 1$.
>
> **4. Continuity.** Near any $g \in G$ a covering map has a continuous local inverse $s$ (an evenly covered neighbourhood, [[§31 Covering Spaces#^def-31-2|590 Def. §31.2]]), and $D = \tilde D\circ s$ there, a composition of continuous maps.
>
> **5. Uniqueness and irreducibility.** $D(g)$ is forced to be $\tilde D(\tilde g)$, so $D$ is unique; and $D(G) = \tilde D(\tilde G)$ as sets of operators, so the invariant subspaces of $D$ and $\tilde D$ coincide.

^pf-cb-11-10

*Uses:* [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-6|Def. §CB.3.6]], [[§15 Homomorphisms#^def-15-3|493 Def. §15.3]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|493 Thm. §41.1]], [[§31 Covering Spaces#^def-31-2|590 Def. §31.2]]

> [!theorem] Theorem §CB.11.11: Integer Spin Is Built from Vectors
> 1. $V_1$ is equivalent to the complexified vector representation of $SO(3)$ on $\mathbb C^3$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-17|Def. §CB.4.17]]).
> 2. For every integer $l \ge 0$, $V_l$ is equivalent to the space of traceless symmetric tensors in $\operatorname{Sym}^l\mathbb C^3$, a subrepresentation of $(\mathbb C^3)^{\otimes l}$. So every representation of $SO(3)$ is contained in a sum of tensor powers of the vector representation.
>
> *Source: B. C. Hall, Quantum Theory for Mathematicians, §17.6: Def. 17.11 and Thm. 17.12 (the harmonic polynomials of degree $l$ on $\mathbb R^3$ form an irreducible representation of $SO(3)$ of dimension $2l + 1$), with Lemma 17.13, Cor. 17.14 ($\Delta : P_l \to P_{l-2}$ is onto, via an inner product with $\langle p, \partial_jq\rangle = \langle x_jp, q\rangle$), Lemma 17.16 (the highest weight vector $(x_1 + ix_2)^l$) and Cor. 17.17 · symmetric tensors as polynomials: [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-15|Theorem §CB.10.15]], Proof, steps 1–2 (P. Woit, §9.6, eq. (9.4)) · part 1 also: [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^ex-c5-1-2|Example §C5.1.2]] (the user's PHY 513 notes, Ch. 7 §7.2, four-vector example)*

^thm-cb-11-11

> [!proof]- Proof
> *Hall's proof of Thm. 17.12 (points 1–2), with two changes: harmonic polynomials are first identified with traceless symmetric tensors (steps 1–3), and Hall's analytic (Segal–Bargmann) inner product in Lemma 17.13 is replaced by the combinatorial one he mentions, for which the needed identity is checked on monomials (step 4).*
>
> **1. The traceless symmetric tensors form a subrepresentation.** $SO(3)$ acts on $\mathbb C^3$ by its real matrices (the complexified vector representation, [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-17|Def. §CB.4.17]]) and on $(\mathbb C^3)^{\otimes l}$ by $R^{\otimes l}$; $\operatorname{Sym}^l\mathbb C^3$ is invariant ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-13|Theorem §CB.8.13]], 1). For $l \ge 2$ define the trace $t : \operatorname{Sym}^l\mathbb C^3 \to \operatorname{Sym}^{l-2}\mathbb C^3$, $(tT)_{a_3\cdots a_l} = \sum_iT_{ii\,a_3\cdots a_l}$. It is an intertwiner: using $\sum_iR_{ib_1}R_{ib_2} = (R^{\mathsf T}R)_{b_1b_2} = \delta_{b_1b_2}$,
>
> $$
> \bigl(t\,R^{\otimes l}T\bigr)_{a_3\cdots a_l} = \sum_iR_{ib_1}R_{ib_2}R_{a_3b_3}\cdots R_{a_lb_l}T_{b_1b_2b_3\cdots b_l} = R_{a_3b_3}\cdots R_{a_lb_l}\sum_{b}T_{bb\,b_3\cdots b_l} = \bigl(R^{\otimes(l-2)}\,tT\bigr)_{a_3\cdots a_l} .
> $$
>
> So $S^0_l = \ker t$, the traceless symmetric tensors, is invariant ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]]). For $l = 0, 1$ there is no pair of slots to contract and $S^0_l = \operatorname{Sym}^l\mathbb C^3$.
>
> **2. To polynomials.** By Theorem §CB.10.15, Proof, steps 1–2 (with $n = 3$, $k = l$), $\Phi(T)(x) = \sum T_{a_1\cdots a_l}x_{a_1}\cdots x_{a_l}$ is a linear bijection of $\operatorname{Sym}^l\mathbb C^3$ onto the space $P_l$ of homogeneous complex polynomials of degree $l$ in $x \in \mathbb R^3$, and $\Phi(R^{\otimes l}T)(x) = \Phi(T)(R^{\mathsf T}x) = \Phi(T)(R^{-1}x)$: the action $(R\cdot p)(x) = p(R^{-1}x)$ that Hall uses.
>
> **3. Traceless is harmonic.** Differentiate $\Phi(T)$ with the product rule; by symmetry of $T$ each of the $l$ terms is the same: $\partial_k\Phi(T) = l\sum T_{k\,a_2\cdots a_l}x_{a_2}\cdots x_{a_l}$, and again $\partial_k\partial_k\Phi(T) = l(l-1)\sum T_{kk\,a_3\cdots a_l}x_{a_3}\cdots x_{a_l}$. Summing over $k$,
>
> $$
> \Delta\,\Phi(T) = l(l-1)\,\Phi(tT) .
> $$
>
> For $l \ge 2$, $l(l-1) \ne 0$ and $\Phi$ is injective on $\operatorname{Sym}^{l-2}$, so $\Delta\Phi(T) = 0$ iff $tT = 0$. Hence $\Phi$ maps $S^0_l$ onto $H_l$, the harmonic polynomials in $P_l$ (Hall's $V_l$, Def. 17.11), equivariantly; for $l \le 1$ both are everything.
>
> **4. An inner product with $\Delta^{\ast} = |x|^2$ (Hall, Lemma 17.13).** On complex polynomials put $\langle x^\alpha, x^\beta\rangle = \alpha!\,\delta_{\alpha\beta}$ for monomials ($\alpha! = \alpha_1!\alpha_2!\alpha_3!$), extended conjugate-linearly in the first and linearly in the second slot: positive definite, monomials orthogonal. On monomials, with $e_j$ the $j$-th unit multi-index,
>
> $$
> \langle x^\alpha, \partial_jx^\beta\rangle = \beta_j\langle x^\alpha, x^{\beta - e_j}\rangle = \beta_j\,\alpha!\,\delta_{\alpha, \beta - e_j}, \qquad \langle x_jx^\alpha, x^\beta\rangle = (\alpha + e_j)!\,\delta_{\alpha + e_j, \beta} = (\alpha_j + 1)\,\alpha!\,\delta_{\alpha + e_j, \beta} ,
> $$
>
> equal because $\beta_j = \alpha_j + 1$ when $\beta = \alpha + e_j$. By linearity $\langle p, \partial_jq\rangle = \langle x_jp, q\rangle$ for all $p, q$; applying it twice and summing over $j$, $\langle p, \Delta q\rangle = \langle |x|^2p, q\rangle$, $|x|^2 = x_1^2 + x_2^2 + x_3^2$.
>
> **5. $\dim H_l = 2l + 1$ (Hall, Cor. 17.14).** By step 4 the adjoint of $\Delta : P_l \to P_{l-2}$ is multiplication by $|x|^2 : P_{l-2} \to P_l$, which is injective ($|x|^2p = 0$ forces $p = 0$, a product of nonzero polynomials being nonzero). The orthogonal complement of the range of $\Delta$ is the null space of its adjoint ([[§23 Self-Adjoint and Normal Operators#^ladr-7-6|LADR Thm. 7.6]]), here $0$, so $\Delta$ is onto. With $\dim P_l = \binom{l+2}{l} = \frac{(l+2)(l+1)}2$ ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-13|Theorem §CB.8.13]], 1, and step 2) and the fundamental theorem of linear maps ([[§8 Null Spaces and Ranges#^ladr-3-21|LADR Thm. 3.21]]),
>
> $$
> \dim H_l = \dim P_l - \dim P_{l-2} = \frac{(l+2)(l+1)}2 - \frac{l(l-1)}2 = 2l + 1 \qquad (l \ge 2),
> $$
>
> and $\dim H_0 = 1$, $\dim H_1 = 3$ directly.
>
> **6. The generators as differential operators.** With $R_k(\theta) = e^{-i\theta J_k}$, $(J_k)_{lm} = -i\varepsilon_{klm}$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]]), $R_3(\theta)$ rotates the $(x_1, x_2)$ plane counterclockwise, and $R_3(\theta)^{-1}x = (x_1\cos\theta + x_2\sin\theta,\ -x_1\sin\theta + x_2\cos\theta,\ x_3)$. The generator on polynomials is $D(J_k) = i\frac{d}{d\theta}\bigl(R_k(\theta)\cdot p\bigr)\big|_{\theta=0}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 1, physicists' form), and by the chain rule $\frac{d}{d\theta}p(R_3(\theta)^{-1}x)\big|_0 = x_2\partial_1p - x_1\partial_2p$. The same computation with $R_1(\theta)^{-1}x = (x_1,\ x_2\cos\theta + x_3\sin\theta,\ -x_2\sin\theta + x_3\cos\theta)$ and $R_2(\theta)^{-1}x = (x_1\cos\theta - x_3\sin\theta,\ x_2,\ x_1\sin\theta + x_3\cos\theta)$ gives
>
> $$
> D(J_1) = i(x_3\partial_2 - x_2\partial_3), \qquad D(J_2) = i(x_1\partial_3 - x_3\partial_1), \qquad D(J_3) = i(x_2\partial_1 - x_1\partial_2),
> $$
>
> Hall's $L_k$.
>
> **7. A highest weight vector (Hall, Lemma 17.16).** Let $p_l = (x_1 + ix_2)^l$, $z = x_1 + ix_2$: $\partial_1p_l = lz^{l-1}$, $\partial_2p_l = ilz^{l-1}$, $\partial_3p_l = 0$. Harmonic: $\partial_1^2p_l + \partial_2^2p_l = l(l-1)z^{l-2} + i^2l(l-1)z^{l-2} = 0$. Weight: $D(J_3)p_l = i(x_2 - ix_1)\,lz^{l-1} = i(-i)(x_1 + ix_2)\,lz^{l-1} = l\,p_l$. Raising: $D(J^+) = D(J_1) + iD(J_2) = i(x_3\partial_2 - x_2\partial_3) - (x_1\partial_3 - x_3\partial_1)$, and on $p_l$ the $\partial_3$ terms vanish: $D(J^+)p_l = ix_3\cdot ilz^{l-1} + x_3\cdot lz^{l-1} = -x_3lz^{l-1} + x_3lz^{l-1} = 0$.
>
> **8. Irreducible of spin l (Hall, Cor. 17.17).** $H_l$ is invariant (step 3 and step 1). By [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], 1, the vectors $D(J^-)^kp_l$, $k = 0, \dots, 2l$, span an irreducible invariant subspace of dimension $2l + 1$ with highest weight $l$, inside $H_l$; by step 5 it is all of $H_l$. So $H_l$ is irreducible and its algebra representation is $V_l = D^{(l)}$ (Theorem §CB.10.3, 2). $SO(3)$ is connected ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], 2), so as a group representation $H_l$ is equivalent to the spin-$l$ representation of $SO(3)$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], 2; equivalence from the algebra, [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2). With step 3, $S^0_l \cong H_l \cong V_l$: part 2.
>
> **9. Part 1.** For $l = 1$, $S^0_1 = \mathbb C^3$ (step 1), so $V_1$ is the complexified vector representation.
>
> **10. Every representation of SO(3).** A finite-dimensional representation of $SO(3)$ is a direct sum of $V_{l_k}$ with integer $l_k$ (Theorem §CB.10.13, 3), and $V_{l_k} \cong S^0_{l_k} \subset (\mathbb C^3)^{\otimes l_k}$; so it is equivalent to a subrepresentation of $\bigoplus_k(\mathbb C^3)^{\otimes l_k}$.
>
> **What the proof shows**
> - The course's computation of part 1: [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^ex-c5-1-2|Example §C5.1.2]] finds the same by computing the weights $1, 0, -1$ on $\mp(e_1 \pm ie_2)/\sqrt2$, $e_3$.
> - Integer spin needs no spinors: spin $l$ is the traceless symmetric part of $l$ vector slots, equivalently the harmonic polynomials of degree $l$, whose restrictions to the sphere are the spherical harmonics $Y_l^m$ (Hall, Thm. 17.12, points 3–4).
> - ⚑ By-product: $\operatorname{Sym}^l\mathbb C^3 = S^0_l\oplus|x|^2\operatorname{Sym}^{l-2}\mathbb C^3$ (step 5: the range of $|x|^2$ is the orthogonal complement of $\ker\Delta$), i.e. $\operatorname{Sym}^lV_1 \cong V_l\oplus V_{l-2}\oplus V_{l-4}\oplus\cdots$ — each trace removed is a lower spin (Hall, Cor. 17.15).
> - Half-integer spin is exactly what tensor powers of the vector representation cannot reach ($-\mathbb 1 \in SU(2)$ acts trivially on them); the spinor representations of §CB.15 fill the gap, and the TA's theorem (§CB.16, §CB.19) says spinor ⊗ tensor reaches everything.

^pf-cb-11-11

*Uses:* [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-17|Def. §CB.4.17]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-3|Theorem §CB.7.3]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-13|Theorem §CB.8.13]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-15|Theorem §CB.10.15]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], [[§23 Self-Adjoint and Normal Operators#^ladr-7-6|LADR Thm. 7.6]], [[§8 Null Spaces and Ranges#^ladr-3-21|LADR Thm. 3.21]]

The topology behind the descent is [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]] in [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers|§CB.10]].

> [!remark]- Connections
> - Characters turn the finite-group theory of 493 into one-variable integrals: the class function, the count of invariants as the average of the character, orthogonality and multiplicities carry over with $\frac1{\lvert G\rvert}\sum_g$ replaced by the Haar integral, which for $SU(2)$ is $\frac1\pi\int_0^{2\pi}\sin^2\frac\theta2\,d\theta$ — [[§66 Invariant Vectors#^thm-66-13|493 Thm. §66.13]], [[§71 The Character Table#^prop-71-7|493 Prop. §71.7]], [[§71 The Character Table#^prop-71-11|493 Prop. §71.11]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^rem-cb-7-1|§CB.7, Remark: From finite groups to compact groups]].
> - Theorem §CB.11.10 is the single mechanism behind three course theorems: integer spin integrates to SO(3) ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-13|Theorem §CB.10.13]]), integer $(j_+, j_-)$ to $SO^+(1,3)$ ([[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-9|Theorem §CB.18.9]]), and the general tensor/spinor split ([[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-11|Theorem §CB.18.11]]).
> - The Clebsch–Gordan series of Theorem §CB.11.9 is used copy by copy for the Lorentz group ([[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-12|Theorem §CB.18.12]]) and in the 3D and 4D versions of the TA's theorem (Theorem §CB.16.6, Theorem §CB.19.16).
> - **Used in**: Definition §CB.11.1 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-2|Theorem §CB.11.2]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]]; Theorem §CB.11.2 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-3|Theorem §CB.11.3]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-4|Theorem §CB.11.4]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-6b|Theorem §CB.11.6, second proof]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-9b|Theorem §CB.11.9, second proof]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.11.3 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-6b|Theorem §CB.11.6, second proof]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]], [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (cited in [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-9|Theorem §C5.3.9]]; Mathematical background), [[§C7.6 The Dirac Conjugate and the Bilinears|§C7.6]] (Mathematical background); Theorem §CB.11.4 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-5|Theorem §CB.11.5]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-9b|Theorem §CB.11.9, second proof]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.11.5 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-6|Theorem §CB.11.6]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.11.6 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-7|Theorem §CB.11.7]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-9b|Theorem §CB.11.9, second proof]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-18|Theorem §CB.18.18]]; Theorem §CB.11.7 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^pf-cb-11-9b|Theorem §CB.11.9, second proof]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]], [[P10 Lorentz Content of a Field or a Product|P10]] (step 6); Lemma §CB.11.8 — [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-9|Theorem §CB.11.9]]; Theorem §CB.11.9 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (cited in [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^ex-c5-1-2|Example §C5.1.2]]), [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (cited in [[§C5.3 How Fields Transform under the Lorentz Group#^der-c5-3-7b|Derivation §C5.3.7, second route]]; Mathematical background), [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-6|Theorem §CB.16.6]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover|§CB.17]] (text), [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-8|Theorem §CB.18.8]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-12|Theorem §CB.18.12]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-15|Theorem §CB.19.15]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-16|Theorem §CB.19.16]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]]; Theorem §CB.11.10 — [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-23|Def. §CB.15.23]], [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-6|Theorem §CB.16.6]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-16|Theorem §CB.18.16]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Theorem §CB.11.11 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-6|Theorem §CB.16.6]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]].
