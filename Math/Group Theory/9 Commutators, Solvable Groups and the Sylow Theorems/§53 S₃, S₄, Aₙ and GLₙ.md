---
type: section
subject: "[[Group Theory]]"
chapter: 9
section: 53
tags: [group-theory, math493]
---
← [[§52 The Jordan–Hölder Theorem]] · ↑ [[· 9 Commutators, Solvable Groups and the Sylow Theorems]] · [[§54 p-Groups and Sylow Subgroups]] →

*Stage: structure — The running examples so far gathered group by group: characters and commutators of $S_3$, $S_4$, $A_4$, $A_n$ and $GL_n$, which of them are solvable, and their composition factors.*

*The recurring groups as Chapter 9 saw them: characters take values in abelian groups, so they cannot separate conjugates and they kill commutators; the solvable groups are those built from abelian pieces; and composition series break any finite group into simple pieces, the composition factors. Each part gathers the chapter's items about one group, in order.*

## The Symmetric Group S₃

$S_3$ shows why a character needs an abelian target: the identity map $S_3 \to S_3$ separates the conjugate transpositions $(1\,2)$ and $(1\,3)$.

![[§46 Characters#^ex-46-2]]

$S_3$ is solvable without being abelian: the chain $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$ has the abelian quotients $\mathbb{Z}/3\mathbb{Z}$ and $\{\pm 1\}$, and the derived series $S_3 \trianglerighteq A_3 \trianglerighteq \{e\}$ reaches $\{e\}$ in two steps.

![[§48 Solvable Groups#^prop-48-2]]

![[§49 The Derived Series#^ex-49-1]]

The same chain is the only composition series of $S_3$ ($A_3$ is its only proper nontrivial normal subgroup), with factors $\mathbb{Z}/3\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z}$ in that order; the other order does not occur (Example [[§52 The Jordan–Hölder Theorem#^ex-52-1|§52.1]]).

![[§52 The Jordan–Hölder Theorem#^ex-52-1]]

*$S_3$ elsewhere:* ← [[§45 S₃, S₄, A₄ and A₅#The Symmetric Group S₃|Chapter 8]] · next: the Sylow part of this chapter (Examples [[§54 p-Groups and Sylow Subgroups#^ex-54-1|§54.1]] and [[§55 The Sylow Theorems#^ex-55-4|§55.4]]) and Chapter 10, as $\mathbb{Z}/3\mathbb{Z} \rtimes \mathbb{Z}/2\mathbb{Z}$ (Examples [[§58 Semidirect Products#^ex-58-4|§58.4]] and [[§59 Groups of Affine Maps#^ex-59-1|§59.1]]) · [[The symmetric group S₃|all appearances]]

## S₄, A₄ and the Klein Four-Group K

$S_4$ is solvable through $\{e\} \trianglelefteq K \trianglelefteq A_4 \trianglelefteq S_4$, with quotients $K$, $\mathbb{Z}/3\mathbb{Z}$ and $\{\pm 1\}$, and this chain is its derived series: $D(S_4) = A_4$, $D(A_4) = K$, $D(K) = \{e\}$. Here $K$ is normal in all of $S_4$, more than the definition asks ([[§48 Solvable Groups#^rem-48-1|Remark: Normal in the Next Term Only]]).

[[§48 Solvable Groups#^prop-48-2|Proposition §48.2]] (WS 9.1) gives the chain; [[§49 The Derived Series#^ex-49-1|Example §49.1]](2) computes the derived series, finding $(1\,2)(3\,4)$ as a commutator of two $3$-cycles of $A_4$ (both in the $S_3$ part).

Refining $\{e\} \trianglelefteq K$ by $\langle (1\,2)(3\,4) \rangle$ gives a composition series of $S_4$, with factors $\mathbb{Z}/2, \mathbb{Z}/2, \mathbb{Z}/3, \mathbb{Z}/2$ (Example [[§52 The Jordan–Hölder Theorem#^ex-52-3|§52.3]]); by the Jordan–Hölder theorem (Theorem [[§52 The Jordan–Hölder Theorem#^thm-52-1|§52.1]]) every composition series of $S_4$ has these factors.

$A_4$ also appears in the $A_n$ part below, as the case $n = 4$ of the commutator computations.

*$S_4$, $A_4$ and $K$ elsewhere:* ← [[§45 S₃, S₄, A₄ and A₅#S₄, A₄ and the Klein Four-Group K|Chapter 8]] · next: the Sylow subgroups of $S_4$ (Example [[§54 p-Groups and Sylow Subgroups#^ex-54-1|§54.1]]) · [[S₄, A₄ and the Klein four-group|all appearances]]

## The Alternating Groups Aₙ

$A_n$ is the commutator subgroup of $S_n$: every $3$-cycle is a commutator ([[§47 Commutators#^prop-47-2|PS 2.4(3)]]) and no transposition is ([[§47 Commutators#^prop-47-3|PS 2.4(4)]]). Hence every character of $S_n$ is trivial on $A_n$, and the abelianization of $S_n$ is $S_n/A_n \cong \{\pm 1\}$. For $n \geq 5$, $A_n$ is also its own commutator subgroup, so its characters are trivial; $A_3$ and $A_4$ show that the bound is sharp.

![[§47 Commutators#^thm-47-5]]

![[§47 Commutators#^ex-47-1]]

![[§47 Commutators#^lem-47-10]]

![[§47 Commutators#^thm-47-11]]

![[§47 Commutators#^rem-47-5]]

For $n \geq 5$, $A_n$ is not solvable, and hence neither is $S_n$: a simple non-abelian group has no chain with abelian quotients, and the derived series of $S_n$ stalls at $A_n = D(A_n)$. So $S_n$ is solvable exactly for $n \leq 4$. For $n \geq 5$, $\{e\} \trianglelefteq A_n \trianglelefteq S_n$ is a composition series, with factors $A_n$ and $\mathbb{Z}/2\mathbb{Z}$; the factor $A_n$ is not cyclic of prime order, as non-solvability requires (Proposition [[§52 The Jordan–Hölder Theorem#^prop-52-2|§52.2]]).

![[§49 The Derived Series#^cor-49-2]]

[[§49 The Derived Series#^ex-49-1|Example §49.1]](3) (in the $S_3$ part) shows the derived series stalling; the corollary proves non-solvability from the [[§43 Simple Groups#^thm-43-9|simplicity]] of $A_n$ and [[§48 Solvable Groups#^prop-48-3|Proposition §48.3]].

*$A_n$ elsewhere:* ← [[§45 S₃, S₄, A₄ and A₅#The Alternating Groups Aₙ|Chapter 8]] · next: [[§56 Simple Groups of Small Order|§56]], every simple group of order $60$ is $A_5$ (Theorem [[§56 Simple Groups of Small Order#^thm-56-17|§56.17]]) · [[The alternating group A₅|all appearances]]

## GLₙ, SLₙ and O(n)

The determinant is the model character of $GL_n(k)$, and a character is the same thing as a $1$-dimensional representation, a homomorphism into $GL_1(k) = k^\times$.

![[§46 Characters#^ex-46-1]]

![[§46 Characters#^rem-46-4]]

![[§47 Commutators#^ex-47-5]]

*$GL_n$ elsewhere:* ← [[§45 S₃, S₄, A₄ and A₅#GLₙ, SLₙ and O(n)|Chapter 8]] · [[§54 p-Groups and Sylow Subgroups#^prop-54-6|the Sylow part of Chapter 9]] → ($GL_n(\mathbb{F}_p)$ and its unitriangular Sylow subgroup carry the proof of the First Sylow Theorem and return with flags in [[§55 The Sylow Theorems|§55]]) · [[Matrix groups GLₙ, SLₙ and O(n)|all appearances]]
