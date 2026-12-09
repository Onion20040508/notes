---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6c
section: C6c.12
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C6c.11 Feynman Rules from the Lagrangian|§C6c.11]] · ↑ [[· C6c Feynman Rules for Amplitudes]] · [[§C6c.13 From the Question to the Formula|§C6c.13]] →

*Sources: PHY 513, Problem Set 12 ("QED Processes and Effective Field Theory", due 6 Dec 2026), Problem 3 (statement, Larsen, and the user's solution, 2026-12-02) · the homes cited in each box; no textbook passage is used.*

What remains of a heavy particle at energies too low to produce it? PHY 513, Problem Set 12, Problem 3 answers the question in the simplest model: two light scalar fields $\phi_A$, $\phi_B$ of mass $m$ and a heavy one, $\phi_C$ of mass $M$, coupled by $-g\,\phi_C(\phi_A^2 + \phi_B^2)$. At energies far below $M$ the exchange of a $C$ between two cubic vertices looks like a single quartic vertex, and the light fields are described by an **effective** Lagrangian without $\phi_C$, whose couplings are fixed by comparing amplitudes: $\lambda_A = \lambda_B = g^2/2M^2$, $\lambda = g^2/M^2$ ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]]). The section follows the problem and the user's solution part by part: the classical theory, with its equations of motion ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]]), its SO(2) symmetry ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-4|Theorem §C6c.12.4]]) and the Noether current ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-5|Theorem §C6c.12.5]]); the vertex rules ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-6|Theorem §C6c.12.6]]) and the four tree amplitudes ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-7|Theorem §C6c.12.7]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]]); and the effective theory, its matching, its dimensions and its symmetry ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]]–[[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-13|Theorem §C6c.12.13]]). The vocabulary, a second route by the equation of motion of $\phi_C$, and the links to earlier instances of the same limit are added and marked as not part of the solution.

**The mathematical picture.** The pair $(\phi_A, \phi_B)$ is a field with values in $\mathbb R^2$, on which SO(2) acts by rotations; $\phi_C$ is a field with values in $\mathbb R$, on which the group acts trivially. The Lagrangian contains $(\phi_A, \phi_B)$ only through the two invariants of that action, the squared length $\phi_A^2 + \phi_B^2$ and its analogue for the gradients, so it is invariant. A quartic polynomial in $(\phi_A, \phi_B)$ without derivatives is invariant under rotations only if it is a multiple of $(\phi_A^2 + \phi_B^2)^2$: of the three coefficients $\lambda_A$, $\lambda_B$, $\lambda$ of the effective Lagrangian one combination is allowed, $\lambda = 2\lambda_A = 2\lambda_B$ ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-13|Theorem §C6c.12.13]]). In the amplitudes the passage to the effective theory is the expansion of the propagator, $\frac{1}{q^2 - M^2} = -\frac{1}{M^2}\bigl(1 + \frac{q^2}{M^2} + \cdots\bigr)$, of which the solution keeps the first term.

**Setup.** Parts (a)–(c) are classical field theory: [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] with $C^2$ fields ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]], [[§C1b.5 Noether's Theorem#^thm-c1b-5-4|Theorem §C1b.5.4]]). Parts (d)–(f) are the quantized theory in the setup of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]: free relativistic states over $|0\rangle$ in place of the in and out states, tree level, the lowest order in $g$ ([[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-2|Theorem §C6c.6.2]]). The effective theory is used in the regime $M^2 \gg s, |t|, |u|, m^2$.

*Conventions* ([[Larsen PHY 513]]): four spacetime dimensions; $\partial^2 = \partial_\mu\partial^\mu$; each process is labelled $1(p_1) + 2(p_2) \to 3(p_3) + 4(p_4)$ with $s = (p_1 + p_2)^2$, $t = (p_1 - p_3)^2$, $u = (p_1 - p_4)^2$ ([[§C1a.5 Vectors, Tensors and Index Notation#^def-c1a-5-2|Def. §C1a.5.2]]); $V_{XYZ}$ is the factor of the vertex at which lines $X$, $Y$, $Z$ meet; $[\,\cdot\,]$ is the mass dimension. The parameter of the infinitesimal rotation is $\lambda$ in the problem and in parts (b)–(c), and $\eta$ in part (f), where $\lambda$ is a coupling; the angle of the finite rotation is $\alpha$.

## The model

> [!model] Model §C6c.12.1: Two Light Scalars and a Heavy One
> Three real scalar fields $\phi_A$, $\phi_B$, $\phi_C$ in four spacetime dimensions with
>
> $$
> \mathcal L = \frac12(\partial\phi_A)^2 + \frac12(\partial\phi_B)^2 + \frac12(\partial\phi_C)^2 - \frac12m^2\phi_A^2 - \frac12m^2\phi_B^2 - \frac12M^2\phi_C^2 - g\,\phi_C\,\phi_A^2 - g\,\phi_C\,\phi_B^2 .
> $$
>
> 1. *Fields and masses.* $\phi_A$ and $\phi_B$ have the same mass $m$; $\phi_C$ has the mass $M$; $g$ is a real coupling.
> 2. *Interaction.* $\mathcal L_{\rm int} = -g\,\phi_C\phi_A^2 - g\,\phi_C\phi_B^2$, without derivatives.
> 3. *Discrete symmetry.* The Lagrangian is unchanged under the interchange $\phi_A \leftrightarrow \phi_B$.
> 4. *Relation to earlier models.* It is the $\Phi\phi^2$ theory of [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]] with two light fields, $\Phi = \phi_C$ and $\mu = g$. It differs from the three-scalar theory of [[§C6c.6 Feynman Rules for Amplitudes#^mod-c6c-6-5|Model §C6c.6.5]] in the cubic term: there $-g\,\phi_1\phi_2\phi_3$ has one leg of each field, here each term has two legs of one light field and one of $\phi_C$.
>
> *Assumptions* (as in [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]], items 1–2): for $M > 2m$ the particle $C$ can decay into $AA$ or $BB$ and is not a stable asymptotic particle; here it occurs only on internal lines. The potential is not bounded below ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^cau-c6c-12-1|Caution: The sign of the effective quartic term]]); the model is used at lowest order in $g$.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* the theory itself; classically for all field configurations, in the quantum theory at tree level.
>
> *Source: PHY 513, Problem Set 12, Problem 3, eq. (1) and part (b) ("The Lagrangian has an obvious discrete symmetry under the interchange $\phi_A \leftrightarrow \phi_B$") · item 4 and the assumptions written here*

^mod-c6c-12-1

## The classical theory

> [!theorem] Theorem §C6c.12.2: The Equations of Motion
> The classical equations of motion of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] are
>
> $$
> \begin{aligned}
> (\partial^2 + m^2)\,\phi_A &= -2g\,\phi_C\phi_A , \\
> (\partial^2 + m^2)\,\phi_B &= -2g\,\phi_C\phi_B , \\
> (\partial^2 + M^2)\,\phi_C &= -g\bigl(\phi_A^2 + \phi_B^2\bigr) .
> \end{aligned}
> $$
>
> Each is a Klein–Gordon equation with a source built from the other fields.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; *applies:* classical $C^2$ fields, exact.
>
> *Source: PHY 513, Problem Set 12, Problem 3(a) (the user's solution)*

^thm-c6c-12-2

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(a))
> **Step 1** (the Euler–Lagrange equations). For each field, $\partial_\mu\dfrac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)} - \dfrac{\partial\mathcal L}{\partial\phi_i} = 0$, $i = A, B, C$ ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]).
>
> **Step 2** (the derivatives). The kinetic terms give $\partial\mathcal L/\partial(\partial_\mu\phi_i) = \partial^\mu\phi_i$ for each field, and the remaining terms give
>
> $$
> \frac{\partial\mathcal L}{\partial\phi_A} = -m^2\phi_A - 2g\,\phi_C\phi_A , \qquad \frac{\partial\mathcal L}{\partial\phi_B} = -m^2\phi_B - 2g\,\phi_C\phi_B , \qquad \frac{\partial\mathcal L}{\partial\phi_C} = -M^2\phi_C - g\bigl(\phi_A^2 + \phi_B^2\bigr) .
> $$
>
> **Step 3** (combine). With $\partial^2 = \partial_\mu\partial^\mu$: the statement.
>
> **What the derivation shows.**
> - The factor $2$ in the first two equations comes from differentiating $\phi_A^2$ or $\phi_B^2$; the equation of $\phi_C$ has no such factor.
> - ⚑ By-product: the source of $\phi_C$ is the invariant $\phi_A^2 + \phi_B^2$ → [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-14|★ Theorem §C6c.12.14]].

^der-c6c-12-2

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]]

> [!theorem] Theorem §C6c.12.3: The Lagrangian Is Invariant under the Infinitesimal Rotation
> Under the infinitesimal transformation with a constant parameter $\lambda$,
>
> $$
> \delta\phi_A = \lambda\phi_B , \qquad \delta\phi_B = -\lambda\phi_A , \qquad \delta\phi_C = 0 ,
> $$
>
> the Lagrangian of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] is invariant to first order, $\delta\mathcal L = 0$, without use of the equations of motion: the mass terms, the cubic terms and the kinetic terms cancel in pairs.
>
> *Equivalently,* in the language of [[§C1b.5 Noether's Theorem#^def-c1b-5-5|Def. §C1b.5.5]] this is outcome (i) of the test, with $\mathcal J^\mu = 0$; the generator is that of the row "rotation of two real fields" of [[§C1b.5 Noether's Theorem#^thm-c1b-5-1|Theorem §C1b.5.1]] with the opposite sign of the parameter.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; *applies:* classical, every field configuration (off shell), first order in $\lambda$; it needs the two masses and the two couplings of $\phi_A$ and $\phi_B$ to be equal.
>
> *Source: PHY 513, Problem Set 12, Problem 3(b), statement (eq. (2)) and paragraph "Invariance" (the user's solution)*

^thm-c6c-12-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(b))
> **Step 1** (the derivatives of the fields). Since $\lambda$ is a constant, the variation commutes with derivatives, $\delta(\partial_\mu\phi_i) = \partial_\mu(\delta\phi_i)$ ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-2|Theorem §C1b.2.2]]), so $\delta(\partial_\mu\phi_A) = \lambda\,\partial_\mu\phi_B$, $\delta(\partial_\mu\phi_B) = -\lambda\,\partial_\mu\phi_A$, $\delta(\partial_\mu\phi_C) = 0$.
>
> **Step 2** (the chain rule). To first order in $\lambda$,
>
> $$
> \delta\mathcal L = \sum_{i=A,B,C}\biggl[\frac{\partial\mathcal L}{\partial\phi_i}\,\delta\phi_i + \frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\,\delta(\partial_\mu\phi_i)\biggr] .
> $$
>
> The $i = C$ term vanishes because $\delta\phi_C = 0$ and $\delta(\partial_\mu\phi_C) = 0$.
>
> **Step 3** (insert). For $i = A, B$ the derivatives of $\mathcal L$ are those of Step 2 of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^der-c6c-12-2|Derivation §C6c.12.2]], so
>
> $$
> \begin{aligned}
> \delta\mathcal L &= \bigl(-m^2\phi_A - 2g\,\phi_C\phi_A\bigr)(\lambda\phi_B) + \partial^\mu\phi_A\,(\lambda\,\partial_\mu\phi_B) \\
> &\quad + \bigl(-m^2\phi_B - 2g\,\phi_C\phi_B\bigr)(-\lambda\phi_A) + \partial^\mu\phi_B\,(-\lambda\,\partial_\mu\phi_A) \\
> &= \lambda\Bigl[-m^2\phi_A\phi_B - 2g\,\phi_C\phi_A\phi_B + \partial^\mu\phi_A\partial_\mu\phi_B + m^2\phi_A\phi_B + 2g\,\phi_C\phi_A\phi_B - \partial^\mu\phi_B\partial_\mu\phi_A\Bigr] \\
> &= 0 .
> \end{aligned}
> $$
>
> **What the derivation shows.**
> - The mass terms, the cubic terms and the kinetic terms cancel in pairs, without use of the equations of motion, so the Lagrangian is invariant.
> - ⚑ Assumption: the cancellation of the mass terms needs equal masses, that of the cubic terms equal couplings to $\phi_C$.

^der-c6c-12-3

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-2|Theorem §C1b.2.2]], [[§C1b.5 Noether's Theorem#^thm-c1b-5-2|Theorem §C1b.5.2]]

> [!theorem] Theorem §C6c.12.4: The Finite SO(2) Transformation
> In matrix form the infinitesimal transformation is
>
> $$
> \begin{pmatrix}\phi_A\\ \phi_B\end{pmatrix} \to \bigl(\mathbb 1 + \lambda T\bigr)\begin{pmatrix}\phi_A\\ \phi_B\end{pmatrix} , \qquad T \equiv \begin{pmatrix}0 & 1\\ -1 & 0\end{pmatrix} , \qquad \phi_C \to \phi_C ,
> $$
>
> and the finite transformation with parameter $\alpha$ is the rotation of $(\phi_A, \phi_B)$ by the angle $\alpha$:
>
> $$
> \begin{aligned}
> \phi_A &\to \phi_A\cos\alpha + \phi_B\sin\alpha , \\
> \phi_B &\to -\phi_A\sin\alpha + \phi_B\cos\alpha , \\
> \phi_C &\to \phi_C .
> \end{aligned}
> $$
>
> 1. $T^2 = -\mathbb 1$, and $e^{\alpha T} = \cos\alpha\,\mathbb 1 + \sin\alpha\,T$.
> 2. The rotation leaves $\phi_A^2 + \phi_B^2$ unchanged.
>
> *Equivalently,* $T$ spans the Lie algebra $\mathfrak{so}(2)$, and the connected group SO(2) is generated by the exponentials $e^{\alpha T}$ ([[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]]); that the first-order test decides the whole family is [[§C1b.5 Noether's Theorem#^thm-c1b-5-3|Theorem §C1b.5.3]].
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; *applies:* classical, exact for every $\alpha$; a global transformation ($\alpha$ constant).
>
> *Source: PHY 513, Problem Set 12, Problem 3(b), paragraph "Finite transformation" (the user's solution) · the last sentence of the solution's part (f) (item 2)*

^thm-c6c-12-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(b))
> **Step 1** (compose). A finite transformation with parameter $\alpha$ is the composition of $N$ infinitesimal ones with $\lambda = \alpha/N$, in the limit $N \to \infty$:
>
> $$
> \lim_{N\to\infty}\Bigl(\mathbb 1 + \frac{\alpha}{N}T\Bigr)^N = e^{\alpha T} = \sum_{n=0}^\infty\frac{\alpha^n}{n!}T^n .
> $$
>
> **Step 2** (powers of $T$). Since $T^2 = -\mathbb 1$, we have $T^{2n} = (-1)^n\mathbb 1$ and $T^{2n+1} = (-1)^nT$.
>
> **Step 3** (split the series). Splitting the series into even and odd powers,
>
> $$
> e^{\alpha T} = \sum_{n=0}^\infty\frac{(-1)^n\alpha^{2n}}{(2n)!}\,\mathbb 1 + \sum_{n=0}^\infty\frac{(-1)^n\alpha^{2n+1}}{(2n+1)!}\,T = \cos\alpha\,\mathbb 1 + \sin\alpha\,T = \begin{pmatrix}\cos\alpha & \sin\alpha\\ -\sin\alpha & \cos\alpha\end{pmatrix} .
> $$
>
> **What the derivation shows.**
> - $T$ plays the role of the imaginary unit: the computation is that of $e^{i\alpha} = \cos\alpha + i\sin\alpha$, and the pair $(\phi_A, \phi_B)$ can be read as one complex field ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-8|Theorem §C1b.2.8]]).

^der-c6c-12-4

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]]

> [!theorem] Theorem §C6c.12.5: The Noether Current of the SO(2) Symmetry
> The Noether current of the symmetry of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]] is
>
> $$
> j^\mu = \phi_B\,\partial^\mu\phi_A - \phi_A\,\partial^\mu\phi_B ,
> $$
>
> and it is conserved, $\partial_\mu j^\mu = 0$, on solutions of the equations of motion of the interacting theory ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]]).
> 1. $\phi_C$ does not appear in the current, although it appears in the equations of motion that conserve it.
> 2. Without the equations of motion, $\partial_\mu j^\mu = \phi_B\,\partial^2\phi_A - \phi_A\,\partial^2\phi_B$.
>
> *Equivalently,* this is the current of [[§C1b.6 Conserved Charges and Internal Symmetries#^ex-c1b-6-2|Example §C1b.6.2]], part (a), with $\phi_1 = \phi_A$, $\phi_2 = \phi_B$ and the opposite overall sign: that example rotates by $\Delta\phi_1 = -\phi_2$, $\Delta\phi_2 = \phi_1$, the problem by $\Delta\phi_A = \phi_B$, $\Delta\phi_B = -\phi_A$, and the sign of the parameter is a convention ([[§C1b.5 Noether's Theorem#^rem-c1b-5-2|§C1b.5, Remark: The sign of a parameter is a convention]]). It is also the U(1) current of the complex field $(\phi_A + i\phi_B)/\sqrt2$ up to that sign ([[§C1b.6 Conserved Charges and Internal Symmetries#^thm-c1b-6-3|Theorem §C1b.6.3]]). What is new here is the interaction: the current is the free one, and it stays conserved because the interaction is invariant.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; *applies:* classical $C^2$ fields; conservation on shell.
>
> *Source: PHY 513, Problem Set 12, Problem 3(c) (the user's solution) · the comparison with Example §C1b.6.2 written here*

^thm-c6c-12-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(c))
> **Step 1** (the formula). For a transformation $\phi_i \to \phi_i + \lambda\,\Delta\phi_i$ under which $\mathcal L \to \mathcal L + \lambda\,\partial_\mu\mathcal J^\mu$, the Noether current is
>
> $$
> j^\mu = \sum_i\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_i)}\,\Delta\phi_i - \mathcal J^\mu
> $$
>
> ([[§C1b.5 Noether's Theorem#^thm-c1b-5-4|Theorem §C1b.5.4]]).
>
> **Step 2** (the ingredients). By [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]] the Lagrangian is exactly invariant, $\delta\mathcal L = 0$, so $\mathcal J^\mu = 0$. Writing the transformation as $\delta\phi_i = \lambda\,\Delta\phi_i$, $\Delta\phi_A = \phi_B$, $\Delta\phi_B = -\phi_A$, $\Delta\phi_C = 0$, and $\partial\mathcal L/\partial(\partial_\mu\phi_i) = \partial^\mu\phi_i$.
>
> **Step 3** (the current).
>
> $$
> j^\mu = \partial^\mu\phi_A\,\phi_B + \partial^\mu\phi_B\,(-\phi_A) + \partial^\mu\phi_C\cdot0 = \phi_B\,\partial^\mu\phi_A - \phi_A\,\partial^\mu\phi_B .
> $$
>
> **Step 4** (the divergence). By the product rule,
>
> $$
> \partial_\mu j^\mu = \partial_\mu\phi_B\,\partial^\mu\phi_A + \phi_B\,\partial^2\phi_A - \partial_\mu\phi_A\,\partial^\mu\phi_B - \phi_A\,\partial^2\phi_B = \phi_B\,\partial^2\phi_A - \phi_A\,\partial^2\phi_B ,
> $$
>
> since $\partial_\mu\phi_B\,\partial^\mu\phi_A = \partial_\mu\phi_A\,\partial^\mu\phi_B$.
>
> **Step 5** (the equations of motion). They give $\partial^2\phi_A = -m^2\phi_A - 2g\,\phi_C\phi_A$ and $\partial^2\phi_B = -m^2\phi_B - 2g\,\phi_C\phi_B$, so
>
> $$
> \begin{aligned}
> \partial_\mu j^\mu &= \phi_B\bigl(-m^2\phi_A - 2g\,\phi_C\phi_A\bigr) - \phi_A\bigl(-m^2\phi_B - 2g\,\phi_C\phi_B\bigr) \\
> &= -m^2\phi_A\phi_B - 2g\,\phi_C\phi_A\phi_B + m^2\phi_A\phi_B + 2g\,\phi_C\phi_A\phi_B \\
> &= 0 .
> \end{aligned}
> $$
>
> The current is conserved.
>
> **What the derivation shows.**
> - The interaction terms of the two equations of motion cancel in the divergence for the same reason as in $\delta\mathcal L$: equal couplings of $\phi_A$ and $\phi_B$ to $\phi_C$.
> - The equation of motion of $\phi_C$ is not used.

^der-c6c-12-5

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]], [[§C1b.5 Noether's Theorem#^thm-c1b-5-4|Theorem §C1b.5.4]]

*Procedure:* [[P3 Noether's Procedure]]

## Vertex rules and tree amplitudes

> [!theorem] Theorem §C6c.12.6: The Vertex Rules
> ![[ph-qft-c6c-12-1.svg]]
> *The two vertices, after the user's drawing (Problem Set 12, Problem 3(d)). Solid blue: $A$ or $B$; dashed red: $C$.*
>
> The vertex factor is $i$ times the derivative of $\mathcal L_{\rm int} = -g\,\phi_C\phi_A^2 - g\,\phi_C\phi_B^2$ with respect to each field meeting at the vertex, $V = i\,\partial^n\mathcal L_{\rm int}/\partial\phi_{i_1}\cdots\partial\phi_{i_n}$, which gives
>
> $$
> V_{AAC} = V_{BBC} = -2ig , \qquad \text{with momentum conservation at each vertex.}
> $$
>
> 1. The factor of $2$ is the $2!$ ways of attaching the two identical $A$ (or $B$) lines.
> 2. Every other combination of three fields ($ABC$, $AAB$, $CCC$, …) gives a vanishing derivative, so there are no other vertices.
>
> *Equivalently,* the rule is [[§C6c.11 Feynman Rules from the Lagrangian#^thm-c6c-11-1|Theorem §C6c.11.1]], and [[§C6c.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c6c-8-4|Theorem §C6c.8.4]] with $\mathcal L_{\rm int} = -V_{\rm int}$; the value is the vertex $-2i\mu$ of [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]], and the counting form is $-ig\cdot2!\,1!$ ([[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-2|Theorem §C6a.14.2]]).
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] in the setup of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* the momentum-space rules, every order; legs labelled ([[§C6c.11 Feynman Rules from the Lagrangian#^cau-c6c-11-1|§C6c.11, Caution: Labelled legs, not the symmetry factor of the diagram]]).
>
> *Source: PHY 513, Problem Set 12, Problem 3(d) (the user's solution)*

^thm-c6c-12-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(d))
> **Step 1** (one insertion). Each vertex is one insertion of $i\int d^4z\,\mathcal L_{\rm int}(z)$. The lines meeting at the vertex are contracted with the fields of the interaction term, and a field appearing $n$ times can be attached in $n!$ ways. The vertex factor is therefore $i$ times the derivative of $\mathcal L_{\rm int}$ with respect to each field meeting at the vertex.
>
> **Step 2** (momentum conservation). The $\int d^4z$ over the plane-wave factors gives $(2\pi)^4\delta^{(4)}\bigl(\sum p\bigr)$, that is momentum conservation at each vertex ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]).
>
> **Step 3** (the derivatives). $i\,\dfrac{\partial^3\mathcal L_{\rm int}}{\partial\phi_A\,\partial\phi_A\,\partial\phi_C} = i\cdot(-2g) = -2ig$, and the same with $B$ in place of $A$.
>
> **What the derivation shows.**
> - The interaction has two monomials and therefore two vertex types; no vertex joins an $A$ line to a $B$ line. This decides which channels exist → [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-7|Theorem §C6c.12.7]].

^der-c6c-12-6

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]], [[§C6c.11 Feynman Rules from the Lagrangian#^thm-c6c-11-1|Theorem §C6c.11.1]]

*Procedure:* [[P6 Tree Amplitude from a Lagrangian#^p6-2|P6, step 2]]

> [!theorem] Theorem §C6c.12.7: The Four Tree Amplitudes
> ![[ph-qft-c6c-12-2.svg]]
> *The tree diagrams, after the user's drawings (Problem Set 12, Problem 3(e)): all three channels for $AA \to AA$ and $BB \to BB$; the $s$-channel only for $BB \to AA$; the $t$-channel only for $AB \to AB$. Incoming particles 1 (upper left) and 2 (lower left), outgoing 3 (upper right) and 4 (lower right).*
>
> At tree level, with each process labelled $1(p_1) + 2(p_2) \to 3(p_3) + 4(p_4)$:
>
> $$
> \begin{aligned}
> \mathcal M_{AA\to AA} &= -4g^2\biggl[\frac{1}{s - M^2 + i\varepsilon} + \frac{1}{t - M^2 + i\varepsilon} + \frac{1}{u - M^2 + i\varepsilon}\biggr] , \\
> \mathcal M_{BB\to BB} &= -4g^2\biggl[\frac{1}{s - M^2 + i\varepsilon} + \frac{1}{t - M^2 + i\varepsilon} + \frac{1}{u - M^2 + i\varepsilon}\biggr] , \\
> \mathcal M_{BB\to AA} &= -\frac{4g^2}{s - M^2 + i\varepsilon} , \\
> \mathcal M_{AB\to AB} &= -\frac{4g^2}{t - M^2 + i\varepsilon} .
> \end{aligned}
> $$
>
> 1. Every tree diagram has two vertices joined by one internal $C$ line, and only an $AA$ pair or a $BB$ pair of external lines can meet at a vertex. In the $s$-, $t$- and $u$-channel the internal $C$ carries $p_1 + p_2$, $p_1 - p_3$ and $p_1 - p_4$.
> 2. $BB \to AA$: the $t$- and $u$-channels would put a $B$ and an $A$ at the same vertex, and there is no $ABC$ vertex.
> 3. $AB \to AB$: the $s$-channel would put $A(p_1)$ and $B(p_2)$ at the same vertex, and the $u$-channel $A(p_1)$ and $B(p_4)$.
> 4. Each channel gives $i\mathcal M_{\rm channel} = (-2ig)^2\,\dfrac{i}{q^2 - M^2 + i\varepsilon} = \dfrac{-4ig^2}{q^2 - M^2 + i\varepsilon}$, with symmetry factor $1$.
>
> *Equivalently,* items 1–3 are [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-6|Theorem §C6c.6.6]], 1, for this vertex content, and the channels are those of [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-4|Theorem §C6c.6.4]].
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] in the setup of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* tree level, order $g^2$, free states over $|0\rangle$, the particles labelled.
>
> *Source: PHY 513, Problem Set 12, Problem 3(e), paragraphs "Diagrams" and "Amplitudes" (the user's solution)*

^thm-c6c-12-7

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(e))
> **Step 1** (the shape of a tree diagram). By [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-6|Theorem §C6c.12.6]] every tree diagram has two vertices joined by one internal $C$ line, and only an $AA$ pair or a $BB$ pair of external lines can meet at a vertex.
>
> **Step 2** (which channels). $AA \to AA$ and $BB \to BB$: all three channels are allowed. $BB \to AA$: only the $s$-channel; the $t$- and $u$-channels would put a $B$ and an $A$ at the same vertex, and there is no $ABC$ vertex. $AB \to AB$: only the $t$-channel; the $s$-channel would put $A(p_1)$ and $B(p_2)$ at the same vertex, and the $u$-channel would put $A(p_1)$ and $B(p_4)$ at the same vertex.
>
> **Step 3** (one channel). Each diagram has two vertices, $(-2ig)^2$, and one $C$ propagator $i/(q^2 - M^2 + i\varepsilon)$, where $q$ is the momentum of the internal $C$. The symmetry factor read from each diagram is $1$ ([[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c6c-5-6|Theorem §C6c.5.6]]), so each channel gives
>
> $$
> i\mathcal M_{\rm channel} = (-2ig)^2\,\frac{i}{q^2 - M^2 + i\varepsilon} = \frac{-4ig^2}{q^2 - M^2 + i\varepsilon} ,
> $$
>
> with $q^2 = s$, $t$, $u$ in the $s$-, $t$- and $u$-channel.
>
> **Step 4** (sum). Summing the allowed channels gives the four amplitudes of the statement.
>
> **What the derivation shows.**
> - The four processes differ only in which channels are open: three, three, one, one.
> - $BB \to AA$ and $AB \to AB$ are related by crossing: one is the $s$-channel pole and the other the $t$-channel pole of the same function ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-1|Principle §C8a.14.1]]).

^der-c6c-12-7

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-6|Theorem §C6c.12.6]], [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-2|Theorem §C6c.6.2]], [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-6|Theorem §C6c.6.6]], [[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c6c-5-6|Theorem §C6c.5.6]]

*Procedure:* [[P6 Tree Amplitude from a Lagrangian#^p6-3|P6, step 3]]–[[P6 Tree Amplitude from a Lagrangian#^p6-6|P6, step 6]]

> [!theorem] Theorem §C6c.12.8: The Amplitudes for a Heavy C
> For $M^2 \gg s, t, u$ the leading non-vanishing results are
>
> $$
> \mathcal M_{AA\to AA} \simeq \frac{12g^2}{M^2} , \qquad \mathcal M_{BB\to BB} \simeq \frac{12g^2}{M^2} , \qquad \mathcal M_{BB\to AA} \simeq \frac{4g^2}{M^2} , \qquad \mathcal M_{AB\to AB} \simeq \frac{4g^2}{M^2} .
> $$
>
> Each denominator becomes $q^2 - M^2 + i\varepsilon \simeq -M^2 \neq 0$, so $\varepsilon \to 0$ can be taken and each channel contributes $\frac{4g^2}{M^2}$.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; *applies:* tree level, order $g^2$, the leading term in $s/M^2$, $t/M^2$, $u/M^2$ (the next term: [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^rem-c6c-12-1|★ Remark: The next term of the expansion]]).
>
> *Source: PHY 513, Problem Set 12, Problem 3(e), paragraph "Limit $M^2 \gg s, t, u$" and the boxed result (the user's solution); statement ("you should find $\mathcal M_{BB\to AA} = 4g^2/M^2$ in this limit") · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c6c-12-8

## The effective theory

The four definitions that follow fix the words that part (f) of the problem uses. They are not part of the solution; they are written here.

> [!definition] Definition §C6c.12.1: Effective Theory
> Let a theory contain a field of mass $M$ and lighter fields, and consider processes of the light particles in the regime $M^2 \gg s, |t|, |u|, m^2$, where there is not enough energy to produce the heavy particle. An **effective theory** for this regime is a theory of the light fields alone, with a local Lagrangian $\mathcal L_{\rm eff}$, whose amplitudes agree with those of the full theory to a stated order in the ratios $s/M^2$, $|t|/M^2$, $|u|/M^2$, $m^2/M^2$.
>
> *Model:* any pair of a full theory and a theory of its light fields; *applies:* the regime $M^2 \gg s, |t|, |u|, m^2$ only; here at tree level and at leading order in the ratios.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), statement ("In the regime where $M^2 \gg s, t, u, m^2$ … The leading order results for the above tree amplitudes can then be obtained from an effective theory described by a Lagrangian $\mathcal L_{\rm eff}$") · PHY 513 Lecture 2, Part C ("Low Energy Effective Theory", as cited in [[§C1b.3 Mass Dimension, Locality and Power Counting#^def-c1b-3-1|Def. §C1b.3.1]]) · the wording of the definition written here*

^def-c6c-12-1

> [!definition] Definition §C6c.12.2: Matching
> **Matching** is the determination of the couplings of an effective theory ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c6c-12-1|Def. §C6c.12.1]]) by setting its amplitudes equal to those of the full theory in the regime of validity, process by process and order by order in the small ratios.
>
> *Model:* as [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c6c-12-1|Def. §C6c.12.1]]; *applies:* here: four tree amplitudes at leading order, three couplings.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), statement ("From your results in (e), calculate the couplings $\lambda_A$, $\lambda_B$ and $\lambda$ in terms of the parameters in the original model"); the word is the solution's (paragraph "Matching") · the wording of the definition written here*

^def-c6c-12-2

> [!definition] Definition §C6c.12.3: Contact Interaction
> A **contact interaction** is a vertex at which all the external lines of a process meet at one point, without an internal line: its tree amplitude is the vertex factor, $i\mathcal M = V$, a constant when the vertex has no derivatives.
>
> *Equivalently,* this is the "contact diagram" of [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-4|Theorem §C6c.6.4]], 2, the term $-i\lambda$ of the cubic–quartic theory.
>
> *Model:* any theory with a vertex of as many legs as the process has external particles; *applies:* tree level.
>
> *Source: the solution's phrase "a single contact vertex" (PHY 513, Problem Set 12, Problem 3(f), paragraph "Matching") · the wording of the definition written here*

^def-c6c-12-3

> [!definition] Definition §C6c.12.4: Decoupling
> A heavy particle **decouples** from the processes of the light particles at low energy when its only effect on their amplitudes, in the regime $M^2 \gg s, |t|, |u|, m^2$, is through local interactions of the light fields whose couplings carry inverse powers of $M$.
>
> *Model:* as [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c6c-12-1|Def. §C6c.12.1]]; *applies:* here at tree level, where the statement is [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]] and [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]].
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), statement ("the $C$-particle effectively decouples because there is not enough energy to produce it") · the wording of the definition written here*

^def-c6c-12-4

> [!model] Model §C6c.12.9: The Effective Lagrangian of the Light Fields
> ![[ph-qft-c6c-12-3.svg]]
> *ADDED figure (not in the sources): for $M^2 \gg |q^2|$ the exchange of a $C$ between two cubic vertices acts as one quartic vertex; on the right the three quartic vertices of the effective theory and the number of exchange channels that each replaces ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]]).*
>
> In the regime $M^2 \gg s, t, u, m^2$ the light fields are described by
>
> $$
> \mathcal L_{\rm eff} = \frac12(\partial\phi_A)^2 + \frac12(\partial\phi_B)^2 - \frac12m^2\phi_A^2 - \frac12m^2\phi_B^2 + \lambda_A\phi_A^4 + \lambda_B\phi_B^4 + \lambda\,\phi_A^2\phi_B^2 ,
> $$
>
> with three couplings $\lambda_A$, $\lambda_B$, $\lambda$ to be determined ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]]).
> 1. The free part is that of $\phi_A$ and $\phi_B$ in [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]]; $\phi_C$ does not appear.
> 2. $\mathcal L^{\rm eff}_{\rm int} = \lambda_A\phi_A^4 + \lambda_B\phi_B^4 + \lambda\,\phi_A^2\phi_B^2$: the quartic terms are written with a plus sign and without factorials ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^cau-c6c-12-1|Caution: The sign of the effective quartic term]]).
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]] for the two light fields; *applies:* $M^2 \gg s, |t|, |u|, m^2$; tree level; the leading order in these ratios.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), eq. (3) (statement, Larsen)*

^mod-c6c-12-9

> [!theorem] Theorem §C6c.12.10: The Vertices of the Effective Theory
> With the vertex rule of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-6|Theorem §C6c.12.6]], $V = i\,\partial^n\mathcal L_{\rm int}/\partial\phi_{i_1}\cdots\partial\phi_{i_n}$, the effective Lagrangian has three quartic vertices,
>
> $$
> V_{AAAA} = i\,\frac{\partial^4\mathcal L^{\rm eff}_{\rm int}}{\partial\phi_A^4} = 4!\,i\lambda_A = 24i\lambda_A , \qquad V_{BBBB} = i\,\frac{\partial^4\mathcal L^{\rm eff}_{\rm int}}{\partial\phi_B^4} = 24i\lambda_B , \qquad V_{AABB} = i\,\frac{\partial^4\mathcal L^{\rm eff}_{\rm int}}{\partial\phi_A^2\,\partial\phi_B^2} = 2!\,2!\,i\lambda = 4i\lambda ,
> $$
>
> where $4!$ counts the ways of attaching four identical lines and $2!\,2!$ the ways of attaching two $A$ lines and two $B$ lines.
>
> *Proof:* [[§C6c.11 Feynman Rules from the Lagrangian#^thm-c6c-11-1|Theorem §C6c.11.1]] for $\mathcal L^{\rm eff}_{\rm int}$; the same counting for a potential of two fields is [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-1|Example §C6c.11.1]].
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]]; *applies:* the momentum-space rules of the effective theory; legs labelled.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), paragraph "Vertices" (the user's solution)*

^thm-c6c-12-10

> [!theorem] Theorem §C6c.12.11: Matching the Effective Couplings
> The effective theory of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]] reproduces the amplitudes of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]] if and only if
>
> $$
> \lambda_A = \lambda_B = \frac{g^2}{2M^2} , \qquad \lambda = \frac{g^2}{M^2} .
> $$
>
> 1. At leading order each of the four processes is a single contact vertex in the effective theory, $i\mathcal M = V$: $\mathcal M^{\rm eff}_{AA\to AA} = 24\lambda_A$, $\mathcal M^{\rm eff}_{BB\to BB} = 24\lambda_B$, $\mathcal M^{\rm eff}_{BB\to AA} = \mathcal M^{\rm eff}_{AB\to AB} = 4\lambda$.
> 2. $BB \to AA$ and $AB \to AB$ both come from the $AABB$ vertex and give the same condition on $\lambda$: four amplitudes, three couplings, one consistency check.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] and [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]]; *applies:* tree level, order $g^2$, leading order in $s/M^2$, $t/M^2$, $u/M^2$.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), paragraph "Matching" and the boxed result (the user's solution) · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c6c-12-11

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(f))
> **Step 1** (the effective amplitudes). At leading order each of the four processes in the effective theory is a single contact vertex, $i\mathcal M = V$, so with [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-10|Theorem §C6c.12.10]] $\mathcal M^{\rm eff}_{AA\to AA} = 24\lambda_A$, $\mathcal M^{\rm eff}_{BB\to BB} = 24\lambda_B$, $\mathcal M^{\rm eff}_{BB\to AA} = \mathcal M^{\rm eff}_{AB\to AB} = 4\lambda$, where the last two both come from the $AABB$ vertex.
>
> **Step 2** (set equal). Setting these equal to the results of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]] for $M^2 \gg s, t, u$,
>
> $$
> 24\lambda_A = \frac{12g^2}{M^2} , \qquad 24\lambda_B = \frac{12g^2}{M^2} , \qquad 4\lambda = \frac{4g^2}{M^2} ,
> $$
>
> where $BB \to AA$ and $AB \to AB$ give the same condition on $\lambda$.
>
> **Step 3** (solve). $\lambda_A = \lambda_B = \frac{g^2}{2M^2}$ and $\lambda = \frac{g^2}{M^2}$.
>
> **What the derivation shows.**
> - ⚑ By-product: the factor $3$ between $12g^2/M^2$ and $4g^2/M^2$ is the number of channels, and the factor $6$ between $24$ and $4$ is the ratio of the countings $4!$ and $2!\,2!$; together they give $\lambda = 2\lambda_A$, which is the condition for the SO(2) symmetry → [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-13|Theorem §C6c.12.13]].
> - The couplings are positive for either sign of $g$: only $g^2$ enters.

^der-c6c-12-11

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-10|Theorem §C6c.12.10]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c6c-12-2|Def. §C6c.12.2]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^def-c6c-12-3|Def. §C6c.12.3]]

> [!theorem] Theorem §C6c.12.12: The Mass Dimensions of the Couplings
> In four spacetime dimensions $[\phi_A] = [\phi_B] = [\phi_C] = 1$, $[M] = 1$ and $[g] = 1$, so the matched couplings are dimensionless,
>
> $$
> [\lambda_A] = [\lambda_B] = [\lambda] = 2[g] - 2[M] = 0 ,
> $$
>
> which is what $\mathcal L_{\rm eff}$ requires: each quartic term has $[\lambda_i] + 4[\phi] = 0 + 4 = 4 = [\mathcal L]$.
>
> *Equivalently,* these are the four-dimensional counts of [[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-2|Theorem §C1b.3.2]] and [[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-3|Theorem §C1b.3.3]]: a cubic coupling has dimension $1$ and a quartic one dimension $0$; the quartic terms are marginal ([[§C1b.3 Mass Dimension, Locality and Power Counting#^def-c1b-3-1|Def. §C1b.3.1]]).
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] and [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]]; *applies:* classical dimension counting in four dimensions, natural units.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), paragraph "Mass dimension" (the user's solution)*

^thm-c6c-12-12

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(f))
> **Step 1** (the Lagrangian). The action $S = \int d^4x\,\mathcal L$ is dimensionless and $[d^4x] = -4$, so $[\mathcal L] = 4$ ([[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-1|Theorem §C1b.3.1]]).
>
> **Step 2** (the fields). The kinetic terms $\frac12(\partial\phi)^2$ with $[\partial] = 1$ give $[\phi] = 1$ for all three fields.
>
> **Step 3** (the parameters). The mass term $\frac12M^2\phi_C^2$ then gives $[M] = 1$, and the cubic term $g\,\phi_C\phi_A^2$ gives $[g] + 3 = 4$, that is $[g] = 1$.
>
> **Step 4** (the couplings). Hence $[\lambda_A] = [\lambda_B] = [\lambda] = 2[g] - 2[M] = 0$.
>
> **What the derivation shows.**
> - The dimensionful coupling $g$ of the full theory appears in the effective theory only in the dimensionless ratio $g^2/M^2$.

^der-c6c-12-12

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]], [[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-1|Theorem §C1b.3.1]], [[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-2|Theorem §C1b.3.2]]

> [!theorem] Theorem §C6c.12.13: The Effective Lagrangian Has the SO(2) Symmetry
> Under $\delta\phi_A = \eta\,\phi_B$, $\delta\phi_B = -\eta\,\phi_A$,
>
> $$
> \delta\mathcal L^{\rm eff}_{\rm int} = \eta\Bigl[(4\lambda_A - 2\lambda)\,\phi_A^3\phi_B + (2\lambda - 4\lambda_B)\,\phi_A\phi_B^3\Bigr] ,
> $$
>
> which vanishes for all field values if and only if $\lambda = 2\lambda_A = 2\lambda_B$. The matched couplings of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]] satisfy this condition, so $\mathcal L_{\rm eff}$ has the SO(2) symmetry, with
>
> $$
> \mathcal L^{\rm eff}_{\rm int} = \frac{g^2}{2M^2}\bigl(\phi_A^2 + \phi_B^2\bigr)^2 .
> $$
>
> Here $\phi_A^2 + \phi_B^2$ is the squared length of $(\phi_A, \phi_B)$, which is unchanged by the rotation of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-4|Theorem §C6c.12.4]].
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]]; *applies:* classical, every field configuration, first order in $\eta$ (and then every finite rotation, by the last sentence); the kinetic and mass terms are invariant because $A$ and $B$ have the same mass.
>
> *Source: PHY 513, Problem Set 12, Problem 3(f), paragraph "$SO(2)$ symmetry" and the boxed result (the user's solution) · symbolic check: `qft-C/tools/hw12/verify.py`*

^thm-c6c-12-13

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 3(f))
> **Step 1** (the parameter). Since $\lambda$ already denotes a coupling in $\mathcal L_{\rm eff}$, write the parameter of the transformation as $\eta$: $\delta\phi_A = \eta\,\phi_B$, $\delta\phi_B = -\eta\,\phi_A$.
>
> **Step 2** (the free part). The kinetic and mass terms of $\mathcal L_{\rm eff}$ are the $A$, $B$ terms of $\mathcal L$, so their variation cancels in pairs as in [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^der-c6c-12-3|Derivation §C6c.12.3]], since $A$ and $B$ have the same mass $m$.
>
> **Step 3** (the interaction terms).
>
> $$
> \frac{\partial\mathcal L^{\rm eff}_{\rm int}}{\partial\phi_A} = 4\lambda_A\phi_A^3 + 2\lambda\,\phi_A\phi_B^2 , \qquad \frac{\partial\mathcal L^{\rm eff}_{\rm int}}{\partial\phi_B} = 4\lambda_B\phi_B^3 + 2\lambda\,\phi_A^2\phi_B ,
> $$
>
> so by the chain rule
>
> $$
> \begin{aligned}
> \delta\mathcal L^{\rm eff}_{\rm int} &= \bigl(4\lambda_A\phi_A^3 + 2\lambda\,\phi_A\phi_B^2\bigr)(\eta\,\phi_B) + \bigl(4\lambda_B\phi_B^3 + 2\lambda\,\phi_A^2\phi_B\bigr)(-\eta\,\phi_A) \\
> &= \eta\Bigl[(4\lambda_A - 2\lambda)\,\phi_A^3\phi_B + (2\lambda - 4\lambda_B)\,\phi_A\phi_B^3\Bigr] .
> \end{aligned}
> $$
>
> **Step 4** (the condition). This vanishes for all field values if and only if $\lambda = 2\lambda_A = 2\lambda_B$. The matched couplings satisfy $2\lambda_A = 2\lambda_B = g^2/M^2 = \lambda$, so $\delta\mathcal L_{\rm eff} = 0$, and $\lambda_A\phi_A^4 + \lambda_B\phi_B^4 + \lambda\phi_A^2\phi_B^2 = \frac{g^2}{2M^2}\bigl(\phi_A^4 + \phi_B^4 + 2\phi_A^2\phi_B^2\bigr)$.
>
> **What the derivation shows.**
> - The symmetry of the effective theory was not put in: $\mathcal L_{\rm eff}$ was written with three independent couplings, and the matching produced the one invariant combination. Why it had to → [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-14|★ Theorem §C6c.12.14]].
> - The discrete symmetry $A \leftrightarrow B$ alone would require only $\lambda_A = \lambda_B$.

^der-c6c-12-13

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-3|Theorem §C6c.12.3]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-4|Theorem §C6c.12.4]]

## Added: a second route, the next order, and earlier instances

The boxes of this part are not part of the solution of Problem Set 12; they are written here, and each formula is checked in `qft-C/tools/hw12/verify.py`.

> [!theorem]- ★ Theorem §C6c.12.14: The Effective Lagrangian from the Equation of Motion of the Heavy Field
> (Not part of the solution; written here.) For fields that vary slowly on the scale $1/M$, the equation of motion of $\phi_C$ ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]]) is solved at lowest order in $\partial^2/M^2$ by
>
> $$
> \phi_C = -\frac{g}{M^2}\bigl(\phi_A^2 + \phi_B^2\bigr) ,
> $$
>
> and substituting this into the Lagrangian of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]] gives, at order $1/M^2$,
>
> $$
> -\frac12M^2\phi_C^2 - g\,\phi_C\bigl(\phi_A^2 + \phi_B^2\bigr) = \frac{g^2}{2M^2}\bigl(\phi_A^2 + \phi_B^2\bigr)^2 = \frac{g^2}{2M^2}\phi_A^4 + \frac{g^2}{2M^2}\phi_B^4 + \frac{g^2}{M^2}\phi_A^2\phi_B^2 :
> $$
>
> the effective Lagrangian of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-9|Model §C6c.12.9]] with the matched couplings of [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]], coefficient by coefficient.
> 1. The symmetry of $\mathcal L_{\rm eff}$ is inherited: $\phi_C$ is invariant and its equation of motion has an invariant source, so the solution is an invariant function of $(\phi_A, \phi_B)$.
> 2. The effective potential is the full potential minimized over $\phi_C$ at fixed $\phi_A$, $\phi_B$.
>
> *Model:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]], classical; *applies:* lowest order in $\partial^2/M^2$ acting on $\phi_A^2 + \phi_B^2$; it agrees with the tree-level matching and makes no statement about loops.
>
> *Source: written here from [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]]; no source in the course material · symbolic check: `qft-C/tools/hw12/verify.py`*

^thm-c6c-12-14

> [!derivation]- Derivation
> **Step 1** (solve for $\phi_C$). Write $X \equiv \phi_A^2 + \phi_B^2$. The equation $(\partial^2 + M^2)\phi_C = -gX$ is $\phi_C = -\frac{g}{M^2}X - \frac{1}{M^2}\partial^2\phi_C$. If $X$ varies on a scale $1/E$ with $E \ll M$, then $\partial^2\phi_C \sim E^2\phi_C$ and the last term is smaller than $\phi_C$ by $E^2/M^2$; dropping it gives $\phi_C = -\frac{g}{M^2}X$.
>
> **Step 2** (substitute). The terms of $\mathcal L$ that contain $\phi_C$ are $\frac12(\partial\phi_C)^2 - \frac12M^2\phi_C^2 - g\phi_CX$. With Step 1, $-\frac12M^2\phi_C^2 = -\frac{g^2}{2M^2}X^2$ and $-g\phi_CX = +\frac{g^2}{M^2}X^2$; their sum is $\frac{g^2}{2M^2}X^2$. The kinetic term $\frac12(\partial\phi_C)^2 = \frac{g^2}{2M^4}(\partial X)^2$ is of order $1/M^4$ and belongs to the next order.
>
> **Step 3** (expand). $X^2 = \phi_A^4 + \phi_B^4 + 2\phi_A^2\phi_B^2$: the coefficients are $\frac{g^2}{2M^2}$, $\frac{g^2}{2M^2}$ and $\frac{g^2}{M^2}$.
>
> **Step 4** (item 2). The potential of the full theory is $V = \frac12m^2X + \frac12M^2\phi_C^2 + g\phi_CX$. At fixed $X$ it is a parabola in $\phi_C$ with its minimum at $\phi_C = -gX/M^2$, the solution of Step 1, where $V = \frac12m^2X - \frac{g^2}{2M^2}X^2$: minus the non-derivative terms of $\mathcal L_{\rm eff}$.
>
> **What the derivation shows.**
> - The factor $\frac12$ of the result is $-\frac12 + 1$: the mass term of $\phi_C$ takes back half of what the cubic term gives.
> - In the diagrams the same statement is that the propagator of $\phi_C$ at zero momentum, $\frac{i}{-M^2}$, joins two vertices into one.

^der-c6c-12-14

*Uses:* [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-2|Theorem §C6c.12.2]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c6c-12-1|Model §C6c.12.1]], [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]]

> [!remark]- ★ Remark: The next term of the expansion
> (Not part of the solution; written here.) The propagator of the heavy field is $\frac{1}{q^2 - M^2} = -\frac{1}{M^2}\bigl(1 + \frac{q^2}{M^2} + \cdots\bigr)$. The first term gave [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-8|Theorem §C6c.12.8]]; the second adds $\frac{4g^2}{M^2}\cdot\frac{q^2}{M^2}$ for each channel, so that $\mathcal M_{BB\to AA} \simeq \frac{4g^2}{M^2}\bigl(1 + \frac{s}{M^2}\bigr)$, $\mathcal M_{AB\to AB} \simeq \frac{4g^2}{M^2}\bigl(1 + \frac{t}{M^2}\bigr)$ and $\mathcal M_{AA\to AA} \simeq \frac{4g^2}{M^2}\bigl(3 + \frac{s + t + u}{M^2}\bigr) = \frac{4g^2}{M^2}\bigl(3 + \frac{4m^2}{M^2}\bigr)$. A dependence on the momenta cannot come from a vertex without derivatives. In the Lagrangian the corresponding term has four fields and two derivatives: continuing [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-14|★ Theorem §C6c.12.14]] one order further gives $\frac{g^2}{2M^4}\,\partial_\mu\bigl(\phi_A^2 + \phi_B^2\bigr)\,\partial^\mu\bigl(\phi_A^2 + \phi_B^2\bigr)$. Its operator has dimension $6$, its coefficient $g^2/M^4$ the dimension $-2$: it is an irrelevant term in the sense of [[§C1b.3 Mass Dimension, Locality and Power Counting#^def-c1b-3-1|Def. §C1b.3.1]] (the instance of [[§C12.4 The Wilsonian View and Effective Field Theory#^thm-c12-4-2|Theorem §C12.4.2]]; the same term by the path integral: [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-6|★ Theorem §C12.1.6]]), suppressed at energy $E$ by $E^2/M^2$ relative to the quartic term ([[§C1b.3 Mass Dimension, Locality and Power Counting#^rem-c1b-3-3|§C1b.3, Remark: Why irrelevant terms die at low energy]]), with the mass of the heavy particle in the role of the scale $\Lambda$. A nonlocal object, the propagator of $\phi_C$, has become a series of local terms with more and more derivatives, as in [[§C1b.3 Mass Dimension, Locality and Power Counting#^rem-c1b-3-2|§C1b.3, Remark: Why local terms dominate at long distances]].
>
> *Source: written here; the general statements are those of PHY 513 Lecture 2, Part C ("Low Energy Effective Theory"; "Minor nonlocality becomes derivatives at long distance"), as cited in [[§C1b.3 Mass Dimension, Locality and Power Counting#^def-c1b-3-1|Def. §C1b.3.1]] and the two remarks of §C1b.3 · the expansion of the amplitudes and the two-derivative term checked in `qft-C/tools/hw12/verify.py`*

^rem-c6c-12-1

> [!remark] Remark: Earlier instances of the same limit
> (Not part of the solution; written here.) The exchange of a particle at momenta far below its mass has appeared before:
> 1. **The linear sigma model.** In $\pi\pi \to \pi\pi$ the exchange of a $\sigma$ at zero momentum is the constant $\frac{i}{-2\mu^2}$ times the two vertices and acts as a contact term, which there cancels the four-pion vertex of the Lagrangian ([[§C6c.9 The Linear Sigma Model꞉ the Broken Phase#^der-c6c-9-7|Derivation §C6c.9.7]], "What the derivation shows"; [[§C6c.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c6c-9-7|Theorem §C6c.9.7]]). The formula is the same, $(\text{vertex})^2\cdot\frac{i}{-M^2}$ with $M^2 = 2\mu^2$; here the full theory has no quartic vertex, and the exchange supplies all of it.
> 2. **The cubic–quartic theory.** Problem Set 8 suggests thinking of $\lambda$ as of order $g^2/m^2$, so that the three exchange terms and the contact term of [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-4|Theorem §C6c.6.4]] are of one order ([[§C6a.9 Position-Space Feynman Rules#^mod-c6a-9-2|Model §C6a.9.2]]). [[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-11|Theorem §C6c.12.11]] shows where a quartic coupling of this size comes from when the exchanged particle is heavy: $\lambda \sim g^2/M^2$.
> 3. **The Yukawa potential.** The nonrelativistic amplitude of scalar exchange is $\frac{g^2}{|\mathbf q|^2 + m_\phi^2}$ ([[§C6d.7 The Yukawa Potential#^thm-c6d-7-2|Theorem §C6d.7.2]]), and for $|\mathbf q| \ll m_\phi$ it is the constant $\frac{g^2}{m_\phi^2}$. In position space this is the statement that the potential $-\frac{g^2}{4\pi r}e^{-m_\phi r}$ has the range $1/m_\phi$ ([[§C6d.7 The Yukawa Potential#^thm-c6d-7-3|Theorem §C6d.7.3]]): seen from distances much larger than $1/m_\phi$ it acts at a point, with the strength $\int d^3x\,V = -g^2/m_\phi^2$.
>
> *Source: written here from the homes cited (the three statements checked numerically: `qft-C/tools/hw12/verify.py`) · PHY 513, Problem Set 8, Problem 2, statement ("to think of $\lambda$ as being of order $g^2/m^2$"), as cited in [[§C6a.9 Position-Space Feynman Rules#^mod-c6a-9-2|Model §C6a.9.2]]*

^rem-c6c-12-2

> [!caution] Caution: The sign of the effective quartic term
> (Not part of the solution; written here.) The problem writes the quartic terms of $\mathcal L_{\rm eff}$ with a plus sign and without factorials, $+\lambda_A\phi_A^4$. The course's $\phi^4$ theory has $-\frac{\lambda}{4!}\phi^4$ with $\lambda > 0$ ([[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]), vertex $-i\lambda$; here the vertex is $+24i\lambda_A$ with $\lambda_A = g^2/2M^2 > 0$. The corresponding potential, $\frac12m^2(\phi_A^2 + \phi_B^2) - \frac{g^2}{2M^2}(\phi_A^2 + \phi_B^2)^2$, is not bounded below. This is not a defect introduced by the approximation: the potential of the full theory is not bounded below either (at $\phi_C = -c$ the coefficient of $\phi_A^2 + \phi_B^2$ is $\frac12m^2 - gc$, negative for $c > m^2/2g$ if $g > 0$; [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]], assumption 2), and the effective potential is the full one along its valley ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c6c-12-14|★ Theorem §C6c.12.14]], 2). Both are used at lowest order in $g$, for small fields and low energies, where $\phi = 0$ is a local minimum; the effective theory makes no statement about large fields.
>
> *Source: written here from [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]] and [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]] (checked symbolically: `qft-C/tools/hw12/verify.py`)*

^cau-c6c-12-1

> [!abstract]- Mathematical background
> - The identity component of a matrix Lie group is generated by exponentials — [[§CB.3 Homomorphisms, Representations, the Identity Component and Coverings#^thm-cb-3-5|Theorem §CB.3.5]]: guarantees that the connected group SO(2) consists of the finite rotations $e^{\alpha T}$ built from the one generator.
> - The plane-wave delta function at a vertex — [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]: guarantees momentum conservation at each vertex.
> - Counting of the assignments of lines to identical field factors — [[§CA.8 Pairings, Diagrams and Symmetry Factors|§CA.8]]: the factors $2!$, $4!$ and $2!\,2!$.

> [!remark]- Connections
> - The classical tools used in parts (a)–(c): the Euler–Lagrange equations, the first-order test of a symmetry, Noether's theorem and its procedure — [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]], [[§C1b.5 Noether's Theorem#^def-c1b-5-5|Def. §C1b.5.5]], [[§C1b.5 Noether's Theorem#^thm-c1b-5-4|Theorem §C1b.5.4]], [[P3 Noether's Procedure]].
> - The same rotation and current for two free fields, and as the U(1) current of one complex field — [[§C1b.6 Conserved Charges and Internal Symmetries#^ex-c1b-6-2|Example §C1b.6.2]], [[§C1b.6 Conserved Charges and Internal Symmetries#^thm-c1b-6-3|Theorem §C1b.6.3]], [[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-8|Theorem §C1b.2.8]].
> - Mass dimensions, and relevant, marginal and irrelevant terms: the matched couplings are marginal, the next terms irrelevant — [[§C1b.3 Mass Dimension, Locality and Power Counting#^thm-c1b-3-3|Theorem §C1b.3.3]], [[§C1b.3 Mass Dimension, Locality and Power Counting#^def-c1b-3-1|Def. §C1b.3.1]].
> - The vertex rule from the Lagrangian, for several fields — [[§C6c.11 Feynman Rules from the Lagrangian#^thm-c6c-11-1|Theorem §C6c.11.1]], [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-1|Example §C6c.11.1]], [[§C6c.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c6c-8-4|Theorem §C6c.8.4]].
> - Which channels exist is decided by the vertex content; the three-scalar theory with the vertex $\phi_1\phi_2\phi_3$ — [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-6|Theorem §C6c.6.6]], [[§C6c.6 Feynman Rules for Amplitudes#^mod-c6c-6-5|Model §C6c.6.5]], [[§C6c.6 Feynman Rules for Amplitudes#^ex-c6c-6-3|Example §C6c.6.3]].
> - A heavy field coupled to pairs of a light one, as a decaying particle — [[§C6b.6 Decay Kinematics#^mod-c6b-6-4|Model §C6b.6.4]]; here the same vertex below threshold, on an internal line.
> - Another model with an internal symmetry acting on several scalar fields, where exchange and contact terms combine — [[§C6c.8 The Linear Sigma Model꞉ Fields with an Internal Index#^mod-c6c-8-1|Model §C6c.8.1]], [[§C6c.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c6c-9-7|Theorem §C6c.9.7]].
> - A force of short range from a heavy mediator — [[§C6d.7 The Yukawa Potential#^thm-c6d-7-3|Theorem §C6d.7.3]].
> - The procedure for tree amplitudes, and the hub of worked questions — [[P6 Tree Amplitude from a Lagrangian|P6]], [[§C6c.13 From the Question to the Formula|§C6c.13]].
> - Lecture 26 treats the limit of this problem in general: a heavy line as a series of contact terms, the effective field theory of the particles that are seen, integrating out a heavy field, and the effective theory order by order in $p/M$ — [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-1|Theorem §C12.1.1]], [[§C12.1 Mass Dimensions and Renormalizable Interactions#^def-c12-1-1|Def. §C12.1.1]], [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-6|★ Theorem §C12.1.6]], [[§C12.4 The Wilsonian View and Effective Field Theory#^ex-c12-4-1|Example §C12.4.1]].
