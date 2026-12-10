---
type: section
subject: "[[Group Theory]]"
chapter: 6
section: 31
tags: [group-theory, math493]
---
← [[§30 Orbit–Stabilizer]] · ↑ [[· 6 Group Actions, Cosets, and Lagrange's Theorem]] · [[§32 Linear Groups, the Cube, S₃ and A₄]] →

*Stage: actions — $G$ acts transitively on the left cosets $G/H$ by left multiplication, and $H$ is the stabilizer of $eH$; so every subgroup is a point stabilizer of some transitive action.*

*Reference: Pinter Ch. 16, Ex. G.*

*Source: Worksheet 5.*

> [!theorem] Proposition §31.1: The Action of $G$ on $G/H$
> Let $G$ be a group and $H$ a subgroup, and let $G/H$ be the set of left cosets of $H$.
> 1. The rule $g \star (g'H) := (gg')H$ is a well-defined action of $G$ on $G/H$.
> 2. This action has a single orbit (it is transitive), and $\operatorname{Stab}(eH) = H$.
> 3. For $g' \in G$, $\operatorname{Stab}(g'H) = g'Hg'^{-1}$.
>
> Thus for every subgroup $H$ there is a set with a transitive $G$-action containing a point whose stabilizer is $H$.
>
> *Source: WS 5.4*
>
> *Pinter: Chapter 16, Exercises G1–G2 (part 1)*

^prop-31-1

> [!proof]+ Proof
> *Idea:* Left multiplication on cosets is well defined; $g''(g')^{-1}$ carries $g'H$ to $g''H$.
>
> **(1)** *Well defined:* the rule uses a representative $g'$ of the coset $g'H$, so suppose $g'H = g''H$, i.e. $(g')^{-1}g'' \in H$. Then
>
> $$
> (gg')^{-1}(gg'') = (g')^{-1}g^{-1}gg'' = (g')^{-1}g'' \in H,
> $$
>
> so $(gg')H = (gg'')H$. *Axioms:* $e \star (g'H) = (eg')H = g'H$, and
>
> $$
> (g_1g_2) \star (g'H) = (g_1g_2g')H = g_1 \star \big((g_2g')H\big) = g_1 \star \big(g_2 \star (g'H)\big).
> $$
>
> **(2)** *Transitive:* given cosets $g'H$ and $g''H$, the element $g = g''(g')^{-1}$ satisfies
>
> $$
> g \star (g'H) = \big(g''(g')^{-1}g'\big)H = g''H;
> $$
>
> so any coset can be moved to any other, and $G/H$ is a single orbit. *Stabilizer of $eH$:* $g \star (eH) = gH$, so $g \in \operatorname{Stab}(eH)$ iff $gH = H$ iff $g \in H$ ([[§28 Left and Right Cosets#^prop-28-3|§28.3]]). Hence $\operatorname{Stab}(eH) = H$.
>
> **(3)** Since $g'H = g' \star (eH)$, the [[§26 Stabilizers and Fixed Points#^cor-26-3|corollary on stabilizers along an orbit]] gives
>
> $$
> \operatorname{Stab}(g'H) = g' \operatorname{Stab}(eH) (g')^{-1} = g'H(g')^{-1}.
> $$

^pf-31-1

*Uses:* [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§25 Actions#^def-25-1|Def. §25.1]], [[§27 Orbits#^def-27-1|Def. §27.1]], [[§27 Orbits#^def-27-3|Def. §27.3]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]], [[§26 Stabilizers and Fixed Points#^cor-26-3|§26.3]]

![[m493-29-1.svg]]
*$S_3$ acting on $S_3/H$ for $H = \{e, (1\,2)\}$: the three points are the three left cosets. Single elements carry $eH$ to each other coset, and $(1\,2\,3) = (2\,3)(1\,3)^{-1}$ carries $(1\,3)H$ to $(2\,3)H$, as in the proof of transitivity. The stabilizers (red) are the conjugates $g'H(g')^{-1}$, one for each point.*

> [!remark]- Connections
> - The homomorphism $G \to S_{G/H}$ of this action produces a normal subgroup inside $H$: [[§39 Sources of Normal Subgroups#^thm-39-5|A Normal Subgroup Inside a Subgroup of Finite Index, §39.5]], whose kernel is [[§39 Sources of Normal Subgroups#^prop-39-6|The Normal Core, §39.6]].
> - With topologies this is the model [[§14 Homogeneous Spaces#^def-14-2|homogeneous space]] (591 Def. §14.2): G/H with the quotient topology, [[§15 The Topology of G∕H and Real Grassmannians#^def-15-1|591 Def. §15.1]], and every homogeneous space is of this form, [[§15 The Topology of G∕H and Real Grassmannians#^thm-15-3|591 Thm. §15.3]].
