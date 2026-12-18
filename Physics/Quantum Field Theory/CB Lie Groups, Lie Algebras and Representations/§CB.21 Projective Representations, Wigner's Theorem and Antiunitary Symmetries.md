---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CB
section: CB.21
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CB.20 The Lorentz Case IV꞉ Charge Conjugation and the Real Structure]] · ↑ [[· CB Lie Groups, Lie Algebras and Representations]] · [[§CB.22★ The Poincaré Group and Induced Representations]] →

*Sources: R. Simon, N. Mukunda, S. Chaturvedi, V. Srinivasan, arXiv:0808.0779, §III (https://arxiv.org/abs/0808.0779) · V. Bargmann, J. Math. Phys. 5 (1964) 862 and Ann. of Math. 59 (1954) 1 · V. Moretti, arXiv:1508.06951, §3.6 (https://arxiv.org/abs/1508.06951) · B. C. Hall, Quantum Theory for Mathematicians, §16.7.3, §16.9.2 · Quantum Mechanics §C8.1★, §C8.3★ (Sakurai) · Yu Zhao-Huan, 量子场论讲义, §3.3.1, §9.1.2 · the user's PHY 513 notes, Ch. 7 §§7.2, 7.6 · the user's pre-course notes (Weinberg vol. 1, §2.2, App. 2.A; §2.7, App. 2.B, as cited there) · the rest written here.*

Why are the symmetries of quantum mechanics represented by unitary or antiunitary operators, why only up to a phase, and why does that allow, and require, the covering groups SU(2) and SL(2, ℂ)? States are rays, so a symmetry is a map of rays that preserves transition probabilities. Wigner's theorem lifts it to a unitary or antiunitary operator, unique up to a phase (proved here; Quantum Mechanics states it, [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-1|QM Theorem §C8.1.1]]). A group of symmetries then becomes a projective representation, which for connected groups is unitary and, in finite dimension, lifts to a genuine representation of the universal cover. Groups containing time reversal need antiunitary elements, whose squares are $\pm1$. The section builds on [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings|§CB.3]] (universal covers, the Lie correspondence) and the course's projective representations ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]]).

## Rays and Wigner's theorem

> [!definition] Definition §CB.21.1: Ray Space and Transition Probability
> For a complex Hilbert space $\mathcal H$, the **ray space** $P(\mathcal H)$ is the set of one-dimensional subspaces $[\psi] = \mathbb C\psi$, $\psi \ne 0$. The **transition probability** of two rays is $\bigl|\langle\psi, \phi\rangle\bigr|^2/(\|\psi\|^2\|\phi\|^2)$, independent of the representatives.
>
> *Source: Woit, §7.4 "Complex projective space" (the space of rays as the quotient of the nonzero vectors by nonzero complex multiples, for $\mathcal H = \mathbb C^2$) · Quantum Mechanics §C8.1★ (transition probabilities)*

^def-cb-21-1

> [!definition] Definition §CB.21.2: Wigner Symmetry
> A **Wigner symmetry** of $\mathcal H$ is a bijection $T : P(\mathcal H) \to P(\mathcal H)$ that preserves transition probabilities ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-1|Def. §CB.21.1]]). An operator $U$ **induces** $T$ if $T[\psi] = [U\psi]$ for all $\psi \ne 0$.
>
> *Source: Quantum Mechanics §C8.1★ · written here*

^def-cb-21-2

Antilinear and antiunitary operators and their structure, first stated in Quantum Mechanics ([[§C8.3★ Time Reversal|QM §C8.3★]], from Sakurai §4.4) and restated here with their proofs in the notation of this section. $\mathcal H$ is a complex Hilbert space, $\langle\cdot, \cdot\rangle$ linear in the second slot:

> [!definition] Definition §CB.21.3: Antilinear Operator
> A map $A : \mathcal H \to \mathcal H$ is **antilinear** if $A(c_1\psi_1 + c_2\psi_2) = \bar c_1A\psi_1 + \bar c_2A\psi_2$ for all $c_1, c_2 \in \mathbb C$ and $\psi_1, \psi_2 \in \mathcal H$.
>
> *Source: Sakurai §4.4.1, Definition 1, eq. (4.116b) · the course's version: [[§C8.3★ Time Reversal#^def-c8-3-1|QM Def. §C8.3.1]] (in ket notation, together with the next two definitions)*

^def-cb-21-3

> [!definition] Definition §CB.21.4: Antiunitary Operator
> An antilinear ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-3|Def. §CB.21.3]]) bijection $U : \mathcal H \to \mathcal H$ is **antiunitary** if $\langle U\psi, U\phi\rangle = \overline{\langle\psi, \phi\rangle} = \langle\phi, \psi\rangle$ for all $\psi, \phi \in \mathcal H$.
>
> *Source: Sakurai §4.4.1, Definition 1, eq. (4.116a) · the course's version: [[§C8.3★ Time Reversal#^def-c8-3-1|QM Def. §C8.3.1]]*

^def-cb-21-4

> [!definition] Definition §CB.21.5: Complex Conjugation in an Orthonormal Basis
> For an orthonormal basis $\{e_n\}$ of $\mathcal H$, the **complex conjugation** $K$ in that basis conjugates the expansion coefficients and fixes the basis vectors: $K\sum_nc_ne_n = \sum_n\bar c_ne_n$. $K$ depends on the basis.
>
> An orthonormal basis exists in every Hilbert space, of any cardinality ([[§28 Existence of Orthonormal Bases and Separability#^thm-28-1|556 Thm. §28.1]]); only countably many $c_n$ of a vector are nonzero ([[§27 Orthonormal Sets and Bases#^prop-27-4|556 Prop. §27.4]]), and $\sum_n\bar c_ne_n$ converges because its partial sums are Cauchy, $\|\sum_{n=N}^M\bar c_ne_n\|^2 = \sum_{n=N}^M|c_n|^2$ ([[§27 Orthonormal Sets and Bases#^lem-27-1|556 Lemma §27.1]]), with $\sum_n|c_n|^2 = \|\psi\|^2 < \infty$ (Parseval, [[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]]; the argument of [[§27 Orthonormal Sets and Bases#^prop-27-6|556 Prop. §27.6]]).
>
> *Source: Sakurai §4.4.1, eqs. (4.118)–(4.121) · 556 for the existence of the basis and the convergence ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^cau-cb-21-1|§CB.21, Caution: Which slot of the inner product is linear]] for 556's order of the slots) · the course's version: [[§C8.3★ Time Reversal#^def-c8-3-1|QM Def. §C8.3.1]] (with the example of the two $S_y$ eigenkets, exchanged by $K$ in the $S_z$ basis)*

^def-cb-21-5

> [!caution] Caution: Which slot of the inner product is linear
> This section, the Hermitian forms of [[§CB.9 Hermitian Forms, Signature and Pseudo-Unitary Groups#^def-cb-9-1|Def. §CB.9.1]] and all bras and kets are linear in the second slot and conjugate-linear in the first. MATH 556 (Lax) is the reverse: its $(x, y)$ is linear in $x$ and conjugate-linear in $y$ ([[§22 Definition and Examples#^def-22-1|556 Def. §22.1]]), as is [[§20 Inner Products and Norms#^ladr-6-2|LADR Def. 6.2]]. 556's own bridge is [[§57 Bras, Kets, and the Riesz Map#^def-57-1|556 Def. §57.1]], $\langle a|x\rangle := (x, a)$: read $(x, y)_{556}$ as $\langle y, x\rangle$ here. So the expansion coefficient $(x, e_\alpha)$ of [[§27 Orthonormal Sets and Bases#^def-27-5|556 Def. §27.5]] is $\langle e_\alpha, x\rangle$, Parseval's equality ([[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]], 3) reads $\|x\|^2 = \sum_\alpha|\langle e_\alpha, x\rangle|^2$, and the Riesz functional $\ell(x) = (x, a)$ of [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|556 Thm. §26.5]] is $\ell(x) = \langle a, x\rangle$; the Riesz map $a \mapsto \ell$ is conjugate-linear in both conventions ([[§57 Bras, Kets, and the Riesz Map#^thm-57-1|556 Thm. §57.1]], 2). Statements that use only norms, moduli of inner products or orthogonality (orthonormal bases, Parseval, [[§28 Existence of Orthonormal Bases and Separability#^lem-28-4|556 Lemma §28.4]]) read the same in both.
>
> *Source: 556 (Lax, §6.1) against the physics convention of Sakurai §1.2 used in this section · the bridge 556 Def. §57.1*

^cau-cb-21-1

> [!theorem] Theorem §CB.21.6: Structure of Antiunitary Operators
> 1. The complex conjugation $K$ in an orthonormal basis ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-5|Def. §CB.21.5]]) is antiunitary ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]) and $K^2 = \mathbb 1$. For every unitary $V$, $VK$ is antiunitary; conversely every antiunitary $U$ is of this form, $U = VK$ with $V = UK$ unitary.
> 2. The product of two antiunitary operators is unitary; the product of an antiunitary and a unitary operator, in either order, is antiunitary.
>
> *Source: Sakurai §4.4.1, eqs. (4.117), (4.122)–(4.124) · the course's version: [[§C8.3★ Time Reversal#^thm-c8-3-1|QM Theorem §C8.3.1]], 1–2, the same statements in ket notation (QM adds the matrix-element identity used for time reversal)*

^thm-cb-21-6

> [!proof]- Proof
> *The derivation of QM Theorem §C8.3.1, parts 1–2, in the notation of this section ($\langle\cdot, \cdot\rangle$ for the bra-ket, $V$ for the unitary, $U$ for the antiunitary operator).*
>
> *1.* Antilinearity of $K$ is its definition read on $c_1\psi_1 + c_2\psi_2$ (Sakurai (4.118)). With $\psi = \sum c_ne_n$, $\phi = \sum d_ne_n$: $\langle K\phi, K\psi\rangle = \sum d_n\bar c_n = \overline{\sum\bar d_nc_n} = \overline{\langle\phi, \psi\rangle}$, and $K^2 = \mathbb 1$ (so $K$ is a bijection). For $U = VK$: $U(c\psi) = V(\bar cK\psi) = \bar c\,U\psi$ (4.122), and $\langle U\phi, U\psi\rangle = \langle K\phi, V^\dagger VK\psi\rangle = \overline{\langle\phi, \psi\rangle}$ (Sakurai checks this by expanding both vectors, (4.123)–(4.124)). Conversely, $V = UK$ is linear (two conjugations cancel) and $\langle UK\phi, UK\psi\rangle = \overline{\langle K\phi, K\psi\rangle} = \langle\phi, \psi\rangle$, so it is unitary, and $U = UK^2 = VK$.
>
> *2.* Two antilinear factors give a linear product, which preserves inner products by applying the antiunitarity condition ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]) twice; one antilinear factor leaves the product antilinear, and the inner product is conjugated once.
>
> **What the proof shows**
> - Every antiunitary operator is "complex conjugation followed by a unitary", in any orthonormal basis: the antiunitary operators form the second coset of the unitary group, and products of two of them fall back into it (used for Wigner's theorem below and for $\Theta^2$).
> - Equivalence: this is [[§C8.3★ Time Reversal#^thm-c8-3-1|QM Theorem §C8.3.1]], 1–2, with kets $|\alpha\rangle$ written as vectors $\psi$; QM's part 3 (the matrix-element identity (4.139)) is not needed here.

^pf-cb-21-6

*Uses:* [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-3|Def. §CB.21.3]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-5|Def. §CB.21.5]]

> [!theorem] Theorem §CB.21.7: Wigner's Theorem
> Every Wigner symmetry $T$ of a complex Hilbert space $\mathcal H$ ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-2|Def. §CB.21.2]]) is induced by an operator $U$ that is either unitary or antiunitary ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]). $U$ is unique up to a phase $e^{i\alpha}$ among operators of the same kind. If $\dim\mathcal H \ge 2$ the kind (unitary or antiunitary) is determined by $T$, so $U$ is unique up to a phase; if $\dim\mathcal H = 1$, the only Wigner symmetry is the identity, induced by $\mathbb 1$ and by an antiunitary operator.
>
> *Source: R. Simon, N. Mukunda, S. Chaturvedi, V. Srinivasan, "Two elementary proofs of the Wigner theorem on symmetry in quantum mechanics", Phys. Lett. A 372 (2008) 6847, arXiv:0808.0779, §III, Steps 1–6 (https://arxiv.org/abs/0808.0779) · the original complete proof: V. Bargmann, "Note on Wigner's theorem on symmetry operations", J. Math. Phys. 5 (1964) 862–868 · Weinberg vol. 1, App. 2.A, as cited in the user's pre-course notes · the Hilbert-space facts used in Steps 1–2 (existence of an orthonormal basis, Parseval, isometries): [[§28 Existence of Orthonormal Bases and Separability#^thm-28-1|556 Thm. §28.1]], [[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]], [[§28 Existence of Orthonormal Bases and Separability#^lem-28-4|556 Lemma §28.4]] · the uniqueness written here · stated without proof in [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-1|QM Theorem §C8.1.1]]*

^thm-cb-21-7

> [!proof]- Proof
> Notation: $\langle\cdot, \cdot\rangle$ is linear in the second slot (MATH 556, cited below, uses the other order: [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^cau-cb-21-1|§CB.21, Caution: Which slot of the inner product is linear]]); for unit vectors $P(\psi, \phi) = |\langle\psi, \phi\rangle|^2$ is the transition probability of [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-1|Def. §CB.21.1]]. If $V$ is unitary, $[\psi] \mapsto [V\psi]$ is a Wigner symmetry (it is a bijection of rays, and $|\langle V\psi, V\phi\rangle| = |\langle\psi, \phi\rangle|$), and a composite of Wigner symmetries is one. The route is that of Simon–Mukunda–Chaturvedi–Srinivasan: compose $T$ with unitary symmetries until it fixes a basis and the "equator" vectors of every pair of basis vectors; what is left is the identity or complex conjugation.
>
> Assume first $\dim\mathcal H \ge 2$. Fix an orthonormal basis $\{e_n\}_{n\in I}$ (one exists, of any cardinality: [[§28 Existence of Orthonormal Bases and Separability#^thm-28-1|556 Thm. §28.1]]) and one index $1 \in I$.
>
> **1. The images of the basis form an orthonormal basis.** Choose unit vectors $e'_n$ with $T[e_n] = [e'_n]$. Then $P(e'_m, e'_n) = P(e_m, e_n) = \delta_{mn}$, so $\{e'_n\}$ is orthonormal. It is complete: if $\chi \perp e'_n$ for all $n$ and $\|\chi\| = 1$, then $[\chi] = T[\psi]$ for a unit $\psi$ ($T$ is onto), and $|\langle e_n, \psi\rangle|^2 = P(e'_n, \chi) = 0$ for every $n$, so $\psi = 0$ by Parseval's identity ([[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]], (2) ⇒ (3): $\|\psi\|^2 = \sum_n|\langle e_n, \psi\rangle|^2 = 0$), a contradiction; and an orthonormal set with no nonzero vector orthogonal to all of it is complete, hence an orthonormal basis ([[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]], (1) ⇔ (2)).
>
> **2. Normalize: fix the basis rays.** Let $V\psi = \sum_n\langle e'_n, \psi\rangle e_n$. By step 1 and Parseval, $V$ is linear, isometric and onto: unitary, with $Ve'_n = e_n$. In detail: the sum converges as in [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-5|Def. §CB.21.5]]; $\|V\psi\|^2 = \sum_n|\langle e'_n, \psi\rangle|^2 = \|\psi\|^2$ by Parseval for the basis $\{e'_n\}$ ([[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]]); onto, because $\chi = \sum_n\langle e_n, \chi\rangle e_n$ is $V$ of $\sum_n\langle e_n, \chi\rangle e'_n$; and a linear map preserving norms preserves inner products (polarization) and is one-to-one ([[§28 Existence of Orthonormal Bases and Separability#^lem-28-4|556 Lemma §28.4]]). Put $T_1[\psi] = [V\psi']$ where $T[\psi] = [\psi']$, i.e. $T_1 = V\circ T$ on rays. $T_1$ is a Wigner symmetry with $T_1[e_n] = [e_n]$ for all $n$.
>
> **3. $T_1$ preserves the modulus of every coefficient.** Let $\psi = \sum_nc_ne_n$ be a unit vector and $T_1[\psi] = [\sum_nc'_ne_n]$. Then $|c'_n|^2 = P(e_n, \sum_mc'_me_m) = P(e_n, \psi) = |c_n|^2$, using $T_1[e_n] = [e_n]$. In particular $c'_n = 0$ wherever $c_n = 0$: $T_1$ maps rays in $\operatorname{span}\{e_j, e_k\}$ to rays in the same span.
>
> **4. The equator of a pair.** For $j \ne k$ and $\varphi \in \mathbb R$ put $u_{jk}(\varphi) = \frac1{\sqrt2}(e_j + e^{i\varphi}e_k)$. By step 3, $T_1[u_{jk}(\varphi)] = [ae_j + be_k]$ with $|a| = |b| = \frac1{\sqrt2}$; multiplying the representative by $|a|/a$ makes the first coefficient positive, so $T_1[u_{jk}(\varphi)] = [u_{jk}(f(\varphi))]$ for a unique $f(\varphi) \bmod 2\pi$. Now
>
> $$
> P\bigl(u_{jk}(\varphi_1), u_{jk}(\varphi_2)\bigr) = \tfrac14\bigl|1 + e^{i(\varphi_2 - \varphi_1)}\bigr|^2 = \tfrac12\bigl(1 + \cos(\varphi_1 - \varphi_2)\bigr),
> $$
>
> so preservation of transition probabilities reads $\cos(f(\varphi_1) - f(\varphi_2)) = \cos(\varphi_1 - \varphi_2)$ for all $\varphi_1, \varphi_2$ (Simon et al., eqs. (3.8)–(3.9)).
>
> **5. $f$ is a rotation or a reflection of the circle.** Let $\beta = f(0)$. With $\varphi_2 = 0$: $\cos(f(\varphi) - \beta) = \cos\varphi$, so $f(\varphi) - \beta \equiv s(\varphi)\,\varphi$ with $s(\varphi) \in \{\pm1\}$. Set $\epsilon = s(\pi/2)$, so $f(\pi/2) \equiv \beta + \epsilon\pi/2$. With $\varphi_2 = \pi/2$: $\cos(s(\varphi)\varphi - \epsilon\frac\pi2) = \cos(\varphi - \frac\pi2) = \sin\varphi$. For $\epsilon = \pm1$, $\cos(x - \epsilon\frac\pi2) = \epsilon\sin x$, so the left side is $\epsilon\sin(s(\varphi)\varphi) = \epsilon s(\varphi)\sin\varphi$. Hence $s(\varphi) = \epsilon$ whenever $\sin\varphi \ne 0$; if $\sin\varphi = 0$, then $\varphi \equiv 0$ or $\pi$ and $s(\varphi)\varphi \equiv \epsilon\varphi$ anyway. So, writing $\beta_{jk}$, $\epsilon_{jk}$ for the pair,
>
> $$
> T_1[u_{jk}(\varphi)] = [u_{jk}(\beta_{jk} + \epsilon_{jk}\varphi)] \qquad (\epsilon_{jk} = \pm1) .
> $$
>
> Since $u_{kj}(\varphi) = e^{i\varphi}u_{jk}(-\varphi)$, the two orders of a pair are related by $\beta_{kj} = -\beta_{jk}$, $\epsilon_{kj} = \epsilon_{jk}$.
>
> **6. Remove the phases of the pairs (1, k).** Let $D$ be the diagonal unitary $De_n = e^{-i\delta_n}e_n$ with $\delta_1 = 0$ and $\delta_k = \beta_{1k}$ ($k \ne 1$), and $T_2 = D\circ T_1$. Still $T_2[e_n] = [e_n]$, so step 3 holds for $T_2$. Since $D\,u_{jk}(\chi) = \frac1{\sqrt2}(e^{-i\delta_j}e_j + e^{i\chi - i\delta_k}e_k) = e^{-i\delta_j}u_{jk}(\chi + \delta_j - \delta_k)$,
>
> $$
> T_2[u_{jk}(\varphi)] = [u_{jk}(\beta'_{jk} + \epsilon_{jk}\varphi)], \qquad \beta'_{jk} = \beta_{jk} + \delta_j - \delta_k, \qquad \beta'_{1k} = 0 .
> $$
>
> **7. All the remaining phases vanish.** (If $\dim\mathcal H = 2$ the only pair is $(1, k)$, settled in step 6.) Let $j, k, 1$ be distinct and $r = \frac1{\sqrt3}(e_1 + e_j + e_k)$, a vector with real coefficients. By step 3, $T_2[r] = [\frac1{\sqrt3}\sum_{n\in\{1,j,k\}}e^{i\eta_n}e_n]$ for some phases $\eta_n$. For a pair $(a, b)$ from $\{1, j, k\}$:
>
> $$
> P\bigl(u_{ab}(\varphi), r\bigr) = \tfrac16\bigl|1 + e^{-i\varphi}\bigr|^2 = \tfrac13(1 + \cos\varphi), \qquad P\bigl(u_{ab}(\beta'_{ab} + \epsilon_{ab}\varphi), r''\bigr) = \tfrac16\bigl|e^{i\eta_a} + e^{-i(\beta'_{ab} + \epsilon_{ab}\varphi)}e^{i\eta_b}\bigr|^2 = \tfrac13\bigl(1 + \cos(\eta_b - \eta_a - \beta'_{ab} - \epsilon_{ab}\varphi)\bigr),
> $$
>
> with $r''$ the representative of $T_2[r]$ above. These are equal; at $\varphi = 0$ the first is $\frac23$, so $\cos(\eta_b - \eta_a - \beta'_{ab}) = 1$ and $\beta'_{ab} \equiv \eta_b - \eta_a$. For $(a, b) = (1, j)$ and $(1, k)$, step 6 gives $\eta_j = \eta_1 = \eta_k$; then for $(j, k)$, $\beta'_{jk} \equiv \eta_k - \eta_j = 0$. With $\beta'_{k1} = -\beta'_{1k} = 0$: $T_2[u_{jk}(\varphi)] = [u_{jk}(\epsilon_{jk}\varphi)]$ for every pair. (Simon et al. use one real vector with all coefficients nonzero, their eq. (3.18); a three-term vector for each pair does the same job and works for any orthonormal basis, also a non-countable one.)
>
> **8. Products of two coefficients.** Let $\psi = \sum_nc_ne_n$ be a unit vector, $T_2[\psi] = [\sum_nc''_ne_n]$ with $|c''_n| = |c_n|$ (step 3). For $j \ne k$,
>
> $$
> P(u_{jk}(\varphi), \psi) = \tfrac12\bigl|c_j + e^{-i\varphi}c_k\bigr|^2 = \tfrac12\bigl(|c_j|^2 + |c_k|^2\bigr) + \operatorname{Re}\bigl(e^{-i\varphi}\,\bar c_jc_k\bigr),
> $$
>
> and the same expression with $c''$ and $\epsilon_{jk}\varphi$ for the images (step 7). With $w = \bar c_jc_k$, $w'' = \bar c''_jc''_k$ and $|c''_n| = |c_n|$, equality for all $\varphi$ reads $\operatorname{Re}w\cos\varphi + \operatorname{Im}w\sin\varphi = \operatorname{Re}w''\cos\varphi + \epsilon_{jk}\operatorname{Im}w''\sin\varphi$. At $\varphi = 0$ and $\varphi = \frac\pi2$: $\operatorname{Re}w'' = \operatorname{Re}w$ and $\epsilon_{jk}\operatorname{Im}w'' = \operatorname{Im}w$. So
>
> $$
> \bar c''_jc''_k = \bar c_jc_k \ \text{ if } \epsilon_{jk} = +1, \qquad \bar c''_jc''_k = c_j\bar c_k \ \text{ if } \epsilon_{jk} = -1 \qquad \text{(Simon et al., eq. (3.24))} .
> $$
>
> **9. One sign for all pairs.** Let $j, k, \ell$ be distinct (if $\dim\mathcal H = 2$ there is only one pair and nothing to show). For any vector, $w_{jk}w_{k\ell}w_{\ell j} = \bar c_jc_k\,\bar c_kc_\ell\,\bar c_\ell c_j = |c_jc_kc_\ell|^2$ is real and $\ge 0$, for $c$ and for $c''$ alike. Take $\psi = \frac1{\sqrt3}(e_j + \zeta e_k + \zeta^2e_\ell)$, $\zeta = e^{2\pi i/3}$. Then $w_{jk} = \zeta/3$, $w_{k\ell} = \bar\zeta\zeta^2/3 = \zeta/3$, $w_{\ell j} = \bar\zeta^2/3 = \zeta/3$ (as $\zeta^3 = 1$). By step 8 each $w''$ is $\zeta/3$ or $\bar\zeta/3$ according to the sign of its pair; if $p$ of the three signs are $+1$, $w''_{jk}w''_{k\ell}w''_{\ell j} = \zeta^p\bar\zeta^{3-p}/27 = \zeta^{2p}/27$. This is real and positive only if $3 \mid 2p$, i.e. $p = 0$ or $p = 3$: the three signs are equal (Simon et al., Step 6, with this vector made explicit). Two pairs sharing an index lie in one triple; two disjoint pairs $(j, k)$, $(\ell, m)$ both share an index with $(j, \ell)$. So $\epsilon_{jk} = \epsilon$ for all pairs.
>
> **10. What is left is the identity or complex conjugation.** Let $\psi = \sum c_ne_n$ be a unit vector and pick $m$ with $c_m \ne 0$. If $\epsilon = +1$: $\bar c''_mc''_k = \bar c_mc_k$ for all $k$ (for $k = m$ this is $|c''_m| = |c_m|$), so $c''_k = c_k\,\bar c_m/\bar c''_m = \tau c_k$ with $\tau = c''_m/c_m$, $|\tau| = 1$ (since $\bar c_m/\bar c''_m = 1/\bar\tau = \tau$). Hence $T_2[\psi] = [\psi]$. If $\epsilon = -1$: $\bar c''_mc''_k = c_m\bar c_k$, so $c''_k = \tau'\bar c_k$ with $\tau' = c_m/\bar c''_m$, $|\tau'| = 1$, and $T_2[\psi] = [K\psi]$, $K$ the complex conjugation in the basis $\{e_n\}$ ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-5|Def. §CB.21.5]]).
>
> **11. Existence.** $T_2 = D\circ V\circ T$ on rays, so for unit $\psi$, $T[\psi] = [V^{-1}D^{-1}\psi]$ or $T[\psi] = [V^{-1}D^{-1}K\psi]$; both operators commute with multiplication by positive numbers, so the same holds for every $\psi \ne 0$. $U = V^{-1}D^{-1}$ is unitary; $U = V^{-1}D^{-1}K$ is antiunitary ($K$ is antiunitary and a unitary times an antiunitary operator is antiunitary, [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-6|Theorem §CB.21.6]], 1–2).
>
> **12. Uniqueness.** Let $U$, $U'$ both induce $T$, each unitary or antiunitary, and $A = U'^{-1}U$: linear if they are of the same kind, antilinear otherwise ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-6|Theorem §CB.21.6]], 2), isometric, and $[A\psi] = [\psi]$, i.e. $A\psi = \lambda(\psi)\psi$ with $|\lambda(\psi)| = 1$. For linearly independent $\psi$, $\chi$: $\lambda(\psi + \chi)(\psi + \chi) = A(\psi + \chi) = \lambda(\psi)\psi + \lambda(\chi)\chi$, so $\lambda(\psi) = \lambda(\psi + \chi) = \lambda(\chi)$. For dependent nonzero $\psi$, $\chi$ pick $\xi$ independent of both ($\dim\mathcal H \ge 2$): $\lambda(\psi) = \lambda(\xi) = \lambda(\chi)$. So $\lambda$ is a constant. If $A$ were antilinear, $\lambda\,i\psi = A(i\psi) = -iA\psi = -i\lambda\psi$ would force $\lambda = 0$; so $A$ is linear, the two operators are of the same kind, and $A = \lambda\mathbb 1$, $U = \lambda U'$.
>
> **13. Dimension one.** $\mathcal H = \mathbb C\psi_0$ has one ray, so $T$ is the identity. It is induced by $c\psi_0 \mapsto c\psi_0$ (unitary) and by $c\psi_0 \mapsto \bar c\psi_0$ (antiunitary). Two operators of the same kind differ by $A = U'^{-1}U$ linear on $\mathbb C\psi_0$, i.e. multiplication by a number of modulus $1$.
>
> **What the proof shows**
> - The whole content of "preserving transition probabilities" is used on three kinds of vectors only: basis vectors (step 1), equators of pairs (steps 4–7) and three-term vectors (steps 7, 9). The choice between unitary and antiunitary is the sign $\epsilon$ of step 5, a rotation or a reflection of each equator circle, and step 9 shows that one sign governs all pairs.
> - The sign is intrinsic: the triple product $\langle\psi_1, \psi_2\rangle\langle\psi_2, \psi_3\rangle\langle\psi_3, \psi_1\rangle$ of three rays is preserved by a unitary and conjugated by an antiunitary operator (Bargmann 1964, §1.5); step 9 is this invariant at work.
> - ⚑ By-product: $U$ is fixed only up to a phase, and that phase is what makes a group of symmetries a projective representation ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]], [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-1|QM Theorem §C8.1.1]], 3).
> - No continuity, separability or dimension bound was used beyond $\dim\mathcal H \ge 2$ for the uniqueness of the kind. Used next: Theorem §CB.21.8 (connected groups act unitarily).

^pf-cb-21-7

*Uses:* [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-1|Def. §CB.21.1]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-2|Def. §CB.21.2]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-5|Def. §CB.21.5]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-6|Theorem §CB.21.6]], [[§28 Existence of Orthonormal Bases and Separability#^thm-28-1|556 Thm. §28.1]], [[§27 Orthonormal Sets and Bases#^thm-27-8|556 Thm. §27.8]], [[§28 Existence of Orthonormal Bases and Separability#^lem-28-4|556 Lemma §28.4]]

The statement in Quantum Mechanics, without proof: [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^thm-c8-1-1|QM Theorem §C8.1.1]].

## Projective representations

The course's definitions, stated in [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers|§CB.10]], where two-valued representations first appear (half-integer spin):

![[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9]]

![[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-10]]

![[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-11]]

> [!theorem] Theorem §CB.21.8: Connected Groups of Symmetries Act by Unitaries
> Let $G$ be a connected matrix Lie group and $g \mapsto T(g)$ a homomorphism into the group of Wigner symmetries of $\mathcal H$. Then every $T(g)$ is induced by a unitary operator. So a group of symmetries containing an antiunitary one (time reversal) is not connected.
>
> *Source: written here · the same argument: V. Moretti, arXiv:1508.06951, Remark 133(d)*

^thm-cb-21-8

> [!proof]- Proof
> **1. Squares are unitary.** If $U$ is unitary or antiunitary, $U^2$ is unitary: a product of two antiunitary operators is linear and preserves inner products, since $\langle U^2\psi, U^2\phi\rangle = \overline{\langle U\psi, U\phi\rangle} = \overline{\overline{\langle\psi, \phi\rangle}} = \langle\psi, \phi\rangle$.
>
> **2. Every element is a product of squares.** By [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], 3, $g = e^{X_1}\cdots e^{X_k}$ with $X_i \in \mathfrak g$, and $e^{X_i} = (e^{X_i/2})^2$ (Theorem §CB.1.5, 3).
>
> **3. Conclusion.** Choose for each $e^{X_i/2}$ an inducing operator $U_i$ (Theorem §CB.21.7). Then $T(e^{X_i}) = T(e^{X_i/2})^2$ is induced by $U_i^2$, unitary by step 1, and $T(g)$ by the product $U_1^2\cdots U_k^2$, unitary. If $T(g)$ is induced by a unitary, it is not induced by an antiunitary (uniqueness in Theorem §CB.21.7, $\dim\mathcal H \ge 2$).

^pf-cb-21-8

*Uses:* [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-7|Theorem §CB.21.7]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]

> [!definition] Definition §CB.21.9: Lift of a Projective Representation
> Let $p : \tilde G \to G$ be a covering homomorphism ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-18|Def. §CB.3.18]]) and $U$ a projective representation of $G$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]]). A **lift** of $U$ to $\tilde G$ is a genuine ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-10|Def. §CB.10.10]]) continuous representation $\Sigma$ of $\tilde G$ with $U(p(x)) = c(x)\Sigma(x)$, $|c(x)| = 1$, for all $x \in \tilde G$.
>
> *Source: written here*

^def-cb-21-9

> [!theorem] Theorem §CB.21.10: Finite-Dimensional Projective Representations Lift to the Universal Cover
> Let $G$ be a connected matrix Lie group with universal covering group $p : \tilde G \to G$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-18|Def. §CB.3.18]]), and $W$ finite-dimensional. Every continuous homomorphism $\Pi : G \to PGL(W) = GL(W)/\mathbb C^\times\mathbb 1$ (quotient topology) has a lift to a continuous representation $\Sigma : \tilde G \to SL(W)$, i.e. $[\Sigma(x)] = \Pi(p(x))$ for all $x \in \tilde G$ (for a unitary $\Pi$ this is [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-9|Def. §CB.21.9]]), and the lift into $SL(W)$ is unique (two lifts differ by a continuous homomorphism $\tilde G \to \{\zeta : \zeta^{\dim W} = 1\}$, constant on the connected $\tilde G$); if the projective representation is unitary, so is $\Sigma$. Instances: $SO(3)$ with $\tilde G = SU(2)$, $SO^+(1,3)$ with $\tilde G = SL(2, \mathbb C)$.
>
> *Source: B. C. Hall, Quantum Theory for Mathematicians (Springer GTM 267, 2013), §16.7.3, Prop. 16.46 and Thm. 16.47 (the unitary case), with the conjugation device of the proof of Prop. 16.44 · the extension to $PGL(W)$ (steps 1–3) written here · the rotation case: [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-11|Theorem §CB.21.11]]*

^thm-cb-21-10

> [!proof]- Proof
> Let $n = \dim W$, $\mathfrak g$ and $\tilde{\mathfrak g}$ the Lie algebras of $G$ and $\tilde G$, and $p_\ast : \tilde{\mathfrak g} \to \mathfrak g$ the differential of $p$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]]). For $g \in G$ let $U_g \in GL(W)$ be any representative of $\Pi(g)$. The route is Hall's: turn $\Pi$ into a genuine representation by conjugation, "de-projectivize" its differential by making it traceless, integrate on $\tilde G$.
>
> **1. Conjugation turns Π into a genuine representation.** $\operatorname{Ad} : GL(W) \to GL(\mathfrak{gl}(W))$, $\operatorname{Ad}(A)X = AXA^{-1}$, is a continuous homomorphism. Its kernel is $\mathbb C^\times\mathbb 1$: if $AX = XA$ for all $X$, then $A$ commutes with every matrix, hence is a multiple of $\mathbb 1$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], the defining representation of $GL(W)$ being irreducible). So $\operatorname{Ad}$ is constant on the cosets of $\mathbb C^\times\mathbb 1$ and defines a continuous injective homomorphism of $PGL(W)$ (universal property of the quotient topology), and $\Psi(g)X = U_gXU_g^{-1}$ is a well-defined Lie group homomorphism $\Psi : G \to GL(\mathfrak{gl}(W))$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]]). (Hall uses the same map $C_U$ in the proof of Prop. 16.44, for $PU(V)$.)
>
> **2. Its differential consists of derivations.** Let $\psi = \Psi_\ast$, $\psi(X) = \frac{d}{ds}\Psi(e^{sX})\big|_{s=0}$, a Lie algebra homomorphism $\mathfrak g \to \mathfrak{gl}(\mathfrak{gl}(W))$ (Theorem §CB.3.3). Each $\Psi(g)$ is a complex-linear algebra automorphism: $\Psi(g)(AB) = U_gAU_g^{-1}U_gBU_g^{-1} = \Psi(g)(A)\,\Psi(g)(B)$. Differentiating $\Psi(e^{sX})(AB) = \Psi(e^{sX})(A)\,\Psi(e^{sX})(B)$ at $s = 0$ by the product rule: $\psi(X)(AB) = \psi(X)(A)\,B + A\,\psi(X)(B)$. So $\psi(X)$ is a complex-linear derivation of the algebra $\mathfrak{gl}(W) = M_n(\mathbb C)$.
>
> **3. Every derivation of M_n(ℂ) is a commutator (written here).** Let $\delta$ be a complex-linear derivation and $E_{ij}$ the matrix units, $E_{ij}E_{kl} = \delta_{jk}E_{il}$, $\sum_kE_{kk} = \mathbb 1$. Put $Y = \sum_k\delta(E_{k1})E_{1k}$. Applying $\delta$ to $E_{ij}E_{k1} = \delta_{jk}E_{i1}$ gives $E_{ij}\delta(E_{k1}) = \delta_{jk}\delta(E_{i1}) - \delta(E_{ij})E_{k1}$. Then
>
> $$
> [Y, E_{ij}] = \sum_k\delta(E_{k1})E_{1k}E_{ij} - \sum_kE_{ij}\delta(E_{k1})E_{1k} = \delta(E_{i1})E_{1j} - \Bigl(\delta(E_{i1})E_{1j} - \delta(E_{ij})\sum_kE_{k1}E_{1k}\Bigr) = \delta(E_{ij}) ,
> $$
>
> using $E_{1k}E_{ij} = \delta_{ki}E_{1j}$ in the first sum and $\sum_kE_{k1}E_{1k} = \sum_kE_{kk} = \mathbb 1$ in the second. By linearity $\delta = \operatorname{ad}Y$, $\operatorname{ad}Y(X) = [Y, X]$. If $\operatorname{ad}Y = \operatorname{ad}Y'$, then $Y - Y'$ commutes with every matrix and is a multiple of $\mathbb 1$ (step 1).
>
> **4. The traceless lift is a Lie algebra homomorphism.** By steps 2–3, for each $X \in \mathfrak g$ there is exactly one traceless $\sigma(X) \in \mathfrak{sl}(W)$ with $\psi(X) = \operatorname{ad}\sigma(X)$ (replace $Y$ by $Y - \frac1n(\operatorname{tr}Y)\mathbb 1$). For real $a, b$: $\operatorname{ad}(a\sigma(X) + b\sigma(Z)) = \psi(aX + bZ)$ and $a\sigma(X) + b\sigma(Z)$ is traceless, so it equals $\sigma(aX + bZ)$. By the Jacobi identity $\operatorname{ad}$ preserves brackets (Theorem §CB.3.17, 1), so $\operatorname{ad}[\sigma(X), \sigma(Z)] = [\psi(X), \psi(Z)] = \psi([X, Z])$; and $[\sigma(X), \sigma(Z)]$ is traceless (a commutator), so it equals $\sigma([X, Z])$. This is Hall's Prop. 16.46: the projective representation is "de-projectivized" at the Lie algebra level, uniquely once the trace is fixed to $0$.
>
> **5. Integrate on the simply connected cover.** $\tilde\sigma = \sigma\circ p_\ast : \tilde{\mathfrak g} \to \mathfrak{sl}(W)$ is a Lie algebra homomorphism. Since $\tilde G$ is simply connected, there is a unique Lie group homomorphism $\Sigma : \tilde G \to GL(W)$ with $\Sigma_\ast = \tilde\sigma$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-21|Theorem §CB.3.21]]). For $Y \in \tilde{\mathfrak g}$, $\det\Sigma(e^Y) = \det e^{\tilde\sigma(Y)} = e^{\operatorname{tr}\tilde\sigma(Y)} = 1$ ($\det e^A = e^{\operatorname{tr}A}$, [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-6|Theorem §CB.1.6]]), and $\tilde G$, connected, consists of products of exponentials ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], 3), so $\Sigma(\tilde G) \subset SL(W)$.
>
> **6. Σ lifts Π.** $\operatorname{Ad}\circ\Sigma$ and $\Psi\circ p$ are Lie group homomorphisms $\tilde G \to GL(\mathfrak{gl}(W))$. Their differentials agree: $\operatorname{Ad}_\ast = \operatorname{ad}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], 2, for $GL(W)$; directly, $\frac{d}{ds}e^{sY}Xe^{-sY}\big|_0 = YX - XY$ ([[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]], 5)), so $(\operatorname{Ad}\circ\Sigma)_\ast = \operatorname{ad}\circ\sigma\circ p_\ast = \psi\circ p_\ast = (\Psi\circ p)_\ast$ (chain rule, Theorem §CB.3.3). $\tilde G$ is connected, so $\operatorname{Ad}\circ\Sigma = \Psi\circ p$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-14|Theorem §CB.3.14]]). Hence $\Sigma(x)U_{p(x)}^{-1}$ commutes with every $X \in \mathfrak{gl}(W)$ and is a scalar $c(x)\mathbb 1$ (step 1): $[\Sigma(x)] = \Pi(p(x))$.
>
> **7. Uniqueness in SL(W).** Let $\Sigma'$ be another lift into $SL(W)$. Then $\Sigma'(x) = c(x)\Sigma(x)$ with $c(x) \in \mathbb C^\times$, and taking determinants $c(x)^n = 1$. The map $x \mapsto c(x)\mathbb 1 = \Sigma'(x)\Sigma(x)^{-1}$ is continuous and a homomorphism: $c(xy)\mathbb 1 = \Sigma'(x)\Sigma'(y)\Sigma(y)^{-1}\Sigma(x)^{-1} = \Sigma'(x)\,c(y)\,\Sigma(x)^{-1} = c(y)c(x)\mathbb 1$. A continuous map from the connected $\tilde G$ into the finite set of $n$-th roots of unity is constant, here $c \equiv c(\mathbb 1) = 1$.
>
> **8. The unitary case.** If every $\Pi(g)$ has a unitary representative $U_g$ (a projective representation in the sense of [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]]), then $\Sigma(x) = c(x)U_{p(x)}$ by step 6, and $1 = |\det\Sigma(x)| = |c(x)|^n|\det U_{p(x)}| = |c(x)|^n$, so $|c(x)| = 1$ and $\Sigma(x)$ is unitary: $U_{p(x)} = \overline{c(x)}\,\Sigma(x)$ is a lift in the sense of Def. §CB.21.9.
>
> **9. Instances.** $SU(2) \to SO(3)$ is the universal covering group ([[§44 SU(2) → SO(3)꞉ The Double Cover#^thm-44-5|591 Thm. §44.5]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]]), and $SL(2, \mathbb C) \to SO^+(1,3)$ is ([[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-9|Theorem §CB.17.9]], 3). The rotation case is [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-11|Theorem §CB.21.11]], whose derivation normalizes the determinant on the group instead of the trace on the algebra.
>
> **What the proof shows**
> - Finite dimension enters through the trace (step 4) and the determinant (steps 5, 7): they remove the scalar ambiguity of each generator. ⚑ By-product: in infinite dimension no trace exists, and a scalar added to a bracket may be impossible to remove; that is the hypothesis of Bargmann's theorem (Theorem §CB.21.12 below) and the obstruction in [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^rem-cb-21-1|§CB.21, ★ Remark: Infinite dimensions, Bargmann, and a phase topology does not explain]].
> - The topology enters only in step 5: on $G$ itself the traceless $\sigma$ need not integrate (it integrates to $SU(2)$, not to $SO(3)$, for half-integer spin); this is the two-valuedness of [[§CB.18 The Lorentz Case II꞉ the Representations (j₊, j₋)#^thm-cb-18-9|Theorem §CB.18.9]], 2.
> - Unitarity was not needed for existence: the non-unitary two-valued Lorentz representations $(j_+, j_-)$ lift to $SL(2, \mathbb C)$ in the same way.

^pf-cb-21-10

*Uses:* [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^def-cb-3-1|Def. §CB.3.1]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-5|Theorem §CB.1.5]], [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^thm-cb-1-6|Theorem §CB.1.6]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-17|Theorem §CB.3.17]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-3|Theorem §CB.3.3]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-14|Theorem §CB.3.14]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-21|Theorem §CB.3.21]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]]

The rotation case, the course's theorem (with Yu's loop argument as a second route), and what changes in infinite dimensions; it is the case $G = SO(3)$ of Theorem §CB.21.10 with the cover $SU(2)$, the sign made explicit:

> [!theorem] Theorem §CB.21.11: Projective Representations of SO(3) Are Representations of SU(2)
> Let $U$ be a continuous finite-dimensional projective representation of $SO(3)$. Then
> 1. there is a genuine representation $\Sigma$ of $SU(2)$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-10|Def. §CB.10.10]]) with $U(R(V)) = c(V)\,\Sigma(V)$, $|c(V)| = 1$, for all $V \in SU(2)$;
> 2. if $U$ is irreducible, $\Sigma \cong D^{(j)}$ for one $j$, and the phases can be chosen so that $U(W_2)U(W_1) = \pm U(W_2W_1)$ (a two-valued representation, [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-11|Def. §CB.10.11]]): always $+$ for integer $j$; for half-integer $j$, $-$ exactly when the loop $\mathbb 1 \to W_1 \to W_2W_1 \to \mathbb 1$ (along the paths that define the chosen lifts) is not contractible. No other phase is needed.
>
> In particular $SU(2)$, being simply connected, has no projective representations in finite dimension beyond its genuine ones.
>
> *Source: Yu §3.3.1, eqs. (3.111)–(3.117) · the user's PHY 513 notes, Ch. 7 §7.2 ("Why quantum mechanics allows exactly a sign, and no other phase") · the user's pre-course notes, §2.3 · Hall, Prop. 16.46, Thm. 16.47*

^thm-cb-21-11

> [!derivation]- Derivation
> Let $n = \dim\mathcal H$.
>
> **1. Fix the determinant.** Replace each $U(W)$ by $U'(W) = (\det U(W))^{-1/n}U(W)$, for some choice of the $n$-th root; this is a phase redefinition (Def. §CB.10.9) and gives $\det U'(W) = 1$. Then $U'(W_2)U'(W_1) = c(W_2, W_1)\,U'(W_2W_1)$ with $|c| = 1$, and taking determinants, $1 = c(W_2, W_1)^n\cdot1$. ⚑ By-product: after this normalization every phase is an $n$-th root of unity, a discrete set; finite dimension is used here → [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^rem-cb-21-1|★ Remark: Infinite dimensions]].
>
> **2. Near the identity, no phase.** Choose the roots so that $U'$ is continuous on a neighbourhood $N$ of $\mathbb 1$ with $U'(\mathbb 1) = \mathbb 1$ This is possible because $U(n) \to PU(n) = U(n)/U(1)$ has a continuous local section near the identity: the map $A \mapsto A\,\overline{\operatorname{tr}A}/|\operatorname{tr}A|$ is continuous on the open set $\{A \in U(n) : \operatorname{tr}A \ne 0\}$, which contains $\mathbb 1$, and it does not change under $A \mapsto e^{i\alpha}A$; so it defines a continuous map $s$ from a neighbourhood of $[\mathbb 1]$ in $PU(n)$ (quotient topology) to $U(n)$ with $s([A]) \in [A]$ and $s([\mathbb 1]) = \mathbb 1$. Since $W \mapsto [U(W)]$ is continuous, $W \mapsto s([U(W)])$ is a continuous choice of representatives near $\mathbb 1$; its determinant is close to $1$ there, and $U'(W) = \bigl(\det s([U(W)])\bigr)^{-1/n}s([U(W)])$ with the principal $n$-th root is continuous, has determinant $1$ and equals $\mathbb 1$ at $W = \mathbb 1$. Then $c(W_2, W_1)$ is continuous for $W_1, W_2, W_2W_1 \in N$, equals $1$ at $(\mathbb 1, \mathbb 1)$, and takes values in the discrete set of step 1, so $c = 1$ on a neighbourhood: $U'$ is a homomorphism near $\mathbb 1$.
>
> **3. An algebra representation.** For $X \in \mathfrak{so}(3)$ and small $|s|$, $s \mapsto U'(e^{sX})$ satisfies $F(s+t) = F(s)F(t)$ (step 2), and steps 2–6 of Derivation §CB.3.10 use only this local law (continuity suffices for differentiability, Hall Thm. 16.18): $d(X) = \frac{d}{ds}U'(e^{sX})|_0$ is a representation of $\mathfrak{so}(3)$ by traceless anti-Hermitian matrices ($\det = 1$ and unitarity, differentiated).
>
> **4. Integrate on $SU(2)$.** Compose with the isomorphism of [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]] to get a representation of $\mathfrak{su}(2)$. It is unitary (anti-Hermitian $d(X)$), so orthogonal complements of invariant subspaces are invariant (as in step 5 of Derivation §CB.7.16, with $d(X)^\dagger = -d(X)$ in place of $D(V)^{-1} = D(V)^\dagger$), and it is a sum of irreducible pieces, each some $D^{(j)}$ (Theorem §CB.10.3). Each integrates to $SU(2)$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-14|Theorem §CB.10.14]], 1); their sum is a genuine representation $\Sigma$ of $SU(2)$ with $\Sigma(e^X) = e^{d(X)} = U'(R(e^X))$ for small $X$.
>
> **5. Agreement everywhere.** The projective representations $V \mapsto [\Sigma(V)]$ and $V \mapsto [U(R(V))]$ of $SU(2)$ agree on a neighbourhood of $\mathbb 1$. Every $V \in SU(2)$ is $e^X = (e^{X/k})^k$ with $e^{X/k}$ in that neighbourhood for large $k$, and both are compatible with products up to phases, so $U(R(V)) = c(V)\,\Sigma(V)$ for all $V$. Part 1.
>
> **6. Signs.** If $U$ is irreducible, so is $\Sigma$ (same operators up to phases, hence same invariant subspaces), and $\Sigma \cong D^{(j)}$; $\Sigma(-\mathbb 1) = (-1)^{2j}\mathbb 1$ (Theorem §CB.10.14, 1). Choose for each $W \in SO(3)$ one preimage $V_W$, $R(V_W) = W$, and set $U(W) \equiv \Sigma(V_W)$, a phase redefinition by part 1. Both $V_{W_2}V_{W_1}$ and $V_{W_2W_1}$ are preimages of $W_2W_1$, so $V_{W_2}V_{W_1} = \pm V_{W_2W_1}$ and
>
> $$
> U(W_2)\,U(W_1) = \Sigma(V_{W_2}V_{W_1}) = \Sigma(\pm\mathbb 1)\,\Sigma(V_{W_2W_1}) = (\pm1)^{2j}\,U(W_2W_1) .
> $$
>
> For integer $j$ the sign is always $+$: $U$ is a genuine representation of $SO(3)$. For half-integer $j$ it is $-$ exactly when $V_{W_2}V_{W_1}V_{W_2W_1}^{-1} = -\mathbb 1$. Choosing each $V_W$ as the endpoint of the lift of a path from $\mathbb 1$ to $W$, this product is the endpoint of the lift of the loop $\mathbb 1 \to W_1 \to W_2W_1 \to \mathbb 1$, which is $-\mathbb 1$ iff the loop is not contractible ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]], 2).
>
> **What the derivation shows**
> - Topology fixes which phases *survive*: on a simply connected group none, on $SO(3)$ a sign. Algebra fixes that no *continuous* phase is forced at all: step 1–2 removed every phase near the identity. That second fact uses finite dimension (the determinant, equivalently the trace: Hall Prop. 16.46 lifts any finite-dimensional projective representation of a Lie algebra to a traceless genuine one, unique because every element of $\mathfrak{so}(3)$ is a combination of commutators, $J^3 = -i[J^1, J^2]$). In infinite dimension one must show instead that a constant added to the brackets can be removed by redefining the generators; for the rotation and Lorentz algebras it can (Bargmann; [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^rem-cb-21-1|★ Remark: Infinite dimensions]]).
> - Physically: states are rays, so a rotation need only act on rays, and that is exactly what allows half-integer spin. Particles are therefore classified by the genuine irreducible representations of the covering group $SU(2)$ (Yu, below (3.117)).
> - Used next: $U(\Lambda, a)$ on states as a representation of the covering group of the Poincaré group ([[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^pr-c5-4-1|Principle §C5.4.1]], [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^rem-c5-4-1|§C5.4, Remark: Why unitary, and why the covering group]]); the little group of a massive particle ([[§C5.6 Particle States and the Little Group#^thm-c5-6-9|Theorem §C5.6.9]]).

^der-cb-21-11

*Uses:* [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-10|Def. §CB.10.10]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-11|Def. §CB.10.11]], [[§CB.2 SU(2) and SO(3) as Matrix Lie Groups꞉ Structure and the Double Cover#^thm-cb-2-4|Theorem §CB.2.4]], [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-10|Theorem §CB.3.10]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-16|Theorem §CB.7.16]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-14|Theorem §CB.10.14]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]]

> [!derivation]- Derivation (second route: loops in the group space, Yu and the user's notes)
> **1. The phase belongs to a loop.** From $U(W_2)U(W_1) = e^{i\varphi(W_2, W_1)}U(W_2W_1)$, $e^{i\varphi(W_2, W_1)}\mathbb 1 = U^{-1}(W_2W_1)\,U(W_2)\,U(W_1)$ (Yu (3.114)). Read the products as a path in the group: $\mathbb 1 \to W_1 \to W_2W_1$, closed back to $\mathbb 1$.
>
> **2. Contractible loops carry no phase.** If the loop shrinks continuously to $\mathbb 1$ and the phase varies continuously along the deformation, it ends at $U^{-1}(\mathbb 1)U(\mathbb 1)U(\mathbb 1) = \mathbb 1$: $e^{i\varphi} = 1$ (Yu (3.115)).
>
> **3. Doubled loops.** In $SO(3)$ every loop traversed twice is contractible (Theorem §CB.10.12, 3; Yu Fig. 3.8), so $(e^{i\varphi})^2 = 1$ (Yu (3.116)) and $U(W_2)U(W_1) = \pm U(W_2W_1)$ (Yu (3.117)). In $SU(2)$ every loop shrinks and the phase is $1$.
>
> **What the derivation shows**
> - This is the argument of Yu and of the user's notes. Its step 2 presupposes that the phase depends continuously on the loop, i.e. that a continuous choice of phases has been made; for arbitrary phase choices $\varphi$ need not be continuous. Steps 1–2 of the main derivation supply exactly this (in finite dimension), which the user's pre-course notes mark as "heuristic; the honest statement is a theorem" (Weinberg vol. 1, §2.7 and App. 2.B, cited there).
> - What it does show correctly is where the sign comes from: the phase is a function of the homotopy class of a loop, and $\pi_1(SO(3)) = \mathbb Z_2$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]]) leaves room for exactly $\pm1$.

^der-cb-21-11b

*Uses:* [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-12|Theorem §CB.10.12]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]], [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-11|Def. §CB.10.11]]

> [!remark]- ★ Remark: Infinite dimensions, Bargmann, and a phase topology does not explain
> On an infinite-dimensional Hilbert space, the space of states of a particle, the determinant trick of step 1 of Derivation §CB.21.11 is unavailable (generators are unbounded, traces undefined). For the rotation and Lorentz groups the conclusion still holds: every continuous projective unitary representation lifts to a genuine one of the covering group (Bargmann's theorem, [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-12|Theorem §CB.21.12]] below, stated; cited by the user's pre-course notes via Weinberg vol. 1, §2.7 and App. 2.B). It is not automatic: Hall's Ex. 16.56 gives a projective representation of the simply connected group $\mathbb R^2$ that cannot be made genuine, $(T_{(a,b)}\psi)(x) = e^{iax}\psi(x - b)$ with $T_{(a,b)}T_{(a',b')} = e^{-ia'b}T_{(a+a', b+b')}$, i.e. momentum and position translations (worked out and proved in [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^ex-cb-21-13|★ Example §CB.21.13]] below). Its phase is not topological but algebraic: the generators obey $[\hat x, \hat p] = i$, a bracket whose right side is a multiple of the identity that cannot be absorbed (the canonical commutation relations of [[§C2.2 Translation and Momentum as Its Generator#^thm-c2-2-6|QM Theorem §C2.2.6]], and of the free field, [[§C3.1 Canonical Quantization of Fields|§C3.1]]). The rotation and Lorentz algebras admit no such central term: a constant added to any of their brackets can be removed by redefining the generators (their second Lie-algebra cohomology vanishes, Whitehead's lemma for semisimple algebras; Weinberg vol. 1, §2.7, removes the central charges of the Poincaré algebra the same way). That every element is a sum of commutators makes such a redefinition unique, but does not by itself guarantee that one exists (Hall Prop. 16.46 and its remark).
>
> *Source: Hall §16.9.2, Ex. 16.56 · the user's pre-course notes, §2.3 ("Projective representations", bracketed note)*

^rem-cb-21-1

> [!theorem] Theorem §CB.21.12: Bargmann's Theorem
> Let $\tilde G$ be a connected and simply connected Lie group whose Lie algebra $\mathfrak g$ has the property that every real skew-symmetric bilinear form $\beta$ on $\mathfrak g$ with $\beta([X, Y], Z) + \beta([Y, Z], X) + \beta([Z, X], Y) = 0$ is of the form $\beta(X, Y) = f([X, Y])$ for a linear $f : \mathfrak g \to \mathbb R$, i.e. $H^2(\mathfrak g) = 0$: in the Lie algebra cohomology of [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^def-85-2|591 Def. §85.2]], whose $D$ ([[§85 Left-Invariant Forms and Lie Algebra Cohomology#^thm-85-5|591 Thm. §85.5]]) is $(Df)(X, Y) = -f([X, Y])$ on $\mathfrak g^\ast$ and $(D\beta)(X, Y, Z) = -\bigl(\beta([X, Y], Z) + \beta([Y, Z], X) + \beta([Z, X], Y)\bigr)$ on $\Lambda^2\mathfrak g^\ast$, the condition on $\beta$ says $D\beta = 0$ and the conclusion says $\beta = D(-f)$, so every $2$-cocycle is a coboundary. Then every continuous projective unitary representation of $\tilde G$ on a separable Hilbert space is induced by a continuous unitary representation of $\tilde G$. This holds for $SU(2)$, $SL(2, \mathbb C)$ and the universal cover $\mathbb R^{1,3}\rtimes SL(2, \mathbb C)$ of the Poincaré group (§CB.22★).
>
> *Source: V. Bargmann, "On unitary ray representations of continuous groups", Ann. of Math. 59 (1954) 1–46 (the original theorem and proof) · the statement as Theorem 135 ("Bargmann's criterion") in V. Moretti, Mathematical Foundations of Quantum Mechanics: An Advanced Short Course, arXiv:1508.06951, §3.6 (https://arxiv.org/abs/1508.06951), where continuity means that $g \mapsto |\langle\psi, U(g)\phi\rangle|$ is continuous for all $\psi, \phi$ and the conclusion is equivalence (phases $U'(g) = \chi(g)U(g)$) to a strongly continuous unitary representation; Moretti's Remark 136 notes that $SU(2)$ satisfies the condition · the Poincaré case: Weinberg vol. 1, §2.7 and App. 2.B, as cited in the user's pre-course notes · Hall, Quantum Theory for Mathematicians, §16.9.2, Ex. 16.56 (a simply connected group where the conclusion fails)*

^thm-cb-21-12

> [!proof]- Proof (to be filled)
> *Not proved here: the proof (Bargmann 1954, cited above) needs the local theory of continuous ray representations in infinite dimension (local exponents, their smoothing and their reduction to Lie-algebra cocycles), beyond the finite-dimensional tools of this chapter. That the condition on $\beta$ holds for $\mathfrak{su}(2)$ and $\mathfrak{sl}(2, \mathbb C)_{\mathbb R}$ is Whitehead's second lemma for semisimple Lie algebras (quoted), for the Poincaré algebra Weinberg's removal of central charges (§2.7). The finite-dimensional analogue is proved in Theorem §CB.21.10.*

<!-- Searched for a freely available proof (2026-10-08): Bargmann 1954 (Ann. Math., paywalled); Hall QTM §16.7–16.9 (states the obstruction, Ex. 16.56, no proof); Moretti arXiv:1508.06951 §3.6 (statement only, cites Barut–Raczka and Moretti's Springer book); Schottenloher, A Mathematical Introduction to Conformal Field Theory, Ch. 4 "Central Extensions of Lie Algebras and Bargmann's Theorem" (author's PDF link returned 404); Weinberg App. 2.B (no free copy). -->
<!-- 2026-12-09: 591/556 checked, no home (survey MATH-SURVEY-591-556.md (ii) 2): 591 §85 defines H²(𝔤) (the hypothesis, now linked in the statement) but does not prove Whitehead's lemma; the analytic half (local exponents, Gårding domain, Stone's theorem) has no home in 556. -->

^pf-cb-21-12

> [!example]- ★ Example §CB.21.13: A Projective Representation of the Simply Connected Group ℝ² That Cannot Be Made Genuine
> On $\mathcal H = L^2(\mathbb R)$ ([[§19 The Function Spaces Lᵖ(Ω)#^def-19-1|556 Def. §19.1]]) put, for $(a, b) \in \mathbb R^2$ (a group under addition),
>
> $$
> (T_{(a,b)}\psi)(x) = e^{iax}\,\psi(x - b) .
> $$
>
> Is $T$ a projective representation of $\mathbb R^2$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-9|Def. §CB.10.9]])? Is it genuine ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^def-cb-10-10|Def. §CB.10.10]])?
>
> **Step 1** (the group law up to a phase).
>
> $$
> \bigl(T_{(a,b)}T_{(a',b')}\psi\bigr)(x) = e^{iax}\,\bigl(T_{(a',b')}\psi\bigr)(x - b) = e^{iax}\,e^{ia'(x - b)}\,\psi(x - b - b') = e^{-ia'b}\,\bigl(T_{(a+a',\,b+b')}\psi\bigr)(x) ,
> $$
>
> so $T_{(a,b)}T_{(a',b')} = e^{-ia'b}\,T_{(a+a',\,b+b')}$: a projective representation with $\varphi\bigl((a, b), (a', b')\bigr) = -a'b$.
>
> **Step 2** (unitary). $|e^{iax}| = 1$ and Lebesgue measure is translation invariant: $\|T_{(a,b)}\psi\|^2 = \int|\psi(x - b)|^2\,dx = \|\psi\|^2$. $T_{(0,0)} = \mathbb 1$, and by step 1, $T_{(a,b)}\,e^{-iab}T_{(-a,-b)} = e^{-iab}e^{iab}\,T_{(0,0)} = \mathbb 1$ and likewise in the other order: $T_{(a,b)}$ is invertible, hence unitary.
>
> **Step 3** (two orders). From step 1, $T_{(a,0)}T_{(0,b)} = T_{(a,b)}$ and $T_{(0,b)}T_{(a,0)} = e^{-iab}\,T_{(a,b)}$, so
>
> $$
> T_{(a,0)}\,T_{(0,b)} = e^{iab}\;T_{(0,b)}\,T_{(a,0)} .
> $$
>
> **Step 4** (not genuine). Suppose $U(g) = e^{i\alpha(g)}T_g$ satisfied $U(g)U(h) = U(g + h)$ for all $g, h \in \mathbb R^2$. The group is abelian, so $U(g)U(h) = U(g + h) = U(h + g) = U(h)U(g)$; dividing by the phases, $T_gT_h = T_hT_g$ for all $g, h$. For $g = (a, 0)$, $h = (0, b)$ with $ab \notin 2\pi\mathbb Z$ (say $a = b = 1$) this contradicts step 3, because $T_{(0,b)}T_{(a,0)}$ is unitary, not $0$. No choice of phases $\alpha(a, b)$ makes $T$ a genuine representation.
>
> **What the example shows**
> - $\mathbb R^2$ is connected and simply connected, so it is its own universal cover: there is no covering group to pass to, and the obstruction is not topological. The conclusion of [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-10|Theorem §CB.21.10]] fails here because $\mathcal H$ is infinite-dimensional: for $n\times n$ matrices the determinant of step 3 gives $e^{iabn} = 1$ for all $a, b$, which is false, so no finite-dimensional operators obey step 3 for all $a, b$.
> - The hypothesis of Bargmann's theorem ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-12|Theorem §CB.21.12]]) fails for $\mathfrak g = \mathbb R^2$: all brackets vanish, so every skew form satisfies the cocycle condition, and $f([X, Y]) = 0$ for every $f$; the skew form $\beta\bigl((a, b), (a', b')\bigr) = ab' - a'b = \varphi(g, h) - \varphi(h, g)$ of step 1 is a cocycle that is not of the form $f([X, Y])$.
> - Continuity: $(a, b) \mapsto [T_{(a,b)}]$ is continuous in the sense used for projective unitary representations (Hall, Def. 16.55; stated there).
> - Pointer (quantum mechanics): $T_{(a,0)} = e^{ia\hat x}$ and $T_{(0,b)} = e^{-ib\hat p}$ with $\hat p = -i\,d/dx$, and step 3 is the exponentiated form of $[\hat x, \hat p] = i$.
>
> *Source: Hall, Quantum Theory for Mathematicians, §16.9.2, Ex. 16.56 and eq. (16.8) (the operators, the product law, and the argument of step 4: constant multiples of commuting operators would commute) · steps 1 and 3 and the two cocycle remarks written here*

^ex-cb-21-13

## Antiunitary symmetries

> [!definition] Definition §CB.21.14: Unitary–Antiunitary Representation
> Let $G_0 \subset G$ be a subgroup of index $2$. A **unitary–antiunitary representation** (corepresentation) of $(G, G_0)$ on $\mathcal H$ assigns to each $g \in G$ an operator $U(g)$, unitary for $g \in G_0$ and antiunitary for $g \notin G_0$, with $U(g)U(h) = e^{i\varphi(g, h)}U(gh)$. Example: the Lorentz group with $\mathcal T$, $G_0$ the subgroup without time reversal, $U(\mathcal T)$ antiunitary.
>
> *Source: written here · Quantum Mechanics §C8.3★*

^def-cb-21-14

> [!theorem] Theorem §CB.21.15: The Square of an Antiunitary Involution Is ±1
> If $\Theta$ is antiunitary and $\Theta^2 = c\mathbb 1$ for a number $c$, then $c = \pm1$. If $c = -1$, then $\Theta\psi$ is orthogonal to $\psi$ for every $\psi$.
>
> *Source: written here · [[§C8.3★ Time Reversal#^thm-c8-3-7|QM Theorem §C8.3.7]] (Kramers)*

^thm-cb-21-15

> [!proof]- Proof
> **1. c is real.** $\Theta^3 = \Theta\Theta^2 = \Theta(c\mathbb 1) = \bar c\,\Theta$ because $\Theta$ is antilinear, and $\Theta^3 = \Theta^2\Theta = c\,\Theta$. Since $\Theta \ne 0$, $\bar c = c$.
>
> **2. |c| = 1.** $\Theta^2$ is unitary (step 1 of Theorem §CB.21.8), so $\|c\psi\| = \|\psi\|$ and $|c| = 1$. With step 1, $c = \pm1$.
>
> **3. c = −1.** For antiunitary $\Theta$, $\langle\Theta\phi, \Theta\chi\rangle = \overline{\langle\phi, \chi\rangle} = \langle\chi, \phi\rangle$. With $\phi = \Theta\psi$, $\chi = \psi$: $\langle\Theta^2\psi, \Theta\psi\rangle = \langle\psi, \Theta\psi\rangle$, i.e. $-\langle\psi, \Theta\psi\rangle = \langle\psi, \Theta\psi\rangle$, so $\langle\psi, \Theta\psi\rangle = 0$.

^pf-cb-21-15

*Uses:* [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-3|Def. §CB.21.3]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-8|Theorem §CB.21.8]]

> [!theorem] Theorem §CB.21.16: An Antiunitary Operator Reversing Spin Squares to (−1)²ʲ
> Let $\Theta$ be antiunitary on the spin-$j$ representation $V_j$ ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]]) with $\Theta J^a\Theta^{-1} = -J^a$ for $a = 1, 2, 3$. Then $\Theta^2 = (-1)^{2j}\mathbb 1$. In particular an antiunitary time reversal acts on spinors with $\Theta^2 = -1$ and on tensors with $\Theta^2 = +1$.
>
> *Source: [[§C8.3★ Time Reversal#^thm-c8-3-6|QM Theorem §C8.3.6]] (Sakurai §4.4.4: $\Theta = \eta\,e^{-i\pi J_y}K$, $\Theta^2 = (-1)^{2j}$) · the condition $\Theta\mathbf J\Theta^{-1} = -\mathbf J$: Yu Zhao-Huan, 量子场论讲义, §9.1.2, eqs. (9.50)–(9.58) · the ladder-operator proof written here*

^thm-cb-21-16

> [!proof]- Proof
> Use the standard basis $|j, m\rangle$ of $V_j$ and its inner product, in which the $J^a$ are Hermitian ([[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], 3); $\Theta$ is antiunitary for this inner product.
>
> **1. Θ² is a scalar.** $\Theta^2$ is linear (a product of two antilinear maps) and $\Theta^2J^a\Theta^{-2} = \Theta(-J^a)\Theta^{-1} = -\Theta J^a\Theta^{-1} = J^a$ (the real number $-1$ passes through $\Theta$). So $\Theta^2$ commutes with every $J^a$; $V_j$ is irreducible, so $\Theta^2 = c\mathbb 1$ ([[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]]), and $c = \pm1$ ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-15|Theorem §CB.21.15]]).
>
> **2. Θ reverses m.** $J^3\,\Theta|j, m\rangle = -\Theta J^3|j, m\rangle = -\Theta\bigl(m|j, m\rangle\bigr) = -m\,\Theta|j, m\rangle$ ($m$ real). The weight spaces are one-dimensional, so $\Theta|j, m\rangle = a_m|j, -m\rangle$, and $|a_m| = 1$ because $\Theta$ preserves norms.
>
> **3. Θ turns J⁺ into −J⁻.** Since $\Theta$ is antilinear, $\Theta(iJ^2)\Theta^{-1} = -i\,\Theta J^2\Theta^{-1} = iJ^2$, so $\Theta J^\pm\Theta^{-1} = \Theta(J^1 \pm iJ^2)\Theta^{-1} = -J^1 \pm iJ^2 = -J^\mp$.
>
> **4. The phases alternate.** Let $N_m = \sqrt{(j - m)(j + m + 1)}$, so $J^+|j, m\rangle = N_m|j, m+1\rangle$ and $J^-|j, -m\rangle = \sqrt{(j - m)(j + m + 1)}\,|j, -m-1\rangle = N_m|j, -m-1\rangle$ (Theorem §CB.10.3, 3). For $m < j$ apply step 3 to $|j, m\rangle$: the left side $\Theta J^+|j, m\rangle = \Theta(N_m|j, m+1\rangle) = N_ma_{m+1}|j, -m-1\rangle$ ($N_m$ real), the right side $-J^-\Theta|j, m\rangle = -a_mJ^-|j, -m\rangle = -a_mN_m|j, -m-1\rangle$. With $N_m \ne 0$: $a_{m+1} = -a_m$, hence $a_m = (-1)^{j-m}a_j$ for $m = j, j-1, \dots, -j$.
>
> **5. The square.** $\Theta^2|j, m\rangle = \Theta(a_m|j, -m\rangle) = \bar a_m\,a_{-m}|j, m\rangle = \overline{(-1)^{j-m}a_j}\,(-1)^{j+m}a_j|j, m\rangle = (-1)^{2j}|a_j|^2|j, m\rangle = (-1)^{2j}|j, m\rangle$, the signs being real ($j \pm m$ are integers).
>
> **What the proof shows**
> - The sign is forced by the ladder structure alone: reversing $m$ antilinearly flips the sign at every rung, and $2j$ rungs separate $m$ from $-m$. No phase convention for $\Theta$ affects it ($a_j$ cancels against its conjugate), in agreement with QM Theorem §C8.3.6 ($\eta$ arbitrary).
> - For half-integer $j$, $\Theta^2 = -1$ and Theorem §CB.21.15 gives $\Theta\psi \perp \psi$: Kramers degeneracy ([[§C8.3★ Time Reversal#^thm-c8-3-7|QM Theorem §C8.3.7]]).

^pf-cb-21-16

*Uses:* [[§CB.10 SU(2) and SO(3)꞉ Spin j, Topology and Symmetric Powers#^thm-cb-10-3|Theorem §CB.10.3]], [[§CB.7 Representations꞉ Intertwiners, Schur's Lemma, Complete Reducibility and Casimirs#^thm-cb-7-5|Theorem §CB.7.5]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^thm-cb-21-15|Theorem §CB.21.15]]

> [!theorem] Theorem §CB.21.17: Conjugation by an Antiunitary Operator
> Let $U$ be antiunitary on $\mathcal H$ ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]), $A$, $B$ operators on $\mathcal H$ and $c \in \mathbb C$. Then
> 1. $U(cA)U^{-1} = \bar c\,UAU^{-1}$; for a column $(A_b)$ of operators and a matrix $(M_{ab})$ of numbers, $U\bigl(\sum_bM_{ab}A_b\bigr)U^{-1} = \sum_b\bar M_{ab}\,UA_bU^{-1}$;
> 2. $U(AB)U^{-1} = (UAU^{-1})(UBU^{-1})$;
> 3. $U A^\dagger U^{-1} = (UAU^{-1})^\dagger$.
>
> *Source: Yu Zhao-Huan, 量子场论讲义, §9.1.2, eqs. (9.51)–(9.53) (part 1 for $c = -i$, and the adjoint of an antiunitary operator) · parts 2–3 written here*

^thm-cb-21-17

> [!proof]- Proof
> **1. Numbers.** For every $\psi$, $U(cA)U^{-1}\psi = U\bigl(c\,AU^{-1}\psi\bigr) = \bar c\,UAU^{-1}\psi$ by antilinearity ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-3|Def. §CB.21.3]]). For the column, apply this to each term of $\sum_bM_{ab}A_b$ and use additivity.
>
> **2. Products.** $U(AB)U^{-1} = UAU^{-1}UBU^{-1}$, inserting $U^{-1}U = \mathbb 1$.
>
> **3. Adjoints.** With $\langle\cdot, \cdot\rangle$ linear in the second slot and $\langle U\chi, U\phi\rangle = \overline{\langle\chi, \phi\rangle}$ ([[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]) used twice: for $\phi_1, \phi_2 \in \mathcal H$,
>
> $$
> \langle\phi_1, UAU^{-1}\phi_2\rangle = \overline{\langle U^{-1}\phi_1, AU^{-1}\phi_2\rangle} = \overline{\langle A^\dagger U^{-1}\phi_1, U^{-1}\phi_2\rangle} = \langle UA^\dagger U^{-1}\phi_1, \phi_2\rangle .
> $$
>
> The first equality is antiunitarity for the pair $(U^{-1}\phi_1, AU^{-1}\phi_2)$, read backwards; the second the definition of $A^\dagger$; the third antiunitarity for the pair $(A^\dagger U^{-1}\phi_1, U^{-1}\phi_2)$. Hence $(UAU^{-1})^\dagger = UA^\dagger U^{-1}$.
>
> **What the proof shows**
> - Conjugation by an antiunitary operator is a real-algebra automorphism of the operators that respects products and adjoints but conjugates every complex coefficient; conjugation by a unitary one is the complex-linear version.

^pf-cb-21-17

*Uses:* [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-3|Def. §CB.21.3]], [[§CB.21 Projective Representations, Wigner's Theorem and Antiunitary Symmetries#^def-cb-21-4|Def. §CB.21.4]]

The course's remark on why states carry unitary representations of the covering group is physics: [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^rem-c5-4-1|§C5.4, Remark: Why unitary, and why the covering group]].

> [!remark]- Connections
> - Theorem §CB.21.8 is why continuous symmetries (rotations, boosts, translations) are unitary and only discrete ones can be antiunitary: time reversal is antiunitary ([[§C8.3★ Time Reversal#^thm-c8-3-3|QM Theorem §C8.3.3]]), parity unitary ([[§C17.3 Parity on States, Spinors and the Dirac Field|§C17.3]]); charge conjugation is unitary and time reversal and CPT antiunitary ([[§C17.6 Charge Conjugation on Oscillators and Spinors|§C17.6]], [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-2|Theorem §C17.9.2]], [[§C17.11 CPT and the CPT Theorem#^thm-c17-11-2|Theorem §C17.11.2]]).
> - Theorem §CB.21.10 and Theorem §CB.21.12 are the precise forms of "spin ½ is a representation of SU(2), not SO(3)": the two-valuedness of §C5.1 and §C7.4 is the projective representation, and its lift is the genuine representation of the covering group (§CB.15).
> - **Used in**: Definition §CB.21.2 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (cited in [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-2|Theorem §C17.9.2]]; Mathematical background); Definition §CB.21.3 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (cited in [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-1|Theorem §C17.9.1]], [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^der-c17-9-1b|Derivation §C17.9.1, second route]]; Mathematical background); Definition §CB.21.4 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (cited in [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-2|Theorem §C17.9.2]], [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background), [[§C17.11 CPT and the CPT Theorem|§C17.11]] (cited in [[§C17.11 CPT and the CPT Theorem#^thm-c17-11-2|Theorem §C17.11.2]]; Mathematical background), [[§C17.12 C, T and CPT for the Complex Scalar Field|§C17.12]] (cited in [[§C17.12 C, T and CPT for the Complex Scalar Field#^def-c17-12-2|Def. §C17.12.2]]; Mathematical background), [[§C17.13 Time Reversal of the S-Matrix and Detailed Balance|§C17.13]] (Mathematical background); Theorem §CB.21.6 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (restated in physics form as [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background), [[§C17.11 CPT and the CPT Theorem|§C17.11]] (physics form: [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background), [[§C17.12 C, T and CPT for the Complex Scalar Field|§C17.12]] (physics form: [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background); Theorem §CB.21.7 — [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (restated in physics form as [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|Theorem §C5.4.2]]; Mathematical background), [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (physics form: [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|Theorem §C5.4.2]]; Mathematical background), [[§C8.1★ Symmetries, Conservation Laws and Degeneracies|QM §C8.1★]] (cited in [[§C8.1★ Symmetries, Conservation Laws and Degeneracies#^der-c8-1-1|QM Derivation §C8.1.1]]; Connections); Theorem §CB.21.8 — [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (restated in physics form as [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|Theorem §C5.4.2]]; Mathematical background), [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (physics form: [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|Theorem §C5.4.2]]; Connections), [[§C17.11 CPT and the CPT Theorem|§C17.11]] (Connections); Theorem §CB.21.10 — [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (restated in physics form as [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-3|Theorem §C5.4.3]]; Mathematical background); Theorem §CB.21.11 — [[§C5.1 Index Slots, Rotations and Spin in Field Theory|§C5.1]] (restated in physics form as [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-4|Theorem §C5.1.4]]; Mathematical background), [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (cited in [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-3|Theorem §C5.4.3]]; physics form: [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-4|Theorem §C5.1.4]]; Mathematical background), [[§C5.6 Particle States and the Little Group|§C5.6]] (physics form: [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-4|Theorem §C5.1.4]]; Mathematical background), [[§C5.1 Rotations and the Angular-Momentum Commutation Relations|QM §C5.1]] (Connections), [[§C5.2 Spin One-Half, SU(2), SO(3) and Euler Rotations|QM §C5.2]] (Connections), [[§C8.1★ Symmetries, Conservation Laws and Degeneracies|QM §C8.1★]] (Connections), [[§38 Fundamental Group of Some Surfaces|590 §38]]; §CB.21, ★ Remark: Infinite dimensions, Bargmann, and a phase topology does not explain — [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (cited in [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-3|Theorem §C5.4.3]], [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^rem-c5-4-1|§C5.4, Remark: Why unitary, and why the covering group]]; Mathematical background); Theorem §CB.21.12 — [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra|§C5.4]] (restated in physics form as [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-3|Theorem §C5.4.3]]; Mathematical background); Theorem §CB.21.15 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (restated in physics form as [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background); Theorem §CB.21.16 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (restated in physics form as [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background), [[§C17.12 C, T and CPT for the Complex Scalar Field|§C17.12]] (physics form: [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c17-9-9|Theorem §C17.9.9]]; Mathematical background); Theorem §CB.21.17 — [[§C17.9 Time Reversal on States, Spinors and the Dirac Field|§C17.9]] (cited in [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^der-c17-9-2|Derivation §C17.9.2]], [[§C17.9 Time Reversal on States, Spinors and the Dirac Field#^der-c17-9-3|Derivation §C17.9.3]]; Mathematical background), [[§C17.12 C, T and CPT for the Complex Scalar Field|§C17.12]] (cited in [[§C17.12 C, T and CPT for the Complex Scalar Field#^der-c17-12-1|Derivation §C17.12.1]], [[§C17.12 C, T and CPT for the Complex Scalar Field#^der-c17-12-2|Derivation §C17.12.2]]; the text; Mathematical background), [[§C17.13 Time Reversal of the S-Matrix and Detailed Balance|§C17.13]] (Mathematical background).
