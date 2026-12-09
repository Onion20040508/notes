---
type: problem-set
subject: "[[Group Theory]]"
problem_set: 12
tags: [group-theory, math493]
---
← [[493 Problem Set 11]] · ↑ [[Group Theory]]

# Problem Set 12

*Due Thursday, December 10; submitted. The last problem set; there is no quiz for it. Each problem is treated in the main text, at the location indicated.*

> [!question] Problem 12.1: Permutation Representations
> Let $G$ be a finite group and let $X$ be a finite set on which $G$ acts.
>
> 1. Recall that $(\mathbb{C} X)^G$ is the space of $G$-invariant vectors in $\mathbb{C} X$. Show that $\dim (\mathbb{C} X)^G$ is the number of orbits of $G$ on $X$.
> 2. Show that $\dim \operatorname{Hom}_G(\mathbb{C} X, \mathbb{C} X)$ is the number of orbits of $G$ on $X \times X$.
>
> Let $V_X$ be the set of vectors $\sum_{x \in X} a_x e_x$ in $\mathbb{C} X$ which obey $\sum a_x = 0$, so $V_X$ is a sub-representation of $\mathbb{C} X$ complementary to the trivial rep. Let $X_2 = \{(x_1, x_2) \in X^2 : x_1 \neq x_2\}$.
>
> 3. Show that $V_X$ is simple if and only if $G$ has a single orbit on both $X$ and $X_2$.

^hw-12-1

*Treated in [[§66 Invariant Vectors|§66]] ((1): Corollary [[§66 Invariant Vectors#^cor-66-15|§66.15]](1), second proof) and [[§71 The Character Table|§71]] ((2): Proposition [[§71 The Character Table#^prop-71-13|§71.13]]; (3): Proposition [[§71 The Character Table#^prop-71-15|§71.15]] and Example [[§71 The Character Table#^ex-71-2|§71.2]], which shows that “only if” fails as printed; the transitive case is Corollary [[§71 The Character Table#^cor-71-16|§71.16]]).*

> [!question] Problem 12.2: The Regular Representation over Other Fields
> Let $k$ be a field which contains $\mathbb{Q}$, but which is not assumed to be $\mathbb{C}$. Let $kG$ be the regular representation of $G$ (we are not using the $G \times G$ action).
>
> 1. Show that, as a $G$-representation,
>
> $$
> kG \cong \bigoplus_S S^{\oplus (\dim S / \dim \operatorname{Hom}_G(S, S))}
> $$
>
> where the direct sum lists each isomorphism class of simple representation once.
> 2. Let $G = \mathbb{Z}/4\mathbb{Z}$. Give an explicit decomposition of $\mathbb{R} G$ into simple $G$-representations. This means that you should give subspaces of $\mathbb{R} G$ which realize each of the simple representations of $G$ – two one-dimensional subrepresentations, and one two-dimensional sub-representation.

^hw-12-2

*Treated in [[§75 The Regular Representation and Its Decomposition|§75]] (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-8|§75.8]], Example [[§75 The Regular Representation and Its Decomposition#^ex-75-4|§75.4]]).*

> [!question] Problem 12.3: Subrepresentations of Sums of Simple Representations
> Let $H$ be a finite group and let $T_1, T_2, \dots, T_r$ be a collection of simple representations of $H$ over a field containing $\mathbb{Q}$. Write $\pi_j$ for the projection from $\bigoplus_i T_i$ onto $T_j$. Let $X$ be a $H$-subrepresentation of $\bigoplus_i T_i$ and suppose that $\pi_j(X)$ is nonzero for each $j$.
>
> 1. Assume that $T_i \not\cong T_j$ for $i \neq j$. Deduce that $X = \bigoplus_i T_i$. Hint for one approach: What subreps can occur in $X$?
> 2. Show that the assumption $T_i \not\cong T_j$ is necessary, by giving some $X \subsetneq T \oplus T$ which has a nonzero projection onto both the summands of $T \oplus T$. Hint: The trivial group will work.

^hw-12-3

*Treated in [[§76 The Peter–Weyl Theorem|§76]] (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-11|§76.11]], Example [[§76 The Peter–Weyl Theorem#^ex-76-4|§76.4]]).*

> [!question] Problem 12.4: The Peter–Weyl Map Is Surjective
> In this proof, we give a direct proof that the Peter–Weyl map is surjective. We work over $\mathbb{C}$ throughout.
>
> So, let $G$ be a finite group and let $S_1, S_2, \dots, S_r$ be the finite-dimensional simple representations of $G$ (one copy of each isomorphism class). Let $\phi_{S_i}$ be the map $\sum a_g e_g \mapsto \sum a_g \rho_{S_i}(g)$ from $\mathbb{C} G$ to $\operatorname{Hom}(S_i, S_i)$, and let $\mathrm{PW}$ be the map $x \mapsto (\phi_{S_1}(x), \phi_{S_2}(x), \dots, \phi_{S_r}(x))$, from $\mathbb{C} G$ to $\bigoplus_i \operatorname{Hom}(S_i, S_i)$. You may assume, as was already checked in class, that $\phi_{S_i}$ and $\mathrm{PW}$ are maps of $G \times G$-representations.
>
> You also already know (Problem 10.3) that $\operatorname{Hom}(S_i, S_i)$ is a simple $(G \times G)$-representation.
>
> 1. Let $i \neq j$. Show that $\operatorname{Hom}(S_i, S_i) \not\cong \operatorname{Hom}(S_j, S_j)$ as $(G \times G)$-representations.
> 2. Show how to use Problem 12.3 to show that the image of $\mathrm{PW}$ is all of $\bigoplus_i \operatorname{Hom}(S_i, S_i)$.
>
> We won't do this here (in particular, we won't explain how to modify the solution to Problem 10.3), but this proof adapts to prove a result for infinite groups: If $G$ is any group, and $S_1, S_2, \dots, S_r$ is any finite list of non-isomorphic simple $\mathbb{C}$-representations, then the map from $\mathbb{C} G$ to $\bigoplus_i \operatorname{Hom}(S_i, S_i)$ is surjective.

^hw-12-4

*Treated in [[§76 The Peter–Weyl Theorem|§76]] (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-12|§76.12]], Proposition [[§76 The Peter–Weyl Theorem#^prop-76-13|§76.13]], the remark [[§76 The Peter–Weyl Theorem#^rem-76-1|Beyond Finite Groups]]).*
