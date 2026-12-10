---
type: section
subject: "[[Group Theory]]"
chapter: 8
section: 38
tags: [group-theory, math493]
---
← [[§37 Multiplying Cosets]] · ↑ [[· 8 Normal Subgroups and Quotient Groups]] · [[§39 Sources of Normal Subgroups]] →

*Stage: quotients — A subgroup $H$ is normal when $gHg^{-1} \subseteq H$ for all $g$. Five equivalent forms are proved, among them that left and right cosets agree and that cosets multiply as sets; a subgroup of order $2$ in $S_3$ is not normal.*

*Reference: Pinter Ch. 14, Exs. D–E.*

> [!definition] Definition §38.1: Normal Subgroup
> A subgroup $H$ of $G$ is a **normal subgroup** if $gHg^{-1} \subseteq H$ for all $g \in G$, i.e. $ghg^{-1} \in H$ for all $g \in G$ and $h \in H$. This is commonly written $H \trianglelefteq G$.
>
> *Source: Lecture · WS 6*
>
> *Pinter: Chapter 14*

^def-38-1

> [!remark]- Connections
> - 590 counterpart: [[§27 Free Groups and Presentations#^def-27-7|Normal Subgroup (590 §27.7)]].

> [!theorem] Proposition §38.1: First Examples of Normal Subgroups
> 1. Every subgroup of an abelian group is normal.
> 2. In any group $G$, the subgroups $\{e\}$ and $G$ are normal.
>
> *Source: Lecture*
>
> *Pinter: Chapter 14, Exercise D2 (part 1)*

^prop-38-1

> [!proof]+ Proof
> (1) If $G$ is abelian, $ghg^{-1} = hgg^{-1} = h \in H$. (2) $geg^{-1} = e$, and $gxg^{-1} \in G$ for all $x$ by closure.

^pf-38-1

*Uses:* [[§38 Normal Subgroups#^def-38-1|Def. §38.1]]

> [!remark] Remark: Where to Look for Non-Normal Subgroups
> To find a subgroup that is *not* normal one must therefore look in a non-abelian group, and at a proper nontrivial subgroup.
>
> *Source: Lecture 9*

^rem-38-1

> [!theorem] Proposition §38.2: Characterizations of Normality
> For a subgroup $H$ of a group $G$, the following are equivalent:
> 1. $H$ is a normal subgroup of $G$, i.e. $gHg^{-1} \subseteq H$ for all $g \in G$;
> 2. $gHg^{-1} = H$ for all $g \in G$;
> 3. $gH = Hg$ for all $g \in G$;
> 4. the set of [[§28 Left and Right Cosets#^def-28-2|left cosets]] of $H$ equals the set of right cosets of $H$.
>
> *Source: Lecture*
>
> *Pinter: Chapter 14, Exercises D5 and I3 (parts 1–3)*

^prop-38-2

> [!proof]+ Proof
> *Idea:* Apply (1) to $g^{-1}$ for equality; multiply set equalities by $g^{\pm 1}$; cosets partition $G$.
>
> **(2) $\Rightarrow$ (1)** is clear.
>
> **(1) $\Rightarrow$ (2).** Fix $g$. By (1), $gHg^{-1} \subseteq H$; we show $H \subseteq gHg^{-1}$. Let $h \in H$. Applying (1) with $g^{-1}$ in place of $g$ gives $h' := g^{-1}hg = g^{-1}h(g^{-1})^{-1} \in H$, and then $h = gh'g^{-1} \in gHg^{-1}$.
>
> **(2) $\Rightarrow$ (3)** follows by multiplying the equality $gHg^{-1} = H$ on the right by $g$: $gH = Hg$.
>
> **(3) $\Rightarrow$ (2)** follows by multiplying the equality $gH = Hg$ on the right by $g^{-1}$: $gHg^{-1} = H$.
>
> **(3) $\Rightarrow$ (4)** is clear: every left coset $gH$ equals the right coset $Hg$, and conversely.
>
> **(4) $\Rightarrow$ (3).** Let $g \in G$. By (4), the left coset $gH$ is also a right coset, and it contains $g$. The right cosets partition $G$ ([[§28 Left and Right Cosets#^prop-28-3|§28.3]]), and the one containing $g$ is $Hg$; hence $gH = Hg$.
>
> **(1) $\Rightarrow$ (3) directly (Lecture 11).** Write $N := H$, and let $g \in G$ and $n \in N$. Then $gn = (gng^{-1})g \in Ng$, because $gng^{-1} \in N$; so $gN \subseteq Ng$. Similarly $ng = g(g^{-1}ng) \in gN$, because $g^{-1}ng = g^{-1}n(g^{-1})^{-1} \in N$; so $Ng \subseteq gN$.

^pf-38-2

*Uses:* [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]]

> [!remark]- Connections
> - Worksheet form: [[§38 Normal Subgroups#^thm-38-4|Five Characterizations of Normality]] (WS 6.1).

> [!remark] Remark: Multiplying Sets
> Here $gH$, $Hg$, $gHg^{-1}$ are subsets of $G$, and “multiplying an equality of subsets by $g$” means applying the bijection $x \mapsto xg$ of $G$ to both sides; this is legitimate for equalities of sets, and preserves inclusions as well.
>
> *Source: Lecture 9 · attribution uncertain*

^rem-38-2

> [!theorem] Proposition §38.3: Coset Multiplication Modulo a Normal Subgroup, by Products of Sets
> Let $N \trianglelefteq G$. If $g_1N = g_1'N$ and $g_2N = g_2'N$, then $g_1g_2N = g_1'g_2'N$. (This is the direction ($\Leftarrow$) of Proposition [[§37 Multiplying Cosets#^prop-37-1|§37.1]], proved here a second way.)
>
> *Source: Lecture 11*
>
> *Pinter: Chapter 15, Theorem 2*

^prop-38-3

> [!proof]+ Proof
> *Idea:* Slide $N$ past $g_2'$ using $g_2'N = Ng_2'$, exchange $g_1$ for $g_1'$, and slide back.
>
> Using products of subsets and $g_2'N = Ng_2'$ for normal $N$ (Characterizations of Normality, Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]](3)):
>
> $$
> g_1g_2N = g_1g_2'N = g_1Ng_2' = g_1'Ng_2' = g_1'g_2'N.
> $$
>
> The first equality is $g_2N = g_2'N$ multiplied on the left by $g_1$; the second is $g_2'N = Ng_2'$ multiplied on the left by $g_1$; the third is $g_1N = g_1'N$ multiplied on the right by $g_2'$; the fourth is $Ng_2' = g_2'N$ multiplied on the left by $g_1'$ (each multiplication applies a bijection of $G$ to both sides, Remark [[§38 Normal Subgroups#^rem-38-2|remark]]).

^pf-38-3

*Uses:* [[§38 Normal Subgroups#^prop-38-2|§38.2]], [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets]]

> [!theorem] Theorem §38.4: Five Characterizations of Normality
> Let $G$ be a group and $N$ a subgroup. The following are equivalent:
> 1. for all $g \in G$, $gNg^{-1} = N$;
> 2. $N$ is a union of (some of the) conjugacy classes of $G$;
> 3. all elements of $G/N$ have the same [[§26 Stabilizers and Fixed Points#^def-26-1|stabilizer]], for the left action of $G$ on $G/N$;
> 4. every left coset of $N$ in $G$ is also a right coset;
> 5. if $g_1N = g_1'N$ and $g_2N = g_2'N$, then $g_1g_2N = g_1'g_2'N$.
>
> A subgroup satisfying these conditions is a normal subgroup, $N \trianglelefteq G$.
>
> *Source: WS 6.1*

^thm-38-4

> [!proof]+ Proof
> *Idea:* Compare each condition with (1) via conjugacy classes, $\operatorname{Stab}(gN) = gNg^{-1}$, cosets, and well-definedness.
>
> *(Not from lecture; filled in.)* We show that each of (2), (3), (4), (5) is equivalent to (1). Throughout, recall that for a subgroup $N$ the inclusion “$gNg^{-1} \subseteq N$ for all $g \in G$” (Definition [[§38 Normal Subgroups#^def-38-1|§38.1]]) is equivalent to the equality (1), by Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]], (1) $\Leftrightarrow$ (2).
>
> **(1) $\Rightarrow$ (2).** Let $n \in N$. Then $n = ene^{-1} \in \operatorname{Conj}(n)$ (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]), and for every $h \in G$ we have $hnh^{-1} \in hNh^{-1} = N$ by (1); so $\operatorname{Conj}(n) \subseteq N$. Hence
>
> $$ N = \bigcup_{n \in N} \{n\} \subseteq \bigcup_{n \in N} \operatorname{Conj}(n) \subseteq N, $$
>
> so $N = \bigcup_{n \in N} \operatorname{Conj}(n)$ is a union of conjugacy classes of $G$.
>
> **(2) $\Rightarrow$ (1).** Write $N = \bigcup_{i \in I} \operatorname{Conj}(x_i)$. Let $g \in G$ and $n \in N$. Then $n \in \operatorname{Conj}(x_i)$ for some $i \in I$, i.e. $n = hx_ih^{-1}$ for some $h \in G$, and, using $(gh)^{-1} = h^{-1}g^{-1}$ (Proposition [[§2 First Consequences of the Axioms#^prop-2-4|§2.4]]),
>
> $$ gng^{-1} = g\,(hx_ih^{-1})\,g^{-1} = (gh)\,x_i\,(gh)^{-1} \in \operatorname{Conj}(x_i) \subseteq N. $$
>
> So $gNg^{-1} \subseteq N$ for every $g \in G$, and (1) follows by Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]], (1) $\Rightarrow$ (2).
>
> **(1) $\Rightarrow$ (3).** By Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]](3), for every element $g'N$ of $G/N$,
>
> $$ \operatorname{Stab}(g'N) = g'N(g')^{-1} = N, $$
>
> the second equality by (1). So every element of $G/N$ has the same stabilizer, namely $N$.
>
> **(3) $\Rightarrow$ (1).** By (3), every element of $G/N$ has the same stabilizer as $eN$, and $\operatorname{Stab}(eN) = N$ by Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]](2). For $g \in G$, Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]](3) then gives
>
> $$ gNg^{-1} = \operatorname{Stab}(gN) = \operatorname{Stab}(eN) = N. $$
>
> **(1) $\Rightarrow$ (4).** Let $gN$ be a left coset. Multiplying the equality $gNg^{-1} = N$ of (1) on the right by $g$ (Remark [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]]) gives $gN = Ng$; so $gN$ is the right coset $Ng$.
>
> **(4) $\Rightarrow$ (1).** Let $g \in G$. By (4), $gN = Nx$ for some $x \in G$. Now $g = ge \in gN = Nx$, and also $g = eg \in Ng$. The right cosets are the equivalence classes of $\equiv_r \pmod N$ (Proposition [[§28 Left and Right Cosets#^prop-28-3|§28.3]](2)), and two equivalence classes with a common element are equal (Proposition [[§24 Equivalence Relations and Partitions#^prop-24-1|§24.1]]); so $Nx = Ng$. Hence $gN = Ng$, and multiplying on the right by $g^{-1}$ (Remark [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]]) gives $gNg^{-1} = N$.
>
> **(1) $\Leftrightarrow$ (5).** Condition (5) says precisely that the rule $(g_1N)(g_2N) := (g_1g_2)N$ is a well-defined operation on $G/N$, i.e. that the result does not depend on the representatives $g_1, g_2$ chosen. By Proposition [[§37 Multiplying Cosets#^prop-37-1|§37.1]], this holds if and only if $gNg^{-1} \subseteq N$ for all $g \in G$, which is equivalent to (1) by Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]], (1) $\Leftrightarrow$ (2).
>
> Finally, since (1) is equivalent to “$gNg^{-1} \subseteq N$ for all $g \in G$”, which is Definition [[§38 Normal Subgroups#^def-38-1|§38.1]], the subgroups satisfying (1)–(5) are exactly the normal subgroups of $G$.

^pf-38-4

*Uses:* [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§38 Normal Subgroups#^prop-38-2|§38.2]], [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§2 First Consequences of the Axioms#^prop-2-4|§2.4]], [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§24 Equivalence Relations and Partitions#^prop-24-1|§24.1]], [[§37 Multiplying Cosets#^prop-37-1|§37.1]]

> [!proof]+ Second proof (self-contained, via the cycle (1) ⇒ (4) ⇒ (5) ⇒ (1); WS 6.1)
> *Idea:* Lemma (L) turns inclusions into equalities; then prove the cycle (1) $\Rightarrow$ (4) $\Rightarrow$ (5) $\Rightarrow$ (1).
>
> *(Not from lecture; from the student's worksheet solutions.)* We use one lemma.
>
> **(L)** *If $gNg^{-1} \subseteq N$ for all $g \in G$, then $gNg^{-1} = N$ for all $g \in G$.* Indeed, applying the hypothesis to $g^{-1}$ gives $g^{-1}Ng \subseteq N$, hence $N = g(g^{-1}Ng)g^{-1} \subseteq gNg^{-1}$.
>
> **(1) $\Rightarrow$ (2).** Let $n \in N$. For every $h \in G$, $hnh^{-1} \in hNh^{-1} = N$, so $\operatorname{Conj}(n) \subseteq N$ (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]). Since $n \in \operatorname{Conj}(n)$, we get $N = \bigcup_{n \in N} \operatorname{Conj}(n)$, a union of conjugacy classes.
>
> **(2) $\Rightarrow$ (1).** The conjugacy classes are the orbits of the conjugation action (Proposition [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]]), so distinct classes are disjoint (Proposition [[§27 Orbits#^prop-27-1|§27.1]]). Let $g \in G$ and $n \in N$. By (2), $n$ lies in some class $C \subseteq N$; since $n \in C \cap \operatorname{Conj}(n)$, we have $C = \operatorname{Conj}(n)$. Thus $gng^{-1} \in \operatorname{Conj}(n) \subseteq N$. Hence $gNg^{-1} \subseteq N$ for all $g$, and (1) follows from (L).
>
> **(1) $\Leftrightarrow$ (3).** By Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]](3), $\operatorname{Stab}(gN) = gNg^{-1}$ for every $g \in G$; in particular $\operatorname{Stab}(eN) = N$. If (1) holds, every $\operatorname{Stab}(gN) = gNg^{-1} = N$, so all stabilizers coincide. Conversely, if all stabilizers coincide, then $gNg^{-1} = \operatorname{Stab}(gN) = \operatorname{Stab}(eN) = N$ for every $g$.
>
> **(1) $\Rightarrow$ (4).** Let $g \in G$. By (1) applied to $g^{-1}$, $g^{-1}Ng = N$, so
>
> $$ gN = g(g^{-1}Ng) = Ng. $$
>
> **(4) $\Rightarrow$ (5).** First, $gN = Ng$ for every $g \in G$. By (4), $gN = Nh$ for some $h \in G$. Then $g = ge \in gN = Nh$, say $g = n_0h$ with $n_0 \in N$, so $h = n_0^{-1}g$ and
>
> $$ Nh = \{nn_0^{-1}g : n \in N\} = Ng, $$
>
> since $n \mapsto nn_0^{-1}$ is a bijection $N \to N$. Hence $gN = Ng$. Now let $g_1N = g_1'N$ and $g_2N = g_2'N$. Then (Remark [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]])
>
> $$ g_1g_2N = g_1(Ng_2) = (g_1N)g_2 = (g_1'N)g_2 = g_1'(Ng_2) = g_1'(g_2N) = g_1'(g_2'N) = g_1'g_2'N. $$
>
> **(5) $\Rightarrow$ (1).** Let $g \in G$ and $n \in N$. Since $n \in N$, $nN = N = eN$. Applying (5) with $g_1 = n$, $g_1' = e$ and $g_2 = g_2' = g^{-1}$ gives
>
> $$ ng^{-1}N = g^{-1}N. $$
>
> By the coset criterion (Proposition [[§28 Left and Right Cosets#^prop-28-3|§28.3]](1)), $(g^{-1})^{-1}(ng^{-1}) = gng^{-1} \in N$. Hence $gNg^{-1} \subseteq N$ for all $g$, and (1) follows from (L).
>
> By (L), (1) is equivalent to “$gNg^{-1} \subseteq N$ for all $g \in G$”, which is Definition [[§38 Normal Subgroups#^def-38-1|§38.1]]; so the subgroups satisfying (1)–(5) are exactly the normal subgroups of $G$.

^pf-38-4-2

*Uses:* [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]], [[§27 Orbits#^prop-27-1|§27.1]], [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§38 Normal Subgroups#^rem-38-2|Multiplying Sets (§38)]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]]

> [!remark]- Connections
> - Lecture form: [[§38 Normal Subgroups#^prop-38-2|Characterizations of Normality]].

> [!remark] Remark: Relation to the Lecture
> Three of the five conditions have already appeared: (1) is characterization (2) of [[§38 Normal Subgroups#^prop-38-2|Characterizations of Normality]] (lecture), (4) is its characterization (4), and (5) is the well-definedness of coset multiplication ([[§37 Multiplying Cosets#^prop-37-1|§37.1]]). Condition (2) is restated in [[§39 Sources of Normal Subgroups|§39]] as [[§39 Sources of Normal Subgroups#^prop-39-7|Normal Subgroups Are Unions of Conjugacy Classes]]. Condition (3) is new: it phrases normality through the action of $G$ on $G/N$ from Worksheet 5 ([[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]]).
>
> *Source: WS 6.1 · attribution uncertain*

^rem-38-3

> [!example] Example §38.1: A Non-Normal Subgroup of $S_3$
> Let $G = S_3$ and $H = \{e, (1\,2)\}$. As computed in [[§28 Left and Right Cosets#^ex-28-2|Ex. §28.2]],
>
> $$ (1\,3)H = \{(1\,3),\ (1\,2\,3)\} \neq \{(1\,3),\ (1\,3\,2)\} = H(1\,3), $$
>
> so by Characterizations of Normality (Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]](3)) ([[§38 Normal Subgroups#^prop-38-2|§38.2]]), $H$ is not normal. Directly: $(1\,3)(1\,2)(1\,3)^{-1} = (3\,2) \notin H$ ([[§12 Multiplying and Conjugating Cycles#^prop-12-1|conjugation relabels the cycle]]).
>
> The subgroup $\langle(1\,2\,3)\rangle$ would have been a poor choice for a non-normal example: it has index $2$, and index-$2$ subgroups are always normal ([[§39 Sources of Normal Subgroups#^prop-39-1|below]]). The same computation works with any of the three transposition subgroups.
>
> *Source: Lecture · WS 6.2(1)*

^ex-38-1
