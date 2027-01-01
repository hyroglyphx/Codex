# Faulhaber, *Academia Algebrae* (1631) — interiors: structure and methods

Extracted 2027-01-01. Facsimile-first addresses, secondary decoding (Knuth, Beery, Kellner, Sammarchi) marked as such. Sample computations re-verified exactly (rational arithmetic) for this note; script logic stated inline so any session can re-run it. No GitHub upload.

## 1. The object and its addresses

- Johann Faulhaber, *Academia Algebrae, darinnen die miraculosische Inventiones, zu den höchsten Cossen weiters continuirt und profitiert werden*, Ulm/Augsburg: Johann Remmelin / Johann Ulrich Schönigk, 1631. [22] leaves, German (despite the Latin title), Fraktur, cossic notation.
- **SLUB Dresden** (Staats- und Universitätsbibliothek Dresden), shelfmark **Math.283.h,misc.2**, Public Domain Mark 1.0.
  - Landing page: https://digital.slub-dresden.de/werkansicht?tx_dlf%5Bid%5D=254&tx_dlf%5Bpage%5D=5
  - PURL: http://digital.slub-dresden.de/id272635758
  - URN: urn:nbn:de:bsz:14-db-id2726357588
- **e-rara / ETH-Bibliothek Zürich**, Rar 3097, DOI **10.3931/e-rara-16627** (cited in that form by Sammarchi 2019 and Kitagawa 2021; the DOI string itself is the address — resolve via doi.org).
- Title-page claim (SLUB subtitle transcription): the inventions were proposed to the learned at all universities in Europe 15 years earlier, but never before published in print so high, "biß auff die regulierte ZensicubiccubicCoß" (up to the regulated zensicubiccubic coss); prefixed is "ein kurtz Bedencken, Was einer für Authores nach ordnung gebrauchen solle, welcher die Coß … lehrnen und ergreiffen will" — a short consideration of which authors one should use, in order, who wants to learn and grasp the Coß fruitfully, quickly, and fundamentally.

## 2. Structure (SLUB structural metadata, in order)

1. Binding; exlibris (Friedrich August, Herzog von …)
2. Title page
3. Motto leaf: "Gott hat alles geordnet mit Maaß/ Zahl unnd Gewicht" (God has ordered all things with measure, number, and weight — Wisdom 11:20)
4. Dedication (Widmung)
5. Preface to the favourable reader (Vorred an den günstigen Leser)
6. **Kurtz Bedencken von der Coß zu lehrnen** (SLUB structure label; "Cloß" in the metadata is a transcription artefact for Coß)
7. **Nun folget die Quaestiones oder Fragen dieser Academiae …** (Now follow the Quaestiones, or questions, of this Academy) — the main body
8. **Beschluß an den Leser** (Conclusion to the reader) — epilogue, carrying the closing cryptomath (§7 below)
9. Binding

So the book is a problem-collection ("Academy" = a set of posed questions), fronted by a reading-order guide, closed by a coded priority claim. It is not a treatise with proofs: Faulhaber states formulas, expands them, and checks them numerically (Knuth: he verifies at n = 4, N = 10), giving "no clues about how he derived the expressions" beyond the leading coefficient 2^(m−1)/m and trailing form 4α_m N³ − α_m N² for Σn^(2m−1), m ≥ 3.

## 3. Kurtz Bedencken von der Coß — what it is, what is not yet extracted

- Function, from the title page itself: an ordered reading list — which authors to use, in what order ("nach ordnung"), to learn the Coß "fruchtbarlich, bald, auch fundamentaliter" (fruitfully, quickly, fundamentally). A curriculum gate placed before the questions: the Academy presupposes the cossic art and tells you how to acquire it.
- "Coß" < Italian *cosa* ("thing", the unknown; cf. Arabic *shay'*). For Faulhaber the word covers both the unknown and the theory of equations (Kitagawa, citing Schneider). A "cossist" is roughly an algebraist working in the German Rechenmeister tradition: Rudolff's *Coß* (1525; Stifel's expanded edition 1553), Adam Ries's *Die Coß* (1524), Stifel's *Arithmetica integra* (1544), then Roth's *Arithmetica Philosophica* (1608) and Faulhaber (Sammarchi 2019).
- **UNRESOLVED:** the actual author list and order inside the Bedencken were not transcribed in this pass — no secondary source retrieved here reproduces it, and the facsimile text layer was not read leaf-by-leaf. Do not fill the list from the tradition above; that is the plausible neighbourhood, not Faulhaber's stated order. Next step if needed: read the Bedencken leaves directly in the SLUB/e-rara facsimile.

## 4. Quaestiones — form and language

- The body is posed problems. Worked example (Sammarchi 2019, translating fol. **Csi** [her citation; signature C, leaf i? — address as printed in her note], Fig. 3): several aggregates of D-sursolit numbers (13th powers), in right order with nothing left out, sum together to a given total; how many are they, and what is the cossic quantity? Answer: 4 aggregates. The quantity, in modern notation:

  (6x¹⁵ + 90x¹⁴ + 525x¹³ + 1365x¹² + 819x¹¹ − 3003x¹⁰ − 3575x⁹ + 6435x⁸ + 9009x⁷ − 9009x⁶ − 12285x⁵ + 6825x⁴ + 7601x³ − 2073x² − 1470x) / 1260

  Note Sammarchi's warning: the minus sign is printed with the division-like symbol, so her literal translation reads "divided by 1260" where the sense is the whole aggregate over 1260 — checked below, the division reading is the one that computes.
- Lexicon in one problem: *Aggregaten* (aggregates — composed algebraic quantity), *algebraische Quantitet*, *cossische Quantitet* used side by side (Sammarchi). No explicit definition of the aggregate; the object is handled through equations and problem-solving, not defined as a modern polynomial.
- Cossic power symbols (list at fol. **Dii verso**, per Beery): script z = zensus (x²), script c = cubus (x³), zz = zensus de zensus (x⁴), ß-like sign = sursolidum (x⁵, first prime exponent after the solid), bß = b-sursolidum (x⁷), cß = x¹¹, dß = x¹³; composites multiply: x¹⁴ = zensus de b-sursolidum. Prime exponents get new letters; composite exponents are named by factorisation. The notation itself encodes the multiplicative structure of the exponent.

## 5. Powers 13–17 — the headline results

Addresses: formulas for Σk^p, p = 13…17, at fols. **Bi verso – Cii recto** (Beery); the 13th-power formula is printed across the spread **Bi verso – Bii recto**, final formula third-from-last line of the algebraic paragraph (Swetz–Katz). Earlier instalments: p ≤ 7 in *Newer Arithmetischer Wegweyser* (1614), p = 8…12 in *Continuatio* (1617) (Beery/Kellner; Knuth says "as far as 12"). A formula for Σk⁸ also appears at fol. **Diii** (Beery).

Method as presented (not as derived): each sum given twice — as a polynomial in n, and (the novelty) as a polynomial in **N = n(n+1)/2** for odd p, with alternating signs. Even p obtained from the next odd p by the coefficient transform at fols. **C.iv verso – D.i recto** (Knuth): if Σn^(2m+1) = Σ a_k N^k / (m+1)-type form, then Σn^(2m) follows by replacing N^k with N^(k−1)/(k) scaled — "two sums for the price of one." Faulhaber scales coefficients so that b_k N^k has integer coefficients in n (e.g. Σn⁷ written (12N⁴ − 8N³ + 2N²)/6, not (6N⁴ − 4N³ + N²)/3; fol. **D.i verso**, Knuth) — a detail that matters for the cryptomath (§7).

Odd-power formulas in N (Knuth's transcription):

- Σn¹³ = (960N⁷ − 2800N⁶ + 4592N⁵ − 4720N⁴ + 2764N³ − 691N²)/105
- Σn¹⁵ = (192N⁸ − 768N⁷ + 1792N⁶ − 2816N⁵ + 2872N⁴ − 1680N³ + 420N²)/12
- Σn¹⁷ = (1280N⁹ − 6720N⁸ + 21120N⁷ − 46880N⁶ + 72912N⁵ − 74220N⁴ + 43404N³ − 10851N²)/45

13th power in n (Swetz–Katz transcription of Bi v–Bii r):
Σn¹³ = (30n¹⁴ + 210n¹³ + 455n¹² − 1001n¹⁰ + 2145n⁸ − 3003n⁶ + 2275n⁴ − 691n²)/420.
Beery's reading of his procedural form: build 1382n² + 1382n − 691 (= 2764N − 691), apply alternating ± terms in the cossic symbols, divide by 105, multiply by N² — i.e. the N-form computed inside-out.

Sums of sums: Faulhaber also gives r-fold summations Σ^r n^m as (polynomial in N_r = (n² + rn)/2) × Σ^r n² (m even) or × Σ^r n¹ (m odd), e.g. Σ²n⁴ = (4N₂ − 1)Σ²n²/5, Σ²n⁵ = (8N₂² − 2N₂ − 1)Σ²n¹/14 (Knuth). Extreme exhibit: a polynomial in n for the elevenfold sum Σ¹¹n⁶, denominator 17!/120 = 2964061900800 — Knuth: "absolutely correct, according to calculations with a modern computer… nobody has ever checked these numbers since Faulhaber himself wrote them down, until today."

Difference table: fol. **D.iii recto** tabulates n⁸, ∇n⁸, …, ∇⁸n⁸, reflection symmetry visible; Faulhaber says he has built "grosse Tafeln" (great tables) and this example should let the reader see enough "vor Augen" and continue to higher exponents (Knuth). This is the closest the book comes to showing method: finite differences + reflection about n = −1/2 (Knuth's r-reflective reconstruction).

## 6. Factorials and binomials — the appendix tables

- Factorials n! to n = 20: **Sec. D** (Kellner). 20! = 2432902008176640000.
- Binomial coefficients C(n,k) to n = 18: **Sec. E** (Kellner); Kitagawa: appendix table Faulhaber calls a "wunderbarliche Invention" (amazing/wondrous invention), with "Coß" labelling the power — plausibly the binomial table the Bernoullis later used, rather than Pascal's. Row n = 18: 1, 18, 153, 816, 3060, 8568, 18564, 31824, 43758, 48620, 43758, 31824, 18564, 8568, 3060, 816, 153, 18, 1 (verified by computation; this is the true row, not a transcription).
- Caveat (Kellner): digitised copies contain a few misprinted digits, corrected in pencil by an earlier reader; subsequent computations are overall correct. So single digits in the facsimile tables are not self-certifying — check against computation before quoting.

## 7. Closing cryptomath — Knuth's verdict, with the caveat stated exactly

The Beschluß ends with a coded exercise (alphabets at fol. **F.i recto**): five numbers x₁…x₅ computed from coefficients of Σ⁹n⁸ (a_k), Σn²² (b_k), Σn²³ (c_k), Σn²⁴ (d_k), Σn²⁵ (e_k, and A₂₆, D in n-form) spell a "hochgerühmte Nam" (highly praised name) in five designated alphabets — a priority proof that he had computed to Σn²⁵ while publishing only to Σn¹⁷. Knuth (1993) decoded it:

- x₂ = (b₅ + a₁₀)/112499648 = (29700832 + 532797408)/112499648 = **5** exactly as printed.
- x₁, x₃, x₄ come out integral (**9, 18, 20**) only after dividing all c_k by 4 — i.e. Faulhaber's Σn²³ was correct as a polynomial in N, but he apparently never carried out the ×4 rescaling needed for integer coefficients in n (cf. §5 scaling habit). Letters: **I E S U**, so the name is undoubtedly **IESUS**.
- x₅, the only formula touching Σn²⁴ and Σn²⁵ (and only their leading coefficients), "does not check out at all; it is way out of range and not an integer." Knuth's exact verdict: **"we have no evidence that Faulhaber's calculations beyond Σn²³ were reliable."**

Caveat for any downstream use: **verified through the 23rd power; 24th/25th unreliable** — not "wrong formulas exhibited" (none are exhibited) but no surviving evidence they were ever correctly computed. The claim to 25 is Faulhaber's; the evidence stops at 23, and even 23 needed Knuth's ÷4 repair to read.

## 8. Sample computations — verified exactly for this note

Rational-arithmetic check (Python `fractions.Fraction`; formulas as transcribed above; direct sums Σ_{k=1}^n k^p as ground truth):

- Σn¹³, Σn¹⁵, Σn¹⁷ (N-forms): exact agreement at n = 1, 2, 3, 4, 5, 10. At Faulhaber's own check value n = 4 (N = 10): Σ4¹³ = 68,711,380; Σ4¹⁵ = 1,088,123,500; Σ4¹⁷ = 17,309,140,420.
- Σn¹³ (n-form, /420): exact at n = 4 (68,711,380) — both presentations agree.
- Even powers at n = 4 (ground truth; modern Bernoulli expansion also verified at n = 4, 10 — coefficients are modern, not transcribed): Σ4¹⁴ = 273,234,810; Σ4¹⁶ = 4,338,079,554.
- Quaestiones example (§4): the cossic quantity /1260 at x = 4 equals **70,322,090**, which equals the sum of the first four aggregates Σ_{n=1}^4 Σ_{k=1}^n k¹³ = 1 + 8,193 + 1,602,516 + 68,711,380. Sammarchi's printed total reads 70,322,010 — 80 less. Flagged, not resolved: either a transcription slip in the secondary source or a digit in the original; the polynomial and the aggregate-sum agree with each other at …090. Check the facsimile digit before quoting the total.
- Cryptomath: x₂ = 5 exact; x₁ = 9, x₃ = 18, x₄ = 20 after c_k ÷ 4; x₅ raw = 9218232/419 ≈ 21995.3, non-integral and out of alphabet range — reproducing Knuth's verdict arithmetically.
- 17!/120 = 2,964,061,900,800 (denominator of Σ¹¹n⁶); 20! and binomial row 18 as in §6.

## 9. Sources

Primary:
- SLUB Dresden facsimile + structure: https://digital.slub-dresden.de/werkansicht?tx_dlf%5Bid%5D=254&tx_dlf%5Bpage%5D=5 (PURL http://digital.slub-dresden.de/id272635758; URN urn:nbn:de:bsz:14-db-id2726357588; shelfmark Math.283.h,misc.2)
- e-rara / ETH Zürich Rar 3097: DOI 10.3931/e-rara-16627

Secondary (decoding and addresses):
- D. E. Knuth, "Johann Faulhaber and sums of powers," *Math. Comp.* 61 (1993); arXiv:math/9207222 — https://www.york.ac.uk/depts/maths/histstat/faulhaber.pdf
- J. Beery, "Sums of Powers of Positive Integers — Johann Faulhaber," *Convergence* (July 2010), DOI 10.4169/loci003284 — https://old.maa.org/press/periodicals/convergence/sums-of-powers-of-positive-integers-johann-faulhaber-1580-1635-germany
- F. J. Swetz & V. J. Katz, "Mathematical Treasures — Johann Faulhaber's Academia Algebrae," *Convergence* (Jan 2011) — https://old.maa.org/press/periodicals/convergence/mathematical-treasures-johann-faulhabers-academia-algebrae
- B. C. Kellner, "Faulhaber polynomials and reciprocal Bernoulli polynomials," arXiv:2105.15025 — https://arxiv.org/pdf/2105.15025 (factorials Sec. D, binomials Sec. E, misprint caveat)
- E. Sammarchi, "Two Cases Illustrating the History of Algebraic Expressions," *EMS Newsletter* 113 (Sept 2019) — https://content.preview.ems.press/assets/public/full-texts/serials/mag/113/16426-10.4171-news-113-8.pdf (Quaestionen example, lexicon, e-rara credit line; note her p. 34 dates the book "(1622)" once — an error against her own reference [3], 1631)
- T. Kitagawa, "The Origin of the Bernoulli Numbers," *Math. Intelligencer* 44 (2022), DOI 10.1007/s00283-021-10072-y — https://pure.mpg.de/rest/items/item_3336224_3/component/file_3376627/content (wunderbarliche Invention table, Coß semantics)

Open items: (1) Bedencken author list/order — facsimile read still owed; (2) Quaestiones total digit (…010 vs …090) — facsimile check; (3) Sammarchi's folio citation "15Csi" for the Quaestionen example — normalise against signatures when next in the facsimile.
