---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.25
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit|§C8a.24]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section|§C8a.26]] →

*Sources: PHY 513, Problem Set 13 ("More QED Processes", due 11 Dec 2026), Problem 3(a)–(b) (statement, Larsen; the user's solution, 2026-12-07) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §5.5, "Pair Annihilation into Photons", p. 168 (page image checked) · Yu Zhao-Huan, 量子场论讲义, §8.6.4, Fig. 8.16 (page image of the current build checked); §7.1.2 (as cited in Example §C6d.5.3) · the homes cited in each box.*

What is the amplitude when an electron and a positron annihilate into two photons, $e^-e^+ \to \gamma\gamma$? The process has the same vertices and the same internal electron line as Compton scattering ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]), with the photon and the electron of its initial and final states redistributed, and like Compton scattering it has two diagrams. This section follows PHY 513, Problem Set 13, Problem 3(a)–(b), as the user solved it: the kinematics ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-1|Theorem §C8a.25.1]]), the two diagrams ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-2|Theorem §C8a.25.2]]), the contractions that produce them ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-3|Theorem §C8a.25.3]]), their relative sign from the order of the fermionic operators ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]]), the contraction values ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-5|Theorem §C8a.25.5]]) and the amplitude ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]]). Written here: the symmetry of the amplitude under the exchange of the two photons ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]]) and the Ward identity for each photon, which holds only with the relative sign found ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-8|Theorem §C8a.25.8]]). The square by crossing from Compton scattering and the cross section are [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section|§C8a.26]].

**The mathematical picture.** The amplitude is antilinear in the polarization vectors of the two outgoing photons, $\mathcal M = \epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\,\mathcal M^{\mu\nu}$, with a tensor $\mathcal M^{\mu\nu} = -e^2\,\bar v(k)\,\Gamma^{\nu\mu}\,u(p)$ of two Lorentz indices: one fermion line read against its arrow, from the row $\bar v(k)$ to the column $u(p)$, with a $4\times4$ matrix $\Gamma^{\nu\mu}$ between them ([[§C6d.2 Contractions with External Fermions#^thm-c6d-2-4|Theorem §C6d.2.4]]). The two photons are identical bosons, so $\mathcal M^{\mu\nu}$ is symmetric under the simultaneous exchange of their momenta and indices; gauge invariance requires $p'_\mu\mathcal M^{\mu\nu} = 0 = k'_\nu\mathcal M^{\mu\nu}$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]). Each of the two requirements fixes the relative sign of the two diagrams.

**Setup.** [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], QED with the electron field, in the interaction picture; free relativistic states over $|0\rangle$ in place of the in and out states ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]); order $e^2$, the lowest order of the process ([[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]). The states are those of the solution, with the normalization factors suppressed:

$$
|pk\rangle = \hat a^\dagger_p\,\hat b^\dagger_k|0\rangle , \qquad \langle p'k'| = \langle0|\,\hat c_{k'}\,\hat c_{p'} .
$$

The electron mass $m$ is kept in this section. Spin and polarization labels are suppressed; the outgoing photons are physical, that is transverse ([[§C8a.4 Feynman Rules for QED#^def-c8a-4-2|Def. §C8a.4.2]]).

*Conventions* ([[Larsen PHY 513]]): $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$; the index $\mu$ belongs to the photon $p'$ and $\nu$ to the photon $k'$, in both diagrams; $\hat a$, $\hat b$ the annihilation operators of the electron and the positron ([[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-1|Theorem §C5b.2.1]]); $\hat c$ the solution's letter for the annihilation operator of a photon, $\hat a^r_{\mathbf p}$ in [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]]; $z_1$, $z_2$ the two vertices; $e$ as in [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^cau-c8a-1-1|§C8a.1, Caution: What e means]]. Contracted pairs are written as adjacent operators in parentheses, $\bigl(\hat\psi(z_1)\,\hat a^\dagger_p\bigr)$; the arcs are drawn in the figure of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]].

> [!caution] Caution: The labels of this section and the names of its two diagrams
> The process has no notation from the lectures; the labels are those of the user's solution, the same as for Bhabha scattering ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^cau-c8a-19-1|§C8a.19, Caution: The labels of this section and those of §C8a.6–§C8a.8]]): incoming $p$ ($e^-$) and $k$ ($e^+$), outgoing $p'$ and $k'$, here the two photons.
> 1. With these labels $s = (p + k)^2$, $t = (p - p')^2$, $u = (p - k')^2$, and the solution calls the diagram with the internal momentum $p - p'$ the $t$-channel diagram and the one with $p - k'$ the $u$-channel diagram, in agreement with [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^def-c8a-14-2|Def. §C8a.14.2]]. Which photon is called $p'$ is a choice: exchanging the names exchanges $t$ and $u$ and the two diagrams.
> 2. The two diagrams of Compton scattering are its $s$- and $u$-channel diagrams ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]); under the crossing of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]] the $s$-channel diagram of Compton scattering becomes the $t$-channel diagram here.
> 3. PS write $e^-(p_1)\,e^+(p_2) \to \gamma(k_1)\,\gamma(k_2)$, Yu $e^-(k_1')\,e^+(k_2') \to \gamma(p_1')\,\gamma(p_2')$: their four momenta, in this order, are $(p, k, p', k')$ here.
>
> *Source: PHY 513, Problem Set 13, Problem 3(a) (the user's solution) · PS §5.5, p. 168 · Yu §8.6.4, Fig. 8.16 and the sentence before eq. (8.461) · written here*

^cau-c8a-25-1

## Kinematics

> [!definition] Definition §C8a.25.1: Pair Annihilation into Two Photons
> **Pair annihilation into two photons** is the process $e^-e^+ \to \gamma\gamma$: an electron and a positron disappear and two photons are produced. In QED at order $e^2$, its lowest order, it has two diagrams, which differ by the exchange of the two photons.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* a name for the process, at any order. One photon alone is forbidden by energy and momentum conservation: in the centre-of-mass frame the pair has zero momentum and nonzero energy.
>
> *Source: PS §5.5, p. 168 ("Pair Annihilation into Photons … $e^+e^- \to 2\gamma$, given to lowest order by the diagrams") · Yu §8.6.4 · PHY 513, Problem Set 13, Problem 3 (title "Electron-Positron Annihilation") · the last sentence written here*

^def-c8a-25-1

> [!theorem] Theorem §C8a.25.1: The Invariants of Pair Annihilation into Two Photons
> For $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$, with electron mass $m$ and massless photons, define the Mandelstam variables
>
> $$
> s \equiv (p + k)^2 , \qquad t \equiv (p - p')^2 , \qquad u \equiv (p - k')^2 .
> $$
>
> 1. They satisfy $s + t + u = 2m^2$.
> 2. The scalar products are (written here)
>
> $$
> p\cdot k = \tfrac12\bigl(s - 2m^2\bigr) , \quad p'\cdot k' = \tfrac12\,s , \qquad p\cdot p' = k\cdot k' = \tfrac12\bigl(m^2 - t\bigr) , \qquad p\cdot k' = k\cdot p' = \tfrac12\bigl(m^2 - u\bigr) .
> $$
>
> 3. Hence $t - m^2 = -2\,p\cdot p'$ and $u - m^2 = -2\,p\cdot k'$, both negative for $m > 0$: the internal electron is off shell in both diagrams, and the $i\varepsilon$ of its propagator plays no role.
>
> *Proof:* the process of [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]] (Problem Set 11, Problem 3) with $p_1 = p$, $p_2 = k$, $p_3 = p'$, $p_4 = k'$ and masses $m, m, 0, 0$; the sum rule is [[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-1|Theorem §C1a.5.1]], 1. Item 3: for a massive and a massless momentum $p\cdot p' = p'^0(E - |\vec p|\cos\vartheta) > 0$.
>
> *Model:* kinematics; *applies:* on-shell momenta with $p + k = p' + k'$, any frame.
>
> *Source: PHY 513, Problem Set 13, Problem 3(a), paragraph "Kinematics" (the user's solution: "which by HW11 Problem 3 satisfy $s + t + u = 2m^2$") · items 2 and 3 written here from [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]] (checked numerically: `qft-C/tools/hw13/verify.py`)*

^thm-c8a-25-1

## The two diagrams

> [!theorem] Theorem §C8a.25.2: The Two Diagrams of Pair Annihilation into Two Photons
> ![[ph-qft-c8a-24-1.svg]]
> *The two diagrams at order $e^2$, time running to the right, redrawn from the user's figure (Problem Set 13, Problem 3(a)). Line arrows are fermion flow ([[§C6d.1 Yukawa Theory#^def-c6d-1-1|Def. §C6d.1.1]]): on the positron line the arrow points against the momentum. Orange arrows are momenta. The red line is the internal electron, the electron propagator.*
>
> In [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], for $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$ at order $e^2$:
> 1. the fermion line enters as the electron and leaves against the positron's momentum, emitting one photon at each vertex;
> 2. the two photons are identical, so either one can be emitted at the electron end, giving two diagrams: the **$t$-channel** diagram, in which $\gamma(p')$ is emitted at the electron end and the internal electron carries $p - p'$, and the **$u$-channel** diagram, in which $\gamma(k')$ is emitted there and the internal electron carries $p - k'$;
> 3. there is no $s$-channel diagram $e^+e^- \to \gamma^\ast \to \gamma\gamma$, since QED has no three-photon vertex.
>
> *Equivalently,* the two diagrams of the Yukawa process $f\bar f \to \phi\phi$ (★ [[§C6d.5 Second Order#^ex-c6d-5-3|Example §C6d.5.3]]) with photons in place of the scalars; PS and Yu draw the same two diagrams.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$ (the lowest), free states over $|0\rangle$; connected diagrams.
>
> *Source: PHY 513, Problem Set 13, Problem 3(a), figure and paragraph "Diagrams" (the user's solution) · PS §5.5, p. 168 (the two diagrams) · Yu §8.6.4, Fig. 8.16*

^thm-c8a-25-2

> [!theorem] Theorem §C8a.25.3: Which Field Contracts with Which External Particle
> The second-order term of $T\exp\bigl(-ie\int d^4z\,\hat{\bar\psi}\gamma^\mu\hat\psi\hat A_\mu\bigr)$ between the states $|pk\rangle$ and $\langle p'k'|$ of the Setup contains the operators
>
> $$
> \hat c_{k'}\;\hat c_{p'}\;\bigl(\hat{\bar\psi}\,\hat\psi\,\hat A\bigr)(z_1)\;\bigl(\hat{\bar\psi}\,\hat\psi\,\hat A\bigr)(z_2)\;\hat a^\dagger_p\;\hat b^\dagger_k .
> $$
>
> 1. Call $z_1$ the vertex where $\hat\psi$ absorbs the incoming electron. Then $\hat{\bar\psi}(z_2)$ absorbs the incoming positron, and $\hat{\bar\psi}(z_1)$, $\hat\psi(z_2)$ form the internal electron propagator.
> 2. Each outgoing photon contracts with one of the two fields $\hat A$. The two diagrams differ only in which $\hat A$ each outgoing photon contracts with: in the $t$-channel $\hat c_{p'}$ with $\hat A(z_1)$ and $\hat c_{k'}$ with $\hat A(z_2)$, in the $u$-channel the reverse.
> 3. The fermion contractions are the same in both diagrams.
>
> *Proof:* $\hat\psi$ contains $\hat a$ and $\hat b^\dagger$, and $\hat{\bar\psi}$ contains $\hat a^\dagger$ and $\hat b$, so an incoming electron is absorbed by a $\hat\psi$ and an incoming positron by a $\hat{\bar\psi}$ ([[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]]); with no fermion in the final state the remaining $\hat{\bar\psi}$ and $\hat\psi$ contract with each other; every $\hat A$ contracts with an external photon or with another $\hat A$ ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]], 1), and with two external photons and two fields each field takes one photon.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, free states over $|0\rangle$ as in the Setup; connected terms only.
>
> *Source: PHY 513, Problem Set 13, Problem 3(b), paragraph "Contractions" (the user's solution)*

^thm-c8a-25-3

## The relative sign

> [!theorem] Theorem §C8a.25.4: The Two Annihilation Diagrams Have the Same Sign
> ![[ph-qft-c8a-24-2.svg]]
> *The two full contractions, redrawn from the user's contraction pictures (Problem Set 13, Problem 3(b)): fermion contractions above the string, photon contractions below. Blue: the contractions of the fermion fields with the incoming electron and positron; red, dashed: the internal electron propagator; green: the photon contractions, the only ones that differ.*
>
> The photon operators $\hat c$ and $\hat A$ are bosonic, so moving them produces no sign; only the exchanges of adjacent fermionic operators count, each giving a factor $-1$. In both channels the fermionic operators are
>
> $$
> \hat{\bar\psi}(z_1)\;\hat\psi(z_1)\;\hat{\bar\psi}(z_2)\;\hat\psi(z_2)\;\hat a^\dagger_p\;\hat b^\dagger_k .
> $$
>
> 1. **$t$-channel.** Bringing $\hat a^\dagger_p$ to its partner $\hat\psi(z_1)$ takes $2$ exchanges, bringing $\hat b^\dagger_k$ to its partner $\hat{\bar\psi}(z_2)$ takes $1$, joining the internal pair takes $4$, and putting the pair into the order $\hat\psi(z_2)\,\hat{\bar\psi}(z_1)$ of the propagator $S_F(z_2 - z_1)$ takes $1$ more: the sign is $(-1)^{2 + 1 + 4 + 1} = +1$.
> 2. **$u$-channel.** The fermion contractions are the same, so the same exchanges give $+1$.
> 3. The two diagrams have the same sign: their relative sign is $+$.
>
> *Equivalently,* [[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]], item 3: two diagrams related by exchanging two identical bosons enter with a relative $+$ (the Yukawa case: ★ [[§C6d.5 Second Order#^ex-c6d-5-3|Example §C6d.5.3]]).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, the states and the operator order of the Setup; the overall sign belongs to that order and may be left open, the relative sign may not (problem statement).
>
> *Source: PHY 513, Problem Set 13, Problem 3(b) (statement: "You can leave the overall sign of the amplitude ambiguous as long as all terms have the correct relative sign"; the user's solution, paragraph "Relative sign" and the two contraction pictures) · the count replayed as a permutation in `qft-C/tools/hw13/verify.py`*

^thm-c8a-25-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 3(b))
> **Step 1** (what counts). The photon operators $\hat c$ and $\hat A$ are bosonic, so moving them produces no sign; only the exchanges of adjacent fermionic operators count, each giving a factor $-1$. In both channels the fermionic operators are $\hat{\bar\psi}(z_1)\;\hat\psi(z_1)\;\hat{\bar\psi}(z_2)\;\hat\psi(z_2)\;\hat a^\dagger_p\;\hat b^\dagger_k$.
>
> **Step 2** ($t$-channel: the external particles). $\hat a^\dagger_p$ moves left past $\hat\psi(z_2)$ and $\hat{\bar\psi}(z_2)$ to its partner $\hat\psi(z_1)$ (2 exchanges), and $\hat b^\dagger_k$ moves left past $\hat\psi(z_2)$ to its partner $\hat{\bar\psi}(z_2)$ (1 exchange):
>
> $$
> \hat{\bar\psi}(z_1)\,\bigl(\hat\psi(z_1)\,\hat a^\dagger_p\bigr)\bigl(\hat{\bar\psi}(z_2)\,\hat b^\dagger_k\bigr)\,\hat\psi(z_2) .
> $$
>
> **Step 3** ($t$-channel: the internal pair). To join the internal pair, $\hat\psi(z_2)$ moves left past $\hat b^\dagger_k$, $\hat{\bar\psi}(z_2)$, $\hat a^\dagger_p$, $\hat\psi(z_1)$ (4 exchanges), giving
>
> $$
> \bigl(\hat{\bar\psi}(z_1)\,\hat\psi(z_2)\bigr)\bigl(\hat\psi(z_1)\,\hat a^\dagger_p\bigr)\bigl(\hat{\bar\psi}(z_2)\,\hat b^\dagger_k\bigr) .
> $$
>
> **Step 4** ($t$-channel: the order inside the propagator). The fermion propagator is defined with $\hat\psi$ on the left, $S_F(x - y) = \langle0|T\,\hat\psi(x)\hat{\bar\psi}(y)|0\rangle$ ([[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]]), so one more exchange is needed,
>
> $$
> \bigl(\hat{\bar\psi}(z_1)\,\hat\psi(z_2)\bigr) = -\bigl(\hat\psi(z_2)\,\hat{\bar\psi}(z_1)\bigr) = -S_F(z_2 - z_1) .
> $$
>
> The $t$-channel thus carries $(-1)^{2 + 1 + 4 + 1} = +1$.
>
> **Step 5** ($u$-channel). For the $u$-channel the fermion contractions are the same, so the same exchanges give $+1$.
>
> **Step 6** (compare). The two diagrams have the same sign, so their relative sign is $+$.
>
> **What the derivation shows.**
> - Nothing in Steps 2–4 refers to the photons: a relative sign can only come from reordering fermionic operators, and the two diagrams have the same fermion contractions ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^rem-c8a-16-3|§C8a.16, Remark: Yu's picture: the same electron line, deformed]]).
> - ⚑ By-product: the exchange of Step 4 is a property of the contraction of $\hat{\bar\psi}$ with $\hat\psi$ in this order; it is the same for both diagrams and affects only the overall sign.
> - Used next: the amplitude → [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]]; two independent checks of the relative sign → [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-8|Theorem §C8a.25.8]].

^der-c8a-25-4

*Uses:* [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-3|Theorem §C8a.25.3]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]], [[§C6d.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c6d-3-4|Theorem §C6d.3.4]]

## The amplitude

> [!theorem] Theorem §C8a.25.5: The Contraction Values for Pair Annihilation into Two Photons
> Each contracted pair of the patterns of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]] is replaced by its value:
>
> $$
> \begin{aligned}
> \bigl(\hat\psi(z_1)\,\hat a^\dagger_p\bigr) &\to u(p)\,e^{-ip\cdot z_1} , &\qquad \bigl(\hat{\bar\psi}(z_2)\,\hat b^\dagger_k\bigr) &\to \bar v(k)\,e^{-ik\cdot z_2} , \\
> \bigl(\hat c_{p'}\,\hat A_\mu(z)\bigr) &\to \epsilon^\ast_\mu(p')\,e^{ip'\cdot z} , &\qquad \bigl(\hat\psi(z_2)\,\hat{\bar\psi}(z_1)\bigr) &= S_F(z_2 - z_1) ,
> \end{aligned}
> $$
>
> and likewise for $\hat c_{k'}$.
> 1. The spinor indices order the chain against the fermion flow, from $\bar v(k)$ through the vertex at $z_2$, the propagator, and the vertex at $z_1$ to $u(p)$.
> 2. The $z$ integrals impose momentum conservation at each vertex, and the propagator becomes $\frac{i(\slashed q + m)}{q^2 - m^2 + i\varepsilon}$ with $q$ along the fermion flow.
>
> *Proof:* the incoming particle and the incoming antiparticle of [[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]]; the outgoing photon of [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]]; the Dirac propagator of [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]] and its momentum-space form ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]).
>
> *Model:* [[§C5b.1 Canonical Quantization of the Dirac Field#^mod-c5b-1-2|Model §C5b.1.2]] and [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* free fields and free one-particle states; in the amplitude, the external factors at lowest order.
>
> *Source: PHY 513, Problem Set 13, Problem 3(b), paragraph "Contraction values" (the user's solution)*

^thm-c8a-25-5

> [!theorem] Theorem §C8a.25.6: The Amplitude for Pair Annihilation into Two Photons
> In [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], for $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$ at order $e^2$,
>
> $$
> i\mathcal M = -ie^2\,\epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\;\bar v(k)\biggl[\frac{\gamma^\nu(\slashed p - \slashed p' + m)\gamma^\mu}{t - m^2 + i\varepsilon} + \frac{\gamma^\mu(\slashed p - \slashed k' + m)\gamma^\nu}{u - m^2 + i\varepsilon}\biggr]u(p) .
> $$
>
> 1. The first term is the $t$-channel diagram, $i\mathcal M_t$: $\gamma(p')$ attaches at $z_1$, so the internal momentum is $q = p - p'$. The second is the $u$-channel diagram, $i\mathcal M_u$: $\gamma(k')$ attaches at $z_1$, so $q = p - k'$.
> 2. Each diagram has symmetry factor $1$ and the vertex factors $(-ie\gamma^\mu)(-ie\gamma^\nu)$; with the $i$ of the propagator, $(-ie)^2\,i = -ie^2$.
> 3. The relative sign is the $+$ of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]]; the overall sign is that of the operator order of the Setup.
>
> *Equivalently,* the Yukawa amplitude of ★ [[§C6d.5 Second Order#^ex-c6d-5-3|Example §C6d.5.3]] with a $\gamma$ matrix at each vertex and a polarization vector for each photon. The denominators do not vanish ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-1|Theorem §C8a.25.1]], 3), so the $i\varepsilon$ may be dropped.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$ (the lowest), free states over $|0\rangle$ as in the Setup, any spins and any physical polarizations, the mass $m$ kept.
>
> *Source: PHY 513, Problem Set 13, Problem 3(b), paragraphs "Factors", "Amplitudes" and the boxed result (the user's solution) · PS §5.5, p. 168 · Yu §8.6.4, Fig. 8.16 · numerical checks of this amplitude: `qft-C/tools/hw13/verify.py`*

^thm-c8a-25-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 3(b))
> **Step 1** (the factors). The second-order term carries $\frac{(-ie)^2}{2!}$. Choosing which of $z_1$, $z_2$ is the vertex where $\hat\psi$ absorbs the electron gives two equal terms after relabeling $z_1 \leftrightarrow z_2$, which cancel the $\frac{1}{2!}$ ([[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]]); each diagram then has symmetry factor $1$ and vertex factors $(-ie\gamma^\mu)(-ie\gamma^\nu)$.
>
> **Step 2** (the values and the chain). Each arc of the contraction pictures is replaced by its value ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-5|Theorem §C8a.25.5]]). The spinor indices order the chain against the fermion flow, from $\bar v(k)$ through the vertex at $z_2$, the propagator, and the vertex at $z_1$ to $u(p)$. The $z$ integrals impose momentum conservation at each vertex, and the propagator becomes $\frac{i(\slashed q + m)}{q^2 - m^2 + i\varepsilon}$ with $q$ along the fermion flow.
>
> **Step 3** (the $t$-channel). In the $t$-channel $\gamma(p')$ attaches at $z_1$, so $q = p - p'$:
>
> $$
> i\mathcal M_t = (-ie)^2\,\epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\;\bar v(k)\,\gamma^\nu\,\frac{i(\slashed p - \slashed p' + m)}{(p - p')^2 - m^2 + i\varepsilon}\,\gamma^\mu\,u(p) .
> $$
>
> **Step 4** (the $u$-channel). In the $u$-channel $\gamma(k')$ attaches at $z_1$, so $q = p - k'$:
>
> $$
> i\mathcal M_u = (-ie)^2\,\epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\;\bar v(k)\,\gamma^\mu\,\frac{i(\slashed p - \slashed k' + m)}{(p - k')^2 - m^2 + i\varepsilon}\,\gamma^\nu\,u(p) .
> $$
>
> **Step 5** (the sum). With relative sign $+$ and $(-ie)^2\,i = -ie^2$, $i\mathcal M = i\mathcal M_t + i\mathcal M_u$ is the statement.
>
> **What the derivation shows.**
> - The matrix next to $u(p)$ carries the index of the photon emitted at the electron end: $\gamma^\mu$ in the $t$-channel, $\gamma^\nu$ in the $u$-channel. The two terms differ by $\mu \leftrightarrow \nu$ together with $p' \leftrightarrow k'$.
> - ⚑ By-product: the $\frac{1}{2!}$ is cancelled by the two labelings of the vertices, and the two diagrams are not a second factor $2$: they are different contractions of the photons, both counted → [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]].
> - Used next: the square, by crossing from Compton scattering → [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]].

^der-c8a-25-6

*Uses:* [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-3|Theorem §C8a.25.3]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-5|Theorem §C8a.25.5]], [[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-1|P8, step 1]], [[P8 Unpolarized Cross Section from Diagrams#^p8-2|P8, step 2]]

> [!remark] Remark: The relative sign in the two-diagram processes of the chapter
> (Written here; not part of the solution.) Four processes of the chapter have two diagrams at order $e^2$, and the relative sign follows one rule ([[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]]): minus if the diagrams differ by the partners of two fermion fields of the same kind, plus if they differ by the partners of two boson fields.
> 1. **Bhabha scattering**, $e^-e^+ \to e^-e^+$: the two diagrams differ in the partners of the two $\hat{\bar\psi}$'s; relative minus ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]], $5$ against $8$ exchanges).
> 2. **Electron–electron scattering**, $e^-e^- \to e^-e^-$: the two diagrams differ by the exchange of the two identical outgoing electrons; relative minus ([[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]]).
> 3. **Compton scattering**, $\gamma e^- \to \gamma e^-$: the two diagrams differ only in which photon field is contracted with which external photon; relative plus ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-2|Theorem §C8a.16.2]]).
> 4. **Pair annihilation**, $e^-e^+ \to \gamma\gamma$: the same as Compton scattering, with both photons in the final state; relative plus ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]], $8$ exchanges in each diagram).
>
> *Source: written here from the homes linked*

^rem-c8a-25-1

> [!theorem] Theorem §C8a.25.7: The Amplitude Is Symmetric under the Exchange of the Two Photons
> (Not part of the solution; written here.) Write $\mathcal M = \epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\,\mathcal M^{\mu\nu}(p', k')$ with
>
> $$
> \mathcal M^{\mu\nu}(p', k') = -e^2\,\bar v(k)\,\Gamma^{\nu\mu}\,u(p) , \qquad \Gamma^{\nu\mu} = \frac{\gamma^\nu(\slashed p - \slashed p' + m)\gamma^\mu}{t - m^2} + \frac{\gamma^\mu(\slashed p - \slashed k' + m)\gamma^\nu}{u - m^2} .
> $$
>
> Then $\mathcal M^{\mu\nu}(p', k') = \mathcal M^{\nu\mu}(k', p')$: the amplitude is unchanged when the momenta, the indices and the polarization vectors of the two photons are exchanged together.
> 1. The exchange maps the $t$-channel term onto the $u$-channel term and back, and exchanges $t$ and $u$.
> 2. With a relative minus sign the amplitude would be antisymmetric under the exchange, which two identical bosons do not allow. This is a second way to see the relative $+$.
> 3. Consequently every spin- and polarization-summed quantity is symmetric under $t \leftrightarrow u$ ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]]).
>
> *Proof:* under $p' \leftrightarrow k'$, $\mu \leftrightarrow \nu$ the first term of $\Gamma^{\nu\mu}$ becomes $\frac{\gamma^\mu(\slashed p - \slashed k' + m)\gamma^\nu}{(p - k')^2 - m^2}$, the second term, and the second becomes the first.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, any spins, the indices of the photons left open.
>
> *Source: written here; the same check for Compton scattering is in [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^rem-c8a-16-3|§C8a.16, Remark: Yu's picture: the same electron line, deformed]] · Yu §7.1.2 (as quoted in Example §C6d.5.3: the relative plus sign reflects the symmetry under the exchange of two identical bosons in the final state) · checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-25-7

> [!theorem] Theorem §C8a.25.8: The Ward Identity Holds for Each Photon, and Only with the Relative Plus Sign
> (Not part of the solution; written here.) With $\mathcal M^{\mu\nu}$ of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]],
>
> $$
> p'_\mu\,\mathcal M^{\mu\nu} = 0 , \qquad k'_\nu\,\mathcal M^{\mu\nu} = 0 ,
> $$
>
> for all spins, with the index of the other photon left open.
> 1. With $\epsilon^\ast_\mu(p') \to p'_\mu$ the $t$-channel diagram alone leaves $+e^2\,\bar v(k)\gamma^\nu u(p)$ and the $u$-channel diagram alone $-e^2\,\bar v(k)\gamma^\nu u(p)$: the vertex of the process without that photon, with opposite signs. Neither vanishes; the sum does.
> 2. With a relative minus sign between the diagrams the result would be $2e^2\,\bar v(k)\gamma^\nu u(p) \ne 0$: gauge invariance fixes the relative sign of the two diagrams, in agreement with the operator count of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]].
> 3. The identity for each photon separately is what allows both polarization sums to be replaced by $-g$ in the square ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]], 2; [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]]).
>
> *Equivalently,* the general statement is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]; the same mechanism on the Compton amplitude is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]] and [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]: a photon momentum next to an on-shell spinor is an inverse propagator.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell external momenta, $m > 0$ or $m = 0$ away from $t = 0$ and $u = 0$.
>
> *Source: written here by the route of Yu §8.6.1, eqs. (8.338)–(8.344) (as in [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]]), applied to this amplitude · checked numerically for both photons, for each diagram and for the wrong relative sign: `qft-C/tools/hw13/verify.py`*

^thm-c8a-25-8

> [!derivation]- Derivation
> **Step 1** (the $t$-channel term). $\slashed p'\,u(p) = -(\slashed p - \slashed p' - m)\,u(p)$, because $(\slashed p - m)\,u(p) = 0$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]]). With $(\slashed q + m)(\slashed q - m) = q^2 - m^2$ for $q = p - p'$,
>
> $$
> \bar v(k)\,\frac{\gamma^\nu(\slashed p - \slashed p' + m)\,\slashed p'}{t - m^2}\,u(p) = -\bar v(k)\,\frac{\gamma^\nu\bigl[(p - p')^2 - m^2\bigr]}{t - m^2}\,u(p) = -\bar v(k)\gamma^\nu u(p) .
> $$
>
> **Step 2** (the $u$-channel term). Momentum conservation gives $p - k' = p' - k$. $\bar v(k)\,\slashed p' = \bar v(k)\,(\slashed p' - \slashed k - m)$, because $\bar v(k)(\slashed k + m) = 0$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-4|Theorem §C5a.11.4]]). With $(\slashed q - m)(\slashed q + m) = q^2 - m^2$ for $q = p' - k$,
>
> $$
> \bar v(k)\,\frac{\slashed p'\,(\slashed p - \slashed k' + m)\gamma^\nu}{u - m^2}\,u(p) = \bar v(k)\,\frac{\bigl[(p' - k)^2 - m^2\bigr]\gamma^\nu}{u - m^2}\,u(p) = +\bar v(k)\gamma^\nu u(p) .
> $$
>
> **Step 3** (the sum). $p'_\mu\,\bar v(k)\Gamma^{\nu\mu}u(p) = (-1 + 1)\,\bar v(k)\gamma^\nu u(p) = 0$; with the prefactor $-e^2$ the two diagrams leave $+e^2\,\bar v\gamma^\nu u$ and $-e^2\,\bar v\gamma^\nu u$.
>
> **Step 4** (the other photon). By [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]], $k'_\nu\mathcal M^{\mu\nu}(p', k') = k'_\nu\mathcal M^{\nu\mu}(k', p')$, which is the first identity with the names of the photons exchanged.
>
> **What the derivation shows.**
> - Each diagram is reduced to the vertex $\bar v(k)\gamma^\nu u(p)$ of $e^-e^+ \to \gamma$, which is not zero as a spinor expression; only the sum of the two orders of emission vanishes ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-4|§C8a.17, Remark: Order by order, not diagram by diagram]]).
> - ⚑ Used: the Dirac equation for both external spinors, momentum conservation, and that both propagators carry the same mass as the external spinors.

^der-c8a-25-8

*Uses:* [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-4|Theorem §C5a.11.4]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]

> [!remark]- Connections
> - The square of this amplitude by crossing from Compton scattering, and the cross section (Problem Set 13, Problem 3(c)–(d)) — [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]].
> - Compton scattering, the same two vertices and internal electron with one photon in the initial state — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-2|Theorem §C8a.16.2]].
> - The same process in Yukawa theory, with scalars in place of the photons — ★ [[§C6d.5 Second Order#^ex-c6d-5-3|Example §C6d.5.3]]; relative signs in general — [[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]], [[§C8a.4 Feynman Rules for QED#^cau-c8a-4-1|§C8a.4, Caution: The signs of QED diagrams still need the contractions]].
> - The other annihilation channel of an electron–positron pair at order $e^2$: through one virtual photon into a pair of charged fermions — [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]]; Bhabha scattering, where the pair is again $e^-e^+$ — [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]].
> - The Ward identity and the polarization sum — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]]; checked on the Compton amplitude — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]].
> - The external photon factors and the rules — [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]].
> - The procedure — [[P8 Unpolarized Cross Section from Diagrams|P8]].
