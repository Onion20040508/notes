---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CB
section: CB.6
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations]] · ↑ [[· CB Lie Groups, Lie Algebras and Representations]] · [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs]] →

*Sources (proofs written from these, each checked against the text): B. C. Hall, An Elementary Introduction to Groups and Representations, Chs. 3, 5 (https://arxiv.org/abs/math-ph/0005032) · P. Woit, Quantum Theory, Groups and Representations, §§5.5, 21.2, 40.2 (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, §9.4, Exercise 11.4, Remark 17.3 (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf) · the user's PHY 513 notes, Ch. 7 §§7.2, 7.4 (J± and "the algebra decomposes") · PHY 513 Lecture 7 · PHY 513, Problem Set 5, Problem 1 (as the user wrote it) · Yu Zhao-Huan, 量子场论讲义, §3.2, Exercises 3.1, 3.7 · Peskin & Schroeder, §3.1 · the rest written here.*

Which real Lie algebra do the six Lorentz generators of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations|§CB.5]] form, and in which sense is it "two copies of the rotation algebra"? With the commutation relations of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations|§CB.5]] and the complexification and the real forms of [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification|§CB.4]], this section splits the complexified Lorentz algebra by $\mathbf J_\pm = \frac12(\mathbf J \pm i\mathbf K)$ into two commuting copies of $\mathfrak{sl}(2, \mathbb C)$, contrasts the Euclidean $\mathfrak{so}(4)$, which splits already over $\mathbb R$, shows that $\mathfrak{so}(1,3)$ and $\mathfrak{so}(4)$ are two real forms of one complex algebra (and that $\mathfrak{sl}(2, \mathbb C)$ has two real forms of its own), identifies the real Lie algebra of $SL(2, \mathbb C)$ with the Lorentz algebra, and proves that real forms have the same representations, the input to Weyl's unitary trick in [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs|§CB.7]]. The physics that uses the split, the labels $(j_+, j_-)$ of the indices of fields, is [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]]. The complexification of $\mathfrak{sl}(2, \mathbb C)_{\mathbb R}$ and its representations continue in [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover|§CB.17]].

*Conventions* (the course's, [[Larsen PHY 513]]): active reading; $\Lambda = \exp(-\frac i2\omega_{\mu\nu}\mathcal J^{\mu\nu})$; $J_i = \frac12\varepsilon_{ijk}\mathcal J^{jk}$, $K_i = \mathcal J^{0i}$ (Peskin–Schroeder's sign; Problem Set 5 uses the opposite one, [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-2|Caution: Which one is (½, 0) depends on the sign of K]]); $\theta_i = \frac12\varepsilon_{ijk}\omega_{jk}$, $\eta_i = \omega_{0i}$; $\mathbf J_\pm = \frac12(\mathbf J \pm i\mathbf K)$. Latin indices are Euclidean labels, summed when repeated. The generators carry no hat, as everywhere in CB.

## The Lorentz algebra: the split J± = ½(J ± iK) and the conjugation picture

> [!theorem] Theorem §CB.6.1: The Split of the Complexified Lorentz Algebra
> Let $J_i$, $K_i$ be the rotation and boost generators of the vector representation ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]), so that $-iJ_i$, $-iK_i$ are a basis of $\mathfrak{so}(1,3)$ and $J_i, K_i \in i\,\mathfrak{so}(1,3) \subset \mathfrak{so}(1,3)_{\mathbb C}$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-6|Theorem §CB.4.6]]). In $\mathfrak{so}(1,3)_{\mathbb C}$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]]) put
>
> $$
> J_{\pm i} = \tfrac12\bigl(J_i \pm iK_i\bigr) .
> $$
>
> 1. **Both directions.** $J_i = J_{+i} + J_{-i}$ and $K_i = -i\bigl(J_{+i} - J_{-i}\bigr)$; so $\{J_{+i}, J_{-i}\}$ is a complex basis of $\mathfrak{so}(1,3)_{\mathbb C}$, while no nonzero complex combination of the $J_{+i}$ alone lies in $\mathfrak{so}(1,3)$ or in $i\,\mathfrak{so}(1,3)$.
> 2. **Two commuting copies of 𝔰𝔩(2,ℂ).** $[J_{+i}, J_{+j}] = i\varepsilon_{ijk}J_{+k}$, $[J_{-i}, J_{-j}] = i\varepsilon_{ijk}J_{-k}$, $[J_{+i}, J_{-j}] = 0$. Hence $\mathfrak a_\pm = \operatorname{span}_{\mathbb C}\{J_{\pm i}\}$ are ideals ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]]), $\mathfrak{so}(1,3)_{\mathbb C} = \mathfrak a_+ \oplus \mathfrak a_-$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-12|Def. §CB.4.12]]), and $J_{\pm i} \mapsto \frac12\sigma^i$ is an isomorphism $\mathfrak a_\pm \cong \mathfrak{sl}(2, \mathbb C) \cong \mathfrak{su}(2)_{\mathbb C}$, the complexified rotation algebra ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]]).
> 3. **The conjugation exchanges the copies.** The conjugation $c$ of $\mathfrak{so}(1,3)_{\mathbb C}$ with fixed set $\mathfrak{so}(1,3)$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-4|Theorem §CB.4.4]]) satisfies $c(J_{\pm i}) = -J_{\mp i}$, so $c(\mathfrak a_\pm) = \mathfrak a_\mp$, and
>
> $$
> \mathfrak{so}(1,3) = \{A + c(A) : A \in \mathfrak a_+\} .
> $$
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4 (Derivation "The rotation–boost algebra and its complex split") · PHY 513, Problem Set 5, Problem 1(a) (as the user wrote it) · Woit, §40.2 (the split $A_j$, $B_j$ and $\mathfrak{so}(3,1)\otimes\mathbb C = \mathfrak{sl}(2, \mathbb C)\oplus\mathfrak{sl}(2, \mathbb C)$) · Yu, Exercise 3.1 · written here (parts 1 and 3)*

^thm-cb-6-1

> [!proof]- Proof
> *Source: the user's PHY 513 notes, Ch. 7 §7.4, Derivation "The rotation–boost algebra and its complex split" (the brackets of part 2, as in [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^der-cb-5-7c|Derivation §CB.5.7 (the J, K form and the J± split)]], steps 6–8) · P. Woit, Quantum Theory, Groups and Representations, §40.2 (the same split in the real basis $l_j = -iJ_j$, $k_j = -iK_j$; "this construction … requires that we complexify") (https://www.math.columbia.edu/~woit/QM/qmbook.pdf). Parts 1 and 3 are written here from Theorems §CB.4.4–§CB.4.6.*
>
> **Step 1** (where $J_i$, $K_i$ live). $-iJ_i$, $-iK_i$ are the generators $M^{jk}$, $M^{0i}$ of the vector representation ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]), a real basis of $\mathfrak{so}(1,3)$, hence a complex basis of $\mathfrak{so}(1,3)_{\mathbb C}$, which [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]] realizes inside $M_4(\mathbb C)$. So $J_i = i(-iJ_i)$, $K_i = i(-iK_i)$ lie in $i\,\mathfrak{so}(1,3)$, and $\{J_i, K_i\}$ is also a complex basis. Their brackets, computed as $4\times4$ matrices, are ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]])
>
> $$
> [J_i, J_j] = i\varepsilon_{ijk}J_k, \qquad [J_i, K_j] = i\varepsilon_{ijk}K_k, \qquad [K_i, J_j] = i\varepsilon_{ijk}K_k, \qquad [K_i, K_j] = -i\varepsilon_{ijk}J_k ,
> $$
>
> the third from the second by antisymmetry and $\varepsilon_{jik} = -\varepsilon_{ijk}$.
>
> **Step 2** (part 1: both directions). Adding and subtracting the definitions, $J_{+i} + J_{-i} = J_i$ and $J_{+i} - J_{-i} = iK_i$, so $K_i = -i(J_{+i} - J_{-i})$. The change of basis $\{J_i, K_i\} \leftrightarrow \{J_{+i}, J_{-i}\}$ is invertible over $\mathbb C$, so $\{J_{\pm i}\}$ is a complex basis of $\mathfrak{so}(1,3)_{\mathbb C}$.
>
> **Step 3** (part 2: the copies commute; user's notes, step 6). By bilinearity, all four terms, and Step 1:
>
> $$
> [J_{+i}, J_{-j}] = \tfrac14\bigl([J_i, J_j] - i[J_i, K_j] + i[K_i, J_j] + [K_i, K_j]\bigr) = \tfrac14\bigl(i\varepsilon_{ijk}J_k + \varepsilon_{ijk}K_k - \varepsilon_{ijk}K_k - i\varepsilon_{ijk}J_k\bigr) = 0 .
> $$
>
> **Step 4** (part 2: each copy is an angular momentum; user's notes, step 7). With the same sign in both slots, $(\pm i)^2 = -1$:
>
> $$
> [J_{\pm i}, J_{\pm j}] = \tfrac14\bigl([J_i, J_j] \pm i[J_i, K_j] \pm i[K_i, J_j] - [K_i, K_j]\bigr) = \tfrac14\bigl(2i\varepsilon_{ijk}J_k \mp 2\varepsilon_{ijk}K_k\bigr) = i\varepsilon_{ijk}\cdot\tfrac12\bigl(J_k \pm iK_k\bigr) = i\varepsilon_{ijk}J_{\pm k} ,
> $$
>
> using $\mp\varepsilon K_k = i\varepsilon(\pm iK_k)$.
>
> **Step 5** (part 2: ideals and the isomorphism). By Steps 3–4, $[\mathfrak a_\pm, \mathfrak a_\pm] \subset \mathfrak a_\pm$ and $[\mathfrak a_\mp, \mathfrak a_\pm] = 0$, so $[\mathfrak{so}(1,3)_{\mathbb C}, \mathfrak a_\pm] \subset \mathfrak a_\pm$: both are ideals ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]]), and with Step 2 the space is their direct sum, a direct sum of Lie algebras ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-12|Def. §CB.4.12]]). The matrices $\tau^i = \frac12\sigma^i$ are a complex basis of the traceless $2\times2$ matrices $\mathfrak{sl}(2, \mathbb C)$ (three independent traceless matrices, [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]: complex dimension $3$) with $[\tau^i, \tau^j] = i\varepsilon_{ijk}\tau^k$ ([[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]]). The linear bijection $J_{\pm i} \mapsto \tau^i$ matches the brackets of Step 4 on a basis, hence everywhere: $\mathfrak a_\pm \cong \mathfrak{sl}(2, \mathbb C)$, which is $\mathfrak{su}(2)_{\mathbb C}$ by Theorem §CB.4.5.
>
> **Step 6** (part 3: the conjugation). $J_i, K_i \in i\,\mathfrak{so}(1,3)$, so $c(J_i) = -J_i$, $c(K_i) = -K_i$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-6|Theorem §CB.4.6]], 2). $c$ is conjugate-linear, so
>
> $$
> c(J_{\pm i}) = \tfrac12\bigl(c(J_i) \mp i\,c(K_i)\bigr) = \tfrac12\bigl(-J_i \pm iK_i\bigr) = -J_{\mp i},
> $$
>
> and $c$ maps the complex span $\mathfrak a_\pm$ onto $\mathfrak a_\mp$.
>
> **Step 7** (part 3: the real algebra). For $A \in \mathfrak a_+$, $c(A + cA) = cA + A$ ($c^2 = \mathbb 1$), so $A + cA \in \mathfrak{so}(1,3)$, the fixed set of $c$. The real-linear map $A \mapsto A + cA$ is injective: $A + cA = 0$ gives $A = -cA \in \mathfrak a_+ \cap \mathfrak a_- = \{0\}$. Both spaces have real dimension $6$, so it is onto: $\mathfrak{so}(1,3) = \{A + c(A) : A \in \mathfrak a_+\}$.
>
> **Step 8** (the rest of part 1). If $A \in \mathfrak a_+$ lies in $\mathfrak{so}(1,3)$, then $A = cA \in \mathfrak a_-$, so $A = 0$; if it lies in $i\,\mathfrak{so}(1,3)$, then $A = -cA \in \mathfrak a_-$, so again $A = 0$.
>
> **What the proof shows.**
> - ⚑ By-product: the split exists only after complexifying; neither copy contains a nonzero real Lorentz generator (Step 8). Each real generator is a pair $A + c(A)$, one component in each copy, tied together by conjugation: the "complex angles $\boldsymbol\theta \mp i\boldsymbol\eta$, complex conjugates of each other" of the user's notes, Ch. 7 §7.4.
> - The brackets were computed in the vector representation, but by [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]] they hold in every representation; that is [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]].

^pf-cb-6-1

*Uses:* [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-12|Def. §CB.4.12]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-6|Theorem §CB.4.6]]

The representation-level statement, a pair of commuting angular momenta on a complex space, in the course's form (PHY 513, Problem Set 5, Problem 1(a), as the user wrote it), and the factorization of every Lorentz transformation that follows:

> [!theorem] Theorem §CB.6.2: A Representation of the Lorentz Algebra Is a Pair of Commuting Angular Momenta
> 1. If six matrices $D(\mathcal J^{\mu\nu})$ represent the Lorentz algebra on a complex vector space $V$, then $\mathbf J_\pm = \frac12(\mathbf J \pm i\mathbf K)$ obey (the split computed in steps 6–7 of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^der-cb-5-7c|Derivation §CB.5.7 (the J, K form)]])
>
> $$
> [J_{+i}, J_{+j}] = i\varepsilon_{ijk}J_{+k}, \qquad [J_{-i}, J_{-j}] = i\varepsilon_{ijk}J_{-k}, \qquad [J_{+i}, J_{-j}] = 0 .
> $$
>
> 2. Conversely, if two triples $A_i$, $B_i$ of matrices on $V$ obey $[A_i, A_j] = i\varepsilon_{ijk}A_k$, $[B_i, B_j] = i\varepsilon_{ijk}B_k$, $[A_i, B_j] = 0$, then $\mathbf J = \mathbf A + \mathbf B$, $\mathbf K = -i(\mathbf A - \mathbf B)$, i.e. $D(\mathcal J^{jk}) = \varepsilon_{jkl}J_l$, $D(\mathcal J^{0i}) = K_i$, is a representation of the Lorentz algebra, with $\mathbf J_+ = \mathbf A$, $\mathbf J_- = \mathbf B$. The two constructions are inverse to each other.
>
> The combinations $\mathbf J_\pm$ are not in the real Lorentz algebra $\mathfrak{so}(1,3)$ but in its complexification $\mathfrak{so}(1,3)_{\mathbb C}$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]]), and $D(\mathbf J_\pm)$ means the complex-linear extension of $D$; the correspondence is between representations on a *complex* vector space $V$, where $i\,D(\mathbf K)$ is defined ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]).
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4 (Derivation "The rotation–boost algebra and its complex split": "The change of basis is invertible") · PHY 513, Problem Set 5, Problem 1(a) (as the user wrote it) · Yu, Exercise 3.1, eqs. (3.219)–(3.220) · the user's Lorentz-representation review (2026-10-14), §5 (Definition "The split and the label")*

^thm-cb-6-2

> [!derivation]- Derivation
> **1. Part 1.** This is [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^der-cb-5-7c|Derivation §CB.5.7 (the J, K form and the J± split)]], steps 2–7, which used only the covariant relation, so it holds for the generators of any representation.
>
> **2. Converse, rotations with rotations.** Expand the commutator into its four terms; the two mixed ones vanish because $[A_i, B_j] = 0$ and $[B_i, A_j] = -[A_j, B_i] = 0$:
>
> $$
> [J_i, J_j] = [A_i + B_i, A_j + B_j] = [A_i, A_j] + [A_i, B_j] + [B_i, A_j] + [B_i, B_j] = i\varepsilon_{ijk}(A_k + B_k) = i\varepsilon_{ijk}J_k .
> $$
>
> **3. Rotations with boosts.** $[J_i, K_j] = -i[A_i + B_i, A_j - B_j] = -i\bigl([A_i, A_j] - [A_i, B_j] + [B_i, A_j] - [B_i, B_j]\bigr) = -i\bigl(i\varepsilon_{ijk}A_k - i\varepsilon_{ijk}B_k\bigr) = \varepsilon_{ijk}(A_k - B_k)$. Since $i\varepsilon_{ijk}K_k = i\varepsilon_{ijk}(-i)(A_k - B_k) = \varepsilon_{ijk}(A_k - B_k)$, this is $[J_i, K_j] = i\varepsilon_{ijk}K_k$.
>
> **4. Boosts with boosts.** $[K_i, K_j] = (-i)^2[A_i - B_i, A_j - B_j] = -\bigl([A_i, A_j] - [A_i, B_j] - [B_i, A_j] + [B_i, B_j]\bigr) = -i\varepsilon_{ijk}(A_k + B_k) = -i\varepsilon_{ijk}J_k$.
>
> **5. Back to the covariant form.** Steps 2–4 are the three relations of Theorem §CB.5.7 in $\mathbf J$, $\mathbf K$ form; by step 8 of Derivation §CB.5.7 (the J, K form) they are equivalent to the covariant relation for $D(\mathcal J^{jk}) = \varepsilon_{jkl}J_l$, $D(\mathcal J^{0i}) = K_i$ (step 1 there shows $\mathcal J^{jk} = \varepsilon_{jkl}J_l$ is the inverse of $J_i = \frac12\varepsilon_{ijk}\mathcal J^{jk}$).
>
> **6. Inverse constructions.** $\frac12(\mathbf J \pm i\mathbf K) = \frac12\bigl(\mathbf A + \mathbf B \pm i(-i)(\mathbf A - \mathbf B)\bigr) = \frac12\bigl(\mathbf A + \mathbf B \pm (\mathbf A - \mathbf B)\bigr)$, which is $\mathbf A$ for the upper sign and $\mathbf B$ for the lower. Conversely $\mathbf J_+ + \mathbf J_- = \mathbf J$ and $-i(\mathbf J_+ - \mathbf J_-) = -i(i\mathbf K) = \mathbf K$.
>
> **What the derivation shows**
> - To give a representation of the Lorentz algebra is exactly to give two commuting representations of the rotation algebra on the same space. The search for all representations becomes the search for pairs of angular momenta, solved in [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]] (the highest-weight classification; in Quantum Mechanics, the angular-momentum spectrum).
> - The dictionary uses $i$: $\mathbf A$ and $\mathbf B$ are complex combinations of rotations and boosts, so this is a statement about the complexified algebra ([[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-1|Caution: The algebra decomposes; it is not "reducible"]]).
> - Used next: the factorization of $D(\Lambda)$ (Theorem §CB.6.3) and the representations $(j_+, j_-)$ (Def. §CB.18.3).

^der-cb-6-2

*Uses:* [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^der-cb-5-7c|Derivation §CB.5.7 (the J, K form and the J± split)]]

> [!theorem] Theorem §CB.6.3: Every Lorentz Transformation Factorizes
> In every finite-dimensional representation, with $\theta_i = \frac12\varepsilon_{ijk}\omega_{jk}$ and $\eta_i = \omega_{0i}$,
>
> $$
> D(e^{\omega}) = e^{-i\boldsymbol\theta\cdot\mathbf J - i\boldsymbol\eta\cdot\mathbf K} = e^{-i(\boldsymbol\theta - i\boldsymbol\eta)\cdot\mathbf J_+}\;e^{-i(\boldsymbol\theta + i\boldsymbol\eta)\cdot\mathbf J_-} ,
> $$
>
> and the two factors commute: a Lorentz transformation acts as two commuting "rotations" through the complex-conjugate angles $\boldsymbol\theta - i\boldsymbol\eta$ and $\boldsymbol\theta + i\boldsymbol\eta$. A rotation has real, equal angles in both; a boost has imaginary ones.
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4.2 (Principle "Every Lorentz transformation factorizes", eq. (lorentzfactor); checked numerically there) · PHY 513, Problem Set 5, Problem 1(b) (the substitution, as the user wrote it) · the user's Lorentz-representation review (2026-10-14), §5 (Derivation "The full transformation law: complex rotation angles": the same substitution and its check on the Weyl spinors)*

^thm-cb-6-3

> [!derivation]- Derivation
> **1. The exponent in J, K.** By Def. §CB.5.1, $D(e^\omega) = \exp(-\frac i2\omega_{\mu\nu}D(\mathcal J^{\mu\nu}))$. The regrouping of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], $-\frac i2\omega_{\mu\nu}\mathcal J^{\mu\nu} = -i\boldsymbol\theta\cdot\mathbf J - i\boldsymbol\eta\cdot\mathbf K$, is linear in the generators, so it holds with $D(\mathcal J^{\mu\nu})$ in place of $\mathcal J^{\mu\nu}$.
>
> **2. Substitute.** With $\mathbf J = \mathbf J_+ + \mathbf J_-$ and $\mathbf K = -i(\mathbf J_+ - \mathbf J_-)$ (Theorem §CB.6.2), the four terms are
>
> $$
> -i\boldsymbol\theta\cdot\mathbf J - i\boldsymbol\eta\cdot\mathbf K = -i\boldsymbol\theta\cdot\mathbf J_+ - i\boldsymbol\theta\cdot\mathbf J_- - \boldsymbol\eta\cdot\mathbf J_+ + \boldsymbol\eta\cdot\mathbf J_- ,
> $$
>
> using $-i\cdot(-i) = -1$. Collect: $-i\boldsymbol\theta\cdot\mathbf J_+ - \boldsymbol\eta\cdot\mathbf J_+ = -i(\boldsymbol\theta - i\boldsymbol\eta)\cdot\mathbf J_+$ (since $-i\cdot(-i\boldsymbol\eta) = -\boldsymbol\eta$) and $-i\boldsymbol\theta\cdot\mathbf J_- + \boldsymbol\eta\cdot\mathbf J_- = -i(\boldsymbol\theta + i\boldsymbol\eta)\cdot\mathbf J_-$ (since $-i\cdot i\boldsymbol\eta = \boldsymbol\eta$).
>
> **3. The exponential splits.** Write $X = -i(\boldsymbol\theta - i\boldsymbol\eta)\cdot\mathbf J_+$, $Y = -i(\boldsymbol\theta + i\boldsymbol\eta)\cdot\mathbf J_-$. Every $J_{+i}$ commutes with every $J_{-j}$, so $XY = YX$, and $e^{X + Y} = e^Xe^Y$ by [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]], 3. The argument, for completeness: the binomial theorem holds for $(X + Y)^n$, and then
>
> $$
> e^{X + Y} = \sum_{n=0}^\infty\frac{1}{n!}\sum_{k=0}^n\binom nk X^kY^{n-k} = \sum_{k=0}^\infty\sum_{l=0}^\infty\frac{X^k}{k!}\frac{Y^l}{l!} = e^Xe^Y ,
> $$
>
> where $l = n - k$ and the double series may be rearranged because it converges absolutely (in any matrix norm, $\sum\lVert X\rVert^k\lVert Y\rVert^l/k!\,l! = e^{\lVert X\rVert + \lVert Y\rVert}$). The same argument gives $e^Xe^Y = e^{Y + X} = e^Ye^X$.
>
> **4. Rotations and boosts.** For $\boldsymbol\eta = 0$ both angles equal $\boldsymbol\theta$. For $\boldsymbol\theta = 0$ the angles are $-i\boldsymbol\eta$ and $+i\boldsymbol\eta$. ⚑ By-product: the two angles are complex conjugates of each other; that is the trace of the real group inside the complexified algebra, and it is why complex conjugation will exchange the two copies → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-14|Theorem §CB.18.14]].
>
> **What the derivation shows**
> - $\boldsymbol\theta$, $\boldsymbol\eta$ are the parameters of a single exponential; a product of a rotation and a boost has other parameters, because $\mathbf J$ and $\mathbf K$ do not commute. It is $\mathbf J_+$ and $\mathbf J_-$ that commute, so the factorization is exact.
> - In $(j_+, j_-)$ (Def. §CB.18.3) the first factor is a spin-$j_+$ rotation matrix at the complex angle $\boldsymbol\theta - i\boldsymbol\eta$ and the second a spin-$j_-$ one at $\boldsymbol\theta + i\boldsymbol\eta$: every finite-dimensional Lorentz matrix is a product of two Wigner matrices at complex angles.
> - For a boost the angles are imaginary; in a spin-$j$ rotation matrix ([[§C5.3 The Angular-Momentum Spectrum and Rotation Matrices#^def-c5-3-1|QM Def. §C5.3.1]]) an imaginary angle turns $\cos$ and $\sin$ into $\cosh$ and $\sinh$, the rapidity's hyperbolic functions.
> - Used next: the spinor representations ([[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-9|Theorem §C5.2.9]]) and the field strength ([[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-8|Theorem §C5.3.8]]).

^der-cb-6-3

*Uses:* [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-1|Def. §CB.5.1]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]]

> [!theorem] Theorem §CB.6.4: The Euclidean 𝔰𝔬(4) Splits Already over ℝ
> In $\mathfrak{so}(4)$ (real antisymmetric $4\times4$ matrices, coordinates $x^0, \dots, x^3$) let $J_i$ be the physicists' generators of rotations of $x^1, x^2, x^3$ and $\tilde K_i$ those of rotations in the $(x^0, x^i)$ planes, with signs chosen so that
>
> $$
> [J_i, J_j] = i\varepsilon_{ijk}J_k, \qquad [J_i, \tilde K_j] = i\varepsilon_{ijk}\tilde K_k, \qquad [\tilde K_i, \tilde K_j] = +i\varepsilon_{ijk}J_k .
> $$
>
> Then $A_{\pm i} = \frac12(J_i \pm \tilde K_i)$, with **no** $i$, obey $[A_{\pm i}, A_{\pm j}] = i\varepsilon_{ijk}A_{\pm k}$ and $[A_{+i}, A_{-j}] = 0$, and $-iA_{\pm i} \in \mathfrak{so}(4)$. So $\mathfrak{so}(4) = \mathfrak b_+ \oplus \mathfrak b_-$ with real ideals $\mathfrak b_\pm = \operatorname{span}_{\mathbb R}\{-iA_{\pm i}\} \cong \mathfrak{su}(2)$; and $\mathfrak{so}(4)_{\mathbb C} = (\mathfrak b_+)_{\mathbb C} \oplus (\mathfrak b_-)_{\mathbb C} \cong \mathfrak{sl}(2, \mathbb C)\oplus\mathfrak{sl}(2, \mathbb C)$, with the conjugation of $\mathfrak{so}(4)_{\mathbb C}$ mapping each summand to itself.
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4.6 · Woit, §21.2 (the split $M = \frac12(L + K)$, $N = \frac12(L - K)$ of $\mathfrak{so}(4)$) · [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-5|QM Theorem §C8.1.5]] (the same split for the Coulomb problem) · the explicit generators written here*

^thm-cb-6-4

> [!proof]- Proof
> *Source: P. Woit, Quantum Theory, Groups and Representations, §21.2 "so(4) symmetry and the Coulomb potential": from $[L_j, L_k] = i\epsilon_{jkl}L_l$, $[L_j, K_k] = i\epsilon_{jkl}K_l$, $[K_j, K_k] = i\epsilon_{jkl}L_l$ "one has" the two commuting copies $M$, $N$ (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · the user's PHY 513 notes, Ch. 7 §7.4.6 ("That happens for $\mathfrak{so}(4)$, the Euclidean case, where the two copies are real"). The explicit choice of $J_i$, $\tilde K_i$ that realizes the hypothesis (Steps 1–3) is written here.*
>
> **Step 1** (a basis of $\mathfrak{so}(4)$). For $0 \le a, b \le 3$ let $E_{ab} = e_ae_b^{\mathsf T} - e_be_a^{\mathsf T}$, real antisymmetric; $\{E_{ab}\}_{a<b}$ is a basis of $\mathfrak{so}(4)$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]). Multiplying out with $e_b^{\mathsf T}e_c = \delta_{bc}$ (all four products in each of $E_{ab}E_{cd}$ and $E_{cd}E_{ab}$) gives
>
> $$
> [E_{ab}, E_{cd}] = \delta_{bc}E_{ad} - \delta_{ac}E_{bd} - \delta_{bd}E_{ac} + \delta_{ad}E_{bc} .
> $$
>
> **Step 2** (the generators). Put $J_1 = -iE_{23}$, $J_2 = -iE_{31}$, $J_3 = -iE_{12}$ (i.e. $J_i = -\frac i2\varepsilon_{ijk}E_{jk}$; then $-iJ_3 = -E_{12}$ is the generator $M^{12}$ of the active rotation of $(x^1, x^2)$, [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-5|Theorem §CB.5.5]], so on $x^1, x^2, x^3$ these are the rotation generators $(J^k)_{lm} = -i\varepsilon^{klm}$ of [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]]) and $\tilde K_i = -iE_{0i}$. Then by Step 1:
> - $[J_1, J_2] = (-i)^2[E_{23}, E_{31}] = -E_{21} = E_{12} = iJ_3$;
> - $[\tilde K_1, \tilde K_2] = (-i)^2[E_{01}, E_{02}] = -(-E_{12}) = E_{12} = iJ_3$;
> - $[J_1, \tilde K_2] = -[E_{23}, E_{02}] = -(-E_{03}) = E_{03} = i\tilde K_3$; $[J_2, \tilde K_1] = -[E_{31}, E_{01}] = -E_{03} = -i\tilde K_3$; $[J_1, \tilde K_1] = -[E_{23}, E_{01}] = 0$.
>
> **Step 3** (all index pairs). The cyclic relabelling $\pi$: $0 \mapsto 0$, $1 \mapsto 2$, $2 \mapsto 3$, $3 \mapsto 1$ is realized by the orthogonal permutation matrix $Pe_a = e_{\pi(a)}$, and $PE_{ab}P^{-1} = Pe_ae_b^{\mathsf T}P^{\mathsf T} - \cdots = E_{\pi(a)\pi(b)}$. So $X \mapsto PXP^{-1}$ (a Lie algebra automorphism, [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], 4) sends $J_1 \mapsto J_2 \mapsto J_3 \mapsto J_1$ and $\tilde K_1 \mapsto \tilde K_2 \mapsto \tilde K_3 \mapsto \tilde K_1$, while $\varepsilon_{ijk}$ is invariant under cyclic relabelling. Applying it once and twice to the identities of Step 2, and using antisymmetry of the bracket for $[J_j, J_i]$, $[\tilde K_j, \tilde K_i]$, gives for all $i, j$
>
> $$
> [J_i, J_j] = i\varepsilon_{ijk}J_k, \qquad [J_i, \tilde K_j] = i\varepsilon_{ijk}\tilde K_k, \qquad [\tilde K_i, \tilde K_j] = +i\varepsilon_{ijk}J_k ,
> $$
>
> the hypothesis of the theorem. The sign of the last bracket differs from the Lorentz case ($-i\varepsilon_{ijk}J_k$, [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]]) because $(E_{0i})^2$ is negative on its plane, $(M^{0i})^2$ positive ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-5|Theorem §CB.5.5]]).
>
> **Step 4** (the split with no $i$; Woit). With $A_{\pm i} = \frac12(J_i \pm \tilde K_i)$ and $[\tilde K_i, J_j] = -[J_j, \tilde K_i] = i\varepsilon_{ijk}\tilde K_k$:
>
> $$
> [A_{\pm i}, A_{\pm j}] = \tfrac14\bigl(i\varepsilon_{ijk}J_k \pm i\varepsilon_{ijk}\tilde K_k \pm i\varepsilon_{ijk}\tilde K_k + i\varepsilon_{ijk}J_k\bigr) = i\varepsilon_{ijk}A_{\pm k},
> $$
>
> $$
> [A_{+i}, A_{-j}] = \tfrac14\bigl(i\varepsilon_{ijk}J_k - i\varepsilon_{ijk}\tilde K_k + i\varepsilon_{ijk}\tilde K_k - i\varepsilon_{ijk}J_k\bigr) = 0 .
> $$
>
> **Step 5** (real ideals). $-iA_{\pm i} = \frac12(-iJ_i \mp i\tilde K_i) = \frac12\bigl(-\tfrac12\varepsilon_{ijk}E_{jk} \mp E_{0i}\bigr)$ is a real antisymmetric matrix, so $-iA_{\pm i} \in \mathfrak{so}(4)$. By Step 4, $[-iA_{\pm i}, -iA_{\pm j}] = -[A_{\pm i}, A_{\pm j}] = \varepsilon_{ijk}(-iA_{\pm k})$ and $[-iA_{+i}, -iA_{-j}] = 0$: $\mathfrak b_\pm = \operatorname{span}_{\mathbb R}\{-iA_{\pm i}\}$ are commuting subalgebras with the structure constants $\varepsilon_{ijk}$ of $\mathfrak{su}(2)$ in the basis $-i\tau^k$ (Theorem §CB.2.4), so $\mathfrak b_\pm \cong \mathfrak{su}(2)$. Since $J_i = A_{+i} + A_{-i}$ and $\tilde K_i = A_{+i} - A_{-i}$, the six $-iA_{\pm i}$ span the six $-iJ_i$, $-i\tilde K_i$, i.e. all of $\mathfrak{so}(4)$; six vectors spanning a six-dimensional space are a basis, so $\mathfrak{so}(4) = \mathfrak b_+ \oplus \mathfrak b_-$, and each $\mathfrak b_\pm$ is an ideal ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-12|Def. §CB.4.12]]).
>
> **Step 6** (complexification and conjugation). Complex combinations of the basis of Step 5 give $\mathfrak{so}(4)_{\mathbb C} = (\mathfrak b_+)_{\mathbb C}\oplus(\mathfrak b_-)_{\mathbb C}$, and $(\mathfrak b_\pm)_{\mathbb C} \cong \mathfrak{su}(2)_{\mathbb C} \cong \mathfrak{sl}(2, \mathbb C)$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]]). The conjugation fixes $\mathfrak b_\pm \subset \mathfrak{so}(4)$ and, being conjugate-linear, maps $(\mathfrak b_\pm)_{\mathbb C} = \mathfrak b_\pm + i\mathfrak b_\pm$ to itself.
>
> **What the proof shows.**
> - ⚑ By-product: one sign, $[\tilde K_i, \tilde K_j] = +i\varepsilon_{ijk}J_k$ versus $-i\varepsilon_{ijk}J_k$ for boosts, decides whether the split is real (here) or needs complexification (Theorem §CB.6.1).
> - The real split is why $SU(2)\times SU(2)$ covers $SO(4)$ and why the hydrogen spectrum is organized by two angular momenta ([[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-5|QM Theorem §C8.1.5]]; Woit §21.2).

^pf-cb-6-4

*Uses:* [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-11|Def. §CB.4.11]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-12|Def. §CB.4.12]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-5|Theorem §CB.4.5]]

> [!theorem] Theorem §CB.6.5: 𝔰𝔬(1,3) and 𝔰𝔬(4) Are Two Real Forms of One Complex Algebra
> 1. $J_{\pm i} \mapsto A_{\pm i}$ extends to an isomorphism of complex Lie algebras $\mathfrak{so}(1,3)_{\mathbb C} \cong \mathfrak{so}(4)_{\mathbb C} \cong \mathfrak{sl}(2, \mathbb C)\oplus\mathfrak{sl}(2, \mathbb C)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]]); under it $\mathfrak{so}(1,3)$ and $\mathfrak{so}(4)$ are real forms ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-14|Def. §CB.4.14]]) of the same complex algebra.
> 2. Their conjugations differ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-15|Theorem §CB.4.15]]): that of $\mathfrak{so}(4)$ maps each $\mathfrak{sl}(2, \mathbb C)$ summand to itself, that of $\mathfrak{so}(1,3)$ exchanges the two.
> 3. $\mathfrak{so}(1,3)$ is simple as a real Lie algebra ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-13|Def. §CB.4.13]]). In particular $\mathfrak{so}(1,3) \not\cong \mathfrak{su}(2)\oplus\mathfrak{su}(2) \cong \mathfrak{so}(4)$: the real Lorentz algebra is **not** two copies of the rotation algebra; only its complexification is two copies of the complexified rotation algebra $\mathfrak{sl}(2, \mathbb C)$.
>
> *Source: the user's PHY 513 notes, Ch. 7 §§7.4.1, 7.4.6 ("The accurate statement is that the algebra … decomposes") · Woit, §§21.2, 40.2 · Etingof, Lie Groups and Lie Algebras, §9.4, Remark 17.3 · the user's Lorentz-representation review (2026-10-14), §3 (Caution "SL(2,ℂ) is not SU(2) × SU(2)": the two real forms of one complex algebra) · written here (the proof)*

^thm-cb-6-5

> [!proof]- Proof
> *Written here (route: an ideal of $\mathfrak{so}(1,3)$ complexifies to a $c$-stable ideal of $\mathfrak a_+\oplus\mathfrak a_-$). Context: P. Etingof, Lie Groups and Lie Algebras (MIT 18.755), §9.4 (real forms as fixed sets of antilinear involutions) and Remark 17.3 ("if $\mathfrak g$ is a simple complex Lie algebra regarded as a real Lie algebra then $\mathfrak g_{\mathbb C} \cong \mathfrak g\oplus\mathfrak g$ is semisimple but not simple") (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf); P. Woit, §40.2 and §21.2 for the two splits. No source found with this proof for $\mathfrak{so}(1,3)$ itself.*
>
> **Step 1** (part 1). $\{J_{\pm i}\}$ and $\{A_{\pm i}\}$ are complex bases of $\mathfrak{so}(1,3)_{\mathbb C}$ and $\mathfrak{so}(4)_{\mathbb C}$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]], 1; Step 5 of the proof of [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]]) with identical brackets: $[X_{\pm i}, X_{\pm j}] = i\varepsilon_{ijk}X_{\pm k}$, $[X_{+i}, X_{-j}] = 0$ for $X = J$ and for $X = A$. So the complex-linear bijection $\alpha : J_{\pm i} \mapsto A_{\pm i}$ preserves brackets on a basis, hence everywhere. Each of $\mathfrak{so}(1,3)$, $\mathfrak{so}(4)$ is a real form of its own complexification (the fixed set of $c$, [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-4|Theorem §CB.4.4]]), and $\alpha^{-1}(\mathfrak{so}(4))$ is a real form of $\mathfrak{so}(1,3)_{\mathbb C}$ isomorphic to $\mathfrak{so}(4)$; with Theorem §CB.6.1, 2, both are real forms of $\mathfrak{sl}(2, \mathbb C)\oplus\mathfrak{sl}(2, \mathbb C)$.
>
> **Step 2** (part 2). Transported by $\alpha$, the conjugation of $\mathfrak{so}(4)_{\mathbb C}$ becomes $\sigma' = \alpha^{-1}c_{(4)}\alpha$, which maps each $\mathfrak a_\pm = \alpha^{-1}((\mathfrak b_\pm)_{\mathbb C})$ to itself (Theorem §CB.6.4, Step 6 of its proof), while the conjugation $c$ of $\mathfrak{so}(1,3)_{\mathbb C}$ exchanges $\mathfrak a_+$ and $\mathfrak a_-$ (Theorem §CB.6.1, 3). The two conjugations differ, as they must for non-isomorphic real forms ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-15|Theorem §CB.4.15]]); that the real forms are indeed non-isomorphic is Step 6.
>
> **Step 3** ($\mathfrak{sl}(2, \mathbb C)$ is simple). Basis $H = \operatorname{diag}(1, -1)$, $E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $F = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$; multiplying out, $[H, E] = 2E$, $[H, F] = -2F$, $[E, F] = H$. Let $I \ne 0$ be an ideal and $X = aE + bH + cF \in I$, $X \ne 0$. Then $[E, X] = b[E, H] + c[E, F] = -2bE + cH \in I$ and $[E, [E, X]] = c[E, H] = -2cE \in I$. If $c \ne 0$, $E \in I$. If $c = 0$, $b \ne 0$: $[E, X] = -2bE$, so $E \in I$. If $b = c = 0$: $X = aE$, $a \ne 0$, so $E \in I$. In every case $E \in I$, then $H = [E, F] \in I$ and $F = -\frac12[H, F] \in I$: $I = \mathfrak{sl}(2, \mathbb C)$. It is not abelian, so it is simple ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-13|Def. §CB.4.13]]).
>
> **Step 4** (the ideals of $\mathfrak a_+\oplus\mathfrak a_-$). Let $I$ be an ideal of $\mathfrak a_+\oplus\mathfrak a_-$ (each $\mathfrak a_\pm \cong \mathfrak{sl}(2, \mathbb C)$, simple by Step 3, hence with trivial centre, since the centre is an ideal $\ne \mathfrak a_\pm$). If some $(x_+, x_-) \in I$ has $x_+ \ne 0$, pick $y \in \mathfrak a_+$ with $[y, x_+] \ne 0$; then $[(y, 0), (x_+, x_-)] = ([y, x_+], 0) \in I \cap \mathfrak a_+$, a nonzero ideal of $\mathfrak a_+$ (brackets with $\mathfrak a_-$ vanish), so $\mathfrak a_+ \subset I$. Likewise for the minus component. Hence $I \in \{0, \mathfrak a_+, \mathfrak a_-, \mathfrak a_+\oplus\mathfrak a_-\}$.
>
> **Step 5** (part 3: $\mathfrak{so}(1,3)$ is simple). Let $\mathfrak i$ be an ideal of $\mathfrak{so}(1,3)$ and $\mathfrak i_{\mathbb C} = \mathfrak i + i\mathfrak i \subset \mathfrak{so}(1,3)_{\mathbb C}$. It is a complex ideal: for $X, Y \in \mathfrak{so}(1,3)$, $A, B \in \mathfrak i$, $[X + iY, A + iB] = ([X, A] - [Y, B]) + i([X, B] + [Y, A]) \in \mathfrak i + i\mathfrak i$. It is $c$-stable: $c(A + iB) = A - iB$. By Step 4 it is $0$, $\mathfrak a_+$, $\mathfrak a_-$ or everything, and $c(\mathfrak a_\pm) = \mathfrak a_\mp \ne \mathfrak a_\pm$ excludes the middle two. Since $\mathfrak i = \mathfrak i_{\mathbb C} \cap \mathfrak{so}(1,3)$ (the $c$-fixed part of $A + iB$ is $A$), $\mathfrak i = 0$ or $\mathfrak i = \mathfrak{so}(1,3)$. And $\mathfrak{so}(1,3)$ is not abelian ($[-iJ_1, -iJ_2] = -iJ_3 \ne 0$). So it is simple.
>
> **Step 6** (not two rotation algebras). $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$ has the ideal $\mathfrak{su}(2)\oplus0$, neither $0$ nor everything, so it is not simple, and by Step 5 it is not isomorphic to $\mathfrak{so}(1,3)$. By Theorem §CB.6.4 it is isomorphic to $\mathfrak{so}(4)$.
>
> **What the proof shows.**
> - ⚑ By-product: "the Lorentz algebra is two copies of the rotation algebra" is true only after complexification; the real algebra is simple, and the two copies are glued by the conjugation → [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^cau-cb-6-1|Caution: The split J± is not a split of the Lorentz group into two rotation groups]].
> - Simplicity of $\mathfrak{so}(1,3)$ is the hypothesis of Theorem §CB.7.22 (no finite-dimensional unitary representations).

^pf-cb-6-5

*Uses:* [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-13|Def. §CB.4.13]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-4|Theorem §CB.4.4]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-15|Theorem §CB.4.15]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]]

The course's remark on what the split does and does not mean (PHY 513 Lecture 7; the user's PHY 513 notes, Ch. 7 §7.4.6; see also [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-1|§C5.2, Caution: The algebra decomposes; it is not "reducible"]]):

> [!caution] Caution: The split J± is not a split of the Lorentz group into two rotation groups
> It is not a split of the Lorentz group into two independent rotation groups. For the Euclidean $\mathfrak{so}(4)$ the two copies are real ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]]) and the group is (up to a sign) $SU(2)\times SU(2)$; here the copies need $i$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-1|Theorem §CB.6.1]]), the two angles are tied by complex conjugation ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-3|Theorem §CB.6.3]]), and the group is $SL(2, \mathbb C)$ (proved in §CB.17: [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-9|Theorem §CB.17.9]]). "Two copies of the rotation algebra" is true only after complexification ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]]).
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4.6 ("What the split does and does not mean")*

^cau-cb-6-1

> [!remark] Remark: What the split does and does not mean
> What the split is not: [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^cau-cb-6-1|Caution: The split J± is not a split of the Lorentz group into two rotation groups]]. In a finite-dimensional representation $\mathbf J_\pm$ can be chosen Hermitian, honest spin matrices, and boosts are real exponentials of them. In a unitary representation on a Hilbert space the opposite holds: $\mathbf J$ and $\mathbf K$ are both Hermitian, so $\mathbf J_+^\dagger = \mathbf J_-$, Hermitian conjugation exchanges the copies, and no finite spin labels either of them. That is why particle states are classified differently, by the little groups of Wigner ([[§C5.6 Particle States and the Little Group#^def-c5-6-2|Def. §C5.6.2]], [[§C5.6 Particle States and the Little Group#^thm-c5-6-5|Theorem §C5.6.5]]).
>
> *Source: the user's PHY 513 notes, Ch. 7 §7.4.6 ("What the split does and does not mean")*

^rem-cb-6-1

> [!theorem] Theorem §CB.6.6: Two Real Forms of 𝔰𝔩(2,ℂ)
> $\mathfrak{su}(2)$ and $\mathfrak{sl}(2, \mathbb R)$ are real forms of $\mathfrak{sl}(2, \mathbb C)$, with conjugations $X \mapsto -X^\dagger$ and $X \mapsto \bar X$. They are not isomorphic: $\mathfrak{su}(2)$ has no element $X \ne 0$ for which $\mathrm{ad}_X$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-16|Def. §CB.3.16]]) has a nonzero real eigenvalue, while $H = \operatorname{diag}(1, -1) \in \mathfrak{sl}(2, \mathbb R)$ has $\mathrm{ad}_H$-eigenvalues $0, \pm2$. Moreover $\mathfrak{sl}(2, \mathbb R) \cong \mathfrak{so}(1,2)$ and $\mathfrak{su}(2) \cong \mathfrak{so}(3)$.
>
> *Source: Etingof, Lie Groups and Lie Algebras (MIT 18.755), §9.4 (the same argument for $\mathfrak u(n) \not\cong \mathfrak{gl}(n, \mathbb R)$, via $\mathrm{ad}$) · Hall, An Elementary Introduction to Groups and Representations, Ch. 3 §9 (real forms, Exercise 11) · written here (the details)*

^thm-cb-6-6

> [!proof]- Proof
> *Source: P. Etingof, Lie Groups and Lie Algebras, MIT 18.755 notes, §9.4: "$\mathfrak u(n) \not\cong \mathfrak{gl}_n(\mathbb R)$, since in the first algebra any element $x$ with nilpotent $\mathrm{ad}\,x$ must be zero, while in the second one it does not have to" (https://ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf); Steps 2–3 run this argument with real eigenvalues of $\mathrm{ad}$ in place of nilpotency. The conjugations and the isomorphism with $\mathfrak{so}(1,2)$ are written here.*
>
> **Step 1** (the two conjugations). On $\mathfrak{sl}(2, \mathbb C)$ put $\sigma_1(X) = -X^\dagger$ and $\sigma_2(X) = \bar X$. Both map traceless matrices to traceless ones ($\operatorname{tr}X^\dagger = \operatorname{tr}\bar X = \overline{\operatorname{tr}X}$), are conjugate-linear and square to $\mathbb 1$. Brackets: $[\sigma_1X, \sigma_1Y] = X^\dagger Y^\dagger - Y^\dagger X^\dagger = (YX - XY)^\dagger = -[X, Y]^\dagger = \sigma_1[X, Y]$, and $\overline{XY - YX} = \bar X\bar Y - \bar Y\bar X$. Fixed sets: $-X^\dagger = X$ with $\operatorname{tr}X = 0$ is $\mathfrak{su}(2)$; $\bar X = X$ with $\operatorname{tr}X = 0$ is $\mathfrak{sl}(2, \mathbb R)$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]). By [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-15|Theorem §CB.4.15]] both are real forms of $\mathfrak{sl}(2, \mathbb C)$.
>
> **Step 2** (in $\mathfrak{su}(2)$, $\mathrm{ad}$ has no nonzero real eigenvalue). On $\mathfrak{su}(2)$ let $B(X, Y) = -\operatorname{tr}(XY)$. It is real: $\overline{\operatorname{tr}(XY)} = \operatorname{tr}((XY)^\dagger) = \operatorname{tr}(Y^\dagger X^\dagger) = \operatorname{tr}(YX) = \operatorname{tr}(XY)$ for anti-Hermitian $X$, $Y$. It is positive definite: $B(X, X) = -\operatorname{tr}(X^2) = \operatorname{tr}(X^\dagger X) = \sum_{ij}|X_{ij}|^2$. It is invariant: $B([Z, X], Y) + B(X, [Z, Y]) = -\operatorname{tr}(ZXY - XZY + XZY - XYZ) = -\operatorname{tr}(ZXY) + \operatorname{tr}(XYZ) = 0$ by cyclicity of the trace. So for $Z \in \mathfrak{su}(2)$, if $\mathrm{ad}_ZX = \lambda X$ with $\lambda \in \mathbb R$, $X \ne 0$ in $\mathfrak{su}(2)$:
>
> $$
> \lambda B(X, X) = B([Z, X], X) = -B(X, [Z, X]) = -\lambda B(X, X) \quad\Longrightarrow\quad \lambda = 0 .
> $$
>
> **Step 3** (in $\mathfrak{sl}(2, \mathbb R)$ it has). With $E$, $F$ as in Step 3 of the proof of [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]] (real matrices), $\mathrm{ad}_HE = 2E$, $\mathrm{ad}_HF = -2F$, $\mathrm{ad}_HH = 0$: eigenvalues $0, \pm2$. A Lie algebra isomorphism $f : \mathfrak{sl}(2, \mathbb R) \to \mathfrak{su}(2)$ would satisfy $\mathrm{ad}_{f(H)}f(E) = f([H, E]) = 2f(E)$ with $f(E) \ne 0$, contradicting Step 2. So $\mathfrak{su}(2) \not\cong \mathfrak{sl}(2, \mathbb R)$.
>
> **Step 4** ($\mathfrak{sl}(2, \mathbb R) \cong \mathfrak{so}(1,2)$). In $\mathfrak{so}(1,2)$, with the metric $g = \operatorname{diag}(1, -1, -1)$, the generators of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]] (same formula, three dimensions) are $M^{01} = e_0e_1^{\mathsf T} + e_1e_0^{\mathsf T}$, $M^{02} = e_0e_2^{\mathsf T} + e_2e_0^{\mathsf T}$, $M^{12} = e_2e_1^{\mathsf T} - e_1e_2^{\mathsf T}$, and multiplying out (with $e_a^{\mathsf T}e_b = \delta_{ab}$)
>
> $$
> [M^{01}, M^{02}] = -M^{12}, \qquad [M^{12}, M^{01}] = M^{02}, \qquad [M^{12}, M^{02}] = -M^{01} .
> $$
>
> In $\mathfrak{sl}(2, \mathbb R)$ put $B_1 = \frac12H$, $B_2 = \frac12(E + F)$, $R = \frac12(F - E)$. With $[H, E] = 2E$, $[H, F] = -2F$, $[E, F] = H$: $[B_1, B_2] = \frac14(2E - 2F) = -R$; $[R, B_1] = \frac14([F, H] - [E, H]) = \frac14(2F + 2E) = B_2$; $[R, B_2] = \frac14([F, E] - [E, F]) = -\frac12H = -B_1$. The linear bijection $B_1 \mapsto M^{01}$, $B_2 \mapsto M^{02}$, $R \mapsto M^{12}$ matches all brackets on a basis: an isomorphism.
>
> **Step 5** ($\mathfrak{su}(2) \cong \mathfrak{so}(3)$). This is [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]].
>
> **What the proof shows.**
> - Compactness is visible in the algebra: an invariant positive-definite form (Step 2) forbids real $\mathrm{ad}$-eigenvalues; a "boost" ($H$, or $M^{01}$) has them. The same test shows $\mathfrak{so}(1,3)$ has no invariant inner product → Theorem §CB.7.22.
> - ⚑ By-product: one complex algebra $\mathfrak{sl}(2, \mathbb C)$, two real forms: rotations of $\mathbb R^3$ and Lorentz transformations of $\mathbb R^{1,2}$.

^pf-cb-6-6

*Uses:* [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-15|Theorem §CB.4.15]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]] (Step 3 of its proof), [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]]

## 𝔰𝔩(2,ℂ) as a real Lie algebra

> [!definition] Definition §CB.6.7: Underlying Real Lie Algebra
> The **underlying real Lie algebra** (realification) $\mathfrak h_{\mathbb R}$ of a complex Lie algebra $\mathfrak h$ is $\mathfrak h$ with scalars restricted to $\mathbb R$; $\dim_{\mathbb R}\mathfrak h_{\mathbb R} = 2\dim_{\mathbb C}\mathfrak h$. The Lie algebra of the matrix Lie group $SL(2, \mathbb C)$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-2|Def. §CB.1.2]]) is $\mathfrak{sl}(2, \mathbb C)_{\mathbb R}$, of real dimension $6$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]).
>
> *Source: written here*

^def-cb-6-7

> [!theorem] Theorem §CB.6.8: The Real Lie Algebra of SL(2,ℂ) Is the Lorentz Algebra
> The real-linear map $\varphi : \mathfrak{sl}(2, \mathbb C)_{\mathbb R} \to \mathfrak{so}(1,3)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^def-cb-6-7|Def. §CB.6.7]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]) defined on a real basis by
>
> $$
> \varphi\bigl(-\tfrac i2\sigma^k\bigr) = -iJ_k, \qquad \varphi\bigl(-\tfrac12\sigma^k\bigr) = -iK_k \qquad (k = 1, 2, 3),
> $$
>
> with the Pauli matrices of [[§CB.0 Linear Algebra in Components꞉ Bases, Changes of Basis, Duals and Tensors#^def-cb-0-20|Def. §CB.0.20]] and the rotation and boost generators of the vector representation ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]), is an isomorphism of real Lie algebras, $\mathfrak{sl}(2, \mathbb C)_{\mathbb R} \cong \mathfrak{so}(1,3)$.
>
> *Source: Yu, Exercise 3.7 · the user's PHY 513 notes, Ch. 8 §8.2 · the bracket comparison written here (that the differential of the covering $\pi : SL(2, \mathbb C) \to SO^+(1,3)$ is this $\varphi$ is [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-10|Theorem §CB.17.10]], later)*

^thm-cb-6-8

> [!proof]- Proof
> *Written here: the structure constants of the two bases are compared directly, bracket by bracket.*
>
> **Step 1** (real bases). $\mathfrak{sl}(2, \mathbb C)_{\mathbb R}$ consists of the traceless complex $2\times2$ matrices ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]]). By [[§CB.0 Linear Algebra in Components꞉ Bases, Changes of Basis, Duals and Tensors#^thm-cb-0-22|Theorem §CB.0.22]], 4, every complex $2\times2$ matrix is $a_0\mathbb 1 + \mathbf a\cdot\boldsymbol\sigma$ uniquely, with trace $2a_0$; so $\sigma^1, \sigma^2, \sigma^3$ are a complex basis of the traceless ones, and the six matrices $-\frac i2\sigma^k$, $-\frac12\sigma^k$ are a real basis. The six matrices $-iJ_k = M^{ij}$ ($ijk$ cyclic) and $-iK_k = M^{0k}$ are a real basis of $\mathfrak{so}(1,3)$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-3|Theorem §CB.5.3]], 1). So $\varphi$ is a real-linear bijection.
>
> **Step 2** (brackets in $\mathfrak{sl}(2, \mathbb C)$). With $[\sigma^j, \sigma^k] = 2i\varepsilon^{jkl}\sigma^l$ (Theorem §CB.0.22, 2):
>
> $$
> \bigl[-\tfrac i2\sigma^j, -\tfrac i2\sigma^k\bigr] = -\tfrac14\cdot2i\varepsilon^{jkl}\sigma^l = \varepsilon^{jkl}\bigl(-\tfrac i2\sigma^l\bigr), \qquad
> \bigl[-\tfrac i2\sigma^j, -\tfrac12\sigma^k\bigr] = \tfrac i4\cdot2i\varepsilon^{jkl}\sigma^l = \varepsilon^{jkl}\bigl(-\tfrac12\sigma^l\bigr),
> $$
>
> $$
> \bigl[-\tfrac12\sigma^j, -\tfrac12\sigma^k\bigr] = \tfrac14\cdot2i\varepsilon^{jkl}\sigma^l = -\varepsilon^{jkl}\bigl(-\tfrac i2\sigma^l\bigr) .
> $$
>
> **Step 3** (brackets in $\mathfrak{so}(1,3)$). With $[J_j, J_k] = i\varepsilon_{jkl}J_l$, $[J_j, K_k] = i\varepsilon_{jkl}K_l$, $[K_j, K_k] = -i\varepsilon_{jkl}J_l$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]]):
>
> $$
> [-iJ_j, -iJ_k] = -[J_j, J_k] = \varepsilon_{jkl}(-iJ_l), \qquad [-iJ_j, -iK_k] = -[J_j, K_k] = \varepsilon_{jkl}(-iK_l), \qquad [-iK_j, -iK_k] = -[K_j, K_k] = -\varepsilon_{jkl}(-iJ_l) .
> $$
>
> **Step 4** (isomorphism). The three tables of Steps 2–3 coincide under $-\frac i2\sigma^k \leftrightarrow -iJ_k$, $-\frac12\sigma^k \leftrightarrow -iK_k$, so $\varphi$ preserves the bracket on pairs of basis elements, hence by bilinearity on all pairs. A bijective real-linear map preserving brackets is an isomorphism of real Lie algebras ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-2|Def. §CB.3.2]]).
>
> **What the proof shows**
> - Nothing about the groups $SL(2, \mathbb C)$ and $SO^+(1,3)$ is used: the isomorphism is a fact about two six-dimensional real Lie algebras, available before the covering map is constructed. That it is the differential of the covering is [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-10|Theorem §CB.17.10]].
> - ⚑ By-product: in $\mathfrak{sl}(2, \mathbb C)$ a boost generator is a complex multiple of a rotation generator, $-\frac12\sigma^k = -i\bigl(-\frac i2\sigma^k\bigr)$, so $\varphi$ carries multiplication by $i$ to a complex structure on $\mathfrak{so}(1,3)$ → Theorem §CB.17.1.

^pf-cb-6-8

*Uses:* [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^def-cb-6-7|Def. §CB.6.7]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-17|Theorem §CB.1.17]], [[§CB.0 Linear Algebra in Components꞉ Bases, Changes of Basis, Duals and Tensors#^thm-cb-0-22|Theorem §CB.0.22]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-3|Theorem §CB.5.3]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-2|Def. §CB.3.2]]

> [!theorem] Theorem §CB.6.9: Real Forms Have the Same Representations
> If $\mathfrak g_1$ and $\mathfrak g_2$ are real forms of the same complex Lie algebra $\mathfrak h$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-14|Def. §CB.4.14]]), then restriction and complex-linear extension ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]]) give bijections between the representations of $\mathfrak g_1$ on complex spaces, the complex-linear representations of $\mathfrak h$, and the representations of $\mathfrak g_2$ on complex spaces, preserving invariant subspaces, irreducibility, direct sums and intertwiners. Example: the finite-dimensional complex representations of $\mathfrak{so}(1,3)$, $\mathfrak{so}(4)$, $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$ and $\mathfrak{sl}(2, \mathbb C)_{\mathbb R}$ correspond to one another (Theorems §CB.6.5, §CB.6.8).
>
> *Source: Hall, An Elementary Introduction to Groups and Representations, Ch. 5 §1, Prop. 5.5 (each correspondence) · Woit, §5.5 · written here (the composition)*

^thm-cb-6-9

> [!proof]- Proof
> *Written here as a composition of two instances of [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]] (B. C. Hall, An Elementary Introduction to Groups and Representations, Prop. 5.5, https://arxiv.org/abs/math-ph/0005032; P. Woit, §5.5, whose example is exactly this use: representations of $\mathfrak{su}(2)$ through $\mathfrak{sl}(2, \mathbb C)$).*
>
> **Step 1** (from $\mathfrak g_1$ to $\mathfrak h$). $\mathfrak g_1$ is a real form of $\mathfrak h$, so $X + iY \mapsto X + iY$ is an isomorphism $(\mathfrak g_1)_{\mathbb C} \cong \mathfrak h$ ([[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-14|Def. §CB.4.14]]). Composing with it, Theorem §CB.4.10 says: a representation $d$ of $\mathfrak g_1$ on a complex space $W$ extends uniquely to the complex-linear representation $\tilde d(X + iY) = d(X) + i\,d(Y)$ of $\mathfrak h$ ($X, Y \in \mathfrak g_1$), and every complex-linear representation of $\mathfrak h$ arises so, by restriction to $\mathfrak g_1 \subset \mathfrak h$.
>
> **Step 2** (from $\mathfrak h$ to $\mathfrak g_2$). The same for $\mathfrak g_2$: restriction of complex-linear representations of $\mathfrak h$ to $\mathfrak g_2$ is a bijection onto the representations of $\mathfrak g_2$ on complex spaces, with inverse the complex-linear extension.
>
> **Step 3** (composition). $d \mapsto \tilde d|_{\mathfrak g_2}$ is a bijection from representations of $\mathfrak g_1$ to representations of $\mathfrak g_2$ on the same space $W$, inverse to the analogous map in the other direction. Invariant subspaces, irreducibility, direct sums and intertwiners are preserved at each of the two steps (Theorem §CB.4.10, 2), hence by the composition.
>
> **Step 4** (the example). $\mathfrak{so}(1,3)$ and $\mathfrak{so}(4)$ are real forms of one complex algebra ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], 1). A Lie algebra isomorphism $f : \mathfrak g \to \mathfrak g'$ turns representations of $\mathfrak g'$ into those of $\mathfrak g$ by $d' \mapsto d'\circ f$, bijectively and preserving all four structures; apply it to $\mathfrak{so}(4) \cong \mathfrak{su}(2)\oplus\mathfrak{su}(2)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]]) and $\mathfrak{sl}(2, \mathbb C)_{\mathbb R} \cong \mathfrak{so}(1,3)$ ([[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]]).
>
> **What the proof shows.**
> - Only the complex-linear algebra structure is transported; unitarity and integrability to a group are not (Remark below; [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]] uses this theorem together with the compact group to recover complete reducibility).
> - ⚑ By-product: the finite-dimensional representations of the Lorentz algebra are classified by those of $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$, i.e. by pairs of spins → [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]].

^pf-cb-6-9

*Uses:* [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^def-cb-4-14|Def. §CB.4.14]], [[§CB.4 Real Lie Algebras, the Physicists' i and Complexification#^thm-cb-4-10|Theorem §CB.4.10]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-4|Theorem §CB.6.4]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]]

> [!caution] Caution: Real forms share the representations of the algebra, not unitarity and not the group
> [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]] transports the algebra of the representations, not unitarity and not the group: a representation of $\mathfrak{so}(4)$ that is unitary for $SU(2)\times SU(2)$ becomes a representation of $\mathfrak{so}(1,3)$ whose boosts are not unitary (shown in §CB.18: [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-15|Theorem §CB.18.15]]). Complete reducibility does survive, which is Weyl's unitary trick: it needs the compact-group theorem of §CB.7, so it is stated there, after that theorem, and not here ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]]).
>
> *Source: written here (Hall, Ch. 5 §1, as cited in [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]], for the correspondence)*

^cau-cb-6-2

## Joint eigenvectors of J₊₃ and J₋₃: rotation and boost weights

The factorization of Theorem §CB.6.3, read on a single joint eigenvector of the two commuting third components: a rotation about the 3-axis sees the sum of the two eigenvalues, a boost along it the difference. In the representations $(j_+, j_-)$ the joint eigenvectors form a basis (used next in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)|§CB.18]]); the course's component form, with the four-vector's tables, is [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-12|Theorem §C5.2.12]] with [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^ex-c5-2-1|Example §C5.2.1]].

> [!theorem] Theorem §CB.6.10: Rotation and Boost Weights of a Joint Eigenvector
> Let $D$ be a representation of the Lorentz algebra ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-8|Def. §CB.5.8]]) on a finite-dimensional complex vector space $V$, with $\mathbf J_\pm = \frac12(\mathbf J \pm i\mathbf K)$ as in [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]], and let $v \ne 0$ satisfy $J_{+3}v = m_+v$ and $J_{-3}v = m_-v$. Then:
> 1. $J_3v = (m_+ + m_-)\,v$ and $K_3v = -i(m_+ - m_-)\,v$;
> 2. for the parameters $\boldsymbol\theta = \theta\hat{\mathbf e}_3$, $\boldsymbol\eta = \eta\hat{\mathbf e}_3$ (rotation by $\theta$ about the 3-axis and boost of rapidity $\eta$ along it, [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-5|Theorem §CB.5.5]]; they commute, $[J_3, K_3] = 0$),
>
> $$
> e^{-i\theta J_3 - i\eta K_3}\,v = e^{-i\theta(m_+ + m_-)}\,e^{-\eta(m_+ - m_-)}\,v .
> $$
>
> When the generators are those of a representation $D$ of the group ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-1|Def. §CB.5.1]]), the matrix on the left is $D(e^{\omega})$.
>
> The rotation multiplies $v$ by the phase of its **rotation weight** $m = m_+ + m_-$; the boost multiplies it by the positive number $e^{-\eta(m_+ - m_-)}$ of its **boost weight** $m_+ - m_-$.
>
> *Source: the user's Lorentz-representation review (2026-10-14), §5 (Principle "What the eigenvalues mean"; Derivation "The full transformation law: complex rotation angles") · the user's PHY 513 notes, Ch. 7 §7.4.2 (eq. (lorentzfactor), the factorization it rests on) · the proof written here*

^thm-cb-6-10

> [!proof]- Proof
> **1. The generators on v.** By [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]], $J_3 = J_{+3} + J_{-3}$ and $K_3 = -i(J_{+3} - J_{-3})$, so $J_3v = m_+v + m_-v = (m_+ + m_-)v$ and $K_3v = -i(m_+v - m_-v) = -i(m_+ - m_-)v$.
>
> **2. Rotation and boost about one axis commute.** $[J_3, K_3] = i\varepsilon_{33k}K_k = 0$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]]; $\varepsilon_{33k} = 0$), so by [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]], 3 (the argument is written out in step 3 of [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^der-cb-6-3|Derivation §CB.6.3]]) $e^{-i\theta J_3 - i\eta K_3} = e^{-i\theta J_3}e^{-i\eta K_3}$: the single exponential with these parameters is the rotation times the boost, in either order.
>
> **3. The exponent on v.** With step 1, $(-i\theta J_3 - i\eta K_3)v = \bigl(-i\theta(m_+ + m_-) + (-i)(-i)\eta(m_+ - m_-)\bigr)v = \bigl(-i\theta(m_+ + m_-) - \eta(m_+ - m_-)\bigr)v \equiv \lambda v$, using $(-i)(-i) = -1$.
>
> **4. The exponential on v.** If $Xv = \lambda v$ then $X^nv = \lambda^nv$ for every $n$, so summing the exponential series term by term, $e^Xv = \sum_n\frac{\lambda^n}{n!}v = e^\lambda v$. With $\lambda$ of step 3, $e^\lambda = e^{-i\theta(m_+ + m_-)}e^{-\eta(m_+ - m_-)}$.
>
> **5. The same from the factorization.** By [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-3|Theorem §CB.6.3]] (steps 2–3 of its derivation use only the commutation relations, so they hold for a representation of the algebra), $e^{-i\theta J_3 - i\eta K_3} = e^{-i(\theta - i\eta)J_{+3}}e^{-i(\theta + i\eta)J_{-3}}$; on $v$ the factors give $e^{-i(\theta - i\eta)m_+}e^{-i(\theta + i\eta)m_-} = e^{-i\theta m_+ - \eta m_+}\,e^{-i\theta m_- + \eta m_-}$, the same number: the joint eigenvector is "rotated" by the complex angle $\theta - i\eta$ in the $+$ copy and $\theta + i\eta$ in the $-$ copy.
>
> **What the proof shows**
> - A rotation about the axis gives a phase, $|e^{-i\theta m}| = 1$; a boost along it gives a real rescaling, $e^{-\eta(m_+ - m_-)} \ne 1$ unless $m_+ = m_-$. The eigenvalues of $K_3$ are imaginary, which is why no inner product makes the boosts unitary (used next in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)|§CB.18]], Theorem §CB.18.15, step 4).
> - Two representations with the same rotation weights can differ in their boost weights: the pairs $(m_+ + m_-,\ m_+ - m_-)$ carry more information than the rotation content (the course's example, the four-vector against $(1, 0)\oplus(0, 0)$: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-13|Theorem §C5.2.13]]).

^pf-cb-6-10

*Uses:* [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-3|Theorem §CB.6.3]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^der-cb-6-3|Derivation §CB.6.3]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-5|Theorem §CB.5.5]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-8|Def. §CB.5.8]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-1|Def. §CB.5.1]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]]

> [!remark]- Connections
> - The same algebra, $\mathfrak{so}(4) \cong \mathfrak{su}(2)\oplus\mathfrak{su}(2)$ over $\mathbb R$, is the hidden symmetry of the hydrogen atom ([[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-5|QM Theorem §C8.1.5]]): there the split needs no $i$ (Theorem §CB.6.4), for the Lorentz algebra it does (Theorem §CB.6.5).
> - **Used in**: Theorem §CB.6.1 — [[§C1.8 Relativistic Electrodynamics in Index Form|§C1.8]] (cited in [[§C1.8 Relativistic Electrodynamics in Index Form#^der-c1-8-4|Derivation §C1.8.4]]; Mathematical background), [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (cited in [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-3|Theorem §C5.2.3]], [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-1|§C5.2, Caution: The algebra decomposes; it is not "reducible"]]; Mathematical background), [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-2|Theorem §CB.6.2]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]], [[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^thm-cb-8-8|Theorem §CB.8.8]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-2|§CB.18, Caution: The objects called J, and what the labels refer to]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^def-cb-18-1|Def. §CB.18.1]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-7|Theorem §CB.18.7]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-10|Theorem §CB.18.10]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^rem-cb-18-3|§CB.18, Remark: What the labels (j₊, j₋) mean]]; Theorem §CB.6.2 — [[§C1.7 Infinitesimal Lorentz Transformations and Generators|§C1.7]] (cited in [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^rem-c1-7-3|§C1.7, Remark: Why generators]]; physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-3|Theorem §C5.2.3]]; Mathematical background), [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (restated in physics form as [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-3|Theorem §C5.2.3]]; Mathematical background), [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-3|Theorem §CB.6.3]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-10|Theorem §CB.6.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-13|Theorem §CB.7.13]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-15|Theorem §CB.7.15]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-2|§CB.18, Caution: The objects called J, and what the labels refer to]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-4|Theorem §CB.18.4]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-5|Theorem §CB.18.5]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-6|Theorem §CB.18.6]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^rem-cb-18-3|§CB.18, Remark: What the labels (j₊, j₋) mean]]; Theorem §CB.6.3 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (restated in physics form as [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-4|Theorem §C5.2.4]]; Mathematical background), [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-4|Theorem §C5.2.4]]; Mathematical background), [[§C7.4 SL(2,C) and the Group Action on Spinor Space|§C7.4]] (cited in [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^der-c7-4-2|Derivation §C7.4.2]]; physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-4|Theorem §C5.2.4]]; Mathematical background), [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-10|Theorem §CB.6.10]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-8|Theorem §CB.17.8]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-8|Theorem §CB.18.8]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-9|Theorem §CB.18.9]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]]; Theorem §CB.6.4 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (cited in [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-1|§C5.2, Caution: The algebra decomposes; it is not "reducible"]]; Mathematical background), [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-5|Theorem §CB.6.5]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-1|§CB.18, Caution: SL(2,ℂ) is not SU(2) × SU(2)]]; Theorem §CB.6.5 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (cited in [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^cau-c5-2-1|§C5.2, Caution: The algebra decomposes; it is not "reducible"]]; Mathematical background), [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-6|Theorem §CB.6.6]], [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^rem-cb-18-3|§CB.18, Remark: What the labels (j₊, j₋) mean]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-1|§CB.18, Caution: SL(2,ℂ) is not SU(2) × SU(2)]]; §CB.6, Remark: What the split does and does not mean — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (Mathematical background); Theorem §CB.6.6 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]]; Definition §CB.6.7 — [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-8|Theorem §CB.6.8]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-1|Theorem §CB.17.1]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-10|Theorem §CB.17.10]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-13|Theorem §CB.17.13]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-2|Theorem §CB.18.2]]; Theorem §CB.6.8 — [[§CB.6 The Lorentz Algebra꞉ the Split J±, Real Forms and 𝔰𝔩(2,ℂ) as a Real Lie Algebra#^thm-cb-6-9|Theorem §CB.6.9]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-10|Theorem §CB.17.10]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-13|Theorem §CB.17.13]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-2|Theorem §CB.18.2]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-10|Theorem §CB.18.10]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-1|§CB.18, Caution: SL(2,ℂ) is not SU(2) × SU(2)]]; Theorem §CB.6.9 — [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-21|Theorem §CB.7.21]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-1|§CB.18, Caution: SL(2,ℂ) is not SU(2) × SU(2)]]; Theorem §CB.6.10 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (restated in physics form as [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-12|Theorem §C5.2.12]]; Mathematical background), [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (cited in [[§C5.3 How Fields Transform under the Lorentz Group#^ex-c5-3-2|Example §C5.3.2]]; physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-12|Theorem §C5.2.12]]), [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^cau-cb-18-3|§CB.18, Caution: A sum is not a product: (½, 0) ⊕ (0, ½) and (½, ½) are both four-dimensional]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-17|Theorem §CB.18.17]].
