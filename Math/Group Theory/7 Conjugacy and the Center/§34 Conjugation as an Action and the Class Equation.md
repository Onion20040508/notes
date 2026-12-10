---
type: section
subject: "[[Group Theory]]"
chapter: 7
section: 34
tags: [group-theory, math493]
---
← [[§33 Conjugacy Classes]] · ↑ [[· 7 Conjugacy and the Center]] · [[§35 The Center]] →

*Stage: actions — Conjugation is an action whose stabilizers are the centralizers, so class sizes divide $|G|$ and add up to $|G|$ in the class equation. Applications: groups of order $4$ are abelian, and a group with three conjugacy classes has order $3$ or $6$.*

*Reference: Pinter Ch. 13, Ex. I; Ch. 15, Ex. G (the class equation).*

> [!definition] Definition §34.1: Centralizer
> For $g$ in a group $G$, the **centralizer** of $g$ is $C_G(g) := \{h \in G : hg = gh\}$, the set of elements commuting with $g$. ([[493 Problem Set 3#^hw-3-4|Problem Set 3]] writes $Z(g)$ and [[493 Problem Set 5#^hw-5-2|Problem Set 5]] writes $Z_G(g)$; these notes reserve $Z(G)$ for the [[§33 Conjugacy Classes#^def-33-5|center]].)
>
> *Source: PS 3.4*
>
> *Pinter: Chapter 13, Exercise I*

^def-34-1

> [!theorem] Proposition §34.1: The Conjugation Action
> A group $G$ acts on itself by conjugation, $h \star g := hgh^{-1}$. Under this action, for $g \in G$:
> 1. the orbit of $g$ is its conjugacy class $\operatorname{Conj}(g)$;
> 2. the stabilizer of $g$ is the centralizer $C_G(g)$; in particular $C_G(g)$ is a subgroup of $G$;
> 3. $g$ has a one-point orbit if and only if $C_G(g) = G$, if and only if $g$ is central.
>
> The corresponding homomorphism $G \to S_G$ ([[§25 Actions#^thm-25-3|§25.3]]) is $h \mapsto c_h$, with image the inner automorphisms ([[§18 Conjugation, Products, and Pointwise Products#^def-18-4|Def. §18.4]]) and kernel $\{h : hgh^{-1} = g \text{ for all } g\} = Z(G)$.
>
> *Source: PS 3.4(1)*
>
> *Pinter: Chapter 13, Exercise I2 (part 2)*

^prop-34-1

> [!proof]+ Proof
> It is an action: $e \star g = g$, and $h_1 \star (h_2 \star g) = h_1 h_2 g h_2^{-1} h_1^{-1} = (h_1h_2) \star g$. (1) is the definition of $\operatorname{Conj}(g)$. (2) $h$ fixes $g$ iff $hgh^{-1} = g$ iff $hg = gh$; it is a subgroup because stabilizers are ([[§26 Stabilizers and Fixed Points#^prop-26-1|§26.1]]). (3) The orbit is $\{g\}$ iff every $h$ fixes $g$ iff $C_G(g) = G$ iff $hg = gh$ for all $h$, i.e. iff $g$ is central; this is WS 3.5 (Central iff Singleton Conjugacy Class, Proposition [[§33 Conjugacy Classes#^prop-33-5|§33.5]]) in the language of the action. The kernel of $h \mapsto c_h$ is the set of $h$ acting trivially on every $g$, i.e. commuting with everything.

^pf-34-1

*Uses:* [[§25 Actions#^def-25-1|Def. §25.1]], [[§27 Orbits#^def-27-1|Def. §27.1]], [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]], [[§34 Conjugation as an Action and the Class Equation#^def-34-1|Def. §34.1]], [[§26 Stabilizers and Fixed Points#^prop-26-1|§26.1]], [[§25 Actions#^thm-25-3|§25.3]], [[§25 Actions#^def-25-4|Def. §25.4]], [[§18 Conjugation, Products, and Pointwise Products#^def-18-2|Def. §18.2]], [[§33 Conjugacy Classes#^def-33-4|Def. §33.4]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]], [[§33 Conjugacy Classes#^prop-33-5|§33.5]]

*Uses:* [[§25 Actions#^def-25-1|Def. §25.1]], [[§27 Orbits#^def-27-1|Def. §27.1]], [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]], [[§34 Conjugation as an Action and the Class Equation#^def-34-1|Def. §34.1]], [[§26 Stabilizers and Fixed Points#^prop-26-1|§26.1]], [[§25 Actions#^thm-25-3|§25.3]], [[§25 Actions#^def-25-4|Def. §25.4]], [[§18 Conjugation, Products, and Pointwise Products#^def-18-2|Def. §18.2]], and Pointwise Products#^def-18-4|Def. §18.4]], [[§33 Conjugacy Classes#^def-33-4|Def. §33.4]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]]

> [!remark]- Connections
> - For a matrix group, conjugation X ↦ gXg⁻¹ applied to tangent vectors at the identity is the adjoint action, [[§25 The Geometric Tangent Space#^def-25-2|591 Def. §25.2]].

> [!theorem] Corollary §34.2: Class Sizes Divide the Group Order
> For every $g$ in a finite group $G$, $|\operatorname{Conj}(g)| = [G : C_G(g)]$ divides $|G|$, and $|\operatorname{Conj}(g)| \cdot |C_G(g)| = |G|$.
>
> *Source: PS 3.4(1)*
>
> *Pinter: Chapter 13, Exercise I6*

^cor-34-2

> [!proof]+ Proof
> [[§30 Orbit–Stabilizer#^thm-30-3|Orbit–Stabilizer, §30.3]] applied to the conjugation action.

^pf-34-2

*Uses:* [[§30 Orbit–Stabilizer#^thm-30-3|§30.3]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]]

> [!remark] Remark: Notation: $C_G(g)$ versus $Z(g)$
> [[493 Problem Set 3#^hw-3-4|Problem Set 3]] writes $Z(g)$ for the centralizer of $g$; these notes write $C_G(g)$, reserving $Z(G)$ for the center. They are related by $Z(G) = \bigcap_{g} C_G(g)$, and $g \in Z(G)$ iff $C_G(g) = G$.
>
> *Source: PS 3.4*

^rem-34-1

> [!theorem] Corollary §34.3: The Class Equation, Reciprocal Form
> Let $G$ be finite and let $g_1, \ldots, g_c$ be one representative from each conjugacy class. Then
>
> $$
> \sum_{i=1}^{c} \frac{1}{|C_G(g_i)|} = 1.
> $$
>
> *Source: PS 3.4(2)*

^cor-34-3

> [!proof]+ Proof
> *Idea:* Sum the class sizes $|G|/|C_G(g_i)|$ to $|G|$, then divide by $|G|$.
>
> The conjugacy classes partition $G$, so $|G| = \sum_i |\operatorname{Conj}(g_i)|$. By [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|Class Sizes Divide the Group Order]], $|\operatorname{Conj}(g_i)| = |G|/|C_G(g_i)|$. Divide by $|G|$.

^pf-34-3

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]], [[§27 Orbits#^prop-27-1|§27.1]], [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]

> [!theorem] Theorem §34.4: The Class Equation
> Let $G$ be a finite group and let $g_1, \ldots, g_r$ be representatives of the conjugacy classes with more than one element. Then
>
> $$
>
> |G| = |Z(G)| + \sum_{i=1}^{r} [G : C_G(g_i)],
> $$
>
> where each summand $[G : C_G(g_i)]$ is a divisor of $|G|$ greater than $1$.
>
> *Pinter: Chapter 15, Exercise G2 (with Chapter 13, Exercise I6)*

^thm-34-4

> [!proof]+ Proof
> *Idea:* Singleton classes make up $Z(G)$; every other class has size $[G : C_G(g_i)]$.
>
> $G$ is the disjoint union of its conjugacy classes ([[§27 Orbits#^prop-27-1|orbits partition, §27.1]]). The one-element classes are exactly $\{z\}$ for $z \in Z(G)$ by (3) [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|above]], contributing $|Z(G)|$; the remaining classes are $\operatorname{Conj}(g_i)$, of size $[G : C_G(g_i)]$ by [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|Class Sizes Divide the Group Order]].

^pf-34-4

*Uses:* [[§27 Orbits#^prop-27-1|§27.1]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]], [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]]

> [!remark]- Connections
> - The key input for [[§35 The Center#^thm-35-2|Groups of Prime-Power Order Have Nontrivial Center, §35.2]] and [[§35 The Center#^cor-35-3|§35.3]]; one route to [[§29 The Index and Lagrange's Theorem#^thm-29-6|Cauchy's Theorem, §29.6]].

> [!example] Example §34.1: Class Equations of $S_3$ and $S_4$
> For $S_3$, the classes have sizes $1, 3, 2$ ([[§33 Conjugacy Classes#^ex-33-2|Ex. §33.2]]), so $6 = 1 + 3 + 2$ with $Z(S_3) = \{e\}$; the centralizers have orders $6, 2, 3$. For $S_4$: $24 = 1 + 6 + 3 + 8 + 6$, again with trivial center. In an abelian group every class is a singleton and the equation reads $|G| = |Z(G)|$.
>
> *Source: PS 3.4(2) · Lecture 35 · attribution uncertain*

^ex-34-1

> [!theorem] Proposition §34.5: Three Conjugacy Classes Force Order at Most $6$
> If $G$ is a finite group with exactly $3$ conjugacy classes, then $|G| \leq 6$.
>
> *Source: PS 3.6*

^prop-34-5

> [!proof]+ Proof
> *Idea:* In $\frac{1}{a} + \frac{1}{b} + \frac{1}{|G|} = 1$ with $a \leq b$, bound $a$, then $b$.
>
> Take representatives $g_1 = e, g_2, g_3$ (the class of $e$ is $\{e\}$). Then $C_G(e) = G$, and write $a = |C_G(g_2)| \leq b = |C_G(g_3)|$ after relabelling; both are at most $|G|$. The [[§34 Conjugation as an Action and the Class Equation#^cor-34-3|reciprocal class equation]] reads
>
> $$
> \frac{1}{a} + \frac{1}{b} + \frac{1}{|G|} = 1, \qquad \frac{1}{a} \geq \frac{1}{b} \geq \frac{1}{|G|}.
> $$
>
> Replacing each term by the largest, $1 \leq 3/a$, so $a \leq 3$; and $a \neq 1$, since otherwise the other two positive terms would sum to $0$. If $a = 2$: $\frac{1}{b} + \frac{1}{|G|} = \frac{1}{2}$ gives $\frac{1}{2} \leq \frac{2}{b}$, so $b \leq 4$; $b = 2$ is impossible, $b = 3$ gives $|G| = 6$, and $b = 4$ gives $|G| = 4$. If $a = 3$: $\frac{1}{b} + \frac{1}{|G|} = \frac{2}{3}$ gives $b \leq 3$, so $b = 3$ and $|G| = 3$. In every case $|G| \in \{3, 4, 6\}$.

^pf-34-5

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^cor-34-3|§34.3]], [[§34 Conjugation as an Action and the Class Equation#^def-34-1|Def. §34.1]]

> [!theorem] Proposition §34.6: Groups of Order $4$ Are Abelian
> Every group of order $4$ is abelian.
>
> *Source: not from lecture*
>
> *Pinter: Chapter 13, Exercise C3*

^prop-34-6

> [!proof]+ Proof
> By [[§29 The Index and Lagrange's Theorem#^cor-29-3|Lagrange]] every element has order $1$, $2$ or $4$. If some element has order $4$, the group is cyclic, hence abelian. Otherwise $x^2 = e$ for all $x$, i.e. $x = x^{-1}$ for all $x$, whence $ab = (ab)^{-1} = b^{-1}a^{-1} = ba$.

^pf-34-6

*Uses:* [[§29 The Index and Lagrange's Theorem#^cor-29-3|§29.3]], [[§17 Cyclic Groups#^cor-17-3|§17.3]], [[§4 Subgroups#^def-4-7|Def. §4.7]], [[§4 Subgroups#^def-4-8|Def. §4.8]], [[§2 First Consequences of the Axioms#^prop-2-4|§2.4]]

> [!theorem] Corollary §34.7: Exactly Three Conjugacy Classes: Order $3$ or $6$
> A finite group with exactly three conjugacy classes has order $3$ or $6$, and both occur: $\mathbb{Z}/3\mathbb{Z}$ and $S_3$.
>
> *Source: not from lecture*

^cor-34-7

> [!proof]+ Proof
> By Three Conjugacy Classes Force Order at Most $6$ ([[§34 Conjugation as an Action and the Class Equation#^prop-34-5|§34.5]]), $|G| \in \{3, 4, 6\}$. The case $|G| = 4$ solves the equation but not the problem: a group of order $4$ is abelian ([[§34 Conjugation as an Action and the Class Equation#^prop-34-6|§34.6]]), so its conjugacy classes are singletons and there are $4$ of them. Finally $\mathbb{Z}/3\mathbb{Z}$ has $3$ classes, and $S_3$ has $3$ classes, of sizes $1, 3, 2$.

^pf-34-7

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^prop-34-5|§34.5]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-6|§34.6]], [[§33 Conjugacy Classes#^prop-33-5|§33.5]], [[§33 Conjugacy Classes#^ex-33-2|Ex. §33.2]]

![[m493-32-1.svg]]
*The reciprocal class equation as a division of $G$: in each bar the class of $g_i$ takes up the fraction $|\operatorname{Conj}(g_i)|/|G| = 1/|C_G(g_i)|$. With three classes, $\tfrac1{|G|} + \tfrac1a + \tfrac1b = 1$ has only the solutions $|G| = 6$ (realized by $S_3$: $e$, the three transpositions, the two $3$-cycles), $|G| = 3$ (realized by $\mathbb{Z}/3\mathbb{Z}$), and $|G| = 4$, which is excluded (dashed) because a group of order $4$ is abelian and so has $4$ classes.*

> [!remark] Remark: Reading Chapter 7 Through Actions
> Everything in this chapter is an orbit or stabilizer computation for a conjugation action: the conjugacy classes of $S_n$ are the orbits of $S_n$ on itself, [[§33 Conjugacy Classes#^thm-33-3|classified by cycle type]]; the conjugacy class of a matrix is its orbit under $GL_n(\mathbb{C})$ acting on $\operatorname{Mat}_n(\mathbb{C})$ by $P \star A = PAP^{-1}$, classified (for distinct eigenvalues) by the [[§33 Conjugacy Classes#^prop-33-4|characteristic polynomial]]; and [[§33 Conjugacy Classes#^prop-33-5|WS 3.5]] (Proposition [[§33 Conjugacy Classes#^prop-33-5|§33.5]], [[§33 Conjugacy Classes|§33]]) and WS [[§35 The Center#^prop-35-1|3.6]] (Proposition [[§35 The Center#^prop-35-1|§35.1]], [[§35 The Center|§35]] below) say, in this language, that the center is the set of fixed points of the action and the kernel of the associated homomorphism.
>
> *Source: WS 3.5 · WS 3.6 · PS 3.4 · attribution uncertain*

^rem-34-2
