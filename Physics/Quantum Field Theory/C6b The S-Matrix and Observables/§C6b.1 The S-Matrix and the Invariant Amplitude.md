---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6b
section: C6b.1
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C6a.14 Feynman Rules for Polynomial Interactions]] · ↑ [[· C6b The S-Matrix and Observables]] · [[§C6b.2 Transition Probabilities in a Box]] →

*Sources: the user's PHY 513 notes, Ch. 15 §15.1 (Definition "The $S$-matrix", paragraphs "'Matrix' is a historical term", "The fundamental observable?", "Relation to Chapter 13 (filled in)", Definition "The invariant amplitude $\mathcal M$", Derivation "Three properties of $\mathcal M$ (filled in)", Principle "Dynamics versus kinematics") · PHY 513 Lecture 15 (Larsen, 28 Oct 2026), Part A, slides 4–7, and transcript · PHY 513 Lecture 16 (Larsen, 2 Nov 2026), Part A, slides 4–7, and transcript (cluster decomposition, in and out states) · the user's PHY 513 notes, Lecture 16 update, §16.1–§16.2 · Peskin & Schroeder, An Introduction to Quantum Field Theory, §4.5, pp. 102–104, eqs. (4.70)–(4.73); §4.6, pp. 108–109, eqs. (4.87)–(4.90) · Yu Zhao-Huan, 量子场论讲义, §6.2, eqs. (6.122)–(6.127); §6.5, eqs. (6.272)–(6.275).*

Lectures 13–14 built the Feynman rules for correlation functions $\langle\Omega|T\{\hat\phi_H(x_1)\cdots\hat\phi_H(x_n)\}|\Omega\rangle$ ([[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]]). Correlation functions are the right idea but not what one really wants: nobody measures a correlation function. Lecture 15 asks what we do want to compute, and the answer of particle physics is the cross section and the decay rate. This section sets up the object they are made from. Particles that are widely separated early evolve into particles that are widely separated late; the linear map between the two is the $S$-matrix ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]). Removing the part in which nothing happens and the overall delta function of four-momentum conservation leaves one function, the invariant amplitude $\mathcal M$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]]), the only place where the dynamics enters. Lecture 16 relates the in and out states to free states by a prescription, the dressed free states ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]). [[§C6c.2 Contractions with External Particles|§C6c.2]]–[[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors|§C6c.5]] compute these matrix elements from the Dyson series with particles in the in and out states: contractions of fields with external particles, Wick's theorem between particle states, and which terms are scattering; [[§C6c.6 Feynman Rules for Amplitudes|§C6c.6]] gives the Feynman rules for $i\mathcal M$. The next sections turn $\mathcal M$ into cross sections, first by Yu's box route ([[§C6b.2 Transition Probabilities in a Box|§C6b.2]], [[§C6b.3 The Cross Section|§C6b.3]]), then by the course's wave packets ([[§C6b.8 Wave Packets and the Cross Section|§C6b.8]], [[§C6b.9 Evaluating the Cross Section|§C6b.9]]), with Lorentz invariance and two-body phase space in [[§C6b.4 Two-Body Scattering Kinematics|§C6b.4]], and decay rates ([[§C6b.5 Decay Widths|§C6b.5]]), and [[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]] states how $\mathcal M$ is read off from the correlation functions of Lecture 14. Yu treats the $S$-matrix in §6.2, eqs. (6.122)–(6.127), defining it as the interaction-picture evolution operator $U(+\infty, -\infty)$ between asymptotic states, and the split $S = \mathbb I + iT$ with the invariant amplitude in §6.5, eqs. (6.272)–(6.275), in the setting of the Dyson series of the $S$-operator.

**The setup of this chapter: what is prepared, what is measured, which theory.** Prepared: a few particles with nearly definite momenta, far apart in the far past (two for a scattering, one for a decay). Measured: the particles that emerge in the far future, counted in ranges of momentum; the observables are counting rates, the cross section and the decay rate. The theory: a Hamiltonian $\hat H = \hat H_0 + \hat H_{\rm int}$. Two settings run through C6b, and each formula says which it uses:
- *the interacting theory* ([[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]], the wave packets of [[§C6b.8 Wave Packets and the Cross Section|§C6b.8]]): the in and out states are states of the full $\hat H$ that look like free, widely separated particles at $\mp\infty$; the vacuum is $|\Omega\rangle$; the interaction is never switched off;
- *the free-state setting* (Yu's box, [[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]]; the decay chain, [[§C6b.5 Decay Widths#^mod-c6b-5-1|Model §C6b.5.1]]; the matrix elements of [[§C6c.2 Contractions with External Particles|§C6c.2]]–[[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors|§C6c.5]] and the amplitudes of [[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]]): the in and out states are free Fock states $\sqrt{2E}\,\hat a^\dagger\cdots|0\rangle$ of $\hat H_0$ over the free vacuum $|0\rangle$, and $\hat S = U(+\infty, -\infty)$ in the interaction picture ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-1|Theorem §C6b.1.1]]).

The two agree exactly when $\hat H_{\rm int}(t) \to 0$ for $|t| \to \infty$ (a source or interaction switched on and off, [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]], as in [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route|§C6c.7]]); for a permanent interaction ([[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]) they agree at lowest order, and beyond it the external particles carry $\sqrt Z$ and the physical mass ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^cau-c6b-1-1|Caution: "Free" means widely separated]], below; [[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]).

*Conventions* ([[Larsen PHY 513]]): $\hbar = c = 1$; states normalized relativistically, $\langle\mathbf p|\mathbf q\rangle = 2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$ ([[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]]); the $S$-matrix and the $T$-matrix are operators and carry hats, $\hat S$, $\hat T$ (the slides write $\mathcal S$, $\mathcal T$: Caution: Names for the S-matrix, the T-matrix and the amplitude, below); $\mathcal M$ is a number.

## The S-matrix

> [!definition] Definition §C6b.1.1: The S-Matrix
> A general scattering process takes free initial particles, momenta $\mathbf p_A, \mathbf p_B, \dots$, to free final particles, momenta $\mathbf p_1, \mathbf p_2, \dots$; "free" means widely separated. The initial time is $-T$, the final time $+T$, with $T$ large and positive: the time evolution is over $\Delta t = 2T$. The amplitude of the process is
>
> $$
> {}_{\rm out}\langle\mathbf p_1\mathbf p_2\cdots|\mathbf p_A\mathbf p_B\cdots\rangle_{\rm in} = \lim_{T\to\infty}\langle\mathbf p_1\mathbf p_2\cdots|e^{-i\hat H\,2T}|\mathbf p_A\mathbf p_B\cdots\rangle \equiv \langle\mathbf p_1\mathbf p_2\cdots|\hat S|\mathbf p_A\mathbf p_B\cdots\rangle ,
> $$
>
> with $\hat H$ the full Hamiltonian. The **$S$-matrix** $\hat S$ is the map between free particles early and late, a linear operator.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* in and out states of the full $\hat H$, widely separated particles, vacuum $|\Omega\rangle$ ([[§C6a.0 Setups and Observables#^cau-c6a-0-1|§C6a.0, Caution: Names for the vacua]]); exact; normalized relativistically ([[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]]: free field, free vacuum, [[§C2a.1 Canonical Quantization of Fields#^mod-c2a-1-1|Model §C2a.1.1]]), the normalization carried over to the asymptotic particles; in [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]] $\hat S = U(+\infty, -\infty)$ between free states exactly ([[§C6a.0 Setups and Observables#^thm-c6a-0-4|Theorem §C6a.0.4]], 1).
>
> *Source: PHY 513 Lecture 15, slide 4 ("A general scattering process: Free initial particles to free final particles … 'Initial' time $= -T$, 'final' time $+T$. $T$ large and positive. Time evolution over $\Delta t = 2T$ … The $\mathcal S$-matrix = map between free particles early and late. Comment: 'matrix' is a historical term = linear operator"), and transcript ("what I mean by free is not even necessarily that … the guys were created by a dagger … it's more just that they started out being widely separated") · the user's PHY 513 notes, Ch. 15 §15.1, eq. (Smatrixdef) · PS §4.5, eqs. (4.70)–(4.71) · Yu §6.2, eqs. (6.123)–(6.124)*

^def-c6b-1-1

> [!caution] Caution: "Free" means widely separated, not created by $\hat a^\dagger$ from the free vacuum
> The in and out states of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]] are states of the *interacting* theory that look like free, widely separated particles at $-T$ (in) or at $+T$ (out). They are eigenstates of $\hat H$, not of $\hat H_0$, and "in" and "out" states with the same labels are different states, because of the time evolution between the early and the late time. PS say the same: $|\mathbf k\rangle$ in their wave packet (4.65) "is a one-particle state of momentum $\mathbf k$ in the interacting theory", and in the free theory one would have $|\mathbf k\rangle = \sqrt{2E_{\mathbf k}}\,\hat a^\dagger_{\mathbf k}|0\rangle$. Relating these states to the free states $\hat a^\dagger\cdots|0\rangle$ is the same problem that the $T \to \infty(1 - i\varepsilon)$ limit solved for the vacuum ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-1|Theorem §C6a.5.1]]); for particle states Lecture 16 states a prescription of the same form ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]), and the LSZ formula justifies it (second semester; QFT C10, planned).
>
> *Source: PHY 513 Lecture 15, transcript · PS §4.5, p. 102 (after eq. (4.65)), p. 108 (eqs. (4.87)–(4.88)) · the user's PHY 513 notes, Ch. 15 §15.1*

^cau-c6b-1-1


Which states stand in the middle expression of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]: not the in and out states themselves, but states of the interacting theory given at one reference time, wave packets of the particles (PS (4.70)); $e^{-i\hat H\,2T}$ carries the one prepared at $-T$ to the one read at $+T$. They cannot be eigenstates of $\hat H$: if $\hat H|i\rangle = E_i|i\rangle$, then
$$
\langle f|e^{-i\hat H\,2T}|i\rangle = \sum_{k\ge0}\frac{(-2iT)^k}{k!}\langle f|\hat H^k|i\rangle = \sum_{k\ge0}\frac{(-2iTE_i)^k}{k!}\langle f|i\rangle = e^{-2iE_iT}\langle f|i\rangle ,
$$
a phase times the overlap: nothing would scatter.

> [!remark] Remark: "Matrix" is a historical term
> The name dates from a time when matrices counted as advanced mathematics; what is meant is a linear operator. Its matrix elements between basis states, $S_{fi} = \langle f|\hat S|i\rangle$, are what Yu arranges into a matrix with $f$ as the row index and $i$ as the column index (eq. (6.123)). The letter is Heisenberg's (*Streumatrix*, scattering matrix).
>
> *Source: PHY 513 Lecture 15, slide 4, and transcript · Yu §6.2, after eq. (6.123) · the user's PHY 513 notes, Ch. 15 §15.1*

^rem-c6b-1-1

> [!remark] Remark: The fundamental observable?
> Given the input of a process, the theory computes the output: the $S$-matrix describes all possible scattering processes, and slide 5 calls it "the fundamental observable in quantum field theory". This is a justifiable answer, but there are other justifiable answers. In condensed matter physics one rarely scatters particles; one has a material in some quantum state, perturbs it and asks how it responds. Those observables are **response functions**, Green's functions, not the $S$-matrix, so calling the $S$-matrix *the* observable is a slight bias, though natural in high-energy physics. The correlation functions of Lecture 14 are the Green's functions of that other point of view ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]]).
>
> *Source: PHY 513 Lecture 15, slide 5, and transcript · the user's PHY 513 notes, Ch. 15 §15.1 (paragraph "The fundamental observable?")*

^rem-c6b-1-2

The interaction picture of Lecture 13 gives a second expression for the same matrix elements, between free states, which is Yu's starting point.

> [!theorem] Theorem §C6b.1.1: S-Matrix Elements and the Interaction-Picture Evolution Operator
> Let $|i\rangle$, $|f\rangle$ be eigenstates of $\hat H_0$ with energies $E_i$, $E_f$, and let $U(t, t')$ be the evolution operator of [[§C6a.4 The Time-Evolution Operator Between Two Times#^def-c6a-4-1|Def. §C6a.4.1]]. Then
>
> $$
> \langle f|U(T, -T)|i\rangle = e^{i(E_f + E_i)T}\,\langle f|e^{-i\hat H\,2T}|i\rangle :
> $$
>
> between eigenstates of $\hat H_0$ the two matrix elements differ by a phase, which drops out of every probability.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]] (exact), [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]] (lowest order); *applies:* the identity holds for any $\hat H$ (interaction picture, $\hat H = \hat H_0 + \hat H_{\rm int}$, free states); it identifies the $\hat S$ of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]] with $U(+\infty, -\infty)$ between free states, up to the phase, only where free states may replace the in and out states: exactly if $\hat H_{\rm int}(t) \to 0$ for $|t| \to \infty$, for a permanent interaction at lowest order only ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^cau-c6b-1-1|Caution: "Free" means widely separated]]; [[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]).
>
> *Source: the user's PHY 513 notes, Ch. 15 §15.1 (paragraph "Relation to Chapter 13 (filled in)") · Yu §6.2, eqs. (6.122)–(6.125) (the $S$-operator $S = U(+\infty, -\infty)$)*

^thm-c6b-1-1

> [!derivation]- Derivation
> **Step 1** (the definition at $t = T$, $t' = -T$). [[§C6a.4 The Time-Evolution Operator Between Two Times#^def-c6a-4-1|Def. §C6a.4.1]] with $t - t' = 2T$ gives
>
> $$
> U(T, -T) = e^{i\hat H_0T}\,e^{-i\hat H\,2T}\,e^{-i\hat H_0(-T)} = e^{i\hat H_0T}\,e^{-i\hat H\,2T}\,e^{i\hat H_0T} .
> $$
>
> **Step 2** (act on the eigenstates). With $\hat H_0|i\rangle = E_i|i\rangle$, $\hat H_0|f\rangle = E_f|f\rangle$ and the power series of the exponential,
>
> $$
> e^{i\hat H_0T}|i\rangle = \sum_{k\ge0}\frac{(iT)^k}{k!}\hat H_0^k|i\rangle = \sum_{k\ge0}\frac{(iT)^k}{k!}E_i^k|i\rangle = e^{iE_iT}|i\rangle , \qquad \langle f|e^{i\hat H_0T} = \bigl(e^{-i\hat H_0T}|f\rangle\bigr)^\dagger = \bigl(e^{-iE_fT}|f\rangle\bigr)^\dagger = e^{iE_fT}\langle f| ,
> $$
>
> the second because $\hat H_0$ is self-adjoint and $E_f$ is real.
>
> **Step 3** (combine). Sandwich Step 1 between $\langle f|$ and $|i\rangle$ and use Step 2 on the outer factors:
>
> $$
> \langle f|U(T, -T)|i\rangle = \bigl(\langle f|e^{i\hat H_0T}\bigr)\,e^{-i\hat H\,2T}\,\bigl(e^{i\hat H_0T}|i\rangle\bigr) = e^{iE_fT}\,e^{iE_iT}\,\langle f|e^{-i\hat H\,2T}|i\rangle = e^{i(E_f + E_i)T}\,\langle f|e^{-i\hat H\,2T}|i\rangle ,
> $$
>
> and $|e^{i(E_f + E_i)T}| = 1$, so $|\langle f|U(T, -T)|i\rangle|^2 = |\langle f|e^{-i\hat H\,2T}|i\rangle|^2$.
>
> ⚑ By-product: with $T \to \infty$ this suggests $\hat S = U(+\infty, -\infty) = T\{\exp[-i\int_{-\infty}^{\infty}dt\,\hat H_I(t)]\}$ ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]), Yu's definition (eqs. (6.125)–(6.126)), which makes Dyson's series a series for $\hat S$; Lecture 16 adopts it as a prescription ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]). It is heuristic: the phase oscillates without a limit as $T \to \infty$, and the true in and out states are eigenstates of $\hat H$, not $\hat H_0$ (Caution: "Free" means widely separated, above). → Remark: Yu's route, below.
>
> **What the derivation shows.**
> - Between free states, the $S$-matrix of the course and Yu's $U(+\infty, -\infty)$ agree up to a phase.
> - What the phase hides, the difference between free and interacting asymptotic states, is the subject of LSZ (second semester; QFT C10, planned); Lecture 16 replaces it by the prescription [[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]].

^der-c6b-1-1

*Uses:* [[§C6a.4 The Time-Evolution Operator Between Two Times#^def-c6a-4-1|Def. §C6a.4.1]], [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]

Lecture 16 turns the heuristic by-product of Theorem §C6b.1.1 into the course's prescription for the in and out states, the step from "Feynman rules ⇒ correlation functions" to "Feynman rules ⇒ $S$-matrix" (slide 4: "Drawback of direct route: some heuristic steps").

> [!principle] Principle §C6b.1.2: Cluster Decomposition
> Processes far apart do not affect each other: whether or not there is a particle far away does not matter for what happens here. At early and late times the particles of a process are widely separated, so the space of $n$ widely separated interacting particles is built from the one-particle space,
>
> $$
> \mathcal H_{n\text{-particle}} \simeq \mathcal H_{1\text{-particle}}^{\otimes n} \quad (\text{symmetrized for identical bosons: } \operatorname{Sym}^n\mathcal H_{1\text{-particle}}) ,
> $$
>
> and multiparticle in and out states are formed from single-particle states. In the free theory the Fock space realizes this with $\hat a^\dagger$'s ([[§C2a.3 Energy, Momentum and the Zero-Point Energy#^pr-c2a-3-2|Principle §C2a.3.2]]); with interactions the single-particle states themselves still differ from free ones, they are "dressed" ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^cau-c6b-1-1|Caution: "Free" means widely separated]]).
>
> *Domain:* an assumption ("Simplifying assumption", slide 5; an axiom of axiomatic field theory); the user's notes state it as a Definition, here a principle because it is assumed, not derived; about widely separated particles at early and late times, not about the interaction region.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* the asymptotic states of the interacting theory, exact as an assumption; it says nothing about how a single dressed particle differs from a free one.
>
> *Source: PHY 513 Lecture 16 (Larsen, 2 Nov 2026), slide 5 ("Simplifying assumption: Cluster Decomposition. Widely separated interacting states at early/late times $\mathcal H_{\rm n-particle} \simeq \mathcal H^n_{\rm 1-particle}$. So: can form multiparticle states from single particle states"), and transcript ("in this sort of axiomatic field theory, they would say that our $n$-particle Hilbert space is actually the one-particle Hilbert space to the $n$th power") · the user's PHY 513 notes, Lecture 16 update, §16.2 "Cluster decomposition" (Definition "Cluster decomposition"; "Filled in: why 'symmetrized'") · Schwartz §7.3, p. 97 (local fields built from creation and annihilation operators guarantee cluster decomposition)*

^pr-c6b-1-2

> [!principle] Principle §C6b.1.3: Interacting In and Out States
> 1. *Prescription.* With multiparticle states built from single-particle ones ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-2|Principle §C6b.1.2]]), the in and out states of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]] are the free states $|\cdots\rangle_0 = \sqrt{2E}\,\hat a^\dagger\cdots|0\rangle$ dressed by the interaction-picture evolution ([[§C6a.4 The Time-Evolution Operator Between Two Times#^def-c6a-4-1|Def. §C6a.4.1]]) from the far past and into the far future, as the interacting vacuum is $U(0, -T)|0\rangle$ up to normalization ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-2|Theorem §C6a.5.2]]):
>
> $$
> |\mathbf p_A\mathbf p_B\cdots\rangle_{\rm in} = U(0, -T)\,|\mathbf p_A\mathbf p_B\cdots\rangle_0 , \qquad {}_{\rm out}\langle\mathbf p_1\mathbf p_2\cdots| = {}_0\langle\mathbf p_1\mathbf p_2\cdots|\,U(T, 0) , \qquad T \to \infty(1 - i\varepsilon) .
> $$
>
> 2. *The $S$-matrix formula.* Then, with the vacuum bubbles (diagrams disconnected from all external particles) omitted,
>
> $$
> \langle\mathbf p_1\mathbf p_2\cdots|\hat S|\mathbf p_A\mathbf p_B\cdots\rangle = \lim_{T\to\infty(1 - i\varepsilon)}{}_0\langle\mathbf p_1\mathbf p_2\cdots|\,T\Bigl\{\exp\Bigl[-i\int_{-T}^{T}dt\,\hat H_I(t)\Bigr]\Bigr\}\,|\mathbf p_A\mathbf p_B\cdots\rangle_0 .
> $$
>
> *Domain:* a prescription, not derived in the course ("Detailed justification: 2nd semester": the LSZ formula, [[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]]); the normalization factors of the dressed states are not computed: the omitted bubbles stand for the vacuum's, as $(e^{-iE_0T}\langle\Omega|0\rangle)^{-1}$ does in the master formula, and the particles' are the factors $\sqrt Z$ of LSZ, one per external particle (the user's notes, "what is still being neglected"); the free states are what the homework uses.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* a permanent interaction, in and out states of the full $\hat H$ replaced by dressed free states over $|0\rangle$; valid at lowest order, beyond it the one-particle states carry $\sqrt Z$ and the physical mass ([[§C2b.1 Heisenberg Fields#^cau-c2b-1-3|§C2b.1, Caution: With interactions, the one-particle matrix element carries √Z]]; [[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]); in [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]] part 2 is exact with nothing omitted: $|0\rangle$ is the in and out vacuum and the source-to-source lines are the vacuum-persistence amplitude ([[§C6a.0 Setups and Observables#^thm-c6a-0-4|Theorem §C6a.0.4]], 1; [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]]).
>
> *Source: PHY 513 Lecture 16 (Larsen, 2 Nov 2026), slides 4–7 (slide 5: "Remaining challenge: 'single particle states' differ from free theory: 'dressing' by interactions"; slide 7: "Prescription: … Additionally: omit vacuum bubbles (diagrams disconnected from external points). Detailed justification: 2nd semester") · PS §4.6, pp. 108–109, eqs. (4.87)–(4.90) ("If the formula (4.88) could somehow be justified …") · the user's PHY 513 notes, Lecture 16 update, §16.2, Principle "The working formula for the $S$-matrix" and paragraphs "Filled in: the composition step", "Filled in: what is still being neglected" · PHY 513 Lecture 16, transcript ("There is no such thing as an electron that comes without its electric field. It's necessarily interacting with itself"; the homework uses the free states, the user's notes, §16.2)*

^pr-c6b-1-3

> [!derivation]- Derivation (of part 2 from part 1)
> **Step 1** (the definition). By [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]] and part 1,
>
> $$
> \langle\mathbf p_1\mathbf p_2\cdots|\hat S|\mathbf p_A\mathbf p_B\cdots\rangle = {}_{\rm out}\langle\mathbf p_1\mathbf p_2\cdots|\mathbf p_A\mathbf p_B\cdots\rangle_{\rm in} = {}_0\langle\mathbf p_1\mathbf p_2\cdots|\,U(T, 0)\,U(0, -T)\,|\mathbf p_A\mathbf p_B\cdots\rangle_0 .
> $$
>
> **Step 2** (composition). [[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-1|Theorem §C6a.4.1]], 2, with $t_1 = T$, $t_2 = 0$, $t_3 = -T$: $U(T, 0)\,U(0, -T) = U(T, -T)$.
>
> **Step 3** (Dyson). [[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-2|Theorem §C6a.4.2]] at $t = T$, $t' = -T$:
>
> $$
> U(T, -T) = T\Bigl\{\exp\Bigl[-i\int_{-T}^{T}dt\,\hat H_I(t)\Bigr]\Bigr\} ,
> $$
>
> which is part 2 before the bubbles are dealt with.
>
> **Step 4** (why the bubbles go). For the vacuum the same dressing needs a normalization: $|\Omega\rangle = \lim U(0, -T)|0\rangle/(e^{-iE_0T}\langle\Omega|0\rangle)$ ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-2|Theorem §C6a.5.2]]), and the product of the two normalizations is the vacuum-to-vacuum amplitude $\langle0|U(T, -T)|0\rangle$, the sum of the vacuum bubbles ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-4|Theorem §C6a.5.4]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-2|Theorem §C6a.12.2]]). In ${}_0\langle f|U(T, -T)|i\rangle_0$ the bubbles share no line with the particles, and they factor out as in [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-4|Theorem §C6a.12.4]]:
>
> $$
> {}_0\langle f|U(T, -T)|i\rangle_0 = \Bigl(\sum\text{diagrams without bubbles}\Bigr)\times\langle0|U(T, -T)|0\rangle .
> $$
>
> Dividing by the normalization, as the master formula divides by its denominator ([[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]]), removes the second factor: "omit vacuum bubbles". The dressing of the particle states needs further factors (PS p. 109: "so horrible that we have not even attempted to write them down"); the prescription drops them: this is the heuristic step.
>
> **Step 5** (a source switched off). In [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]] $\hat H_I(t) = 0$ outside $[t_1, t_2]$, so for $T > |t_1|, |t_2|$ the free states at $\mp T$ are the exact in and out states and $U(T, -T) = \hat S$ ([[§C6a.0 Setups and Observables#^thm-c6a-0-4|Theorem §C6a.0.4]], 1); no normalization is divided out, and the source-to-source diagrams stay ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]]).
>
> **What the derivation shows.**
> - The only new input over Lecture 13 is part 1 for particle states; Steps 1–3 are exact identities, Step 4 is where the prescription replaces a computation.
> - Two kinds of diagram are still not part of the scattering: particles passing through untouched and corrections on an external leg; they are sorted out in [[§C6c.3 Wick's Theorem between Particle States#^thm-c6c-3-3|Theorem §C6c.3.3]], [[§C6c.4 First Order꞉ Enumerate, then Filter#^thm-c6c-4-6|Theorem §C6c.4.6]], [[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c6c-5-3|Theorem §C6c.5.3]] and [[§C6c.6 Feynman Rules for Amplitudes|§C6c.6]] (PS (4.90): "connected, amputated").

^der-c6b-1-3

*Uses:* [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]], [[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-1|Theorem §C6a.4.1]], [[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-2|Theorem §C6a.4.2]], [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-2|Theorem §C6a.5.2]], [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-4|Theorem §C6a.5.4]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-2|Theorem §C6a.12.2]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-4|Theorem §C6a.12.4]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]], [[§C6a.0 Setups and Observables#^thm-c6a-0-4|Theorem §C6a.0.4]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]]

*Procedure:* [[P6 Tree Amplitude from a Lagrangian#^p6-7|P6, step 7]]

![[ph-qft-c6b-1-1.svg]]
*[[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]] on a time axis. The free state $|\mathbf p_A\mathbf p_B\rangle_0$ at $-T$ is dressed by $U(0, -T)$ into the in state at the reference time $0$; the out state is the free ${}_0\langle\mathbf p_1\mathbf p_2|$ at $+T$ carried back by $U(T, 0)$. Their overlap is ${}_0\langle\mathbf p_1\mathbf p_2|U(T, -T)|\mathbf p_A\mathbf p_B\rangle_0$, the time-ordered exponential over $[-T, T]$. Added figure.*

## S = 1 + iT and the amplitude

> [!definition] Definition §C6b.1.2: The T-Matrix
> If in = out, nothing happened; if in ≠ out, the interactions did something. The two outcomes are separated by removing the "1":
>
> $$
> \hat S = \mathbb 1 + i\hat T .
> $$
>
> $\mathbb 1$ is the "nothing happened" part and the **$T$-matrix** $\hat T$ the "stuff happened" part.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* any $\hat S$ of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]; exact.
>
> *Source: PHY 513 Lecture 15, slide 6 ("in = out ⇒ nothing happens ⇒ remove '1': $\mathcal S = 1 + i\mathcal T$; in ≠ out ⇒ interactions ⇒ $i\mathcal T$"), and transcript ("one is that sometimes maybe literally nothing happens … the $T$ is the stuff happened part") · the user's PHY 513 notes, Ch. 15 §15.1, eq. (SoneiT) · PS §4.5, eq. (4.72) · Yu §6.5, eqs. (6.272)–(6.274)*

^def-c6b-1-2


Why the $i$ in $\hat S = \mathbb 1 + i\hat T$: in the interaction picture ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]; Yu (6.126), (6.272)) the first-order term of the Dyson series carries a factor $-i$ (the $n$-th term $(-i)^n$),
$$
\hat S = \sum_{n\ge0}\frac{(-i)^n}{n!}\int dt_1\cdots dt_n\,T\{\hat H_I(t_1)\cdots\hat H_I(t_n)\} = \mathbb 1 - i\int dt\,\hat H_I(t) + O(\hat H_I^2) \quad\Rightarrow\quad i\hat T = -i\int dt\,\hat H_I(t) + O(\hat H_I^2) ,
$$
so $\hat T = -\int dt\,\hat H_I(t) + O(\hat H_I^2)$ starts with no $i$: the $i$ is split off so that $\hat T$ is the interaction itself at first order. Yu: "$iT$ 包含所有 $n \ge 1$ 的项".

> [!theorem] Theorem §C6b.1.4: The S-Matrix Conserves Four-Momentum
> Assume the theory is translation invariant: the four-momentum $\hat P^\mu = (\hat H, \hat{\mathbf P})$ satisfies $[\hat H, \hat P^\mu] = 0$, and the in and out states are eigenstates of $\hat P^\mu$ with eigenvalues $p_i = \sum_{A, B, \dots}p$ and $p_f = \sum_{1, 2, \dots}p$. Then $[\hat S, \hat P^\mu] = 0$, and every matrix element of $i\hat T$ between such states, as a distribution in the momenta, is of the form
>
> $$
> \langle\mathbf p_1\mathbf p_2\cdots|i\hat T|\mathbf p_A\mathbf p_B\cdots\rangle = \delta^4(p_i - p_f)\;C(p_A, p_B, \dots; p_1, p_2, \dots) ,
> $$
>
> with a coefficient $C$ assumed smooth in the momenta on the surface $p_i = p_f$.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* exact, all orders, for a translation-invariant $\hat H$; not for an external source, which supplies momentum ([[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]: $\tilde j(k)$ at a source vertex).
>
> *Source: PHY 513 Lecture 15, slide 6 ("$\mathcal T$ conserves energy-momentum so remove $\delta$-function"), and transcript ("this is a relativistic theory, and therefore, the final outcome has the same total four momentum as the incoming … this whole thing here will be proportional to a delta function") · the user's PHY 513 notes, Ch. 15 §15.1, Derivation "Three properties of $\mathcal M$ (filled in)", first paragraph · PS §4.5, p. 104 · stated as a distribution here*

^thm-c6b-1-4

> [!derivation]- Derivation
> **Step 1** ($\hat S$ commutes with $\hat P^\mu$). $\hat P^\mu$ is conserved because the theory is invariant under translations in space and time (Noether, [[§C1b.7 Spacetime Symmetries꞉ Energy and Momentum|§C1b.7]]; the generator form [[§C3.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c3-5-2|Theorem §C3.5.2]]): $[\hat H, \hat P^\mu] = 0$. By induction on $k$,
>
> $$
> [\hat H^k, \hat P^\mu] = \hat H\,[\hat H^{k-1}, \hat P^\mu] + [\hat H, \hat P^\mu]\,\hat H^{k-1} = \hat H\cdot0 + 0\cdot\hat H^{k-1} = 0 ,
> $$
>
> and term by term in the exponential series,
>
> $$
> \bigl[e^{-i\hat H\,2T}, \hat P^\mu\bigr] = \sum_{k\ge0}\frac{(-2iT)^k}{k!}\,[\hat H^k, \hat P^\mu] = 0 \qquad\text{for every } T .
> $$
>
> In the limit $T \to \infty$ of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]] (taken in matrix elements between its states), $\hat S\hat P^\mu = \hat P^\mu\hat S$.
>
> **Step 2** (matrix elements). Sandwich $\hat S\hat P^\mu - \hat P^\mu\hat S = 0$ between $\langle f|$ and $|i\rangle$, using $\hat P^\mu|i\rangle = p_i^\mu|i\rangle$ and $\langle f|\hat P^\mu = p_f^\mu\langle f|$ ($\hat P^\mu$ self-adjoint, eigenvalues real):
>
> $$
> 0 = \langle f|\hat S\hat P^\mu|i\rangle - \langle f|\hat P^\mu\hat S|i\rangle = p_i^\mu\langle f|\hat S|i\rangle - p_f^\mu\langle f|\hat S|i\rangle = (p_i - p_f)^\mu\,\langle f|\hat S|i\rangle \qquad (\mu = 0, 1, 2, 3) .
> $$
>
> The same computation with $\mathbb 1$ in place of $\hat S$ gives $(p_i - p_f)^\mu\langle f|i\rangle = 0$. Subtracting, with $i\hat T = \hat S - \mathbb 1$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-2|Def. §C6b.1.2]]):
>
> $$
> (p_i - p_f)^\mu\,\langle f|i\hat T|i\rangle = (p_i - p_f)^\mu\langle f|\hat S|i\rangle - (p_i - p_f)^\mu\langle f|i\rangle = 0 .
> $$
>
> **Step 3** (support). Change variables from the momenta to $\Delta = p_i - p_f$ and the remaining independent momenta, a linear change of variables with constant Jacobian ([[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 1). Write $A(\Delta) \equiv \langle f|i\hat T|i\rangle$, a distribution in $\Delta$ with the remaining momenta as parameters. Step 2 reads $\Delta^\mu A = 0$ for $\mu = 0, \dots, 3$. Let $\varphi$ be a test function with $0 \notin \operatorname{supp}\varphi$. On $\operatorname{supp}\varphi$ some $\Delta^\mu \ne 0$, so $\varphi = \sum_\mu\Delta^\mu\psi_\mu$ with smooth $\psi_\mu = \varphi\,\Delta^\mu/|\Delta|_E^2$ ($|\Delta|_E^2 = \sum_\nu(\Delta^\nu)^2$, Euclidean), and, with the product of a distribution and a smooth function ([[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]),
>
> $$
> A[\varphi] = \sum_\mu A[\Delta^\mu\psi_\mu] = \sum_\mu(\Delta^\mu A)[\psi_\mu] = 0 :
> $$
>
> $\operatorname{supp}A \subseteq \{\Delta = 0\}$.
>
> **Step 4** (only δ itself survives). By [[§CA.2 Generalized Functions#^thm-ca-2-2|Theorem §CA.2.2]], $A = \sum_{|\alpha|\le N}c_\alpha\,\partial^\alpha\delta^4(\Delta)$, with multi-indices $\alpha = (\alpha_0, \dots, \alpha_3)$ and $\partial^\alpha = \partial_{\Delta^0}^{\alpha_0}\cdots\partial_{\Delta^3}^{\alpha_3}$. Multiplication by $\Delta^\mu$ on each term, from the definitions of the derivative of a distribution and of its product with a smooth function ([[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]; for the gradient of δ, [[§CA.2 Generalized Functions#^thm-ca-2-3|Theorem §CA.2.3]]) and the Leibniz rule at $\Delta = 0$:
>
> $$
> \bigl(\Delta^\mu\,\partial^\alpha\delta^4\bigr)[\varphi] = (-1)^{|\alpha|}\,\partial^\alpha(\Delta^\mu\varphi)\big|_{\Delta=0} = (-1)^{|\alpha|}\,\alpha_\mu\,\partial^{\alpha - e_\mu}\varphi\big|_{\Delta=0} = -\alpha_\mu\,\bigl(\partial^{\alpha - e_\mu}\delta^4\bigr)[\varphi] ,
> $$
>
> since every Leibniz term in which no derivative hits $\Delta^\mu$ still carries a factor $\Delta^\mu = 0$. So $\Delta^\mu\partial^\alpha\delta^4 = -\alpha_\mu\,\partial^{\alpha - e_\mu}\delta^4$; the lowest cases are $\Delta^\mu\delta^4(\Delta) = 0$ and $\Delta^\mu\partial_{\Delta^\nu}\delta^4(\Delta) = -\delta^\mu_\nu\,\delta^4(\Delta)$. Hence
>
> $$
> 0 = \Delta^\mu A = -\sum_{|\alpha|\le N,\ \alpha_\mu\ge1}\alpha_\mu\,c_\alpha\,\partial^{\alpha - e_\mu}\delta^4(\Delta) .
> $$
>
> The derivatives $\partial^\beta\delta^4$ for distinct $\beta$ are linearly independent (test them on $\varphi = \Delta^\beta$ near 0), and $\alpha \mapsto \alpha - e_\mu$ is injective, so $\alpha_\mu c_\alpha = 0$ for every $\alpha$ and $\mu$. Every $\alpha \ne 0$ has some $\alpha_\mu \ge 1$: $c_\alpha = 0$ for $|\alpha| \ge 1$, and
>
> $$
> A = c_0\,\delta^4(\Delta) = \delta^4(p_i - p_f)\;C(p_A, p_B, \dots; p_1, p_2, \dots) .
> $$
>
> The coefficient $C = c_0$ depends on the remaining momenta; that it is smooth there is the assumption in the statement.
>
> **What the derivation shows.**
> - The delta function is forced by symmetry alone, before any particular theory is specified; only its coefficient knows the dynamics.
> - The assumption that $C$ is smooth excludes further delta functions, which come from parts of the process in which some particles do not interact at all (disconnected pieces, [[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]]).

^der-c6b-1-4

*Uses:* [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]], [[§C3.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c3-5-2|Theorem §C3.5.2]], [[§CA.2 Generalized Functions#^thm-ca-2-2|Theorem §CA.2.2]], [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]], [[§CA.2 Generalized Functions#^thm-ca-2-3|Theorem §CA.2.3]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]]

> [!definition] Definition §C6b.1.3: The Invariant Amplitude
> Since $\hat T$ conserves energy-momentum ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-4|Theorem §C6b.1.4]]), the delta function is removed:
>
> $$
> \langle\mathbf p_1\mathbf p_2\cdots|i\hat T|\mathbf p_A\mathbf p_B\cdots\rangle = (2\pi)^4\delta^4\Bigl(\sum_{A, B, \dots}p - \sum_{1, 2, \dots}p\Bigr)\;i\mathcal M(p_A, p_B, \dots \to p_1, p_2, \dots) .
> $$
>
> The **amplitude** $\mathcal M$, the "invariant matrix element", is dynamical data.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* exact, for translation-invariant theories and relativistically normalized states; $\mathcal M$ from free states and the Feynman rules is lowest order ([[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]).
>
> *Source: PHY 513 Lecture 15, slide 6 ("$\langle\vec p_1\vec p_2\ldots|i\mathcal T|\vec p_A\vec p_B\ldots\rangle = (2\pi)^4\delta^{(4)}(\sum_{A,B,\ldots}p - \sum_{1,2,\ldots}p)\,i\mathcal M$. Amplitude $\mathcal M$ = 'invariant matrix element'. The amplitude is dynamical data."), and transcript ("The coefficient of that we call $M$") · the user's PHY 513 notes, Ch. 15 §15.1, eq. (Mdef) · PS §4.5, eq. (4.73) · Yu §6.5, eq. (6.275)*

^def-c6b-1-3

*Procedure:* [[P6 Tree Amplitude from a Lagrangian#^p6-6|P6, step 6]], [[P7 From ℳ to σ or Γ#^p7-2|P7, step 2]]


Where the $(2\pi)^4$ and the $i$ of $i\mathcal M$ come from: at first order $\langle f|i\hat T|i\rangle = -i\int d^4x\,\langle f|\hat{\mathcal H}_I(x)|i\rangle$, and every external particle contributes a plane wave $e^{\pm ip\cdot x}$ ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]]), so the vertex integral is ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]])
$$
\int d^4x\;e^{i(\sum_{\rm out}p - \sum_{\rm in}p)\cdot x} = (2\pi)^4\delta^4\Bigl(\sum_{\rm in}p - \sum_{\rm out}p\Bigr) .
$$
The $i$ is kept with $\mathcal M$ so that a vertex $-i\lambda$ gives $i\mathcal M = -i\lambda$, $\mathcal M = -\lambda$ ([[§C6c.1 Amplitudes from Correlation Functions#^ex-c6c-1-1|Example §C6c.1.1]]); $(2\pi)^4\delta^4(0)$, which squaring this delta function produces, is the spacetime volume of a box, $\tilde V\tilde T$, with $2\pi\delta(0) = \tilde T$ the duration ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-10|Theorem §CA.4.10]]; [[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-3|Theorem §C6b.2.3]]).

> [!remark] Remark: What "dynamical" means
> Dynamical data are quantities that depend on the potentials, that is, on which theory is considered; they cannot be obtained from energy conservation alone. Everything else in a cross section or a decay rate, the $\mathbb 1$, the delta function, the normalization of the states, the phase space, is kinematics and is the same in every theory. So $\mathcal M$ is the matrix element actually wanted, and the Feynman rules are rules for computing it ([[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]]).
>
> *Source: PHY 513 Lecture 15, transcript · the user's PHY 513 notes, Ch. 15 §15.1*

^rem-c6b-1-3

> [!theorem] Theorem §C6b.1.5: The Mass Dimension of the Amplitude
> For a process with $N$ external particles in total (initial plus final),
>
> $$
> [\mathcal M] = 4 - N .
> $$
>
> For $2 \to 2$ scattering $\mathcal M$ is dimensionless, as is the coupling $\lambda$ of $\phi^4$ theory ([[§C6a.1 From Free to Interacting Fields#^thm-c6a-1-2|Theorem §C6a.1.2]]).
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* relativistic normalization of all $N$ external particles, four spacetime dimensions; exact, every order.
>
> *Source: the user's PHY 513 notes, Ch. 15 §15.1, Derivation "Three properties of $\mathcal M$ (filled in)", second paragraph*

^thm-c6b-1-5

> [!derivation]- Derivation
> **Step 1** (one-particle states). With $[E] = 1$ and $[\delta^3(\mathbf p)] = -3$, the normalization of [[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]] gives
>
> $$
> 2\,[|\mathbf p\rangle] = [\langle\mathbf p|\mathbf q\rangle] = \bigl[2E_{\mathbf p}(2\pi)^3\delta^3(\mathbf p - \mathbf q)\bigr] = 1 + (-3) = -2 \quad\Rightarrow\quad [|\mathbf p\rangle] = -1 .
> $$
>
> **Step 2** ($k$-particle states). For $k = 2$ the overlap is ([[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-2|Theorem §C2a.4.2]] with the factors $\sqrt{2E}$ of [[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]])
>
> $$
> \langle\mathbf p_1\mathbf p_2|\mathbf q_1\mathbf q_2\rangle = \sqrt{2E_{\mathbf p_1}2E_{\mathbf p_2}2E_{\mathbf q_1}2E_{\mathbf q_2}}\;(2\pi)^6\bigl[\delta^3(\mathbf p_1 - \mathbf q_1)\delta^3(\mathbf p_2 - \mathbf q_2) + \delta^3(\mathbf p_1 - \mathbf q_2)\delta^3(\mathbf p_2 - \mathbf q_1)\bigr] ,
> $$
>
> of dimension $\frac12(1 + 1 + 1 + 1) - 3 - 3 = -4$, so $[|\mathbf p_1\mathbf p_2\rangle] = -2$. In general each particle brings $\sqrt{2E}\cdot\sqrt{2E}$ and one $\delta^3$ to the overlap, dimension $k\cdot1 - 3k = -2k$, so $[|\mathbf p_1\cdots\mathbf p_k\rangle] = -k$.
>
> **Step 3** ($\hat S$ and $\hat T$ are dimensionless). $[\hat H] = 1$ and $[T] = -1$, so the exponent of $e^{-i\hat H\,2T}$ is dimensionless and $[\hat S] = 0$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]); $i\hat T = \hat S - \mathbb 1$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-2|Def. §C6b.1.2]]) gives $[\hat T] = 0$.
>
> **Step 4** (both sides of Def. §C6b.1.3). With $k_i$ initial and $k_f$ final particles, $N = k_i + k_f$:
>
> $$
> \underbrace{-k_f}_{\langle\mathbf p_1\cdots|} + \underbrace{0}_{i\hat T} + \underbrace{(-k_i)}_{|\mathbf p_A\cdots\rangle} = -N \;=\; \underbrace{0}_{(2\pi)^4} + \underbrace{(-4)}_{\delta^4} + [\mathcal M] \quad\Rightarrow\quad [\mathcal M] = 4 - N .
> $$
>
> **What the derivation shows.**
> - The dimension of $\mathcal M$ is fixed by the number of external particles alone; for $N = 4$ the amplitude is dimensionless, so at lowest order in $\phi^4$ theory it can only be a number times $\lambda$ ([[§C6c.1 Amplitudes from Correlation Functions#^ex-c6c-1-1|Example §C6c.1.1]]).

^der-c6b-1-5

*Uses:* [[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-2|Theorem §C2a.4.2]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-2|Def. §C6b.1.2]]

> [!theorem] Theorem §C6b.1.6: The Amplitude of Spinless Particles Is Lorentz Invariant
> If $\hat S$ commutes with the unitary representation $U(\Lambda)$ of the proper orthochronous Lorentz group on the in and out states, and the particles are spinless, then
>
> $$
> \mathcal M(\Lambda p_A, \Lambda p_B, \dots \to \Lambda p_1, \Lambda p_2, \dots) = \mathcal M(p_A, p_B, \dots \to p_1, p_2, \dots) \qquad \text{for every } \Lambda \in SO^+(1, 3) .
> $$
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* exact, every order, under the hypothesis on $\hat S$; spinless particles.
>
> *Source: the user's PHY 513 notes, Ch. 15 §15.1, Derivation "Three properties of $\mathcal M$ (filled in)", third paragraph · PHY 513 Lecture 15, slide 6 ("invariant matrix element") · Yu §6.5, after eq. (6.275) ("$\mathcal M$ 是 Lorentz 不变的")*

^thm-c6b-1-6

> [!derivation]- Derivation
> **Step 1** (states). For a spinless particle, at $a = 0$ ([[§C3.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c3-5-4|Theorem §C3.5.4]], 1–2),
>
> $$
> U(\Lambda)|\mathbf p_A\mathbf p_B\cdots\rangle = |\Lambda\mathbf p_A\,\Lambda\mathbf p_B\cdots\rangle , \qquad \langle\mathbf p_1\mathbf p_2\cdots|U(\Lambda)^\dagger = \bigl(U(\Lambda)|\mathbf p_1\mathbf p_2\cdots\rangle\bigr)^\dagger = \langle\Lambda\mathbf p_1\,\Lambda\mathbf p_2\cdots| .
> $$
>
> **Step 2** (invariance of the matrix element). $U(\Lambda)$ is unitary and $U(\Lambda)^\dagger\hat SU(\Lambda) = \hat S$; with $U^\dagger\mathbb 1U = U^\dagger U = \mathbb 1$,
>
> $$
> U(\Lambda)^\dagger\,i\hat T\,U(\Lambda) = U(\Lambda)^\dagger\hat SU(\Lambda) - U(\Lambda)^\dagger\mathbb 1U(\Lambda) = \hat S - \mathbb 1 = i\hat T .
> $$
>
> With Step 1,
>
> $$
> \langle\Lambda\mathbf p_1\cdots|i\hat T|\Lambda\mathbf p_A\cdots\rangle = \langle\mathbf p_1\cdots|U(\Lambda)^\dagger\,i\hat T\,U(\Lambda)|\mathbf p_A\cdots\rangle = \langle\mathbf p_1\cdots|i\hat T|\mathbf p_A\cdots\rangle .
> $$
>
> **Step 3** (the delta function is invariant). With $\Delta = \sum_{A,B,\dots}p - \sum_{1,2,\dots}p$, linearity of $\Lambda$ gives $\sum_{A,B,\dots}\Lambda p - \sum_{1,2,\dots}\Lambda p = \Lambda\Delta$, and ([[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 1; $\det\Lambda = 1$ for $\Lambda \in SO^+(1, 3)$)
>
> $$
> \delta^4(\Lambda\Delta) = |\det\Lambda|^{-1}\,\delta^4(\Delta) = \delta^4(\Delta) .
> $$
>
> **Step 4** (compare the coefficients). Write both sides of Step 2 with [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]] and use Step 3:
>
> $$
> (2\pi)^4\delta^4(\Delta)\;i\mathcal M(\Lambda p_A, \dots \to \Lambda p_1, \dots) = (2\pi)^4\delta^4(\Lambda\Delta)\;i\mathcal M(\Lambda p_A, \dots) = (2\pi)^4\delta^4(\Delta)\;i\mathcal M(p_A, \dots \to p_1, \dots) .
> $$
>
> The coefficient of $\delta^4(\Delta)$ is unique on the surface $\Delta = 0$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-4|Theorem §C6b.1.4]], Step 4), so $\mathcal M(\Lambda p) = \mathcal M(p)$ there.
>
> **What the derivation shows.**
> - The relativistic normalization ([[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-4|Theorem §C2a.4.4]]) is what makes the coefficient invariant: with non-relativistic normalization, factors $E/E'$ would appear.
> - With spin, $\mathcal M$ carries spinor or polarization labels, and it transforms with the representation matrices of the external particles instead of being invariant.

^der-c6b-1-6

*Uses:* [[§C3.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c3-5-4|Theorem §C3.5.4]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-4|Theorem §C2a.4.4]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-4|Theorem §C6b.1.4]]

> [!theorem] Theorem §C6b.1.7: Spinless 2 → 2 Kinematics in Terms of s and t
> For $A + B \to 1 + 2$ with on-shell momenta, $p^2 = m^2$, and $p_A + p_B = p_1 + p_2$, let $s = (p_A + p_B)^2$, $t = (p_A - p_1)^2$, $u = (p_A - p_2)^2$ ([[§C1a.5 Vectors, Tensors and Index Notation#^def-c1a-5-2|Def. §C1a.5.2]]). Then
> 1. the six scalar products are
>
> $$
> \begin{aligned}
> 2p_A\cdot p_B &= s - m_A^2 - m_B^2 , & 2p_A\cdot p_1 &= m_A^2 + m_1^2 - t , & 2p_A\cdot p_2 &= m_A^2 + m_2^2 - u ,\\
> 2p_1\cdot p_2 &= s - m_1^2 - m_2^2 , & 2p_B\cdot p_2 &= m_B^2 + m_2^2 - t , & 2p_B\cdot p_1 &= m_B^2 + m_1^2 - u ,
> \end{aligned}
> $$
>
> and $u = m_A^2 + m_B^2 + m_1^2 + m_2^2 - s - t$;
> 2. $\varepsilon_{\mu\nu\rho\sigma}p_A^\mu p_B^\nu p_1^\rho p_2^\sigma = 0$.
>
> Hence a spinless amplitude ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-6|Theorem §C6b.1.6]]) that depends on the momenta through scalar products and $\varepsilon$-contractions is a function of $s$ and $t$ alone.
>
> *Model:* any (kinematics); *applies:* on-shell momenta of any $2 \to 2$ process, independent of the dynamics.
>
> *Source: the user's PHY 513 notes, Ch. 15 §15.1, Derivation "Three properties of $\mathcal M$ (filled in)", third paragraph ("a function of the invariants $p_i\cdot p_j$") · written here from [[§C1a.5 Vectors, Tensors and Index Notation|§C1a.5]] · part 1 is also PHY 513, Problem Set 11, Problem 3(a) (the user's solution, counting all ten products $p_i\cdot p_j$, $i \le j$): [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]]*

^thm-c6b-1-7

> [!derivation]- Derivation
> **Step 1** (expand the squares). With $p_i^2 = m_i^2$,
>
> $$
> s = (p_A + p_B)^2 = m_A^2 + m_B^2 + 2p_A\cdot p_B , \qquad t = (p_A - p_1)^2 = m_A^2 + m_1^2 - 2p_A\cdot p_1 , \qquad u = (p_A - p_2)^2 = m_A^2 + m_2^2 - 2p_A\cdot p_2 ,
> $$
>
> which are the first row of part 1 solved for the products.
>
> **Step 2** (conservation gives the second row). $p_1 + p_2 = p_A + p_B$, $p_B - p_2 = p_1 - p_A$ and $p_B - p_1 = p_2 - p_A$, so
>
> $$
> s = (p_1 + p_2)^2 = m_1^2 + m_2^2 + 2p_1\cdot p_2 , \qquad t = (p_B - p_2)^2 = m_B^2 + m_2^2 - 2p_B\cdot p_2 , \qquad u = (p_B - p_1)^2 = m_B^2 + m_1^2 - 2p_B\cdot p_1 .
> $$
>
> **Step 3** (the sum rule). [[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-1|Theorem §C1a.5.1]], 1, with $1, 2, 3, 4 \to A, B, 1, 2$: $s + t + u = m_A^2 + m_B^2 + m_1^2 + m_2^2$.
>
> **Step 4** (the ε-invariant). Substitute $p_2 = p_A + p_B - p_1$ and use linearity:
>
> $$
> \varepsilon_{\mu\nu\rho\sigma}p_A^\mu p_B^\nu p_1^\rho p_2^\sigma = \varepsilon_{\mu\nu\rho\sigma}p_A^\mu p_B^\nu p_1^\rho p_A^\sigma + \varepsilon_{\mu\nu\rho\sigma}p_A^\mu p_B^\nu p_1^\rho p_B^\sigma - \varepsilon_{\mu\nu\rho\sigma}p_A^\mu p_B^\nu p_1^\rho p_1^\sigma = 0 + 0 - 0 ,
> $$
>
> each term contracting a symmetric product $p^\mu p^\sigma$ with an antisymmetric symbol ([[§C1a.5 Vectors, Tensors and Index Notation#^ex-c1a-5-1|Example §C1a.5.1]]).
>
> **Step 5** (consequence). By parts 1–2 every scalar product and the only $\varepsilon$-contraction of the four momenta are functions of $s$, $t$ and the masses. (That a Lorentz-invariant function of vectors depends on them only through scalar products and $\varepsilon$-contractions is the first fundamental theorem of invariant theory for the orthogonal group, H. Weyl, *The Classical Groups*, Ch. II; standard, not proved here: hence the hypothesis in the statement.)
>
> **What the derivation shows.**
> - Two invariants describe $2 \to 2$ kinematics; in the centre-of-mass frame $s = E_{\rm cm}^2$ and $t$ fixes the scattering angle ([[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-1|Theorem §C1a.5.1]], 3).

^der-c6b-1-7

*Uses:* [[§C1a.5 Vectors, Tensors and Index Notation#^def-c1a-5-2|Def. §C1a.5.2]], [[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-1|Theorem §C1a.5.1]], [[§C1a.5 Vectors, Tensors and Index Notation#^ex-c1a-5-1|Example §C1a.5.1]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-6|Theorem §C6b.1.6]]

> [!remark] Remark: The big picture
> - Spectrum and interactions (a Lagrangian) ⇒ Feynman rules.
> - Feynman rules compute amplitudes $i\mathcal M$, "usually the most laborious step when analyzing a process".
> - The amplitude $i\mathcal M$ and general principles (such as kinematics) ⇒ physical variables: cross sections, decay widths, …
>
> The Feynman rules are the content of the dynamical theory: which lines exist, how they attach, and whether some lines are oriented, carrying an arrow. Lecture 14 gave one example ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-2|Theorem §C6a.11.2]]). Lecture 15 assumes $\mathcal M$ is known and asks what to do with it: $\mathcal M$ is similar to a wave function, and its square is something like a probability but not exactly one; the cross section is not a probability either, though it comes closer to one.
>
> *Source: PHY 513 Lecture 15, slide 7 ("The Big Picture"), and transcript · the user's PHY 513 notes, Ch. 15 §15.1, Principle "Dynamics versus kinematics" and Figure "bigpicture" (a programmatic statement, kept here as a remark)*

^rem-c6b-1-4

> [!caution] Caution: Four S's
> From this section on, four different objects are called $S$:
> 1. the **$S$-matrix** $\hat S$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]), an operator, hatted here;
> 2. the **symmetry factor** $S = |\operatorname{Aut}|$ of a Feynman diagram ([[§C6a.9 Position-Space Feynman Rules#^def-c6a-9-1|Def. §C6a.9.1]]), a positive integer from overcounted contractions;
> 3. the **identical-particle factor** $S_{\rm id} = \prod_kn_k!$ for $n_k$ identical particles of species $k$ in a final state ([[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-8|Theorem §C6b.2.8]] in the box, [[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]] with wave packets), a positive integer from overcounted final states; the user's notes write $S$, Yu $\mathcal S$ (eq. (6.305));
> 4. the **scalar bilinear** $\mathsf S = \bar\psi\psi$ ([[§C5a.6 The Dirac Conjugate and the Bilinears#^def-c5a-6-3|Def. §C5a.6.3]]), sans-serif.
>
> The action $S = \int d^4x\,\mathcal L$ ([[§C1b.2 The Action Principle and the Euler–Lagrange Equations#^def-c1b-2-2|Def. §C1b.2.2]]) is a fifth; the slides write the scattering matrix with a calligraphic $S$, not to be confused with the action. Factors 2 and 3 can occur in the same calculation ([[§C6c.1 Amplitudes from Correlation Functions#^ex-c6c-1-2|Example §C6c.1.2]]: $S = 1$ for the diagram, $S_{\rm id} = 2$ for the final state).
>
> *Source: PHY 513 Lecture 15, transcript · the user's PHY 513 notes, Ch. 15 §15.4 (paragraph "Identical particles (filled in)": "This $S$ is unrelated to the $S$-matrix and to the symmetry factor of a diagram"), PART 2 (e) (notation table) · Yu §6.5, eq. (6.305) · [[§C6a.9 Position-Space Feynman Rules#^cau-c6a-9-1|§C6a.9, Caution: Three S's]]*

^cau-c6b-1-2

> [!caution] Caution: Names for the S-matrix, the T-matrix and the amplitude
> - Slides: calligraphic $\mathcal S = 1 + i\mathcal T$, $\mathcal M$ (slides 4, 6). In these notes the calligraphic $\mathcal T$ is time reversal ([[Larsen PHY 513]], row "Discrete Lorentz transformations") and $\mathcal S$ the Schwartz space of test functions ([[§CA.2 Generalized Functions#^def-ca-2-1|Def. §CA.2.1]]), so the operators are written $\hat S$, $\hat T$.
> - PS: $S$, $T$, $S = \mathbf 1 + iT$ (eqs. (4.71)–(4.73)), $\mathcal M$ "invariant matrix element"; $\delta^{(4)}(k_{\mathcal A} + k_{\mathcal B} - \sum p_f)$.
> - Yu: $S$-operator $S$, $S = \mathbb I + iT$ (eq. (6.272)), $T_{fi} = \langle f|T|i\rangle$ (eq. (6.273)), $iT_{fi} = (2\pi)^4\delta^{(4)}(p_i - p_f)\,i\mathcal M$ (eq. (6.275)); $\mathcal M$ is 不变矩阵元 or 不变散射振幅 (invariant scattering amplitude).
> - The user's notes: $S$, $T$, $\mathbb 1$; "a third use of $T$, after large time and time ordering".
> - Quantum Mechanics (Sakurai) normalizes differently: $S_{ni} = \delta_{ni} - 2\pi i\,\delta(E_n - E_i)\,T_{ni}$ ([[§C10.1 The Lippmann–Schwinger Equation and the Born Approximation#^thm-c10-1-2|QM Theorem §C10.1.2]]): only energy is conserved (a fixed potential breaks translation invariance), and the sign and the $2\pi$ differ. The scattering amplitude $f$ of quantum mechanics is the analogue of $\mathcal M$ (PS p. 104).
>
> *Source: PHY 513 Lecture 15, slides 4, 6 · PS §4.5, eqs. (4.71)–(4.73), p. 104 · Yu §6.5, eqs. (6.272)–(6.275) · the user's PHY 513 notes, PART 2 (e)*

^cau-c6b-1-3

> [!caution] Caution: Four T's
> From this section on, four objects are written with $T$:
> 1. the half-duration $T$ of [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]], the evolution running from $-T$ to $+T$; PS write the same, and the vacuum bubbles of [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-3|Theorem §C6a.12.3]] are proportional to $2T$;
> 2. Yu's full duration $\tilde T = 2T$, which appears in the box route ([[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]]) as $2\pi\delta(0) = \tilde T$;
> 3. the $T$-matrix $\hat T$, an operator, hatted ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-2|Def. §C6b.1.2]]); the slides write $\mathcal T$, which in these notes is time reversal;
> 4. time ordering $T\{\cdots\}$, as in the time-ordered exponential ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]]).
>
> The user's notes call $\hat T$ "a third use of $T$, after large time and time ordering"; $\tilde T$ is the fourth.
>
> *Source: the user's PHY 513 notes, PART 2 (e) · Yu §6.5.1, eq. (6.282) · PS §4.5, eq. (4.70)*

^cau-c6b-1-4

> [!remark] Remark: Yu's route
> Yu introduces the $S$-matrix in §6.2 directly in the interaction picture. Particles prepared far apart are "asymptotic states" (渐近态), of the same form as multiparticle states of the free theory; the state $|\Psi(t)\rangle = \lim_{t_0\to-\infty}U(t, t_0)|i\rangle$ (eq. (6.122)) is projected on a final state in the far future, $S_{fi} = \lim\langle f|U(t, t_0)|i\rangle$ (eq. (6.123)), so $S_{fi} = \langle f|S|i\rangle$ (eq. (6.124)) with $S = U(+\infty, -\infty)$ (eq. (6.125)), Dyson's series (eq. (6.126)) and unitarity $S^\dagger S = \mathbb I$ (eq. (6.127)). The course defines $\hat S$ by the full evolution $e^{-i\hat H\,2T}$ between in and out states, as PS do (eqs. (4.70)–(4.71)); the two agree up to a phase between free states ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-1|Theorem §C6b.1.1]]). Yu then splits $S = \mathbb I + iT$ in §6.5 because the $n = 0$ term of the Dyson series is $\mathbb I$ ("$iT$ 包含所有 $n \ge 1$ 的项"), which is the course's "nothing happened" part read off the series.
>
> *Source: Yu §6.2, pp. 216–217, eqs. (6.122)–(6.127); §6.5, p. 238, eqs. (6.272)–(6.275)*

^rem-c6b-1-5

> [!abstract]- Mathematical background
> Proved in CA; each line says what the physics above relies on.
>
> - [[§CA.2 Generalized Functions#^thm-ca-2-2|Theorem §CA.2.2]] — a distribution supported at one point is a finite sum of derivatives of δ there; with $(p_i - p_f)^\mu\langle f|i\hat T|i\rangle = 0$ only $\delta^4(p_i - p_f)$ itself survives (Derivation §C6b.1.4, Steps 3–4).
> - [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]], [[§CA.2 Generalized Functions#^thm-ca-2-3|Theorem §CA.2.3]] — derivatives and smooth factors are moved onto the test function: the rule $\Delta^\mu\,\partial^\alpha\delta^4 = -\alpha_\mu\,\partial^{\alpha - e_\mu}\delta^4$ that removes every derivative of δ (Derivation §C6b.1.4, Steps 3–4).
> - [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 1 — δ under a linear change of variables: the constant Jacobian of the change to $\Delta = p_i - p_f$ (Derivation §C6b.1.4, Step 3) and $\delta^4(\Lambda\Delta) = \delta^4(\Delta)$ for $|\det\Lambda| = 1$ (Derivation §C6b.1.6, Step 3).
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]] — the plane waves of the external particles integrate to $(2\pi)^4\delta^4$, the factor split off in Def. §C6b.1.3.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-10|Theorem §CA.4.10]] — in a box in space and time $(2\pi)^4\delta^4(0)$ is the spacetime volume $\tilde V\tilde T$, the value used when the delta function is squared.
> - [[§CA.2 Generalized Functions#^def-ca-2-1|Def. §CA.2.1]] — the Schwartz space $\mathcal S$ of test functions, the reason the operators are written $\hat S$, $\hat T$ and not with calligraphic letters (Caution: Names for the S-matrix, the T-matrix and the amplitude).

> [!remark]- Connections
> - In quantum mechanics the same $S$, $T$ split runs with only energy conserved, and the golden rule is its first order — [[§C10.1 The Lippmann–Schwinger Equation and the Born Approximation#^thm-c10-1-2|QM Theorem §C10.1.2]], [[§C9.5 Fermi's Golden Rule#^thm-c9-5-1|QM Theorem §C9.5.1]].
> - The prescription for the in and out states dresses free states with $U(0, -T)$ exactly as the vacuum is dressed, and drops the bubbles exactly as the master formula divides them out — [[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]], [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-2|Theorem §C6a.5.2]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]].
> - The problem of relating interacting asymptotic states to free states is the particle version of the vacuum projection of Lecture 13 — [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-1|Theorem §C6a.5.1]]; its solution, the LSZ formula, connects $\mathcal M$ to the correlation functions — [[§C6c.1 Amplitudes from Correlation Functions|§C6c.1]], QFT C10 (planned).
> - The delta function of four-momentum conservation is the same translation invariance that gives momentum conservation at every vertex of a diagram — [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]].
> - Lorentz invariance of $\mathcal M$ rests on the relativistic normalization chosen in Lecture 4 — [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-4|Theorem §C2a.4.4]].
> - Correlation functions and the $S$-matrix are the two observables of the two points of view of Remark: The fundamental observable? — [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]].
