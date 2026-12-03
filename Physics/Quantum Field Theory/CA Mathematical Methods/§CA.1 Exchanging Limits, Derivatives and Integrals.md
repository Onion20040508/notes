---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.1
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
↑ [[· CA Mathematical Methods]] · [[§CA.2 Generalized Functions]] →

*Sources: the user's PHY 513 notes, App. A §A.1 (Principle "Interchanging limits, derivatives and integrals"), citing Rudin, Principles of Mathematical Analysis, Ch. 6, 7 and 11.*

Quantum field theory differentiates under integrals, lets regulators $e^{-\varepsilon p}$ go to zero, and exchanges limits with derivatives, usually without comment. None of these exchanges is automatic. This section collects the three theorems that license them for ordinary integrals, starting from dominated convergence ([[§23 The Dominated Convergence Theorem#^thm-23-3|551 Thm. §23.3]]), the mean value theorem ([[§29 The Mean Value Theorem#^thm-29-3|451 Thm. §29.3]]) and the fundamental theorem of calculus ([[§34 Fundamental Theorem of Calculus#^thm-34-1|451 Thm. §34.1]]), and says where each is used and where none applies; a fourth theorem trades an iterated integral with ordered limits for an integral over a cube, the step behind the time-ordered exponential of perturbation theory. Integrals that do not converge even conditionally are generalized functions, the subject of [[§CA.2 Generalized Functions|§CA.2]]; there the exchanges hold by definition ([[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]]). The general theory behind two of the chapter's tools has its mathematical home in Applied Math: complex analysis in [[Complex Variables]] (linked box by box from [[§CA.5 Contour Integration|§CA.5]]) and the Fourier integral in [[Fourier Series and PDEs]] ([[§18 Fourier Integral#^thm-18-1|341 Thm. §18.1]]); this chapter keeps the forms used in field theory and is the home of the generalized functions.

> [!theorem] Theorem §CA.1.1: Dominated Convergence and Differentiation under the Integral
> 1. *(Dominated convergence)* If $f_n(p) \to f(p)$ for almost every $p$ and $|f_n| \le g$ with $\int g < \infty$, then $\int f_n \to \int f$.
> 2. *(Leibniz)* If $F(r) = \int f(p, r)\,dp$, $\partial_rf$ exists, and $|\partial_rf(p, r)| \le g(p)$ with $\int g < \infty$ for all $r$ in an interval, then $F'(r) = \int\partial_rf(p, r)\,dp$ there.
>
> A limit $\varepsilon \to 0^+$ is covered by applying each statement to every sequence $\varepsilon_n \to 0^+$.
>
> *Source: the user's PHY 513 notes, App. A §A.1 (theorems 1–2), citing Rudin, Principles of Mathematical Analysis, Ch. 11*

^thm-ca-1-1

> [!derivation]- Derivation
> **Step 1** (part 1). This is [[§23 The Dominated Convergence Theorem#^thm-23-3|551 Thm. §23.3]].
>
> **Step 2** (difference quotient). For $h \ne 0$, $\frac{F(r + h) - F(r)}{h} = \int\frac{f(p, r + h) - f(p, r)}{h}\,dp$, and by the mean value theorem ([[§29 The Mean Value Theorem#^thm-29-3|451 Thm. §29.3]]), applied separately to the real and imaginary parts of $f$ (the integrands here are complex exponentials), each part of the integrand equals the same part of $\partial_rf(p, r^{\ast})$ for some $r^{\ast}$ between $r$ and $r + h$ (a different $r^{\ast}$ for each part), so the integrand is bounded by $2g(p)$ independently of $h$.
>
> **Step 3** (limit). For any sequence $h_n \to 0$ the integrands converge to $\partial_rf(p, r)$, dominated by $2g$; by Step 1 the integrals converge to $\int\partial_rf\,dp$.
>
> **What the derivation shows.**
> - The whole content is that the dominating function does not depend on $n$ (or $h$); a bound that worsens as $\varepsilon \to 0$ is not enough.
> - Used in: analyticity of the Wightman function in the lower half-plane ([[§C2b.2 The Wightman Function#^thm-c2b-2-5|Theorem §C2b.2.5]]), its third evaluation ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]]), and Sokhotski–Plemelj ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]]).

^der-ca-1-1

*Uses:* [[§23 The Dominated Convergence Theorem#^thm-23-3|551 Thm. §23.3]], [[§29 The Mean Value Theorem#^thm-29-3|451 Thm. §29.3]]

> [!theorem] Theorem §CA.1.2: Conditionally Convergent Integrals: Dirichlet's Test and Abel's Theorem
> 1. *(Dirichlet)* If $g$ decreases monotonically to $0$ on $[0, \infty)$ and $\bigl|\int_0^Ph\bigr| \le M$ for all $P$, then $\int_0^\infty g\,h$ converges (in general only conditionally). Example: $\int_0^\infty\frac{\cos pr}{\sqrt{p^2 + m^2}}\,dp$, $r > 0$.
> 2. *(Abel)* If $\int_0^\infty f$ converges, possibly only conditionally, then $\lim_{\varepsilon\to0^+}\int_0^\infty e^{-\varepsilon p}f(p)\,dp = \int_0^\infty f$.
>
> So a regulator $e^{-\varepsilon p}$ is harmless whenever the unregulated integral exists.
>
> *Source: the user's PHY 513 notes, App. A §A.1 (theorems 3–4)*

^thm-ca-1-2

> [!derivation]- Derivation
> *Part 1*, for $g$ continuously differentiable (every use here; the general case uses the second mean value theorem).
>
> **Step 1** (integrate by parts). With $H(P) = \int_0^Ph$, $\int_0^Pg\,h = g(P)H(P) - \int_0^Pg'(p)H(p)\,dp$ (boundary term at $0$: $H(0) = 0$).
>
> **Step 2** (the boundary term). $|g(P)H(P)| \le Mg(P) \to 0$.
>
> **Step 3** (the integral). $g' \le 0$, so $|g'H| \le -Mg'$, and $\int_0^\infty(-g') = g(0) - \lim g = g(0)$: the integral converges absolutely. Example: $g = 1/\sqrt{p^2 + m^2}$, $h = \cos pr$, $|\int_0^P\cos pr\,dp| \le 1/r$.
>
> *Part 2.*
>
> **Step 4** (the tail). Let $R(p) = \int_p^\infty f$; it is continuous, bounded by some $B$, tends to $0$, and $f = -R'$.
>
> **Step 5** (integrate by parts). $\int_0^\infty e^{-\varepsilon p}f\,dp = -\bigl[e^{-\varepsilon p}R\bigr]_0^\infty - \varepsilon\int_0^\infty e^{-\varepsilon p}R\,dp = R(0) - \varepsilon\int_0^\infty e^{-\varepsilon p}R(p)\,dp$; the boundary term at $\infty$ vanishes because $R \to 0$.
>
> **Step 6** (the remainder vanishes). Split at $P$: $\bigl|\varepsilon\int_0^Pe^{-\varepsilon p}R\bigr| \le \varepsilon PB$ and $\bigl|\varepsilon\int_P^\infty e^{-\varepsilon p}R\bigr| \le \sup_{p > P}|R(p)|\cdot\varepsilon\int_0^\infty e^{-\varepsilon p}dp = \sup_{p > P}|R|$. Given $\eta > 0$, choose $P$ with $\sup_{p > P}|R| < \eta$, then $\varepsilon < \eta/PB$.
>
> **What the derivation shows.**
> - Abel's theorem needs the *unregulated* integral to exist; it says nothing about integrals that diverge (those are generalized functions, [[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]]).
> - It does not license exchanging the limit with a derivative: that needs Theorem §CA.1.3.

^der-ca-1-2

*Uses:* [[§34 Fundamental Theorem of Calculus#^thm-34-1|451 Thm. §34.1]] (for $H' = h$ and $R' = -f$ in the integrations by parts)

> [!theorem] Theorem §CA.1.3: Limits of Derivatives
> Let $F_n$ be differentiable on an interval, let $F_n(r_0)$ converge at one point, and let $F_n' \to G$ *uniformly* on the interval. Then $F_n \to F$ uniformly on bounded subintervals and $F' = G$. Pointwise convergence of the derivatives is not enough.
>
> *Source: the user's PHY 513 notes, App. A §A.1 (theorem 5), citing Rudin, Theorem 7.17*

^thm-ca-1-3

> [!derivation]- Derivation
> For continuous $F_n'$ (the case used here; Rudin's proof removes it).
>
> **Step 1** (integral form). $F_n(r) = F_n(r_0) + \int_{r_0}^rF_n'(s)\,ds$ ([[§34 Fundamental Theorem of Calculus#^thm-34-1|451 Thm. §34.1]]).
>
> **Step 2** (limit). $|\int_{r_0}^r(F_n' - G)| \le |r - r_0|\sup|F_n' - G| \to 0$, uniformly for $r$ in a bounded subinterval; so $F_n(r) \to F(r) \equiv \lim F_n(r_0) + \int_{r_0}^rG$ uniformly.
>
> **Step 3** (derivative). $G$ is continuous, as a uniform limit of continuous functions, so $F' = G$ ([[§34 Fundamental Theorem of Calculus#^thm-34-4|451 Thm. §34.4]]).
>
> **Step 4** (why uniformity matters). $F_n = \sin(nr)/\sqrt n$ tends to $0$ uniformly, yet $F_n'(0) = \sqrt n$ diverges: convergence of functions says nothing about convergence of derivatives.
>
> **What the derivation shows.**
> - This is the step that needs care in the real-variable evaluation of the Wightman function ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], third route, Step 4).

^der-ca-1-3

*Uses:* [[§34 Fundamental Theorem of Calculus#^thm-34-1|451 Thm. §34.1]], [[§34 Fundamental Theorem of Calculus#^thm-34-4|451 Thm. §34.4]]

> [!remark] Remark: Where each exchange is used, and where none applies
> Leibniz whenever $\partial_r$ or $\partial_t$ is taken inside a regulated integral; Dirichlet and Abel when a regulator is removed from a conditionally convergent integral; uniform convergence of derivatives in the real-variable evaluation of the Wightman function, where a limit and a derivative must be exchanged; dominated convergence in the Sokhotski–Plemelj formula ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]]). Integrals that do not converge even conditionally, such as $\int d^3p/E_{\mathbf p}$, are covered by none of these. They are defined as generalized functions ([[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]]), and there the exchanges hold by definition.
>
> *Source: the user's PHY 513 notes, App. A §A.1*

^rem-ca-1-1

One more exchange is needed by perturbation theory: of an iterated integral with ordered limits for an integral over a cube, the step behind Dyson's time-ordered exponential.

> [!theorem] Theorem §CA.1.4: Ordered Integrals over the Simplex
> Let $a \le b$, $n \ge 1$, and let $f\colon [a, b] \to M_N(\mathbb C)$ be continuous. For $t = (t_1, \dots, t_n) \in [a, b]^n$ let $\mathcal O(t) = f(t_{\sigma(1)})f(t_{\sigma(2)})\cdots f(t_{\sigma(n)})$, where $\sigma$ is a permutation with $t_{\sigma(1)} \ge t_{\sigma(2)} \ge \cdots \ge t_{\sigma(n)}$ (the factors ordered with the largest argument on the left; where two arguments coincide either choice may be made). Then:
> 1. $\mathcal O$ is symmetric, $\mathcal O(t_{\tau(1)}, \dots, t_{\tau(n)}) = \mathcal O(t)$ for every permutation $\tau$, and integrable over the cube;
> 2. with $\Delta_n = \{b \ge t_1 \ge t_2 \ge \cdots \ge t_n \ge a\}$,
>
> $$
> \int_{[a, b]^n}\mathcal O(t)\,d^nt = n!\int_{\Delta_n}f(t_1)\cdots f(t_n)\,d^nt = n!\int_a^bdt_1\int_a^{t_1}dt_2\cdots\int_a^{t_{n-1}}dt_n\;f(t_1)f(t_2)\cdots f(t_n) ;
> $$
>
> 3. in particular $\operatorname{vol}\Delta_n = (b - a)^n/n!$, and if the values $f(t)$ all commute, $\int_{\Delta_n}f(t_1)\cdots f(t_n)\,d^nt = \frac{1}{n!}\bigl(\int_a^bf\bigr)^n$.
>
> Integrals of matrix-valued functions are taken entry by entry.
>
> *Source: PS §4.2, pp. 84–85, eq. (4.21), Fig. 4.1 and the identity before eq. (4.22) ("not hard to convince oneself that it is true") · Yu §6.2, eqs. (6.116)–(6.118), Fig. 6.2 · proof written here*

^thm-ca-1-4

> [!derivation]- Derivation
> **Step 1** (the cube is a union of $n!$ ordered regions). For a permutation $\sigma$ of $\{1, \dots, n\}$ let $\Delta_\sigma = \{t \in [a, b]^n : t_{\sigma(1)} \ge \cdots \ge t_{\sigma(n)}\}$; $\Delta_n = \Delta_{\mathrm{id}}$. Every point of the cube lies in some $\Delta_\sigma$ (sort its coordinates). Two different regions $\Delta_\sigma$, $\Delta_{\sigma'}$ intersect only where two coordinates are equal, a subset of the finitely many hyperplanes $t_i = t_j$, which have Jordan content zero; so the $n!$ regions are almost disjoint, closed and Jordan measurable (each is a polytope).
>
> **Step 2** ($\mathcal O$ on one region). On $\Delta_\sigma$, away from the hyperplanes, $\mathcal O(t) = g_\sigma(t) \equiv f(t_{\sigma(1)})\cdots f(t_{\sigma(n)})$, and $g_\sigma$ is continuous on the whole cube (a product of continuous matrix functions). So $\mathcal O$ is integrable on each $\Delta_\sigma$ with $\int_{\Delta_\sigma}\mathcal O = \int_{\Delta_\sigma}g_\sigma$ (the two differ only on a set of content zero, where both are bounded), and by additivity over almost disjoint domains ([[§22 Properties of the Integral#^thm-22-3|452 Thm. §22.3]], applied $n! - 1$ times) it is integrable on the cube with $\int_{[a,b]^n}\mathcal O = \sum_\sigma\int_{\Delta_\sigma}g_\sigma$.
>
> **Step 3** (symmetry, part 1). Permuting the arguments of $\mathcal O$ permutes the list $t_1, \dots, t_n$ but not its sorted version, and $\mathcal O$ depends only on the sorted list. (At coincident arguments the choice in the definition matters only on a set of content zero.)
>
> **Step 4** (each region gives the same integral). Change variables on $\Delta_\sigma$ by $u_k = t_{\sigma(k)}$, $k = 1, \dots, n$: a linear map permuting coordinates, whose matrix is a permutation matrix with $|\det| = 1$, and which maps $\Delta_\sigma$ onto $\Delta_n$ ($t_{\sigma(1)} \ge \cdots \ge t_{\sigma(n)}$ becomes $u_1 \ge \cdots \ge u_n$). Under it $g_\sigma(t) = f(u_1)\cdots f(u_n)$. By the change-of-variables formula ([[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], entry by entry),
>
> $$
> \int_{\Delta_\sigma}g_\sigma(t)\,d^nt = \int_{\Delta_n}f(u_1)\cdots f(u_n)\,d^nu \qquad\text{for every } \sigma .
> $$
>
> **Step 5** (sum). There are $n!$ permutations, so $\int_{[a, b]^n}\mathcal O = n!\int_{\Delta_n}f(t_1)\cdots f(t_n)\,d^nt$, the first equality of part 2.
>
> **Step 6** (the simplex as an iterated integral). $\Delta_n = \{a \le t_1 \le b,\ (t_2, \dots, t_n) \in \Delta_{n-1}(a, t_1)\}$, where $\Delta_{n-1}(a, t_1)$ is the simplex of $n - 1$ ordered times in $[a, t_1]$. For $n = 2$ this is the type-I region $\{a \le t_1 \le b,\ a \le t_2 \le t_1\}$ and Fubini gives $\int_a^bdt_1\int_a^{t_1}dt_2$ ([[§23 Fubini's Theorem#^thm-23-2|452 Thm. §23.2]] with $g_1 = a$, $g_2(t_1) = t_1$); for general $n$ apply the same slicing in $t_1$ and induct on $n$. This is the second equality, with the factors already in decreasing order of their arguments.
>
> **Step 7** (part 3). With $f = 1$ ($N = 1$), $\mathcal O = 1$ and part 2 reads $(b - a)^n = n!\operatorname{vol}\Delta_n$. If the $f(t)$ commute, $\mathcal O(t) = f(t_1)\cdots f(t_n)$ in any order, the cube integral factorizes into $\bigl(\int_a^bf\bigr)^n$ (Fubini on the cube, [[§23 Fubini's Theorem#^thm-23-1|452 Thm. §23.1]] iterated), and part 2 divides it by $n!$.
>
> ⚑ By-product: the $\frac{1}{n!}$ of the exponential series and the $n!$ orderings of $n$ times cancel exactly; without commutativity this cancellation survives only for the *ordered* integrand → the time-ordered exponential, [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-6|Theorem §C6a.3.6]].
>
> **What the derivation shows.**
> - Only finite-dimensional linear algebra and Riemann integration were used; for operators on an infinite-dimensional space the same steps hold for norm-continuous bounded $f$ (Bochner integrals), and in field theory they are applied to the regularized theory.
> - Used in: the Dyson series of the interaction picture ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-6|Theorem §C6a.3.6]], [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]).

^der-ca-1-4

*Uses:* [[§22 Properties of the Integral#^thm-22-3|452 Thm. §22.3]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§23 Fubini's Theorem#^thm-23-2|452 Thm. §23.2]], [[§23 Fubini's Theorem#^thm-23-1|452 Thm. §23.1]]

> [!remark]- Connections
> - Dominated convergence is [[§23 The Dominated Convergence Theorem#^thm-23-3|551 Thm. §23.3]]; the whole content of Theorem §CA.1.1 is that the dominating function does not depend on the parameter, and the same check recurs in Sokhotski–Plemelj ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]]), in nascent delta functions ([[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], 3) and in every boundary value ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-1|Theorem §CA.7.1]]).
> - Abel's theorem says that a regulator $e^{-\varepsilon p}$ is harmless when the integral exists; the equal-time Wightman function shows the other case, where $e^{-\varepsilon E_{\mathbf p}}$ is not a regulator to be removed but the definition of a boundary value ([[§C2b.2 The Wightman Function#^thm-c2b-2-5|Theorem §C2b.2.5]], Step 5).
> - Theorem §CA.1.3 fails for distributions in the most useful way: there, limits and derivatives always commute ([[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], 2); C2a–C2b need the function version only for pointwise formulas such as the real-variable evaluation of the Wightman function ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]]).
> - **Used in** (C2a–C2b places): Theorem §CA.1.1 — analyticity of the Wightman function and its Euclidean and real-variable evaluations ([[§C2b.2 The Wightman Function#^thm-c2b-2-2|Theorem §C2b.2.2]], [[§C2b.2 The Wightman Function#^thm-c2b-2-4|Theorem §C2b.2.4]], [[§C2b.2 The Wightman Function#^thm-c2b-2-5|Theorem §C2b.2.5]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-6|Theorem §C2b.3.6]]), exchanges of integrals in the source problem ([[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-2|Theorem §C2b.9.2]]), differentiation under smeared mode integrals ([[§C2b.1 Heisenberg Fields#^thm-c2b-1-4|Theorem §C2b.1.4]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-12|Theorem §C2b.5.12]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-7|Theorem §C2b.7.7]]), the $\varepsilon \to 0^+$ limit of a contour ([[§C2b.6 Green's Functions and Contours#^thm-c2b-6-4|Theorem §C2b.6.4]]), differentiation under mode integrals for wave packets and the norm bound for a narrowing smeared field ([[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-2|Theorem §C2a.2.2]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-1|Theorem §C2a.3.1]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-7|Theorem §C2a.4.7]], [[§C2a.6 Coherent States and the Classical Field#^thm-c2a-6-4|Theorem §C2a.6.4]]), [[§C2a.1 Canonical Quantization of Fields|§C2a.1]] (Mathematical background), [[§C2a.2 Mode Expansion and the Mode Algebra|§C2a.2]]; Theorem §CA.1.2 — the spacelike Wightman function ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], second and third routes); Theorem §CA.1.3 — the third route to it ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]]).
> - **Used in** (C1a–C1b places): Theorem §CA.1.1 — the single-particle amplitude as a boundary value and in closed form ([[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-3|Theorem §C1a.3.3]], [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-5|Theorem §C1a.3.5]], [[§C2b.4 The Single-Particle Amplitude in Closed Form#^thm-c2b-4-3|Theorem §C2b.4.3]]), the Euler–Lagrange and Hamilton equations ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^thm-c1b-2-4|Theorem §C1b.2.4]], [[§C1b.4 Hamiltonian Field Theory#^thm-c1b-4-1|Theorem §C1b.4.1]], [[§C1b.4 Hamiltonian Field Theory#^thm-c1b-4-4|Theorem §C1b.4.4]]), conservation of a Noether charge ([[§C1b.6 Conserved Charges and Internal Symmetries#^thm-c1b-6-1|Theorem §C1b.6.1]], [[§C1b.5 Noether's Theorem#^rem-c1b-5-9|§C1b.5, Remark: In what sense these identities hold]]), [[§C1b.5 Noether's Theorem#^thm-c1b-5-3|Theorem §C1b.5.3]].
> - **Used in** (C5a–C5b places): Theorem §CA.1.1 — a solution of the Dirac equation as a wave packet of plane-wave spinors, differentiated under the integral ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^rem-c5a-11-2|§C5a.11, Remark: In what sense a general solution is a superposition of these plane waves]]).
> - **Used in** (C4 places): Theorem §CA.1.1 — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-5|Theorem §C4.4.5]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-7|Theorem §C4.11.7]], [[§C4.11 Vector-Field Propagators|§C4.11]].
> - **Used in** (C6a places): Theorem §CA.1.4 — the time-ordered form of the iterated integrals of the Dyson series ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-6|Theorem §C6a.3.6]]) and the Dyson series itself ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]), [[§C6a.3 The Time-Evolution Operator and Time Ordering|§C6a.3]], [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-6|Theorem §C6a.5.6]], [[§C6a.9 Position-Space Feynman Rules|§C6a.9]] (Mathematical background), [[§C6a.4 The Time-Evolution Operator Between Two Times|§C6a.4]] (Mathematical background); Theorem §CA.1.1 — the vacuum projection ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-1|Theorem §C6a.5.1]]) and the free field equations of the interaction-picture field ([[§C6a.2 The Interaction Picture#^thm-c6a-2-2|Theorem §C6a.2.2]]); Theorem §CA.1.3 — [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-5|Theorem §C6a.3.5]], [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]], [[§C6a.4 The Time-Evolution Operator Between Two Times|§C6a.4]] (Mathematical background).
> - The ordered simplex of Theorem §CA.1.4 is the same region Quantum Mechanics uses to bound the Dyson series, of volume $(t - t_0)^n/n!$ — [[§C3.1 The Time-Evolution Operator and the Schrödinger Equation#^der-c3-1-4|QM Derivation §C3.1.4]].
> - **Used in** (Electromagnetism C places): Theorem §CA.1.1 — differentiating potentials under the integral sign: the homotopy formula for the potential, the Coulomb integrals, the solid angle, line-like and planar distributions, the second derivatives of $1/r$, and the spherical multipole expansions ([[§C1.2 The Field Equations and the Bianchi Identity#^thm-c1-2-5|EM Theorem §C1.2.5]], [[§C2.1 The Static Limit and the Field of a Charge Distribution#^thm-c2-1-3|EM Theorem §C2.1.3]], [[§C2.2 Gauss's Law and the Solid Angle#^thm-c2-2-1|EM Theorem §C2.2.1]], [[§C2.2 Gauss's Law and the Solid Angle#^thm-c2-2-4|EM Theorem §C2.2.4]], [[§C3.1 Cartesian Multipole Moments and Dipole Layers#^thm-c3-1-3|EM Theorem §C3.1.3]], [[§C3.2 Spherical Multipole Expansions#^thm-c3-2-2|EM Theorem §C3.2.2]]).
> - **Used in** (CB places): Theorem §CA.1.1 — [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras|§CB.1]].
> - **Used in** (C11 places, Lecture 23): Theorem §CA.1.1 — the projection of a boundary configuration onto the vacuum with a continuous spectrum ([[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-5|Theorem §C11.4.5]]; [[§C11.4 Correlation Functions from the Path Integral|§C11.4]], Mathematical background).
> - **Used in** (Lecture 24 places): Theorem §CA.1.1 — differentiation of a Gaussian integral with respect to its linear term, and analyticity in the entries of the kernel ([[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^thm-ca-11-5|Theorem §CA.11.5]], [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives#^der-ca-11-3b|Derivation §CA.11.3, second route]]).
