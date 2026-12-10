---
type: section
subject: "[[Group Theory]]"
chapter: 9
section: 54
tags: [group-theory, math493]
---
← [[§53 S₃, S₄, Aₙ and GLₙ]] · ↑ [[· 9 Commutators, Solvable Groups and the Sylow Theorems]] · [[§55 The Sylow Theorems]] →

*Stage: structure — Sylow $p$-subgroups are the $p$-subgroups of largest possible order. A $p$-group acting on a finite set fixes as many points as the set has, modulo $p$; the unitriangular matrices are a Sylow $p$-subgroup of $GL_n(\mathbb{F}_p)$, and groups of order $p^2$ are abelian.*

*Reference: Worksheet 10. Throughout, $p$ is a prime.*

> [!remark] Remark: The Question
> By Lagrange ([[§29 The Index and Lagrange's Theorem#^thm-29-2|Theorem §29.2]]), if $H \leq G$ and $G$ is finite, then $|H|$ divides $|G|$. Conversely, if $m$ divides $|G|$, is there a subgroup of order $m$? Not in general: $A_4$ has order $12$ but no subgroup of order $6$ (The Converse of Lagrange Fails: $A_4$, [[§29 The Index and Lagrange's Theorem#^ex-29-3|Example §29.3]]). The lecture's answer is yes when $m$ is a power of a prime. (The notes prove only the two extreme cases below; the intermediate powers $p^j$ follow from the First Sylow Theorem together with the fact, not proved here, that a group of order $p^k$ has subgroups of every order $p^j$, $0 \leq j \leq k$.) The case of a prime $m = p$ is Cauchy's theorem ([[§29 The Index and Lagrange's Theorem#^thm-29-6|Theorem §29.6]]), and the case of the largest power of $p$ dividing $|G|$ is the First Sylow Theorem ([[§55 The Sylow Theorems#^thm-55-4|Theorem §55.4]]). For example, $|S_3| = 6$, and $\langle (1\,2) \rangle$ and $\langle (1\,2\,3) \rangle$ have orders $2$ and $3$. The lecture also asked for a subgroup of order $8$ in $S_4$, of order $24$ ([[§54 p-Groups and Sylow Subgroups#^ex-54-1|Example §54.1]] below).
>
> *Source: Lecture 18*

^rem-54-1

Worksheet 10 begins by restating the definition of a $p$-group, already met with the [[§33 Conjugacy Classes#^def-33-5|center]]:

![[§35 The Center#^def-35-1]]

Nontrivial $p$-groups have nontrivial center ([[§35 The Center#^thm-35-2|Theorem §35.2]], PS 3.5); for groups of order $p^2$ this already decides the group ([[§54 p-Groups and Sylow Subgroups#Groups of Order p²|below]], PS 6.3).

> [!definition] Definition §54.1: $p$-Subgroup
> For a group $G$, a **$p$-subgroup** of $G$ is a [[§4 Subgroups#^def-4-1|subgroup]] of $G$ which is a $p$-group ([[§35 The Center#^def-35-1|Def. §35.1]]).
>
> *Source: WS 10*
>
> *Pinter: Chapter 16, Exercise M*

^def-54-1

> [!theorem] Lemma §54.1: Fixed Points Modulo $p$
> Let $P$ be a $p$-group acting on a finite set $X$, and let
>
> $$
> X^P = \{ x \in X : g \star x = x \text{ for all } g \in P \} = \bigcap_{g \in P} \operatorname{Fix}(g)
> $$
>
> be the set of points fixed by every element of $P$ (Definition [[§26 Stabilizers and Fixed Points#^def-26-2|§26.2]]). Then $|X| \equiv |X^P| \pmod p$.
>
> *Source: Lecture 20, the count in the proof of the Third Sylow Theorem*

^lem-54-1

> [!proof]+ Proof
> *Idea:* Orbits of size $> 1$ have size divisible by $p$.
>
> *(Written out here; Lecture 20 used this count in the proof of the Third Sylow Theorem, Theorem [[§55 The Sylow Theorems#^thm-55-11|§55.11]]: the orbits of a $p$-group have size a power of $p$.)* Write $|P| = p^k$ (Definition [[§35 The Center#^def-35-1|§35.1]]) and $\star$ for the action (Definition [[§25 Actions#^def-25-1|§25.1]]).
>
> **(1) $X$ is the disjoint union of its orbits.** By Orbits Partition $X$ (Proposition [[§27 Orbits#^prop-27-1|§27.1]]), $X$ is the disjoint union of the distinct orbits $Px = \{ g \star x : g \in P \}$ (Definition [[§27 Orbits#^def-27-1|§27.1]]). Since $X$ is finite there are finitely many, say $O_1, \ldots, O_r$, and
>
> $$
> |X| = |O_1| + |O_2| + \cdots + |O_r|.
> $$
>
> **(2) Every orbit has size a power of $p$.** Let $x \in X$. By Orbit–Stabilizer (Theorem [[§30 Orbit–Stabilizer#^thm-30-3|§30.3]]), with $\operatorname{Stab}(x)$ the stabilizer (Definition [[§26 Stabilizers and Fixed Points#^def-26-1|§26.1]]),
>
> $$
> p^k = |P| = |Px| \cdot |\operatorname{Stab}(x)|,
> $$
>
> so $|Px|$ is a positive divisor of $p^k$. If $|Px| > 1$, writing $|Px|$ and $|\operatorname{Stab}(x)|$ as products of primes gives a prime factorization of $p^k$, which by Unique Prime Factorization (Theorem [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|§9.1]]) consists of $k$ copies of $p$; so every prime factor of $|Px|$ is $p$. Hence $|Px| = p^\ell$ for some $\ell$ with $0 \leq \ell \leq k$.
>
> **(3) The orbits of size $1$ are the fixed points.** Since $x = e \star x \in Px$,
>
> $$
> |Px| = 1 \iff Px = \{x\} \iff g \star x = x \text{ for all } g \in P \iff x \in X^P.
> $$
>
> So the orbits of size $1$ are exactly the singletons $\{x\}$ with $x \in X^P$, and there are $|X^P|$ of them. By (2), every other orbit has size $p^\ell$ with $\ell \geq 1$, which is divisible by $p$.
>
> **(4) Counting modulo $p$.** Split the sum in (1) into the orbits of size $1$ and the others, writing $|O_i| = p^{\ell_i}$ with $\ell_i \geq 1$ for the latter (by (3)):
>
> $$
> |X| = \sum_{x \in X^P} 1 + \sum_{i \,:\, |O_i| > 1} p^{\ell_i} = |X^P| + p \sum_{i \,:\, |O_i| > 1} p^{\ell_i - 1} \equiv |X^P| \pmod p.
> $$

^pf-54-1

*Uses:* [[§55 The Sylow Theorems#^thm-55-11|§55.11]], [[§35 The Center#^def-35-1|Def. §35.1]], [[§25 Actions#^def-25-1|Def. §25.1]], [[§27 Orbits#^prop-27-1|§27.1]], [[§27 Orbits#^def-27-1|Def. §27.1]], [[§30 Orbit–Stabilizer#^thm-30-3|§30.3]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]], [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|§9.1]]

For the conjugation action of a $p$-group $G$ on itself the fixed points are the central elements, $X^G = Z(G)$, and the lemma is the count in the proof of $p$ Divides $|Z(G)|$ (Corollary [[§35 The Center#^cor-35-3|§35.3]]).

> [!theorem] Proposition §54.2: Fixed Points of a $p$-Group Action
> Let $P$ be a $p$-group and let $X$ be a finite set on which $P$ [[§25 Actions#^def-25-1|acts]]. If $|X| \not\equiv 0 \pmod p$, then $P$ [[§26 Stabilizers and Fixed Points#^def-26-2|fixes]] some point of $X$.
>
> *Source: WS 10.1*

^prop-54-2

> [!proof]+ Proof
> *Idea:* $|X^P| \equiv |X| \not\equiv 0 \pmod p$.
>
> *(Not from lecture; filled in.)* Let $X^P$ be the set of points of $X$ fixed by every element of $P$. By Fixed Points Modulo $p$ (Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-1|§54.1]]), $|X^P| \equiv |X| \pmod p$. By hypothesis $|X| \not\equiv 0 \pmod p$, so $|X^P| \not\equiv 0 \pmod p$; in particular $|X^P| \neq 0$. So there is a point $x \in X^P$, that is, a point of $X$ fixed by every element of $P$.

^pf-54-2

*Uses:* [[§55 The Sylow Theorems#^thm-55-11|§55.11]], [[§35 The Center#^def-35-1|Def. §35.1]], [[§25 Actions#^def-25-1|Def. §25.1]], [[§26 Stabilizers and Fixed Points#^def-26-2|Def. §26.2]], [[§27 Orbits#^prop-27-1|§27.1]], [[§27 Orbits#^def-27-1|Def. §27.1]], [[§30 Orbit–Stabilizer#^thm-30-3|§30.3]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]], [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|§9.1]], [[§54 p-Groups and Sylow Subgroups#^lem-54-1|§54.1]]

Let $G$ be a finite group, and factor $|G| = p^k m$ where $p$ does not divide $m$.

> [!definition] Definition §54.2: Sylow $p$-Subgroup
> A **Sylow $p$-subgroup** of $G$ is a [[§4 Subgroups#^def-4-1|subgroup]] of $G$ of [[§4 Subgroups#^def-4-6|order]] $p^k$.
>
> *Source: WS 10*

^def-54-2

> [!example] Example §54.1: Sylow Subgroups of $S_3$ and $S_4$
> 1. $|S_3| = 6 = 2 \cdot 3$. The [[§54 p-Groups and Sylow Subgroups#^def-54-2|Sylow]] $2$-subgroups are $\langle (1\,2) \rangle$, $\langle (1\,3) \rangle$, $\langle (2\,3) \rangle$, and the only Sylow $3$-subgroup is $A_3 = \langle (1\,2\,3) \rangle$.
> 2. $|S_4| = 24 = 2^3 \cdot 3$. The Sylow $2$-subgroups have order $8$: they are the three subgroups $K \cup \tau K$ ($\tau$ a transposition) containing $K$, found in The Correspondence for $S_4$ and $K$ ([[§45 S₃, S₄, A₄ and A₅#^ex-45-2|Example §45.2]]). Every Sylow $2$-subgroup $P$ contains $K$: since $K \trianglelefteq S_4$, $PK$ is a subgroup of $S_4$ ($HN$ Is a Subgroup When $N$ Is Normal, Lemma [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]]) of order $|P|\,|K|/|P \cap K|$ (The Product Formula, Proposition [[§30 Orbit–Stabilizer#^prop-30-6|§30.6]]), a power of $2$ that divides $24$ and is at least $|P| = 8$; so $|PK| = 8$, $PK = P$ and $K \subseteq P$. The Sylow $3$-subgroups are the four subgroups $\langle (1\,2\,3) \rangle$, $\langle (1\,2\,4) \rangle$, $\langle (1\,3\,4) \rangle$, $\langle (2\,3\,4) \rangle$.
>
> The numbers of Sylow subgroups are $3, 1$ for $S_3$ and $3, 4$ for $S_4$, each $\equiv 1 \pmod p$, as the Third Sylow Theorem ([[§55 The Sylow Theorems#^thm-55-11|Theorem §55.11]]) predicts.
>
> *Source: Lecture 18 · the counts are not from lecture*

^ex-54-1

*(PS 6.4.)* The order of $GL_n(\mathbb{F}_p)$ is found by counting bases of $\mathbb{F}_p^n$: an invertible matrix is the same as an ordered list of $n$ linearly independent columns.

> [!theorem] Lemma §54.3: Invertible Matrices Have Independent Columns
> Let $k$ be a field and $M \in \operatorname{Mat}_n(k)$ with columns $\vec m_1, \ldots, \vec m_n$. Then $M \in GL_n(k)$ ([[§3 Basic Examples of Groups#^def-3-6|general linear group]]) if and only if $(\vec m_1, \ldots, \vec m_n)$ is linearly independent.
>
> *Source: not from lecture*

^lem-54-3

> [!proof]+ Proof
> For $\vec c = (c_1, \ldots, c_n) \in k^n$, $M\vec c = \sum_{i=1}^n c_i \vec m_i$. So the columns are linearly independent if and only if $M\vec c = \vec 0$ forces $\vec c = \vec 0$, that is, if and only if the linear map $\vec c \mapsto M\vec c$ of $k^n$ is injective. If $M$ is invertible, this map has the inverse $\vec c \mapsto M^{-1}\vec c$, so it is injective. Conversely, if it is injective, its kernel is $0$, so by rank–nullity its image has dimension $n$ and is all of $k^n$; the map is then a bijective linear map, its inverse is linear, and the matrix $N$ of the inverse satisfies $MN = NM = I_n$, so $M \in GL_n(k)$ (Definition [[§3 Basic Examples of Groups#^def-3-6|§3.6]]).

^pf-54-3

*Uses:* [[§3 Basic Examples of Groups#^def-3-6|Def. §3.6]]

> [!remark]- Connections
> - Rank–nullity, used in the proof: [[Fundamental theorem of linear maps|Linear Algebra hub]]; the determinant criterion for the same property: [[Invertible ⟺ nonzero determinant|Linear Algebra hub]].

> [!theorem] Lemma §54.4: Counting Linearly Independent Tuples
> For $1 \leq k$, the number of linearly independent $k$-tuples $(\vec v_1, \ldots, \vec v_k)$ of vectors in $\mathbb{F}_p^n$ is
>
> $$
> (p^n - 1)(p^n - p) \cdots (p^n - p^{k-1}) .
> $$
>
> *Source: PS 6.4(1)*

^lem-54-4

> [!proof]+ Proof
> *Idea:* $\vec v_{k+1}$ must avoid the span of $\vec v_1, \ldots, \vec v_k$, which has $p^k$ elements.
>
> By induction on $k$. Throughout, $|\mathbb{F}_p^n| = p^n$: each of the $n$ entries is one of the $p$ elements of $\mathbb{F}_p$.
>
> *Base case $k = 1$.* $(\vec v_1)$ is linearly independent if and only if $\vec v_1 \neq \vec 0$: if $\vec v_1 = \vec 0$, then $1 \cdot \vec v_1 = \vec 0$ is a nontrivial relation; if $\vec v_1 \neq \vec 0$ and $c\vec v_1 = \vec 0$ with $c \neq 0$, then $\vec v_1 = c^{-1}(c\vec v_1) = \vec 0$, a contradiction. So there are $p^n - 1$ such $1$-tuples.
>
> *Inductive step.* Assume the count for $k$. If $(\vec v_1, \ldots, \vec v_{k+1})$ is linearly independent, so is $(\vec v_1, \ldots, \vec v_k)$ (a relation among the first $k$ is one among all $k+1$ with coefficient $0$ on $\vec v_{k+1}$). So it suffices to show: *for each linearly independent $(\vec v_1, \ldots, \vec v_k)$ there are exactly $p^n - p^k$ vectors $\vec v_{k+1}$ with $(\vec v_1, \ldots, \vec v_{k+1})$ linearly independent*; then the count for $k+1$ is the count for $k$ times $p^n - p^k$. Let $S = \operatorname{span}(\vec v_1, \ldots, \vec v_k)$.
> 1. *$(\vec v_1, \ldots, \vec v_{k+1})$ is dependent if and only if $\vec v_{k+1} \in S$.* If $\vec v_{k+1} = \sum_i c_i\vec v_i$, then $\sum_i c_i \vec v_i - 1\cdot\vec v_{k+1} = \vec 0$ is a nontrivial relation. Conversely, let $\sum_i c_i\vec v_i + c\,\vec v_{k+1} = \vec 0$ be a nontrivial relation. If $c = 0$ it is a nontrivial relation among $\vec v_1, \ldots, \vec v_k$, which is impossible; so $c \neq 0$ and $\vec v_{k+1} = -\sum_i c^{-1}c_i\,\vec v_i \in S$.
> 2. *$|S| = p^k$.* The map $\mathbb{F}_p^k \to S$, $(c_1, \ldots, c_k) \mapsto \sum_i c_i\vec v_i$, is onto by the definition of the span, and one-to-one: $\sum_i c_i\vec v_i = \sum_i d_i\vec v_i$ gives $\sum_i (c_i - d_i)\vec v_i = \vec 0$, so $c_i = d_i$ by independence. Hence $|S| = |\mathbb{F}_p^k| = p^k$.
>
> So exactly $p^k$ of the $p^n$ vectors $\vec v_{k+1}$ give a dependent tuple, and $p^n - p^k$ give an independent one.

^pf-54-4

For $k > n$ the product contains the factor $p^n - p^n = 0$, in agreement with there being no $n+1$ linearly independent vectors in $\mathbb{F}_p^n$.

> [!theorem] Proposition §54.5: The Order of $GL_n(\mathbb{F}_p)$
>
> $$ |GL_n(\mathbb{F}_p)| = p^{\binom{n}{2}} \prod_{k=1}^{n} (p^k - 1). $$
>
> In particular a Sylow $p$-subgroup ([[§54 p-Groups and Sylow Subgroups#^def-54-2|Def. §54.2]]) of $GL_n(\mathbb{F}_p)$ ([[§3 Basic Examples of Groups#^def-3-6|Def. §3.6]], with $\mathbb{F}_p$ the field of [[§8 Invertibility and Unit Groups#^prop-8-5|§8.5]]) has order $p^{\binom{n}{2}}$, since $p \nmid p^k - 1$ for $k \geq 1$.
>
> *Source: stated on WS 10 · PS 6*

^prop-54-5

> [!proof]+ Proof
> *Idea:* Count ordered bases of $\mathbb{F}_p^n$, then factor $p^i$ out of each $p^n - p^i$.
>
> *(PS 6.4(2); the last step, rewriting the product, is not from the problem set.)* A matrix $M \in \operatorname{Mat}_n(\mathbb{F}_p)$ is the same as the ordered list $(\vec m_1, \ldots, \vec m_n)$ of its columns, and $M \in GL_n(\mathbb{F}_p)$ exactly when that list is linearly independent (Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-3|§54.3]]). So by Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-4|§54.4]] with $k = n$,
>
> $$
>
> |GL_n(\mathbb{F}_p)| = (p^n - 1)(p^n - p) \cdots (p^n - p^{n-1}) = \prod_{i=0}^{n-1} (p^n - p^i) .
> $$
>
> Each factor is $p^n - p^i = p^i(p^{n-i} - 1)$, so
>
> $$
>
> |GL_n(\mathbb{F}_p)| = p^{0 + 1 + \cdots + (n-1)} \prod_{i=0}^{n-1} (p^{n-i} - 1) = p^{\binom{n}{2}} \prod_{k=1}^{n} (p^k - 1),
> $$
>
> with $0 + 1 + \cdots + (n-1) = \binom{n}{2}$ and $k = n - i$. Finally $p \nmid p^k - 1$ for $k \geq 1$ (as $p \mid p^k$, it would divide $1$), so by unique factorization the largest power of $p$ dividing $|GL_n(\mathbb{F}_p)|$ is $p^{\binom{n}{2}}$, which is the order of a Sylow $p$-subgroup (Definition [[§54 p-Groups and Sylow Subgroups#^def-54-2|§54.2]]).

^pf-54-5

*Uses:* [[§54 p-Groups and Sylow Subgroups#^lem-54-3|§54.3]], [[§54 p-Groups and Sylow Subgroups#^lem-54-4|§54.4]], [[§54 p-Groups and Sylow Subgroups#^def-54-2|Def. §54.2]]

Worksheet 10 quotes this order from Problem Set 6; the proof above is the submitted solution of [[493 Problem Set 6#^hw-6-4|Problem 6.4]].

> [!theorem] Proposition §54.6: The Unitriangular Matrices Are a Sylow $p$-Subgroup of $GL_n(\mathbb{F}_p)$
> Let $P \subseteq GL_n(\mathbb{F}_p)$ be the group of matrices of the form
>
> $$ \begin{bmatrix} 1 & b_{12} & b_{13} & \cdots & b_{1(n-1)} & b_{1n} \\ 0 & 1 & b_{23} & \cdots & b_{2(n-1)} & b_{2n} \\ 0 & 0 & 1 & \cdots & b_{3(n-1)} & b_{3n} \\ & & & \ddots & & \vdots \\ 0 & 0 & 0 & \cdots & 1 & b_{(n-1)n} \\ 0 & 0 & 0 & \cdots & 0 & 1 \end{bmatrix}. $$
>
> Then $P$ is a Sylow $p$-subgroup of $GL_n(\mathbb{F}_p)$ ([[§54 p-Groups and Sylow Subgroups#^def-54-2|Def. §54.2]]).
>
> *Source: WS 10.2*

^prop-54-6

> [!proof]+ Proof
> *Idea:* $P = I_n + \mathcal{N}$ with $\mathcal{N}$ nilpotent; count the $\binom{n}{2}$ free entries.
>
> *(Not from lecture; filled in.)* Write $\operatorname{Mat}_n(\mathbb{F}_p)$ for the $n \times n$ matrices over $\mathbb{F}_p$, $I_n$ for the identity matrix, and
>
> $$
> \mathcal{N} = \{ N \in \operatorname{Mat}_n(\mathbb{F}_p) : N_{ij} = 0 \text{ whenever } i \geq j \}
> $$
>
> for the strictly upper triangular matrices. A matrix has the displayed form exactly when it is $I_n + N$ with $N \in \mathcal{N}$ (the entries $b_{ij}$, $i < j$, are the entries of $N$ above the diagonal), so
>
> $$
> P = \{ I_n + N : N \in \mathcal{N} \} \subseteq \operatorname{Mat}_n(\mathbb{F}_p).
> $$
>
> We show: **(1)** a product of $j$ matrices in $\mathcal{N}$ vanishes on and below the $(j-1)$-st diagonal above the main one; **(2)** $P$ contains $I_n$ and is closed under products; **(3)** every $A \in P$ is invertible with $A^{-1} \in P$, so $P$ is a subgroup of $GL_n(\mathbb{F}_p)$; **(4)** $|P| = p^{\binom{n}{2}}$; **(5)** $p^{\binom{n}{2}}$ is the order of a Sylow $p$-subgroup of $GL_n(\mathbb{F}_p)$. Matrix products are computed by the entry formula $(AB)_{ab} = \sum_{r=1}^{n} A_{ar} B_{rb}$ (Definition [[§3 Basic Examples of Groups#^def-3-6|§3.6]]).
>
> **(1) Products of strictly upper triangular matrices.** *Claim: if $j \geq 1$ and $N_1, \ldots, N_j \in \mathcal{N}$, then $(N_1 N_2 \cdots N_j)_{ab} = 0$ unless $b \geq a + j$.* By induction on $j$. For $j = 1$ this is the definition of $\mathcal{N}$: $(N_1)_{ab} = 0$ unless $b > a$, that is, unless $b \geq a + 1$. Assume the claim for $j$. Then
>
> $$
> (N_1 \cdots N_j N_{j+1})_{ab} = \sum_{r=1}^{n} (N_1 \cdots N_j)_{ar} \, (N_{j+1})_{rb},
> $$
>
> and the $r$-th term can be nonzero only if $r \geq a + j$ (induction hypothesis) and $b \geq r + 1$ (case $j = 1$), which together force $b \geq a + j + 1$. So the entry is $0$ unless $b \geq a + (j + 1)$, which proves the claim. Consequences:
> - If $N, N' \in \mathcal{N}$, then $NN' \in \mathcal{N}$, and $N^j \in \mathcal{N}$ for every $j \geq 1$: by the claim (with $j = 2$, resp. all $N_i = N$), a nonzero entry in position $(a, b)$ needs $b \geq a + 2 > a$, resp. $b \geq a + j > a$.
> - If $N \in \mathcal{N}$, then $N^n = 0$: a nonzero entry in position $(a, b)$ would need $b \geq a + n \geq 1 + n$, impossible since $b \leq n$.
> - $\mathcal{N}$ is closed under sums and scalar multiples, since these are computed entrywise and $0 + 0 = c \cdot 0 = 0$.
>
> **(2) Identity and closure.** $I_n = I_n + 0$ with $0 \in \mathcal{N}$ (all $b_{ij} = 0$), so $I_n \in P$. Let $A = I_n + N$ and $B = I_n + N'$ with $N, N' \in \mathcal{N}$. Expanding by distributivity of matrix multiplication,
>
> $$
> AB = (I_n + N)(I_n + N') = I_n + (N + N' + NN'),
> $$
>
> and $N + N' + NN' \in \mathcal{N}$ by (1). So $AB \in P$.
>
> **(3) Inverses.** Let $A = I_n + N \in P$ with $N \in \mathcal{N}$, and put ($N^0 = I_n$)
>
> $$
> B = I_n - N + N^2 - \cdots + (-1)^{n-1} N^{n-1} = \sum_{j=0}^{n-1} (-1)^j N^j = I_n + \sum_{j=1}^{n-1} (-1)^j N^j.
> $$
>
> The last sum lies in $\mathcal{N}$ by (1), so $B \in P$. The product telescopes, shifting the index $j + 1 \to j$ in the second sum and using $N^n = 0$ from (1):
>
> $$
> AB = B + NB = \sum_{j=0}^{n-1} (-1)^j N^j + \sum_{j=0}^{n-1} (-1)^j N^{j+1} = \sum_{j=0}^{n-1} (-1)^j N^j - \sum_{j=1}^{n} (-1)^j N^j = N^0 - (-1)^n N^n = I_n.
> $$
>
> Since $N N^j = N^{j+1} = N^j N$, also $BN = NB$, so $BA = B + BN = B + NB = AB = I_n$. Hence $A$ is invertible with $A^{-1} = B \in P$; in particular $P \subseteq GL_n(\mathbb{F}_p)$ (Definition [[§3 Basic Examples of Groups#^def-3-6|§3.6]]). Together with (2), $P$ contains the identity and is closed under products and inverses, so $P$ is a subgroup of $GL_n(\mathbb{F}_p)$ (Definition [[§4 Subgroups#^def-4-1|§4.1]]).
>
> **(4) The order of $P$.** An element $I_n + N$ of $P$ is determined by the entries $b_{ij}$ of $N$ in the positions $(i, j)$ with $1 \leq i < j \leq n$; each of these may be any of the $p$ elements of $\mathbb{F}_p$, independently of the others, and different choices give different matrices. In row $i$ there are $n - i$ such positions ($j = i + 1, \ldots, n$), so the number of positions is
>
> $$
> \sum_{i=1}^{n} (n - i) = (n - 1) + (n - 2) + \cdots + 1 + 0 = \frac{n(n-1)}{2} = \binom{n}{2},
> $$
>
> and therefore $|P| = p^{\binom{n}{2}}$.
>
> **(5) Comparison with $|GL_n(\mathbb{F}_p)|$.** By The Order of $GL_n(\mathbb{F}_p)$ (Proposition [[§54 p-Groups and Sylow Subgroups#^prop-54-5|§54.5]]),
>
> $$
>
> |GL_n(\mathbb{F}_p)| = \prod_{i=0}^{n-1} (p^n - p^i) = p^{\binom{n}{2}}\, m, \qquad m = \prod_{k=1}^{n} (p^k - 1),
> $$
>
> and $p \nmid m$: for each $k \geq 1$, $p \nmid p^k - 1$ (since $p \mid p^k$, it would divide $1$), so by Euclid's Lemma (Lemma [[§8 Invertibility and Unit Groups#^lem-8-3|§8.3]]), applied $n - 1$ times, $p$ does not divide the product $m$. So in the factorization $|GL_n(\mathbb{F}_p)| = p^{\binom{n}{2}} m$ with $p \nmid m$, the exponent of $p$ is $\binom{n}{2}$, and a Sylow $p$-subgroup of $GL_n(\mathbb{F}_p)$ is a subgroup of order $p^{\binom{n}{2}}$ (Definition [[§54 p-Groups and Sylow Subgroups#^def-54-2|§54.2]]). By (3) and (4), $P$ is a subgroup of $GL_n(\mathbb{F}_p)$ of order $p^{\binom{n}{2}}$, hence a Sylow $p$-subgroup.

^pf-54-6

*Uses:* [[§3 Basic Examples of Groups#^def-3-6|Def. §3.6]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§54 p-Groups and Sylow Subgroups#^prop-54-5|§54.5]], [[§8 Invertibility and Unit Groups#^lem-8-3|§8.3]], [[§54 p-Groups and Sylow Subgroups#^def-54-2|Def. §54.2]]

> [!example] Example §54.2: A Sylow $5$-Subgroup of $GL_2(\mathbb{F}_5)$
> $|GL_2(\mathbb{F}_5)| = (5^2 - 1)(5^2 - 5) = 24 \cdot 20 = 480 = 2^5 \cdot 3 \cdot 5$ (The Order of $GL_n(\mathbb{F}_p)$, [[§54 p-Groups and Sylow Subgroups#^prop-54-5|Proposition §54.5]]), so a [[§54 p-Groups and Sylow Subgroups#^def-54-2|Sylow]] $5$-subgroup has order $5$. The matrix $u = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ satisfies $u^j = \begin{pmatrix} 1 & j \\ 0 & 1 \end{pmatrix}$, so it has order $5$, and $\langle u \rangle$ is a Sylow $5$-subgroup. It is exactly the unitriangular group of WS 10.2 ([[§54 p-Groups and Sylow Subgroups#^prop-54-6|Proposition §54.6]]) for $n = 2$, $p = 5$, which has $p^{\binom{2}{2}} = 5$ elements.
>
> *Source: Lecture 19*

^ex-54-2

## Groups of Order p²

*(PS 6.3.)* A nontrivial central element, which every nontrivial $p$-group has, is enough to classify the groups of order $p^2$. The splitting step is a general criterion, isolated first.

> [!theorem] Lemma §54.7: Internal Direct Products
> Let $G$ be a finite group and $H, L \leq G$ subgroups with
>
> 1. every element of $H$ commuting with every element of $L$,
> 2. $H \cap L = \{e\}$, and
> 3. $|H|\,|L| = |G|$.
>
> Then $\varphi: H \times L \to G$, $\varphi(h, l) = hl$, is an isomorphism. Condition (1) holds in particular if $H$ is central ($H \subseteq Z(G)$), or if $H$ and $L$ are both normal and (2) holds.
>
> *Source: PS 6.3(5) · the normal case: PS 4.2*

^lem-54-7

> [!proof]+ Proof
> *Idea:* $(h, l) \mapsto hl$ is an injective homomorphism between groups of equal size.
>
> *Homomorphism.* For $h, h' \in H$ and $l, l' \in L$, using $lh' = h'l$ from (1),
>
> $$
> \varphi\big((h, l)(h', l')\big) = \varphi(hh', ll') = hh'll' = hlh'l' = \varphi(h, l)\,\varphi(h', l')
> $$
>
> (the product in $H \times L$ is componentwise, Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]). *Injective.* If $\varphi(h, l) = hl = e$, then $h = l^{-1}$ lies in $H \cap L = \{e\}$, so $(h, l) = (e, e)$: the kernel is trivial. *Bijective.* $|H \times L| = |H|\,|L| = |G|$, and an injective map between finite sets of the same size is a bijection. So $\varphi$ is an isomorphism.
>
> *The two sufficient conditions for (1).* If $H \subseteq Z(G)$ (Definition [[§33 Conjugacy Classes#^def-33-5|§33.5]]), every $h \in H$ commutes with everything. If $H, L \trianglelefteq G$ and $H \cap L = \{e\}$, then $hl = lh$ for all $h \in H$, $l \in L$ by Normal Subgroups with Trivial Intersection Commute (Proposition [[§47 Commutators#^prop-47-9|§47.9]], PS 4.2). *(PS 6.3 used only the central case.)*

^pf-54-7

*Uses:* [[§3 Basic Examples of Groups#^def-3-2|Def. §3.2]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]], [[§47 Commutators#^prop-47-9|§47.9]]

> [!theorem] Theorem §54.8: Groups of Order $p^2$
> Let $p$ be prime and $|G| = p^2$. Then $G \cong \mathbb{Z}/p^2\mathbb{Z}$ or $G \cong \mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z}$.
>
> *Source: PS 6.3*
>
> *Pinter: Chapter 15, Exercise G6*

^thm-54-8

> [!proof]+ Proof
> *Idea:* Take a central $z \neq e$; either $G$ is cyclic or $G \cong \langle z \rangle \times \langle g \rangle$.
>
> Throughout: if $h \in G$ has finite order $c$, then $|\langle h \rangle| = c$ and $h^N = e$ iff $c \mid N$ (Proposition [[§17 Cyclic Groups#^prop-17-4|§17.4]]); and *every $h \neq e$ in $G$ has order $p$ or $p^2$*, since $|\langle h \rangle|$ divides $p^2$ (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]) and is not $1$.
>
> By Theorem [[§35 The Center#^thm-35-2|§35.2]] (PS 3.5) there is $z \neq e$ with $zg = gz$ for all $g \in G$.
>
> *(1) If $z$ has order $p^2$.* Then $\langle z \rangle \subseteq G$ both have $p^2$ elements, so $G = \langle z \rangle \cong \mathbb{Z}/p^2\mathbb{Z}$ (Proposition [[§17 Cyclic Groups#^prop-17-4|§17.4]](3)). From now on $z$ has order $p$.
>
> *(2) $\langle z \rangle \trianglelefteq G$ and $G/\langle z \rangle \cong \mathbb{Z}/p\mathbb{Z}$.* By induction on $k \geq 0$, $gz^k = z^kg$ for every $g \in G$: $gz^k = (gz^{k-1})z = z^{k-1}gz = z^{k-1}zg = z^kg$. So $g h g^{-1} = h$ for all $h \in \langle z \rangle = \{e, z, \ldots, z^{p-1}\}$, and $\langle z \rangle$ is normal (Definition [[§38 Normal Subgroups#^def-38-1|§38.1]]); the quotient $G/\langle z \rangle$ is a group (Definition [[§40 Quotient Groups#^def-40-1|§40.1]]) of order $[G : \langle z \rangle] = p^2/p = p$ (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]), hence $\cong \mathbb{Z}/p\mathbb{Z}$ (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-7|§29.7]], PS 2.5).
>
> *(3) A generator.* Let $\bar g$ generate $G/\langle z \rangle$ and let $g \in G$ with $g\langle z \rangle = \bar g$. As $\bar g$ generates a group of order $p$, it has order $p$, so $g^p\langle z \rangle = \bar g^{\,p} = \langle z \rangle$ and $g^p \in \langle z \rangle$: $g^p = z^m$, and writing $m = qp + a$ with $0 \leq a < p$, $g^p = (z^p)^q z^a = z^a$. Also $g \neq e$, since $\bar g \neq \langle z \rangle$ (the quotient has $p \geq 2$ elements).
>
> *(4) If $a \neq 0$.* Then $p \nmid a$, so $g^p = z^a \neq e$; $g$ has order $p$ or $p^2$, and not $p$, so order $p^2$, and $G = \langle g \rangle \cong \mathbb{Z}/p^2\mathbb{Z}$ as in (1).
>
> *(5) If $a = 0$.* Then $g^p = e$, so $g$ has order $p$ and $\langle g \rangle \cong \mathbb{Z}/p\mathbb{Z} \cong \langle z \rangle$. The subgroup $\langle z \rangle \cap \langle g \rangle$ of $\langle g \rangle$ has order $1$ or $p$ (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]); order $p$ would give $\langle g \rangle \subseteq \langle z \rangle$, so $g \in \langle z \rangle$ and $\bar g = \langle z \rangle$, which is false. So $\langle z \rangle \cap \langle g \rangle = \{e\}$. Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-7|§54.7]] with $H = \langle z \rangle$ (central) and $L = \langle g \rangle$, $|H|\,|L| = p \cdot p = |G|$, gives
>
> $$
> G \cong \langle z \rangle \times \langle g \rangle \cong \mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z} .
> $$

^pf-54-8

*Uses:* [[§17 Cyclic Groups#^prop-17-4|§17.4]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§35 The Center#^thm-35-2|§35.2]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§40 Quotient Groups#^def-40-1|Def. §40.1]], [[§29 The Index and Lagrange's Theorem#^thm-29-7|§29.7]], [[§54 p-Groups and Sylow Subgroups#^lem-54-7|§54.7]]

> [!theorem] Corollary §54.9: Groups of Order $p^2$ Are Abelian
> Every group of order $p^2$, $p$ prime, is [[§1 The Definition of a Group#^def-1-2|abelian]].
>
> *Source: PS 6.3*
>
> *Pinter: Chapter 15, Exercise G5*

^cor-54-9

> [!proof]+ Proof
> By Theorem [[§54 p-Groups and Sylow Subgroups#^thm-54-8|§54.8]], $G$ is isomorphic to $\mathbb{Z}/p^2\mathbb{Z}$ or to $\mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/p\mathbb{Z}$, both abelian (the product componentwise, Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]); and a group isomorphic to an abelian group is abelian, since $\varphi(ab) = \varphi(a)\varphi(b) = \varphi(b)\varphi(a) = \varphi(ba)$ and $\varphi$ is injective.

^pf-54-9

*Uses:* [[§54 p-Groups and Sylow Subgroups#^thm-54-8|§54.8]], [[§3 Basic Examples of Groups#^def-3-2|Def. §3.2]]

> [!remark] Remark: Groups of Order $p^k$
> One can continue classifying groups of order $p^k$ in this way for any particular $k$, although the number of cases grows rapidly; the classification of groups of order $p^3$ is still within reach of undergraduate methods. The largest exponent fully classified for all primes $p$ at once is $k = 7$ (O'Brien and Vaughan-Lee, “The groups with order $p^7$ for odd prime $p$”, *Journal of Algebra*, 2005), with partial progress on $k = 8$ and $9$ published as recently as 2026.
>
> *Source: PS 6, stated, not proved*

^rem-54-2

*$GL_n$ elsewhere:* ← [[§53 S₃, S₄, Aₙ and GLₙ#GLₙ, SLₙ and O(n)|the recap earlier in this chapter]] · next: the First Sylow Theorem, proved inside $GL_n(\mathbb{F}_p)$, and the flags of $\mathbb{F}_p^n$ ([[§55 The Sylow Theorems|§55]]) · [[Matrix groups GLₙ, SLₙ and O(n)|all appearances]]
