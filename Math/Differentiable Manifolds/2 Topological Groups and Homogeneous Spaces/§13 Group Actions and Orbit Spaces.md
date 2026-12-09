---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 2
section: 13
tags: [differentiable-manifolds, math591]
---
← [[§12 The Classical Groups Are Topological Manifolds]] · ↑ [[· 2 Topological Groups and Homogeneous Spaces]] · [[§14 Homogeneous Spaces]] →

*Thread: quotients — Orbit spaces generalize the quotients of [[§4 Quotient Spaces and Open Maps|§4]]–[[§6 Open Quotients|§6]] — $\mathbb{CP}^n = S^{2n+1}/\mathrm{U}(1)$ — and the Hausdorff question returns (Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]]).*

*Reference: Lee Ch. 21 (“Quotient Manifolds”), the sections on group actions and quotients by group actions.*

> [!remark] Remark: Why This Section
> This returns to the quotient thread of [[§4 Quotient Spaces and Open Maps|§4]]–[[§6 Open Quotients|§6]]: a great many interesting manifolds are quotients, and among those, most are *orbit spaces* of group actions. [[§6 Open Quotients|§6]] gave a criterion (Theorem [[§6 Open Quotients#^thm-6-1|§6.1]]) for a quotient by an *open* relation to be Hausdorff. The main result here is that orbit relations of continuous actions are *always* open, so the criterion applies to every orbit space — one of its main uses — and the payoff is a clean sufficient condition (Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]]) for an orbit space to be Hausdorff.

^rem-13-1

## Actions and Orbits

> [!definition] Definition §13.1: Group Action
> Let $G$ be a group and $X$ a set. A (left) **action** of $G$ on $X$ is a map
>
> $$
> G \times X \to X, \qquad (g, x) \mapsto g \cdot x,
> $$
>
> such that
> 1. $e \cdot x = x$ for all $x \in X$, where $e \in G$ is the identity; and
> 2. $g \cdot (h \cdot x) = (gh) \cdot x$ for all $g, h \in G$ and $x \in X$, where $gh$ is the product in $G$.
>
> *Lee: Ch. 7, Group Actions and Equivariant Maps*

^def-13-1

> [!remark]- Connections
> - Home of the algebra of actions: [[§25 Actions#^def-25-1|493 Def. §25.1 (Action)]], [[§25 Actions#^def-25-2|493 Def. §25.2 (Right Action)]]; the permutation picture [[Actions Are Homomorphisms to S_X]].

> [!example] Example §13.1: Matrix Groups Acting on Column Vectors
> Each of the groups over $\mathbb{R}$ above ($\mathrm{GL}(n,\mathbb{R})$, $\mathrm{SL}$, $\mathrm{O}$, $\mathrm{SO}$) acts on $X = \mathbb{R}^n$, regarded as column vectors, by matrix multiplication $g \cdot x = gx$: $Ix = x$, and $g(hx) = (gh)x$ by associativity of matrix multiplication. Likewise the complex groups act on $\mathbb{C}^n$.

^ex-13-1

> [!remark]- Connections
> - In 493: [[§32 Linear Groups, the Cube, S₃ and A₄#^prop-32-1|493 §32.1 (GL₃ acting on ℝ³)]], [[§32 Linear Groups, the Cube, S₃ and A₄#^prop-32-2|493 §32.2 (O₃ acting on ℝ³)]]; the groups themselves: [[Matrix groups GLₙ, SLₙ and O(n)]].

> [!example] Example §13.2: A Subgroup Acting by Multiplication
> If $H \le G$ is a subgroup, then $H$ acts on $G$ by group multiplication, $H \times G \to G$, $(h, g) \mapsto hg$: axiom (1) is $eg = g$, axiom (2) is $h_1(h_2 g) = (h_1 h_2) g$. Note the notational clash with Definition [[§13 Group Actions and Orbit Spaces#^def-13-1|§13.1]]: here $H$ plays the role of the acting group and $G$ the role of the set.

^ex-13-2

> [!remark]- Connections
> - In 493 the orbits of this action are the right cosets: [[§28 Left and Right Cosets#^prop-28-2|493 §28.2 (Cosets Are Orbits)]]; the left-coset version is [[§14 Homogeneous Spaces#^prop-14-4|§14.4]].

> [!definition] Definition §13.2: Continuous Action
> If $G$ is a topological group and $X$ a topological space, an action is **continuous** if the map $G \times X \to X$, $(g,x) \mapsto g \cdot x$, is continuous (product topology on $G \times X$).

^def-13-2

> [!example] Example §13.3: Matrix Groups Act Continuously on Column Vectors
> The actions of Example [[§13 Group Actions and Orbit Spaces#^ex-13-1|§13.1]] are continuous (Definition [[§13 Group Actions and Orbit Spaces#^def-13-2|§13.2]]), each group carrying the topology induced from $\operatorname{Mat}(n,\mathbb{R}) = \mathbb{R}^{n^2}$. Matrix multiplication $\operatorname{Mat}(n,\mathbb{R}) \times \mathbb{R}^n \to \mathbb{R}^n$, $(g, x) \mapsto gx$, has components $(gx)_i = \sum_{j=1}^n g_{ij} x_j$, which are polynomial in the $n^2 + n$ entries of $(g, x)$; so it is continuous. For a matrix group $G \subseteq \operatorname{Mat}(n,\mathbb{R})$ the product topology on $G \times \mathbb{R}^n$ is the subspace topology from $\operatorname{Mat}(n,\mathbb{R}) \times \mathbb{R}^n$, and the action map is the restriction of matrix multiplication to this subspace, hence continuous. The complex groups acting on $\mathbb{C}^n$ are handled in the same way: the real and imaginary parts of $\sum_j g_{ij} z_j$ are polynomial in the real coordinates of $(g, z)$.

^ex-13-3

> [!example] Example §13.4: A Subgroup Acts Continuously by Multiplication
> Let $G$ be a topological group and $H \le G$ a subgroup with the subspace topology. The action $(h, g) \mapsto hg$ of Example [[§13 Group Actions and Orbit Spaces#^ex-13-2|§13.2]] is continuous: it is the restriction to the subspace $H \times G$ of $G \times G$ of the multiplication $G \times G \to G$, which is continuous because $G$ is a topological group, and the restriction of a continuous map to a subspace is continuous.

^ex-13-4

> [!remark] Remark
> For a continuous action each individual map $x \mapsto g \cdot x$ is a homeomorphism of $X$ (Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-2|§13.2]] below).

^rem-13-2

> [!definition] Definition §13.3: Orbit
> Assume $G$ acts on $X$. The **orbit** of $x \in X$ is
>
> $$
> \mathcal{O}_x = \{\, g \cdot x \mid g \in G \,\} \subseteq X,
> $$
>
> the set of everything reachable from $x$ by acting with elements of $G$.
>
> *Lee: Ch. 7, Group Actions and Equivariant Maps*

^def-13-3

> [!remark]- Connections
> - Home: [[§27 Orbits#^def-27-1|493 Def. §27.1 (Orbit)]], where the orbit is written $Gx$.

> [!remark] Remark: What an Orbit Is
> The orbit of $x$ is the set of all places $x$ can be sent by the group: everything *reachable* from $x$ by acting with some $g \in G$. Two questions determine what an orbit looks like: what does the group *preserve*, and what does it *mix*? Whatever quantity is preserved by every $g$ is constant on orbits (so the orbit lies inside a level set of it); whatever the group can mix, it mixes within that level set. For rotations of $\mathbb{R}^n$ the preserved quantity is the norm $|x|$, and rotations mix everything of a given norm; so the orbits are spheres (Example [[§13 Group Actions and Orbit Spaces#^ex-13-6|§13.6]], Example [[§13 Group Actions and Orbit Spaces#^ex-13-7|§13.7]]).

^rem-13-3

> [!definition] Definition §13.4: Orbit Relation
> For an action of a group $G$ on a set $X$, the **orbit relation** on $X$ is
>
> $$
> x \sim y \iff \text{there is } g \in G \text{ with } y = g \cdot x .
> $$
>
> *Lee: proof of Proposition 21.4, where it is also called the orbit relation*

^def-13-4

> [!theorem] Proposition §13.1: Orbits Partition $X$
> The orbit relation $\sim$ of Definition [[§13 Group Actions and Orbit Spaces#^def-13-4|§13.4]] is an equivalence relation, its equivalence classes are exactly the orbits, and consequently the orbits partition $X$.
>
> *Lee: Ch. 7, Group Actions and Equivariant Maps*

^prop-13-1

> [!proof]+ Proof
> *(Claimed in Lecture 4; filled in.)* *Reflexive:* $x = e \cdot x$. *Symmetric:* if $y = g \cdot x$ then $g^{-1} \cdot y = g^{-1} \cdot (g \cdot x) = (g^{-1} g) \cdot x = e \cdot x = x$, so $x = g^{-1} \cdot y$. *Transitive:* if $y = g \cdot x$ and $z = h \cdot y$ then $z = h \cdot (g \cdot x) = (hg) \cdot x$. The class of $x$ is $\{y \mid \exists g,\ y = g \cdot x\} = \mathcal{O}_x$ by definition. Equivalence classes of an equivalence relation partition the underlying set.

^pf-13-1

*Uses:* [[§13 Group Actions and Orbit Spaces#^def-13-1|Def. §13.1]], [[§13 Group Actions and Orbit Spaces#^def-13-3|Def. §13.3]], [[§13 Group Actions and Orbit Spaces#^def-13-4|Def. §13.4]], [[§24 Equivalence Relations and Partitions#^prop-24-1|493 §24.1]]

> [!remark]- Connections
> - Home of this result: [[§27 Orbits#^prop-27-2|493 §27.2 (The Orbit Relation)]], with a direct proof in [[§27 Orbits#^prop-27-1|493 §27.1 (Orbits Partition X)]].

> [!remark] Remark: “Reachable” Is the Equivalence Relation
> In words: *$x \sim y$ iff $y$ can be reached from $x$ by the action*, and the orbit of $x$ is its equivalence class. The point of the proof is that “reachable” is automatically symmetric and transitive *because $G$ is a group*: if $g$ takes $x$ to $y$ then $g^{-1}$ takes $y$ back to $x$, and if $g$ takes $x$ to $y$ and $h$ takes $y$ to $z$ then $hg$ takes $x$ to $z$. Nothing had to be added by hand. Contrast Example [[§4 Quotient Spaces and Open Maps#^ex-4-2|§4.2]] in [[§4 Quotient Spaces and Open Maps#Open Maps and Open Relations|§4]], where the relation on $\mathbb{R}$ had to be *generated* by the single identification $0 \sim 1$ to become an equivalence relation. So the mental sequence for any orbit space is:
> 1. the group moves points around;
> 2. two points are declared equivalent if one can be moved to the other;
> 3. the classes are the orbits, and the orbit space is the set of orbits with the quotient topology.

^rem-13-4

> [!definition] Definition §13.5: Orbit Space
> The **orbit space** of an action of $G$ on $X$ is the quotient
>
> $$
> X/G \;:=\; X/{\sim}
> $$
>
> of $X$ by the orbit relation, with the quotient topology ([[§4 Quotient Spaces and Open Maps|§4, Quotient Spaces]]). Explicitly: a point of $X/G$ is an orbit $\mathcal{O}_x \subseteq X$; the quotient map is $\pi(x) = \mathcal{O}_x$; and $W \subseteq X/G$ is open iff $\bigcup_{\mathcal{O} \in W} \mathcal{O}$ (the union in $X$ of the orbits belonging to $W$) is open in $X$.
>
> *Lee: Ch. 21, Quotients of Manifolds by Group Actions*

^def-13-5

> [!remark]- Connections
> - The underlying set is the orbit set of [[§27 Orbits#^def-27-2|493 Def. §27.2 (Orbit Space)]], written $G \backslash X$ there for a left action.
> - The topology is the quotient topology of [[§13 Quotient Topology#^def-13-3|590 Def. §13.3 (Quotient Space)]].

> [!example] Example §13.5: $\mathbb{CP}^n$ Is an Orbit Space
> The relation of [[§9 Complex Projective Space#^def-9-1|Def. §9.1]] on $S^{2n+1}$, $z \sim w \iff w = \xi z$ for some $\xi \in S^1$, is precisely the orbit relation of the action of $\mathrm{U}(1) = S^1$ on $S^{2n+1}$ by scalar multiplication, $\xi \cdot z = \xi z$: this is an action ($1z = z$ and $\xi(\eta z) = (\xi\eta)z$), the class of $z$, $\{\, \xi z \mid \xi \in S^1 \,\}$, is the orbit of $z$, and the action is continuous, being polynomial in the real coordinates. So $\mathbb{CP}^n = S^{2n+1}/\mathrm{U}(1)$ is an orbit space, and Proposition [[§9 Complex Projective Space#^prop-9-1|§9.1]] was our first Hausdorff orbit space. Which continuous actions have Hausdorff orbit spaces in general is the subject of Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]] below.
>
> *Lee: cf. Problem 1-9*

^ex-13-5

> [!remark]- Connections
> - The smooth structure on this orbit space: [[§18 Projective Spaces as Smooth Manifolds#^thm-18-2|§18.2 (The Standard Atlas Is Smooth)]].

Complex projective space through the course: the open quotient $S^{2n+1}/S^1$, Hausdorff, second countable and compact, in [[§9 Complex Projective Space|Complex Projective Space]]; the circle group $\mathrm{U}(1)$ acting there in [[§11 Topological Groups and Classical Matrix Groups#^ex-11-3|U(1) is the circle]]; an orbit space in [[§13 Group Actions and Orbit Spaces#^ex-13-5|projective space as an orbit space]]; a smooth and complex manifold through its standard atlas in [[§18 Projective Spaces as Smooth Manifolds|Projective Spaces as Smooth Manifolds]]; a homogeneous space of $\mathrm{U}(n+1)$ in [[§25 The Geometric Tangent Space#^rem-25-9|Dimension Checks through Homogeneous Spaces]]; the domain of the moment map in [[§30 The Differential in Coordinates#^rem-30-6|Remark: The Strategy]]; and the base of the Hopf fibration in [[§47 The Hopf Fibration|The Hopf Fibration]].

> [!example] Example §13.6: $\mathrm{SO}(2)$ Acting on $\mathbb{R}^2$ — the Picture
> Let $\mathrm{SO}(2,\mathbb{R})$, the rotations of the plane, act on $\mathbb{R}^2$ by matrix multiplication. A rotation preserves $|x|$, so $g \cdot x$ stays on the circle of radius $|x|$; and a rotation through the right angle takes $x$ to any prescribed point of that circle. Hence
>
> $$
> \mathcal{O}_x = \{\, y \in \mathbb{R}^2 \mid |y| = |x| \,\} \ \text{ for } x \neq 0, \qquad \mathcal{O}_0 = \{0\}.
> $$
>
> Every point of a given circle is equivalent to every other point of it, and to nothing off it. The orbit space collapses each circle to a single point, leaving one point per radius:
>
> $$
> \mathbb{R}^2/\mathrm{SO}(2) \;\cong\; [0, \infty), \qquad [x] \longmapsto |x|.
> $$

^ex-13-6

![[m591-6-1.svg]]
*The orbits of $\mathrm{SO}(2)$ on $\mathbb{R}^2$: each circle about the origin is one orbit and the origin is its own orbit; the projection $\pi$ collapses each circle to its radius, so $\mathbb{R}^2/\mathrm{SO}(2) \cong [0,\infty)$.*

![[m591-6-a2.gif|440]]

*(Not from lecture; animation added, vault only.)* Rotations moving points along their orbits: each circle about the origin is one orbit and the origin is fixed. Right, the orbit space, one point per circle, $\mathbb{R}^2/\mathrm{SO}(2) \cong [0, \infty)$.

> [!example] Example §13.7: $\mathrm{SO}(3)$ Acting on $\mathbb{R}^3$
> This is the previous example one dimension up, with spheres in place of circles. Let $\mathrm{SO}(3,\mathbb{R})$ act on $\mathbb{R}^3$ by matrix multiplication. Orthogonal matrices preserve the norm ($|gx|^2 = (gx)\cdot(gx) = x \cdot x = |x|^2$), so each orbit lies in a sphere $S_r = \{|x| = r\}$ centered at the origin. In fact:
> - $\mathcal{O}_0 = \{0\}$.
> - For $x \neq 0$, $\mathcal{O}_x = S_{|x|}$, the whole sphere of radius $|x|$: given $y$ with $|y| = |x| = r$, let $u = x/r$, $v = y/r$, extend $u$ to an orthonormal basis $(u, u_2, u_3)$ and $v$ to an orthonormal basis $(v, v_2, v_3)$ of $\mathbb{R}^3$ (Gram–Schmidt), replacing $u_3$ by $-u_3$ and $v_3$ by $-v_3$ if necessary so that both bases are positively oriented; then the matrix $g$ with $g u = v$, $g u_2 = v_2$, $g u_3 = v_3$ maps an orthonormal basis to an orthonormal basis, so $g \in \mathrm{O}(3)$, and it maps a positive basis to a positive basis, so $\det g > 0$, i.e. $g \in \mathrm{SO}(3)$; and $g x = r\, g u = r v = y$.
>
> *(Computed; not from lecture.)* Explicitly, the matrix with orthonormal columns $u, u_2, u_3$ has its transpose as inverse, so
>
> $$
> g = \begin{pmatrix} | & | & | \\ v & v_2 & v_3 \\ | & | & | \end{pmatrix}
> \begin{pmatrix} | & | & | \\ u & u_2 & u_3 \\ | & | & | \end{pmatrix}^{\mathsf T}.
> $$
>
> So the orbits are the concentric spheres together with the origin, and the orbit space is parametrized by the radius:
>
> $$
> \mathbb{R}^3/\mathrm{SO}(3) \;\cong\; [0, \infty).
> $$

^ex-13-7

> [!proof]+ Proof that $\mathbb{R}^3/\mathrm{SO}(3) \cong [0,\infty)$
> *(Not from lecture; filled in.)* Define $\rho : \mathbb{R}^3/\mathrm{SO}(3) \to [0,\infty)$ by $\rho([x]) = |x|$. It is well defined because $|gx| = |x|$, and it is a bijection by the description of the orbits ($\rho$ is injective since $[x] = [y]$ iff $|x| = |y|$, and surjective since $\rho([(r,0,0)]) = r$). It is continuous by Corollary [[§5 Quotient Maps#^cor-5-3|§5.3]], since $\rho \circ \pi = |\cdot| : \mathbb{R}^3 \to [0,\infty)$ is continuous. Its inverse $[0,\infty) \to \mathbb{R}^3/\mathrm{SO}(3)$, $r \mapsto [(r,0,0)]$, is the composite of the continuous map $r \mapsto (r,0,0)$ with the continuous map $\pi$. Hence $\rho$ is a homeomorphism.

^pf-ex-13-7

*Uses:* [[§13 Group Actions and Orbit Spaces#^ex-13-7|Ex. §13.7]], [[§13 Group Actions and Orbit Spaces#^def-13-5|Def. §13.5]], [[§5 Quotient Maps#^cor-5-3|§5.3]], [[Universal Property of Quotient Maps]]

> [!remark]- Connections
> - The same orbits for $\mathrm{O}_3$, with the orthonormal-basis argument and the bijection with the radius: [[§32 Linear Groups, the Cube, S₃ and A₄#^prop-32-2|493 §32.2]], [[§27 Orbits#^def-27-2|493 Def. §27.2]]; extending to an orthonormal basis is [[§21 Orthonormal Bases#^ladr-6-36|LADR 6.36]] ([[Gram–Schmidt procedure]]).
> - With $r = 1$ this is the transitivity used in [[§14 Homogeneous Spaces#^ex-14-5|The Sphere as a Homogeneous Space, §14.5]].

> [!remark] Remark
> This example was given only verbally in lecture; the proof above supplies the details. Compare it with $\mathbb{CP}^n$: there $S^1$ acts on $S^{2n+1}$ by $z \mapsto \xi z$, the orbit of $z$ is the circle $\{\xi z \mid |\xi| = 1\}$ traced inside the big sphere, and *every* orbit is a circle of the same kind—no special points. That uniformity is part of why $\mathbb{CP}^n$ comes out a manifold. The rotation examples already show one thing the coming theory must accommodate: orbits can have different “sizes” (a point and $2$-spheres), and the orbit space can have boundary ($[0,\infty)$ is a manifold *with boundary*, not a manifold). Conditions ruling this out—free actions, properness—are where the theory of quotient manifolds (Lee Ch. 21) is headed.

^rem-13-5

The classical groups through the course: defined in [[§11 Topological Groups and Classical Matrix Groups|Topological Groups and Classical Matrix Groups]], with the examples of [[§16 The Classical Groups|The Classical Groups]]; topological manifolds as level sets in [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6|Classical Groups Are Manifolds]]; $\mathrm{SO}(2)$ and $\mathrm{SO}(3)$ acting on $\mathbb{R}^2$ and $\mathbb{R}^3$ in [[§13 Group Actions and Orbit Spaces#^ex-13-6|the rotations of the plane]] and [[§13 Group Actions and Orbit Spaces#^ex-13-7|the rotations of space]], and $\mathrm{SO}(3)$ on $S^2$ in [[§14 Homogeneous Spaces#^ex-14-2|the isotropy of the north pole]] and [[§14 Homogeneous Spaces#^ex-14-5|the sphere as a homogeneous space]]; $\mathrm{O}(n)$ acting on the Grassmannians in [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-8|Grassmannians as Homogeneous Spaces]]; smooth manifolds in [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^ex-23-1|the orthogonal group]] and [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^ex-23-3|the unitary group]]; their tangent spaces at the identity in [[§25 The Geometric Tangent Space#^thm-25-5|The Classical Groups]], with [[§25 The Geometric Tangent Space#^ex-25-4|the infinitesimal rotations]]; the double cover $\mathrm{SU}(2) \to \mathrm{SO}(3)$ in [[§44 SU(2) → SO(3)꞉ The Double Cover#^thm-44-5|The Double Cover]]; the Lie algebra $\mathfrak{so}(3)$ and the cross product in [[§58 Lie Bracket and Lie Algebra#^ex-58-3|Ex. §58.3]]; Lie groups in [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]]; and $\mathrm{SL}(2, \mathbb{R})$ factored as $\mathrm{SO}(2) \cdot A \cdot N$, hence diffeomorphic to $S^1 \times \mathbb{R}^2$, in [[§71 The Exponential Map#^prop-71-15|§71.15]].

## Orbit Relations Are Open

Throughout, $G$ is a topological group acting continuously on a topological space $X$ (Definitions [[§13 Group Actions and Orbit Spaces#^def-13-1|§13.1]] and [[§13 Group Actions and Orbit Spaces#^def-13-2|§13.2]]), and $\sim$ is the orbit relation: $x \sim y \iff \exists\, g \in G$ with $y = g \cdot x$ (Definition [[§13 Group Actions and Orbit Spaces#^def-13-4|§13.4]]).

> [!theorem] Lemma §13.2: Left Translations Are Homeomorphisms
> For $g \in G$ define $L_g : X \to X$, $L_g(x) = g \cdot x$. Then:
> 1. $L_g$ is continuous;
> 2. $L_g \circ L_{g'} = L_{gg'}$ for all $g, g' \in G$, and $L_e = \mathrm{id}_X$;
> 3. $L_g$ is a homeomorphism with inverse $L_{g^{-1}}$.
>
> *Lee: proof of Lemma 21.1*

^lem-13-2

> [!proof]+ Proof
> *(Lecture 4, in full, as a model for written homework; see the remark [[§13 Group Actions and Orbit Spaces#^rem-13-6|A Model Proof]].)* (1) $L_g$ is the composite
>
> $$
> X \longrightarrow G \times X \longrightarrow X, \qquad x \longmapsto (g, x) \longmapsto g \cdot x .
> $$
>
> The first map is continuous by Theorem [[§3 Subspaces and Products#^thm-3-10|§3.10]]: its components are the constant map $x \mapsto g$ and the identity. The second is the action, continuous by hypothesis. A composite of continuous maps is continuous.
>
> (2) For $x \in X$, $(L_g \circ L_{g'})(x) = g \cdot (g' \cdot x) = (gg') \cdot x = L_{gg'}(x)$ by the second action axiom, and $L_e(x) = e \cdot x = x$ by the first.
>
> (3) By (2), $L_g \circ L_{g^{-1}} = L_{gg^{-1}} = L_e = \mathrm{id}_X$ and $L_{g^{-1}} \circ L_g = L_{g^{-1}g} = L_e = \mathrm{id}_X$. So $L_g$ is a bijection with inverse $L_{g^{-1}}$, which is continuous by (1) applied to $g^{-1}$.

^pf-13-2

*Uses:* [[§13 Group Actions and Orbit Spaces#^def-13-1|Def. §13.1]], [[§13 Group Actions and Orbit Spaces#^def-13-2|Def. §13.2]], [[§3 Subspaces and Products#^thm-3-10|§3.10]], [[§10 Continuous Functions#^thm-10-4|590 §10.4]], [[§13 Group Actions and Orbit Spaces#^rem-13-6|Rem. §13.6]]

> [!remark]- Connections
> - The algebraic half (2)–(3) is [[§25 Actions#^prop-25-2|493 §25.2 (Each Group Element Acts Bijectively)]]; (2) says $g \mapsto L_g$ is a homomorphism, as in [[§25 Actions#^thm-25-3|493 §25.3]].

> [!remark] Remark: A Model Proof
> This proof was given in full as a model of what is expected in written homework. The features to imitate: name the map you are studying ($L_g$); prove continuity by exhibiting it as a composite of maps already known to be continuous; get the inverse from the algebra (the action axioms), not from a separate argument; and say which axiom is used where.

^rem-13-6

> [!theorem] Lemma §13.3: Orbit Relations Are Open
> For a continuous action of $G$ on $X$, the orbit relation is an open equivalence relation (Definition of open relation in [[§4 Quotient Spaces and Open Maps#Open Maps and Open Relations|§4, Open Maps and Open Relations]]). Equivalently: for every open $U \subseteq X$, its saturation $\tilde U = \pi^{-1}(\pi(U))$ is open.
>
> *Lee: Lemma 21.1, the same statement and proof*

^lem-13-3

> [!proof]+ Proof
> *(Lecture 4: the saturation of $U$ is the union of the open sets $L_g(U)$.)* By Proposition [[§4 Quotient Spaces and Open Maps#^prop-4-6|§4.6]] it suffices to show the saturation of every open $U$ is open. **Claim:** $\tilde U = \bigcup_{g \in G} L_g(U)$. By definition of saturation and of the orbit relation,
>
> $$
> \tilde U = \{\, y \in X \mid \exists\, x \in U \text{ with } y \sim x \,\} = \{\, y \in X \mid \exists\, x \in U,\ g \in G \text{ with } y = g \cdot x \,\},
> $$
>
> using symmetry of $\sim$ to write $y \sim x$ as $y = g \cdot x$. And $y = g \cdot x$ for some $x \in U$ means exactly $y \in L_g(U)$; so $\tilde U = \bigcup_g L_g(U)$, proving the claim. Each $L_g(U)$ is open, since $L_g$ is a homeomorphism (Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-2|§13.2]]) and homeomorphisms are open maps (Proposition [[§1 Point-Set Topology Review#^prop-1-5|§1.5]](2)). A union of open sets is open.

^pf-13-3

*Uses:* [[§4 Quotient Spaces and Open Maps#^def-4-4|Def. §4.4]], [[§4 Quotient Spaces and Open Maps#^def-4-5|Def. §4.5]], [[§4 Quotient Spaces and Open Maps#^prop-4-6|§4.6]], [[§13 Group Actions and Orbit Spaces#^def-13-4|Def. §13.4]], [[§13 Group Actions and Orbit Spaces#^prop-13-1|§13.1]], [[§13 Group Actions and Orbit Spaces#^lem-13-2|§13.2]], [[§1 Point-Set Topology Review#^prop-1-5|§1.5]]

> [!remark]- Connections
> - For $G/H$ this is the openness of the projection: [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-1|§15.1]] and [[§15 The Topology of G∕H and Real Grassmannians#^rem-15-1|the remark Openness of π for Free]].

## Hausdorff Orbit Spaces

> [!theorem] Corollary §13.4: Compact Group and Compact Hausdorff Space
> If $G$ acts continuously on $X$, and $G$ and $X$ are compact and $X$ is Hausdorff, then the orbit space $X/G$ is Hausdorff.
>
> *Lee: Proposition 21.4 with Corollary 21.6, for Lie groups acting on manifolds*

^cor-13-4

> [!proof]+ Proof
> We apply the Hausdorff Criterion (Theorem [[§6 Open Quotients#^thm-6-1|§6.1]]) to the orbit relation $\sim$ on $X$. It has two hypotheses, and its conclusion is exactly that $X/{\sim} = X/G$ is $T_2$.
>
> *Hypothesis 1: $\sim$ is an open relation.* This is Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]], which uses only continuity of the action.
>
> *Hypothesis 2: the graph of $\sim$ is closed in $X \times X$.* The graph is
>
> $$
> \Gamma = \{\, (x, y) \in X \times X \mid x \sim y \,\} = \{\, (x, g \cdot x) \mid x \in X,\ g \in G \,\}.
> $$
>
> Consider
>
> $$
> \Psi : G \times X \longrightarrow X \times X, \qquad \Psi(g, x) = (x, g \cdot x). \tag{$\ast$}
> $$
>
> $\Psi$ is continuous by Theorem [[§3 Subspaces and Products#^thm-3-10|§3.10]], its components being the projection to $X$ and the action. Its image is $\Gamma$: a pair lies in the image iff it has the form $(x, g \cdot x)$ iff it lies in $\Gamma$. Since $G \times X$ is compact (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](3)), $\Gamma = \Psi(G \times X)$ is compact (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](2)). Since $X$ is Hausdorff, so is $X \times X$ (Theorem [[§3 Subspaces and Products#^thm-3-12|§3.12]]), and a compact subset of a Hausdorff space is closed (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](4)). So $\Gamma$ is closed.
>
> Both hypotheses of Theorem [[§6 Open Quotients#^thm-6-1|§6.1]] hold, so $X/G$ is Hausdorff.

^pf-13-4

*Uses:* [[§6 Open Quotients#^thm-6-1|§6.1]], [[§6 Open Quotients#^def-6-1|Def. §6.1]], [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]], [[§3 Subspaces and Products#^thm-3-10|§3.10]], [[§1 Point-Set Topology Review#^prop-1-8|§1.8]], [[§3 Subspaces and Products#^thm-3-12|§3.12]], [[Continuous Image of a Compact Space is Compact]], [[Compact Subspace of a Hausdorff Space is Closed]], [[§18 Compact Spaces#^thm-18-9|590 §18.9]]

> [!remark]- Connections
> - Applied to coset spaces in [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-5|§15.5]] and to $\mathbb{RP}^{n-1} = S^{n-1}/\{\pm I\}$ in [[§15 The Topology of G∕H and Real Grassmannians#^ex-15-3|Ex. §15.3]]; the special case $\mathbb{CP}^n$ was [[§9 Complex Projective Space#^prop-9-1|§9.1]].

> [!example] Example §13.8: Compactness Is Needed: a Non-Hausdorff Orbit Space
> Let the multiplicative group $\mathbb{R}^{+}$ of positive reals act on $X = \mathbb{R}^2 \setminus \{0\}$ by
>
> $$
> t \cdot (x, y) = (tx,\, y/t).
> $$
>
> This is a continuous action ($X$ is preserved because $t > 0$, and the axioms are immediate), $X$ is Hausdorff and second countable, and the orbit relation is open by Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]]. Nonetheless $X/\mathbb{R}^{+}$ is *not* Hausdorff.
>
> *Lee: cf. Example 21.3*

^ex-13-8

![[m591-6-2.svg]]
*The orbits of $t \cdot (x,y) = (tx, y/t)$ in the first quadrant: the hyperbola branches $xy = c$ and the two positive half-axes. The orbit of $z_n = (1, \tfrac1n)$ also passes through $\tfrac1n \cdot z_n = (\tfrac1n, 1)$, so this one orbit has a point near $(1,0)$ and a point near $(0,1)$: $[z_n]$ converges to both $[(1,0)]$ and $[(0,1)]$, as in the proof below.*

![[m591-6-a1.gif|420]]

*(Not from lecture; animation added, vault only.)* First the action itself: points slide along the hyperbolas $xy = c$ under $t \cdot (x, y) = (tx, y/t)$. Then the orbit of $z_n = (1, 1/n)$ for $n = 1, \ldots, 15$ (red): it contains $z_n$, near $(1, 0)$, and $\tfrac1n \cdot z_n = (\tfrac1n, 1)$, near $(0, 1)$, and hugs both half-axes as $n$ grows. So $[z_n]$ converges to the two different orbits $[(1, 0)]$ and $[(0, 1)]$.

> [!proof]+ Proof (PSet 1, Problem 3)
> The orbits of $(1,0)$ and $(0,1)$ are the positive $x$-axis $\{(t,0) \mid t>0\}$ and the positive $y$-axis $\{(0,s) \mid s>0\}$; they are distinct classes, since $t \cdot (1,0) = (t,0)$ never has a nonzero second coordinate. Consider $z_n = (1, \tfrac1n) \in X$.
>
> *$[z_n] \to [(1,0)]$.* Let $W \ni [(1,0)]$ be open. Then $\pi^{-1}(W)$ is open in $X$ and contains $(1,0)$, so it contains a box around $(1,0)$, which contains $z_n$ for all large $n$; hence $[z_n] \in \pi(\pi^{-1}(W)) = W$ eventually.
>
> *$[z_n] \to [(0,1)]$.* Acting by $t = \tfrac1n$ gives $\tfrac1n \cdot (1, \tfrac1n) = (\tfrac1n, 1)$, so $[z_n] = [(\tfrac1n, 1)]$, and the same argument applied to the representatives $(\tfrac1n, 1) \to (0,1)$ shows $[z_n]$ is eventually in every open set containing $[(0,1)]$.
>
> A sequence in a Hausdorff space has at most one limit (if $p \neq q$ had disjoint neighborhoods, the sequence could not be eventually in both), so $X/\mathbb{R}^{+}$ is not Hausdorff.

^pf-ex-13-8

*Uses:* [[§13 Group Actions and Orbit Spaces#^def-13-5|Def. §13.5]], [[§4 Quotient Spaces and Open Maps#^def-4-1|Def. §4.1]], [[§4 Quotient Spaces and Open Maps#^def-4-2|Def. §4.2]], [[§3 Subspaces and Products#^prop-3-8|§3.8]], [[§1 Point-Set Topology Review#^def-1-8|Def. §1.8]], [[§9 Hausdorff Spaces#^thm-9-3|590 §9.3]]

> [!remark] Remark: What the Example Shows
> Every hypothesis of Theorem [[§13 Group Actions and Orbit Spaces#^thm-13-5|§13.5]] below except compactness of $G$ holds here (the action is continuous and $X$ is Hausdorff), so compactness of $G$ is not removable there; of the hypotheses of Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]], both compactness hypotheses fail, $X = \mathbb{R}^2 \setminus \{0\}$ not being compact either. Seen through the criterion, it is the closed-graph hypothesis of Theorem [[§6 Open Quotients#^thm-6-1|§6.1]] that fails (Example [[§13 Group Actions and Orbit Spaces#^ex-13-9|§13.9]] below). The mechanism is that the orbits, the branches of the hyperbolas $xy = c$ ($c \neq 0$) together with the four open half-axes, *accumulate on each other*: the hyperbola through $z_n$ approaches both axes at once. Compactness of $G$ is what prevents an orbit from running off to infinity and limiting onto a different orbit; properness is the general condition that does the same job for non-compact $G$.
>
> Note also that openness of the relation is *automatic* here (Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]]) and buys nothing by itself: the two hypotheses of Theorem [[§6 Open Quotients#^thm-6-1|§6.1]] are genuinely independent, and for orbit spaces it is always the closed-graph half that carries the content.

^rem-13-7

> [!example] Example §13.9: The Graph of the Hyperbolic Orbit Relation Is Not Closed
> In Example [[§13 Group Actions and Orbit Spaces#^ex-13-8|§13.8]] the orbit relation is open (Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]]) and $X/\mathbb{R}^{+}$ is not Hausdorff, so by Theorem [[§6 Open Quotients#^thm-6-1|§6.1]] the graph $\Gamma = \{\, (z, w) \in X \times X \mid z \sim w \,\}$ must fail to be closed in $X \times X$: were it closed, both hypotheses of the criterion would hold and $X/\mathbb{R}^{+}$ would be Hausdorff. A sequence in $\Gamma$ with limit outside $\Gamma$ shows this directly.
> - *The points lie in $\Gamma$.* Acting by $t = \tfrac1n$ gives $\tfrac1n \cdot (1, \tfrac1n) = (\tfrac1n, 1)$, so $(1, \tfrac1n) \sim (\tfrac1n, 1)$, i.e. $p_n = \big((1,\tfrac1n),(\tfrac1n,1)\big) \in \Gamma$.
> - *They converge in $X \times X$.* Coordinatewise $p_n \to p = \big((1,0),(0,1)\big)$, and both components of $p$ are nonzero, so $p \in X \times X$.
> - *The limit is not in $\Gamma$.* The orbits of $(1,0)$ and $(0,1)$ are the positive $x$-axis and the positive $y$-axis, which are distinct (proof of Example [[§13 Group Actions and Orbit Spaces#^ex-13-8|§13.8]]); so $(1,0) \not\sim (0,1)$ and $p \notin \Gamma$.
>
> A closed set contains the limit of every convergent sequence in it, so $\Gamma$ is not closed.

^ex-13-9

> [!theorem] Theorem §13.5: Compactness of $X$ Is Not Needed
> If a compact topological group $G$ acts continuously on a Hausdorff space $X$, then the orbit space $X/G$ is Hausdorff.
>
> *Lee: Proposition 21.4 with Corollary 21.6, for Lie groups acting on manifolds*

^thm-13-5

**Not proved in lecture.** Stated in lecture as a strengthening of Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]], with the proof omitted. The gap is exactly the step where compactness of $X$ was used — in Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]] it made $\Psi(G \times X) = \Gamma$ compact, hence closed; without it one shows directly that $\Gamma$ is closed, using compactness of $G$ alone (a tube-lemma argument). Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]] is the version proved in lecture, and it suffices for every application below, since all the groups met are compact and all the spaces are compact Hausdorff. For completeness, the tube-lemma argument is short enough to give here.

> [!proof]+ Proof of Theorem §13.5 (filled in; not from lecture)
> *(Stated in Lecture 4, as the remark that compactness of $X$ is not necessary; filled in.)* By Lemma [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]] the orbit relation is open, so by Theorem [[§6 Open Quotients#^thm-6-1|§6.1]] it suffices to show that $\Gamma = \{(x, g\cdot x)\}$ is closed in $X \times X$. Let $(x, y) \notin \Gamma$, so that $g \cdot x \ne y$ for every $g \in G$. For each $g$, choose disjoint open sets $U_g \ni g \cdot x$ and $V_g \ni y$, using that $X$ is Hausdorff. By continuity of the action at $(g, x)$, choose open $A_g \ni g$ and $B_g \ni x$ with $a \cdot x' \in U_g$ for all $a \in A_g$ and $x' \in B_g$. The sets $A_g$ cover the compact $G$, so finitely many, $A_{g_1}, \ldots, A_{g_m}$, suffice; put $B = \bigcap_i B_{g_i}$ and $V = \bigcap_i V_{g_i}$, open neighbourhoods of $x$ and $y$. If some $(x', y') \in B \times V$ had $y' = a \cdot x'$, then $a \in A_{g_i}$ for some $i$, whence $y' \in U_{g_i}$; but also $y' \in V \subseteq V_{g_i}$, which is disjoint from $U_{g_i}$. So $B \times V$ misses $\Gamma$, and $\Gamma$ is closed.

^pf-13-5

*Uses:* [[§13 Group Actions and Orbit Spaces#^lem-13-3|§13.3]], [[§6 Open Quotients#^thm-6-1|§6.1]], [[§6 Open Quotients#^def-6-1|Def. §6.1]], [[§13 Group Actions and Orbit Spaces#^def-13-2|Def. §13.2]], [[§1 Point-Set Topology Review#^def-1-8|Def. §1.8]], [[§3 Subspaces and Products#^prop-3-8|§3.8]]

> [!remark]- Connections
> - The finite-subcover step is the argument of the [[Tube Lemma]] (590 §18.8), with the compact factor $G$.

> [!definition] Definition §13.6: Proper Map
> A continuous map is **proper** if the preimage of every compact set is compact.
>
> *Lee: Ch. 21, Proper Actions*

^def-13-6

> [!remark]- Connections
> - Recalled for maps between manifolds in [[§41 Embeddings|§41]]; the properness hypothesis of [[§45 Fibrations#^thm-45-3|Ehresmann's theorem, §45.3]].

> [!definition] Definition §13.7: Proper Action
> A continuous action of a topological group $G$ on a space $X$ is **proper** if the map $\Psi : G \times X \to X \times X$, $\Psi(g,x) = (x, g\cdot x)$, of $(\ast)$ in the proof of Corollary [[§13 Group Actions and Orbit Spaces#^pf-13-4|§13.4]] is proper ([[§13 Group Actions and Orbit Spaces#^def-13-6|Definition §13.6]]).
>
> *Lee: Ch. 21, Proper Actions*

^def-13-7

> [!remark] Remark: Proper Actions
> Theorem [[§13 Group Actions and Orbit Spaces#^thm-13-5|§13.5]] is the simplest of many theorems on when quotient spaces are Hausdorff. Properness is the notion that replaces compactness of $G$ altogether: every action of a compact group on a Hausdorff space is proper (Proposition [[§13 Group Actions and Orbit Spaces#^prop-13-6|§13.6]]), and proper actions of non-compact groups are what Lee Ch. 21 treats. The examples in this course are mostly compact.

^rem-13-8

> [!theorem] Proposition §13.6: Actions of Compact Groups Are Proper
> Every continuous action of a compact topological group $G$ on a Hausdorff space $X$ is proper (Definition [[§13 Group Actions and Orbit Spaces#^def-13-7|§13.7]]).
>
> *Lee: cf. Corollary 21.6, for compact Lie groups acting on manifolds*

^prop-13-6

> [!proof]+ Proof
> *(Not from lecture; filled in.)* To be shown: for every compact $K \subseteq X \times X$ the preimage $\Psi^{-1}(K)$ under $\Psi(g, x) = (x, g \cdot x)$ is compact. $\Psi$ is continuous by Theorem [[§3 Subspaces and Products#^thm-3-10|§3.10]], its components being the projection to $X$ and the action.
>
> *$\Psi^{-1}(K)$ is closed in $G \times X$.* $X \times X$ is Hausdorff (Theorem [[§3 Subspaces and Products#^thm-3-12|§3.12]]), so its compact subset $K$ is closed (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](4)), and the preimage of a closed set under the continuous map $\Psi$ is closed.
>
> *$\Psi^{-1}(K)$ lies in a compact set.* Let $K_1 = \mathrm{pr}_1(K) \subseteq X$ be the image of $K$ under the first projection $\mathrm{pr}_1 : X \times X \to X$; it is compact as a continuous image of a compact set (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](2)). If $(g, x) \in \Psi^{-1}(K)$, then $x = \mathrm{pr}_1(\Psi(g, x)) \in K_1$. So $\Psi^{-1}(K) \subseteq G \times K_1$, and $G \times K_1$ is compact (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](3)).
>
> *Conclusion.* $\Psi^{-1}(K)$ is closed in $G \times X$, hence closed in the subspace $G \times K_1$, being equal to its intersection with $G \times K_1$; and a closed subset of the compact space $G \times K_1$ is compact (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](5)). So $\Psi$ is proper (Definition [[§13 Group Actions and Orbit Spaces#^def-13-6|§13.6]]), i.e. the action is proper.

^pf-13-6

*Uses:* [[§3 Subspaces and Products#^thm-3-10|§3.10]], [[§3 Subspaces and Products#^thm-3-12|§3.12]], [[§1 Point-Set Topology Review#^prop-1-8|§1.8]], [[§13 Group Actions and Orbit Spaces#^def-13-6|Def. §13.6]]

> [!example] Example §13.10: $\mathbb{CP}^n$ Is Hausdorff by the Orbit Space Corollary
> The Hausdorff part of Proposition [[§9 Complex Projective Space#^prop-9-1|§9.1]] is a special case of Corollary [[§13 Group Actions and Orbit Spaces#^cor-13-4|§13.4]]. By Example [[§13 Group Actions and Orbit Spaces#^ex-13-5|§13.5]], the quotient $\mathbb{CP}^n = S^{2n+1}/{\sim}$ of Definition [[§9 Complex Projective Space#^def-9-1|§9.1]] is the orbit space of $\mathrm{U}(1) = S^1$ acting on $S^{2n+1}$ by $\xi \cdot z = \xi z$. The hypotheses of the corollary hold:
> - the action is continuous, being the restriction of $\mathbb{C} \times \mathbb{C}^{n+1} \to \mathbb{C}^{n+1}$, $(\xi, z) \mapsto \xi z$, whose real and imaginary parts are polynomial in the real coordinates;
> - $\mathrm{U}(1) = S^1$ is compact, being closed and bounded in $\mathbb{R}^2$ (Proposition [[§1 Point-Set Topology Review#^prop-1-8|§1.8]](1));
> - $S^{2n+1}$ is compact, being closed and bounded in $\mathbb{R}^{2n+2}$, and Hausdorff, being a metric space (Proposition [[§1 Point-Set Topology Review#^prop-1-6|§1.6]](1)).
>
> So $\mathbb{CP}^n$ is Hausdorff. The proof given for Proposition [[§9 Complex Projective Space#^prop-9-1|§9.1]] is exactly the proof of the corollary specialized to this action.

^ex-13-10
