---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 14
section: 104
tags: [differentiable-manifolds, math591]
---
← [[§103 Applications of Stokes' Theorem]] · ↑ [[· 14 Manifolds with Boundary and Stokes' Theorem]]

*Stage: epilogue — Three directions that start where the course stops: computing de Rham cohomology by the Mayer–Vietoris sequence, Morse theory, and manifolds with more structure, such as complex manifolds, defined by restricting the transition functions.*

*(Lecture 40, the last minutes.)* The course is an introduction to several large subjects. Here are three directions it did not take, of interest for anyone considering MATH 592.

*Methods for computing de Rham cohomology.* The course did not develop methods for computing the spaces $H^k(M)$. The main tool is the *Mayer–Vietoris sequence* (covered in other versions of the course). The idea: write $M = A \cup B$ with $A$, $B$ open and overlapping, as at the start of Lecture 39 (Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]]), and compare forms on $M$, on the pieces, and on the overlap:

$$
0 \longrightarrow \Omega^k(M) \longrightarrow \Omega^k(A) \oplus \Omega^k(B) \longrightarrow \Omega^k(A \cap B) \longrightarrow 0 ,
$$

where the first map restricts a form to the two pieces and the second takes the difference of the restrictions to the overlap; the sequence is short exact. *(Not from lecture: the maps are $\omega \mapsto (\omega|_A, \omega|_B)$ and $(\alpha, \beta) \mapsto \beta|_{A \cap B} - \alpha|_{A \cap B}$; the sequence is exact, the last map being onto by a partition of unity, and it induces a long exact sequence of cohomology spaces, Lee's Theorem 17.20.)* For example, for a sphere take $A = S^n$ minus the south pole and $B = S^n$ minus the north pole; $A$ and $B$ are contractible, $A \cap B$ is homotopy equivalent to a lower-dimensional sphere, and induction on $n$ gives the cohomology of all spheres (Lee's Theorem 17.21).

![[m591-104-1.svg]]

*(Figure after the board.)* The Mayer–Vietoris idea: $M = A \cup B$ with $A$, $B$ open.

*Morse theory.* The course came close to it with Morse functions (Definition [[§54 Critical Points and the Hessian#^def-54-4|§54.4]]). Given a Morse function $f : M \to \mathbb{R}$, perturbed so that its critical points have different values (it continues to be Morse), one reconstructs much of the topology of $M$ by analyzing what happens at the critical points. A typical example is the torus. Near the unique minimum, the sublevel set looks like a little disk; it does not change topologically until the next critical level, and when that level is crossed a certain type of handle is attached, its type given by the index of the critical point (Definition [[§54 Critical Points and the Hessian#^def-54-5|§54.5]]).

![[m591-104-2.svg]]

*(Figure after the board.)* The height function on an upright torus is a Morse function with four critical points (dots): a minimum, two saddles and a maximum. Near the minimum the sublevel set is a disk (shaded).

*More structure from the transition functions.* Recall the diagram of the transition functions (Definition [[§17 Differentiable Structures#^def-17-4|§17.4]]). The whole course was on manifolds whose transition functions are smooth. The last part of the course, orientation, was about the smaller class whose transition functions have positive Jacobian. Restricting the allowed transition functions further gives more structure. In particular, when the charts take values in $\mathbb{R}^{2m}$, identified with $\mathbb{C}^m$, and the transition functions are required to be complex analytic, the result is a *complex manifold*, such as the complex projective spaces ([[§9 Complex Projective Space|§9]]; for $\mathbb{CP}^1$, Lemma [[§98 Applications of the Degree#^lem-98-9|§98.9]]).

![[m591-104-3.svg]]

*(Figure after the board.)* The transition diagram of September. Requiring the transition functions to be smooth gives manifolds, with positive Jacobian oriented manifolds, and holomorphic, in $\mathbb{R}^{2m} \cong \mathbb{C}^m$, complex manifolds.

There are many more directions beyond the course.
