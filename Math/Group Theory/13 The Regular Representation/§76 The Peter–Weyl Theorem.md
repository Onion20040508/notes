---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 76
tags: [group-theory, math493]
---
← [[§75 The Regular Representation and Its Decomposition]] · ↑ [[· 13 The Regular Representation]] · [[§77 Characters Separate Conjugacy Classes]] →

*Source: Worksheet 19 (Mon Nov 30), from a photo of the printed sheet; WS 19.5–19.6 were not reached and continue in the lecture of Wed Dec 2.*

Throughout this section the field is $\mathbb{C}$, $G$ is a finite group, and $S_1, \ldots, S_r$ are its simple representations, each isomorphism class listed once. To make more progress, Worksheet 19 regards $\mathbb{C}G$ as a representation of $G \times G$, not only of $G$.

> [!theorem] Lemma §76.1: $G \times G$ Acts on $G$ by Multiplication on Both Sides
> Let $G$ be a group. The rule
>
> $$
> (h_1, h_2) \star g = h_1\,g\,h_2^{-1}
> $$
>
> is an action (Definition [[§25 Actions#^def-25-1|§25.1]]) of the direct product $G \times G$ (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]) on the set $G$.
>
> *Source: WS 19*

^lem-76-1

> [!proof]+ Proof
> *(The check is not on the worksheet; filled in.)* The identity of $G \times G$ is $(e, e)$, and $(e, e) \star g = e\,g\,e^{-1} = g$. For $(h_1, h_2), (k_1, k_2) \in G \times G$,
>
> $$
> (h_1, h_2) \star \big((k_1, k_2) \star g\big) = h_1k_1\,g\,k_2^{-1}h_2^{-1} = (h_1k_1)\,g\,(h_2k_2)^{-1} = \big((h_1, h_2)(k_1, k_2)\big) \star g,
> $$
>
> since $(h_2k_2)^{-1} = k_2^{-1}h_2^{-1}$ and the product in $G \times G$ is taken componentwise.

^pf-76-1

> [!definition] Definition §76.1: $\mathbb{C}G$ as a Representation of $G \times G$
> Let $G$ be a finite group. The permutation representation (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]) of the action of Lemma [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]] is again written $\mathbb{C}G$:
>
> $$
> (h_1, h_2) \star \sum_{g \in G} a_g e_g = \sum_{g \in G} a_g e_{h_1gh_2^{-1}}.
> $$
>
> *Source: WS 19*

^def-76-1

The elements $(h, e)$ act by $e_g \mapsto e_{hg}$, so on $G \times \{e\}$ this is the regular representation of Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]].

> [!definition] Definition §76.2: The Map $\phi_V$
> Let $V$ be a representation of a finite group $G$ over $\mathbb{C}$. The linear map $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$ is
>
> $$
> \phi_V\Big(\sum_{g \in G} a_g e_g\Big) = \sum_{g \in G} a_g\,\rho_V(g).
> $$
>
> *Source: WS 19*

^def-76-2

Worksheet 19 lets $G \times G$ act on $\operatorname{Hom}(V, V)$ by

$$
(h_1, h_2) \ast \alpha = \rho_V(h_1) \circ \alpha \circ \rho_V(h_2)^{-1}.
$$

**Transcription note (WS 19.5).** The worksheet “recalls” this action from Problem 10.3. There (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-3|§70.3]], with $W = V$ and $H = G$) the first factor acts on the source and the second on the target, $(g, h) \ast \alpha = \rho_V(h) \circ \alpha \circ \rho_V(g^{-1})$. So the worksheet's $(h_1, h_2)$ is $(h_2, h_1)$ there. Exchanging the two factors is an isomorphism $G \times G \to G \times G$, so $\operatorname{Hom}(V, V)$ with the worksheet's rule is again a representation of $G \times G$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-13|§70.13]]).

> [!definition] Definition §76.3: The Peter–Weyl Map
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. The **Peter–Weyl map** is
>
> $$
> \mathrm{PW}: \mathbb{C}G \to \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i), \qquad \mathrm{PW}(x) = \big(\phi_{S_1}(x), \phi_{S_2}(x), \ldots, \phi_{S_r}(x)\big),
> $$
>
> with $\phi_{S_i}$ as in Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]. The target is the external direct sum (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]) of the representations $\operatorname{Hom}(S_i, S_i)$ of $G \times G$. The name is the worksheet's; it is not a standard one.
>
> *Source: WS 19*

^def-76-3

> [!theorem] Theorem §76.2: The Peter–Weyl Theorem for Finite Groups
> Let $G$ be a finite group. The Peter–Weyl map $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]) is an isomorphism of representations of $G \times G$.
>
> *Source: WS 19*

^thm-76-2

> [!proof]- Proof
> *[To be proved.]*

^pf-76-2

The worksheet's plan. Both sides have dimension $|G|$, by WS 19.4 (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-4|§75.4]]). A linear map between spaces of the same finite dimension is bijective as soon as it is injective ([[§10 Invertibility and Isomorphisms#^ladr-3-65|Axler 3.65]]). So it is enough to show that $\mathrm{PW}$ is a homomorphism of representations of $G \times G$ (WS 19.5) and that it is injective (WS 19.6). The worksheet refers to the homework for a direct proof of surjectivity.

> [!theorem] Proposition §76.3: $\phi_V$ and the Peter–Weyl Map Commute with $G \times G$
> Let $G$ be a finite group.
>
> 1. For every representation $V$ of $G$ over $\mathbb{C}$, $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$ is a homomorphism of representations of $G \times G$ (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]).
> 2. $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ is a homomorphism of representations of $G \times G$.
>
> *Source: WS 19.5*

^prop-76-3

> [!proof]- Proof
> *[To be proved.]*

^pf-76-3

> [!theorem] Proposition §76.4: The Peter–Weyl Map Is Injective
> Let $G$ be a finite group and $x = \sum_g a_ge_g \in \mathbb{C}G$ with $\mathrm{PW}(x) = 0$.
>
> 1. $\phi_V(x) = 0$ for every finite-dimensional complex representation $V$ of $G$.
> 2. $x = 0$.
>
> *Source: WS 19.6*

^prop-76-4

> [!proof]- Proof
> *[To be proved.]*

^pf-76-4

The worksheet's hints: for (1), break $V$ into simple components; for (2), apply (1) to $V = \mathbb{C}G$.
