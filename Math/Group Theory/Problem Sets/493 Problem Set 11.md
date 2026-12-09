---
type: problem-set
subject: "[[Group Theory]]"
problem_set: 11
tags: [group-theory, math493]
---
← [[493 Problem Set 10]] · ↑ [[Group Theory]] · [[493 Problem Set 12]] →

# Problem Set 11

*Due Thursday, December 10; submitted. Each problem is treated in the main text, at the location indicated.*

> [!question] Problem 11.1: The Quaternion Group $Q_8$
> Define the following $2 \times 2$ complex matrices:
>
> $$
> I = \begin{bmatrix} i & 0 \\ 0 & -i \end{bmatrix}, \quad J = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}, \quad K = \begin{bmatrix} 0 & i \\ i & 0 \end{bmatrix} .
> $$
>
> We define
>
> $$
> Q_8 = \{\pm \mathrm{Id}_2,\ \pm I,\ \pm J,\ \pm K\} .
> $$
>
> This is a subgroup of $\operatorname{SL}_2(\mathbb{C})$. Since we have defined $Q_8$ as a subgroup of $2 \times 2$ matrices, it comes automatically with a representation on $\mathbb{C}^2$; I'll call that representation $W$.
>
> 1. Compute the character of $W$.
> 2. Use that character to check that $W$ is simple.
>
> The group $Q_8$ is called the ***quaternion eight group***. One of the interesting properties of this representation is that, although all the values of $\chi_W$ are real, this representation cannot be written with real matrices.
>
> 3. Show that there does not exist a representation $\rho \colon Q_8 \to \operatorname{GL}_2(\mathbb{R})$ where $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$.
> You may find it helpful to use that a real representation can always be assumed to act by orthogonal matrices.

^hw-11-1

*Treated in [[§74 The Groups Q₈ and A₄|§74]] (Definitions [[§74 The Groups Q₈ and A₄#^def-74-1|§74.1]] and [[§74 The Groups Q₈ and A₄#^def-74-2|§74.2]], Propositions [[§74 The Groups Q₈ and A₄#^prop-74-2|§74.2]], [[§74 The Groups Q₈ and A₄#^prop-74-3|§74.3]] and [[§74 The Groups Q₈ and A₄#^prop-74-4|§74.4]]). The printed problem set breaks off in part (3) after “where $\rho(-\mathrm{Id}_2)$”; the condition is $\rho(-\mathrm{Id}_2) = -\mathrm{Id}_2$.*

> [!question] Problem 11.2: The Representations of $A_4$
> The aim of this problem is to work out the representation theory of $A_4$ over $\mathbb{C}$.
>
> 1. List the conjugacy classes of $A_4$, and how large each of them is. You should find that there are four of them, Problem 5.2 may help.
> 2. Describe the $1$-dimensional simple representations of $A_4$ (and prove that you have found them all). You should find that there are three of them. Problem 2.4 may help.
> 3. Find a $3$-dimensional simple representation of $A_4$, and check that it is simple.

^hw-11-2

*Treated in [[§74 The Groups Q₈ and A₄|§74]] (Propositions [[§74 The Groups Q₈ and A₄#^prop-74-8|§74.8]], [[§74 The Groups Q₈ and A₄#^prop-74-9|§74.9]] and [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]]; the complete table is Corollary [[§74 The Groups Q₈ and A₄#^cor-74-11|§74.11]]).*

> [!question] Problem 11.3: Characters Separate Conjugacy Classes
> Let $G$ be a finite group and let $g_1$ and $g_2$ be two elements of $G$ with the following property: for every finite dimensional complex representation $V$ of $G$, we have $\chi_V(g_1) = \chi_V(g_2)$. We will show that this implies that $g_1$ and $g_2$ are conjugate. In other words, this is the converse to Worksheet Problem 18.1.
>
> We first set up notation. Let $m$ be the order of $g_1$ and let $\zeta = e^{2\pi i/m}$. Let $\mathbb{C}^G$ be the set of functions $G \to \mathbb{C}$. Let
>
> $$
> V_j = \{\phi \in \mathbb{C}^G : \phi(h g_1) = \zeta^j \phi(h)\ \forall h \in G\} .
> $$
>
> 1. Let $G$ act on $\mathbb{C}^G$ by $(g \ast \phi)(h) = \phi(g^{-1}h)$. Check that this is a representation of $G$, and check that $V_j$ is a sub-representation of $\mathbb{C}^G$.
> 2. Show that $\dim V_j = |G|/m$.
>
> Our first task is to compute the character of $V_j$. Our description will be in terms of the set of fixed points of $g$ acting on $G/\langle g_1 \rangle$. For any $g \in G$, and any coset $h\langle g_1 \rangle$ in $G/\langle g_1 \rangle$, if $gh\langle g_1 \rangle = h\langle g_1 \rangle$, then there is some exponent $e(g, h\langle g_1 \rangle)$ such that $gh = h g_1^{e(g, h)}$.
>
> 3. Show that
>
> $$
> \chi_{V_j}(g) = \sum_{h\langle g_1 \rangle \in (G/\langle g_1 \rangle)^g} \zeta^{-j e(g, h)} .
> $$
>
> We now prove an alternate formula for $\chi_{V_j}(g)$: For each integer $e$, let $n_e(g) = \#\{h : h^{-1} g h = g_1^e\}$.
>
> 4. Show that
>
> $$
> \chi_{V_j}(g) = \frac{1}{m} \sum_{e=0}^{m-1} n_e(g)\, \zeta^{-ej} .
> $$
>
> 5. Now, remember our hypothesis that $\chi_V(g_1) = \chi_V(g_2)$ for all $V$. Deduce that $n_e(g_1) = n_e(g_2)$ for every $0 \leq e \leq m-1$, and deduce that $g_2$ is conjugate to $g_1$.

^hw-11-3

*Treated in [[§78 Characters Separate Conjugacy Classes|§78]] (Definitions [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]] and [[§78 Characters Separate Conjugacy Classes#^def-78-2|§78.2]], Propositions [[§78 Characters Separate Conjugacy Classes#^prop-78-1|§78.1]], [[§78 Characters Separate Conjugacy Classes#^prop-78-3|§78.3]], [[§78 Characters Separate Conjugacy Classes#^prop-78-4|§78.4]] and [[§78 Characters Separate Conjugacy Classes#^prop-78-5|§78.5]], Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]]).*
