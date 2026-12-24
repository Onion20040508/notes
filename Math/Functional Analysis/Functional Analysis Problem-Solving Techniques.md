---
type: summary
subject: "[[Functional Analysis]]"
tags: [functional-analysis, math556]
---
↑ [[Functional Analysis]]

# Problem-Solving Techniques

This appendix distills the recurring proof strategies from homework problems in the course. It is organized by technique rather than by topic.

## Technique 1: Well-Definedness on Quotients

Any operation on $X/Y$ defined through representatives must be shown independent of the representative before anything else is proved.

> [!remark] Remark: Strategy
> To show $[x] \mapsto F(x)$ is well defined on $X/Y$: take $[x] = [x']$, i.e. $x - x' \in Y$, and show $F(x) = F(x')$. For operations built from those of $X$, the difference of the two candidate outputs is a linear combination of elements of $Y$, hence in $Y$ by closure. Only after this do the axioms or other properties get checked, and then each follows by “definition $\to$ axiom of $X$ $\to$ definition.”

^rem-t1

> [!example] Example T1: Applications (HW1)
> - **$X/Y$ is a linear space**: $[x_1]+[x_2] := [x_1+x_2]$ and $a[x] := [ax]$ are well defined because $(x_1+x_2)-(x_1'+x_2') = (x_1-x_1')+(x_2-x_2') \in Y$ and $ax - ax' = a(x-x') \in Y$; each axiom then transfers from $X$ in one line.
> - **Surjectivity of $X \to X/Y \oplus Y$**: to hit $([x], y)$, replace $x$ by the representative $w$ of its class lying in the complement $W$; $[w] = [x]$ since $x - w \in Y$.

^ex-t1

## Technique 2: Trivial Intersection Gives Uniqueness

> [!remark] Remark: Strategy
> To show a representation $x = w + y$ ($w \in W$, $y \in Y$) is unique, or that a map reading off components is injective: subtract two representations. The difference $w_1 - w_2 = y_2 - y_1$ lies in $W \cap Y$; if that is $\{0\}$, both differences vanish. The same argument shows $[w_1] = [w_2]$ in $X/Y$ forces $w_1 = w_2$ for $w_i \in W$.

^rem-t2

> [!example] Example T2: Applications (HW1)
> - **Unique decomposition** for a complement $W$ of $Y$ (Lemma [[§2 Quotient Spaces and Complements#^lem-2-6|§2.6]]).
> - **Injectivity of $M : X \to X/Y \oplus Y$** and of $W \to X/Y$, $w \mapsto [w]$ (Theorem [[§2 Quotient Spaces and Complements#^thm-2-7|§2.7]], Corollary [[§2 Quotient Spaces and Complements#^cor-2-8|§2.8]]).

^ex-t2

## Technique 3: One-Step Enlargement plus Zorn

The pattern of the [[§5 Statement and Motivation#^thm-5-3|Hahn–Banach]] proof, reusable whenever a maximal object with a closure property is needed.

> [!remark] Remark: Strategy
> - (i) **One-step lemma**: show that if the desired property holds for an object $W$ and $W$ is not yet “full,” there is a strictly larger $W'$ with the same property. This is where the actual mathematics lives.
> - (ii) **Poset**: let $P$ be the set of all objects with the property, ordered by inclusion/extension. Check $P \neq \varnothing$ and that chains have upper bounds — usually the union of the chain, with the property inherited because it holds member-by-member and any finitely many elements of the union lie in a single member.
> - (iii) **Maximal element**: [[§6 Proof of the Hahn–Banach Theorem#^thm-6-2|Zorn]] gives one; the one-step lemma shows it must be full.
>
> In finite dimensions replace (ii)–(iii) by iterating (i) finitely many times.

^rem-t3

> [!example] Example T3: Applications
> - **Hahn–Banach** (lecture): objects are pairs $(Z, \ell_Z)$ with $\ell_Z \le p$; one-step lemma is Lemma [[§6 Proof of the Hahn–Banach Theorem#^lem-6-1|§6.1]].
> - **Existence of a complement** (HW1): objects are subspaces $W$ with $W \cap Y = \{0\}$; one-step lemma is Lemma [[§2 Quotient Spaces and Complements#^lem-2-3|§2.3]].
> - **Existence of an orthonormal basis** (Lecture 9, Theorem [[§28 Existence of Orthonormal Bases and Separability#^thm-28-1|§28.1]]): objects are orthonormal sets; the one-step move adds $x/\|x\|$ for a nonzero $x$ orthogonal to all of them.

^ex-t3

## Technique 4: Linearity via Uniqueness

> [!remark] Remark: Strategy
> When a map is defined by “decompose $x$ and read off a component,” prove linearity by decomposing $a x_1 + b x_2$ *by hand* as $(a w_1 + b w_2) + (a y_1 + b y_2)$, checking each summand lies in the right subspace by closure, and invoking uniqueness of the decomposition to conclude that this is the decomposition the map sees.

^rem-t4

> [!example] Example T4: Application (HW1)
> Linearity of $M(x) = ([w], y)$ in Theorem [[§2 Quotient Spaces and Complements#^thm-2-7|§2.7]]. The same device proves linearity of any projection onto a summand of a direct sum.

^ex-t4

## Technique 5: Completeness — Find the Candidate, Then Close

> [!remark] Remark: Strategy
> To prove a normed space is complete, take a Cauchy sequence and proceed in two separate stages, never merged.
> - (i) **Candidate.** Use the Cauchy property in a *weaker* form that reduces to a space already known complete — coordinatewise for sequence spaces ($\mathbb{F}$ is complete), pointwise or almost everywhere for function spaces (via a subsequence) — and let that produce an object $a$. At this stage nothing is known about $a$ except that it exists.
> - (ii) **Closing.** Return to the Cauchy property in its *full* form, with the $N$ fixed once and for all, and show both that $a$ lies in the space and that $\|a^{(n)} - a\| \to 0$. The second usually gives the first: $a = a^{(N)} + (a - a^{(N)})$.
>
> In any completeness problem the first step is to find the candidate; only then can one argue that the sequence converges to it. Without a candidate there is nothing to argue.

^rem-t5

> [!example] Example T5: Applications
> - **$\ell^p$ complete** (lecture, Theorem [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-5|§18.5]]): candidate by coordinates; closing by the tail estimate ([[§18 Minkowski's Inequality and the Spaces ℓᵖ#^pf-18-5|4.4]]).
> - **Completion of a normed space** (HW2 P3, Theorem [[§13 The Completion of a Normed Space#^thm-13-1|§13.1]]): candidate is the diagonal sequence $y_j = x^{(M_j)}_{N_j}$; closing by two three-term triangle inequalities with an auxiliary index sent to infinity last.
> - **$C[a,b]$ with the sup norm** (HW2 P1, Theorem [[§12 Completeness#^thm-12-1|§12.1]]): candidate by pointwise limits; closing by uniform convergence, then the $3\varepsilon$ argument for continuity of the limit.

^ex-t5

## Technique 6: Truncate, Then Pass to the Limit

> [!remark] Remark: Strategy
> When an estimate involves an infinite sum or an integral that might be infinite, or when two limits interact, cut off to a finite sum first.
> - (i) Prove the inequality for finitely supported objects, where every quantity is finite and algebra (dividing, cancelling) is legitimate.
> - (ii) Apply it to the truncations $a^{(n)} = (a_1, \ldots, a_n, 0, \ldots)$, bound the right side by the untruncated quantity (a partial sum of non-negative terms is at most the full sum), and let $n \to \infty$ using monotone convergence of the partial sums.
>
> When two limits are present (an index $m \to \infty$ inside a sum over $i$, and the length $k$ of the sum $\to \infty$): keep the full-strength hypothesis with its uniform $N$, truncate to $k$ terms, pass $m \to \infty$ termwise through the finite sum, and only then send $k \to \infty$. Never let the threshold $N$ depend on $k$.

^rem-t6

> [!example] Example T6: Applications
> - **Minkowski for sequences** (lecture, Theorem [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-1|§18.1]]): the cancellation of $\|a+b\|_p^{\,p-1}$ is only valid for finitely supported sequences; the general case follows by truncation.
> - **Completeness of $\ell^p$**, Step 2 (Theorem [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-5|§18.5]]): the order truncate $\to$ $m \to \infty$ $\to$ $k \to \infty$.
> - **Hölder for finite sums** is the special case of Theorem [[§17 Hölder's Inequality for Sequences#^thm-17-1|§17.1]] with zero tails; conversely no truncation is needed there because every quantity is a sum of non-negative terms and inequalities in $[0,\infty]$ suffice.
> - **The dual of $\ell^p$**, Step 2 (Lecture 13, Theorem [[§36 Duality in Normed Spaces#^thm-36-4|§36.4]]): test $\ell$ on the truncated Hölder-extremal vector $x_j = |a_j|^{p'-2} a_j$, $j \le n$, divide the finite sum $S_n$ out, and let $n \to \infty$.
> - **The dual of $c_0$**, Step 2 (Proposition [[§36 Duality in Normed Spaces#^prop-36-8|§36.8]]): the same test on a finite sequence, which lies in $c_0$ with norm at most $1$, bounds every partial sum of $\sum_j |a_j|$ by $\|\ell\|$.

^ex-t6

## Technique 7: Compactness of the Unit Sphere in Finite Dimensions

> [!remark] Remark: Strategy
> To get a lower bound $\|x\|' \ge c\|x\|$ between two norms on a finite-dimensional space, or more generally to show a continuous positive function is bounded away from $0$: restrict to the unit sphere $S$ of one norm, show $S$ is sequentially compact (bounded coordinates $\Rightarrow$ [[Bolzano–Weierstrass Theorem|Bolzano–Weierstrass]] coordinate by coordinate), show the function is continuous on $S$ (usually via a one-sided estimate and the [[§11 Normed Linear Spaces#^lem-11-3|reverse triangle inequality]]), conclude it attains its infimum, and use positivity at the minimizer to get $c > 0$. Homogeneity then extends the bound from $S$ to all of $X$. The step that fails in infinite dimensions is the compactness of $S$.

^rem-t7

> [!example] Example T7: Applications (HW2)
> - **All norms on $\mathbb{F}^n$ are equivalent** (P2(a), Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]), Steps 4–7.
> - **Finite-dimensional subspaces are closed** (P2(b), Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]), via the equivalence with the coordinate norm.

^ex-t7

## Technique 8: Rotate to Make it Real

> [!remark] Remark: Strategy
> A real inequality of the form $\operatorname{Re}\Lambda(x) \le p(x)$ gives no control on $|\Lambda(x)|$ directly. To upgrade it, multiply $x$ by a unimodular scalar chosen for that one $x$: write $\Lambda(x) = |\Lambda(x)|e^{i\varphi}$ and set $a = e^{-i\varphi}$, so that $\Lambda(ax) = a\Lambda(x) = |\Lambda(x)|$ is real and non-negative, hence equals its own real part. Applying the real bound to $ax$ and using $|a| = 1$ to undo the rotation on the right gives $|\Lambda(x)| \le p(x)$ with constant $1$. The gain over splitting into real and imaginary parts is the constant: that route costs a factor $\sqrt{2}$, because it uses the bound twice.

^rem-t8

> [!example] Example T8: Applications
> - **Complex Hahn–Banach**, Step 5 (Theorem [[§9 The Complex Hahn–Banach Theorem#^thm-9-2|§9.2]]): rotate $x$ so that $L(ax)$ is real, then apply $U \le p$.
> - **Cauchy–Schwarz**, Step 4 (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]): rotate $y$ so that $(e^{i\theta}y, x)$ is real, then apply the bound on $|\operatorname{Re}(y,x)|$ obtained from the real quadratic.

^ex-t8

## Technique 9: Incompleteness and Identifying the Completion

> [!remark] Remark: Strategy
> To show a normed space $(X, \|\cdot\|)$ is not complete and find its completion:
> - (i) find a Banach space $Z$ and a norm-preserving linear map $J : X \to Z$ (often an inclusion, or $f \mapsto [f]$ into an $L^p$ space);
> - (ii) show $J(X)$ is dense in $Z$;
> - (iii) show $J(X) \ne Z$ by exhibiting $z \in Z \setminus J(X)$.
>
> Then $\overline{X} = Z$ (Proposition [[§13 The Completion of a Normed Space#^prop-13-3|§13.3]]), and $X$ is not complete, because a sequence in $X$ whose image converges to $z$ is Cauchy with no limit in $X$. When a proof without the ambient $Z$ is wanted, write the Cauchy sequence down explicitly and show that any limit in $X$ would have to violate the defining property of $X$ (continuity, differentiability, …). Before starting, check the norm, not only the set: the same set may be complete under one norm and not under another.

^rem-t9

> [!example] Example T9: Applications (HW3)
> - **$C[a,b]$ in the $L^p$ norm** (P1, Proposition [[§19 The Function Spaces Lᵖ(Ω)#^prop-19-8|§19.8]]): $Z = L^p[a,b]$; witness the step function, approached by ramps.
> - **$C^2[a,b]$ in the norm $\max|f| + \max|f'|$** (P2, Proposition [[§13 The Completion of a Normed Space#^prop-13-5|§13.5]]): $Z = C^1[a,b]$; density by approximating $f'$ uniformly and integrating; witness $|x - c|^{3/2}$.
> - **Contrast**: $C[a,b]$ in the sup norm is already complete (Theorem [[§12 Completeness#^thm-12-1|§12.1]]), and so is $C^2[a,b]$ in the full $C^2$ norm.
> - **A second route to incompleteness**, without exhibiting a Cauchy sequence: compare with a stronger complete norm and use the equivalent norm theorem (Technique 27; Examples [[§41 The Open Mapping Theorem and Its Consequences#^ex-41-1|§41.1]] and [[§41 The Open Mapping Theorem and Its Consequences#^ex-41-2|§41.2]]).

^ex-t9

## Technique 10: From $\mathbb{N}$ to $\mathbb{R}$ by Continuity

> [!remark] Remark: Strategy
> To prove $F(ax) = aF(x)$ for all real $a$ from additivity $F(x + y) = F(x) + F(y)$: induction gives $a \in \mathbb{N}$; $F(0) = 0$ and $F(-x) = -F(x)$ give $a \in \mathbb{Z}$; $n F(\frac{m}{n}x) = F(mx) = mF(x)$ gives $a \in \mathbb{Q}$; and continuity of $a \mapsto F(ax)$, together with density of $\mathbb{Q}$, gives $a \in \mathbb{R}$. The last step is the only analytic one and cannot be skipped.

^rem-t10

> [!example] Example T10: Application (HW3)
> Real homogeneity of the polarization form in the Jordan–von Neumann theorem (P3, Theorem [[§24 The Parallelogram Law and Jordan–von Neumann#^thm-24-2|§24.2]]), with continuity supplied by [[§11 Normed Linear Spaces#^prop-11-4|continuity of the norm]].

^ex-t10

## Technique 11: Minimize, Then Perturb

> [!remark] Remark: Strategy
> To produce a point with a geometric property (closest point, orthogonal vector) in a Hilbert space:
> - (i) **Minimize.** Take a minimizing sequence for the relevant infimum, and show it is Cauchy by applying the [[§24 The Parallelogram Law and Jordan–von Neumann#^prop-24-1|parallelogram law]] to two of its terms; convexity of the constraint set puts the midpoint back in the set and makes the cross term large. Completeness gives a limit; closedness keeps it in the set.
> - (ii) **Perturb.** To extract the property of the minimizer, compare it with nearby competitors $y_0 + ty$, expand $\|v - ty\|^2$, and let $t \to 0$ along a ray $t = s e^{i\theta}$ chosen ([[#^rem-t8|Technique 8]]) to make the linear term real: a minimum forces the coefficient of the linear term to vanish. Write down explicitly how small $s$ must be.
>
> The same two moves prove uniqueness (apply (i) to two minimizers) and the double-complement identity (apply (ii) to the decomposition).

^rem-t11

> [!example] Example T11: Applications
> - **Projection theorem** (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]]): step (i).
> - **Orthogonal decomposition** (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]]): step (i) applied to $K = Y$, then step (ii) to show $x_0 - y_0 \perp Y$.
> - **Cauchy–Schwarz** (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]) is step (ii) in disguise: $\|x + ty\|^2 \ge 0$ for all $t$, with the quadratic in $t$ minimized at $t = -B/A$.

^ex-t11

## Technique 12: Countability by Level Sets

> [!remark] Remark: Strategy
> To show that $S = \{ \alpha : t_\alpha \neq 0 \}$ is countable for a family of numbers $(t_\alpha)$ over a possibly uncountable index set, split it into level sets $\Lambda_k = \{ \alpha : |t_\alpha| \ge 1/k \}$, so that $S = \bigcup_k \Lambda_k$, and bound the number of elements of each $\Lambda_k$ by an inequality that holds for every *finite* subset, such as a [[§27 Orthonormal Sets and Bases#^lem-27-2|finite Bessel inequality]] or a finite measure bound. To show $\Lambda_k$ is finite, use the lower bound $|t_\alpha| \ge 1/k$ on its elements. Only finite subsets can be fed into the inequality; the uniform bound on them is what proves $\Lambda_k$ finite.

^rem-t12

> [!example] Example T12: Application
> Countable support of the orthonormal coefficients $(x, e_\alpha)$ (Proposition [[§27 Orthonormal Sets and Bases#^prop-27-4|§27.4]]), with $\#\Lambda_k \le k^2\|x\|^2$ from Lemma [[§27 Orthonormal Sets and Bases#^lem-27-2|§27.2]].

^ex-t12

## Technique 13: Test Against a Well-Chosen Vector

> [!remark] Remark: Strategy
> To bound $\|h\|$ from below, find a vector $g$ whose inner product with $h$ is determined by the data, and apply [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|Cauchy–Schwarz]]: $|(h, g)| \le \|h\|\,\|g\|$. The best $g$ lies in the span of the vectors whose inner products with $h$ are prescribed (projection onto that span). Dually, to show a vector is small, bound each of its coefficients by Cauchy–Schwarz and add them up with [[§27 Orthonormal Sets and Bases#^thm-27-8|Parseval]].

^rem-t13

> [!example] Example T13: Applications (HW4)
> - **Sharp integral inequality** (P4, Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-10|§25.10]]): $h = f''$, $g$ linear, $(h,g) = -1$ from the boundary data.
> - **Perturbed orthonormal sets** (P3, Proposition [[§27 Orthonormal Sets and Bases#^prop-27-10|§27.10]]): $(x, e_n) = (x, e_n - f_n)$, then Parseval.

^ex-t13

## Technique 14: Computing an Orthogonal Complement

> [!remark] Remark: Strategy
> To show $S^\perp = C$: first guess $C$ and check $C \subset S^\perp$ directly (often by a symmetry). For $S^\perp \subset C$, decompose an arbitrary $g \in S^\perp$ as $g = s + c$ with $s \in S$, $c \in C$, and test $g$ against its own $S$-component: $0 = (g, s) = \|s\|^2 + (c, s) = \|s\|^2$. For a set $M$ that is not a closed subspace, first replace it by $\overline{\operatorname{span}}\, M$, which has the same complement.

^rem-t14

> [!example] Example T14: Applications (HW4)
> - **Even and odd functions** (P1, Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-9|§25.9]]): symmetry gives $O \subset E^\perp$; testing against $g_e$ gives the rest.
> - **Double complement** (P2, Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-7|§25.7]]): Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-6|§25.6]], then Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](2).

^ex-t14

## Technique 15: Separability by Truncation and Rational Approximation

> [!remark] Remark: Strategy
> To show a space is separable, write down a countable set built from finitely many rational parameters (finitely many rational coordinates, rational coefficients on finitely many basis vectors, rational heights on rational rectangles). Countability: a [[Countable Union of Countable Sets is Countable|countable union]] over the number of parameters of countable products. Density: first cut off a small “tail” (the tail of a convergent series or expansion, or the part of a function outside a large box), then replace the finitely many remaining parameters by nearby rationals. The first step is what fails in $\ell^\infty$ and $L^\infty$, where the norm is a supremum rather than a sum or integral.

^rem-t15

> [!example] Example T15: Applications (Lecture 9)
> - $\ell^p$, $1 \le p < \infty$ (Proposition [[§29 Sequence and Function Spaces#^prop-29-1|§29.1]]).
> - $L^p(E)$, $1 \le p < \infty$ (Proposition [[§29 Sequence and Function Spaces#^prop-29-5|§29.5]]), after reducing to continuous functions.
> - A Hilbert space with a countable orthonormal basis (Theorem [[§28 Existence of Orthonormal Bases and Separability#^thm-28-3|§28.3]], $\Rightarrow$).

^ex-t15

## Technique 16: Non-Separability from an Uncountable Separated Family

> [!remark] Remark: Strategy
> To show a space is not [[§28 Existence of Orthonormal Bases and Separability#^def-28-1|separable]], find uncountably many elements at mutual distance at least $\delta > 0$. The balls of radius $\delta/2$ about them are disjoint, a [[§11 Normed Linear Spaces#^def-11-8|dense]] set must meet each of them, and choosing one point of the dense set in each ball gives a one-to-one map from an uncountable set into the dense set. Indicator functions (or indicator sequences) are the usual source: in a supremum norm two different indicators are at distance $1$.

^rem-t16

> [!example] Example T16: Applications (HW5, Lecture 14)
> - $L^\infty([0,1])$ (P1(b), Proposition [[§29 Sequence and Function Spaces#^prop-29-6|§29.6]]): $\chi_{[0,t]}$, $t \in (0,1]$.
> - $\ell^\infty$ (Proposition [[§29 Sequence and Function Spaces#^prop-29-4|§29.4]]): $\chi_S$, $S \subset \mathbb{N}$.
> - $(C[0,1])'$ (Lecture 14, Example [[§37 Separable Duals and Reflexive Spaces#^ex-37-5|§37.5]]): the point evaluations $\ell_s(f) = f(s)$, $s \in [0,1]$, at mutual distance $2$.

^ex-t16

## Technique 17: Complete the Square to Reach a Distance

> [!remark] Remark: Strategy
> A quadratic functional $\frac12\|v\|^2 - \ell(v)$ on a Hilbert space becomes, after writing $\ell = (\cdot, u^*)$ by [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Riesz]] and adding and subtracting $\frac12\|u^*\|^2$, the function $\frac12\|u^* - v\|^2 - \frac12\|u^*\|^2$. Minimizing it is minimizing a distance, and the [[§25 Projection and Orthogonal Decomposition#^thm-25-2|projection theorem]] gives existence and uniqueness of the minimizer.

^rem-t17

> [!example] Example T17: Applications (HW5)
> - Quadratic minimization over a closed convex set (P3, Proposition [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-6|§26.6]]).

^ex-t17

## Technique 18: Subtract a Multiple of $x_0$ to Land in the Null Space

> [!remark] Remark: Strategy
> For a [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-5|linear functional]] $\ell$ and a fixed $x_0$ with $\ell(x_0) \neq 0$, the vector $x - \frac{\ell(x)}{\ell(x_0)} x_0$ lies in the [[§31 Dual Spaces#^prop-31-6|null space]] of $\ell$ for every $x$. This one formula splits $X$ as null space plus a line, and, applied to a sequence, produces points of the null space near a given point off it.

^rem-t18

> [!example] Example T18: Applications (HW5, HW6)
> - Codimension one (P4, Proposition [[§31 Dual Spaces#^prop-31-6|§31.6]]).
> - Closed null space implies bounded (P5, Proposition [[§31 Dual Spaces#^prop-31-7|§31.7]]): $y_n = x_0 - x_n/\ell(x_n)$.
> - The [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Riesz representation theorem]], part (2) (Lemma [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^lem-26-4|§26.4]](c)).
> - The contrast for maps into a normed space (HW6 P1, Example [[§31 Dual Spaces#^ex-31-3|§31.3]]): a closed null space no longer makes a linear map bounded, because the quotient by the null space is no longer one-dimensional; it does when the range is finite-dimensional (Proposition [[§31 Dual Spaces#^prop-31-8|§31.8]]).

^ex-t18

## Technique 19: Prove it on a Dense Subset, Then Take Limits

> [!remark] Remark: Strategy
> To prove an inequality or identity between continuous quantities on a space, prove it on a [[§11 Normed Linear Spaces#^def-11-8|dense subset]], where the functions are smooth and the classical tools ([[§34 Fundamental Theorem of Calculus#^thm-34-1|fundamental theorem of calculus]], [[§33 Sobolev Spaces and Weak Derivatives#^lem-33-2|integration by parts]]) apply; then approximate a general element and pass to the limit, using that [[§11 Normed Linear Spaces#^prop-11-4|norms]] ([[§11 Normed Linear Spaces#^lem-11-3|reverse triangle inequality]]) and [[§25 Projection and Orthogonal Decomposition#^lem-25-1|inner products]] ([[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|Cauchy–Schwarz]]) are continuous.

^rem-t19

> [!example] Example T19: Applications (Lectures 11–19)
> - Poincaré on $H^1_0$ (Corollary [[§33 Sobolev Spaces and Weak Derivatives#^cor-33-12|§33.12]]), from [[§33 Sobolev Spaces and Weak Derivatives#^thm-33-11|Poincaré]] on $C_c^\infty$.
> - Limits in $W^{1,p}$ satisfy integration by parts (Proposition [[§33 Sobolev Spaces and Weak Derivatives#^prop-33-3|§33.3]]).
> - A bounded functional on $\ell^p$ is determined by its values on the dense set of finite sequences (Theorem [[§36 Duality in Normed Spaces#^thm-36-4|§36.4]], Step 3); the same fails in $\ell^\infty$ (Example [[§36 Duality in Normed Spaces#^ex-36-2|§36.2]]).
> - The finite sequences are dense in $c_0$, so a bounded functional on $c_0$ is determined by its values on them (Proposition [[§36 Duality in Normed Spaces#^prop-36-8|§36.8]]); in the space of convergent sequences they are not dense, and the functional $\lim$ is the extra coordinate (HW6 P2, Proposition [[§36 Duality in Normed Spaces#^prop-36-9|§36.9]]).
> - Banach–Steinhaus, ($\Leftarrow$) (Lecture 17, Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]): convergence on a dense set plus a uniform bound $\sup_n \|A_n\| < \infty$ gives convergence everywhere, by an $\varepsilon/2$ argument.
> - $\sin(mx) \rightharpoonup 0$ in $L^p$, $1 < p < \infty$ (Lecture 18, Example [[§43 Weak Convergence#^ex-43-4|§43.4]]): test only against continuous $g$, dense in $L^{p'}$, plus a uniform bound.
> - The criteria for weak and weak-$\ast$ convergence (Lecture 18, Theorems [[§43 Weak Convergence#^thm-43-5|§43.5]] and [[§44 Weak-Star Convergence#^thm-44-2|§44.2]]): convergence on a dense subset of $X'$, respectively of $X$, plus a uniform bound on the norms, gives convergence on the whole space; both are Banach–Steinhaus, applied on $X'$, respectively on $X$.
> - Helly's theorem, Step 2 (Lecture 19, Theorem [[§45 Weak Sequential Compactness#^thm-45-1|§45.1]]): a bounded sequence of functionals that converges at every point of a countable dense set converges at every point, by an $\varepsilon/2$ argument with the bound $2M\|x_0 - y\|$.

^ex-t19

## Technique 20: Weak Formulation, Then Lax–Milgram

> [!remark] Remark: Strategy
> To solve a linear boundary value problem: multiply the equation by a [[§33 Sobolev Spaces and Weak Derivatives#^def-33-5|test function]] vanishing on the boundary, [[§33 Sobolev Spaces and Weak Derivatives#^lem-33-2|integrate by parts]] to move one derivative onto the test function, and read off a [[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^def-32-1|bilinear form]] $B(u, v)$ and a [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-5|functional]] $\ell(v)$. Choose the [[§23 Cauchy–Schwarz and the Induced Norm#^def-23-1|Hilbert space]] in which both make sense and the boundary condition is built in. Check that $B$ is [[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^def-32-1|bounded]] and [[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^thm-32-2|coercive]] (coercivity usually needs an inequality such as [[§33 Sobolev Spaces and Weak Derivatives#^cor-33-12|Poincaré]]) and that $\ell$ is [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^def-26-1|bounded]]; [[§32 Sesquilinear Forms and the Lax–Milgram Theorem#^thm-32-2|Lax–Milgram]] then gives a unique [[§34 Weak Solutions of the Dirichlet Problem#^def-34-3|weak solution]].

^rem-t20

> [!example] Example T20: Applications (Lecture 12)
> - The [[§34 Weak Solutions of the Dirichlet Problem#^def-34-1|Dirichlet problem]] for $-\Delta u = f$ (Theorem [[§34 Weak Solutions of the Dirichlet Problem#^thm-34-3|§34.3]]).
> - General elliptic equations $-\operatorname{div}(A\nabla u) = f$ (Theorem [[§34 Weak Solutions of the Dirichlet Problem#^thm-34-5|§34.5]]).

^ex-t20

## Technique 21: Represent, Then Test with Indicator Functions

> [!remark] Remark: Strategy
> When the [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Riesz theorem]] produces an element $g_0$ satisfying $\int f\,(\cdots g_0 \cdots) = \cdots$ for all $f$, information about $g_0$ pointwise comes from testing with indicator functions $f = \chi_F$ of sets defined by $g_0$ itself, such as $\{g_0 \le 0\}$ or $\{g_0 > 1\}$: the identity then compares two integrals with known signs, and forces the set to be null. Check that the test functions chosen lie in the [[§23 Cauchy–Schwarz and the Induced Norm#^def-23-1|Hilbert space]], truncating if necessary.

^rem-t21

> [!example] Example T21: Application (Lecture 12)
> The [[§35 Measures and the Radon–Nikodym Theorem#^thm-35-1|Radon–Nikodym theorem]] (Theorem [[§35 Measures and the Radon–Nikodym Theorem#^thm-35-1|§35.1]]): $\chi_{F_1}$, $\chi_{F_2}$ give $0 < g_0 \le 1$; $\chi_{E_k}/g_0$ gives the [[§35 Measures and the Radon–Nikodym Theorem#^def-35-6|density]].

^ex-t21

## Technique 22: Define the Functional Where There is No Choice, Then Extend

> [!remark] Remark: Strategy
> To produce a bounded functional with prescribed properties (a given value at a point, zero on a subspace, norm at most $1$), find the smallest subspace on which the requirements already determine it — the span of the point, or of the point and the subspace — define it there, and check its norm on that subspace by hand. Then Hahn–Banach for normed spaces (Theorem [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]]) extends it to the whole space without increasing the norm. Before defining it, check that the formula is well defined: the representation of an element of the span must be unique. On the small subspace there is essentially no choice; the extension, by contrast, is usually not unique.

^rem-t22

> [!example] Example T22: Applications (Lectures 13–14, HW8)
> - $\|y\| = \max_{\|\ell\| \le 1} |\ell(y)|$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]]): $\ell_0(c\, y_0) = c\, \|y_0\|$ on $\operatorname{span}\{y_0\}$.
> - The distance formula (Theorem [[§36 Duality in Normed Spaces#^thm-36-10|§36.10]]): $\ell(c\, z_0 + y) = c\, m$ on $\operatorname{span}\{z_0, Y\}$.
> - $(\ell^\infty)' \neq \ell^1$ (Example [[§36 Duality in Normed Spaces#^ex-36-2|§36.2]]): $\lambda(x) = \lim x_j$ on the convergent sequences.
> - Distance from a functional to $Y^\perp$ (Lecture 14, Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-12|§37.12]]): extend $\ell|_Y$ with the same norm.
> - Closed subspaces of reflexive spaces (Lecture 14, Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-10|§37.10]], Step 2): extending makes the restriction map $X' \to Y'$ onto.
> - The dual of a subspace, $Y' \cong X'/Y^\perp$ (HW8 P2, Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-13|§37.13]]): the map $[\ell] \mapsto \ell|_Y$ is onto $Y'$ because every $\ell_0 \in Y'$ extends to some $\ell \in X'$.

^ex-t22

## Technique 23: Density by Testing Against Functionals

> [!remark] Remark: Strategy
> To show that a set spans a [[§11 Normed Linear Spaces#^def-11-8|dense]] subspace, or that a vector lies in a closed subspace, do not approximate directly: by the [[§37 Separable Duals and Reflexive Spaces#^thm-37-1|spanning criterion]] (Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-1|§37.1]], Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-2|§37.2]]) it suffices to show that every bounded functional vanishing on the set vanishes at the vector (or is zero). The functional side is often easier, because a functional is controlled by a single number, its norm, and vanishing on a set is a linear condition. This is the normed-space form of “only $0$ is orthogonal to it”.

^rem-t23

> [!example] Example T23: Applications (Lecture 14)
> - $X'$ separable $\Rightarrow$ $X$ separable (Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-3|§37.3]], Step 1): a functional vanishing on all $z_j$ is a limit of $\ell_{j_k}$ with $\tfrac12\|\ell_{j_k}\| \le \|\ell_{j_k} - \ell\|$, hence $0$.
> - Closed subspaces of reflexive spaces (Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-10|§37.10]], Step 1): $x_0 \in Y$ because every $\ell \in Y^\perp$ (the [[§36 Duality in Normed Spaces#^def-36-1|annihilator]] of $Y$) kills it.

^ex-t23

## Technique 24: Quotient by the Null Space

> [!remark] Remark: Strategy
> To turn a map that is not one-to-one into one that is, pass to the quotient by its null space: define $M_0[x] = Mx$. The single chain $Mx_1 = Mx_2 \iff x_1 - x_2 \in N \iff [x_1] = [x_2]$ gives both well-definedness (read right to left) and injectivity (left to right). Norm estimates on the quotient come from the freedom to change the representative: $Mx = M(x + w)$ for every $w \in N$, so bound by $\|x + w\|$ and take the infimum over $w$.

^rem-t24

> [!example] Example T24: Applications (Lecture 15, HW7–HW9)
> - The induced map $M_0 : X/N(M) \to R(M)$ (Lecture 15, Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]]), with $\|M_0\| = \|M\|$.
> - The closed range criterion (HW9 P3, Proposition [[§41 The Open Mapping Theorem and Its Consequences#^prop-41-5|§41.5]]): since $d(x, N(M))$ is the quotient norm of $[x]$ in $X/N(M)$, the inequality $d(x, N(M)) \le a\, \|Mx\|$ says $\|[x]\| \le a\, \|M_0 [x]\|$, that is, the inverse of $M_0$ is bounded on $R(M)$.
> - The dual of a subspace, $Y' \cong X'/Y^\perp$ (HW8 P2, Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-13|§37.13]]): the restriction map $\ell \mapsto \ell|_Y$ has null space $Y^\perp$, and the chain $\ell|_Y = \ell'|_Y \iff \ell - \ell' \in Y^\perp \iff [\ell] = [\ell']$ makes the induced map on $X'/Y^\perp$ well defined and one-to-one.
> - The dual of a quotient, $(X/Y)' \cong Y^\perp$ (HW7, Theorem [[§36 Duality in Normed Spaces#^thm-36-13|§36.13]]), in the other direction: a functional on $X$ that vanishes on $Y$ is constant on each class $[x]$, so it defines a functional on $X/Y$.

^ex-t24

## Technique 25: Nested Closed Balls in a Complete Space

> [!remark] Remark: Strategy
> To produce a point with infinitely many properties, one for each $n$, build closed balls $\overline{B(x_n, r_n)}$, each inside the previous one and each securing one more property, with $r_n \to 0$. The centers are Cauchy ($d(x_m, x_n) < r_n$ for $m \ge n$), completeness gives a limit, and the limit lies in every closed ball. Each step is local: inside any given ball, find a smaller closed ball with the next property.

^rem-t25

> [!example] Example T25: Application (Lecture 15)
> The Baire category theorem (Theorem [[§40 The Baire Category Theorem#^thm-40-4|§40.4]]): the $n$-th ball avoids $\overline{E}_n$, by Lemma [[§40 The Baire Category Theorem#^lem-40-1|§40.1]], and lies inside all earlier balls.

^ex-t25

## Technique 26: Approximate, Correct, Sum a Geometric Series

> [!remark] Remark: Strategy
> When one only knows that a target can be approximated (it lies in a *closure*), but needs it to be attained exactly, approximate it, then approximate the error at a smaller scale, and so on, with scales shrinking geometrically ($3^{-j}$). The corrections $x_j$ then have $\sum \|x_j\| < \infty$, so their sum converges in a Banach space, and continuity carries the approximations to an exact equality. The price is a fixed loss in the constants (here $\delta$ versus $3\delta$).

^rem-t26

> [!example] Example T26: Application (Lecture 16)
> Removing the closure in Theorem [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-1|§41.1]]: from $B(0, 3\delta) \subset \overline{M(B(0,1))}$ to $B(0, \delta) \subset M(B(0,1))$.

^ex-t26

## Technique 27: Compare Two Complete Norms

> [!remark] Remark: Strategy
> To prove that a linear map $M$ is bounded, or that two norms are equivalent, build a second norm on the same space — typically the graph norm $\|x\| + \|Mx\|$ — that dominates the given one, show it is complete, and invoke the equivalent norm theorem: two comparable complete norms are equivalent. Conversely, to show a norm is *not* complete, exhibit a complete norm that is strictly stronger.

^rem-t27

> [!example] Example T27: Applications (Lectures 16–17, HW9)
> - The closed graph theorem (Theorem [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-4|§41.4]]).
> - $C^1[a,b]$ is not complete in the maximum norm (Example [[§41 The Open Mapping Theorem and Its Consequences#^ex-41-1|§41.1]]).
> - $C[0,1]$ is not complete in the $L^1$ norm (HW9 P2, Example [[§41 The Open Mapping Theorem and Its Consequences#^ex-41-2|§41.2]]): $\|f\|_1 \le \|f\|_\infty$ and $\|\cdot\|_\infty$ is complete (Theorem [[§12 Completeness#^thm-12-1|§12.1]]), but the two norms are not equivalent.
> - The uniform boundedness principle (Lecture 17, Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-6|§42.6]]): the norm $\|x\| + \sup_\alpha \|A_\alpha x\|$.
> - The second equivalent norm theorem (Lecture 17, Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-5|§42.5]]): the identity map is closed.

^ex-t27

## Technique 28: Difference of Inverses

> [!remark] Remark: Strategy
> To compare the inverses of two operators, factor the difference through the operators themselves:
>
> $$
> M_n^{-1} - M^{-1} = M_n^{-1}\,(M - M_n)\,M^{-1} ,
> $$
>
> applied to $y$ by inserting $y = M(M^{-1} y)$. A uniform bound on $\|M_n^{-1}\|$ (stability) then transfers the convergence $M_n \to M$ at the single point $M^{-1} y$ (consistency) to convergence of the inverses at $y$. The uniform bound usually comes from the uniform boundedness principle.

^rem-t28

> [!example] Example T28: Application (Lecture 17)
> The Lax equivalence theorem (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-9|§42.9]]).

^ex-t28

## Technique 29: View Vectors as Functionals on the Dual

> [!remark] Remark: Strategy
> An element $x \in X$ is also a bounded linear functional on $X'$, $\ell \mapsto \ell(x)$, with the same norm. A sequence $\{x_n\}$ is then a sequence of bounded linear maps on the *Banach* space $X'$ (complete even when $X$ is not), and the uniform boundedness principle and Banach–Steinhaus apply to it. Statements about weak convergence become statements about pointwise convergence of operators.

^rem-t29

> [!example] Example T29: Applications (Lecture 18)
> - Criterion for weak convergence (Theorem [[§43 Weak Convergence#^thm-43-5|§43.5]]).
> - Weakly convergent sequences are bounded (Theorem [[§43 Weak Convergence#^thm-43-6|§43.6]]).
> - $X$ reflexive $\iff$ $X'$ reflexive (Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-11|§37.11]]): $X$ is a closed subspace of $X''$.
> - Dunford's theorem (Lecture 21, Theorem [[§48 Weak and Strong Analyticity#^thm-48-3|§48.3]]): the vectors $x_{h,k}$, the differences of difference quotients divided by $h - k$, are pointwise bounded on $X'$ by Cauchy's integral formula, hence bounded in norm.

^ex-t29

## Technique 30: Fatten a Closed Set

> [!remark] Remark: Strategy
> A result proved for sets of interior points (open sets) transfers to closed sets $K$ when the point to be separated is at positive distance $d$ from $K$: replace $K$ by $K_\varepsilon = \{ x : \operatorname{dist}(x, K) < \varepsilon \}$ with $\varepsilon < d$. $K_\varepsilon$ inherits convexity, consists of interior points, and still misses the point; the room $\varepsilon$ also makes the separating functional bounded and the separation strict.

^rem-t30

> [!example] Example T30: Application (Lecture 18)
> Hyperplane separation in a normed space (Theorem [[§43 Weak Convergence#^thm-43-8|§43.8]]), from Theorem [[§8 The Hyperplane Separation Theorem#^thm-8-1|§8.1]]; and through it Mazur's theorem (Theorem [[§43 Weak Convergence#^thm-43-12|§43.12]]).

^ex-t30

## Technique 31: The Diagonal Subsequence

> [!remark] Remark: Strategy
> To make one subsequence meet countably many requirements at once (for instance, convergence at each point $y_1, y_2, \ldots$ of a countable set), meet them one at a time: choose a subsequence that meets the first, a subsequence of it that meets the second, and so on, so that the $k$-th index sequence $\{n_{k,j}\}_j$ meets requirements $1, \ldots, k$. Then take the diagonal $n_j = n_{j,j}$. From its $k$-th term on it is a subsequence of the $k$-th sequence, so it meets every requirement. Each single step needs only an extraction principle for one requirement, such as Bolzano–Weierstrass for a bounded sequence of numbers.

^rem-t31

> [!example] Example T31: Applications (Lectures 19 and 24)
> - Helly's theorem, Step 1 (Theorem [[§45 Weak Sequential Compactness#^thm-45-1|§45.1]]): a bounded sequence of functionals has a subsequence that converges at every point of a countable dense set; a uniform bound then extends the convergence to the whole space (Technique 19).
> - Eberlein's theorem (Theorem [[§45 Weak Sequential Compactness#^thm-45-4|§45.4]]) uses the diagonal process through Helly's theorem, after passing to the closed linear span of the sequence to make the space separable (Lemma [[§45 Weak Sequential Compactness#^lem-45-3|§45.3]]).
> - A set that has a finite cover by balls of radius $\varepsilon$ for every $\varepsilon > 0$ is precompact (Proposition [[§52 Compact Operators#^prop-52-1|§52.1]], (3) $\Rightarrow$ (1)): the $k$-th subsequence lies in one ball of radius $\frac1k$, and the diagonal sequence is Cauchy. The standard proof of the Arzelà–Ascoli theorem (Theorem [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]]), not given in this course, uses the same process.

^ex-t31

## Technique 32: Minimizing Sequence, Weak Limit, Norm Bound

> [!remark] Remark: Strategy
> To show that the infimum of a norm over a closed convex set is attained when a minimizing sequence cannot be shown to be Cauchy: (1) take a minimizing sequence; it is bounded; (2) extract a weakly convergent subsequence, by Eberlein's theorem in a reflexive space; (3) the weak limit stays in the set, by Mazur's theorem; (4) the norm of a weak limit is at most the $\liminf$ of the norms, so the limit attains the infimum. In a Hilbert space step (2) is replaced by the parallelogram law, which makes the minimizing sequence Cauchy and also gives uniqueness. In the dual of a separable Banach space, Helly's theorem (Theorem [[§45 Weak Sequential Compactness#^thm-45-1|§45.1]]) gives a weak-$\ast$ convergent subsequence in step (2), and step (4) holds for weak-$\ast$ limits (Theorem [[§44 Weak-Star Convergence#^thm-44-3|§44.3]]). Step (3) then fails in general: Mazur's theorem is about weak limits, and the set must contain the weak-$\ast$ limits of its sequences, which a norm-closed convex set need not do (Example [[§45 Weak Sequential Compactness#^ex-45-1|§45.1]]).

^rem-t32

> [!example] Example T32: Applications (Lecture 19, HW11)
> - The closest point in a closed convex subset of a reflexive space (Theorem [[§45 Weak Sequential Compactness#^thm-45-11|§45.11]]); compare the Hilbert space proof (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]]).
> - Without reflexivity step (2) fails and so does the conclusion (Example [[§45 Weak Sequential Compactness#^ex-45-4|§45.4]]); without the parallelogram law uniqueness can fail (Example [[§45 Weak Sequential Compactness#^ex-45-3|§45.3]]).
> - For $\ell$ a bounded functional on a reflexive Banach space, $\operatorname{Re} \ell$ attains its maximum and its minimum on a nonempty bounded closed convex set (HW11, Proposition [[§45 Weak Sequential Compactness#^prop-45-12|§45.12]]): steps (1)–(3) with a maximizing sequence, and step (4) replaced by $\ell(x_{n_k}) \to \ell(x_+)$, the definition of weak convergence. Without reflexivity the maximum need not be attained (Example [[§31 Dual Spaces#^ex-31-2|§31.2]]).

^ex-t32

## Technique 33: Compute in the Pairing

> [!remark] Remark: Strategy
> Statements about transposes are proved by writing everything in the pairing $\langle x, \ell \rangle = \ell(x)$ and moving the operator across: $\langle Mx, \ell \rangle = \langle x, M'\ell \rangle$. An identity between functionals is checked by evaluating both sides at an arbitrary $x$. The norm of a functional is a supremum over unit vectors, and the norm of a vector is a maximum over functionals of norm $1$ (Hahn–Banach), so norm identities follow by exchanging the two suprema.

^rem-t33

> [!example] Example T33: Applications (Lectures 20 and 25, HW11–12)
> - $\|M'\| = \|M\|$ (Proposition [[§47 The Transpose#^prop-47-7|§47.7]](1)): exchange $\sup_{\|x\| = 1}$ and $\sup_{\|\ell\| = 1}$.
> - $N(M') = R(M)^\perp$ and $N(M) = {}^\perp R(M')$ (Theorem [[§47 The Transpose#^thm-47-9|§47.9]]); the second half needs functionals that separate points.
> - $(NM)' = M'N'$ (Proposition [[§47 The Transpose#^prop-47-13|§47.13]](2)).
> - Weak convergence passes to transposes when $X$ is reflexive (Proposition [[§47 The Transpose#^prop-47-12|§47.12]]): test with $\eta = i(x)$.
> - The transpose of a Hilbert–Schmidt operator (Proposition [[§47 The Transpose#^prop-47-5|§47.5]]): in $L^2$ the pairing is an integral, and moving the operator across is exchanging the order of integration.
> - Transposes of the right shift on $\ell^1$ and of a diagonal operator on $\ell^2$ (HW11, Example [[§47 The Transpose#^ex-47-1|§47.1]]), and of the one-sided shifts on $\ell^2$, $L'J = JS$ (HW12, Example [[§56 The Spectrum of the Transpose#^ex-56-1|§56.1]](2)): evaluate both sides at $x$ and rewrite the sum, shifting the index of summation for the shifts.
> - $(M')^{-1} = (M^{-1})'$ (HW12, Lemma [[§56 The Spectrum of the Transpose#^lem-56-1|§56.1]]): transpose $M M^{-1} = I_Y$ and $M^{-1} M = I_X$ with $(NM)' = M'N'$.
> - The second transpose extends the operator, $j(Tx) = T''(i(x))$ (Proposition [[§54 Schauder's Theorem#^prop-54-2|§54.2]]): the defining identity of the transpose, read in two pairings.

^ex-t33

## Technique 34: Cut Off Near the Singularity

> [!remark] Remark: Strategy
> To show that the range of an operator such as $f \mapsto (\lambda_0 - t) f$ is dense, approximate a target $g$ by $g_\varepsilon$, equal to $g$ away from the bad set $\{ |t - \lambda_0| \le \varepsilon \}$ and $0$ on it. Removing a set of small measure costs little in $L^p$ for $p < \infty$, and away from the singularity the equation can be solved, with the bound $\frac{1}{\varepsilon}$. In the maximum norm the method fails: a set of small measure is not small for $\max |\cdot|$. There the range is in fact not dense, for another reason: every function in it vanishes at $\lambda_0$, a closed condition (Example [[§49 The Resolvent and the Spectrum#^ex-49-3|§49.3]]). So the same operator has a dense range in $L^2[0,1]$ and not in $C[0,1]$.

^rem-t34

> [!example] Example T34: Applications (Lecture 21)
> - $\sigma(M) = \sigma_c(M)$ for multiplication by $t$ on $L^2[0,1]$ (Example [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]); contrast Example [[§49 The Resolvent and the Spectrum#^ex-49-3|§49.3]], where every function in the range vanishes at $\lambda_0$.
> - The piece that the cut-off removes, normalized, gives approximate eigenvectors (Proposition [[§49 The Resolvent and the Spectrum#^prop-49-5|§49.5]]): $\varphi_\varepsilon$ is concentrated on the bad set, where $|t - \lambda_0| \le \varepsilon$, so $\|\varphi_\varepsilon\| = 1$ and $\|(\lambda_0 I - M)\varphi_\varepsilon\| \le \varepsilon$.

^ex-t34

## Technique 35: Perturb an Invertible Operator

> [!remark] Remark: Strategy
> To invert an operator close to an invertible one, factor out the invertible part and sum a geometric series: $K - A = K(I - K^{-1}A)$, and $(I - B)^{-1} = \sum_n B^n$ when $\|B\| < 1$. The series converges because $\mathcal{L}(X, X)$ is complete, and it comes with the bound $\|(K - A)^{-1}\| \le \|K^{-1}\| / (1 - \|K^{-1}\|\, \|A\|)$. Typical choices: $K = \lambda_0 I - M$ and $A = (\lambda_0 - \lambda) I$ for $\lambda$ near $\lambda_0$; $K = \lambda I$ and $A = M$ for large $|\lambda|$.

^rem-t35

> [!example] Example T35: Applications (Lectures 22–23, HW12)
> - $\rho(M)$ is open and contains $|\lambda| > \|M\|$ (Proposition [[§50 Elementary Spectral Theory#^prop-50-6|§50.6]]).
> - The local bound $\|(zI - M)^{-1}\| < 2\, \|(\lambda_0 I - M)^{-1}\|$ in the proof that the resolvent is analytic (Proposition [[§50 Elementary Spectral Theory#^prop-50-8|§50.8]]).
> - The decay $\|(zI - M)^{-1}\| \le 1 / (|z| - \|M\|)$ used for Liouville's theorem (Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]]).
> - The series $(\lambda I - M)^{-1} = \sum_n M^n / \lambda^{n+1}$ for $|\lambda| > \|M\|$, uniformly convergent on circles (Lemma [[§51 The Spectral Radius#^lem-51-1|§51.1]]); it converges for $|\lambda| > |\sigma(M)|$ and diverges for $0 < |\lambda| < |\sigma(M)|$ (HW12, Corollary [[§51 The Spectral Radius#^cor-51-6|§51.6]]).
> - The bilateral shift (HW12, Example [[§56 The Spectrum of the Transpose#^ex-56-2|§56.2]]): for $|\lambda| < 1$, $\lambda I - R = -R(I - \lambda L)$ with $R$ invertible and $\|\lambda L\| < 1$, so $\lambda \in \rho(R)$ (Lemma [[§50 Elementary Spectral Theory#^lem-50-3|§50.3]]).

^ex-t35

## Technique 36: Scalar Complex Analysis Through Functionals

> [!remark] Remark: Strategy
> To apply a theorem of complex analysis (Cauchy's theorem, Cauchy's formula, Liouville's theorem) to an analytic function $F(z)$ with values in a Banach space, apply an arbitrary $\ell$ in the dual, use the theorem for the scalar function $\ell(F(z))$, and return to $F$ with Hahn–Banach: if $\ell(x) = 0$ for all $\ell$, then $x = 0$.

^rem-t36

> [!example] Example T36: Applications (Lectures 21–23, HW12)
> - $\sigma(M) \neq \varnothing$ (Lecture 22, Theorem [[§50 Elementary Spectral Theory#^thm-50-9|§50.9]]): Liouville's theorem for $\ell\bigl( (zI - M)^{-1} \bigr)$, then Corollary [[§36 Duality in Normed Spaces#^cor-36-3|§36.3]].
> - Dunford's theorem (Lecture 21, Theorem [[§48 Weak and Strong Analyticity#^thm-48-3|§48.3]]): Cauchy's integral formula for $\ell(f(z))$; there the return to vectors is the uniform boundedness principle (Technique 29).
> - The spectral radius formula (Lecture 23, Lemma [[§51 The Spectral Radius#^lem-51-3|§51.3]] and Theorem [[§51 The Spectral Radius#^thm-51-4|§51.4]]): term-by-term integration and deformation of the contour for $\ell\bigl( (\zeta I - M)^{-1} \bigr) \zeta^n$; the return to operators is Theorem [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]], which turns the bound $|\ell(M^k)| \le \|\ell\|\, c\, r^{k+1}$ for all $\ell$ into $\|M^k\| \le c\, r^{k+1}$.
> - Cauchy's theorem for vector-valued analytic functions (HW12, Proposition [[§48 Weak and Strong Analyticity#^prop-48-6|§48.6]]): $\ell\bigl( \oint_C f(z)\, dz \bigr) = \oint_C \ell(f(z))\, dz$ (Definition [[§48 Weak and Strong Analyticity#^def-48-4|§48.4]]), which is $0$ for every $\ell \in X'$ by Cauchy's theorem for the analytic function $\ell \circ f$; then Corollary [[§36 Duality in Normed Spaces#^cor-36-3|§36.3]].

^ex-t36

## Technique 37: Factor and Use Commuting Factors

> [!remark] Remark: Strategy
> Polynomials in one operator $M$ multiply like polynomials in a number, and they commute with one another. To pass information between $M$ and a polynomial $p(M)$, factor as for numbers, for instance $\lambda^n I - M^n = (\lambda I - M)(\lambda^{n-1} I + \lambda^{n-2} M + \cdots + M^{n-1})$, and use that commuting factors of an invertible product are invertible (Lemma [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]](3)). Commutativity is the point: without it a factor of an invertible product need not be invertible (Example [[§50 Elementary Spectral Theory#^ex-50-1|§50.1]]).

^rem-t37

> [!example] Example T37: Applications (Lectures 22–23)
> - $\lambda \in \sigma(M) \Rightarrow \lambda^n \in \sigma(M^n)$ (Lemma [[§51 The Spectral Radius#^lem-51-2|§51.2]]), the first half of the spectral radius formula.
> - The resolvents $(\lambda I - M)^{-1}$ and $(\mu I - M)^{-1}$ commute (Lemma [[§50 Elementary Spectral Theory#^lem-50-7|§50.7]](2)): $\lambda I - M$ and $\mu I - M$ commute as polynomials in $M$, and taking inverses with $(MN)^{-1} = N^{-1}M^{-1}$ (Lemma [[§50 Elementary Spectral Theory#^lem-50-2|§50.2]](2)) gives the claim; here no factor has to be shown invertible.

^ex-t37

## Technique 38: A Subsequence of Every Subsequence

> [!remark] Remark: Strategy
> To show $y_n \to y$ when only subsequences can be extracted: show that every subsequence of $\{y_n\}$ has a further subsequence that converges to the same $y$. Then the whole sequence converges to $y$, for otherwise some subsequence would stay at distance at least $\eta > 0$ from $y$. Compactness supplies the convergent subsequences; a weaker notion of convergence, in which the whole sequence is already known to converge, identifies their limit.

^rem-t38

> [!example] Example T38: Applications (Lecture 24)
> - A compact operator maps a weakly convergent sequence to a strongly convergent one (Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]]): the subsequences of $\{A x_n\}$ have strongly convergent subsequences, and their limits are $A x_0$ because $A x_n \rightharpoonup A x_0$ and weak limits are unique.

^ex-t38

## Technique 39: A Finite Net, Transferred by an Approximation

> [!remark] Remark: Strategy
> To show that a set $S$ is precompact, cover it by finitely many balls of radius $\varepsilon$, for every $\varepsilon > 0$. If $S$ is within $\frac{\varepsilon}{2}$ of a set that is known to be precompact, cover that set by balls of radius $\frac{\varepsilon}{2}$ and double the radii: the same centers work for $S$. For operators: approximate $A$ in the operator norm by operators that are known to be compact, for instance by operators of finite rank.

^rem-t39

> [!example] Example T39: Applications (Lecture 24, HW13)
> - The compact operators are closed in $\mathcal{L}(X, Y)$ (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](3)).
> - Limits of operators of finite rank are compact (Corollary [[§52 Compact Operators#^cor-52-7|§52.7]]); the diagonal operator with $d_j \to 0$ (Example [[§52 Compact Operators#^ex-52-3|§52.3]]).
> - Precompact sets are bounded (Lemma [[§52 Compact Operators#^lem-52-2|§52.2]]): a single net, with $\varepsilon = 1$, already bounds the set; no approximation is needed.
> - The approximation must be in the operator norm: a strong limit of compact operators need not be compact (HW13, Example [[§52 Compact Operators#^ex-52-4|§52.4]]).

^ex-t39

## Technique 40: Functionals as Functions on a Compact Set

> [!remark] Remark: Strategy
> To extract a convergent subsequence from a bounded sequence of functionals $\ell_n$, $\|\ell_n\| \le 1$, look at them only on a compact set $K$ where their values matter. There they are uniformly bounded by $\max_K \|y\|$ and equicontinuous, with $\delta = \varepsilon$, since $|\ell_n(y_1) - \ell_n(y_2)| \le \|y_1 - y_2\|$; the Arzelà–Ascoli theorem on the compact metric space $K$ (Theorem [[§54 Schauder's Theorem#^thm-54-1|§54.1]]) gives a subsequence converging uniformly on $K$. The typical $K$ is the closure of $A(\overline{B(0,1)})$ for a compact $A$, where uniform convergence on $K$ is convergence of $A'\ell_n$ in norm.

^rem-t40

> [!example] Example T40: Applications (Lecture 25)
> - $A$ compact $\Rightarrow$ $A'$ compact (Theorem [[§54 Schauder's Theorem#^thm-54-4|§54.4]], Step 1).

^ex-t40

## Technique 41: Up to the Second Transpose and Back

> [!remark] Remark: Strategy
> To prove that $M$ has a property $P$ when $M'$ has it, where $P$ is known to pass from an operator to its transpose: apply that result to $M'$ to get $P$ for $M'' = (M')' : X'' \to Y''$, and come back with $M''(i(x)) = j(Mx)$ (Proposition [[§54 Schauder's Theorem#^prop-54-2|§54.2]]) and the fact that $i$ and $j$ are isometries. Properties that survive restriction to the closed subspace $i(X)$ transfer directly: compactness, being one-to-one, a lower bound $\|x\| \le C \|Mx\|$. Being onto does not survive, since $i(X)$ may be a proper subspace of $X''$; for it, add a Hahn–Banach argument.

^rem-t41

> [!example] Example T41: Applications (Lectures 25 and 27)
> - $A'$ compact $\Rightarrow$ $A$ compact (Theorem [[§54 Schauder's Theorem#^thm-54-4|§54.4]], Step 2).
> - $M'$ invertible $\Rightarrow$ $M$ invertible (Proposition [[§56 The Spectrum of the Transpose#^prop-56-2|§56.2]]): one-to-one and closed range from $M''$, onto by Hahn–Banach; hence $\sigma(M) = \sigma(M')$ (Theorem [[§56 The Spectrum of the Transpose#^thm-56-4|§56.4]]).
> - $\dim N(T) \le \dim N(T')$ for $T = I - K$, $K$ compact (Lemma [[§57 The Fredholm Alternative#^lem-57-12|§57.12]]): apply the opposite inequality to $T'$, and embed $N(T)$ in $N(T'')$ by $i$.

^ex-t41

## Technique 42: Project onto the Span of a Finite Net

> [!remark] Remark: Strategy
> To approximate a precompact set $S$ in a Hilbert space by a finite-dimensional one, cover $S$ by balls $B(y_i, \varepsilon)$, $i = 1, \ldots, N$, and project orthogonally onto $\operatorname{span}\{y_1, \ldots, y_N\}$. Since $\|P\| \le 1$ and $P y_i = y_i$, the projection moves each point of $S$ by less than $2\varepsilon$: $\|Py - y\| \le \|P(y - y_i)\| + \|y - y_i\|$. Applied to $S = A(\overline{B(0,1)})$, it replaces $A$ by the operator $PA$ of finite rank. This is Technique 39 run backwards: there a finite net is transferred from an approximation to the set, here the net produces the approximation.

^rem-t42

> [!example] Example T42: Applications (Lecture 25)
> - Compact operators into a Hilbert space are limits of operators of finite rank (Theorem [[§55 Approximation by Operators of Finite Rank#^thm-55-2|§55.2]]).

^ex-t42

## Technique 43: Riesz's Lemma Along a Strict Chain of Closed Subspaces

> [!remark] Remark: Strategy
> To contradict compactness, produce a strictly monotone chain of closed subspaces, $Z_1 \subsetneq Z_2 \subsetneq \cdots$ or $Z_1 \supsetneq Z_2 \supsetneq \cdots$, that an operator respects. Riesz's lemma gives unit vectors $y_n \in Z_n$ at distance at least $\frac12$ from the neighbouring smaller subspace. Write the difference of two images as $y_n$ minus a vector of that smaller subspace; then the images stay at mutual distance at least $\frac12$, and no subsequence converges. What has to be checked each time: the chain is strict, its members are closed, and the operator moves $y_n$ only by a vector of the smaller subspace.

^rem-t43

> [!example] Example T43: Applications (Lectures 26 and 27)
> - The unit ball of an infinite-dimensional space is not compact (Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]]): spans of $1, 2, 3, \ldots$ vectors, with the identity as the operator.
> - $I - K$ one-to-one implies onto (Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]]): the ranges $R(T^n)$, a decreasing chain.
> - A compact operator has only finitely many eigenvalues with $|\lambda| \ge a$ (Theorem [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]](3)): spans of eigenvectors, an increasing chain; the vectors $y_n / \lambda_n$ are bounded because $|\lambda_n| \ge a$.

^ex-t43

## Technique 44: Correct an Operator by One of Finite Rank

> [!remark] Remark: Strategy
> A theorem is known for operators that are one-to-one, and $T$ has a finite-dimensional null space. Split off the null space by a closed complement, $X = N(T) \oplus X_1$, with bounded coordinate functionals $\ell_i$, and add an operator of finite rank $Vx = \sum_i \ell_i(x)\, x_i$ that carries $N(T)$ one-to-one into a complement of $R(T)$. $T + V$ is one-to-one, and it stays in the class the theorem is about, because operators of finite rank are compact.

^rem-t44

> [!example] Example T44: Applications (Lecture 27)
> - $\operatorname{codim} R(I - K) \le \dim N(I - K)$ for $K$ compact (Lemma [[§57 The Fredholm Alternative#^lem-57-11|§57.11]]).

^ex-t44
