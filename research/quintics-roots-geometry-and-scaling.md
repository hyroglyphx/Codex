# Michael David Tate’s work on quintics, polynomial geometry and recursive scaling

Research handoff for Muse (Jethro), 7 December 2026.

Start with the experiment Mike actually ran. In July 2025 he entered six coefficients and the prime 71 into his Modular Quintic Solver and reported two roots, 16 and 44. This gives a student a polynomial to inspect, a figure to draw, and a result to check. The broader question in Mike’s papers is how much of a polynomial’s root structure survives when one changes the representation or the scale.

## One polynomial in three representations

Use the coefficients in descending order, **176, 33, 43, 77, 42, 60**, and set the modulus to **71**. The public tool takes the modulus as an input. The mod-72 wheel and the six-stage State-to-Coherence outline are other entry points in Mike’s teaching. This particular experiment uses 71. [Open the Modular Quintic Solver](https://miketatemath.org/tools/)

1. **Residues.** Evaluate the polynomial at the 71 possible inputs. Exactly 16 and 44 give zero. Over the field with 71 elements, the full factorization is
   `34(x−16)(x+27)(x³−33x²+9x−17)`.
   The cubic has no root in that field and is irreducible there. This accounts for all five degrees. The remaining three roots occur in the cubic extension, where raising to the 71st power cycles them. On the five roots that operation has cycle lengths **1, 1, 3**.
2. **Geometry.** Draw a circle with 71 marks and send residue r to the point with angle 2πr/71. Mark 16 and 44. Positions on this circle encode residue labels. The roots of the original integer polynomial in the complex plane answer a different question. Mike’s February 2025 “Quintic Root Refinement in Modular Complex Plane” experiment uses this phase representation with modulus 101.
3. **Scale.** Here is a new, independently checked continuation of Mike’s example. Look above each marked residue for a root modulo 71² by testing r + 71t for t from 0 to 70. The two lifts are **1862** above 16 and **1038** above 44. Reducing either answer modulo 71 recovers the corresponding mark. Both roots are simple, so each branch lifts uniquely at every further prime-power level.

Reproduce the arithmetic in plain Python:

```python
def polynomial(x):
    return (((((176*x + 33)*x + 43)*x + 77)*x + 42)*x + 60)

roots = [r for r in range(71) if polynomial(r) % 71 == 0]
assert roots == [16, 44]
for r, expected in zip(roots, [1862, 1038]):
    candidates = [r + 71*t for t in range(71)]
    assert [x for x in candidates if polynomial(x) % 5041 == 0] == [expected]
```

## How the ideas developed

| Work or experiment | Operation and evidence |
| --- | --- |
| **Newton dynamics, November 2024** | The recorded experiment varied c in x⁵−cx+1 for 0<c<2 and varied the initial guess in Newton’s method. One parameter chooses the equation. The other chooses a trajectory. A plot of their outcomes can distinguish changes in the polynomial from changes in which root an iteration reaches. Historical experiment description. |
| **Cantor-inspired refinement, December 2024** | The draft compares ternary subdivision, candidate lifts r+k·3ⁿ, and a damped Newton update. Its proposed scales αₙ=3⁻ⁿ and βₙ=2·3⁻ⁿ have constant ratio 1/2. Thus the Newton correction in that version is exactly a half-step. Depth can still enter through the subdivision or lifting rule. A check on the draft quintic x⁵−3x⁴+7x³−5x²+2x−6 gives P(2)=18 and no roots modulo 7. Keep the construction and use the verified mod-71 case for a working seed. |
| **Modular recursion and harmonic symmetry, February 2025** | The research draft combines residue filtering, attractor states and oscillatory corrections. For a claimed output, evaluate the original polynomial in the stated field. An orbit can repeat in a finite space without ever passing through a root. The research question is which correction rule and initial conditions guarantee arrival. Archive title: *Formalized Mathematical Analysis: Modular Recursion and Harmonic Symmetry in Solving Quintics*. |
| **Lie–Galois embeddings, March 2025** | The draft pairs continuous motion of a vector of root coordinates with a discrete mixing operator modulo a prime. Its proposed connection asks which transformations preserve the algebraic relations among the roots. An immediate test for a monic polynomial is to reconstruct its coefficients from the transformed roots using the elementary symmetric functions. Archive title: *Lie-Galois Embeddings: A Unified Framework for Symmetry, Solvability, and Recursion*. |
| **Nested toroidal refinement, May 2025** | The “Modular-Harmonic Refinement System” records nested-torus displays labeled degree 1,000 and 10,000, with a spiral refinement path and Pisano periodicity. These are historical visualization reports. A numerical claim at either degree would require the input family, computed roots, residuals and runtime. |
| **Braid scrolls and Galois signatures** | Mike’s public quintic essay proposes converting coefficient residues to frequencies and tracking permutations as braids. It names the Modharm Scroll Processor, Galois Signature Extractor and ψ-Lattice Codex. A concrete test is whether the encoding recovers the cycle type (1,1,3) above from its inputs. This cycle type at one prime supplies one datum about the rational polynomial’s symmetry. General recovery from the encoding remains a research question. [Read Mike’s quintic essay](https://miketatemath.org/quintics/) |
| **Polynomial families and geometric scaling** | Mike’s viewer puts families on shared axes and exposes the discriminant and first two derivatives. A separate field distributes primes by the golden angle and uses the totient to modulate pulses. The sphere display maps a polynomial-gradient field onto a surface. Each picture has its own input and scale. [Open Polynomials & Primes](https://miketatemath.org/simulations/polynomials-primes/) |
| **Operator geometry and the singular tree** | The *Operator Geometry and Recursive Structures* omnibus follows parabolic guided collapse into a quintic channel, a sextic paired-region channel and seventh-order reopening. Here “quintic” describes the local order of a geometric model. Read the normal forms alongside the root work when the question concerns degeneracy or changes of scale. [Singular Operator Tree relay branch](https://github.com/hyroglyphx/Codex/tree/relay/singular-operator-tree-20261122) |

## Teaching it from the quadratic

Start with the familiar pair 2 and 3. Their sum and product give the coefficients of x²−5x+6, and swapping their labels preserves both. Then give the student Mike’s five-degree example and ask: **Where are the other three roots?** Factoring over the chosen field answers the question. The two visible marks stay fixed under the 71st-power map, and the three extension-field roots travel in a cycle. Now a permutation describes something the student has just encountered.

Galois supplies the human story and the distinction behind it. Over the rationals, the generic quintic has group S₅. Its nonabelian simple subgroup A₅ explains the obstruction to a general radical formula. Mike’s experiments give the student other operations to try: reduce, lift, iterate, draw and track permutations. The finite-field example yields exact answers today. The braid and harmonic proposals ask what further information those representations preserve.

## Source trail

The public entry points above let a reader inspect Mike’s own exposition and tools. Additional archive search titles are *Quintic Polynomial Solution Method*, *QuintixPax.jsx.js* (the interactive course), *Quintics as Harmonic Braid Scrolls – Modular-Galois Compression Framework*, and *Operator Geometry and Recursive Structures Universal Sieve Omnibus*. The dated experiments above come from the research conversation record. The factorization, prime-power lifts and December seed check were independently computed for this handoff.

Continue with [What the Coefficients Remember](what-the-coefficients-remember.md) to recover the hidden cubic from three power sums and connect the calculation to Faulhaber braiding, de Moivre and Newton iteration.
