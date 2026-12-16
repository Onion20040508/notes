---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 78
tags: [group-theory, math493]
---
← [[§77 Frobenius's Group Determinant]] · ↑ [[· 13 The Regular Representation]] · [[§79 Consequences of the Peter–Weyl Theorem]] →

*Stage: characters — If every character takes the same value at $g_1$ and $g_2$, then $g_1$ and $g_2$ are conjugate. Hence the simple complex characters form a basis of the class functions, and their number equals the number of conjugacy classes; over $\mathbb{R}$ this can fail.*

*Source: Problem Set 11, Problem 11.3 (submitted). In the submitted proofs, “part ($k$)” means part ($k$) of Problem 11.3, and (11.3.1) is the numbered equation of the submission.*

Conjugate elements have the same character value in every representation (WS 18.1, Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)). Problem 11.3 proves the converse over $\mathbb{C}$: if two elements have the same character value in every representation, they are conjugate. Lecture 36 described this as essentially the first of the two missing facts (the remark [[§75 The Regular Representation and Its Decomposition#^rem-75-3|The Two Facts Still Missing]] in [[§75 The Regular Representation and Its Decomposition|§75]]); that fact is deduced from it at the end of this section (Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]]).

Throughout this section $G$ is a finite group, $g_1 \in G$ is an element of order $m$, and $\zeta = e^{2\pi i/m}$. As in the problem set, the letter $e$ is used in two ways: for the identity of $G$, and for an exponent of $g_1$; and $\phi$, $\phi_r$ denote functions $G \to \mathbb{C}$, not the maps $\phi_V$ of [[§76 The Peter–Weyl Theorem|§76]]; in [[§78 Characters Separate Conjugacy Classes|§78]]–[[§78 Characters Separate Conjugacy Classes|§78]] the letter $r$ indexes cosets, and only in Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]] is it the number of simple representations.

## The Representations $V_j$

> [!definition] Definition §78.1: The Representation $\mathbb{C}^G$ of Functions on $G$
> Let $G$ be a finite group. $\mathbb{C}^G$ is the vector space of all functions $\phi: G \to \mathbb{C}$, with pointwise addition and scalar multiplication, and $G$ acts on it by
>
> $$
> (g \ast \phi)(h) = \phi(g^{-1}h).
> $$
>
> *Source: PS 11.3*

^def-78-1

> [!definition] Definition §78.2: The Subspaces $V_j$
> Let $g_1 \in G$ have order $m$ and $\zeta = e^{2\pi i/m}$. For an integer $j$,
>
> $$
> V_j = \{\phi \in \mathbb{C}^G : \phi(hg_1) = \zeta^j\,\phi(h) \ \text{ for all } h \in G\},
> $$
>
> a subset of $\mathbb{C}^G$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]]). It depends only on $j$ modulo $m$, because $\zeta^m = 1$.
>
> *Source: PS 11.3*

^def-78-2

> [!theorem] Proposition §78.1: $\mathbb{C}^G$ Is a Representation and $V_j$ a Subrepresentation
> The rule of Definition [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]] makes $\mathbb{C}^G$ a representation of $G$ (Definition [[§61 Representations and Subrepresentations#^def-61-1|§61.1]]), and every $V_j$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-2|§78.2]]) is a subrepresentation (Definition [[§61 Representations and Subrepresentations#^def-61-3|§61.3]]).
>
> *Source: PS 11.3(1)*

^prop-78-1

> [!proof]+ Proof
> *Idea:* $g$ acts by changing the argument on the left, and the condition defining $V_j$ concerns multiplication on the right; the two do not interfere.
>
> *(As submitted.)* $\mathbb{C}^G$ is a vector space under the pointwise operations $(\phi + \psi)(h) = \phi(h) + \psi(h)$ and $(c\phi)(h) = c\,\phi(h)$. We check the axioms of a representation for $(g \ast \phi)(h) = \phi(g^{-1}h)$. Let $\phi, \psi \in \mathbb{C}^G$, $c \in \mathbb{C}$, $a, b, g, h \in G$.
>
> **Action axioms.** We have $(e \ast \phi)(h) = \phi(e^{-1}h) = \phi(h)$, so $e \ast \phi = \phi$, and
>
> $$
> \big(a \ast (b \ast \phi)\big)(h) = (b \ast \phi)(a^{-1}h) = \phi\big(b^{-1}a^{-1}h\big) = \phi\big((ab)^{-1}h\big) = \big((ab) \ast \phi\big)(h) ,
> $$
>
> so $a \ast (b \ast \phi) = (ab) \ast \phi$.
>
> **Linearity axioms.** By the pointwise operations, evaluated at $g^{-1}h$,
>
> $$
> \begin{aligned}\big(g \ast (\phi + \psi)\big)(h) &= (\phi + \psi)(g^{-1}h) = \phi(g^{-1}h) + \psi(g^{-1}h) = (g \ast \phi)(h) + (g \ast \psi)(h) , \\
> \big(g \ast (c\phi)\big)(h) &= c\,\phi(g^{-1}h) = c\,(g \ast \phi)(h) .\end{aligned}
> $$
>
> Hence $\mathbb{C}^G$ is a representation of $G$.
>
> **$V_j$ is a subspace.** The zero function lies in $V_j$. If $\phi, \psi \in V_j$ and $c \in \mathbb{C}$, then for all $h \in G$,
>
> $$
> (\phi + c\psi)(hg_1) = \phi(hg_1) + c\,\psi(hg_1) = \zeta^j\phi(h) + c\,\zeta^j\psi(h) = \zeta^j\,(\phi + c\psi)(h) ,
> $$
>
> so $\phi + c\psi \in V_j$.
>
> **$V_j$ is stable.** Let $\phi \in V_j$ and $g \in G$. The condition defining $V_j$ holds at every element of $G$, in particular at $g^{-1}h$, so for all $h \in G$,
>
> $$
> (g \ast \phi)(hg_1) = \phi\big((g^{-1}h)\,g_1\big) = \zeta^j\,\phi(g^{-1}h) = \zeta^j\,(g \ast \phi)(h) .
> $$
>
> Hence $g \ast \phi \in V_j$, and $V_j$ is a subrepresentation of $\mathbb{C}^G$.

^pf-78-1

> [!theorem] Lemma §78.2: $\mathbb{C}^G$ Is the Regular Representation
> For $g \in G$ let $\delta_g \in \mathbb{C}^G$ be the function with $\delta_g(g) = 1$ and $\delta_g(h) = 0$ for $h \neq g$. Then $x \ast \delta_g = \delta_{xg}$ for all $x, g \in G$, and the linear map $\mathbb{C}G \to \mathbb{C}^G$ with $e_g \mapsto \delta_g$ is an isomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]) from the regular representation (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]) to $\mathbb{C}^G$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]]).
>
> *Source: not from lecture*

^lem-78-2

> [!proof]+ Proof
> The functions $\delta_g$, $g \in G$, form a basis of $\mathbb{C}^G$: every $\phi$ is $\sum_g \phi(g)\,\delta_g$, and the coefficients are determined by $\phi$. So $e_g \mapsto \delta_g$ is a linear bijection. For $x, g, h \in G$, $(x \ast \delta_g)(h) = \delta_g(x^{-1}h)$, which is $1$ exactly when $x^{-1}h = g$, that is, when $h = xg$; so $x \ast \delta_g = \delta_{xg}$. This matches $x \star e_g = e_{xg}$, so the map commutes with $G$ on the basis vectors, hence on all of $\mathbb{C}G$ by linearity.

^pf-78-2

> [!remark] Remark: $\mathbb{C}G$ versus Functions on $G$
> For finite $G$, an element $\sum_g a_ge_g$ of $\mathbb{C}G$ carries the same data as the function $G \to \mathbb{C}$, $g \mapsto a_g$, an element of $\mathbb{C}^G$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]]; as representations, $\mathbb{C}^G \cong \mathbb{C}G$ by Lemma [[§78 Characters Separate Conjugacy Classes#^lem-78-2|§78.2]]). For infinite $G$ the two differ: $\mathbb{C}G$ consists of the *finite* sums $\sum_g a_ge_g$, while $\mathbb{C}^G$ consists of all functions $G \to \mathbb{C}$. An infinite group usually carries more structure, such as a topology or the structure of a Lie group, and one then works with continuous or smooth functions on it. The notation $\mathbb{C}G$ keeps this distinction in view.
>
> *Source: Lecture 38*

^rem-78-1

So the inverse in $(g \ast \phi)(h) = \phi(g^{-1}h)$ is what makes the functions move in the same way as the basis vectors $e_g$ of the regular representation.

> [!theorem] Proposition §78.3: The Dimension of $V_j$
> Let $N = |G|/m$, and let $h_1, \ldots, h_N$ be representatives of the left cosets of $\langle g_1 \rangle$ in $G$. For $r = 1, \ldots, N$ let $\phi_r: G \to \mathbb{C}$ be the function with
>
> $$
> \phi_r(h_sg_1^k) = \delta_{rs}\,\zeta^{jk} \qquad \text{for } s = 1, \ldots, N \text{ and } k \in \mathbb{Z}.
> $$
>
> Then $\phi_1, \ldots, \phi_N$ is a basis of $V_j$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-2|§78.2]]). In particular
>
> $$
> \dim V_j = \frac{|G|}{m}.
> $$
>
> *Source: PS 11.3(2)*

^prop-78-3

> [!proof]+ Proof
> *Idea:* a function in $V_j$ is determined by its value at one point of each coset of $\langle g_1 \rangle$, and these values are arbitrary.
>
> *(As submitted.)* **Cosets.** The subgroup $\langle g_1 \rangle = \{e, g_1, \dots, g_1^{m-1}\}$ has $m$ elements, since $g_1$ has order $m$. By Lagrange's theorem it has $N = |G|/m$ left cosets; choose representatives $h_1, \dots, h_N$. Every element of $G$ lies in exactly one coset, so it can be written as $h_r g_1^k$ with $r$ unique and $k$ unique modulo $m$: indeed $h_r g_1^k = h_r g_1^{k'}$ if and only if $g_1^{k - k'} = e$, if and only if $k \equiv k' \pmod m$.
>
> **Elements of $V_j$ on a coset.** Iterating the condition defining $V_j$, every $\phi \in V_j$ satisfies
>
> $$
> \phi(h_r g_1^k) = \zeta^{jk}\,\phi(h_r) , \qquad k \geq 0 . \tag{11.3.1}
> $$
>
> In particular, if $\psi \in V_j$ and $\psi(h_r) = 0$ for all $r$, then $\psi = 0$.
>
> **Basis functions.** For $r = 1, \dots, N$ define $\phi_r \colon G \to \mathbb{C}$ by
>
> $$
> \phi_r(h_s g_1^k) = \delta_{rs}\, \zeta^{jk} , \qquad s = 1, \dots, N , \quad k \in \mathbb{Z} .
> $$
>
> This is well-defined: $s$ is determined by the element, and if $h_s g_1^k = h_s g_1^{k'}$, then $k' = k + lm$ for some $l \in \mathbb{Z}$, so $\zeta^{jk'} = \zeta^{jk}\big(\zeta^m\big)^{jl} = \zeta^{jk}$ since $\zeta^m = e^{2\pi i} = 1$. Moreover $\phi_r \in V_j$: for $h = h_s g_1^k$ we have $hg_1 = h_s g_1^{k+1}$, so
>
> $$
> \phi_r(hg_1) = \delta_{rs}\, \zeta^{j(k+1)} = \zeta^j\, \phi_r(h) .
> $$
>
> **Independence.** Suppose $\sum_r c_r \phi_r = 0$. Evaluating at $h_s$, where $\phi_r(h_s) = \delta_{rs}$, gives $c_s = 0$ for every $s$.
>
> **Spanning.** Let $\phi \in V_j$ and $\psi = \phi - \sum_r \phi(h_r)\, \phi_r \in V_j$. Then $\psi(h_s) = \phi(h_s) - \phi(h_s) = 0$ for every $s$, so $\psi = 0$ by (11.3.1), i.e. $\phi = \sum_r \phi(h_r)\, \phi_r$.
>
> **Conclusion.** The functions $\phi_1, \dots, \phi_N$ form a basis of $V_j$, so
>
> $$
> \dim V_j = N = \frac{|G|}{m} .
> $$

^pf-78-3

## The Character of $V_j$

$G$ acts on the set $G/\langle g_1 \rangle$ of left cosets by $g \star h\langle g_1 \rangle = gh\langle g_1 \rangle$, and $(G/\langle g_1 \rangle)^g$ denotes the set of cosets fixed by $g$.

> [!theorem] Proposition §78.4: The Character of $V_j$ by Fixed Cosets
> Let $g \in G$. If $g$ fixes the coset $h\langle g_1 \rangle$, that is, $gh\langle g_1 \rangle = h\langle g_1 \rangle$, then there is an integer $e(g, h)$ with $gh = h\,g_1^{e(g, h)}$; it is unique modulo $m$ and depends, modulo $m$, only on the coset $h\langle g_1 \rangle$. The character (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]) of $V_j$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-2|§78.2]]) is
>
> $$
> \chi_{V_j}(g) = \sum_{h\langle g_1 \rangle \in (G/\langle g_1 \rangle)^g} \zeta^{-j\,e(g, h)}.
> $$
>
> *Source: PS 11.3(3)*

^prop-78-4

> [!proof]+ Proof
> *Idea:* in the basis $\phi_1, \ldots, \phi_N$, the element $g$ maps each basis vector to a multiple of one basis vector; a diagonal entry is nonzero only for a coset that $g$ fixes, and there it is $\zeta^{-j\,e(g, h)}$.
>
> *(As submitted.)* We compute the trace of $g \in G$ acting on $V_j$ in the basis $\phi_1, \dots, \phi_N$ of part (2).
>
> **The support of $g \ast \phi_r$.** By the definition of $\phi_r$, its value at $h_s g_1^k$ is $\delta_{rs}\,\zeta^{jk}$, and $\zeta^{jk} \neq 0$ since $|\zeta^{jk}| = 1$. Hence, for $y \in G$,
>
> $$
> \phi_r(y) \neq 0 \iff y \in h_r\langle g_1 \rangle .
> $$
>
> Applying this at $y = g^{-1}x$ and using $(g \ast \phi_r)(x) = \phi_r(g^{-1}x)$,
>
> $$
> (g \ast \phi_r)(x) \neq 0 \iff g^{-1}x \in h_r\langle g_1 \rangle \iff x \in g h_r\langle g_1 \rangle .
> $$
>
> Thus $g \ast \phi_r$ is supported on the single coset $g h_r\langle g_1 \rangle$.
>
> **$g \ast \phi_r$ is a multiple of one basis vector.** Let $s$ be the index with $h_s\langle g_1 \rangle = g h_r\langle g_1 \rangle$. By part (1), $\psi = g \ast \phi_r \in V_j$, so by the spanning step of part (2), $\psi = \sum_{t=1}^N \psi(h_t)\,\phi_t$. Each $h_t$ lies in the coset $h_t\langle g_1 \rangle$, and distinct cosets are disjoint, so $h_t \in h_s\langle g_1 \rangle$ only for $t = s$; for $t \neq s$, $h_t$ lies outside the support of $\psi$ and $\psi(h_t) = 0$. Hence
>
> $$
> g \ast \phi_r = (g \ast \phi_r)(h_s)\; \phi_s .
> $$
>
> In the basis $\phi_1, \dots, \phi_N$, the $r$-th column of the matrix of $\rho_{V_j}(g)$ therefore has a single nonzero entry, in row $s$.
>
> **The diagonal entries.** If $g h_r\langle g_1 \rangle \neq h_r\langle g_1 \rangle$, then $s \neq r$ and the $(r, r)$ entry is $0$. If $g h_r\langle g_1 \rangle = h_r\langle g_1 \rangle$, then $s = r$, and by the definition of the exponent, $g h_r = h_r\, g_1^{e(g, h_r)}$. Multiplying on the left by $g^{-1}$ and on the right by $g_1^{-e(g, h_r)}$ gives
>
> $$
> g^{-1} h_r = h_r\, g_1^{-e(g, h_r)} ,
> $$
>
> so the $(r, r)$ entry is
>
> $$
> (g \ast \phi_r)(h_r) = \phi_r(g^{-1} h_r) = \phi_r\big(h_r\, g_1^{-e(g, h_r)}\big) = \zeta^{-j\, e(g, h_r)} .
> $$
>
> **The trace.** Summing the diagonal entries, only the $r$ with $g h_r\langle g_1 \rangle = h_r\langle g_1 \rangle$ contribute. Each coset of $\langle g_1 \rangle$ has exactly one representative among $h_1, \dots, h_N$, so these $r$ correspond bijectively to the cosets fixed by $g$. The term $\zeta^{-j\, e(g, h)}$ depends only on the coset $h\langle g_1 \rangle$: if $h' = h g_1^a$, then $h'^{-1} g h' = g_1^{-a}\,(h^{-1} g h)\,g_1^{a} = h^{-1} g h$, since $h^{-1} g h \in \langle g_1 \rangle$ commutes with $g_1$, so $e(g, h') \equiv e(g, h) \pmod m$. Therefore
>
> $$
> \chi_{V_j}(g) = \operatorname{Tr} \rho_{V_j}(g) = \sum_{h\langle g_1 \rangle \in (G/\langle g_1 \rangle)^g} \zeta^{-j\, e(g, h)} .
> $$

^pf-78-4

> [!theorem] Proposition §78.5: The Character of $V_j$ by Conjugates
> For $g \in G$ and an integer $e$ let $n_e(g) = \#\{h \in G : h^{-1}gh = g_1^e\}$. Then the character of $V_j$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-2|§78.2]]) is
>
> $$
> \chi_{V_j}(g) = \frac{1}{m}\sum_{e=0}^{m-1} n_e(g)\,\zeta^{-ej}.
> $$
>
> *Source: PS 11.3(4)*

^prop-78-5

> [!proof]+ Proof
> *Idea:* $g$ fixes the coset of $h$ exactly when $h^{-1}gh$ is a power $g_1^e$ of $g_1$; each fixed coset has $m$ elements $h$, all with the same $e$.
>
> *(As submitted.)* **Fixed cosets and conjugates.** For $h \in G$, $g$ fixes $h\langle g_1 \rangle$ if and only if $gh \in h\langle g_1 \rangle$, i.e. $gh = h g_1^{e}$ for some integer $e$. Multiplying on the left by $h^{-1}$, and back by $h$,
>
> $$
> gh = h g_1^{e} \iff h^{-1} g h = g_1^{e} .
> $$
>
> Hence $g$ fixes $h\langle g_1 \rangle$ if and only if $h^{-1} g h \in \langle g_1 \rangle$, and in that case $h^{-1} g h = g_1^{e(g, h)}$. In particular,
>
> $$
> n_e(g) = \#\{h \in G : h^{-1} g h = g_1^{e}\} = \#\{h \in G : g \text{ fixes } h\langle g_1 \rangle \text{ and } e(g, h) \equiv e \!\!\pmod m\} .
> $$
>
> **From cosets to elements.** Each fixed coset $h\langle g_1 \rangle$ has $m$ elements, all of which represent the same fixed coset, and by the last step of part (3) they all give the same term $\zeta^{-j\, e(g, h)}$. Hence, by part (3),
>
> $$
> \chi_{V_j}(g) = \sum_{h\langle g_1 \rangle \in (G/\langle g_1 \rangle)^g} \zeta^{-j\, e(g, h)} = \frac{1}{m} \sum_{\substack{h \in G \\ h^{-1} g h \in \langle g_1 \rangle}} \zeta^{-j\, e(g, h)} .
> $$
>
> **Grouping by exponent.** The elements of $\langle g_1 \rangle$ are $g_1^{e}$ for $e = 0, 1, \dots, m - 1$, each exactly once. Grouping the $h$ in the last sum according to the value $h^{-1} g h = g_1^{e}$, exactly $n_e(g)$ elements contribute the term $\zeta^{-je}$. Therefore
>
> $$
> \chi_{V_j}(g) = \frac{1}{m} \sum_{e=0}^{m-1} n_e(g)\, \zeta^{-ej} .
> $$

^pf-78-5

> [!example] Example §78.1: The Representations $V_j$ for $S_3$ and $g_1 = (1\,2\,3)$
> Let $G = S_3$ and $g_1 = (1\,2\,3)$, so $m = 3$, $\zeta = \omega = e^{2\pi i/3}$, and $\langle g_1 \rangle = A_3$ has the two cosets $A_3$ and $sA_3$ with $s = (1\,2)$. Each $V_j$ has dimension $6/3 = 2$ (Proposition [[§78 Characters Separate Conjugacy Classes#^prop-78-3|§78.3]]).
>
> 1. *The numbers $n_e$.* $n_e(e) = 6$ for $e = 0$ and $0$ for $e = 1, 2$. For $g = g_1$: $h^{-1}g_1h = g_1$ for the three $h \in A_3$ and $h^{-1}g_1h = g_1^2$ for the three transpositions $h$, so $n_0 = 0$, $n_1 = 3$, $n_2 = 3$. A transposition is not conjugate to a power of $g_1$, so all its $n_e$ are $0$.
> 2. *The characters.* By Proposition [[§78 Characters Separate Conjugacy Classes#^prop-78-5|§78.5]], on the classes of $e$, $(1\,2)$, $(1\,2\,3)$,
>
> $$
> \chi_{V_j} = \big(2,\ 0,\ \omega^{-j} + \omega^{-2j}\big) = \begin{cases} (2, 0, 2) & j = 0, \\ (2, 0, -1) & j = 1, 2. \end{cases}
> $$
>
> 3. *Which representations.* $(2, 0, 2) = (1, 1, 1) + (1, -1, 1)$, so $V_0$ is isomorphic to the sum of the trivial and the sign representation, and $(2, 0, -1) = \chi_U$, so $V_1$ and $V_2$ are both isomorphic to $U$ (Example [[§67 Characters of Representations#^ex-67-1|§67.1]], Corollary [[§71 The Character Table#^cor-71-12|§71.12]]).
> 4. *The sum.* $\chi_{V_0} + \chi_{V_1} + \chi_{V_2} = (6, 0, 0)$, the character of the regular representation (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]]): the trivial and the sign representation once, and $U$ twice, as on the hexagon (Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]]).
>
> *$S_3$ thread:* previous Example [[§77 Frobenius's Group Determinant#^ex-77-2|§77.2]]; next Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-1|§79.1]].
>
> *Source: not from lecture*

^ex-78-1

![[m493-77-1.svg]]

*(Not from lecture; figure added.)* The basis $\phi_1$, $\phi_2$ of $V_j$ in Example [[§78 Characters Separate Conjugacy Classes#^ex-78-1|§78.1]], with $h_1 = e$ and $h_2 = s$ (Proposition [[§78 Characters Separate Conjugacy Classes#^prop-78-3|§78.3]]). Each $\phi_r$ lives on one coset of $\langle g_1 \rangle$: there its values are $1$, $\zeta^j$, $\zeta^{2j}$, and on the other coset it is $0$. An element $g$ moves $\phi_r$ to a multiple of the basis function that lives on the coset $gh_r\langle g_1 \rangle$.

## The Theorem and Two Consequences

> [!theorem] Theorem §78.6: Characters Separate Conjugacy Classes
> Let $G$ be a finite group, and let $g_1, g_2 \in G$ satisfy $\chi_V(g_1) = \chi_V(g_2)$ for every finite-dimensional complex representation $V$ of $G$. Then $n_e(g_1) = n_e(g_2)$ for every $0 \leq e \leq m - 1$ (with $n_e$ as in Proposition [[§78 Characters Separate Conjugacy Classes#^prop-78-5|§78.5]]), and $g_2$ is conjugate to $g_1$.
>
> *Source: PS 11.3(5)*

^thm-78-6

> [!proof]+ Proof
> *Idea:* the characters of $V_0, \ldots, V_{m-1}$ at $g$ are $m$ linear combinations of the numbers $n_e(g)$, with an invertible Vandermonde matrix of coefficients; so equal characters give equal $n_e$, and $n_1(g_1) \geq 1$.
>
> *(As submitted.)* **A linear system for $n_e(g_1) - n_e(g_2)$.** For $j = 0, 1, \dots, m - 1$, the representation $V_j$ is a finite-dimensional complex representation of $G$, so by hypothesis $\chi_{V_j}(g_1) = \chi_{V_j}(g_2)$. Applying part (4) with $g = g_1$ and with $g = g_2$, and setting $d_e = n_e(g_1) - n_e(g_2)$,
>
> $$
> \sum_{e=0}^{m-1} \zeta^{-ej}\, d_e = 0 , \qquad j = 0, 1, \dots, m - 1 .
> $$
>
> In matrix form, $A d = 0$, where $d = (d_0, \dots, d_{m-1})^T$ and $A$ is the $m \times m$ matrix with entries $A_{je} = \zeta^{-ej} = (\zeta^{-j})^e$.
>
> **$A$ is invertible.** $A$ is the Vandermonde matrix with nodes $x_j = \zeta^{-j}$, $j = 0, \dots, m - 1$, so
>
> $$
> \det A = \prod_{0 \leq j < k \leq m-1} (x_k - x_j) .
> $$
>
> Since $\zeta = e^{2\pi i/m}$ has order exactly $m$, the nodes $1, \zeta^{-1}, \dots, \zeta^{-(m-1)}$ are distinct, so $\det A \neq 0$. Hence $d = 0$, i.e.
>
> $$
> n_e(g_1) = n_e(g_2) \qquad \text{for every } 0 \leq e \leq m - 1 .
> $$
>
> **Conjugacy.** Let $e_0 \in \{0, \dots, m - 1\}$ with $e_0 \equiv 1 \pmod m$, so that $g_1^{e_0} = g_1$. Taking $h$ to be the identity in the definition of $n_{e_0}(g_1) = \#\{h \in G : h^{-1} g_1 h = g_1\}$ shows $n_{e_0}(g_1) \geq 1$. Hence $n_{e_0}(g_2) = n_{e_0}(g_1) \geq 1$, so there is $h \in G$ with
>
> $$
> h^{-1} g_2 h = g_1^{e_0} = g_1 .
> $$
>
> Therefore $g_2$ is conjugate to $g_1$.

^pf-78-6

> [!remark]- Connections
> - Linear Algebra: the determinant of a Vandermonde matrix is the product of the differences of its nodes, [[§37 Determinants#^ladr-9-67|LADR 9.67]]; it is nonzero exactly when the nodes are distinct.

Only the $m$ representations $V_0, \ldots, V_{m-1}$ are used in the proof, not all representations of $G$.

> [!theorem] Corollary §78.7: Conjugate Exactly When All Characters Agree
> Let $G$ be a finite group and $g_1, g_2 \in G$. Then $g_1$ and $g_2$ are conjugate if and only if $\chi_V(g_1) = \chi_V(g_2)$ for every finite-dimensional complex representation $V$ of $G$; and also if and only if $\chi_S(g_1) = \chi_S(g_2)$ for every finite-dimensional simple complex representation $S$.
>
> *Source: not from lecture*

^cor-78-7

> [!proof]+ Proof
> If $g_1$ and $g_2$ are conjugate, all characters agree on them (WS 18.1, Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)). The converse for all $V$ is Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]]. Finally, every character is a sum of characters of simple representations (Proposition [[§71 The Character Table#^prop-71-11|§71.11]](1), with Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]); so if the characters of the simple representations agree on $g_1$ and $g_2$, all characters do.

^pf-78-7

*Uses:* [[§67 Characters of Representations#^prop-67-1|§67.1]], [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]], [[§71 The Character Table#^prop-71-11|§71.11]], [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]

The proof of the next theorem multiplies characters. That a product of two characters is a character is Lemma [[§73 The Character Table of S₄#^lem-73-5|§73.5]], which replaces the tensor product, which these notes have only in outline.

> [!theorem] Theorem §78.8: The Number of Simple Representations Equals the Number of Conjugacy Classes
> Let $G$ be a finite group with $c$ conjugacy classes, and let $S_1, \ldots, S_r$ be its finite-dimensional simple complex representations, each isomorphism class listed once. Then
>
> 1. the characters $\chi_{S_1}, \ldots, \chi_{S_r}$ form a basis of the space $\operatorname{Cl}(G)$ of complex class functions (Definition [[§71 The Character Table#^def-71-1|§71.1]]);
> 2. $r = c$.
>
> *Source: Lecture 36 (stated as still missing) · part (2) proved in Lecture 39 (WS 20.1(4)) · this proof not from lecture*

^thm-78-8

> [!proof]+ Proof
> *Idea:* the span of all characters is closed under products and separates the conjugacy classes, so it contains the function that is $1$ on one class and $0$ on the others.
>
> *(Lecture 36 said that Problem 11.3 gives essentially this fact; the deduction is written out here. The proof of (2) given in class, through the Peter–Weyl theorem, is Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4).)* Let $A \subseteq \operatorname{Cl}(G)$ be the span of the characters of all finite-dimensional complex representations of $G$.
>
> *Step 1: $A$ is spanned by $\chi_{S_1}, \ldots, \chi_{S_r}$, and $\dim A = r$.* Every representation is isomorphic to a direct sum $\bigoplus_i S_i^{\oplus a_i}$ (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]), so its character is $\sum_i a_i\chi_{S_i}$ (Proposition [[§71 The Character Table#^prop-71-11|§71.11]](1)). The characters $\chi_{S_i}$ are linearly independent (WS 18.4(1), Proposition [[§71 The Character Table#^prop-71-8|§71.8]]).
>
> *Step 2: $A$ contains the constant function $1$ and is closed under products.* The constant $1$ is the character of the trivial representation. The product of two characters is a character (Lemma [[§73 The Character Table of S₄#^lem-73-5|§73.5]]), and a product of two linear combinations of characters is a linear combination of products of characters.
>
> *Step 3: $A$ contains the indicator function of every conjugacy class.* Let $C$ be a conjugacy class and $g \in C$. For every other class $C'$ choose $g' \in C'$. Then $g$ and $g'$ are not conjugate, so by Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]] there is a representation $V$ with $\chi_V(g) \neq \chi_V(g')$. The function
>
> $$
> f_{C'} = \frac{\chi_V - \chi_V(g') \cdot 1}{\chi_V(g) - \chi_V(g')}
> $$
>
> lies in $A$; it is a class function with the value $1$ on $C$ and $0$ on $C'$. By Step 2 the product of the functions $f_{C'}$ over all classes $C' \neq C$ lies in $A$ (for $c = 1$ the empty product is the constant $1$). It is $1$ on $C$ and $0$ on every other class.
>
> *Conclusion.* The indicator functions of the $c$ classes form a basis of $\operatorname{Cl}(G)$ (Proposition [[§71 The Character Table#^prop-71-1|§71.1]]), so $A = \operatorname{Cl}(G)$. By Step 1, $\chi_{S_1}, \ldots, \chi_{S_r}$ is a basis of $\operatorname{Cl}(G)$, and $r = \dim\operatorname{Cl}(G) = c$.

^pf-78-8

*Uses:* [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], [[§71 The Character Table#^prop-71-11|§71.11]], [[§71 The Character Table#^prop-71-8|§71.8]], [[§73 The Character Table of S₄#^lem-73-5|§73.5]], [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]], [[§71 The Character Table#^prop-71-1|§71.1]]

So over $\mathbb{C}$ the inequality of Corollary [[§71 The Character Table#^cor-71-9|§71.9]] is always an equality, and the character table is a square table. The class proved $r = c$ in a second way, by computing the dimension of the invariants of the diagonal subgroup of $G \times G$ in $\mathbb{C}G$ on both sides of the Peter–Weyl isomorphism (WS 20.1, Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4)); that proof needs the Peter–Weyl theorem and not Problem 11.3.

> [!example] Example §78.2: Over $\mathbb{R}$ the Character Table Need Not Be Square
> $\mathbb{Z}/4\mathbb{Z}$ has four conjugacy classes, but up to isomorphism only three simple real representations: the trivial one, the sign-like one $j \mapsto (-1)^j$, and the rotation representation on $\mathbb{R}^2$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]]). So Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]] fails over $\mathbb{R}$. Its proof uses $\mathbb{C}$ through Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]], where the $m$-th roots of unity are needed.
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]]; next Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-3|§79.3]].
>
> *Source: not from lecture*

^ex-78-2
