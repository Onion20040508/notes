---
subject: math
type: theorem
source: "[[Group Theory]]"
aliases: ["MATH 493 5.2", "Bezout", "gcd as a linear combination"]
tags: [group-theory, hub]
---
![[§5 A Zoo of Subgroups#^cor-5-2]]

## Treated in
- [[§5 A Zoo of Subgroups#^cor-5-2|Corollary §5.2: Generated Subgroups of ℤ, and Bézout]], in [[§5 A Zoo of Subgroups]]

## Its proof uses
- [[§5 A Zoo of Subgroups#^prop-5-1|Proposition §5.1: Subgroups of ℤ]]

## Used in (Group Theory)
- [[§8 Invertibility and Unit Groups#^prop-8-1|Proposition §8.1: Invertibility Criterion]]
- [[§8 Invertibility and Unit Groups#^prop-8-2|Proposition §8.2: Uₙ Is a Group]]
- [[§8 Invertibility and Unit Groups#^lem-8-3|Lemma §8.3: Euclid's Lemma]]
- [[§8 Invertibility and Unit Groups#^prop-8-4|Proposition §8.4: Multiplication by a Nonzero Class Permutes the Nonzero Classes Modulo p]]
- [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-2|Theorem §9.2: Chinese Remainder Theorem]]
- [[§22 The Structure of Uₙ#^lem-22-1|Lemma §22.1: Coprime to Each Factor, Coprime to the Product]]

## Connections
- **Used for.** The [[§8 Invertibility and Unit Groups#^prop-8-1|Invertibility Criterion]] (§8.1), hence that Uₙ is a group ([[§8 Invertibility and Unit Groups#^prop-8-2|§8.2]]); [[Euclid's Lemma]]; the [[Chinese Remainder Theorem]]. The whole chain is in [[§9 Unique Factorization and the Chinese Remainder Theorem#^rem-9-1|The Dependency Chain in ℤ]].
- **Proof idea.** aℤ + bℤ is a subgroup of ℤ, so it equals dℤ by [[Subgroups of ℤ]], and d = gcd(a, b). This proof only shows that x, y exist; the extended Euclidean algorithm computes them ([[§8 Invertibility and Unit Groups#^ex-8-3|Ex. §8.3]]).
- **In cyclic groups.** The condition gcd(k, n) = 1 is exactly when gᵏ generates a cyclic group of order n ([[§17 Cyclic Groups#^cor-17-7|§17.7]]).
- **Same idea elsewhere.** aℤ + bℤ is the smallest subgroup containing a and b, just as a sum of subspaces is the smallest subspace containing them ([[§3 Subspaces#^ladr-1-40|LADR 1.40]]).
- **Also proved in [[Logic and Proofs]]:** [[§17 Consequences of the Euclidean Algorithm#^thm-17-1|250 Thm. §17.1]] (constructive proof via the [[Euclidean Algorithm]], 250 Thm. §16.3); [[§17 Consequences of the Euclidean Algorithm#^rem-17-1|250 Remark §17.1]] gives the subgroup proof of [[§5 A Zoo of Subgroups#^cor-5-2|§5.2]] (the proof idea above) in elementary form, via the smallest positive combination.
