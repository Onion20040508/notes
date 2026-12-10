---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 74
tags: [group-theory, math493]
---
← [[§73 The Character Table of S₄]] · ↑ [[· 12 Characters]] · [[§75 The Regular Representation and Its Decomposition]] →

*Stage: characters — Two more character tables. $Q_8$ has four one-dimensional representations and a two-dimensional simple one that cannot be written with real matrices; $A_4$ has three one-dimensional representations and a three-dimensional simple one.*

*Source: Problem Set 11, Problems 11.1 and 11.2 (submitted). In the submitted proofs, “part ($k$)” means part ($k$) of the same problem, and (11.1.1), (11.2.1), (11.2.2) are the numbered equations of the submission.*

Two more groups are treated with the tools of this chapter. For the quaternion group $Q_8$ the problem set studies one representation: its character is real, it is simple, and yet it cannot be written with real matrices. For the alternating group $A_4$ it finds the conjugacy classes and four simple representations; since there are four conjugacy classes, these are all (Corollary [[§74 The Groups Q₈ and A₄#^cor-74-11|§74.11]]).

## The Quaternion Group $Q_8$

> [!definition] Definition §74.1: The Quaternion Group $Q_8$
> Let
>
> $$
> I = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \qquad J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \qquad K = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix},
> $$
>
> three complex $2 \times 2$ matrices. The **quaternion group** is
>
> $$
> Q_8 = \{\pm \mathrm{Id}_2,\ \pm I,\ \pm J,\ \pm K\},
> $$
>
> a subgroup of $SL_2(\mathbb{C})$ with eight elements (Lemma [[§74 The Groups Q₈ and A₄#^lem-74-1|§74.1]]). The problem set calls it the quaternion eight group.
>
> *Source: PS 11.1*

^def-74-1

In this subsection $I$, $J$, $K$ always denote these three matrices. So $I$ is not the identity matrix, which is written $\mathrm{Id}_2$; $J$ is the negative of the rotation matrix called $J$ in Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]]; and $K$ is not the Klein four-group.

> [!theorem] Lemma §74.1: $Q_8$ Is a Subgroup of $SL_2(\mathbb{C})$
> The matrices of Definition [[§74 The Groups Q₈ and A₄#^def-74-1|§74.1]] satisfy
>
> $$
> I^2 = J^2 = K^2 = -\mathrm{Id}_2, \qquad IJ = K = -JI, \qquad JK = I = -KJ, \qquad KI = J = -IK,
> $$
>
> and each of them has determinant $1$. Consequently $Q_8$ is a subgroup of $SL_2(\mathbb{C})$, it has exactly eight elements, and it is not abelian.
>
> *Source: PS 11.1 · not from lecture*

^lem-74-1

> [!proof]+ Proof
> *(The problem set states that $Q_8$ is a subgroup; the check is filled in.)* *The products.* Multiplying the matrices,
>
> $$
> I^2 = \begin{pmatrix} i^2 & 0 \\ 0 & (-i)^2 \end{pmatrix} = -\mathrm{Id}_2, \qquad J^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -\mathrm{Id}_2, \qquad K^2 = \begin{pmatrix} i^2 & 0 \\ 0 & i^2 \end{pmatrix} = -\mathrm{Id}_2,
> $$
>
> $$
> IJ = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix} = K, \qquad JI = \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} = -K, \qquad JK = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix} = I,
> $$
>
> $$
> KJ = \begin{pmatrix} -i & 0 \\ 0 & i \end{pmatrix} = -I, \qquad KI = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = J, \qquad IK = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = -J.
> $$
>
> The determinants are $\det I = i \cdot (-i) = 1$, $\det J = 0 - (1)(-1) = 1$ and $\det K = 0 - i \cdot i = 1$; also $\det(-A) = \det A$ for a $2 \times 2$ matrix. So $Q_8 \subseteq SL_2(\mathbb{C})$.
>
> *Subgroup.* $Q_8$ contains $\mathrm{Id}_2$. A product of two elements of $Q_8$ is $\pm AB$ with $A, B \in \{\mathrm{Id}_2, I, J, K\}$, and by the products above $AB \in Q_8$; so $Q_8$ is closed under products. The inverses are $(\pm \mathrm{Id}_2)^{-1} = \pm \mathrm{Id}_2$ and $(\pm A)^{-1} = \mp A$ for $A \in \{I, J, K\}$, since $A \cdot (-A) = -A^2 = \mathrm{Id}_2$. So $Q_8$ is a subgroup (Proposition [[§4 Subgroups#^prop-4-2|§4.2]]).
>
> *Eight elements, not abelian.* The eight matrices are different: they are $\pm$ four matrices with different positions or values of their nonzero entries. And $IJ = K \neq -K = JI$.

^pf-74-1

*Uses:* [[§4 Subgroups#^prop-4-2|§4.2]]

> [!definition] Definition §74.2: The Representation $W$ of $Q_8$
> The **representation $W$** of $Q_8$ (Definition [[§74 The Groups Q₈ and A₄#^def-74-1|§74.1]]) is $\mathbb{C}^2$ with each $g \in Q_8$ acting by the matrix $g$ itself: $\rho_W(g) = g$. It is the representation that $Q_8$ has because it is defined as a group of $2 \times 2$ matrices.
>
> *Source: PS 11.1*

^def-74-2

> [!theorem] Proposition §74.2: The Character of $W$
> The character (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]) of the representation $W$ of $Q_8$ (Definition [[§74 The Groups Q₈ and A₄#^def-74-2|§74.2]]) is
>
> $$
> \chi_W(\mathrm{Id}_2) = 2, \qquad \chi_W(-\mathrm{Id}_2) = -2, \qquad \chi_W(g) = 0 \ \text{ for } g \in \{\pm I, \pm J, \pm K\}.
> $$
>
> *Source: PS 11.1(1)*

^prop-74-2

> [!proof]+ Proof
> *(As submitted.)* **The representation.** The group operation of $Q_8$ is matrix multiplication, since $Q_8$ is a subgroup of $\operatorname{SL}_2(\mathbb{C}) \subseteq \operatorname{GL}_2(\mathbb{C})$. The representation $W$ is $\mathbb{C}^2$ with
>
> $$
> \rho_W \colon Q_8 \to \operatorname{GL}_2(\mathbb{C}) = \operatorname{GL}(\mathbb{C}^2), \qquad \rho_W(g) = g ,
> $$
>
> i.e. $g$ acts on $v \in \mathbb{C}^2$ by $g \ast v = g\,v$. This is the inclusion map, a group homomorphism since $\rho_W(gh) = gh = \rho_W(g)\,\rho_W(h)$. Hence
>
> $$
> \chi_W(g) = \operatorname{Tr}\big(\rho_W(g)\big) = \operatorname{Tr}(g) , \qquad g \in Q_8 .
> $$
>
> **The traces.** Directly from the matrices,
>
> $$
> \operatorname{Tr}(\mathrm{Id}_2) = 1 + 1 = 2 , \quad \operatorname{Tr}(I) = i + (-i) = 0 , \quad \operatorname{Tr}(J) = 0 + 0 = 0 , \quad \operatorname{Tr}(K) = 0 + 0 = 0 .
> $$
>
> Since the trace is linear, $\operatorname{Tr}(-g) = -\operatorname{Tr}(g)$ for every $g$.
>
> **The character.** Therefore
>
> $$
> \begin{array}{c|cccccccc}
> g & \mathrm{Id}_2 & -\mathrm{Id}_2 & I & -I & J & -J & K & -K \\ \hline
> \chi_W(g) & 2 & -2 & 0 & 0 & 0 & 0 & 0 & 0
> \end{array}
> $$

^pf-74-2

> [!theorem] Proposition §74.3: $W$ Is Simple
> For the representation $W$ of $Q_8$ (Definition [[§74 The Groups Q₈ and A₄#^def-74-2|§74.2]]), $\dim\operatorname{Hom}_{Q_8}(W, W) = 1$, and $W$ is simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]).
>
> *Source: PS 11.1(2)*

^prop-74-3

> [!proof]+ Proof
> *Idea:* in the dimension formula only $\pm\mathrm{Id}_2$ contribute, each with $4$; then the simplicity test applies.
>
> *(As submitted. The simplicity test is Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-12|§70.12]].)* **The dimension of $\operatorname{Hom}_{Q_8}(W, W)$.** We use the dimension formula for spaces of homomorphisms (Worksheet 16, Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]): for a finite group $G$ and finite-dimensional representations $V, W$ of $G$ over a field containing $\mathbb{Q}$,
>
> $$
> \dim \operatorname{Hom}_G(V, W) = \frac{1}{|G|} \sum_{g \in G} \chi_V(g^{-1})\, \chi_W(g) .
> $$
>
> Here $Q_8$ is finite of order $8$, $\mathbb{C}$ contains $\mathbb{Q}$, and $W = \mathbb{C}^2$ is finite-dimensional. Taking $V = W$,
>
> $$
> \dim \operatorname{Hom}_{Q_8}(W, W) = \frac{1}{8} \sum_{g \in Q_8} \chi_W(g^{-1})\, \chi_W(g) . \tag{11.1.1}
> $$
>
> **The inverses.** Since $(\pm\mathrm{Id}_2)^2 = \mathrm{Id}_2$, we have $(\pm\mathrm{Id}_2)^{-1} = \pm\mathrm{Id}_2$. From the matrices, $I^2 = J^2 = K^2 = -\mathrm{Id}_2$, so $I^{-1} = -I$, $J^{-1} = -J$, $K^{-1} = -K$, and likewise $(-I)^{-1} = I$, $(-J)^{-1} = J$, $(-K)^{-1} = K$.
>
> **The sum.** By part (1), $\chi_W(g) = 0$ for $g \in \{\pm I, \pm J, \pm K\}$, so these six terms of (11.1.1) vanish. The remaining two terms are
>
> $$
> \chi_W(\mathrm{Id}_2^{-1})\, \chi_W(\mathrm{Id}_2) = 2 \cdot 2 = 4 , \qquad \chi_W\big((-\mathrm{Id}_2)^{-1}\big)\, \chi_W(-\mathrm{Id}_2) = (-2)(-2) = 4 .
> $$
>
> Hence
>
> $$
> \dim \operatorname{Hom}_{Q_8}(W, W) = \frac{1}{8}(4 + 4) = 1 .
> $$
>
> **Simplicity.** By the simplicity test: if $G$ is a finite group, $k$ a field containing $\mathbb{Q}$, and $V$ a finite-dimensional representation of $G$ over $k$ with $\dim \operatorname{Hom}_G(V, V) = 1$, then $V$ is simple. Its hypotheses hold for $G = Q_8$, $k = \mathbb{C}$ and $V = W$, so $W$ is simple.

^pf-74-3

*Uses:* [[§70 Schur's Lemma and Multiplicities#^lem-70-12|§70.12]], [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]

> [!theorem] Proposition §74.4: No Real Two-Dimensional Representation of $Q_8$ with $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$
> There is no representation $\rho: Q_8 \to GL_2(\mathbb{R})$ with $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$.
>
> *Source: PS 11.1(3)*

^prop-74-4

> [!proof]+ Proof
> *Idea:* one may assume that $\rho$ takes values in $O(2)$; there the only elements with square $-\mathrm{Id}_2$ are the rotations by $\pm 90^\circ$, which commute; but $IJ = (-\mathrm{Id}_2)JI$ and $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$ force $\rho(I)\rho(J) = -\rho(J)\rho(I)$, and commuting and anticommuting together give $\rho(K) = 0$.
>
> *(As submitted. The reduction to orthogonal matrices is Corollary [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|§63.7]].)* Suppose, for contradiction, that $\rho \colon Q_8 \to \operatorname{GL}_2(\mathbb{R})$ is a representation with $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$.
>
> **Reduction to orthogonal matrices.** By the averaged inner product (Worksheet 14), a real representation of a finite group acts by orthogonal matrices in a suitable basis: there is $P \in \operatorname{GL}_2(\mathbb{R})$ with $P\rho(g)P^{-1} \in O(2)$ for all $g \in Q_8$. Then $\rho'(g) = P\rho(g)P^{-1}$ is a representation $Q_8 \to \operatorname{GL}_2(\mathbb{R})$ with $\rho'(-\mathrm{Id}_2) = P(-\mathrm{Id}_2)P^{-1} = -\mathrm{Id}_2$. Replacing $\rho$ by $\rho'$, we may assume $\rho(g) \in O(2)$ for all $g \in Q_8$.
>
> **Elements of $O(2)$ squaring to $-\mathrm{Id}_2$.** Every element of $O(2)$ is a rotation or a reflection,
>
> $$
> R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} , \qquad S_\theta = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix} .
> $$
>
> A reflection satisfies $S_\theta^2 = \mathrm{Id}_2$, since $\cos^2\theta + \sin^2\theta = 1$, so it does not square to $-\mathrm{Id}_2$. For rotations, $R_\theta^2 = R_{2\theta}$, and $R_{2\theta} = -\mathrm{Id}_2$ if and only if $2\theta \equiv \pi \pmod{2\pi}$, i.e. $\theta \equiv \pi/2 \pmod{\pi}$. Hence, with $R = R_{\pi/2}$,
>
> $$
> A \in O(2) , \ A^2 = -\mathrm{Id}_2 \quad \Longrightarrow \quad A \in \{R, -R\} .
> $$
>
> **$\rho(I)$ and $\rho(J)$ commute.** Since $I^2 = J^2 = -\mathrm{Id}_2$ in $Q_8$,
>
> $$
> \rho(I)^2 = \rho(I^2) = \rho(-\mathrm{Id}_2) = -\mathrm{Id}_2 , \qquad \rho(J)^2 = \rho(J^2) = -\mathrm{Id}_2 ,
> $$
>
> so $\rho(I), \rho(J) \in \{R, -R\}$ by the previous step. Any two elements of $\{R, -R\}$ commute, so $\rho(I)\rho(J) = \rho(J)\rho(I)$.
>
> **The contradiction.** Multiplying the matrices, $IJ = K$ and $JI = -K = (-\mathrm{Id}_2)K$ in $Q_8$. Hence
>
> $$
> \rho(K) = \rho(IJ) = \rho(I)\rho(J) = \rho(J)\rho(I) = \rho(JI) = \rho(-\mathrm{Id}_2)\,\rho(K) = -\rho(K) ,
> $$
>
> so $\rho(K) = 0$, contradicting $\rho(K) \in \operatorname{GL}_2(\mathbb{R})$. Therefore no representation $\rho \colon Q_8 \to \operatorname{GL}_2(\mathbb{R})$ with $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$ exists.

^pf-74-4

*Uses:* [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|§63.7]]

**Transcription note (PS 11.1(3)).** The printed problem set breaks off after “where $\rho(-\mathrm{Id}_2)$”. The submitted solution reads the condition as $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$, which is the property that the representation $W$ has.

![[m493-74-4.svg]]

*(Not from lecture; figure added.)* The middle step of the proof of Proposition [[§74 The Groups Q₈ and A₄#^prop-74-4|§74.4]]. The rotations $R_\theta$ form a circle, and squaring doubles the angle. Only the rotations by $90^\circ$ and by $270^\circ$ square to $-\mathrm{Id}_2$, and a reflection squares to $\mathrm{Id}_2$. So $\rho(I)$ and $\rho(J)$ would both lie in $\{R, -R\}$ and would commute.

> [!theorem] Corollary §74.5: $W$ Cannot Be Written with Real Matrices
> All values of the character $\chi_W$ are real (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-2|§74.2]]). Nevertheless there is no basis of $\mathbb{C}^2$ in which all the matrices of $\rho_W(g)$, $g \in Q_8$, are real: there is no $S \in GL_2(\mathbb{C})$ with $SgS^{-1} \in GL_2(\mathbb{R})$ for all $g \in Q_8$.
>
> *Source: PS 11.1 · not from lecture*

^cor-74-5

> [!proof]+ Proof
> *(The problem set states this as the point of part (3); the deduction is filled in.)* Suppose there were such an $S$. Then $\rho(g) = SgS^{-1}$ is a homomorphism $Q_8 \to GL_2(\mathbb{R})$, since $S(gh)S^{-1} = (SgS^{-1})(ShS^{-1})$, and $\rho(-\mathrm{Id}_2) = S(-\mathrm{Id}_2)S^{-1} = -\mathrm{Id}_2$. This contradicts Proposition [[§74 The Groups Q₈ and A₄#^prop-74-4|§74.4]].

^pf-74-5

*Uses:* [[§74 The Groups Q₈ and A₄#^prop-74-4|§74.4]]

> [!theorem] Lemma §74.6: The Conjugacy Classes of $Q_8$
> $Q_8$ (Definition [[§74 The Groups Q₈ and A₄#^def-74-1|§74.1]]) has five conjugacy classes:
>
> $$
> \{\mathrm{Id}_2\}, \qquad \{-\mathrm{Id}_2\}, \qquad \{I, -I\}, \qquad \{J, -J\}, \qquad \{K, -K\}.
> $$
>
> *Source: not from lecture*

^lem-74-6

> [!proof]+ Proof
> $\pm\mathrm{Id}_2$ are scalar matrices, so they commute with every $g$ and form one-element classes. Conjugation by $\pm g$ is the same as conjugation by $g$, since $(-g)X(-g)^{-1} = gXg^{-1}$. By the relations of Lemma [[§74 The Groups Q₈ and A₄#^lem-74-1|§74.1]], with $J^{-1} = -J$ and $K^{-1} = -K$,
>
> $$
> JIJ^{-1} = -JIJ = KJ = -I, \qquad KIK^{-1} = -KIK = -JK = -I,
> $$
>
> and $I$, $\pm\mathrm{Id}_2$ commute with $I$. So the class of $I$ is $\{I, -I\}$. The relations are unchanged by the cyclic substitution $I \to J \to K \to I$, so the same computation gives the classes $\{J, -J\}$ and $\{K, -K\}$. The five sets cover the eight elements of $Q_8$.

^pf-74-6

*Uses:* [[§74 The Groups Q₈ and A₄#^lem-74-1|§74.1]]

> [!theorem] Proposition §74.7: The Character Table of $Q_8$
> Up to isomorphism, the simple complex representations of $Q_8$ are four one-dimensional representations $\chi_0, \chi_I, \chi_J, \chi_K$ and the two-dimensional representation $W$ (Definition [[§74 The Groups Q₈ and A₄#^def-74-2|§74.2]]), with the character table
>
> $$
> \begin{array}{c|ccccc}
> & \mathrm{Id}_2 & -\mathrm{Id}_2 & \pm I & \pm J & \pm K \\ \hline
> \chi_0 & 1 & 1 & 1 & 1 & 1 \\
> \chi_I & 1 & 1 & 1 & -1 & -1 \\
> \chi_J & 1 & 1 & -1 & 1 & -1 \\
> \chi_K & 1 & 1 & -1 & -1 & 1 \\
> \chi_W & 2 & -2 & 0 & 0 & 0
> \end{array}
> $$
>
> Here $\chi_X$ ($X = I, J, K$) is $1$ on $\pm\mathrm{Id}_2$ and $\pm X$, and $-1$ on the other four elements.
>
> *Source: not from lecture*

^prop-74-7

> [!proof]+ Proof
> *Idea:* the sign of a quaternion does not matter for the one-dimensional representations, so they come from the Klein four-group; with $W$ they are as many as conjugacy classes.
>
> *The one-dimensional representations.* Let $\pi: Q_8 \to \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ send $\pm\mathrm{Id}_2$, $\pm I$, $\pm J$, $\pm K$ to $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$. It is a homomorphism: the sign of a product does not affect $\pi$, and the products of $I, J, K$ in Lemma [[§74 The Groups Q₈ and A₄#^lem-74-1|§74.1]] are matched, e.g. $IJ = K$ and $(1, 0) + (0, 1) = (1, 1)$, $I^2 = -\mathrm{Id}_2$ and $(1, 0) + (1, 0) = (0, 0)$. For $u, v \in \{0, 1\}$, $(a, b) \mapsto (-1)^{ua + vb}$ is a homomorphism $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z} \to \mathbb{C}^\times$, since the exponent is additive modulo $2$. Composing with $\pi$ gives four homomorphisms $Q_8 \to \mathbb{C}^\times$, that is, four one-dimensional representations (Example [[§61 Representations and Subrepresentations#^ex-61-2|§61.2]]); $(u, v) = (0, 0), (1, 0), (0, 1), (1, 1)$ give $\chi_0$, $\chi_J$, $\chi_I$, $\chi_K$ with the values in the table. A one-dimensional representation is simple, and the four have different characters, so they are pairwise non-isomorphic (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]).
>
> *$W$.* $W$ is simple (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-3|§74.3]]), with the character of Proposition [[§74 The Groups Q₈ and A₄#^prop-74-2|§74.2]]. It has dimension $2$, so it is isomorphic to none of the four.
>
> *Completeness.* These are five pairwise non-isomorphic simple representations, and $Q_8$ has five conjugacy classes (Lemma [[§74 The Groups Q₈ and A₄#^lem-74-6|§74.6]]). By A Complete List of Simple Representations (Corollary [[§71 The Character Table#^cor-71-10|§71.10]]), every simple complex representation of $Q_8$ is isomorphic to exactly one of them.

^pf-74-7

*Uses:* [[§74 The Groups Q₈ and A₄#^lem-74-1|§74.1]], [[§61 Representations and Subrepresentations#^ex-61-2|Ex. §61.2]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§74 The Groups Q₈ and A₄#^prop-74-3|§74.3]], [[§74 The Groups Q₈ and A₄#^prop-74-2|§74.2]], [[§74 The Groups Q₈ and A₄#^lem-74-6|§74.6]], [[§71 The Character Table#^cor-71-10|§71.10]]

The squares of the dimensions add up to $1 + 1 + 1 + 1 + 4 = 8 = |Q_8|$, as Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]] of the next chapter requires (Example [[§75 The Regular Representation and Its Decomposition#^ex-75-2|§75.2]]). The dihedral group of order $8$ has the same character table, although it is not isomorphic to $Q_8$ (it has five elements of order $2$, and $Q_8$ has one): a character table does not determine the group.

Compare the rotation representation of $\mathbb{Z}/4\mathbb{Z}$ (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]): that is a real representation which is simple over $\mathbb{R}$ and splits over $\mathbb{C}$. Here the situation is the opposite one: $W$ is simple over $\mathbb{C}$, its character is real, and it does not come from a real representation.

## The Alternating Group $A_4$

Notation of the submitted solution. It writes $V_4$ for the Klein four-group, which consists of $e$ and the three double transpositions and is called $K$ in the rest of these notes (Definition [[§39 Sources of Normal Subgroups#^def-39-1|§39.1]]); here $V_4$ is not the representation $V_4$ of $S_4$ in [[§73 The Character Table of S₄|§73]]. It writes $Z_G(g)$ for the centralizer, called $C_G(g)$ in these notes (Definition [[§34 Conjugation as an Action and the Class Equation#^def-34-1|§34.1]]), and it composes permutations from right to left, as these notes do.

> [!theorem] Proposition §74.8: The Conjugacy Classes of $A_4$
> The alternating group $A_4$ has exactly four conjugacy classes (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]):
>
> 1. $\{e\}$, of size $1$;
> 2. $D = \{(1\,2)(3\,4),\ (1\,3)(2\,4),\ (1\,4)(2\,3)\}$, of size $3$;
> 3. $C_+ = \{(1\,2\,3),\ (1\,4\,2),\ (1\,3\,4),\ (2\,4\,3)\}$, of size $4$;
> 4. $C_- = \{(1\,3\,2),\ (1\,2\,4),\ (1\,4\,3),\ (2\,3\,4)\}$, of size $4$.
>
> So the eight $3$-cycles, which form one conjugacy class of $S_4$, fall into two conjugacy classes of $A_4$, and $C_-$ consists of the inverses of the elements of $C_+$.
>
> *Source: PS 11.2(1)*

^prop-74-8

> [!proof]+ Proof
> *Idea:* conjugation in $S_4$ relabels the entries of a cycle; the centralizer of $(1\,2\,3)$ in $S_4$ lies in $A_4$, so $s(1\,2\,3)s^{-1}$ is conjugate to $(1\,2\,3)$ inside $A_4$ exactly when $s$ is even.
>
> *(As submitted.)* Conjugacy classes of $A_4$ are taken with respect to conjugation by elements of $A_4$: the class of $g \in A_4$ is $\{hgh^{-1} : h \in A_4\}$.
>
> **The elements of $\boldsymbol{A_4}$.** The $12$ even permutations of $\{1, 2, 3, 4\}$ are
>
> | cycle type | elements | number |
> |---|---|---|
> | identity | $e$ | $1$ |
> | double transpositions | $(12)(34),\ (13)(24),\ (14)(23)$ | $3$ |
> | $3$-cycles | $(123),\ (132),\ (124),\ (142),\ (134),\ (143),\ (234),\ (243)$ | $8$ |
>
> **Conjugating cycles.** For $\sigma \in S_4$ and distinct $a_1, \dots, a_k$,
>
> $$
> \sigma\,(a_1\ a_2\ \cdots\ a_k)\,\sigma^{-1} = \big(\sigma(a_1)\ \sigma(a_2)\ \cdots\ \sigma(a_k)\big) , \tag{11.2.1}
> $$
>
> since both sides send $\sigma(a_m)$ to $\sigma(a_{m+1})$ (indices mod $k$) and fix every other point. Applying (11.2.1) to each cycle of a product of disjoint cycles, conjugation preserves cycle type.
>
> **The class of $e$.** Since $heh^{-1} = e$ for all $h$, the class of $e$ is $\{e\}$.
>
> **The double transpositions.** Let $D = \{(12)(34), (13)(24), (14)(23)\}$. By (11.2.1), for $\sigma \in A_4$,
>
> $$
> \sigma\,(12)(34)\,\sigma^{-1} = \big(\sigma(1)\ \sigma(2)\big)\big(\sigma(3)\ \sigma(4)\big) ,
> $$
>
> and since $\sigma$ is a bijection the four entries are distinct, so this is a double transposition; hence the class of $(12)(34)$ is contained in $D$. Conversely, the even permutations $(123)$ and $(132)$ give
>
> $$
> \begin{aligned}(123)\,(12)(34)\,(123)^{-1} &= (23)(14) = (14)(23) , \\
> (132)\,(12)(34)\,(132)^{-1} &= (31)(24) = (13)(24) .\end{aligned}
> $$
>
> Therefore $D$ is a single conjugacy class, of size $3$.
>
> **The $3$-cycles: the centralizer of $(123)$.** Let $Z_{S_4}\big((123)\big) = \{z \in S_4 : z(123)z^{-1} = (123)\}$. By (11.2.1), $z(123)z^{-1} = \big(z(1)\ z(2)\ z(3)\big)$, which equals $(123)$ if and only if $\big(z(1), z(2), z(3)\big)$ is a cyclic rotation of $(1, 2, 3)$. In that case $z$ maps $\{1, 2, 3\}$ onto itself, hence $z(4) = 4$. Thus
>
> $$
> Z_{S_4}\big((123)\big) = \{e,\ (123),\ (132)\} \subseteq A_4 .
> $$
>
> **The $3$-cycles: a parity criterion.** Every $3$-cycle $(abc)$ equals $s(123)s^{-1}$ for some $s \in S_4$, namely any $s$ with $s(1) = a$, $s(2) = b$, $s(3) = c$, by (11.2.1). We claim: for $s \in S_4$,
>
> $$
> s(123)s^{-1} \text{ is conjugate to } (123) \text{ in } A_4 \iff s \text{ is even} .
> $$
>
> If $s$ is even, then $s \in A_4$ and the statement holds by definition. Conversely, suppose $s(123)s^{-1} = t(123)t^{-1}$ for some $t \in A_4$. Then $(s^{-1}t)(123)(s^{-1}t)^{-1} = (123)$, so $s^{-1}t \in Z_{S_4}\big((123)\big) \subseteq A_4$. Hence $s^{-1}t$ is even, and since $t$ is even, so is $s$.
>
> **The $3$-cycles: two classes.** Let
>
> $$
> C_+ = \{s(123)s^{-1} : s \in S_4 \text{ even}\} , \qquad C_- = \{s(123)s^{-1} : s \in S_4 \text{ odd}\} .
> $$
>
> These cover all eight $3$-cycles, and they are disjoint by the parity criterion. The set $C_+$ is the class of $(123)$. The set $C_-$ is the class of $(12)(123)(12)^{-1} = (213) = (132)$: an odd $s$ factors as $s = a\,(12)$ with $a = s(12)$ even, so $s(123)s^{-1} = a\,(132)\,a^{-1}$; conversely $a(132)a^{-1} = \big(a(12)\big)(123)\big(a(12)\big)^{-1}$ with $a(12)$ odd.
>
> **Sizes.** The action of $A_4$ on itself by conjugation has the class of $(123)$ as an orbit, with stabilizer $Z_{A_4}\big((123)\big) = Z_{S_4}\big((123)\big) \cap A_4 = \{e, (123), (132)\}$. By the orbit–stabilizer theorem, $|C_+| = 12/3 = 4$, and then $|C_-| = 8 - 4 = 4$. Explicitly, conjugating $(123)$ by $e$ and by the three double transpositions via (11.2.1) gives four distinct elements of $C_+$, hence all of $C_+$; and $C_-$, the class of $(132) = (123)^{-1}$, consists of their inverses, since conjugation commutes with taking inverses:
>
> $$
> C_+ = \{(123),\ (142),\ (134),\ (243)\} , \qquad C_- = \{(132),\ (124),\ (143),\ (234)\} .
> $$
>
> **Conclusion.** $A_4$ has four conjugacy classes:
>
> $$
> \begin{array}{l|cccc}
> \text{class} & \{e\} & D & C_+ \ni (123) & C_- \ni (132) \\ \hline
> \text{size} & 1 & 3 & 4 & 4
> \end{array}
> $$
>
> and $1 + 3 + 4 + 4 = 12 = |A_4|$.

^pf-74-8

The problem set points to Problem 5.2 for this part. That problem gives the general criterion (Proposition [[§44 Conjugacy in a Normal Subgroup#^prop-44-1|§44.1]]): for $N \trianglelefteq G$ and $g \in N$, the element $hgh^{-1}$ is conjugate to $g$ in $N$ exactly when $h \in C_G(g)N$. The submitted proof derives the case $N = A_4$, $g = (1\,2\,3)$ directly: there $C_{S_4}(g) \subseteq A_4$, so $C_{S_4}(g)A_4 = A_4$.

> [!theorem] Proposition §74.9: The One-Dimensional Representations of $A_4$
> Let $\omega = e^{2\pi i/3}$. For $c \in \{1, \omega, \omega^2\}$ let $\rho_c: A_4 \to \mathbb{C}^\times$ be the function with
>
> $$
> \rho_c(g) = 1 \ \text{ for } g \in \{e\} \cup D, \qquad \rho_c(g) = c \ \text{ for } g \in C_+, \qquad \rho_c(g) = c^{-1} \ \text{ for } g \in C_-,
> $$
>
> with the classes of Proposition [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]]. Then $\rho_1$, $\rho_\omega$, $\rho_{\omega^2}$ are homomorphisms, and they are all the homomorphisms $A_4 \to \mathbb{C}^\times$. So, up to isomorphism, $A_4$ has exactly three one-dimensional complex representations; they are simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) and pairwise non-isomorphic.
>
> *Source: PS 11.2(2)*

^prop-74-9

> [!proof]+ Proof
> *Idea:* a homomorphism to $\mathbb{C}^\times$ is constant on conjugacy classes and trivial on commutators, and $(1\,2)(3\,4)$ is a commutator; so only the value $c$ at $(1\,2\,3)$ is free, with $c^3 = 1$. The three candidates exist because they factor through $A_4/V_4$, a cyclic group of order $3$.
>
> *(As submitted.)*
>
> **$1$-dimensional representations.** A $1$-dimensional representation of $A_4$ over $\mathbb{C}$ is $V = \mathbb{C}$ with a homomorphism $\rho \colon A_4 \to \operatorname{GL}_1(\mathbb{C}) = \mathbb{C}^\times$, $g$ acting by multiplication by $\rho(g)$. It is automatically simple, since $V \neq 0$ and the only subspaces of $V$ are $0$ and $V$. Two such representations $\rho, \rho'$ are isomorphic if and only if $\rho = \rho'$: an isomorphism is multiplication by some $c \in \mathbb{C}^\times$, and $c\,\rho(g)\,c^{-1} = \rho(g)$ since $\mathbb{C}^\times$ is commutative. Hence the $1$-dimensional simple representations of $A_4$, up to isomorphism, are exactly the homomorphisms $\rho \colon A_4 \to \mathbb{C}^\times$. For such $\rho$ the trace of the $1 \times 1$ matrix $\rho(g)$ is $\rho(g)$ itself, so $\chi_V = \rho$ is a homomorphism into the abelian group $\mathbb{C}^\times$, i.e. a character in the sense of Problem 2.4.
>
> Fix a homomorphism $\rho \colon A_4 \to \mathbb{C}^\times$.
>
> **Constant on conjugacy classes.** By Problem 2.4(a), $\rho$ is constant on each conjugacy class. By part (1), $\rho$ is therefore determined by its values on $e$, $(12)(34) \in D$, $(123) \in C_+$ and $(132) \in C_-$.
>
> **The identity.** Since $\rho$ is a homomorphism, $\rho(e) = 1$.
>
> **The double transpositions.** With $g = (123)$ and $h = (124)$, both in $A_4$, formula (11.2.1) gives $ghg^{-1} = \big(g(1)\ g(2)\ g(4)\big) = (234)$, and composing (right to left) with $h^{-1} = (142)$,
>
> $$
> g\,h\,g^{-1}h^{-1} = (234)(142) = (12)(34) ,
> $$
>
> since $(234)(142)$ sends $1 \mapsto 4 \mapsto 2$, $2 \mapsto 1 \mapsto 1$, $3 \mapsto 3 \mapsto 4$ and $4 \mapsto 2 \mapsto 3$. Thus $(12)(34)$ is a commutator in $A_4$, and by Problem 2.4(b),
>
> $$
> \rho\big((12)(34)\big) = \rho(g)\,\rho(h)\,\rho(g)^{-1}\rho(h)^{-1} = 1 .
> $$
>
> Hence $\rho = 1$ on $D$.
>
> **The $3$-cycles.** Let $c = \rho\big((123)\big)$. Since $(123)(132) = e$, $\rho\big((132)\big) = c^{-1}$. Since $(123)^3 = e$,
>
> $$
> c^3 = \rho\big((123)^3\big) = \rho(e) = 1 ,
> $$
>
> so $c \in \{1, \omega, \omega^2\}$, where $\omega = e^{2\pi i/3}$.
>
> **At most three.** Therefore $\rho = \rho_c$ for some $c \in \{1, \omega, \omega^2\}$, where
>
> $$
> \rho_c(g) = \begin{cases} 1 , & g \in \{e\} \cup D , \\ c , & g \in C_+ , \\ c^{-1} , & g \in C_- , \end{cases} \tag{11.2.2}
> $$
>
> and $A_4$ has at most three $1$-dimensional representations. The case $c = 1$ is the trivial representation.
>
> **The subgroup $V_4$.** Let $V_4 = \{e\} \cup D$. Each element of $D$ is its own inverse, and composing right to left,
>
> $$
> \begin{aligned}(12)(34)\,(13)(24) &= (13)(24)\,(12)(34) = (14)(23) , \\
> (12)(34)\,(14)(23) &= (14)(23)\,(12)(34) = (13)(24) , \\
> (13)(24)\,(14)(23) &= (14)(23)\,(13)(24) = (12)(34) ;\end{aligned}
> $$
>
> for instance, in $(12)(34)\,(13)(24)$ the points move as $1 \mapsto 3 \mapsto 4$, $4 \mapsto 2 \mapsto 1$, $2 \mapsto 4 \mapsto 3$, $3 \mapsto 1 \mapsto 2$, and the other five products are checked in the same way. Hence $V_4$ contains $e$ and is closed under products and inverses, so it is a subgroup of $A_4$. By part (1) it is a union of conjugacy classes, so $hV_4h^{-1} = V_4$ for all $h \in A_4$, and $V_4$ is a normal subgroup of $A_4$.
>
> **The quotient $A_4/V_4$.** By Lagrange's theorem, $|A_4/V_4| = 12/4 = 3$. A group of prime order is cyclic: any non-identity element generates a subgroup whose order divides the group order and is not $1$. Hence $A_4/V_4$ is cyclic, generated by $x = (123)V_4 \neq V_4$, and in particular abelian. Let $\pi \colon A_4 \to A_4/V_4$ be the quotient homomorphism.
>
> **The classes are cosets.** For $g, h \in A_4$, since $A_4/V_4$ is abelian,
>
> $$
> \pi(hgh^{-1}) = \pi(h)\,\pi(g)\,\pi(h)^{-1} = \pi(g) ,
> $$
>
> so each conjugacy class lies in a single coset of $V_4$. Since $(123) \in C_+$, $C_+ \subseteq (123)V_4$, and both sets have $4$ elements, by part (1) and $|V_4| = 4$. Hence $C_+ = (123)V_4 = x$, and likewise $C_- = (132)V_4 = x^{-1} = x^2$.
>
> **Existence.** Let $c \in \{1, \omega, \omega^2\}$ and define $\psi_c \colon A_4/V_4 \to \mathbb{C}^\times$ by $\psi_c(x^k) = c^k$. This is well-defined: if $x^k = x^{k'}$, then $k \equiv k' \pmod 3$, so $c^k = c^{k'}$ since $c^3 = 1$. It is a homomorphism: $\psi_c(x^k x^{k'}) = c^{k+k'} = \psi_c(x^k)\,\psi_c(x^{k'})$. The composition $\psi_c \circ \pi \colon A_4 \to \mathbb{C}^\times$ is a homomorphism, and by the previous step it equals $1$ on $V_4$, $c$ on $C_+$ and $c^2 = c^{-1}$ on $C_-$; that is, $\psi_c \circ \pi = \rho_c$ as in (11.2.2). Hence each $\rho_c$ is a $1$-dimensional representation of $A_4$.
>
> **Conclusion.** The three representations $\rho_1, \rho_\omega, \rho_{\omega^2}$ take the distinct values $1, \omega, \omega^2$ at $(123)$, so they are pairwise distinct, hence pairwise non-isomorphic; each is $1$-dimensional, hence simple. Together with the bound above, the $1$-dimensional simple representations of $A_4$ are, up to isomorphism, exactly
>
> $$
> \begin{array}{c|cccc}
> & \{e\} & D & C_+ & C_- \\ \hline
> \rho_1 & 1 & 1 & 1 & 1 \\
> \rho_\omega & 1 & 1 & \omega & \omega^2 \\
> \rho_{\omega^2} & 1 & 1 & \omega^2 & \omega
> \end{array}
> $$

^pf-74-9

**Transcription note (PS 11.2(2)).** “Problem 2.4(a)” and “Problem 2.4(b)” in the submitted proof are parts (1) and (2) of Problem 2.4: Characters Are Constant on Conjugacy Classes (Proposition [[§46 Characters#^prop-46-1|§46.1]]) and Characters Kill Commutators (Proposition [[§47 Commutators#^prop-47-1|§47.1]]). That $V_4$ is normal in $A_4$ with $A_4/V_4 \cong \mathbb{Z}/3\mathbb{Z}$ is also part of Proposition [[§41 The First and Second Isomorphism Theorems#^prop-41-3|§41.3]]; the submitted proof shows it directly.

![[m493-74-5.svg]]

*(Not from lecture; figure added.)* Propositions [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]]–[[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]] in one picture. The twelve elements of $A_4$ fall into the three cosets of $V_4$; the first coset is the union of the classes $\{e\}$ and $D$, the other two are the classes $C_+$ and $C_-$. A one-dimensional representation $\rho_c$ is constant on each coset, with the values $1$, $c$, $c^2$. The last row gives the character of the three-dimensional representation $U$.

> [!theorem] Proposition §74.10: A Three-Dimensional Simple Representation of $A_4$
> Let $A_4$ act on $P = \mathbb{C}^4$ by permuting the coordinates, and let
>
> $$
> U = \Big\{\sum_{i=1}^4 x_ie_i \in \mathbb{C}^4 : x_1 + x_2 + x_3 + x_4 = 0\Big\}.
> $$
>
> Then $U$ is a subrepresentation of dimension $3$, its character is
>
> $$
> \chi_U = (3, -1, 0, 0) \qquad \text{on the classes } \{e\},\ D,\ C_+,\ C_-
> $$
>
> of Proposition [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]], and $U$ is simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]).
>
> *Source: PS 11.2(3)*

^prop-74-10

> [!proof]+ Proof
> *Idea:* the permutation representation is the trivial line plus $U$, so $\chi_U$ is the number of fixed points minus $1$; then $\dim\operatorname{Hom}_{A_4}(U, U) = \frac{1}{12}(9 + 3) = 1$.
>
> *(As submitted.)* **The permutation representation.** Let $e_1, e_2, e_3, e_4$ be the standard basis of $P = \mathbb{C}^4$, and let $g \in A_4$ act by the linear map $\rho_P(g)$ determined by
>
> $$
> \rho_P(g)\, e_i = e_{g(i)} , \qquad i = 1, 2, 3, 4 .
> $$
>
> This is a representation: $\rho_P(e) = \mathrm{Id}$, and $\rho_P(g)\,\rho_P(h)\, e_i = e_{g(h(i))} = \rho_P(gh)\, e_i$ for all $i$, so $\rho_P(g)\rho_P(h) = \rho_P(gh)$. On coordinates, $\rho_P(g) \sum_i x_i e_i = \sum_i x_i e_{g(i)}$, i.e. $\rho_P(g)$ permutes the coordinates.
>
> **Two subrepresentations.** Let
>
> $$
> L = \operatorname{span}\{e_1 + e_2 + e_3 + e_4\} , \qquad U = \Big\{\sum_{i=1}^4 x_i e_i \in \mathbb{C}^4 : x_1 + x_2 + x_3 + x_4 = 0\Big\} .
> $$
>
> Since $\rho_P(g)$ permutes the coordinates, it fixes $e_1 + e_2 + e_3 + e_4$ and preserves the sum of the coordinates. Hence $L$ and $U$ are subrepresentations, and $g$ acts trivially on $L$. We have $\dim L = 1$, and $\dim U = 3$, since $U$ is the kernel of the nonzero linear functional $\sum_i x_i e_i \mapsto \sum_i x_i$. Moreover $L \cap U = 0$, because the coordinates of $e_1 + e_2 + e_3 + e_4$ sum to $4 \neq 0$. Since $\dim L + \dim U = 4$,
>
> $$
> P = L \oplus U .
> $$
>
> **The character of $U$.** The matrix of $\rho_P(g)$ in the standard basis is a permutation matrix whose $(i, i)$ entry is $1$ if $g(i) = i$ and $0$ otherwise, so $\chi_P(g)$ is the number of fixed points of $g$ on $\{1, 2, 3, 4\}$. In a basis of $P$ consisting of a basis of $L$ followed by a basis of $U$, the matrix of $\rho_P(g)$ is block diagonal with blocks $\rho_L(g) = 1$ and $\rho_U(g)$, so $\chi_P = \chi_L + \chi_U = 1 + \chi_U$. Using the classes of part (1),
>
> $$
> \begin{array}{l|cccc}
> \text{class} & \{e\} & D & C_+ & C_- \\ \hline
> \text{size} & 1 & 3 & 4 & 4 \\
> \chi_P & 4 & 0 & 1 & 1 \\
> \chi_U = \chi_P - 1 & 3 & -1 & 0 & 0
> \end{array}
> $$
>
> **The dimension of $\operatorname{Hom}_{A_4}(U, U)$.** Since $g^{-1}$ fixes exactly the points that $g$ fixes, $\chi_U(g^{-1}) = \chi_U(g)$. By the dimension formula for spaces of homomorphisms used in Problem 11.1(2) ($A_4$ is finite, $\mathbb{C}$ contains $\mathbb{Q}$, $U$ is finite-dimensional),
>
> $$
> \dim \operatorname{Hom}_{A_4}(U, U) = \frac{1}{12} \sum_{g \in A_4} \chi_U(g)^2 = \frac{1}{12}\big(1 \cdot 3^2 + 3 \cdot (-1)^2 + 4 \cdot 0^2 + 4 \cdot 0^2\big) = \frac{12}{12} = 1 .
> $$
>
> **Simplicity.** By the simplicity test used in Problem 11.1(2), $U$ is a simple representation of $A_4$ of dimension $3$.

^pf-74-10

> [!theorem] Corollary §74.11: The Character Table of $A_4$
> Up to isomorphism, the simple complex representations of $A_4$ are exactly $\rho_1$, $\rho_\omega$, $\rho_{\omega^2}$ (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-9|§74.9]]) and $U$ (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]]). The character table (Definition [[§67 Characters of Representations#^def-67-2|§67.2]]) of $A_4$ over $\mathbb{C}$, with $\omega = e^{2\pi i/3}$, is
>
> | class | $\{e\}$ | $D \ni (1\,2)(3\,4)$ | $C_+ \ni (1\,2\,3)$ | $C_- \ni (1\,3\,2)$ |
> |---|---|---|---|---|
> | class size | $1$ | $3$ | $4$ | $4$ |
> | $\rho_1$ (trivial) | $1$ | $1$ | $1$ | $1$ |
> | $\rho_\omega$ | $1$ | $1$ | $\omega$ | $\omega^2$ |
> | $\rho_{\omega^2}$ | $1$ | $1$ | $\omega^2$ | $\omega$ |
> | $U$ | $3$ | $-1$ | $0$ | $0$ |
>
> *Source: not from lecture*

^cor-74-11

> [!proof]+ Proof
> *(Not part of the problem set; it completes Problem 11.2.)* The four representations are simple (Propositions [[§74 The Groups Q₈ and A₄#^prop-74-9|§74.9]] and [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]]), and their characters are four different rows, so no two of them are isomorphic (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]). $A_4$ has four conjugacy classes (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]]), so by WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]) there are at most four pairwise non-isomorphic simple representations over $\mathbb{C}$. Hence every simple representation is isomorphic to one of the four.

^pf-74-11

*Uses:* [[§74 The Groups Q₈ and A₄#^prop-74-9|§74.9]], [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]], [[§71 The Character Table#^cor-71-9|§71.9]]

> [!example] Example §74.1: Restricting the Representations of $S_4$ to $A_4$
> A representation $V$ of $S_4$ is also a representation of $A_4$: only the elements of $A_4$ are allowed to act. This is the pullback of $V$ along the inclusion $A_4 \to S_4$ (Definition [[§73 The Character Table of S₄#^def-73-1|§73.1]]), and its character is the character of $V$ at the elements of $A_4$ (Lemma [[§73 The Character Table of S₄#^lem-73-12|§73.12]](1)). On the classes $\{e\}$, $D$, $C_+$, $C_-$ of $A_4$ the five simple representations of $S_4$ (Theorem [[§73 The Character Table of S₄#^thm-73-9|§73.9]], over $\mathbb{C}$) have the characters
>
> | on $A_4$ | $\{e\}$ | $D$ | $C_+$ | $C_-$ | as a representation of $A_4$ |
> |---|---|---|---|---|---|
> | trivial | $1$ | $1$ | $1$ | $1$ | $\rho_1$ |
> | sign | $1$ | $1$ | $1$ | $1$ | $\rho_1$ |
> | $V_2$ | $3$ | $-1$ | $0$ | $0$ | $U$ |
> | $V_3 = \operatorname{Hom}(\mathrm{sign}, V_2)$ | $3$ | $-1$ | $0$ | $0$ | isomorphic to $U$ |
> | the two-dimensional one | $2$ | $2$ | $-1$ | $-1$ | isomorphic to $\rho_\omega \oplus \rho_{\omega^2}$ |
>
> 1. The sign is $1$ on $A_4$, so the sign representation becomes trivial, and $V_3$, on which $\sigma$ acts by $\operatorname{sgn}(\sigma)\rho_{V_2}(\sigma)$ (Lemma [[§73 The Character Table of S₄#^lem-73-6|§73.6]](1)), becomes the same as $V_2$.
> 2. $V_2$ is the space $U$ of Proposition [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]], for $k = \mathbb{C}$. It stays simple on $A_4$.
> 3. The two-dimensional simple representation of $S_4$ (Proposition [[§73 The Character Table of S₄#^prop-73-8|§73.8]]) has the values $2$, $2$, $-1$, $-1$ on $A_4$, because both $C_+$ and $C_-$ consist of $3$-cycles. This is $\rho_\omega + \rho_{\omega^2}$, since $\omega + \omega^2 = -1$. Representations of $A_4$ with the same character are isomorphic (Corollary [[§71 The Character Table#^cor-71-12|§71.12]]), so on $A_4$ it is isomorphic to $\rho_\omega \oplus \rho_{\omega^2}$: a representation that is simple for $S_4$ and not simple for the subgroup $A_4$.
>
> *Source: not from lecture*

^ex-74-1
