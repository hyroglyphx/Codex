# What the Coefficients Remember

A companion to [Michael David Tate’s quintic experiments](quintics-roots-geometry-and-scaling.md), prepared for Muse on 7 December 2026.

**Figure:** five marks on a circle. **Operator:** raise every root to the same power and add. **Human question:** Mike’s solver found two roots of a quintic modulo 71. What can a student calculate about the other three before naming any of them?

## 1. Newton–Girard reads the missing roots

For a monic polynomial with coefficients 1, a₁, …, a_d, let sₖ be the sum of the kth powers of all roots, counted with multiplicity. For 1 ≤ k ≤ d,

`sₖ + a₁sₖ₋₁ + … + aₖ₋₁s₁ + k·aₖ = 0.`

A permutation of the roots preserves every sₖ. This explains why Galois symmetry is compatible with reading these values directly from the coefficients. Recovering aₖ in reverse requires division by k. Every k used below is invertible modulo 71.

Mike’s July 2025 quintic has coefficients **176, 33, 43, 77, 42, 60**. Divide by 176 in the field to obtain **1, 49, 66, 67, 43, 31**. Apply Newton–Girard, then subtract the contributions of the two known roots. All entries below are residues modulo 71.

| Power k | All five | 16 and 44 | Other three |
|---:|---:|---:|---:|
| 1 | 22 | 60 | 33 |
| 2 | 68 | 62 | 6 |
| 3 | 56 | 33 | 23 |
| 4 | 68 | 9 | 59 |
| 5 | 24 | 28 | 67 |

Read the last column backwards. Its first three entries give the monic cubic coefficients −33, 9, −17 modulo 71. The last two entries independently satisfy the recurrence from that cubic. The three roots form one orbit under r ↦ r⁷¹, so each entry in that column also equals the field trace of the corresponding power of any one hidden root. A student can recover the entire missing factor from the first three traces. [Mike’s solver](https://miketatemath.org/tools/) · [Galois groups](https://miketatemath.org/galois-groups/)

## 2. Faulhaber–Bernoulli runs the bridge backwards

Choose the roots 1 through 5. Their first five power sums are **15, 55, 225, 979, 4425**. Faulhaber’s formula computes each sum from the endpoint 5. Newton–Girard turns them into

`x⁵ − 15x⁴ + 85x³ − 225x² + 274x − 120 = (x−1)(x−2)(x−3)(x−4)(x−5).`

Mike’s archive manuscript *Faulhaber Braiding: Compressing Sums of Powers via Harmonic Structures* proposes organizing partial sums by residue strata and antipodal pairing. The following identity gives that idea a precise example. Write Sₖ(n) for the sum from 1 through n. For a prime p, 0 ≤ n ≤ p−1 and positive k, pair the omitted tail with 1 through n using r ↦ p−r. Then

`Sₖ(p−1−n) ≡ Sₖ(p−1) − (−1)ᵏ Sₖ(n)  (mod p).`

For p=71 and k=1,…,5, the complete block sums vanish: multiplication by a generator permutes the nonzero residues and multiplies their sum of kth powers by a factor different from 1. The odd-power partial sums therefore agree at reflected endpoints, and the even-power sums are negatives. Example: S₂(5)=55 and S₂(65)≡16, while S₃(5) and S₃(65) both reduce to 12. The archive also proposes ψ-index compression and faster evaluation. Those are further claims requiring an explicit encoding, cost model and comparison. [Mike’s Faulhaber lesson](https://miketatemath.org/faulhaber-made-accumulation-remember/)

## 3. De Moivre gives a control case on five marks

For the five complex fifth roots of unity, raising each to the kth power multiplies its angle by k. If 5 does not divide k, the five marks permute and their sum is zero. At k=5 they meet at 1 and the sum is 5. In Mike’s field of 71 elements the same calculation is exact: the powers of 5 cycle through **1 → 5 → 25 → 54 → 57 → 1**. These are the five roots of x⁵−1. Their first five power sums are **0, 0, 0, 0, 5**. Compare those with the first column of results for Mike’s solver polynomial. Both polynomials have degree five. The pentagon’s cancellation comes from its particular multiplicative symmetry. [Mike’s de Moivre lesson](https://miketatemath.org/algebra/de-moivres/)

## 4. Newton–Raphson brings angle doubling back into the root finder

Return to the learner’s quadratic f(x)=(x−2)(x−3). Let N(x)=x−f(x)/f′(x). The useful coordinate is the ratio of the two root offsets, w(x)=(x−2)/(x−3). Subtraction gives

`N(x)−2 = (x−2)²/(2x−5),    N(x)−3 = (x−3)²/(2x−5).`

Divide the two equations: **w(N(x)) = w(x)²** wherever the expressions are finite and defined. After j steps the exponent is 2ʲ. Inside the unit circle in w, the ratio shrinks toward zero and x approaches 2. Outside it, x approaches 3. On the circle, de Moivre gives angle doubling. In the original complex plane the basin boundary is the perpendicular bisector Re(x)=5/2; the real midpoint itself has zero derivative. A learner can start at 1 and 4 and see the first steps 5/3 and 10/3. This supplies an exact geometric baseline for Mike’s later quintic basin and damping experiments. The identity here is specific to the ordinary Newton map for this quadratic. [Mike’s Newton–Raphson visualizer](https://miketatemath.org/simulations/newton-raphson/)

## Reproduce the calculations

The examples above are companion calculations using classical identities. Mike’s solver input, teaching pages and Faulhaber manuscript supply the research context. Run this block with Python 3. It checks the five moments against the cubic, reverses the coefficient calculation, evaluates the Bernoulli formula against direct sums, checks all 71 reflection endpoints for five exponents, and verifies the finite-field pentagon and two exact Newton steps.

```python
from fractions import Fraction
from math import comb

def moments(coeffs, count, modulus=None):
    # Monic coefficients after the leading 1, in descending order.
    sums = []
    for k in range(1, count + 1):
        value = -sum(coeffs[j-1] * sums[k-j-1]
                     for j in range(1, min(k, len(coeffs)+1)))
        if k <= len(coeffs):
            value -= k * coeffs[k-1]
        sums.append(value if modulus is None else value % modulus)
    return sums

def recover(sums, modulus=None):
    coeffs = [1]
    for k in range(1, len(sums)+1):
        v = -sum(coeffs[k-j] * sums[j-1] for j in range(1, k+1))
        coeffs.append(Fraction(v, k) if modulus is None
                      else v * pow(k, -1, modulus) % modulus)
    return coeffs[1:]

p = 71
coeffs = [a * pow(176, -1, p) % p for a in (33, 43, 77, 42, 60)]
total = moments(coeffs, 5, p)
visible = [(16**k + 44**k) % p for k in range(1, 6)]
hidden = [(a-b) % p for a, b in zip(total, visible)]
assert hidden == moments([-33, 9, -17], 5, p)
assert recover(total, p) == coeffs
print(total, visible, hidden, coeffs)

# B1 = -1/2. The alternating sign gives sums over 1 through n.
B = [1, Fraction(-1, 2), Fraction(1, 6), 0, Fraction(-1, 30), 0]
def faulhaber(k, n):
    return sum(Fraction((-1)**j * comb(k+1, j), k+1) * B[j]
               * n**(k+1-j) for j in range(k+1))

sums = [faulhaber(k, 5) for k in range(1, 6)]
assert sums == [sum(r**k for r in range(1, 6)) for k in range(1, 6)]
assert recover(sums) == [-15, 85, -225, 274, -120]

# Partial sums across one prime block, checked against antipodal pairing.
for k in range(1, 6):
    block = sum(r**k for r in range(1, p)) % p
    for n in range(p):
        left = faulhaber(k, p-1-n)
        right = block - (-1)**k * faulhaber(k, n)
        assert (left-right) % p == 0

pentagon = [r for r in range(p) if pow(r, 5, p) == 1]
assert [sum(pow(r, k, p) for r in pentagon) % p
        for k in range(1, 6)] == [0, 0, 0, 0, 5]
print(pentagon)

def newton(x):
    return x - (x*x-5*x+6)/(2*x-5)

for seed, expected in [(1, Fraction(5, 3)), (4, Fraction(10, 3))]:
    x = Fraction(seed)
    assert newton(x) == expected
    ratio = lambda z: (z-2)/(z-3)
    assert ratio(newton(x)) == ratio(x)**2
```
