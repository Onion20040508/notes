---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CB
section: CB.15
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CB.14 Complex Clifford Algebras and Clifford Modules]] · ↑ [[· CB Lie Groups, Lie Algebras and Representations]] · [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half]] →

*Sources: PHY 513 TA (oral remark, Oct 2026) — the centrepiece, Theorem §CB.19.17 · E. Meinrenken, Clifford Algebras and Lie Groups, lecture notes, University of Toronto, Fall 2009, Ch. 1 §§4, 6 and Ch. 2 §4 (https://www.math.toronto.edu/mein/teaching/LieClifford/cl12.pdf; convention as here) · J. Figueroa-O'Farrill, Spin Geometry, lecture notes, Edinburgh 2010, version of 18 May 2017, Lecture 3 (https://empg.maths.ed.ac.uk/Activities/Spin/SpinNotes.pdf, read via the Internet Archive copy of 27 Sep 2024; convention $x^2 = -Q(x)$) · P. Woit, Quantum Theory, Groups and Representations, §6.2, §29.2 (https://www.math.columbia.edu/~woit/QM/qmbook.pdf) · A. Hatcher, Algebraic Topology, Thm. 4.41, Prop. 4.48 (https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) · H. Georgi, Lie Algebras in Particle Physics, 2nd ed., §8.12, Ch. 21–23 · D. Tong, Lectures on Quantum Field Theory, chapter "The Dirac Equation" (https://www.damtp.cam.ac.uk/user/tong/qft.html) · Peskin & Schroeder, §3.2 · the user's PHY 513 notes, Ch. 8 §8.1 · the rest written here.*

Where do spinors come from? The answer the TA gave, and the one this section states: inside the Clifford algebra of a quadratic space sits a group, $\mathrm{Spin}(V)$, made of products of an even number of unit vectors; it acts on $V$ by conjugation, and that action is a two-to-one cover of $SO(V)$. A Clifford module is therefore automatically a representation of $\mathrm{Spin}(V)$ — and these representations are exactly the spinor representations: they do not descend to $SO(V)$, and every representation that does not descend is found inside spinor ⊗ tensor. The section builds on the Clifford algebra and its modules ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules|§CB.12]]–[[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element|§CB.13]], [[§CB.14 Complex Clifford Algebras and Clifford Modules|§CB.14]]) and on coverings ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-20|Theorem §CB.3.20]], [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-10|Theorem §CB.11.10]]). The three-dimensional case is [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half|§CB.16]]; the Lorentz case, [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover|§CB.17]]–[[§CB.20 The Lorentz Case IV꞉ Charge Conjugation and the Real Structure|§CB.20]].

Throughout, $(V, q)$ is a nondegenerate real quadratic space of dimension $n$ ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-1|Def. §CB.12.1]]), $\mathrm{Cl} = \mathrm{Cl}(V, q)$ in the convention $vv = +q(v)$ ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^cau-cb-12-1|Caution: Two sign conventions for the Clifford relation]]), $O(V)$ and $SO(V)$ are the linear maps preserving $q$ (with determinant $1$), and $SO(V)_0$ is the identity component ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-4|Def. §CB.3.4]]); for $\mathbb R^{1,3}$, $SO(V)_0 = SO^+(1,3)$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-13|Theorem §CB.3.13]]).

## Units, the twisted adjoint action and reflections

> [!definition] Definition §CB.15.1: Group of Units
> The **group of units** $\mathrm{Cl}^\times$ is the set of invertible elements of $\mathrm{Cl}$ under multiplication. Through left multiplication $\mathrm{Cl} \to \operatorname{End}_{\mathbb R}(\mathrm{Cl}) \cong M_{2^n}(\mathbb R)$ ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-6|Theorem §CB.13.6]]) it is a matrix Lie group, an open subset of $\mathrm{Cl}$.
>
> *Source: Meinrenken, Clifford Algebras and Lie Groups, Ch. 2 §4.1 (the group $\mathrm{Cl}(V)^\times$) · written here*

^def-cb-15-1

> [!theorem] Theorem §CB.15.2: Non-Null Vectors Are Invertible
> If $v \in V$ and $q(v) \ne 0$, then $v \in \mathrm{Cl}^\times$ and $v^{-1} = v/q(v)$.
>
> *Source: written here*

^thm-cb-15-2

> [!proof]- Proof
> $v\cdot\frac{v}{q(v)} = \frac{vv}{q(v)} = \frac{q(v)}{q(v)} = 1$ by the Clifford relation ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-6|Def. §CB.12.6]]), and likewise $\frac{v}{q(v)}\cdot v = 1$.

^pf-cb-15-2

*Uses:* [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-6|Def. §CB.12.6]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-1|Def. §CB.15.1]]

> [!definition] Definition §CB.15.3: Twisted Adjoint Action
> The **twisted adjoint action** of $x \in \mathrm{Cl}^\times$ on $\mathrm{Cl}$ is $\tilde\rho(x)(y) = \alpha(x)\,y\,x^{-1}$, with $\alpha$ the grade automorphism ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-1|Theorem §CB.13.1]]); $\tilde\rho(xy) = \tilde\rho(x)\tilde\rho(y)$. On even $x$ it is ordinary conjugation, $\tilde\rho(x)(y) = xyx^{-1}$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, §3.2, after eq. (61) (the twisted adjoint action) · Meinrenken, Clifford Algebras and Lie Groups, Def. 4.1 ($A_x(v) = \Pi(x)vx^{-1}$)*

^def-cb-15-3

> [!theorem] Theorem §CB.15.4: A Vector Acts as the Reflection in Its Orthogonal Hyperplane
> If $u \in V$ with $q(u) \ne 0$, then for every $v \in V$
>
> $$
> \tilde\rho(u)(v) = -u\,v\,u^{-1} = v - 2\,\frac{B(u, v)}{q(u)}\,u \equiv r_u(v),
> $$
>
> the reflection of $V$ in the hyperplane $u^\perp$: $r_u(u) = -u$, $r_u(w) = w$ for $w \perp u$; $r_u \in O(V)$ and $\det r_u = -1$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, eq. (61) · Meinrenken, Clifford Algebras and Lie Groups, proof of Thm. 4.2 ($A_v = R_v$) · Woit, §29.2.1*

^thm-cb-15-4

> [!proof]- Proof
> **1. The product $uvu$.** By Theorem §CB.12.8, $uv = -vu + 2B(u, v)$. Multiply on the right by $u$: $uvu = -vuu + 2B(u, v)u = -q(u)\,v + 2B(u, v)\,u$.
>
> **2. Divide by $q(u)$.** With $u^{-1} = u/q(u)$ (Theorem §CB.15.2), $uvu^{-1} = \frac{uvu}{q(u)} = -v + 2\frac{B(u, v)}{q(u)}u$. Since $\alpha(u) = -u$, $\tilde\rho(u)(v) = -uvu^{-1} = v - 2\frac{B(u, v)}{q(u)}u$.
>
> **3. Reflection.** For $v = u$: $u - 2\frac{q(u)}{q(u)}u = -u$. For $w$ with $B(u, w) = 0$: $r_u(w) = w$. Since $u \notin u^\perp$ ($B(u, u) = q(u) \ne 0$), $V = \mathbb Ru \oplus u^\perp$, so $r_u$ is $-1$ on a line and $+1$ on a complementary hyperplane: $\det r_u = -1$. It preserves $q$: $q(r_uv) = q(v) - 4\frac{B(u, v)}{q(u)}B(u, v) + 4\frac{B(u, v)^2}{q(u)^2}q(u) = q(v)$.

^pf-cb-15-4

*Uses:* [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-8|Theorem §CB.12.8]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-2|Theorem §CB.15.2]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-3|Def. §CB.15.3]]

Cartan–Dieudonné: reflections generate the orthogonal group (it stands before the double cover because the proof of Theorem §CB.15.10 uses it; its own proof uses only the reflections of Theorem §CB.15.4):

> [!theorem] Theorem §CB.15.5: Cartan–Dieudonné
> Every element of $O(V)$ is a product of at most $n = \dim V$ reflections $r_u$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]]) with $q(u) \ne 0$; the elements of $SO(V)$ are the products of an even number of them.
>
> *Source: Meinrenken, Clifford Algebras and Lie Groups, Ch. 1, Thm. 4.5 (Artin's proof) · stated in Figueroa-O'Farrill, Spin Geometry, Thm. 3.2, and Woit, §29.2.1 · the two cases the course needs are also reached directly ($SU(2) \to SO(3)$: [[§44 SU(2) → SO(3)꞉ The Double Cover#^thm-44-5|591 Thm. §44.5]]; $SL(2, \mathbb C) \to SO^+(1,3)$: [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-9|Theorem §CB.17.9]])*

^thm-cb-15-5

> [!proof]- Proof
> *Source: E. Meinrenken, Clifford Algebras and Lie Groups, lecture notes (Toronto, Fall 2009), Ch. 1 §4, Lemma 4.1 and Thm. 4.5 with its proof, "a small modification of Artin's proof" (https://www.math.toronto.edu/mein/teaching/LieClifford/cl12.pdf), followed case by case. Two changes, both written here: in Case 2 Meinrenken chooses $w_1 \perp w$, which exists only when $\dim V \ge 3$, and Step 5 below makes a choice that works in every dimension; in Case 3 the determinant is computed from $(A - \mathbb 1)^2 = 0$ instead of his Lemma 3.3 on split forms. Stated without proof in Figueroa-O'Farrill, Spin Geometry, Thm. 3.2, and Woit, §29.2.1.*
>
> Notation: $B$ is nondegenerate on $V$, $\dim V = n$; a vector $u$ is *non-isotropic* if $q(u) \ne 0$; $r_u$ is the reflection of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]]; for $A \in O(V)$ let $K = \ker(A - \mathbb 1)$ (fixed vectors) and $R = \operatorname{ran}(A - \mathbb 1)$.
>
> **Step 1** (orthogonal complements). For a subspace $F$, $F^\perp = (B^\flat)^{-1}(F^0)$, where $B^\flat(v) = B(v, \cdot)$ is an isomorphism $V \to V'$ (nondegeneracy) and $F^0$ the annihilator; so $\dim F^\perp = n - \dim F$ ([[§12 Duality#^ladr-3-125|LADR Thm. 3.125]]). Since $F \subset (F^\perp)^\perp$ and both have dimension $\dim F$, $(F^\perp)^\perp = F$. If $q(u) \ne 0$, $V = \mathbb Ru\oplus u^\perp$ and $B$ is nondegenerate on $u^\perp$ (Step 1 of the proof of [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-18|Theorem §CB.13.18]]).
>
> **Step 2** (Meinrenken's Lemma 4.1: $R = K^\perp$). If $w \in K$ then $w = Aw$, so for every $v$, $B((A - \mathbb 1)v, w) = B(Av, Aw) - B(v, w) = 0$: $R \subset K^\perp$. By rank–nullity $\dim R = n - \dim K = \dim K^\perp$ (Step 1). Hence $R = K^\perp$.
>
> **Step 3** (induction; small $n$). Induction on $n$. For $n = 0$, $O(V) = \{\mathbb 1\}$, the empty product. Assume the theorem for nondegenerate spaces of dimension $< n$, and let $A \in O(V)$. A subspace on which every vector is isotropic has $B = 0$ on it (polarization, [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-1|Def. §CB.12.1]]). Three cases exhaust all possibilities.
>
> **Step 4** (Case 1: $K$ contains a non-isotropic $v$). $A$ fixes $v$ and preserves $V_1 = v^\perp$ ($B(Aw, v) = B(Aw, Av) = B(w, v) = 0$ for $w \perp v$). $V_1$ is nondegenerate of dimension $n - 1$ (Step 1) and $A|_{V_1} \in O(V_1)$, so by induction $A|_{V_1} = r'_{u_1}\cdots r'_{u_k}$, $k \le n - 1$, with $u_i \in V_1$ non-isotropic and $r'$ the reflections of $V_1$. Each $r_{u_i}$ of $V$ fixes $v$ ($B(u_i, v) = 0$) and agrees with $r'_{u_i}$ on $V_1$; so $A = r_{u_1}\cdots r_{u_k}$ on $\mathbb Rv\oplus V_1 = V$, with $k \le n - 1$.
>
> **Step 5** (Case 2: $K$ totally isotropic, $R$ contains a non-isotropic vector). *Claim:* there is a non-isotropic $w$ with $v = (A - \mathbb 1)w$ non-isotropic. Suppose not: $A - \mathbb 1$ sends every non-isotropic vector to an isotropic one. Take $v_0 = (A - \mathbb 1)w_0 \in R$ non-isotropic; then $w_0$ is isotropic, $q(w_0) = 0$, and $w_0 \ne 0$. Pick any non-isotropic $u$ and a real $t \notin \{0,\ 2B(w_0, u)/q(u),\ -2B(w_0, u)/q(u)\}$, and put $w_1 = tu$. Then
>
> $$
> q(w_1) = t^2q(u) \ne 0, \qquad q(w_0 \pm w_1) = q(w_0) \pm 2tB(w_0, u) + t^2q(u) = t\bigl(tq(u) \pm 2B(w_0, u)\bigr) \ne 0 .
> $$
>
> By the supposition, $v_1 = (A - \mathbb 1)w_1$ and $v_0 \pm v_1 = (A - \mathbb 1)(w_0 \pm w_1)$ are isotropic. Expanding $q(v_0 + v_1) + q(v_0 - v_1) = 2q(v_0) + 2q(v_1)$ (the cross terms $\pm2B(v_0, v_1)$ cancel) gives $q(v_0) = \frac12\bigl(q(v_0 + v_1) + q(v_0 - v_1)\bigr) - q(v_1) = 0$, a contradiction. This proves the claim.
>
> Now with such $w$ and $v$: $(A + \mathbb 1)w \perp v$, because $B((A + \mathbb 1)w, (A - \mathbb 1)w) = q(Aw) - B(Aw, w) + B(w, Aw) - q(w) = 0$. So $r_v(A - \mathbb 1)w = -(A - \mathbb 1)w$ ($r_v v = -v$) and $r_v(A + \mathbb 1)w = (A + \mathbb 1)w$. Adding and dividing by $2$: $r_vAw = w$. So $r_vA$ fixes the non-isotropic $w$: Case 1 for $r_vA$ gives $r_vA = r_{u_1}\cdots r_{u_k}$, $k \le n - 1$, and $A = r_v\,r_{u_1}\cdots r_{u_k}$ ($r_v^2 = \mathbb 1$), at most $n$ reflections.
>
> **Step 6** (Case 3: $K$ and $R$ both totally isotropic). Then $K \subset K^\perp = R$ (Step 2) and $R \subset R^\perp = (K^\perp)^\perp = K$ (Step 1), so $K = R = K^\perp$ and $n = \dim K + \dim K^\perp = 2\dim K$ is even. $(A - \mathbb 1)$ maps $V$ into $R = K = \ker(A - \mathbb 1)$, so $(A - \mathbb 1)^2 = 0$: $N = A - \mathbb 1$ is nilpotent, has a strictly upper-triangular matrix in some basis ([[§30 Generalized Eigenvectors and Nilpotent Operators#^ladr-8-18|LADR Thm. 8.18]]), and $\det A = \det(\mathbb 1 + N) = 1$ ([[§37 Determinants#^ladr-9-48|LADR Thm. 9.48]]). Pick a non-isotropic $u$ and set $A_1 = r_uA$; $\det A_1 = -1$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]], [[§37 Determinants#^ladr-9-49|LADR 9.49]]), so $A_1$ is not in Case 3 and, by Steps 4–5, $A_1 = r_{u_1}\cdots r_{u_k}$ with $k \le n$. Taking determinants, $(-1)^k = -1$, so $k$ is odd, and $n$ is even, so $k \le n - 1$. Then $A = r_uA_1$ is a product of $k + 1 \le n$ reflections.
>
> **Step 7** ($SO(V)$). Each $r_u$ has determinant $-1$, so a product of $k$ reflections has determinant $(-1)^k$: the elements of $SO(V)$ are exactly the products of an even number of reflections.
>
> **What the proof shows.**
> - The bound $n$ is sharp: $-\mathbb 1$ fixes no vector, and a product of $k$ reflections fixes the intersection of $k$ hyperplanes, of dimension $\ge n - k$, so $-\mathbb 1$ needs $n$ reflections (Meinrenken, Prop. 4.4, the lower bound $\dim\operatorname{ran}(A - \mathbb 1) \le l(A)$).
> - Case 3 needs a totally isotropic subspace of dimension $n/2$, so it occurs only in split signature ($r = s$, Meinrenken, Example 4.7, for $n = 4$). For Euclidean $V$ and for $\mathbb R^{1,3}$, whose totally isotropic subspaces are at most lines, the proof is Cases 1–2 alone.
> - ⚑ By-product: every Lorentz transformation is a product of at most four reflections in non-null hyperplanes, and every proper one of an even number — the geometric reason a spinor transformation is a product of pairs of $\gamma$ matrices (Theorem §CB.15.12).

^pf-cb-15-5

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-1|Def. §CB.12.1]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-18|Theorem §CB.13.18]], [[§12 Duality#^ladr-3-125|LADR Thm. 3.125]], [[§30 Generalized Eigenvectors and Nilpotent Operators#^ladr-8-18|LADR Thm. 8.18]], [[§37 Determinants#^ladr-9-48|LADR Thm. 9.48]], [[§37 Determinants#^ladr-9-49|LADR Thm. 9.49]]

## Pin and Spin

> [!definition] Definition §CB.15.6: The Pin Group
> $\mathrm{Pin}(V)$ is the set of products $u_1u_2\cdots u_k \in \mathrm{Cl}$ ($k \ge 0$) of vectors $u_i \in V$ with $q(u_i) = \pm1$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, Def. 3.1 · Meinrenken, Clifford Algebras and Lie Groups, Def. 4.3*

^def-cb-15-6

> [!definition] Definition §CB.15.7: The Spin Group
> $\mathrm{Spin}(V) = \mathrm{Pin}(V)\cap\mathrm{Cl}^0$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-6|Def. §CB.15.6]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^def-cb-13-2|Def. §CB.13.2]]): the products of an *even* number of vectors $u_i$ with $q(u_i) = \pm1$. $\mathrm{Spin}(V)_0$ denotes its identity component; $\mathrm{Spin}(r, s) = \mathrm{Spin}(\mathbb R^{r,s})$, $\mathrm{Spin}(n) = \mathrm{Spin}(n, 0)$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, Def. 3.4 · Woit, §29.2.1 (Definition of $\mathrm{Spin}(n)$), §6.2*

^def-cb-15-7

> [!definition] Definition §CB.15.8: Spinor Norm
> The **spinor norm** of $x \in \mathrm{Cl}$ is $N(x) = x\,t(x)$, with $t$ the reversal ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-4|Theorem §CB.13.4]]).
>
> *Source: Meinrenken, Clifford Algebras and Lie Groups, §4.1 (the norm homomorphism $N(x) = x^\top x$; on $\mathrm{Pin}$ the two orders give the same value)*

^def-cb-15-8

> [!theorem] Lemma §CB.15.9: The Norm of a Product of Unit Vectors
> For vectors $u_1, \dots, u_k$ with $q(u_i) = \pm1$ and $x = u_1\cdots u_k$, the spinor norm ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-8|Def. §CB.15.8]]) is $N(x) = x\,t(x) = q(u_1)\cdots q(u_k) \in \{\pm1\}$.
>
> *Source: written here (the direct computation; a lemma of its own because the proofs of Theorems §CB.15.10, §CB.15.11 and §CB.15.21 all use it)*

^lem-cb-15-9

> [!proof]- Proof
> $t(u_1\cdots u_k) = u_k\cdots u_1$, so $N(x) = u_1\cdots u_{k-1}(u_ku_k)u_{k-1}\cdots u_1 = q(u_k)\,u_1\cdots u_{k-1}u_{k-1}\cdots u_1$, and repeating, $N(x) = q(u_k)q(u_{k-1})\cdots q(u_1)$, a product of numbers $\pm1$.

^pf-cb-15-9

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-8|Def. §CB.15.8]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-4|Theorem §CB.13.4]]

> [!theorem] Theorem §CB.15.10: Pin and Spin Are Matrix Lie Groups Acting on V
> 1. $\mathrm{Pin}(V)$ and $\mathrm{Spin}(V)$ are subgroups of $\mathrm{Cl}^\times$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-1|Def. §CB.15.1]]), with $(u_1\cdots u_k)^{-1} = \pm\,u_k\cdots u_1$, and closed, hence matrix Lie groups.
> 2. $\rho(x) = \tilde\rho(x)|_V$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-3|Def. §CB.15.3]]) maps $V$ to $V$ and defines a Lie group homomorphism $\rho : \mathrm{Pin}(V) \to O(V)$; on $\mathrm{Spin}(V)$, $\rho(x)v = xvx^{-1}$, and $\rho(u_1\cdots u_k) = r_{u_1}\cdots r_{u_k}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]]).
>
> *Source: Meinrenken, Clifford Algebras and Lie Groups, Def. 4.1, Thm. 4.2, Def. 4.3 · Figueroa-O'Farrill, Spin Geometry, §3.2*

^thm-cb-15-10

> [!proof]- Proof
> *Source: E. Meinrenken, Clifford Algebras and Lie Groups, lecture notes (Toronto, Fall 2009), Ch. 2 §4.1, Def. 4.1, Thm. 4.2 and its proof, Def. 4.3 (the Clifford group $\Gamma(V) = \{x \in \mathrm{Cl}^\times : \Pi(x)vx^{-1} \in V\}$, the computation $A_x \in O(V)$, Cartan–Dieudonné for surjectivity, and $\mathrm{Pin}$ as the norm $\pm1$ part; https://www.math.toronto.edu/mein/teaching/LieClifford/cl12.pdf) · J. Figueroa-O'Farrill, Spin Geometry, §3.2, Def. 3.1, eq. (61) and the kernel argument before Prop. 3.3. Steps 1 and 7 written here.*
>
> **Step 1** (subgroups). Products of elements of $\mathrm{Pin}(V)$ are again products of unit vectors, and $1$ is the empty product. For $q(u) = \pm1$, $u^{-1} = u/q(u) = q(u)\,u$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-2|Theorem §CB.15.2]]), so
>
> $$
> (u_1\cdots u_k)^{-1} = u_k^{-1}\cdots u_1^{-1} = q(u_1)\cdots q(u_k)\;u_k\cdots u_1 = \pm\,u_k\cdots u_1,
> $$
>
> again in $\mathrm{Pin}(V)$ (a sign is absorbed by $u_k \mapsto -u_k$, and $q(-u_k) = q(u_k)$). $\mathrm{Cl}^0$ is closed under products ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]]), and the inverse $\pm u_k\cdots u_1 = \pm t(x)$ of an even $x$ is even since $t$ commutes with $\alpha$ ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-4|Theorem §CB.13.4]]). So $\mathrm{Pin}(V)$ and $\mathrm{Spin}(V)$ are subgroups of $\mathrm{Cl}^\times$.
>
> **Step 2** (the action on $V$). $\tilde\rho$ is multiplicative ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-3|Def. §CB.15.3]]: $\alpha(xy)\,z\,(xy)^{-1} = \alpha(x)\bigl(\alpha(y)zy^{-1}\bigr)x^{-1}$), and $\tilde\rho(u)|_V = r_u$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]]). Hence $\rho(u_1\cdots u_k) = r_{u_1}\cdots r_{u_k}$ maps $V$ to $V$, lies in $O(V)$, and $\rho$ is a homomorphism $\mathrm{Pin}(V) \to O(V)$. On $\mathrm{Spin}(V)$, $\alpha(x) = x$ and $\rho(x)v = xvx^{-1}$. $\rho$ is continuous: $x \mapsto x^{-1}$ is continuous on $\mathrm{Cl}^\times$ (it is matrix inversion under left multiplication, [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-1|Def. §CB.15.1]]) and $(x, v) \mapsto \alpha(x)vx^{-1}$ is built from products and the linear map $\alpha$. So $\rho$ is a Lie group homomorphism ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]]) once the groups are known to be matrix Lie groups (Step 7).
>
> **Step 3** (the twisted action of a general element preserving $V$ is orthogonal). Let $x \in \mathrm{Cl}^\times$ with $A_x(v) := \alpha(x)vx^{-1} \in V$ for all $v \in V$. Applying $\alpha$ to $A_x(v) \in V$ gives $-A_x(v) = x(-v)\alpha(x)^{-1}$, i.e. $A_x(v) = xv\,\alpha(x)^{-1}$. Using the first form for the left factor and the second for the right factor,
>
> $$
> 2B(A_xv, A_xw) = A_x(v)A_x(w) + A_x(w)A_x(v) = \alpha(x)\,vx^{-1}x\,w\,\alpha(x)^{-1} + \alpha(x)\,wx^{-1}x\,v\,\alpha(x)^{-1} = \alpha(x)(vw + wv)\alpha(x)^{-1} = 2B(v, w),
> $$
>
> by [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-8|Theorem §CB.12.8]] (the scalar $2B(v, w)$ commutes with $\alpha(x)$). So $A_x \in O(V)$; and $A_{xy} = A_xA_y$ as in Step 2.
>
> **Step 4** (kernel lemma). Let $z \in \mathrm{Cl}^\times$ with $A_z = \mathbb 1$, i.e. $\alpha(z)v = vz$ for all $v$. Write $z = z_0 + z_1$ (even and odd parts, Theorem §CB.13.3), so $\alpha(z) = z_0 - z_1$, and
>
> $$
> z_0v - z_1v = vz_0 + vz_1 .
> $$
>
> $z_0v$ and $vz_0$ are odd, $z_1v$ and $vz_1$ even, so the odd and even parts give separately $z_0v = vz_0$ and $z_1v = -vz_1$ for all $v$. Then $z_0$ commutes with the generators, hence with $\mathrm{Cl}$, and is even, so $z_0 = \lambda1$, $\lambda \in \mathbb R$ ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], 4). And $z_1$ anticommutes with every $e_j$: by the sign table of Step 4 in the proof of Theorem §CB.13.13, conjugation by $e_j$ multiplies $e_I$ by $\varepsilon_j(I)$, and for $|I|$ odd and $j \in I$, $\varepsilon_j(I) = (-1)^{|I|-1} = +1$; so every coefficient of $z_1$ on a nonempty $I$ vanishes, and $z_1 = 0$ (an odd element has no $e_\varnothing$ component). Hence $z = \lambda1$ with $\lambda \ne 0$.
>
> **Step 5** (characterization of $\mathrm{Pin}$). Claim: $\mathrm{Pin}(V) = \{x \in \mathrm{Cl}^\times : A_x(V) \subset V,\ x\,t(x) \in \{\pm1\}\}$. "$\subset$": Step 2 and $N(x) = x\,t(x) = \pm1$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]], a direct computation). "$\supset$": let $x$ be in the right side. By Step 3, $A_x \in O(V)$; by Cartan–Dieudonné ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-5|Theorem §CB.15.5]], proved above without using this theorem), $A_x = r_{u_1}\cdots r_{u_k}$ with $q(u_i) \ne 0$, and rescaling ($r_{cu} = r_u$) we may take $q(u_i) = \pm1$. Put $y = u_1\cdots u_k \in \mathrm{Pin}(V)$; $A_y = A_x$ by Step 2, so $z = y^{-1}x$ has $A_z = \mathbb 1$, and Step 4 gives $x = \lambda y$. Then $x\,t(x) = \lambda^2\,y\,t(y) = \pm\lambda^2$, which must be $\pm1$; as $\lambda$ is real, $\lambda^2 = 1$, $\lambda = \pm1$, and $x = (\pm u_1)u_2\cdots u_k \in \mathrm{Pin}(V)$.
>
> **Step 6** ($\mathrm{Pin}$ and $\mathrm{Spin}$ are closed). Each condition in Step 5 is closed in $\mathrm{Cl}^\times$: for a basis vector $e_j$, $x \mapsto A_x(e_j)$ is continuous and $V$ is a closed subspace of $\mathrm{Cl}$; $x \mapsto x\,t(x)$ is continuous and $\{\pm1\}$ is closed. So $\mathrm{Pin}(V)$ is closed in $\mathrm{Cl}^\times$, and $\mathrm{Spin}(V) = \mathrm{Pin}(V)\cap\mathrm{Cl}^0$ too ($\mathrm{Cl}^0$ is a closed subspace).
>
> **Step 7** (matrix Lie groups). Under left multiplication $L : \mathrm{Cl} \to \operatorname{End}_{\mathbb R}(\mathrm{Cl})$, $L(\mathrm{Cl}^\times) = L(\mathrm{Cl})\cap GL(\mathrm{Cl})$ is closed in $GL(\mathrm{Cl})$ ($L(\mathrm{Cl})$ is a linear subspace), and $L$ is a homeomorphism onto its image. A subgroup closed in a closed subgroup of $GL(\mathrm{Cl})$ is closed in $GL(\mathrm{Cl})$, so $L(\mathrm{Pin}(V))$ and $L(\mathrm{Spin}(V))$ are matrix Lie groups ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-3|Def. §CB.1.3]]).
>
> **What the proof shows.**
> - ⚑ By-product (Step 4): the only invertible elements whose twisted conjugation fixes $V$ pointwise are the real scalars. This is the kernel computation of Theorem §CB.15.12, and it is where the sign $\alpha$ in $\tilde\rho$ matters: with untwisted conjugation the odd element $\omega$ would survive for $n$ odd.
> - ⚑ By-product (Step 5): an invertible element that maps $V$ into $V$ by twisted conjugation and has norm $\pm1$ is automatically a product of unit vectors; this is how one recognizes $e^{X}$, $X \in \mathfrak{spin}(V)$, as an element of $\mathrm{Spin}(V)$ (Theorem §CB.15.14).

^pf-cb-15-10

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-1|Def. §CB.15.1]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-2|Theorem §CB.15.2]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-3|Def. §CB.15.3]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-5|Theorem §CB.15.5]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-8|Theorem §CB.12.8]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-4|Theorem §CB.13.4]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-3|Def. §CB.1.3]]

> [!theorem] Theorem §CB.15.11: The Spinor Norm on Pin
> For $x = u_1\cdots u_k \in \mathrm{Pin}(V)$, $N(x) = q(u_1)\cdots q(u_k) \in \{\pm1\}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-8|Def. §CB.15.8]]); $N$ is a continuous homomorphism $\mathrm{Pin}(V) \to \{\pm1\}$, and $N = 1$ on $\mathrm{Spin}(V)_0$.
>
> *Source: written here*

^thm-cb-15-11

> [!proof]- Proof
> **1. The value.** [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]].
>
> **2. Homomorphism.** For $x, y \in \mathrm{Pin}(V)$, $N(xy) = xy\,t(y)t(x) = x\,N(y)\,t(x) = N(y)N(x)$, because $N(y)$ is a real number and commutes with everything.
>
> **3. Continuity and the identity component.** $N$ is the restriction of the continuous map $x \mapsto x\,t(x)$ on $\mathrm{Cl}$. A continuous map from the path-connected $\mathrm{Spin}(V)_0$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-4|Def. §CB.3.4]]) into $\{\pm1\}$ is constant, and $N(1) = 1$.

^pf-cb-15-11

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-8|Def. §CB.15.8]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-4|Def. §CB.3.4]]

## The double cover

> [!theorem] Theorem §CB.15.12: Spin(V) → SO(V) Is Onto with Kernel ±1
> $\rho(\mathrm{Pin}(V)) = O(V)$ and $\rho(\mathrm{Spin}(V)) = SO(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]]), and $\ker\rho = \{1, -1\}$ on both: $\rho(x) = \rho(y)$ iff $y = \pm x$.
>
> *Source: Meinrenken, Clifford Algebras and Lie Groups, Thm. 4.2 and Def. 4.3 · Figueroa-O'Farrill, Spin Geometry, Props. 3.3, 3.5*

^thm-cb-15-12

> [!proof]- Proof
> *Source: E. Meinrenken, Clifford Algebras and Lie Groups, Ch. 2 §4.1, Thm. 4.2 and the exact sequences after Def. 4.3 · J. Figueroa-O'Farrill, Spin Geometry, §3.2, Props. 3.3 and 3.5 and the argument before them (kernel by expansion in an orthonormal basis, then the norm forces $\alpha^2 = \pm1$, $\alpha = \pm1$).*
>
> **Step 1** (onto $O(V)$). Let $R \in O(V)$. By Cartan–Dieudonné ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-5|Theorem §CB.15.5]]), $R = r_{u_1}\cdots r_{u_k}$ with $q(u_i) \ne 0$. The formula of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]] is unchanged under $u \mapsto cu$, $c \ne 0$, so replace $u_i$ by $u_i/\sqrt{|q(u_i)|}$, with $q = \pm1$. Then $x = u_1\cdots u_k \in \mathrm{Pin}(V)$ and $\rho(x) = R$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], 2).
>
> **Step 2** (onto $SO(V)$). If $R \in SO(V)$, $k$ is even (Theorem §CB.15.5), so $x \in \mathrm{Pin}(V)\cap\mathrm{Cl}^0 = \mathrm{Spin}(V)$. Conversely every $x \in \mathrm{Spin}(V)$ is a product of an even number of unit vectors (an odd product is odd and nonzero, so not in $\mathrm{Cl}^0$, [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]]), hence $\det\rho(x) = (-1)^{2m} = 1$. So $\rho(\mathrm{Spin}(V)) = SO(V)$.
>
> **Step 3** (kernel). If $x \in \mathrm{Pin}(V)$ and $\rho(x) = \mathbb 1$, Step 4 of the proof of Theorem §CB.15.10 gives $x = \lambda1$, $\lambda \in \mathbb R$. Its norm is $N(x) = \lambda\,t(\lambda) = \lambda^2$, and $N(x) = \pm1$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-11|Theorem §CB.15.11]]); $\lambda^2 > 0$ forces $\lambda^2 = 1$, $x = \pm1$. Both lie in $\mathrm{Spin}(V)$: $1$ is the empty product, and for a unit vector $u$, $u(-u) = -q(u)$ and $uu = q(u)$, one of which is $-1$. And $\rho(\pm1) = \mathbb 1$. So $\ker\rho = \{\pm1\}$ on $\mathrm{Pin}(V)$ and on $\mathrm{Spin}(V)$.
>
> **Step 4** (fibres). $\rho(x) = \rho(y)$ iff $\rho(xy^{-1}) = \mathbb 1$ iff $xy^{-1} = \pm1$ iff $x = \pm y$.
>
> **What the proof shows.**
> - Surjectivity is exactly Cartan–Dieudonné; injectivity up to sign is the kernel lemma plus the normalization $N = \pm1$ (without it the kernel would be all of $\mathbb R^\times$, Meinrenken's Clifford group).
> - The theorem says nothing yet about topology: whether $\pm1$ lie in one component, and whether $\rho$ is a covering, is Theorem §CB.15.15.

^pf-cb-15-12

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-4|Theorem §CB.15.4]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-11|Theorem §CB.15.11]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-5|Theorem §CB.15.5]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]]

## The Lie algebra 𝔰𝔭𝔦𝔫(V)

> [!definition] Definition §CB.15.13: The Spin Lie Algebra
> $\mathfrak{spin}(V) \subset \mathrm{Cl}^0$ is the span of the products $e_ie_j$ ($i < j$) for an orthogonal basis of $V$; equivalently the span of all commutators $[v, w] = vw - wv$, $v, w \in V$; equivalently the image of $\Lambda^2V$ under [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-11|Theorem §CB.13.11]]. Its dimension is $n(n-1)/2$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, §3.1, eq. (55) · Woit, §29.2.2 · Meinrenken, Clifford Algebras and Lie Groups, §2.11, §4.1*

^def-cb-15-13

> [!theorem] Theorem §CB.15.14: 𝔰𝔭𝔦𝔫(V) Is the Lie Algebra of Spin(V), Isomorphic to 𝔰𝔬(V)
> 1. $\mathfrak{spin}(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-13|Def. §CB.15.13]]) is closed under the commutator and is the Lie algebra ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-11|Def. §CB.1.11]]) of $\mathrm{Spin}(V)$ inside $\mathrm{Cl}$.
> 2. The differential of $\rho$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]]) is $\rho_\ast(X)(v) = [X, v]$, and for an orthogonal basis
>
> $$
> \rho_\ast\bigl(\tfrac12e_ie_j\bigr)(v) = B(e_j, v)\,e_i - B(e_i, v)\,e_j \qquad (i \ne j) .
> $$
>
> 3. $\rho_\ast : \mathfrak{spin}(V) \to \mathfrak{so}(V)$ is an isomorphism of Lie algebras.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, §3.1, eqs. (55)–(57) · Meinrenken, Clifford Algebras and Lie Groups, §4.1 after Prop. 4.5 · Woit, §29.2.2, eqs. (29.4)–(29.5) · the Minkowski case: [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-17|Theorem §CB.15.17]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-18|Theorem §CB.15.18]]*

^thm-cb-15-14

> [!proof]- Proof
> *Source: J. Figueroa-O'Farrill, Spin Geometry, §3.1, eqs. (53)–(57) (the embedding $\mathfrak{so}(V) \to C\ell(V)$, $u\curlywedge v \mapsto \frac14(uv - vu)$, with $[\rho(u\curlywedge v), x] = (u\curlywedge v)(x)$, an injective Lie algebra homomorphism; his sign convention) · E. Meinrenken, Clifford Algebras and Lie Groups, Ch. 2 §4.1, after Prop. 4.5 ($A(v) = [\gamma(A), v]$, $\exp(A)(v) = e^{\gamma(A)}ve^{-\gamma(A)}$, $e^{\gamma(A)} \in \mathrm{Spin}(V)$ since $\gamma(A)^\top = -\gamma(A)$ gives norm $1$; "the group $\mathrm{Spin}(V)$ has Lie algebra $\gamma(\mathfrak o(V))$") · P. Woit, Quantum Theory, Groups and Representations, §29.2.2, eqs. (29.4)–(29.5). The inclusion "$\subset$" in Step 6 is written here.*
>
> Fix an orthogonal (here orthonormal) basis $e_i$, $q_i = q(e_i) = \pm1$, and write $\mathrm{ad}_X(y) = [X, y] = Xy - yX$.
>
> **Step 1** (the commutator with a vector). For $u, w, v \in V$, move $v$ to the left through $uw$ with $wv = -vw + 2B(w, v)$ and $uv = -vu + 2B(u, v)$ ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-8|Theorem §CB.12.8]]):
>
> $$
> uwv = u\bigl(-vw + 2B(w, v)\bigr) = -uvw + 2B(w, v)u = \bigl(vu - 2B(u, v)\bigr)w + 2B(w, v)u = vuw - 2B(u, v)w + 2B(w, v)u .
> $$
>
> Hence $[uw, v] = 2B(w, v)\,u - 2B(u, v)\,w \in V$, and with $u = e_i$, $w = e_j$, $i \ne j$: $\mathrm{ad}_{\frac12e_ie_j}(v) = B(e_j, v)e_i - B(e_i, v)e_j$ — the formula of part 2. So $\mathrm{ad}_X$ maps $V$ to $V$ for every $X \in \mathfrak{spin}(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-13|Def. §CB.15.13]]).
>
> **Step 2** ($\mathrm{ad}_X|_V \in \mathfrak{so}(V)$). For $X = \frac12e_ie_j$:
>
> $$
> B(\mathrm{ad}_Xv, w) + B(v, \mathrm{ad}_Xw) = B(e_j, v)B(e_i, w) - B(e_i, v)B(e_j, w) + B(e_j, w)B(e_i, v) - B(e_i, w)B(e_j, v) = 0,
> $$
>
> the four terms cancelling in pairs. So $\mathrm{ad}_X|_V$ is skew for $B$, i.e. in $\mathfrak{so}(V)$, and by linearity for all $X \in \mathfrak{spin}(V)$.
>
> **Step 3** ($X \mapsto \mathrm{ad}_X|_V$ is a linear isomorphism $\mathfrak{spin}(V) \to \mathfrak{so}(V)$). On basis vectors, Step 1 gives $\mathrm{ad}_{\frac12e_ie_j}e_k = q_j\delta_{jk}e_i - q_i\delta_{ik}e_j$. For $X = \sum_{i<j}c_{ij}\frac12e_ie_j$,
>
> $$
> \mathrm{ad}_Xe_k = q_k\Bigl(\sum_{i<k}c_{ik}\,e_i - \sum_{j>k}c_{kj}\,e_j\Bigr),
> $$
>
> which vanishes for all $k$ only if all $c_{ij} = 0$ ($q_k \ne 0$, the $e_i$ independent). So the map is injective. $\dim\mathfrak{spin}(V) = \binom n2$ (the $e_ie_j$, $i < j$, are part of the basis of [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-6|Theorem §CB.13.6]]), and $\dim\mathfrak{so}(V) = \frac{n(n-1)}2$: in an orthonormal basis with Gram matrix $\eta = \operatorname{diag}(q_i)$, $A \in \mathfrak{so}(V)$ iff $A^{\mathsf T}\eta + \eta A = 0$ iff $\eta A$ is antisymmetric, and $A \mapsto \eta A$ is a bijection. Equal dimensions: the map is an isomorphism.
>
> **Step 4** ($e^{sX} \in \mathrm{Spin}(V)$ for $X \in \mathfrak{spin}(V)$). $e^{sX}$ is invertible and even ($X$ is even and $\mathrm{Cl}^0$ is a closed subalgebra). For $v \in V$, $e^{sX}ve^{-sX} = e^{s\,\mathrm{ad}_X}v$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], 3, in the matrix Lie group $\mathrm{Cl}^\times$), which lies in $V$ by Step 1; since $e^{sX}$ is even, this is $\tilde\rho(e^{sX})v$. Next, $t(e_ie_j) = e_je_i = -e_ie_j$ for $i \ne j$, so $t(X) = -X$; $t$ is linear and reverses products, so $t(X^m) = t(X)^m$ and, $t$ being continuous, $t(e^{sX}) = e^{s\,t(X)} = e^{-sX}$. Hence $N(e^{sX}) = e^{sX}e^{-sX} = 1$. By the characterization of $\mathrm{Pin}$ in Step 5 of the proof of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], $e^{sX} \in \mathrm{Pin}(V)\cap\mathrm{Cl}^0 = \mathrm{Spin}(V)$. So $\mathfrak{spin}(V) \subset \operatorname{Lie}(\mathrm{Spin}(V))$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-11|Def. §CB.1.11]]).
>
> **Step 5** (the differential). For $X \in \operatorname{Lie}(\mathrm{Spin}(V))$, $\rho(e^{sX})v = e^{sX}ve^{-sX}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], 2), and differentiating at $s = 0$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]]) gives $\rho_\ast(X)v = Xv - vX = [X, v]$, the formula of part 2; $\rho_\ast(X) \in \mathfrak{so}(V)$ because $\rho$ takes values in $SO(V)$ (Theorem §CB.15.12).
>
> **Step 6** ($\operatorname{Lie}(\mathrm{Spin}(V)) \subset \mathfrak{spin}(V)$). Let $e^{sX} \in \mathrm{Spin}(V)$ for all $s$. Then $X = \frac{d}{ds}e^{sX}|_{s=0} \in \mathrm{Cl}^0$. By Step 5, $\mathrm{ad}_X|_V = \rho_\ast(X) \in \mathfrak{so}(V)$, and by Step 3 there is $Y \in \mathfrak{spin}(V)$ with $\mathrm{ad}_Y|_V = \mathrm{ad}_X|_V$. Then $Z = X - Y$ is even and commutes with every $v \in V$, hence with all of $\mathrm{Cl}$, so $Z = c1$, $c \in \mathbb R$ ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], 4). Finally $N(e^{sX}) = e^{sX}e^{s\,t(X)}$ is continuous in $s$, takes values in $\{\pm1\}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-11|Theorem §CB.15.11]]) and equals $1$ at $s = 0$, so it is $1$; its derivative at $0$ is $X + t(X) = 0$. But $X + t(X) = (Y + c) + (-Y + c) = 2c$, so $c = 0$ and $X = Y \in \mathfrak{spin}(V)$.
>
> **Step 7** (conclusion). By Steps 4 and 6, $\operatorname{Lie}(\mathrm{Spin}(V)) = \mathfrak{spin}(V)$, which is therefore closed under the commutator ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-12|Theorem §CB.1.12]]): part 1. Part 2 is Steps 1 and 5. $\rho_\ast$ is a Lie algebra homomorphism (Theorem §CB.3.3) and, being $X \mapsto \mathrm{ad}_X|_V$, a linear isomorphism onto $\mathfrak{so}(V)$ (Step 3): part 3.
>
> **What the proof shows.**
> - In the course's Dirac module $e_\mu \mapsto \gamma_\mu$ ([[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^cau-cb-19-1|Caution: Two Dirac modules, and the sign of γ⁵]]), the dual basis $e^\mu = g^{\mu\nu}e_\nu$ goes to $\gamma^\mu$, and $S^{\mu\nu} = \frac i4[\gamma^\mu, \gamma^\nu] = \frac i2\gamma^\mu\gamma^\nu = i\,\gamma\bigl(\tfrac12e^\mu e^\nu\bigr)$ for $\mu \ne \nu$: the physicists' generators are $i$ times elements of $\mathfrak{spin}(1,3)$, and part 2 is the statement that they rotate the $\gamma^\mu$ like a vector ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-17|Theorem §CB.15.17]]).
> - ⚑ By-product (Step 6): an element of the Lie algebra of $\mathrm{Spin}$ is reversal-odd, $t(X) = -X$; the scalar $c$ is excluded only by the norm condition, which is why $\mathrm{Spin}$ is cut out by $N = \pm1$ and not merely by "conjugation preserves $V$".
> - Used in: Theorem §CB.15.15 (covering), Theorem §CB.15.20, and $\mathfrak{spin}(3) = \mathfrak{su}(2)$ ([[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-4|Theorem §CB.16.4]]).

^pf-cb-15-14

*Uses:* [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-8|Theorem §CB.12.8]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-6|Theorem §CB.13.6]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-11|Theorem §CB.15.11]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-12|Theorem §CB.15.12]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-13|Def. §CB.15.13]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-12|Theorem §CB.1.12]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-11|Def. §CB.1.11]]

## The identity component

With the Lie algebra in hand, the identity component of $\mathrm{Spin}(V)$ (it stands after the Lie algebra because its proof uses part 1 of Theorem §CB.15.14):

> [!theorem] Theorem §CB.15.15: The Identity Component Is a Double Cover
> If $n \ge 3$ (more generally, if $V$ contains a two-dimensional subspace on which $q$ is definite), then $-1 \in \mathrm{Spin}(V)_0$ and $\rho : \mathrm{Spin}(V)_0 \to SO(V)_0$ is a surjective two-to-one Lie group homomorphism and a covering map ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-20|Theorem §CB.3.20]]) with kernel $\{\pm1\}$. For $n \ge 3$ and $V$ definite, $\mathrm{Spin}(n)$ is connected and simply connected, the universal covering group ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-18|Def. §CB.3.18]]) of $SO(n)$.
>
> *Source: Figueroa-O'Farrill, Spin Geometry, §3.2 after Prop. 3.5 · Meinrenken, Clifford Algebras and Lie Groups, Ch. 2, Thm. 4.4, Example 4.6, and Ch. 1, Lemma 6.2 ($\pi_1(SO(n)) = \mathbb Z_2$, $n \ge 3$) · Woit, §6.2 ($n = 3, 4$)*

^thm-cb-15-15

> [!proof]- Proof
> *Source: $-1 \in \mathrm{Spin}(V)_0$: J. Figueroa-O'Farrill, Spin Geometry, §3.2, after Prop. 3.5 (the curve $a(t) = (e_1\cos t + e_2\sin t)(e_2\sin t - e_1\cos t)$ in a definite plane) and E. Meinrenken, Clifford Algebras and Lie Groups, Ch. 2, Thm. 4.4 and Example 4.6 ($x(\theta) = \cos\frac\theta2 + \sin\frac\theta2\,e_1e_2$, $x(\theta + 2\pi) = -x(\theta)$) · simple connectivity: Meinrenken, Ch. 2 after Thm. 4.4 ("since $\pi_1(SO(n)) = \mathbb Z_2$ for $n \ge 3$, the connected double cover $\mathrm{Spin}(n)$ is the universal cover") with Ch. 1, Lemma 6.2. The covering argument of Step 7 is written out here with the 590 lifting lemmas; the path argument of Step 5 is written here (it replaces the fibre-bundle proof that $SO(n)$ is connected).*
>
> **Step 1** ($-1 \in \mathrm{Spin}(V)_0$). Let $e_1, e_2$ be orthonormal spanning a plane on which $q$ is definite: $q(e_1) = q(e_2) = \epsilon \in \{\pm1\}$, $B(e_1, e_2) = 0$. For real $s$, $u(s) = \cos s\,e_1 + \sin s\,e_2$ has $q(u(s)) = \epsilon(\cos^2s + \sin^2s) = \epsilon$. Put $x(s) = \cos s + \sin s\,e_1e_2$. Using $e_1e_1 = \epsilon$:
>
> $$
> \epsilon = +1:\ \ e_1\,u(s) = \cos s\,e_1e_1 + \sin s\,e_1e_2 = x(s), \qquad \epsilon = -1:\ \ (-e_1)\,u(-s) = -\cos s\,e_1e_1 + \sin s\,e_1e_2 = x(s) .
> $$
>
> Either way $x(s)$ is a product of two vectors with $q = \pm1$, so $x(s) \in \mathrm{Spin}(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-7|Def. §CB.15.7]]). It is continuous in $s$, $x(0) = 1$ and $x(\pi) = -1$: so $-1 \in \mathrm{Spin}(V)_0$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-4|Def. §CB.3.4]]). (Since $(e_1e_2)^2 = -e_1e_1e_2e_2 = -\epsilon^2 = -1$, the series gives $x(s) = e^{s\,e_1e_2}$.) For $n \ge 3$ such a plane exists: with $r$ positive and $s'$ negative basis vectors, $r + s' \ge 3$ forces $r \ge 2$ or $s' \ge 2$.
>
> ⚑ By-product: by Theorem §CB.15.14, 2, $\rho_\ast(e_1e_2)$ sends $e_1 \mapsto -2\epsilon e_2$, $e_2 \mapsto 2\epsilon e_1$, so $\rho(x(s)) = e^{s\rho_\ast(e_1e_2)}$ is the rotation through the angle $2s$ in the $e_1e_2$-plane: the path from $1$ to $-1$ in $\mathrm{Spin}$ lies over the full rotation by $2\pi$. This is the half angle of spin ½ and the sign of a $2\pi$ rotation ([[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]]).
>
> **Step 2** ($\mathrm{Spin}(V)_0$ is a connected matrix Lie group with Lie algebra $\mathfrak{spin}(V)$). $\mathrm{Spin}(V)$ is a matrix Lie group ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]]); its identity component is a subgroup, closed in it ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], 1), hence a matrix Lie group, path-connected by definition. If $e^{sX} \in \mathrm{Spin}(V)$ for all $s$, the path $s \mapsto e^{sX}$ lies in $\mathrm{Spin}(V)_0$; so both groups have the Lie algebra $\mathfrak{spin}(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-14|Theorem §CB.15.14]], 1). Likewise $SO(V)_0$ has the Lie algebra $\mathfrak{so}(V)$.
>
> **Step 3** (the covering). $\rho$ maps the path-connected $\mathrm{Spin}(V)_0$ continuously into $SO(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-12|Theorem §CB.15.12]]) with $\rho(1) = \mathbb 1$, hence into $SO(V)_0$. Its differential $\rho_\ast : \mathfrak{spin}(V) \to \mathfrak{so}(V)$ is a Lie algebra isomorphism (Theorem §CB.15.14, 3). By [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-20|Theorem §CB.3.20]], $\rho : \mathrm{Spin}(V)_0 \to SO(V)_0$ is surjective and a covering map, with kernel $\ker\rho\cap\mathrm{Spin}(V)_0 = \{\pm1\}$ (Theorem §CB.15.12 and Step 1). Each fibre is $\{x, -x\}$ (Theorem §CB.15.12), and $-x \in \mathrm{Spin}(V)_0$ when $x$ is: two-to-one.
>
> **Step 4** ($\mathrm{Spin}(V)_0 = \rho^{-1}(SO(V)_0)$). If $x \in \mathrm{Spin}(V)$ and $\rho(x) \in SO(V)_0$, Step 3 gives $y \in \mathrm{Spin}(V)_0$ with $\rho(y) = \rho(x)$, so $x = \pm y \in \mathrm{Spin}(V)_0$. This is Meinrenken's definition of $\mathrm{Spin}_0$ (the preimage of the identity component), shown connected in his Thm. 4.4.
>
> **Step 5** (definite $V$, $n \ge 2$: $\mathrm{Spin}(V)$ and $SO(V)$ are connected). Now $q(u) = \epsilon$ for every unit vector, and in an orthonormal basis the unit vectors form the sphere $S^{n-1}$, path-connected for $n \ge 2$ (the image of the path-connected $\mathbb R^n\setminus\{0\}$ under $v \mapsto v/|v|$). For $x = u_1\cdots u_{2k} \in \mathrm{Spin}(V)$ choose paths $u_i(s)$ of unit vectors from $u_i$ to $e_1$; then $u_1(s)\cdots u_{2k}(s)$ is a path in $\mathrm{Spin}(V)$ from $x$ to $e_1^{2k} = \epsilon^k = \pm1$, and $\pm1 \in \mathrm{Spin}(V)_0$ (Step 1, $n \ge 2$ definite). So $\mathrm{Spin}(V) = \mathrm{Spin}(V)_0$, and $SO(V) = \rho(\mathrm{Spin}(V))$ is path-connected, $SO(V) = SO(V)_0$.
>
> **Step 6** (the input from topology). For $n \ge 3$, $\pi_1(SO(n)) \cong \mathbb Z_2$ (for $q$ negative definite, $O(V, q) = O(V, -q)$, the same group). For $n = 3$ this is [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], 2 ($SO(3) \cong \mathbb{RP}^3$). For $n \ge 4$ it is **not proved in the vault**: Meinrenken, Ch. 1, Lemma 6.2, proves it from the fibre bundle $SO(n-1) \to SO(n) \to S^{n-1}$ (evaluation at $e_n$) and its long exact sequence of homotopy groups, $\pi_2(S^{n-1}) \to \pi_1(SO(n-1)) \to \pi_1(SO(n)) \to \pi_1(S^{n-1})$, whose outer terms vanish for $n \ge 4$, so $\pi_1(SO(n)) \cong \pi_1(SO(n-1)) \cong \cdots \cong \pi_1(SO(3))$; the exact sequence is A. Hatcher, Algebraic Topology, Thm. 4.41, with Prop. 4.48 for bundles (https://pi.math.cornell.edu/~hatcher/AT/AT.pdf).
> <!-- 2026-12-09: 591/556 checked, no home (survey MATH-SURVEY-591-556.md (ii) 11): 591 §45 has fibrations (Ehresmann's theorem, §45.3, itself unproved there) but no homotopy long exact sequence; n = 3 is Theorem §CB.10.11 with 591 Cor. §44.6. -->
>
> **Step 7** (definite $V$, $n \ge 3$: $\mathrm{Spin}(V)$ is simply connected). Write $p = \rho : E = \mathrm{Spin}(V) \to B = SO(V)$, a covering (Steps 3, 5) with fibre $p^{-1}(\mathbb 1) = \{\pm1\}$ and $E$ path-connected. (a) The lifting correspondence $\phi : \pi_1(B, \mathbb 1) \to \{\pm1\}$ is surjective ([[§32 Lifting and the Fundamental Group of the Circle#^thm-32-4|590 Thm. §32.4]], 1); both sets have two elements (Step 6), so $\phi$ is bijective. (b) Let $\gamma$ be a loop in $E$ at $1$. The lift of $p\circ\gamma$ starting at $1$ is $\gamma$ itself (uniqueness, [[§32 Lifting and the Fundamental Group of the Circle#^lem-32-1|590 Lemma §32.1]]), which ends at $1$; so $\phi([p\circ\gamma]) = 1 = \phi([\text{const}])$ and, $\phi$ being injective, $p\circ\gamma$ is path-homotopic to the constant loop by some $F$. (c) Lift $F$ to $\tilde F$ with $\tilde F(0, 0) = 1$, a path homotopy ([[§32 Lifting and the Fundamental Group of the Circle#^lem-32-2|590 Lemma §32.2]]). Its bottom edge is a lift of $p\circ\gamma$ from $1$, hence $\gamma$; its top edge is a lift of a constant path from $1$, hence constant. So $\gamma$ is path-homotopic to the constant loop: $E$ is simply connected ([[§29 The Fundamental Group#^def-29-3|590 Def. §29.3]]). With Step 3, $\rho : \mathrm{Spin}(V) \to SO(V)$ is a universal covering group ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-18|Def. §CB.3.18]]).
>
> **What the proof shows.**
> - The two-valuedness of spinors is Step 1: the loop of rotations through $0 \dots 2\pi$ lifts to a path from $1$ to $-1$, not to a loop.
> - Simple connectivity needs the topological input of Step 6 and holds for definite $V$; it fails in general for indefinite signature (Meinrenken, after Thm. 4.4: $\pi_1(SO_0(r, s)) = \pi_1(SO(r))\times\pi_1(SO(s))$). For $\mathbb R^{1,3}$, $\mathrm{Spin}(1,3)_0 \cong SL(2, \mathbb C)$ is simply connected by a separate argument (§CB.17).
> - ⚑ By-product (Steps 4–5): $\mathrm{Spin}(V)_0$ is the full preimage of $SO(V)_0$, and $SO(n)$ is connected, both obtained here without fibre bundles.

^pf-cb-15-15

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-7|Def. §CB.15.7]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-12|Theorem §CB.15.12]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-14|Theorem §CB.15.14]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-4|Def. §CB.3.4]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-18|Def. §CB.3.18]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-20|Theorem §CB.3.20]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-11|Theorem §CB.10.11]], [[§32 Lifting and the Fundamental Group of the Circle#^lem-32-1|590 Lemma §32.1]], [[§32 Lifting and the Fundamental Group of the Circle#^lem-32-2|590 Lemma §32.2]], [[§32 Lifting and the Fundamental Group of the Circle#^thm-32-4|590 Thm. §32.4]], [[§29 The Fundamental Group#^def-29-3|590 Def. §29.3]]

## The spinor generators

The course's spinor generators and their two theorems, the Minkowski case of Theorem §CB.15.14 in the physicists' normalization $S^{\mu\nu} = \frac i4[\gamma^\mu, \gamma^\nu] = \frac i2\gamma(e^\mu e^\nu)$ ($\mu \ne \nu$, $e^\mu = g^{\mu\nu}e_\nu$, for the course's module $e_\mu \mapsto \gamma_\mu$ of [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^cau-cb-19-1|Caution: Two Dirac modules, and the sign of γ⁵]]), stated in the course's notation (first written in [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]]):

> [!definition] Definition §CB.15.16: The Spinor Generators
> Given Dirac matrices ([[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-11|Def. §CB.12.11]]), the six **spinor generators** are
>
> $$
> S^{\mu\nu} = \frac i4\,[\gamma^\mu, \gamma^\nu] = -S^{\nu\mu}, \qquad\text{equivalently}\qquad S^{\mu\nu} = \frac i2\bigl(\gamma^\mu\gamma^\nu - g^{\mu\nu}\mathbb 1\bigr) .
> $$
>
> *Source: PS §3.2, eq. (3.23) · PHY 513 Lecture 7, Part B ("Given such $\gamma^\mu$, form a $4\times4$ matrix for each $(\mu\nu)$ pair") · the user's PHY 513 notes, Ch. 8 §8.1 (Definition "The spinor generators", eq. (Sdef)) · Yu §5.1, eqs. (5.8)–(5.9) · the user's pre-course notes, §5.1, eq. (spinor-generators)*

^def-cb-15-16

The second form follows from $\gamma^\nu\gamma^\mu = 2g^{\mu\nu} - \gamma^\mu\gamma^\nu$: $[\gamma^\mu, \gamma^\nu] = 2\gamma^\mu\gamma^\nu - 2g^{\mu\nu}$. For $\mu \ne \nu$, $S^{\mu\nu} = \frac i2\gamma^\mu\gamma^\nu$; $S^{\mu\mu} = 0$. Yu and Peskin–Schroeder also use $\sigma^{\mu\nu} = \frac i2[\gamma^\mu, \gamma^\nu] = 2S^{\mu\nu}$ ([[§C7.6 The Dirac Conjugate and the Bilinears#^def-c7-6-2|Def. §C7.6.2]]).

> [!theorem] Theorem §CB.15.17: The Dirac Matrices Rotate as a Vector
> With the vector generators $(\mathcal J^{\rho\sigma})^\mu{}_\nu = i(g^{\rho\mu}\delta^\sigma{}_\nu - g^{\sigma\mu}\delta^\rho{}_\nu)$ of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]],
>
> $$
> [\gamma^\mu, S^{\rho\sigma}] = (\mathcal J^{\rho\sigma})^\mu{}_\nu\,\gamma^\nu = i\bigl(g^{\mu\rho}\gamma^\sigma - g^{\mu\sigma}\gamma^\rho\bigr) .
> $$
>
> *Source: PHY 513, Problem Set 4, Problem 5(b) (as the user wrote it) · PS §3.2, p. 42 (stated, "with a short computation") · PHY 513 Lecture 8, Part A ("Compute (using Dirac algebra)") · the user's PHY 513 notes, Ch. 8 §8.1 (Derivation "Proof of the claim", Step 1, eq. (gammaS)) · Yu §5.1, eqs. (5.11), (5.24)*

^thm-cb-15-17

> [!derivation]- Derivation
> (The user's solution of Problem Set 4, Problem 5(b).)
>
> **1. Pull out the factor.** By linearity of the commutator, $[\gamma^\mu, S^{\rho\sigma}] = \frac i4[\gamma^\mu, [\gamma^\rho, \gamma^\sigma]]$, and $[\gamma^\mu, [\gamma^\rho, \gamma^\sigma]] = [\gamma^\mu, \gamma^\rho\gamma^\sigma] - [\gamma^\mu, \gamma^\sigma\gamma^\rho]$.
>
> **2. The reordering identity.** For any matrices, $[A, BC] = \{A, B\}C - B\{A, C\}$: the right side is $ABC + BAC - BAC - BCA = ABC - BCA$. Applied to both terms:
>
> $$
> [\gamma^\mu, [\gamma^\rho, \gamma^\sigma]] = \{\gamma^\mu, \gamma^\rho\}\gamma^\sigma - \gamma^\rho\{\gamma^\mu, \gamma^\sigma\} - \{\gamma^\mu, \gamma^\sigma\}\gamma^\rho + \gamma^\sigma\{\gamma^\mu, \gamma^\rho\} .
> $$
>
> **3. Insert the algebra.** Each anticommutator is $2g\,\mathbb 1$, a number times the identity, which commutes with every $\gamma$ and may be moved freely: the four terms are $2g^{\mu\rho}\gamma^\sigma - 2g^{\mu\sigma}\gamma^\rho - 2g^{\mu\sigma}\gamma^\rho + 2g^{\mu\rho}\gamma^\sigma = 4(g^{\mu\rho}\gamma^\sigma - g^{\mu\sigma}\gamma^\rho)$.
>
> **4. Restore the factor and read off J.** $[\gamma^\mu, S^{\rho\sigma}] = \frac i4\cdot4(g^{\mu\rho}\gamma^\sigma - g^{\mu\sigma}\gamma^\rho) = i(g^{\mu\rho}\gamma^\sigma - g^{\mu\sigma}\gamma^\rho)$. Write $\gamma^\sigma = \delta^\sigma{}_\nu\gamma^\nu$, $\gamma^\rho = \delta^\rho{}_\nu\gamma^\nu$ and use $g^{\mu\rho} = g^{\rho\mu}$: $i(g^{\rho\mu}\delta^\sigma{}_\nu - g^{\sigma\mu}\delta^\rho{}_\nu)\gamma^\nu = (\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu$.
>
> **What the derivation shows**
> - The commutator with a spinor generator acts on the *label* $\mu$ of $\gamma^\mu$ exactly as the vector generator acts on a four-vector: the infinitesimal form of "$\gamma^\mu$ is a vector" (finite form, Theorem §CB.19.7).
> - Only the Clifford algebra was used; the result holds in every basis and every dimension $n$.
> - Used next: the Lorentz algebra for $S^{\mu\nu}$ (Theorem §CB.15.18).

^der-cb-15-17

*Uses:* [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^def-cb-12-11|Def. §CB.12.11]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]]

> [!theorem] Theorem §CB.15.18: The Spinor Generators Obey the Lorentz Algebra
>
> $$
> [S^{\mu\nu}, S^{\rho\sigma}] = i\bigl(g^{\nu\rho}S^{\mu\sigma} - g^{\mu\rho}S^{\nu\sigma} - g^{\nu\sigma}S^{\mu\rho} + g^{\mu\sigma}S^{\nu\rho}\bigr) ,
> $$
>
> the relations of [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]] with $\mathcal J \to S$. Hence the $S^{\mu\nu}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]]) are the generators of a representation of the Lorentz algebra on $\mathbb C^n$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-1|Def. §CB.5.1]]).
>
> *Source: PHY 513, Problem Set 4, Problem 5(c) (as the user wrote it) · PS §3.2, p. 40 ("By repeated use of (3.22), it is easy to verify") · PHY 513 Lecture 7, Part B ("Claim: $S^{\mu\nu}$ satisfy Lorentz algebra") · the user's PHY 513 notes, Ch. 8 §8.1 (Derivation "Proof of the claim", Step 2) · Yu §5.1, eq. (5.12)*

^thm-cb-15-18

> [!derivation]- Derivation
> (The user's solution of Problem Set 4, Problem 5(c).)
>
> **1. Pull out the factor.** $[S^{\mu\nu}, S^{\rho\sigma}] = \frac i4X$ with $X \equiv [[\gamma^\mu, \gamma^\nu], S^{\rho\sigma}] = [\gamma^\mu\gamma^\nu, S^{\rho\sigma}] - [\gamma^\nu\gamma^\mu, S^{\rho\sigma}]$.
>
> **2. Product rule.** With $[AB, C] = A[B, C] + [A, C]B$ (expand: $ABC - ACB + ACB - CAB$):
>
> $$
> X = \gamma^\mu[\gamma^\nu, S^{\rho\sigma}] + [\gamma^\mu, S^{\rho\sigma}]\gamma^\nu - \gamma^\nu[\gamma^\mu, S^{\rho\sigma}] - [\gamma^\nu, S^{\rho\sigma}]\gamma^\mu .
> $$
>
> **3. Insert Theorem §CB.15.17.** $[\gamma^\mu, S^{\rho\sigma}] = i(g^{\rho\mu}\gamma^\sigma - g^{\sigma\mu}\gamma^\rho)$ and $[\gamma^\nu, S^{\rho\sigma}] = i(g^{\rho\nu}\gamma^\sigma - g^{\sigma\nu}\gamma^\rho)$. Expanding all four products into eight terms:
>
> $$
> X = i\bigl[g^{\rho\nu}\gamma^\mu\gamma^\sigma - g^{\sigma\nu}\gamma^\mu\gamma^\rho + g^{\rho\mu}\gamma^\sigma\gamma^\nu - g^{\sigma\mu}\gamma^\rho\gamma^\nu - g^{\rho\mu}\gamma^\nu\gamma^\sigma + g^{\sigma\mu}\gamma^\nu\gamma^\rho - g^{\rho\nu}\gamma^\sigma\gamma^\mu + g^{\sigma\nu}\gamma^\rho\gamma^\mu\bigr] .
> $$
>
> **4. Pair into commutators.** First with seventh, second with eighth, third with fifth, fourth with sixth:
>
> $$
> X = i\bigl[g^{\rho\nu}[\gamma^\mu, \gamma^\sigma] - g^{\sigma\nu}[\gamma^\mu, \gamma^\rho] + g^{\rho\mu}[\gamma^\sigma, \gamma^\nu] - g^{\sigma\mu}[\gamma^\rho, \gamma^\nu]\bigr] .
> $$
>
> **5. Back to S.** From Def. §CB.15.16, $[\gamma^a, \gamma^b] = -4iS^{ab}$, so $X = i(-4i)[g^{\rho\nu}S^{\mu\sigma} - g^{\sigma\nu}S^{\mu\rho} + g^{\rho\mu}S^{\sigma\nu} - g^{\sigma\mu}S^{\rho\nu}] = 4[\dots]$.
>
> **6. Restore the factor and reorder.** $[S^{\mu\nu}, S^{\rho\sigma}] = \frac i4X = i(g^{\nu\rho}S^{\mu\sigma} - g^{\nu\sigma}S^{\mu\rho} + g^{\mu\rho}S^{\sigma\nu} - g^{\mu\sigma}S^{\rho\nu})$; with $S^{\sigma\nu} = -S^{\nu\sigma}$, $S^{\rho\nu} = -S^{\nu\rho}$ and the symmetry of $g$ this is $i(g^{\nu\rho}S^{\mu\sigma} - g^{\mu\rho}S^{\nu\sigma} - g^{\nu\sigma}S^{\mu\rho} + g^{\mu\sigma}S^{\nu\rho})$.
>
> **What the derivation shows**
> - The Lorentz algebra of the $S$'s is a consequence of the Clifford algebra alone, through Theorem §CB.15.17: in any dimension and signature, $\frac i4[\gamma, \gamma]$ represents the corresponding orthogonal algebra (PS: in three Euclidean dimensions $\gamma^j = i\sigma^j$ gives $S^{ij} = \frac12\varepsilon^{ijk}\sigma^k$, spin ½, PS (3.24)).
> - This is "the step that makes everything after it legitimate" (the user's notes): exponentiating six matrices gives a representation of the group, up to the global sign of [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-9|Theorem §CB.18.9]], only if they obey its algebra. Yu's route (5.11)–(5.12) is the same computation, with $[S^{\mu\nu}, \gamma^\rho]$ in place of $[\gamma^\mu, S^{\rho\sigma}]$.
> - Used next: the Dirac representation (Def. §C7.3.1).

^der-cb-15-18

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-17|Theorem §CB.15.17]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]]

Their exponentials, the spinor Lorentz matrices:

> [!definition] Definition §CB.15.19: The Spinor Lorentz Matrices
> For real parameters $\omega_{\mu\nu} = -\omega_{\nu\mu}$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-2|Def. §CB.5.2]]) and the spinor generators $S^{\mu\nu}$ of $n\times n$ Dirac matrices ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]]),
>
> $$
> \Lambda_{1/2}(\omega) = \exp\Bigl(-\frac i2\,\omega_{\mu\nu}S^{\mu\nu}\Bigr) \in GL(n, \mathbb C) ,
> $$
>
> the matrix exponential ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-4|Def. §CB.1.4]]) of the representation of the Lorentz algebra of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-18|Theorem §CB.15.18]].
>
> *Source: PS §3.2, eq. (3.30) · PHY 513 Lecture 7, Part B ("Finite Lorentz Transformations in Dirac Representation") · the user's PHY 513 notes, Ch. 8 §8.1 (Definition "The spinor Lorentz transformation $\Lambda_{1/2}$", eq. (Lhalf)) · Yu §5.1, eqs. (5.14), (5.16) · the definition for $n\times n$ matrices written here (the abstract half of the course's Dirac representation) · for $n = 4$ these are the matrices of the course's Dirac representation ([[§C7.3 The Lorentz Action on Spinor Space#^def-c7-3-1|Def. §C7.3.1]]); through the Clifford algebra they are the action of the spin group, $\gamma(x_\omega) = \Lambda_{1/2}(\omega)$ ([[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-3|Theorem §CB.19.3]])*

^def-cb-15-19

The exponent $\omega_{\mu\nu}S^{\mu\nu}$ is linear in the six parameters; $\Lambda_{1/2}$ depends on them nonlinearly (Lecture 7). $\Lambda_{1/2}^{-1}(\omega) = \Lambda_{1/2}(-\omega)$ (Yu (5.16)).

> [!theorem] Theorem §CB.15.20: The Even Subalgebra Is Generated by 𝔰𝔭𝔦𝔫(V)
> Every element of $\mathrm{Cl}^0$ is a linear combination of $1$ and products of elements of $\mathfrak{spin}(V)$. Hence a subspace of a Clifford module is invariant under $\mathrm{Cl}^0$ iff it is invariant under $\mathfrak{spin}(V)$, iff (Theorem §CB.3.10, 2, as $\mathrm{Spin}(V)_0$ is connected) it is invariant under $\mathrm{Spin}(V)_0$.
>
> *Source: written here*

^thm-cb-15-20

> [!proof]- Proof
> **1. Basis of the even part.** By Theorem §CB.13.6, $\mathrm{Cl}^0$ has the basis $e_I$ with $|I| = 2k$ even, $I = \{i_1 < i_2 < \cdots < i_{2k}\}$.
>
> **2. Pairing.** $e_I = (e_{i_1}e_{i_2})(e_{i_3}e_{i_4})\cdots(e_{i_{2k-1}}e_{i_{2k}})$, a product of $k$ elements $e_ie_j$ ($i < j$) of $\mathfrak{spin}(V)$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-13|Def. §CB.15.13]]); for $k = 0$, $e_\varnothing = 1$. So the algebra generated by $1$ and $\mathfrak{spin}(V)$ contains a basis of $\mathrm{Cl}^0$, hence equals $\mathrm{Cl}^0$ (it is contained in $\mathrm{Cl}^0$ by [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]]).
>
> **3. Invariant subspaces.** A subspace invariant under each $\gamma(X)$, $X \in \mathfrak{spin}(V)$, is invariant under their products and sums, hence under $\gamma(\mathrm{Cl}^0)$; the converse is immediate. The passage between $\mathfrak{spin}(V)$ and the connected group $\mathrm{Spin}(V)_0$ is [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], 2, applied to the representation $x \mapsto \gamma(x)$ of $\mathrm{Spin}(V)_0$ whose differential is $\gamma|_{\mathfrak{spin}(V)}$ (Theorem §CB.15.14, 1).

^pf-cb-15-20

*Uses:* [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-6|Theorem §CB.13.6]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-3|Theorem §CB.13.3]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-13|Def. §CB.15.13]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-14|Theorem §CB.15.14]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]]

## Invariant Hermitian forms

> [!theorem] Theorem §CB.15.21: Spin Preserves a Form for Which the Clifford Generators Are Self-Adjoint
> Let $\gamma$ be a complex Clifford module of $(V, q)$ on $W$ and $h$ a nondegenerate Hermitian form on $W$ for which every $\gamma(v)$, $v \in V$, is $h$-self-adjoint ([[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^def-cb-9-5|Def. §CB.9.5]]). Then for $x \in \mathrm{Pin}(V)$
>
> $$
> h(\gamma(x)\chi, \gamma(x)\psi) = N(x)\,h(\chi, \psi)
> $$
>
> ($N$ of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-8|Def. §CB.15.8]]); in particular $\gamma(\mathrm{Spin}(V)_0) \subset U(W, h)$ ([[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^def-cb-9-7|Def. §CB.9.7]]).
>
> *Source: written here · the Dirac case: [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-13|Theorem §CB.19.13]]*

^thm-cb-15-21

> [!proof]- Proof
> For $x = u_1\cdots u_k$, $\gamma(x)^{\dagger_h} = \gamma(u_k)^{\dagger_h}\cdots\gamma(u_1)^{\dagger_h} = \gamma(u_k)\cdots\gamma(u_1) = \gamma(t(x))$ by Theorem §CB.9.6, 2 and self-adjointness. Hence $h(\gamma(x)\chi, \gamma(x)\psi) = h(\chi, \gamma(t(x))\gamma(x)\psi) = h(\chi, \gamma(t(x)x)\psi)$. Now $t(x)x = u_k\cdots u_1u_1\cdots u_k = q(u_1)\cdots q(u_k) = N(x)$ by the computation of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]] (the same collapse, from the inside out). So the right side is $N(x)h(\chi, \psi)$, and $N = 1$ on $\mathrm{Spin}(V)_0$ (Theorem §CB.15.11).

^pf-cb-15-21

*Uses:* [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^thm-cb-9-6|Theorem §CB.9.6]], [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^def-cb-9-5|Def. §CB.9.5]], [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^def-cb-9-7|Def. §CB.9.7]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^lem-cb-15-9|Lemma §CB.15.9]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-11|Theorem §CB.15.11]]

In a Hermitian basis the generators themselves have a simple adjoint, which makes rotations unitary and boosts not (first written for the course's matrices in [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]]):

> [!theorem] Theorem §CB.15.22: Adjoints of the Generators
> 1. For the spinor generators ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]]) of Hermitian Dirac matrices, i.e. in a Hermitian basis ([[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-11|Def. §CB.14.11]]; for the chiral basis, [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^ex-cb-12-13|Example §CB.12.13]]), $S^{\mu\nu\dagger} = \gamma^0S^{\mu\nu}\gamma^0$. In particular $S^{ij}$ commutes with $\gamma^0$ and is Hermitian; $S^{0i}$ anticommutes with $\gamma^0$ and is anti-Hermitian.
> 2. $\Lambda_{1/2}$ ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-19|Def. §CB.15.19]]) is unitary for rotations ($\Lambda_{1/2} = e^{-i\boldsymbol\theta\cdot\mathbf J}$) and Hermitian with the positive eigenvalues $e^{\pm|\boldsymbol\eta|/2}$, hence not unitary, for pure boosts $\Lambda_{1/2} = e^{-i\boldsymbol\eta\cdot\mathbf K}$ with $\boldsymbol\eta \ne 0$; here $J_i = \frac12\varepsilon_{ijk}S^{jk}$, $K_i = S^{0i}$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]). This is the spin-½ case of [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-22|Theorem §CB.7.22]] (used next, for every finite-dimensional representation of the Lorentz group: Theorem §CB.18.15).
>
> *Source: the user's PHY 513 notes, Ch. 8 §8.1 (Derivation "Hermiticity of the Dirac matrices", "Consequence for the generators"; Derivation "What replaces unitarity", Step 1; Caution "Spinor boosts are not unitary") · PHY 513 Lecture 8, Part B (slides "The Hermitean Conjugate Spinor", "The Dirac Conjugate Spinor") · PS §3.2, p. 41 ("The boost generators $S^{0i}$ are not Hermitian") and p. 43*

^thm-cb-15-22

> [!derivation]- Derivation
> **1. Adjoint of a commutator.** $[A, B]^\dagger = (AB - BA)^\dagger = B^\dagger A^\dagger - A^\dagger B^\dagger = [B^\dagger, A^\dagger]$, and the $i$ is conjugated: $S^{\mu\nu\dagger} = -\frac i4[\gamma^{\nu\dagger}, \gamma^{\mu\dagger}]$.
>
> **2. Insert Hermiticity.** With $\gamma^{\mu\dagger} = \gamma^0\gamma^\mu\gamma^0$ (a Hermitian basis, [[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-11|Def. §CB.14.11]]): $[\gamma^0\gamma^\nu\gamma^0, \gamma^0\gamma^\mu\gamma^0] = \gamma^0\gamma^\nu\gamma^0\gamma^0\gamma^\mu\gamma^0 - \gamma^0\gamma^\mu\gamma^0\gamma^0\gamma^\nu\gamma^0 = \gamma^0[\gamma^\nu, \gamma^\mu]\gamma^0$, using $(\gamma^0)^2 = \mathbb 1$ in the middle of each product. So $S^{\mu\nu\dagger} = -\frac i4\gamma^0[\gamma^\nu, \gamma^\mu]\gamma^0 = \frac i4\gamma^0[\gamma^\mu, \gamma^\nu]\gamma^0 = \gamma^0S^{\mu\nu}\gamma^0$.
>
> **3. The two cases.** $S^{ij} = \frac i2\gamma^i\gamma^j$ ($i \ne j$): moving $\gamma^0$ through two $\gamma$'s gives $(-1)^2$, so $\gamma^0S^{ij} = S^{ij}\gamma^0$ and $S^{ij\dagger} = S^{ij}(\gamma^0)^2 = S^{ij}$. $S^{0i} = \frac i2\gamma^0\gamma^i$: $\gamma^0$ anticommutes with $\gamma^i$ and commutes with itself, so $\gamma^0S^{0i} = -S^{0i}\gamma^0$ and $S^{0i\dagger} = -S^{0i}$.
>
> **4. Part 2.** With $J_i = \frac12\varepsilon_{ijk}S^{jk}$, $K_i = S^{0i}$ ([[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]]) and $\theta_i = \frac12\varepsilon_{ijk}\omega_{jk}$, $\eta_i = \omega_{0i}$, the exponent of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-19|Def. §CB.15.19]] is $-\frac i2\omega_{\mu\nu}S^{\mu\nu} = -i\omega_{0i}S^{0i} - \frac i2\omega_{ij}S^{ij} = -i\boldsymbol\eta\cdot\mathbf K - i\boldsymbol\theta\cdot\mathbf J$. By step 3, $\mathbf J$ is Hermitian and $\mathbf K$ anti-Hermitian. For a rotation ($\boldsymbol\eta = 0$), $\Lambda_{1/2} = e^{-iX}$ with $X = \boldsymbol\theta\cdot\mathbf J$ Hermitian: $(e^{-iX})^\dagger = e^{iX} = (e^{-iX})^{-1}$, unitary. For a pure boost ($\boldsymbol\theta = 0$), $\Lambda_{1/2} = e^H$ with
>
> $$
> H = -i\boldsymbol\eta\cdot\mathbf K = -i\eta_i\cdot\tfrac i2\gamma^0\gamma^i = \tfrac12\eta_i\gamma^0\gamma^i, \qquad H^\dagger = H, \qquad H^2 = \tfrac14\eta_i\eta_j\,\gamma^0\gamma^i\gamma^0\gamma^j = -\tfrac14\eta_i\eta_j\,\gamma^i\gamma^j = -\tfrac14\eta_i\eta_j\,g^{ij}\,\mathbb 1 = \tfrac14|\boldsymbol\eta|^2\,\mathbb 1 ,
> $$
>
> using $\gamma^0\gamma^i\gamma^0 = -\gamma^i$, the symmetry of $\eta_i\eta_j$ (only $\frac12\{\gamma^i, \gamma^j\} = g^{ij}\mathbb 1$ survives, [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-12|Theorem §CB.12.12]], 3) and $g^{ij} = -\delta^{ij}$. So $H$ is Hermitian with eigenvalues $\pm\frac12|\boldsymbol\eta|$, and summing the exponential series with $H^2 = \frac14|\boldsymbol\eta|^2\mathbb 1$,
>
> $$
> \Lambda_{1/2} = e^H = \cosh\tfrac{|\boldsymbol\eta|}2\,\mathbb 1 + \frac{2}{|\boldsymbol\eta|}\sinh\tfrac{|\boldsymbol\eta|}2\;H ,
> $$
>
> a Hermitian matrix with eigenvalues $e^{\pm|\boldsymbol\eta|/2} > 0$. It is unitary iff $\Lambda_{1/2}^\dagger\Lambda_{1/2} = e^{2H} = \mathbb 1$, iff $e^{\pm|\boldsymbol\eta|} = 1$, iff $\boldsymbol\eta = 0$.
>
> **What the derivation shows**
> - In the chiral basis step 3 is visible in [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-2|Theorem §C7.3.2]]: $\frac12\Sigma^k$ is Hermitian, $-\frac i2\operatorname{diag}(\sigma^i, -\sigma^i)$ anti-Hermitian.
> - Used next: that no finite-dimensional representation of the Lorentz group with a nonzero boost generator is unitary is [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-15|Theorem §CB.18.15]]; step 4 is its spin-½ instance, computed directly.
> - $\gamma^0$ turns the adjoint into the inverse: $\Lambda_{1/2}^\dagger = \gamma^0\Lambda_{1/2}^{-1}\gamma^0$, so the form $\chi^\dagger\gamma^0\psi$ is invariant where $\chi^\dagger\psi$ is not ([[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups|§CB.9]]; for the course's matrices, [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-13|Theorem §CB.19.13]]). The physical reading is [[§C7.3 The Lorentz Action on Spinor Space#^rem-c7-3-2|§C7.3, Remark: Spinor boosts are not unitary]].

^der-cb-15-22

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-16|Def. §CB.15.16]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^def-cb-14-11|Def. §CB.14.11]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^ex-cb-12-13|Example §CB.12.13]], [[§CB.12 Clifford Algebras꞉ Definition, Universal Property and Clifford Modules#^thm-cb-12-12|Theorem §CB.12.12]], [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^def-cb-5-4|Def. §CB.5.4]], [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-19|Def. §CB.15.19]]

## Spinor representations and the TA's theorem

> [!definition] Definition §CB.15.23: Spinorial and Tensorial Representations
> Let $\mathrm{Spin}(V)_0$ contain $-1$ (Theorem §CB.15.15). A representation $D$ of $\mathrm{Spin}(V)_0$ is **tensorial** if $D(-1) = \mathbb 1$ (equivalently, [[§CB.11 Characters, Clebsch–Gordan, Descent and Integer Spin#^thm-cb-11-10|Theorem §CB.11.10]], it comes from a representation of $SO(V)_0$) and **spinorial** if $D(-1) = -\mathbb 1$.
>
> *Source: written here · for the Lorentz group these are the course's tensor and spinor representations ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-27|Def. §CB.15.27]]), detected by the rotation through $2\pi$*

^def-cb-15-23

> [!definition] Definition §CB.15.24: Spinor Representation
> The **spinor representation** of $\mathrm{Spin}(V)$ is the restriction $x \mapsto \gamma(x)$ of an irreducible complex Clifford module $\gamma$ on $S$ ([[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-8|Theorem §CB.14.8]]) to $\mathrm{Spin}(V) \subset \mathrm{Cl}$. Its differential is $\gamma|_{\mathfrak{spin}(V)}$ (Theorem §CB.15.14).
>
> *Source: Figueroa-O'Farrill, Spin Geometry, Def. 3.7 and §3.3 · Woit, Ch. 31, Ch. 41*

^def-cb-15-24

> [!definition] Definition §CB.15.25: Half-Spin Representations
> For $n$ even, the **half-spin representations** of $\mathrm{Spin}(V)$ are the restrictions of the spinor representation ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-24|Def. §CB.15.24]]) to $S^\pm$, the $\pm1$ eigenspaces of $\omega_{\mathbb C}$ ([[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-20|Theorem §CB.14.20]]). For $\mathbb R^{1,3}$, which of them is the course's left-handed $(\frac12, 0)$: [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^cau-cb-19-1|§CB.19, Caution: Two Dirac modules, and the sign of γ⁵]].
>
> *Source: Figueroa-O'Farrill, Spin Geometry, Def. 3.7 and §3.3 · Woit, Ch. 31, Ch. 41*

^def-cb-15-25

> [!theorem] Theorem §CB.15.26: Every Representation Splits into a Tensorial and a Spinorial Part
> Every finite-dimensional representation $W$ of $\mathrm{Spin}(V)_0$ is $W = W_+\oplus W_-$ with $W_\pm = \{w : D(-1)w = \pm w\}$ invariant, $W_+$ tensorial and $W_-$ spinorial ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-23|Def. §CB.15.23]]); an irreducible representation is one or the other.
>
> *Source: written here · the Lorentz case: [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-11|Theorem §CB.18.11]]*

^thm-cb-15-26

> [!proof]- Proof
> **1. Projections.** $P = D(-1)$ satisfies $P^2 = D((-1)^2) = D(1) = \mathbb 1$. Put $P_\pm = \frac12(\mathbb 1 \pm P)$: $P_+ + P_- = \mathbb 1$, $P_\pm^2 = \frac14(\mathbb 1 \pm 2P + P^2) = \frac14(2\mathbb 1 \pm 2P) = P_\pm$, and $P_+P_- = \frac14(\mathbb 1 - P^2) = 0$. So $W = P_+W\oplus P_-W$, and $PP_\pm = \pm P_\pm$ shows $P_\pm W = W_\pm$.
>
> **2. Invariance.** $-1$ is central in $\mathrm{Spin}(V)_0$ (it is a real number in $\mathrm{Cl}$), so $D(g)P = PD(g)$ and $D(g)$ maps each eigenspace of $P$ into itself.
>
> **3. Irreducible case.** If $W$ is irreducible, one of the invariant subspaces $W_\pm$ is $0$ and the other is $W$.

^pf-cb-15-26

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-23|Def. §CB.15.23]]

The course's definition for the Lorentz algebra, by the sign of the rotation through $2\pi$ (Definition §CB.15.23 above identifies it with the tensorial/spinorial dichotomy, $e^{-2\pi iJ_3}$ being the image of $-1$); the course says *tensor* and *spinor representation*, CB says tensorial and spinorial, so that "the spinor representation" keeps the meaning of Definition §CB.15.24:

> [!definition] Definition §CB.15.27: Tensorial and Spinorial Representations of the Lorentz Algebra
> A finite-dimensional representation of the Lorentz algebra ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-7|Def. §CB.3.7]]; the algebra: [[§CB.5 The Lorentz Algebra꞉ Generators and Commutation Relations#^thm-cb-5-7|Theorem §CB.5.7]]) is **tensorial** (the course: a *tensor representation*) if the rotation by $2\pi$ about the $3$-axis, $e^{-2\pi iJ_3}$ with $J_3$ its rotation generator, acts on it as $+\mathbb 1$, and **spinorial** (the course: a *spinor representation*) if it acts as $-\mathbb 1$. A vector of a spinorial representation is a **spinor**; a field whose index carries one is a spinor field.
>
> *Source: Yu, opening of Ch. 5 (p. 157: the spinor representation is a projective representation of $SO^+(1,3)$ and a linear representation of the covering group $SL(2, \mathbb C)$) · the user's PHY 513 notes, Ch. 7 §7.4.4 ("bosonic" and "fermionic" representations: "return to themselves after a full turn", "change sign") · the definition by the sign of the $2\pi$ rotation written here*

^def-cb-15-27

> [!caution] Caution: The spinor representation and a spinor representation
> Two meanings are in use, and CB gives each its own name. *The* spinor representation ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-24|Def. §CB.15.24]]) is one specific representation of $\mathrm{Spin}(V)$: an irreducible complex Clifford module restricted to the group; for $\mathbb R^{1,3}$ it is the Dirac representation. *A* spinor representation in the course's sense ([[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-27|Def. §CB.15.27]]) is any representation on which the rotation by $2\pi$ acts as $-\mathbb 1$, that is, any spinorial representation of [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^def-cb-15-23|Def. §CB.15.23]]; CB calls these **spinorial** and keeps "spinor representation" for the first meaning, while the physics sections keep the course's word ([[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|Theorem §C5.2.6]]). There are infinitely many inequivalent ones (for the Lorentz group, every $(j_+, j_-)$ of §CB.18 with $j_+ + j_-$ half-integer). The first is one of the second, because $\gamma(-1) = -\mathbb 1$ in every Clifford module. The TA's theorem (Theorem §CB.19.17) is about the first meaning: the Clifford modules restricted to the spin group are exactly sums of copies of *the* spinor representation, and every spinorial representation lies in the spinor representation tensored with a tensorial one.
>
> *Source: written here, from the two definitions*

^cau-cb-15-1

That every finite-dimensional representation of the Lorentz algebra splits into a tensorial and a spinorial part, read on the labels $(j_+, j_-)$, is [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-11|Theorem §CB.18.11]] in [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)|§CB.18]].

The TA's theorem in general — Clifford modules restricted to $\mathrm{Spin}(V)_0$ are exactly the spinor representations, and every spinorial representation lies in spinor ⊗ tensor (PHY 513 TA, oral remark, Oct 2026) — is [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]], stated and proved at the end of [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵|§CB.19]], after the cases $n = 3$ ([[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-6|Theorem §CB.16.6]]) and $\mathbb R^{1,3}$ ([[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-15|Theorems §CB.19.15]]–[[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-16|§CB.19.16]]) that its proof uses.

> [!theorem] Theorem §CB.15.28: Clifford Multiplication Is Spin-Equivariant
> For a Clifford module $\gamma$ on $W$, $x \in \mathrm{Spin}(V)$ and $v \in V$:
>
> $$
> \gamma(x)\,\gamma(v)\,\gamma(x)^{-1} = \gamma\bigl(\rho(x)v\bigr) .
> $$
>
> So the map $V\otimes W \to W$, $v\otimes w \mapsto \gamma(v)w$, is an intertwiner ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]) from $\rho\otimes\gamma|_{\mathrm{Spin}}$ to $\gamma|_{\mathrm{Spin}}$; equivalently $\gamma \in V'\otimes\operatorname{End}(W)$ is an invariant tensor ([[§CB.8 New Representations from Old꞉ Tensor Products, Duals, Conjugates and Invariant Tensors#^def-cb-8-10|Def. §CB.8.10]]). For $n$ even it maps $V\otimes S^\pm$ to $S^\mp$.
>
> *Source: written here · the Dirac case: [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-7|Theorem §CB.19.7]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-8|Theorem §CB.19.8]]*

^thm-cb-15-28

> [!proof]- Proof
> $\gamma$ is an algebra homomorphism, so $\gamma(x)\gamma(v)\gamma(x)^{-1} = \gamma(xvx^{-1})$, and $xvx^{-1} = \rho(x)v$ for even $x$ (Theorem §CB.15.10, 2). For $v\otimes w$: $\gamma(x)\bigl(\gamma(v)w\bigr) = \gamma(\rho(x)v)\gamma(x)w$, which is the intertwining property. For $n$ even, $\gamma(v)$ maps $S^\pm$ to $S^\mp$ because $\omega_{\mathbb C}$ anticommutes with $v$ ([[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], 3).

^pf-cb-15-28

*Uses:* [[§CB.15 The Spin Group and the Double Cover Spin(V) → SO(V)#^thm-cb-15-10|Theorem §CB.15.10]], [[§CB.13 Clifford Algebras꞉ Grading, Basis and the Volume Element#^thm-cb-13-13|Theorem §CB.13.13]], [[§CB.14 Complex Clifford Algebras and Clifford Modules#^thm-cb-14-20|Theorem §CB.14.20]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^def-cb-7-2|Def. §CB.7.2]]

> [!remark]- Connections
> - The reflections of Theorem §CB.15.4 are the Clifford form of the parity and time-reversal matrices: a single vector $e_0$ or $e_i$ acts as a reflection, which is why discrete Lorentz transformations act on spinors by single $\gamma$ matrices ([[§C17.1 Discrete Lorentz Transformations#^def-c17-1-2|Def. §C17.1.2]]; [[§C17.3 Parity on States, Spinors and the Dirac Field|§C17.3]]).
> - Theorem §CB.15.21 explains why $\bar\psi\psi$ is a scalar while $\psi^\dagger\psi$ is not: the Dirac form makes $\gamma(v)$ self-adjoint and is therefore preserved by $\mathrm{Spin}(1,3)_0$, whereas no positive form is ([[§C7.6 The Dirac Conjugate and the Bilinears#^rem-c7-6-1|§C7.6, Remark: Why ψ†ψ is not a scalar]]).
> - The Clifford algebra is the multiplication rule of a "square root of the metric", and the Lorentz algebra follows from it: in every dimension and signature $\frac i4[\gamma, \gamma]$ represents the orthogonal algebra, with spin ½ for rotations in three dimensions as the case $\gamma^j = i\sigma^j$ — [[§C5.1 Rotations and the Angular-Momentum Commutation Relations#^thm-c5-1-4|QM Theorem §C5.1.4]], [[§B6.1 Spin One-Half and the Pauli Matrices#^thm-b6-1-4|QM Theorem §B6.1.4]].
> - **Used in**: Theorem §CB.15.4 — [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-12|Theorem §CB.17.12]]; Definition §CB.15.7 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-12|Theorem §CB.17.12]]; Theorem §CB.15.10 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-12|Theorem §CB.17.12]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-9|Theorem §CB.19.9]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-14|Theorem §CB.19.14]]; Theorem §CB.15.11 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]]; Theorem §CB.15.12 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]]; Definition §CB.15.13 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-4|Theorem §CB.16.4]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-13|Theorem §CB.17.13]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-3|Theorem §CB.19.3]]; Theorem §CB.15.14 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-4|Theorem §CB.16.4]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-13|Theorem §CB.17.13]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-3|Theorem §CB.19.3]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Theorem §CB.15.15 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-3|Theorem §CB.16.3]], [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-4|Theorem §CB.16.4]], [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-12|Theorem §CB.17.12]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Definition §CB.15.16 — [[§C1.7 Infinitesimal Lorentz Transformations and Generators|§C1.7]] (cited in [[§C1.7 Infinitesimal Lorentz Transformations and Generators#^rem-c1-7-3|§C1.7, Remark: Why generators]]; Mathematical background), [[§C2.1 Fields and Their Transformation Laws|§C2.1]] (Mathematical background; Connections), [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (cited in [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^def-c5-1-2|Def. §C5.1.2]]), [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (Mathematical background), [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation|§C7.0]] (cited in [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^rem-c7-0-2|§C7.0, ★ Remark: What the Clifford relation induces]], [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^rem-c7-0-3|§C7.0, Remark: Four jobs of the γ's]]; Mathematical background), [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (cited in [[§C7.3 The Lorentz Action on Spinor Space#^def-c7-3-1|Def. §C7.3.1]]; Mathematical background), [[§C7.5 Chirality and Weyl Spinors|§C7.5]] (Mathematical background), [[§C7.6 The Dirac Conjugate and the Bilinears|§C7.6]] (Mathematical background), [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field|§C7.9]] (Mathematical background), [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost|§C7.10]] (Mathematical background), [[§C8.7 Wightman Functions, the Anticommutator Function and Microcausality|§C8.7]] (cited in [[§C8.7 Wightman Functions, the Anticommutator Function and Microcausality#^cau-c8-7-1|§C8.7, Caution: The letter S]]; Mathematical background), [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-2|Theorem §CB.19.2]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-4|Theorem §CB.19.4]], [[§CB.20 The Lorentz Case IV꞉ Charge Conjugation and the Real Structure#^thm-cb-20-4|Theorem §CB.20.4]]; Theorem §CB.15.17 — [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (restated in physics form as [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C7.4 SL(2,C) and the Group Action on Spinor Space|§C7.4]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C7.6 The Dirac Conjugate and the Bilinears|§C7.6]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C7.7 The Dirac Equation and Its Lagrangian|§C7.7]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C7.12 Normalization and Spin Sums|§C7.12]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C17.4 Fermion Bilinears under Parity|§C17.4]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-7|Theorem §CB.19.7]]; Theorem §CB.15.18 — [[§C5.3 How Fields Transform under the Lorentz Group|§C5.3]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (restated in physics form as [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|Theorem §C7.3.1]]; Mathematical background), [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-4|Theorem §CB.19.4]], [[§C13.2★ The Dirac Equation|QM §C13.2★]] (cited in [[§C13.2★ The Dirac Equation#^rem-c13-2-4|QM §C13.2, Remark: Lorentz covariance and the rapidity]]), [[§B1.2 Lorentz Transformations and the Lorentz Group|REL §B1.2]] (Connections); Definition §CB.15.19 — [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (cited in [[§C7.3 The Lorentz Action on Spinor Space#^def-c7-3-1|Def. §C7.3.1]]; Mathematical background), [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-3|Theorem §CB.19.3]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-4|Theorem §CB.19.4]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-5|Theorem §CB.19.5]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-7|Theorem §CB.19.7]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-8|Theorem §CB.19.8]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-13|Theorem §CB.19.13]], [[§CB.20 The Lorentz Case IV꞉ Charge Conjugation and the Real Structure#^thm-cb-20-4|Theorem §CB.20.4]]; Theorem §CB.15.20 — [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Theorem §CB.15.21 — [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-14|Theorem §CB.19.14]]; Theorem §CB.15.22 — [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (restated in physics form as [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-5|Theorem §C7.3.5]]; Mathematical background), [[§C7.4 SL(2,C) and the Group Action on Spinor Space|§C7.4]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-5|Theorem §C7.3.5]]; Mathematical background), [[§C7.6 The Dirac Conjugate and the Bilinears|§C7.6]] (physics form: [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-5|Theorem §C7.3.5]]; Mathematical background), [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-13|Theorem §CB.19.13]]; Definition §CB.15.23 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-5|Theorem §CB.16.5]], [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-16|Theorem §CB.18.16]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Definition §CB.15.24 — [[§CB.16 Three Dimensions꞉ Cl(3), Spin(3) = SU(2) and Spin One-Half#^thm-cb-16-5|Theorem §CB.16.5]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Definition §CB.15.25 — [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^cau-cb-19-1|§CB.19, Caution: Two Dirac modules, and the sign of γ⁵]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-17|Theorem §CB.19.17]]; Definition §CB.15.27 — [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields|§C5.2]] (restated in physics form as [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|Theorem §C5.2.6]]; Mathematical background), [[§C7.3 The Lorentz Action on Spinor Space|§C7.3]] (physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|Theorem §C5.2.6]]; Mathematical background; Connections), [[§C7.4 SL(2,C) and the Group Action on Spinor Space|§C7.4]] (physics form: [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|Theorem §C5.2.6]]; Mathematical background), [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-11|Theorem §CB.18.11]], [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-4|Theorem §CB.19.4]]; Theorem §CB.15.28 — [[§CB.19 The Lorentz Case III꞉ the Dirac Module, Half-Spin Representations and γ⁵#^thm-cb-19-9|Theorem §CB.19.9]].
