---
type: summary
subject: "[[Differentiable Manifolds]]"
tags: [differentiable-manifolds, math591]
---
↑ [[Differentiable Manifolds]]

# Concordance with Lee

These notes follow the course, and Lee's *Introduction to Smooth Manifolds* (2nd ed.) is the course text. The two cover the same mathematics by different routes. The course is more algebraic — germs, derivations of germs, the ideal $I_p$ — and it builds tangent spaces from the geometric picture towards the abstract one, where Lee starts abstract. This appendix is for reading the two side by side. It records where the notation differs, where the routes diverge, which parts of Lee each section corresponds to, and, for every result of Lee's cited in these notes, where its counterpart is. Throughout the notes, the line *Lee:* at the foot of a box gives the same information locally.

## A.1 Notation

| These notes | Lee | Remark |
|---|---|---|
| $T_pM$: derivations of germs $C_p^\infty(M)$ | $T_pM$: derivations of $C^\infty(M)$ at $p$ | Isomorphic, by Proposition [[§28 Derivations and the Abstract Tangent Space#^prop-28-3\|§28.3]]; Lee's version needs bump functions. |
| $T^{\mathrm{geo}}_pM$, the geometric tangent space | $\mathbb{R}^n_a$ in $\mathbb{R}^n$; $T_pS \subseteq T_pM$ for embedded $S$ | Theorem [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-9\|§29.9]]; Lee, Propositions 3.2 and 5.38. |
| $F_{*p}$; from Lecture 17, $dF_p$ | $dF_p$ | Through [[§58 Lie Bracket and Lie Algebra\|§58]] the notes keep $dF_p$ for the vector-space differential (Definition [[§22 The Differential of a Map Between Vector Spaces#^def-22-5\|§22.5]]) and $df_p$ for functions; from Remark [[§59 Related Vector Fields#^rem-59-2\|Notation]] on, $dF_p$ is the pushforward, which agrees with the vector-space differential (Corollary [[§30 The Differential in Coordinates#^cor-30-6\|§30.6]]). |
| $D_\gamma$, the velocity | $\gamma'(0)$ | The notes keep $\gamma'(0)$ for the ordinary derivative of a curve in $\mathbb{R}^N$, a geometric vector (Definition [[§31 Tangent Vectors as Velocities of Curves#^def-31-2\|§31.2]]). |
| $D_v$, $D_v\vert_a$ | $D_v\vert_a$ | The directional derivative (Definition [[§25 The Geometric Tangent Space#^def-25-4\|§25.4]]). |
| $[f] \in C_p^\infty(M)$, germs | — | Lee works with global functions $C^\infty(M)$ (Definition [[§27 Germs#^def-27-2\|§27.2]]). |
| $f_\varphi = f \circ \varphi^{-1}$, $\tilde F = \psi \circ F \circ \varphi^{-1}$ | $\hat f$, $\widehat F$ | Coordinate representations (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-2\|§19.2]]). |
| $\sum_i a^i\, \partial/\partial x^i\vert_p$ | $a^i\, \partial/\partial x^i\vert_p$ | Lee uses the Einstein summation convention; the notes always write the sum. |
| $T_p^*M$, $df_p$, $dx^i\vert_p$ | the same | Definition [[§32 The Cotangent Space#^def-32-4\|§32.4]], Lemma [[§33 Covectors in Coordinates#^lem-33-1\|§33.1]]. |
| $I_p$, $I_p^2$, $I_p/I_p^2$, of germs | $I_p$, $I_p^2$ of global functions (Problem 11-4) | Theorem [[§34 The Cotangent Space from Germs#^thm-34-4\|§34.4]]; Lee's version needs bump functions. |
| $\Gamma = \{(x, g \cdot x)\}$, the orbit relation | $\mathcal{O} = \{(g \cdot p, p)\}$ | The same set with the factors swapped (proof of Lee, Proposition 21.4). |
| $H_{x_0}$, the isotropy group | $G_p$ | Definition [[§14 Homogeneous Spaces#^def-14-3\|§14.3]]. |
| $\Phi : G/H \to X$, $gH \mapsto g \cdot x_0$ | $F : G/G_p \to M$ | Theorem [[§15 The Topology of G∕H and Real Grassmannians#^thm-15-3\|§15.3]]; Lee, Theorem 21.18. |
| $\mathfrak{g} = T^{\mathrm{geo}}_I G$; from [[§60 Lie Groups and Left-Invariant Vector Fields\|§60]], the left-invariant fields | $\mathrm{Lie}(G) \cong T_eG$ | Before [[§60 Lie Groups and Left-Invariant Vector Fields\|§60]] the notes' $\mathfrak{g}$ is the geometric tangent space at $I$; from Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-4\|§60.4]] it is Lee's $\mathrm{Lie}(G)$, identified with $T_eG$ by Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9\|§60.9]]. |
| $\varphi_t(q) = \varphi^q(t) = \varphi(t, q)$ (Lectures 23–24: $\varphi_q(t)$); $\dot c(t)$ | $\theta_t(p) = \theta^{(p)}(t) = \theta(t, p)$; $\gamma'(t)$ | The flow and its integral curves (Definition [[§68 Local Existence and Uniqueness#^def-68-1\|§68.1]]); the subscript is a time for $\varphi_t$, a point for $\varphi_q$. |
| $\widetilde{\mathbb{R}}$: the chart $\sqrt[3]{x}$ | Example 1.23: the chart $x^3$ | Two different non-standard structures — the transition map between them is $y \mapsto y^9$ — both diffeomorphic to $\mathbb{R}$ (Corollary [[§19 Smooth Functions and Smooth Maps#^cor-19-9\|§19.9]]). |

## A.2 Where the routes diverge

Each row is expanded in a **Comparison with Lee** paragraph at the place indicated.

| Topic | These notes | Lee |
|---|---|---|
| Hausdorff quotients | One criterion for all open quotients (Theorems [[§6 Open Quotients#^thm-6-1\|§6.1]] and [[§6 Open Quotients#^thm-6-3\|§6.3]]), reused for orbit and coset spaces | Checked example by example (Example 1.5, Problem 1-9) |
| Regular level sets | Implicit function theorem, topological first (Theorem [[§7 The Regular Value Theorem#^thm-7-6\|§7.6]]), smooth afterwards (Proposition [[§20 Manifolds in Euclidean Space#^prop-20-2\|§20.2]]) | Example 1.32 for one function; Corollary 5.14 via the constant-rank theorem |
| Hausdorff orbit spaces | Compact group on a Hausdorff space, purely topological (Theorem [[§13 Group Actions and Orbit Spaces#^thm-13-5\|§13.5]]) | Proper actions of Lie groups (Proposition 21.4, Corollary 21.6) |
| Homogeneous spaces | $G/H$ compact and $X$ Hausdorff (Theorem [[§15 The Topology of G∕H and Real Grassmannians#^thm-15-3\|§15.3]]); the hypothesis is needed (Example [[§15 The Topology of G∕H and Real Grassmannians#^ex-15-2\|§15.2]]) | Smooth version, no compactness (Theorem 21.18) |
| Tangent vectors | Derivations of germs; locality is built in, and no bump functions are needed | Derivations of $C^\infty(M)$; locality from bump functions (Proposition 3.8) |
| Order of ideas | Geometric first, $T^{\mathrm{geo}}_pM = \ker F'(p)$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3\|§25.3]]), then derivations | Derivations first; $T_pS = \ker d\Phi_p$ later (Proposition 5.38) |
| Cotangent space | The dual, and also $I_p/I_p^2$ of germs, via a non-degenerate pairing (Theorem [[§34 The Cotangent Space from Germs#^thm-34-4\|§34.4]]) | The dual in the text (Chapter 11); $I_p/I_p^2$ of global functions, via $f \mapsto df_p$, as Problem 11-4 |
| Transversality | Level sets in Euclidean space (Theorem [[§26 Transversality#^thm-26-1\|§26.1]]) | Embedded submanifolds (Theorem 6.30) |
| Linear algebra | The toolkit of [[§21 Linear Algebra Toolkit\|§21]], including the pairing theorem (Theorem [[§21 Linear Algebra Toolkit#^thm-21-5\|§21.5]]) | Appendix B; dual spaces in Chapter 11 |

## A.3 Chapter map

| These notes | Lee |
|---|---|
| [[§1 Point-Set Topology Review\|§1]] Point-set review | Appendix A, *Topological Spaces* and *Connectedness and Compactness* |
| [[§2 Topological Manifolds\|§2]] Topological manifolds | Chapter 1, *Topological Manifolds*; Problems 1-1 and 1-2 |
| [[§3 Subspaces and Products\|§3]]–[[§6 Open Quotients\|§6]] Subspaces, products, quotients | Appendix A, *Subspaces, Products, Disjoint Unions, and Quotients*; Problem 1-9 |
| [[§7 The Regular Value Theorem\|§7]] Regular value theorem | Appendix C (Theorem C.40); Example 1.32; Corollary 5.14 |
| [[§11 Topological Groups and Classical Matrix Groups\|§11]] Topological and matrix groups | Chapter 7, Examples 7.27–7.30; Propositions 21.34 and 21.35; Problem 7-4 |
| [[§13 Group Actions and Orbit Spaces\|§13]] Actions and orbit spaces | Chapter 7, *Group Actions and Equivariant Maps*; Lemma 21.1, Proposition 21.4 |
| [[§14 Homogeneous Spaces\|§14]] Homogeneous spaces | Theorems 21.17–21.20; Examples 1.36 and 21.21 |
| [[§17 Differentiable Structures\|§17]] Differentiable structures | Chapter 1, *Smooth Structures*, Examples 1.22–1.34; Chapter 2 |
| [[§20 Manifolds in Euclidean Space\|§20]] Manifolds in Euclidean space | Example 1.32; Chapter 5 |
| [[§21 Linear Algebra Toolkit\|§21]] Vector spaces and matrix groups | Appendix B; Chapter 11 (dual spaces); Example 1.24; Examples 7.27 and 7.29 |
| [[§25 The Geometric Tangent Space\|§25]] The geometric tangent space | Propositions 3.2, 5.37 and 5.38; Theorem 6.30 |
| [[§27 Germs\|§27]]–[[§31 Tangent Vectors as Velocities of Curves\|§31]] Germs, derivations, the abstract tangent space | Chapter 3 throughout, including Proposition 3.14 (products) |
| [[§32 The Cotangent Space\|§32]] The cotangent space | Chapter 11, *Covectors*; Problem 11-4 for $I_p/I_p^2$ |
| [[§35 Local Diffeomorphisms\|§35]]–[[§36 Submersions\|§36]] Local diffeomorphisms, submersions | Chapter 4 (Propositions 4.1 and 4.28, Theorem 4.12); Theorem C.34 |
| [[§37 Regular Submanifolds\|§37]] Regular submanifolds | Chapter 5, *Embedded Submanifolds* (Theorem 5.8, Corollary 5.30, Propositions 5.35 and 5.37) |
| [[§38 The Regular Value Theorem for Manifolds\|§38]] The regular value theorem for manifolds | Chapter 5 (Corollary 5.14, Proposition 5.38) |
| [[§39 Transversality and Lagrange Multipliers\|§39]] Transversality and Lagrange multipliers | Chapter 6, *Transversality* (Theorem 6.30) |
| [[§40 Immersions\|§40]] Immersions | Chapter 4, *Immersions* (Theorem 4.12); Example 4.19 |
| [[§41 Embeddings\|§41]] Embeddings | Chapter 4, *Embeddings* (Proposition 4.22, Example 4.20); Proposition 5.2, Theorems 5.8 and 5.31; Theorem A.57; Proposition 1.12 |
| [[§42 Geometric and Abstract Manifolds\|§42]] Geometric and abstract manifolds (comparison) | Chapters 1, 3 and 5 (overview); Theorem 6.15 (Whitney embedding) |
| [[§43 The Unit Quaternions and SU(2)\|§43]]–[[§44 SU(2) → SO(3)꞉ The Double Cover\|§44]] The unit quaternions and the double cover $\mathrm{SU}(2) \to \mathrm{SO}(3)$ | Problems 7-22 and 7-23 (quaternions); Examples 7.27–7.30 (matrix groups) |
| [[§45 Fibrations\|§45]] Fibrations | smooth fiber bundles (Chapter 10); Chapter 10 (sections); Ehresmann's theorem is not in Lee |
| [[§48 The Normal Bundle of a Submanifold of Euclidean Space\|§48]] The normal bundle of a submanifold of Euclidean space | Chapter 6, *Tubular Neighborhoods* (the normal bundle $NM \subseteq \mathbb{R}^n \times \mathbb{R}^n$ and the map $E(x, v) = x + v$); focal points are not in Lee (Milnor, *Morse Theory*, §6) |
| [[§49 Recap꞉ Germs, Derivations and Tangent Vectors\|§49]]–[[§50 Recap꞉ Covectors and the Four Differentials\|§50]] Recaps: tangent vectors, covectors | Chapters 3 and 11 (overview) |
| [[§51 The Tangent Bundle\|§51]] The tangent bundle | Chapter 3, *The Tangent Bundle* (Lemma 1.35, Proposition 3.18) |
| [[§52 The Cotangent Bundle\|§52]] The cotangent bundle | Chapter 11, *The Cotangent Bundle* (Proposition 11.9); Lemma 1.35 |
| [[§53 One-Forms\|§53]] One-forms, the operator $d$, pullbacks | Chapter 11, *Covector Fields* (Propositions 11.11 and 11.25, Example 11.36, Theorem 11.49) |
| [[§56 Vector Fields\|§56]] Vector fields | Chapter 8 (Propositions 8.1, 8.14 and 8.15); Proposition 2.25 and Lemma 2.26 (bump functions, extension) |
| [[§58 Lie Bracket and Lie Algebra\|§58]] Lie bracket and Lie algebra; related fields | Chapter 8, *Lie Brackets* and *Lie Algebras* (Lemma 8.25, Propositions 8.26 and 8.28); *Vector Fields and Smooth Maps* (Propositions 8.16 and 8.19, Corollary 8.21); Proposition 8.30, Corollary 8.31 |
| [[§60 Lie Groups and Left-Invariant Vector Fields\|§60]] Lie groups and left-invariant vector fields | Chapter 7 (Examples 7.3, 7.27–7.30); Chapter 8, *Lie Algebras* (Proposition 8.33, Theorem 8.37) |
| [[§61 Lie Group Morphisms and Linear Groups\|§61]] Lie group morphisms and linear groups | Chapter 7, *Lie Group Homomorphisms*; Chapter 8, *Induced Lie Algebra Homomorphisms* (Theorem 8.44, Proposition 8.41, Theorem 8.46) |
| [[§62 Sets of Measure Zero\|§62]] Sets of measure zero | Chapter 6, *Sets of Measure Zero* (Lemma 6.2, Proposition 6.5, Lemma 6.6); Appendix C (Proposition C.18, Corollary C.25) |
| [[§63 Sard's Theorem\|§63]] Sard's theorem | Chapter 6, *Sard's Theorem* (Theorem 6.10, Corollary 6.11) |
| [[§64 Parametric Transversality\|§64]] Parametric transversality | Chapter 6, *The Transversality Homotopy Theorem* (Theorem 6.35) |
| [[§65 Partitions of Unity\|§65]] Partitions of unity | Chapter 2, *Partitions of Unity* (Lemmas 2.20–2.22, Theorem 2.23); Chapter 1, *Paracompactness* (Theorem 1.15); Proposition A.60; Chapter 2, *Applications of Partitions of Unity* (Proposition 2.28) |
| [[§66 The Whitney Embedding Theorem\|§66]] The Whitney embedding theorem | Chapter 6, *The Whitney Embedding Theorem* (Lemmas 6.13 and 6.14, Theorems 6.15 and 6.18); Proposition 2.25 and Lemmas 2.20–2.22 (bump functions) |
| [[§67 Integral Curves\|§67]] Integral curves | Chapter 9, *Integral Curves* ((9.1), Lemmas 9.3 and 9.4, Proposition 9.6) |
| [[§68 Local Existence and Uniqueness\|§68]] Local existence and uniqueness | Chapter 9, *Integral Curves* (Example 9.1, Proposition 9.2); *Flows* (uniqueness, in the proof of Theorem 9.12); Appendix D (Theorem D.1); Problem 9-1 |
| [[§69 Maximal Integral Curves and Flows\|§69]] Maximal integral curves and flows | Chapter 9, *Flows* (Example 9.10, Theorem 9.12, with its proof; the group law (9.7)); Problem 9-1 |
| [[§70 Complete Vector Fields\|§70]] Complete vector fields | Chapter 9, *Flows* (Proposition 9.6, Proposition 9.7, Theorem 9.12(c)); *Complete Vector Fields* (Lemma 9.15, Theorem 9.16, Corollary 9.17, Theorem 9.18, Lemma 9.19); Problem 9-6 |
| [[§71 The Exponential Map\|§71]] The exponential map | Chapter 20, *One-Parameter Subgroups and the Exponential Map* (Theorem 20.1, Propositions 20.2, 20.5 and 20.8, Example 20.4); Problem 20-8 |
| [[§72 Lie Derivatives\|§72]] Lie derivatives | Chapter 9, *Lie Derivatives* (Lemma 9.36, Theorem 9.38, Corollary 9.39); *Canonical Form Near a Regular Point* (Theorem 9.22); *Commuting Vector Fields* (Theorem 9.42, Corollary 9.43, Theorem 9.44) |
| [[§73 Stokes' Theorem in Calculus III\|§73]] Stokes' theorem in Calculus III | Chapter 16, *Surface Integrals* (Theorem 16.34); the general theorem: *Stokes's Theorem* (Theorem 16.11) |
| [[§74 The Integrand Is a Two-Form\|§74]] The integrand is a two-form | Chapter 14, *The Wedge Product* |
| [[§75 Multilinear Algebra\|§75]] Multilinear algebra | Chapter 12, *Symmetric and Alternating Tensors*; Chapter 14, *The Algebra of Alternating Tensors* (Lemma 14.1, Lemma 14.7, Proposition 14.8) |
| [[§76 Shuffles\|§76]] Shuffles | not in Lee, who defines the wedge product through the alternation $\mathrm{Alt}$ (Chapter 14, *The Wedge Product*) |
| [[§77 The Wedge Product\|§77]] The wedge product | Chapter 14, *The Algebra of Alternating Tensors* (alternation, Proposition 14.3) and *The Wedge Product* (the determinant and Alt conventions); Chapter 12, *Multilinear Algebra* (tensor products) |
| [[§78 Properties of the Wedge Product\|§78]] Properties of the wedge product | Chapter 14, *The Wedge Product* (Lemma 14.10, Proposition 14.11) |
| [[§79 Pullbacks of Linear Forms\|§79]] Pullbacks of linear forms | Chapter 12, *Pullbacks of Tensor Fields* (the pullback at a point); Chapter 14, Proposition 14.9 |
| [[§80 Differential Forms on Manifolds\|§80]] Differential forms on manifolds | Chapter 14, *Differential Forms on Manifolds* (Exercise 14.14, Lemma 14.16, Examples 14.18 and 14.19, Proposition 14.20, Corollary 14.21); Chapter 10, Lemma 10.6 (the vector bundle chart lemma) |
| [[§81 The Exterior Derivative\|§81]] The exterior derivative | Chapter 14, *The Exterior Derivative* (Proposition 14.23, Theorem 14.24, Proposition 14.26, Example 14.27); Chapter 12, Proposition 12.25 (pullbacks compose) |
| [[§82 De Rham Cohomology\|§82]] De Rham cohomology | Chapter 17, *The de Rham Cohomology Groups* (Proposition 17.2, Corollary 17.4, Propositions 17.5 and 17.6) |
| [[§83 The First Cohomology of the Circle\|§83]] The first cohomology of the circle | Chapter 11, Example 11.36; Chapter 17, Example 17.1, Theorem 17.21 ($n = 1$), Theorem 17.31 (stated) |
| [[§84 Contraction by Vector Fields\|§84]] Contraction by vector fields | Chapter 14, *Interior Multiplication* (Lemma 14.13), Proposition 14.29; Proposition 14.32 (the formula for $k$-forms, assigned as reading, stated); Chapter 19, Proposition 19.8 (Assignment 10, Problem 4(a)) |
| [[§85 Left-Invariant Forms and Lie Algebra Cohomology\|§85]] Left-invariant forms and Lie algebra cohomology | Chapter 15, Proposition 15.19 (left-invariant forms on a Lie group, for orientations); the operator on $\Lambda^\bullet\mathfrak{g}^*$ and Lie algebra cohomology are not in Lee's text |
| [[§86 Lie Derivatives of Forms\|§86]] Lie derivatives of forms | Chapter 12, *Lie Derivatives of Tensor Fields* ((12.8), Lemma 12.30, Propositions 12.32 and 12.36, Theorem 12.37); Chapter 14, Proposition 14.33 |
| [[§87 Cartan's Magic Formula\|§87]] Cartan's magic formula | Chapter 14, *Lie Derivatives of Differential Forms* (Lemma 14.13(b), Theorem 14.35, Corollary 14.36); Chapter 17, *Homotopy Invariance*; Assignment 10, Problems 1 and 2: Chapter 12, Corollary 12.33 |
| [[§88 Symplectic and Hamiltonian Vector Fields\|§88]] Symplectic and Hamiltonian vector fields | Chapter 22, *Hamiltonian Vector Fields* and *Poisson Brackets* (Propositions 22.16, 22.17, 22.19), with the opposite sign of the Hamiltonian field; Chapter 14, Proposition 14.32 |
| [[§89 Homotopy Invariance of De Rham Cohomology\|§89]] Homotopy invariance of de Rham cohomology | Chapter 17, *Homotopy Invariance* (Lemma 17.9, Proposition 17.10, Theorem 17.11) and *Computations Using Homotopy Invariance* (Theorems 17.13 and 17.14); Appendix A, *Homotopy and the Fundamental Group*; Theorems 6.26 and 6.29; Assignment 10, Problem 4(b): Corollary 17.15, Chapter 19 (Theorems 19.12 and 19.21, stated) |
| [[§90 Orientability\|§90]] Orientability | Chapter 15, *Orientations of Manifolds* (consistently oriented atlases, Proposition 15.6); Chapter 16, *Integration of Differential Forms* (Proposition 16.1) |
| [[§91 Integration of Forms on Oriented Manifolds\|§91]] Integration of forms on oriented manifolds | Chapter 16, *Integration of Differential Forms* and *Integration on Manifolds* ((16.2), Propositions 16.3 and 16.5); Chapter 15, Exercise 15.14 |
| [[§92 Orientation Forms\|§92]] Orientation forms | Chapter 15, *Orientations of Vector Spaces* (Proposition 15.3) and *Orientations of Manifolds* (Propositions 15.5, 15.6, 15.9, 15.19, 15.21 and 15.23) |
| [[§93 Orientation-Preserving Maps\|§93]] Orientation-preserving maps | Chapter 15, *Orientations of Manifolds* (Exercise 15.13) and Problems 15-2 and 15-3; Chapter 16, Proposition 16.6(d) |
| [[§94 Integration on Top-Degree Cohomology\|§94]] Integration on top-degree cohomology | Chapter 16, Theorem 16.11 and Corollary 16.13; Proposition 16.6(c); Chapter 17, Theorem 17.31 |
| [[§95 Injectivity of the Integral on Top-Degree Cohomology\|§95]] Injectivity of the integral on top-degree cohomology | Chapter 17, Lemma 17.27 (the case $p = n$, proved differently), Theorems 17.30 and 17.31 |
| [[§96 The Degree of a Map\|§96]] The degree of a map | Chapter 17, *Degree Theory* (Theorem 17.35); Appendix A, Proposition A.78 (lifting) |
| [[§97 Properties of the Degree\|§97]] Properties of the degree | Chapter 17, *Degree Theory* (Proposition 17.36(a) and (c)) and Problem 17-12; Chapter 15, Problem 15-3; Chapter 16, Problems 16-5 and 16-6 (the hairy ball theorem) |
| [[§98 Applications of the Degree\|§98]] Applications of the degree | Chapter 16, Example 16.9 (the area of the sphere); the Gauss–Bonnet theorem and the fundamental theorem of algebra are not in Lee's text |
| [[§99 Manifolds with Boundary\|§99]] Manifolds with boundary | Chapter 1, *Manifolds with Boundary* and *Smooth Structures on Manifolds with Boundary* (Theorem 1.46, proved differently; Theorem 1.37, not proved; Exercise 1.44); Chapter 2, Theorem 2.18; Chapter 5, Theorem 5.11 |
| [[§100 Tangent Spaces at Boundary Points\|§100]] Tangent spaces at boundary points | Chapter 3, Lemma 3.11 and Proposition 3.12, *Velocity Vectors of Curves*; Chapter 5, Proposition 5.41; Chapter 9, *Flows and Flowouts on Manifolds with Boundary* (Theorem 9.34, stated, not proved) |
| [[§101 Orientation of Manifolds with Boundary\|§101]] Orientation of manifolds with boundary | Chapter 15, *Boundary Orientations* (Proposition 15.24, Example 15.26) |
| [[§102 Stokes' Theorem\|§102]] Stokes' theorem | Chapter 16, *Stokes's Theorem* (Theorem 16.11, Example 16.12, Corollary 16.13) |
| [[§103 Applications of Stokes' Theorem\|§103]] Applications of Stokes' theorem | Chapter 17, *Degree Theory* (Theorems 17.38 and 17.39) |
| [[§104 What We Did Not Do\|§104]] What we did not do | Chapter 17, *The Mayer–Vietoris Theorem* (Theorems 17.20 and 17.21) |

## A.4 Index from Lee to these notes

Every numbered result of Lee's cited in these notes, in Lee's order, with the boxes that correspond to it. The table is generated from the *Lee:* lines in the boxes, so the two always agree.

| Lee | These notes |
|---|---|
| Theorem 1.2 | [[§2 Topological Manifolds#^thm-2-1\|Thm. §2.1]], [[§2 Topological Manifolds#^cor-2-2\|Cor. §2.2]] |
| Example 1.4 | [[§8 Spheres#^ex-8-1\|Ex. §8.1]], [[§8 Spheres#^prop-8-1\|Prop. §8.1]], [[§17 Differentiable Structures#^ex-17-2\|Ex. §17.2]] |
| Example 1.5 | [[§18 Projective Spaces as Smooth Manifolds#^prop-18-6\|Prop. §18.6]] |
| Example 1.8 | [[§3 Subspaces and Products#^thm-3-12\|Thm. §3.12]] |
| Proposition 1.11 | [[§2 Topological Manifolds#^prop-2-6\|Prop. §2.6]], [[§2 Topological Manifolds#^thm-2-8\|Thm. §2.8]], [[§2 Topological Manifolds#^cor-2-9\|Cor. §2.9]] |
| Proposition 1.12 | [[§2 Topological Manifolds#^prop-2-12\|Prop. §2.12]] |
| Lemma 1.13 | [[§65 Partitions of Unity#^lem-65-1\|Lem. §65.1]] |
| Theorem 1.15 | [[§65 Partitions of Unity#^thm-65-5\|Thm. §65.5]] |
| Proposition 1.17 | [[§17 Differentiable Structures#^def-17-9\|Def. §17.9]], [[§17 Differentiable Structures#^thm-17-6\|Thm. §17.6]] |
| Example 1.21 | [[§2 Topological Manifolds#^prop-2-5\|Prop. §2.5]] |
| Example 1.22 | [[§17 Differentiable Structures#^ex-17-1\|Ex. §17.1]] |
| Example 1.23 | [[§19 Smooth Functions and Smooth Maps#^ex-19-1\|Ex. §19.1]], [[§19 Smooth Functions and Smooth Maps#^cor-19-9\|Cor. §19.9]], [[§19 Smooth Functions and Smooth Maps#^ex-19-2\|Ex. §19.2]] |
| Example 1.24 | [[§22 The Differential of a Map Between Vector Spaces#^def-22-1\|Def. §22.1]], [[§22 The Differential of a Map Between Vector Spaces#^def-22-2\|Def. §22.2]], [[§22 The Differential of a Map Between Vector Spaces#^prop-22-2\|Prop. §22.2]], [[§22 The Differential of a Map Between Vector Spaces#^def-22-4\|Def. §22.4]] |
| Example 1.25 | [[§11 Topological Groups and Classical Matrix Groups#^def-11-2\|Def. §11.2]] |
| Example 1.26 | [[§3 Subspaces and Products#^prop-3-6\|Prop. §3.6]], [[§3 Subspaces and Products#^def-3-2\|Def. §3.2]] |
| Example 1.27 | [[§11 Topological Groups and Classical Matrix Groups#^def-11-5\|Def. §11.5]], [[§11 Topological Groups and Classical Matrix Groups#^prop-11-4\|Prop. §11.4]], [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6\|Thm. §12.6]] |
| Example 1.31 | [[§17 Differentiable Structures#^ex-17-2\|Ex. §17.2]] |
| Example 1.32 | [[§7 The Regular Value Theorem#^thm-7-6\|Thm. §7.6]], [[§20 Manifolds in Euclidean Space#^prop-20-2\|Prop. §20.2]] |
| Example 1.33 | [[§18 Projective Spaces as Smooth Manifolds#^cor-18-5\|Cor. §18.5]], [[§18 Projective Spaces as Smooth Manifolds#^prop-18-6\|Prop. §18.6]] |
| Example 1.34 | [[§19 Smooth Functions and Smooth Maps#^prop-19-11\|Prop. §19.11]] |
| Lemma 1.35 | [[§51 The Tangent Bundle#^lem-51-2\|Lem. §51.2]], [[§51 The Tangent Bundle#^prop-51-4\|Prop. §51.4]], [[§52 The Cotangent Bundle#^prop-52-2\|Prop. §52.2]] |
| Example 1.36 | [[§15 The Topology of G∕H and Real Grassmannians#^def-15-3\|Def. §15.3]], [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-8\|Cor. §15.8]] |
| Problem 1-1 | [[§1 Point-Set Topology Review#^ex-1-5\|Ex. §1.5]], [[§2 Topological Manifolds#^prop-2-4\|Prop. §2.4]], [[§4 Quotient Spaces and Open Maps#^ex-4-1\|Ex. §4.1]] |
| Problem 1-2 | [[§2 Topological Manifolds#^ex-2-3\|Ex. §2.3]], [[§2 Topological Manifolds#^prop-2-4\|Prop. §2.4]] |
| Problem 1-6 | [[§19 Smooth Functions and Smooth Maps#^prop-19-8\|Prop. §19.8]], [[§19 Smooth Functions and Smooth Maps#^def-19-6\|Def. §19.6]], [[§19 Smooth Functions and Smooth Maps#^cor-19-9\|Cor. §19.9]] |
| Problem 1-7 | [[§17 Differentiable Structures#^ex-17-3\|Ex. §17.3]] |
| Problem 1-9 | [[§9 Complex Projective Space#^def-9-1\|Def. §9.1]], [[§9 Complex Projective Space#^prop-9-1\|Prop. §9.1]], [[§9 Complex Projective Space#^prop-9-2\|Prop. §9.2]], [[§9 Complex Projective Space#^prop-9-3\|Prop. §9.3]], [[§13 Group Actions and Orbit Spaces#^ex-13-5\|Ex. §13.5]], [[§18 Projective Spaces as Smooth Manifolds#^def-18-1\|Def. §18.1]], [[§18 Projective Spaces as Smooth Manifolds#^def-18-2\|Def. §18.2]], [[§18 Projective Spaces as Smooth Manifolds#^prop-18-1\|Prop. §18.1]], [[§18 Projective Spaces as Smooth Manifolds#^thm-18-2\|Thm. §18.2]] |
| Exercise 1.44 | [[§99 Manifolds with Boundary#^def-99-5\|Def. §99.5]], [[§99 Manifolds with Boundary#^prop-99-5\|Prop. §99.5]] |
| Theorem 1.46 | [[§99 Manifolds with Boundary#^lem-99-2\|Lem. §99.2]], [[§99 Manifolds with Boundary#^prop-99-3\|Prop. §99.3]] |
| Proposition 2.5 | [[§19 Smooth Functions and Smooth Maps#^prop-19-2\|Prop. §19.2]] |
| Proposition 2.10 | [[§19 Smooth Functions and Smooth Maps#^lem-19-5\|Lem. §19.5]] |
| Proposition 2.15 | [[§19 Smooth Functions and Smooth Maps#^prop-19-7\|Prop. §19.7]] |
| Lemma 2.20 | [[§65 Partitions of Unity#^lem-65-3\|Lem. §65.3]] |
| Lemma 2.21 | [[§65 Partitions of Unity#^lem-65-3\|Lem. §65.3]] |
| Lemma 2.22 | [[§65 Partitions of Unity#^lem-65-3\|Lem. §65.3]] |
| Theorem 2.23 | [[§65 Partitions of Unity#^thm-65-7\|Thm. §65.7]] |
| Proposition 2.25 | [[§28 Derivations and the Abstract Tangent Space#^prop-28-3\|Prop. §28.3]], [[§56 Vector Fields#^cor-56-7\|Cor. §56.7]], [[§65 Partitions of Unity#^prop-65-8\|Prop. §65.8]] |
| Lemma 2.26 | [[§56 Vector Fields#^cor-56-8\|Cor. §56.8]] |
| Proposition 2.28 | [[§65 Partitions of Unity#^prop-65-13\|Prop. §65.13]], [[§65 Partitions of Unity#^lem-65-12\|Lem. §65.12]] |
| Lemma 3.1 | [[§28 Derivations and the Abstract Tangent Space#^lem-28-2\|Lem. §28.2]] |
| Proposition 3.2 | [[§25 The Geometric Tangent Space#^def-25-4\|Def. §25.4]], [[§25 The Geometric Tangent Space#^prop-25-9\|Prop. §25.9]], [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5\|Lem. §29.5]], [[§29 Coordinate Derivations and the Basis Theorem#^cor-29-7\|Cor. §29.7]], [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-9\|Thm. §29.9]] |
| Corollary 3.3 | [[§29 Coordinate Derivations and the Basis Theorem#^cor-29-7\|Cor. §29.7]], [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8\|Thm. §29.8]], [[§30 The Differential in Coordinates#^prop-30-5\|Prop. §30.5]] |
| Lemma 3.4 | [[§28 Derivations and the Abstract Tangent Space#^lem-28-2\|Lem. §28.2]] |
| Proposition 3.6 | [[§28 Derivations and the Abstract Tangent Space#^thm-28-6\|Thm. §28.6]], [[§28 Derivations and the Abstract Tangent Space#^cor-28-7\|Cor. §28.7]] |
| Proposition 3.8 | [[§28 Derivations and the Abstract Tangent Space#^prop-28-3\|Prop. §28.3]] |
| Proposition 3.9 | [[§28 Derivations and the Abstract Tangent Space#^lem-28-8\|Lem. §28.8]] |
| Proposition 3.10 | [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-10\|Thm. §29.10]] |
| Lemma 3.11 | [[§100 Tangent Spaces at Boundary Points#^prop-100-1\|Prop. §100.1]] |
| Proposition 3.12 | [[§100 Tangent Spaces at Boundary Points#^prop-100-1\|Prop. §100.1]] |
| Proposition 3.13 | [[§30 The Differential in Coordinates#^prop-30-5\|Prop. §30.5]], [[§30 The Differential in Coordinates#^cor-30-6\|Cor. §30.6]] |
| Proposition 3.14 | [[§31 Tangent Vectors as Velocities of Curves#^thm-31-7\|Thm. §31.7]], [[§31 Tangent Vectors as Velocities of Curves#^cor-31-8\|Cor. §31.8]], [[§36 Submersions#^ex-36-2\|Ex. §36.2]] |
| Proposition 3.15 | [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8\|Thm. §29.8]] |
| Proposition 3.18 | [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^prop-48-4\|Prop. §48.4]], [[§51 The Tangent Bundle#^def-51-4\|Def. §51.4]], [[§51 The Tangent Bundle#^def-51-5\|Def. §51.5]], [[§51 The Tangent Bundle#^prop-51-3\|Prop. §51.3]], [[§51 The Tangent Bundle#^prop-51-4\|Prop. §51.4]], [[§51 The Tangent Bundle#^prop-51-1\|Prop. §51.1]] |
| Proposition 3.23 | [[§31 Tangent Vectors as Velocities of Curves#^thm-31-4\|Thm. §31.4]] |
| Proposition 3.24 | [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5\|Cor. §31.5]] |
| Corollary 3.25 | [[§22 The Differential of a Map Between Vector Spaces#^thm-22-3\|Thm. §22.3]], [[§31 Tangent Vectors as Velocities of Curves#^cor-31-5\|Cor. §31.5]] |
| Proposition 4.1 | [[§36 Submersions#^cor-36-7\|Cor. §36.7]] |
| Theorem 4.5 | [[§35 Local Diffeomorphisms#^thm-35-2\|Thm. §35.2]] |
| Proposition 4.6 | [[§35 Local Diffeomorphisms#^cor-35-3\|Cor. §35.3]] |
| Proposition 4.8 | [[§35 Local Diffeomorphisms#^thm-35-2\|Thm. §35.2]], [[§36 Submersions#^prop-36-1\|Prop. §36.1]] |
| Theorem 4.12 | [[§36 Submersions#^thm-36-6\|Thm. §36.6]], [[§40 Immersions#^thm-40-1\|Thm. §40.1]] |
| Example 4.20 | [[§41 Embeddings#^prop-41-18\|Prop. §41.18]] |
| Lemma 4.21 | [[§41 Embeddings#^lem-41-17\|Lem. §41.17]] |
| Proposition 4.22 | [[§41 Embeddings#^thm-41-11\|Thm. §41.11]], [[§41 Embeddings#^cor-41-12\|Cor. §41.12]] |
| Proposition 4.28 | [[§36 Submersions#^cor-36-9\|Cor. §36.9]] |
| Problem 4-5 | [[§18 Projective Spaces as Smooth Manifolds#^prop-18-4\|Prop. §18.4]], [[§47 The Hopf Fibration#^ex-47-1\|Ex. §47.1]], [[§47 The Hopf Fibration#^ex-47-2\|Ex. §47.2]] |
| Proposition 4.33 | [[§96 The Degree of a Map#^prop-96-1\|Prop. §96.1]] |
| Proposition 5.2 | [[§41 Embeddings#^thm-41-1\|Thm. §41.1]], [[§41 Embeddings#^thm-41-5\|Thm. §41.5]] |
| Proposition 5.5 | [[§41 Embeddings#^prop-41-16\|Prop. §41.16]] |
| Theorem 5.8 | [[§37 Regular Submanifolds#^def-37-2\|Def. §37.2]], [[§37 Regular Submanifolds#^def-37-3\|Def. §37.3]], [[§37 Regular Submanifolds#^prop-37-3\|Prop. §37.3]], [[§41 Embeddings#^thm-41-5\|Thm. §41.5]] |
| Theorem 5.11 | [[§99 Manifolds with Boundary#^prop-99-4\|Prop. §99.4]], [[§100 Tangent Spaces at Boundary Points#^prop-100-2\|Prop. §100.2]] |
| Corollary 5.14 | [[§7 The Regular Value Theorem#^thm-7-6\|Thm. §7.6]], [[§20 Manifolds in Euclidean Space#^prop-20-2\|Prop. §20.2]], [[§38 The Regular Value Theorem for Manifolds#^thm-38-2\|Thm. §38.2]] |
| Corollary 5.30 | [[§37 Regular Submanifolds#^lem-37-5\|Lem. §37.5]] |
| Theorem 5.31 | [[§41 Embeddings#^thm-41-5\|Thm. §41.5]] |
| Lemma 5.34 | [[§65 Partitions of Unity#^prop-65-10\|Prop. §65.10]], [[§37 Regular Submanifolds#^lem-37-8\|Lem. §37.8]] |
| Proposition 5.35 | [[§37 Regular Submanifolds#^prop-37-9\|Prop. §37.9]] |
| Proposition 5.37 | [[§25 The Geometric Tangent Space#^def-25-1\|Def. §25.1]], [[§25 The Geometric Tangent Space#^cor-25-4\|Cor. §25.4]], [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-9\|Thm. §29.9]], [[§37 Regular Submanifolds#^prop-37-9\|Prop. §37.9]] |
| Proposition 5.38 | [[§25 The Geometric Tangent Space#^thm-25-3\|Thm. §25.3]], [[§25 The Geometric Tangent Space#^cor-25-4\|Cor. §25.4]], [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-9\|Thm. §29.9]], [[§38 The Regular Value Theorem for Manifolds#^thm-38-2\|Thm. §38.2]] |
| Proposition 5.41 | [[§100 Tangent Spaces at Boundary Points#^def-100-1\|Def. §100.1]], [[§100 Tangent Spaces at Boundary Points#^lem-100-3\|Lem. §100.3]], [[§100 Tangent Spaces at Boundary Points#^prop-100-5\|Prop. §100.5]] |
| Proposition 5.47 | [[§66 The Whitney Embedding Theorem#^prop-66-9\|Prop. §66.9]] |
| Problem 5-6 | [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^def-48-5\|Def. §48.5]], [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^prop-48-4\|Prop. §48.4]], [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^def-48-7\|Def. §48.7]], [[§48 The Normal Bundle of a Submanifold of Euclidean Space#^prop-48-5\|Prop. §48.5]] |
| Exercise 6.1 | [[§62 Sets of Measure Zero#^lem-62-1\|Lem. §62.1]] |
| Proposition 6.1 | [[§62 Sets of Measure Zero#^lem-62-1\|Lem. §62.1]] |
| Lemma 6.2 | [[§62 Sets of Measure Zero#^lem-62-5\|Lem. §62.5]] |
| Proposition 6.5 | [[§62 Sets of Measure Zero#^lem-62-2\|Lem. §62.2]] |
| Lemma 6.6 | [[§62 Sets of Measure Zero#^def-62-3\|Def. §62.3]], [[§62 Sets of Measure Zero#^prop-62-4\|Prop. §62.4]] |
| Exercise 6.7 | [[§62 Sets of Measure Zero#^prop-62-4\|Prop. §62.4]] |
| Lemma 6.7 | [[§62 Sets of Measure Zero#^prop-62-4\|Prop. §62.4]] |
| Theorem 6.10 | [[§63 Sard's Theorem#^lem-63-1\|Lem. §63.1]], [[§63 Sard's Theorem#^lem-63-2\|Lem. §63.2]], [[§63 Sard's Theorem#^thm-63-3\|Thm. §63.3]] |
| Corollary 6.11 | [[§63 Sard's Theorem#^cor-63-4\|Cor. §63.4]] |
| Lemma 6.13 | [[§66 The Whitney Embedding Theorem#^lem-66-2\|Lem. §66.2]], [[§66 The Whitney Embedding Theorem#^lem-66-3\|Lem. §66.3]], [[§66 The Whitney Embedding Theorem#^lem-66-4\|Lem. §66.4]], [[§66 The Whitney Embedding Theorem#^lem-66-5\|Lem. §66.5]] |
| Lemma 6.14 | [[§66 The Whitney Embedding Theorem#^lem-66-8\|Lem. §66.8]] |
| Theorem 6.15 | [[§66 The Whitney Embedding Theorem#^lem-66-1\|Lem. §66.1]], [[§66 The Whitney Embedding Theorem#^thm-66-6\|Thm. §66.6]], [[§66 The Whitney Embedding Theorem#^prop-66-7\|Prop. §66.7]], [[§66 The Whitney Embedding Theorem#^prop-66-9\|Prop. §66.9]], [[§66 The Whitney Embedding Theorem#^thm-66-11\|Thm. §66.11]] |
| Theorem 6.18 | [[§66 The Whitney Embedding Theorem#^thm-66-6\|Thm. §66.6]], [[§66 The Whitney Embedding Theorem#^thm-66-11\|Thm. §66.11]], [[§66 The Whitney Embedding Theorem#^prop-66-10\|Prop. §66.10]] |
| Theorem 6.35 | [[§64 Parametric Transversality#^thm-64-1\|Thm. §64.1]], [[§64 Parametric Transversality#^cor-64-2\|Cor. §64.2]] |
| Problem 6-2 | [[§66 The Whitney Embedding Theorem#^lem-66-4\|Lem. §66.4]], [[§66 The Whitney Embedding Theorem#^lem-66-5\|Lem. §66.5]], [[§66 The Whitney Embedding Theorem#^thm-66-6\|Thm. §66.6]] |
| Theorem 6.30 | [[§26 Transversality#^thm-26-1\|Thm. §26.1]], [[§26 Transversality#^def-26-3\|Def. §26.3]], [[§26 Transversality#^prop-26-5\|Prop. §26.5]], [[§39 Transversality and Lagrange Multipliers#^thm-39-1\|Thm. §39.1]], [[§39 Transversality and Lagrange Multipliers#^cor-39-5\|Cor. §39.5]], [[§39 Transversality and Lagrange Multipliers#^thm-39-9\|Thm. §39.9]] |
| Example 7.3 | [[§11 Topological Groups and Classical Matrix Groups#^prop-11-4\|Prop. §11.4]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1\|Prop. §60.1]] |
| Theorem 7.5 | [[§61 Lie Group Morphisms and Linear Groups#^cor-61-4\|Cor. §61.4]] |
| Proposition 7.11 | [[§61 Lie Group Morphisms and Linear Groups#^prop-61-5\|Prop. §61.5]] |
| Proposition 7.26 | [[§14 Homogeneous Spaces#^def-14-4\|Def. §14.4]] |
| Example 7.27 | [[§11 Topological Groups and Classical Matrix Groups#^prop-11-6\|Prop. §11.6]], [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6\|Thm. §12.6]], [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^ex-23-1\|Ex. §23.1]], [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^cor-23-3\|Cor. §23.3]], [[§25 The Geometric Tangent Space#^thm-25-5\|Thm. §25.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1\|Prop. §60.1]] |
| Example 7.28 | [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6\|Thm. §12.6]], [[§25 The Geometric Tangent Space#^thm-25-5\|Thm. §25.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1\|Prop. §60.1]] |
| Example 7.29 | [[§11 Topological Groups and Classical Matrix Groups#^def-11-9\|Def. §11.9]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-11\|Def. §11.11]], [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6\|Thm. §12.6]], [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^ex-23-3\|Ex. §23.3]], [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^cor-23-6\|Cor. §23.6]], [[§25 The Geometric Tangent Space#^thm-25-5\|Thm. §25.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1\|Prop. §60.1]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-10\|Def. §11.10]] |
| Example 7.30 | [[§11 Topological Groups and Classical Matrix Groups#^def-11-9\|Def. §11.9]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-11\|Def. §11.11]], [[§12 The Classical Groups Are Topological Manifolds#^thm-12-6\|Thm. §12.6]], [[§25 The Geometric Tangent Space#^thm-25-5\|Thm. §25.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1\|Prop. §60.1]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-10\|Def. §11.10]] |
| Problem 7-2 | [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-2\|Prop. §60.2]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-3\|Prop. §60.3]] |
| Problem 7-4 | [[§12 The Classical Groups Are Topological Manifolds#^prop-12-1\|Prop. §12.1]], [[§12 The Classical Groups Are Topological Manifolds#^cor-12-2\|Cor. §12.2]] |
| Problem 7-22 | [[§43 The Unit Quaternions and SU(2)#^def-43-1\|Def. §43.1]], [[§43 The Unit Quaternions and SU(2)#^def-43-2\|Def. §43.2]], [[§43 The Unit Quaternions and SU(2)#^def-43-3\|Def. §43.3]] |
| Proposition 8.1 | [[§56 Vector Fields#^prop-56-1\|Prop. §56.1]] |
| Proposition 8.14 | [[§56 Vector Fields#^lem-56-14\|Lem. §56.14]] |
| Proposition 8.15 | [[§56 Vector Fields#^prop-56-13\|Prop. §56.13]] |
| Proposition 8.16 | [[§59 Related Vector Fields#^prop-59-1\|Prop. §59.1]] |
| Proposition 8.19 | [[§59 Related Vector Fields#^prop-59-2\|Prop. §59.2]] |
| Corollary 8.21 | [[§59 Related Vector Fields#^prop-59-2\|Prop. §59.2]] |
| Proposition 8.23 | [[§59 Related Vector Fields#^prop-59-6\|Prop. §59.6]] |
| Lemma 8.25 | [[§58 Lie Bracket and Lie Algebra#^lem-58-1\|Lem. §58.1]] |
| Proposition 8.26 | [[§58 Lie Bracket and Lie Algebra#^prop-58-2\|Prop. §58.2]] |
| Proposition 8.28 | [[§58 Lie Bracket and Lie Algebra#^cor-58-5\|Cor. §58.5]] |
| Proposition 8.30 | [[§59 Related Vector Fields#^prop-59-3\|Prop. §59.3]] |
| Corollary 8.31 | [[§59 Related Vector Fields#^cor-59-4\|Cor. §59.4]] |
| Corollary 8.32 | [[§59 Related Vector Fields#^prop-59-7\|Prop. §59.7]] |
| Proposition 8.33 | [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6\|Cor. §60.6]] |
| Theorem 8.37 | [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5\|Def. §60.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^lem-60-7\|Lem. §60.7]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8\|Prop. §60.8]], [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9\|Thm. §60.9]] |
| Proposition 8.41 | [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8\|Thm. §61.8]] |
| Theorem 8.44 | [[§61 Lie Group Morphisms and Linear Groups#^lem-61-2\|Lem. §61.2]], [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3\|Prop. §61.3]] |
| Theorem 8.46 | [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8\|Thm. §61.8]] |
| Problem 8-15 | [[§65 Partitions of Unity#^thm-65-11\|Thm. §65.11]], [[§59 Related Vector Fields#^lem-59-10\|Lem. §59.10]], [[§65 Partitions of Unity#^ex-65-7\|Ex. §65.7]] |
| Example 9.1 | [[§68 Local Existence and Uniqueness#^ex-68-1\|Ex. §68.1]] |
| Proposition 9.2 | [[§68 Local Existence and Uniqueness#^thm-68-2\|Thm. §68.2]] |
| Lemma 9.3 | [[§67 Integral Curves#^lem-67-4\|Lem. §67.4]] |
| Lemma 9.4 | [[§67 Integral Curves#^lem-67-4\|Lem. §67.4]] |
| Proposition 9.6 | [[§67 Integral Curves#^lem-67-5\|Lem. §67.5]], [[§70 Complete Vector Fields#^prop-70-10\|Prop. §70.10]] |
| Proposition 9.7 | [[§70 Complete Vector Fields#^thm-70-9\|Thm. §70.9]] |
| Example 9.10 | [[§69 Maximal Integral Curves and Flows#^ex-69-1\|Ex. §69.1]] |
| Theorem 9.12 | [[§68 Local Existence and Uniqueness#^prop-68-3\|Prop. §68.3]], [[§69 Maximal Integral Curves and Flows#^thm-69-4\|Thm. §69.4]], [[§69 Maximal Integral Curves and Flows#^def-69-1\|Def. §69.1]], [[§69 Maximal Integral Curves and Flows#^prop-69-1\|Prop. §69.1]], [[§69 Maximal Integral Curves and Flows#^lem-69-3\|Lem. §69.3]], [[§69 Maximal Integral Curves and Flows#^prop-69-5\|Prop. §69.5]], [[§70 Complete Vector Fields#^prop-70-7\|Prop. §70.7]], [[§69 Maximal Integral Curves and Flows#^lem-69-7\|Lem. §69.7]], [[§69 Maximal Integral Curves and Flows#^def-69-2\|Def. §69.2]] |
| Lemma 9.15 | [[§70 Complete Vector Fields#^lem-70-1\|Lem. §70.1]] |
| Theorem 9.16 | [[§70 Complete Vector Fields#^cor-70-6\|Cor. §70.6]] |
| Corollary 9.17 | [[§70 Complete Vector Fields#^thm-70-2\|Thm. §70.2]] |
| Theorem 9.18 | [[§70 Complete Vector Fields#^thm-70-11\|Thm. §70.11]] |
| Lemma 9.19 | [[§70 Complete Vector Fields#^thm-70-4\|Thm. §70.4]], [[§70 Complete Vector Fields#^cor-70-5\|Cor. §70.5]], [[§70 Complete Vector Fields#^lem-70-3\|Lem. §70.3]] |
| Theorem 9.22 | [[§72 Lie Derivatives#^lem-72-4\|Lem. §72.4]] |
| Theorem 9.34 | [[§100 Tangent Spaces at Boundary Points#^thm-100-6\|Thm. §100.6]] |
| Lemma 9.36 | [[§72 Lie Derivatives#^lem-72-3\|Lem. §72.3]] |
| Theorem 9.38 | [[§72 Lie Derivatives#^thm-72-5\|Thm. §72.5]] |
| Corollary 9.39 | [[§72 Lie Derivatives#^cor-72-6\|Cor. §72.6]] |
| Proposition 9.41 | [[§72 Lie Derivatives#^prop-72-7\|Prop. §72.7]] |
| Theorem 9.42 | [[§72 Lie Derivatives#^thm-72-8\|Thm. §72.8]] |
| Corollary 9.43 | [[§72 Lie Derivatives#^cor-72-9\|Cor. §72.9]] |
| Theorem 9.44 | [[§72 Lie Derivatives#^thm-72-8\|Thm. §72.8]] |
| Problem 9-1 | [[§68 Local Existence and Uniqueness#^cor-68-4\|Cor. §68.4]], [[§69 Maximal Integral Curves and Flows#^prop-69-2\|Prop. §69.2]] |
| Problem 9-6 | [[§70 Complete Vector Fields#^thm-70-4\|Thm. §70.4]], [[§70 Complete Vector Fields#^cor-70-5\|Cor. §70.5]] |
| Problem 9-18 | [[§72 Lie Derivatives#^ex-72-2\|Ex. §72.2]] |
| Example 10.3 | [[§46 Examples of Fibrations#^ex-46-2\|Ex. §46.2]] |
| Lemma 10.6 | [[§80 Differential Forms on Manifolds#^prop-80-3\|Prop. §80.3]] |
| Proposition 11.1 | [[§21 Linear Algebra Toolkit#^def-21-1\|Def. §21.1]], [[§21 Linear Algebra Toolkit#^def-21-2\|Def. §21.2]], [[§21 Linear Algebra Toolkit#^prop-21-2\|Prop. §21.2]] |
| Proposition 11.4 | [[§21 Linear Algebra Toolkit#^def-21-3\|Def. §21.3]], [[§21 Linear Algebra Toolkit#^prop-21-4\|Prop. §21.4]] |
| Proposition 11.8 | [[§21 Linear Algebra Toolkit#^prop-21-3\|Prop. §21.3]] |
| Proposition 11.9 | [[§52 The Cotangent Bundle#^def-52-4\|Def. §52.4]], [[§52 The Cotangent Bundle#^def-52-5\|Def. §52.5]], [[§52 The Cotangent Bundle#^prop-52-1\|Prop. §52.1]], [[§52 The Cotangent Bundle#^prop-52-2\|Prop. §52.2]], [[§52 The Cotangent Bundle#^cor-52-3\|Cor. §52.3]] |
| Proposition 11.11 | [[§53 One-Forms#^prop-53-1\|Prop. §53.1]] |
| Proposition 11.20 | [[§32 The Cotangent Space#^cor-32-3\|Cor. §32.3]] |
| Proposition 11.25 | [[§34 The Cotangent Space from Germs#^prop-34-7\|Prop. §34.7]], [[§53 One-Forms#^cor-53-7\|Cor. §53.7]] |
| Example 11.36 | [[§83 The First Cohomology of the Circle#^ex-83-2\|Ex. §83.2]] |
| Problem 11-4 | [[§28 Derivations and the Abstract Tangent Space#^def-28-3\|Def. §28.3]], [[§28 Derivations and the Abstract Tangent Space#^def-28-4\|Def. §28.4]], [[§34 The Cotangent Space from Germs#^prop-34-1\|Prop. §34.1]], [[§34 The Cotangent Space from Germs#^prop-34-2\|Prop. §34.2]], [[§34 The Cotangent Space from Germs#^thm-34-4\|Thm. §34.4]] |
| Corollary 11.50 | [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-11\|Lem. §89.11]] |
| Exercise 12.17 | [[§75 Multilinear Algebra#^lem-75-1\|Lem. §75.1]] |
| Proposition 12.25 | [[§81 The Exterior Derivative#^lem-81-6\|Lem. §81.6]] |
| Lemma 12.30 | [[§86 Lie Derivatives of Forms#^lem-86-3\|Lem. §86.3]] |
| Proposition 12.32 | [[§86 Lie Derivatives of Forms#^thm-86-6\|Thm. §86.6]] |
| Corollary 12.33 | [[§87 Cartan's Magic Formula#^lem-87-11\|Lem. §87.11]] |
| Proposition 12.36 | [[§86 Lie Derivatives of Forms#^thm-86-6\|Thm. §86.6]], [[§86 Lie Derivatives of Forms#^cor-86-7\|Cor. §86.7]] |
| Theorem 12.37 | [[§86 Lie Derivatives of Forms#^cor-86-7\|Cor. §86.7]] |
| Lemma 14.1 | [[§75 Multilinear Algebra#^lem-75-2\|Lem. §75.2]] |
| Proposition 14.3 | [[§77 The Wedge Product#^lem-77-2\|Lem. §77.2]] |
| Lemma 14.7 | [[§75 Multilinear Algebra#^lem-75-5\|Lem. §75.5]] |
| Proposition 14.8 | [[§75 Multilinear Algebra#^prop-75-6\|Prop. §75.6]] |
| Proposition 14.9 | [[§79 Pullbacks of Linear Forms#^prop-79-3\|Prop. §79.3]] |
| Proposition 14.11 | [[§78 Properties of the Wedge Product#^lem-78-2\|Lem. §78.2]], [[§78 Properties of the Wedge Product#^prop-78-4\|Prop. §78.4]] |
| Lemma 14.13 | [[§84 Contraction by Vector Fields#^def-84-1\|Def. §84.1]], [[§87 Cartan's Magic Formula#^lem-87-1\|Lem. §87.1]] |
| Exercise 14.14 | [[§80 Differential Forms on Manifolds#^prop-80-3\|Prop. §80.3]] |
| Lemma 14.16 | [[§79 Pullbacks of Linear Forms#^prop-79-2\|Prop. §79.2]], [[§79 Pullbacks of Linear Forms#^prop-79-4\|Prop. §79.4]], [[§80 Differential Forms on Manifolds#^prop-80-7\|Prop. §80.7]] |
| Example 14.18 | [[§80 Differential Forms on Manifolds#^ex-80-1\|Ex. §80.1]] |
| Example 14.19 | [[§80 Differential Forms on Manifolds#^ex-80-2\|Ex. §80.2]] |
| Proposition 14.20 | [[§79 Pullbacks of Linear Forms#^prop-79-2\|Prop. §79.2]], [[§80 Differential Forms on Manifolds#^cor-80-8\|Cor. §80.8]] |
| Corollary 14.21 | [[§80 Differential Forms on Manifolds#^cor-80-8\|Cor. §80.8]] |
| Proposition 14.23 | [[§81 The Exterior Derivative#^prop-81-5\|Prop. §81.5]] |
| Theorem 14.24 | [[§81 The Exterior Derivative#^def-81-1\|Def. §81.1]], [[§81 The Exterior Derivative#^thm-81-10\|Thm. §81.10]], [[§81 The Exterior Derivative#^def-81-3\|Def. §81.3]], [[§81 The Exterior Derivative#^lem-81-7\|Lem. §81.7]], [[§81 The Exterior Derivative#^cor-81-8\|Cor. §81.8]] |
| Proposition 14.26 | [[§81 The Exterior Derivative#^def-81-1\|Def. §81.1]], [[§81 The Exterior Derivative#^thm-81-10\|Thm. §81.10]] |
| Example 14.27 | [[§81 The Exterior Derivative#^ex-81-1\|Ex. §81.1]] |
| Proposition 14.29 | [[§84 Contraction by Vector Fields#^thm-84-5\|Thm. §84.5]] |
| Proposition 14.32 | [[§84 Contraction by Vector Fields#^thm-84-6\|Thm. §84.6]], [[§88 Symplectic and Hamiltonian Vector Fields#^lem-88-9\|Lem. §88.9]] |
| Proposition 14.33 | [[§86 Lie Derivatives of Forms#^thm-86-6\|Thm. §86.6]] |
| Theorem 14.35 | [[§87 Cartan's Magic Formula#^thm-87-2\|Thm. §87.2]] |
| Corollary 14.36 | [[§86 Lie Derivatives of Forms#^thm-86-6\|Thm. §86.6]], [[§87 Cartan's Magic Formula#^cor-87-3\|Cor. §87.3]] |
| Proposition 15.3 | [[§92 Orientation Forms#^prop-92-7\|Prop. §92.7]], [[§92 Orientation Forms#^def-92-3\|Def. §92.3]] |
| Proposition 15.5 | [[§92 Orientation Forms#^lem-92-1\|Lem. §92.1]], [[§92 Orientation Forms#^prop-92-2\|Prop. §92.2]], [[§92 Orientation Forms#^cor-92-3\|Cor. §92.3]], [[§93 Orientation-Preserving Maps#^lem-93-1\|Lem. §93.1]] |
| Proposition 15.6 | [[§90 Orientability#^def-90-3\|Def. §90.3]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3\|Lem. §91.3]], [[§92 Orientation Forms#^lem-92-1\|Lem. §92.1]] |
| Proposition 15.9 | [[§92 Orientation Forms#^prop-92-4\|Prop. §92.4]] |
| Proposition 15.11 | [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6\|Lem. §91.6]] |
| Exercise 15.13 | [[§93 Orientation-Preserving Maps#^lem-93-3\|Lem. §93.3]], [[§93 Orientation-Preserving Maps#^lem-93-8\|Lem. §93.8]] |
| Exercise 15.14 | [[§91 Integration of Forms on Oriented Manifolds#^lem-91-1\|Lem. §91.1]] |
| Proposition 15.19 | [[§92 Orientation Forms#^ex-92-2\|Ex. §92.2]] |
| Proposition 15.21 | [[§92 Orientation Forms#^ex-92-1\|Ex. §92.1]] |
| Proposition 15.23 | [[§92 Orientation Forms#^ex-92-1\|Ex. §92.1]] |
| Problem 15-2 | [[§93 Orientation-Preserving Maps#^prop-93-7\|Prop. §93.7]] |
| Problem 15-3 | [[§93 Orientation-Preserving Maps#^ex-93-1\|Ex. §93.1]] |
| Proposition 15.24 | [[§101 Orientation of Manifolds with Boundary#^prop-101-1\|Prop. §101.1]], [[§101 Orientation of Manifolds with Boundary#^cor-101-3\|Cor. §101.3]] |
| Example 15.26 | [[§101 Orientation of Manifolds with Boundary#^lem-101-2\|Lem. §101.2]] |
| Proposition 16.1 | [[§90 Orientability#^prop-90-2\|Prop. §90.2]] |
| Proposition 16.3 | [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2\|Thm. §91.2]] |
| Proposition 16.5 | [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5\|Prop. §91.5]] |
| Proposition 16.6 | [[§94 Integration on Top-Degree Cohomology#^prop-94-7\|Prop. §94.7]], [[§93 Orientation-Preserving Maps#^cor-93-6\|Cor. §93.6]], [[§94 Integration on Top-Degree Cohomology#^lem-94-8\|Lem. §94.8]] |
| Proposition 16.8 | [[§98 Applications of the Degree#^lem-98-6\|Lem. §98.6]] |
| Example 16.9 | [[§98 Applications of the Degree#^lem-98-6\|Lem. §98.6]] |
| Theorem 16.11 | [[§94 Integration on Top-Degree Cohomology#^lem-94-2\|Lem. §94.2]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4\|Prop. §94.4]], [[§102 Stokes' Theorem#^thm-102-1\|Thm. §102.1]] |
| Example 16.12 | [[§102 Stokes' Theorem#^ex-102-1\|Ex. §102.1]] |
| Corollary 16.13 | [[§94 Integration on Top-Degree Cohomology#^prop-94-4\|Prop. §94.4]], [[§94 Integration on Top-Degree Cohomology#^cor-94-5\|Cor. §94.5]] |
| Theorem 16.34 | [[§73 Stokes' Theorem in Calculus III#^thm-73-2\|Thm. §73.2]] |
| Problem 16-5 | [[§97 Properties of the Degree#^prop-97-6\|Prop. §97.6]] |
| Problem 16-6 | [[§97 Properties of the Degree#^thm-97-7\|Thm. §97.7]], [[§97 Properties of the Degree#^ex-97-2\|Ex. §97.2]] |
| Example 17.1 | [[§83 The First Cohomology of the Circle#^ex-83-2\|Ex. §83.2]] |
| Proposition 17.2 | [[§82 De Rham Cohomology#^prop-82-2\|Prop. §82.2]] |
| Corollary 17.4 | [[§82 De Rham Cohomology#^prop-82-2\|Prop. §82.2]] |
| Proposition 17.5 | [[§82 De Rham Cohomology#^prop-82-3\|Prop. §82.3]] |
| Proposition 17.6 | [[§82 De Rham Cohomology#^prop-82-3\|Prop. §82.3]] |
| Lemma 17.9 | [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1\|Lem. §89.1]] |
| Proposition 17.10 | [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-5\|Thm. §89.5]], [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-1\|Lem. §89.1]] |
| Theorem 17.11 | [[§89 Homotopy Invariance of De Rham Cohomology#^thm-89-8\|Thm. §89.8]] |
| Theorem 17.13 | [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-9\|Cor. §89.9]] |
| Theorem 17.14 | [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-10\|Cor. §89.10]] |
| Corollary 17.15 | [[§89 Homotopy Invariance of De Rham Cohomology#^lem-89-11\|Lem. §89.11]] |
| Theorem 17.21 | [[§83 The First Cohomology of the Circle#^prop-83-4\|Prop. §83.4]] |
| Theorem 17.26 | [[§2 Topological Manifolds#^thm-2-1\|Thm. §2.1]] |
| Lemma 17.27 | [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-2\|Lem. §95.2]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^prop-95-5\|Prop. §95.5]] |
| Theorem 17.30 | [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6\|Lem. §95.6]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8\|Thm. §95.8]] |
| Theorem 17.31 | [[§83 The First Cohomology of the Circle#^thm-83-5\|Thm. §83.5]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7\|Prop. §94.7]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10\|Cor. §95.10]] |
| Theorem 17.35 | [[§96 The Degree of a Map#^def-96-1\|Def. §96.1]], [[§96 The Degree of a Map#^lem-96-4\|Lem. §96.4]], [[§96 The Degree of a Map#^thm-96-6\|Thm. §96.6]], [[§96 The Degree of a Map#^lem-96-5\|Lem. §96.5]] |
| Proposition 17.36 | [[§97 Properties of the Degree#^prop-97-3\|Prop. §97.3]], [[§97 Properties of the Degree#^prop-97-2\|Prop. §97.2]], [[§97 Properties of the Degree#^lem-97-1\|Lem. §97.1]] |
| Problem 17-12 | [[§97 Properties of the Degree#^prop-97-4\|Prop. §97.4]], [[§97 Properties of the Degree#^ex-97-5\|Ex. §97.5]] |
| Theorem 17.38 | [[§103 Applications of Stokes' Theorem#^thm-103-1\|Thm. §103.1]] |
| Theorem 17.39 | [[§103 Applications of Stokes' Theorem#^thm-103-3\|Thm. §103.3]] |
| Example 19.1 | [[§59 Related Vector Fields#^ex-59-2\|Ex. §59.2]] |
| Proposition 19.3 | [[§59 Related Vector Fields#^cor-59-9\|Cor. §59.9]] |
| Proposition 19.8 | [[§84 Contraction by Vector Fields#^prop-84-8\|Prop. §84.8]] |
| Theorem 19.12 | [[§89 Homotopy Invariance of De Rham Cohomology#^prop-89-12\|Prop. §89.12]] |
| Theorem 20.1 | [[§71 The Exponential Map#^prop-71-1\|Prop. §71.1]], [[§71 The Exponential Map#^prop-71-3\|Prop. §71.3]] |
| Proposition 20.2 | [[§71 The Exponential Map#^thm-71-12\|Thm. §71.12]], [[§71 The Exponential Map#^lem-71-5\|Lem. §71.5]] |
| Example 20.4 | [[§71 The Exponential Map#^thm-71-12\|Thm. §71.12]] |
| Proposition 20.5 | [[§71 The Exponential Map#^prop-71-2\|Prop. §71.2]] |
| Proposition 20.8 | [[§71 The Exponential Map#^cor-71-4\|Cor. §71.4]], [[§71 The Exponential Map#^prop-71-13\|Prop. §71.13]], [[§71 The Exponential Map#^cor-71-10\|Cor. §71.10]] |
| Problem 20-8 | [[§71 The Exponential Map#^rem-71-1\|Rem. Warning in §71]] |
| Lemma 21.1 | [[§13 Group Actions and Orbit Spaces#^lem-13-2\|Lem. §13.2]], [[§13 Group Actions and Orbit Spaces#^lem-13-3\|Lem. §13.3]], [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-1\|Prop. §15.1]] |
| Example 21.3 | [[§13 Group Actions and Orbit Spaces#^ex-13-8\|Ex. §13.8]] |
| Proposition 21.4 | [[§13 Group Actions and Orbit Spaces#^def-13-4\|Def. §13.4]], [[§13 Group Actions and Orbit Spaces#^cor-13-4\|Cor. §13.4]], [[§13 Group Actions and Orbit Spaces#^thm-13-5\|Thm. §13.5]] |
| Corollary 21.6 | [[§13 Group Actions and Orbit Spaces#^cor-13-4\|Cor. §13.4]], [[§13 Group Actions and Orbit Spaces#^thm-13-5\|Thm. §13.5]], [[§13 Group Actions and Orbit Spaces#^prop-13-6\|Prop. §13.6]] |
| Example 21.14 | [[§15 The Topology of G∕H and Real Grassmannians#^ex-15-1\|Ex. §15.1]] |
| Example 21.15 | [[§14 Homogeneous Spaces#^def-14-1\|Def. §14.1]], [[§14 Homogeneous Spaces#^def-14-2\|Def. §14.2]], [[§14 Homogeneous Spaces#^ex-14-5\|Ex. §14.5]] |
| Theorem 21.17 | [[§14 Homogeneous Spaces#^def-14-5\|Def. §14.5]], [[§14 Homogeneous Spaces#^def-14-6\|Def. §14.6]], [[§14 Homogeneous Spaces#^lem-14-3\|Lem. §14.3]], [[§14 Homogeneous Spaces#^def-14-7\|Def. §14.7]], [[§14 Homogeneous Spaces#^prop-14-4\|Prop. §14.4]], [[§15 The Topology of G∕H and Real Grassmannians#^def-15-1\|Def. §15.1]], [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-1\|Prop. §15.1]], [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-2\|Cor. §15.2]], [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-5\|Cor. §15.5]] |
| Theorem 21.18 | [[§14 Homogeneous Spaces#^thm-14-2\|Thm. §14.2]], [[§14 Homogeneous Spaces#^lem-14-5\|Lem. §14.5]], [[§15 The Topology of G∕H and Real Grassmannians#^thm-15-3\|Thm. §15.3]] |
| Example 21.19 | [[§14 Homogeneous Spaces#^ex-14-5\|Ex. §14.5]] |
| Theorem 21.20 | [[§15 The Topology of G∕H and Real Grassmannians#^def-15-2\|Def. §15.2]], [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-4\|Prop. §15.4]] |
| Example 21.21 | [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-6\|Prop. §15.6]], [[§15 The Topology of G∕H and Real Grassmannians#^prop-15-7\|Prop. §15.7]], [[§15 The Topology of G∕H and Real Grassmannians#^cor-15-8\|Cor. §15.8]] |
| Proposition 21.34 | [[§16 The Classical Groups#^thm-16-2\|Thm. §16.2]] |
| Proposition 21.35 | [[§16 The Classical Groups#^prop-16-1\|Prop. §16.1]], [[§16 The Classical Groups#^thm-16-2\|Thm. §16.2]] |
| Proposition 22.16 | [[§88 Symplectic and Hamiltonian Vector Fields#^cor-88-4\|Cor. §88.4]] |
| Proposition 22.17 | [[§88 Symplectic and Hamiltonian Vector Fields#^prop-88-1\|Prop. §88.1]], [[§88 Symplectic and Hamiltonian Vector Fields#^prop-88-5\|Prop. §88.5]], [[§88 Symplectic and Hamiltonian Vector Fields#^cor-88-6\|Cor. §88.6]] |
| Proposition 22.19 | [[§88 Symplectic and Hamiltonian Vector Fields#^lem-88-8\|Lem. §88.8]], [[§88 Symplectic and Hamiltonian Vector Fields#^thm-88-10\|Thm. §88.10]] |
| Example A.4 | [[§1 Point-Set Topology Review#^ex-1-2\|Ex. §1.2]] |
| Example A.5 | [[§1 Point-Set Topology Review#^ex-1-4\|Ex. §1.4]], [[§1 Point-Set Topology Review#^prop-1-6\|Prop. §1.6]] |
| Proposition A.16 | [[§62 Sets of Measure Zero#^lem-62-3\|Lem. §62.3]] |
| Proposition A.17 | [[§3 Subspaces and Products#^prop-3-3\|Prop. §3.3]], [[§3 Subspaces and Products#^cor-3-4\|Cor. §3.4]] |
| Lemma A.19 | [[§1 Point-Set Topology Review#^prop-1-5\|Prop. §1.5]] |
| Proposition A.23 | [[§3 Subspaces and Products#^thm-3-10\|Thm. §3.10]], [[§3 Subspaces and Products#^cor-3-11\|Cor. §3.11]] |
| Theorem A.27 | [[§4 Quotient Spaces and Open Maps#^prop-4-5\|Prop. §4.5]], [[§5 Quotient Maps#^thm-5-1\|Thm. §5.1]], [[§5 Quotient Maps#^cor-5-4\|Cor. §5.4]], [[§5 Quotient Maps#^lem-5-9\|Lem. §5.9]], [[§5 Quotient Maps#^lem-5-10\|Lem. §5.10]] |
| Theorem A.30 | [[§5 Quotient Maps#^thm-5-1\|Thm. §5.1]], [[§5 Quotient Maps#^cor-5-3\|Cor. §5.3]] |
| Theorem A.31 | [[§5 Quotient Maps#^prop-5-5\|Prop. §5.5]] |
| Proposition A.39 | [[§1 Point-Set Topology Review#^prop-1-7\|Prop. §1.7]] |
| Proposition A.41 | [[§1 Point-Set Topology Review#^prop-1-7\|Prop. §1.7]] |
| Proposition A.43 | [[§1 Point-Set Topology Review#^prop-1-7\|Prop. §1.7]] |
| Proposition A.45 | [[§1 Point-Set Topology Review#^prop-1-8\|Prop. §1.8]] |
| Proposition A.50 | [[§1 Point-Set Topology Review#^prop-1-8\|Prop. §1.8]] |
| Lemma A.52 | [[§1 Point-Set Topology Review#^prop-1-8\|Prop. §1.8]] |
| Theorem A.57 | [[§41 Embeddings#^prop-41-10\|Prop. §41.10]] |
| Proposition A.60 | [[§65 Partitions of Unity#^lem-65-4\|Lem. §65.4]] |
| Proposition A.78 | [[§96 The Degree of a Map#^prop-96-1\|Prop. §96.1]] |
| Corollary B.21 | [[§21 Linear Algebra Toolkit#^prop-21-1\|Prop. §21.1]] |
| Proposition B.24 | [[§21 Linear Algebra Toolkit#^prop-21-1\|Prop. §21.1]] |
| Theorem C.14 | [[§87 Cartan's Magic Formula#^lem-87-6\|Lem. §87.6]] |
| Theorem C.15 | [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-5\|Lem. §29.5]], [[§29 Coordinate Derivations and the Basis Theorem#^lem-29-6\|Lem. §29.6]] |
| Proposition C.18 | [[§62 Sets of Measure Zero#^lem-62-1\|Lem. §62.1]] |
| Corollary C.25 | [[§62 Sets of Measure Zero#^lem-62-1\|Lem. §62.1]] |
| Theorem C.34 | [[§35 Local Diffeomorphisms#^thm-35-1\|Thm. §35.1]] |
| Example C.37 | [[§30 The Differential in Coordinates#^ex-30-1\|Ex. §30.1]] |
| Theorem C.40 | [[§7 The Regular Value Theorem#^thm-7-2\|Thm. §7.2]], [[§7 The Regular Value Theorem#^cor-7-5\|Cor. §7.5]] |
| Theorem D.1 | [[§68 Local Existence and Uniqueness#^thm-68-1\|Thm. §68.1]], [[§68 Local Existence and Uniqueness#^thm-68-2\|Thm. §68.2]] |
