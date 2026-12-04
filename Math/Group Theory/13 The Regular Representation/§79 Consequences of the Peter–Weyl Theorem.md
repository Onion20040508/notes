---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 79
tags: [group-theory, math493]
---
← [[§78 Matrix Entries and Frobenius's Group Determinant]] · ↑ [[· 13 The Regular Representation]]

*Source: Worksheet 20, the last worksheet (printed sheet, posted before class). The worksheet is to be done in class from Mon Dec 7; the statements are entered here, and the proofs are to be filled from the class.*

Throughout this section the field is $\mathbb{C}$, $G$ is a finite group, and $S_1, \ldots, S_r$ are its simple representations, each isomorphism class listed once; $\sum_S$ denotes the sum over $S = S_1, \ldots, S_r$. The Peter–Weyl theorem (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-6|§76.6]]) is an isomorphism

$$
\mathbb{C}G \cong \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i)
$$

of representations of $G \times G$, where $G \times G$ acts on $G$ by $(h_1, h_2) \star g = h_1gh_2^{-1}$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]], Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) and on $\operatorname{Hom}(S, S)$ by $(h_1, h_2) \ast \alpha = \rho_S(h_1) \circ \alpha \circ \rho_S(h_2^{-1})$. Worksheet 20 takes invariants and characters of both sides. Invariants under the diagonal copy of $G$ count the simple representations; characters give the orthogonality of the columns of the character table.

## Counting Simple Representations

> [!definition] Definition §79.1: The Diagonal Subgroup
> Let $G$ be a group. The **diagonal subgroup** of $G \times G$ is
>
> $$
> \Delta = \{(g, g) : g \in G\} \subseteq G \times G.
> $$
>
> It is a subgroup isomorphic to $G$, through $g \mapsto (g, g)$: $(g, g)(h, h) = (gh, gh)$ and $(g, g)^{-1} = (g^{-1}, g^{-1})$ in the direct product (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]).
>
> *Source: WS 20*

^def-79-1

> [!theorem] Proposition §79.1: Invariants of the Diagonal Subgroup
> Let $G$ be a finite group, $\Delta$ the diagonal subgroup (Definition [[§79 Consequences of the Peter–Weyl Theorem#^def-79-1|§79.1]]), and for a representation $X$ of $G \times G$ let $X^\Delta$ be the vectors fixed by every element of $\Delta$ (Definition [[§66 Invariant Vectors#^def-66-3|§66.3]]).
>
> 1. For each simple representation $S$, $\operatorname{Hom}(S, S)^\Delta \cong \operatorname{Hom}_G(S, S)$.
> 2. $\dim \operatorname{Hom}(S, S)^\Delta = 1$.
> 3. $\dim (\mathbb{C}G)^\Delta$ is the number of conjugacy classes of $G$.
> 4. Over $\mathbb{C}$, the number of isomorphism classes of simple representations of $G$ equals the number of conjugacy classes of $G$ (Theorem [[§77 Characters Separate Conjugacy Classes#^thm-77-9|§77.9]]).
>
> *Source: WS 20.1*

^prop-79-1

> [!proof]+ Proof (to be filled)
> To be filled from the class (Worksheet 20).

^pf-79-1

Two facts already in the notes bear on (1) and (2). The elements $(g, g)$ act on $\operatorname{Hom}(S, S)$ by $\alpha \mapsto \rho_S(g) \circ \alpha \circ \rho_S(g^{-1})$, which is the action of $G$ of Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]] (the paragraph after Definition [[§70 Schur's Lemma and Multiplicities#^def-70-3|§70.3]]). For (2), Schur's Lemma over $\mathbb{C}$ gives $\dim\operatorname{Hom}_G(S, S) = 1$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-8|§70.8]]). Part (4) is Theorem [[§77 Characters Separate Conjugacy Classes#^thm-77-9|§77.9]], proved in [[§77 Characters Separate Conjugacy Classes|§77]] from Problem 11.3; the worksheet's argument through the Peter–Weyl theorem is a second proof, to be added there.

## Column Orthogonality

> [!theorem] Proposition §79.2: Column Orthogonality for Non-Conjugate Elements
> Let $G$ be a finite group and $h_1, h_2 \in G$ elements which are *not* conjugate.
>
> 1. The character of the representation $\mathbb{C}G$ of $G \times G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) satisfies $\chi_{\mathbb{C}G}(h_1, h_2) = 0$.
> 2. For every simple representation $S$, the character of the representation $\operatorname{Hom}(S, S)$ of $G \times G$ is $\chi_{\operatorname{Hom}(S, S)}(h_1, h_2) = \chi_S(h_1)\,\chi_S(h_2^{-1})$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = 0$.
>
> *Source: WS 20.2*

^prop-79-2

> [!proof]+ Proof (to be filled)
> To be filled from the class (Worksheet 20).

^pf-79-2

The worksheet's hint for (1) is to compute the character of a permutation representation by counting fixed points (Corollary [[§66 Invariant Vectors#^cor-66-11|§66.11]](1)). Part (2) does not use that $h_1$ and $h_2$ are not conjugate. With the two factors of $G \times G$ exchanged, it is the character formula of Problem 10.3 (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-14|§70.14]]), whose action is $(g, h) \ast \alpha = \rho_W(h) \circ \alpha \circ \rho_V(g^{-1})$. WS 20.2(4) asks why the equation in (3) is called column orthogonality; to be added from the class.

> [!theorem] Proposition §79.3: Column Orthogonality for Conjugate Elements
> Let $G$ be a finite group, $h_1, h_2 \in G$ conjugate elements, $C$ the conjugacy class of $h_1$ (and so of $h_2$), and $C_G(h_1)$ the centralizer of $h_1$ (Definition [[§34 Conjugation as an Action and the Class Equation#^def-34-1|§34.1]]).
>
> 1. $|C| = |G|/|C_G(h_1)|$.
> 2. $\chi_{\mathbb{C}G}(h_1, h_2) = |C_G(h_1)|$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = \frac{|G|}{|C|}$.
>
> *Source: WS 20.3*

^prop-79-3

> [!proof]+ Proof (to be filled)
> To be filled from the class (Worksheet 20).

^pf-79-3

Part (1) is Corollary [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]] (Problem Set 3; orbit–stabilizer for the conjugation action), to which the worksheet's hint “think back to early in the course” points.

**Transcription note.** Worksheet 20 writes $N(h_1) = \{g \in h_1 : gh_1g^{-1} = h_1\}$; read $g \in G$. This is the centralizer, written $C_G(h_1)$ in these notes; the letter $N$ is not the normalizer here.

> [!theorem] Theorem §79.4: Column Orthogonality
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once, and let $h_1, h_2 \in G$. Then
>
> $$
> \sum_{i=1}^r \chi_{S_i}(h_1)\,\overline{\chi_{S_i}(h_2)} = \begin{cases} |C_G(h_1)| & \text{if } h_1 \text{ and } h_2 \text{ are conjugate,} \\ 0 & \text{otherwise.} \end{cases}
> $$
>
> *Source: WS 20.2–20.3; combined form not from class*

^thm-79-4

> [!proof]+ Proof
> *(Not from class; assembles WS 20.2–20.3.)* By Complex Characters under Inversion (WS 16.5, Corollary [[§68 Homomorphisms Between Representations#^cor-68-10|§68.10]]), $\chi_{S_i}(h_2^{-1}) = \overline{\chi_{S_i}(h_2)}$, so the left side is $\sum_S \chi_S(h_1)\chi_S(h_2^{-1})$. If $h_1$ and $h_2$ are not conjugate, this is $0$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-2|§79.2]](3). If they are conjugate, it is $|G|/|C|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](3), and $|G|/|C| = |C_G(h_1)|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](1).

^pf-79-4

*Uses:* [[§68 Homomorphisms Between Representations#^cor-68-10|§68.10]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-2|§79.2]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]]

> [!example] Example §79.1: Column Orthogonality for $S_3$
> The character table of $S_3$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]) has the rows trivial $(1, 1, 1)$, sign $(1, -1, 1)$ and $U$ $(2, 0, -1)$ on the classes of $e$, of the transpositions and of the $3$-cycles. The columns are
>
> $$
> c_e = (1, 1, 2), \qquad c_{(1\,2)} = (1, -1, 0), \qquad c_{(1\,2\,3)} = (1, 1, -1).
> $$
>
> All values are real, so the complex conjugate in Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-4|§79.4]] has no effect.
>
> 1. *Different columns.* $c_e \cdot c_{(1\,2)} = 1 - 1 + 0 = 0$, $c_e \cdot c_{(1\,2\,3)} = 1 + 1 - 2 = 0$, $c_{(1\,2)} \cdot c_{(1\,2\,3)} = 1 - 1 + 0 = 0$.
> 2. *A column with itself.* $c_e \cdot c_e = 1 + 1 + 4 = 6 = |C_{S_3}(e)|$; $c_{(1\,2)} \cdot c_{(1\,2)} = 1 + 1 + 0 = 2 = |C_{S_3}((1\,2))|$, the centralizer being $\{e, (1\,2)\}$; $c_{(1\,2\,3)} \cdot c_{(1\,2\,3)} = 1 + 1 + 1 = 3 = |C_{S_3}((1\,2\,3))|$, the centralizer being $\{e, (1\,2\,3), (1\,3\,2)\}$.
>
> The class sizes $1$, $3$, $2$ are $6/6$, $6/2$, $6/3$, as Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](1) says. The plain dot product of columns works here; for the rows, the orthogonality relation (Proposition [[§71 The Character Table#^prop-71-5|§71.5]]) needs the class sizes as weights.
>
> *Source: not from class*

^ex-79-1

![[m493-79-1.svg]]

*(Not from lecture; figure added.)* Rows and columns of the character table of $S_3$. Row orthogonality sums over the group, so each column is weighted by its class size; column orthogonality sums over the simple representations, with no weights, and a column paired with itself gives the order of the centralizer, $|G|/|C|$.
