# Faulhaber — *Continuatio* (1617) and *Miracula Arithmetica* (1622): scan ingestion

Ingested 2027-01-01 from the e-rara page images (IIIF manifests), read visually.
**OCR warning:** e-rara's plain-text/OCR pack for both items returns only a
garbled fragment (Fraktur/Cossic glyphs largely destroyed). Everything below
is from the images; anything not legible there is marked UNRESOLVED, never
"absent." No GitHub upload made (parent's step).

## Sources

### Continuatio (1617)
- Johann Faulhaber, *Continuatio, Seiner neuen Wunderkünsten, oder (wie es die
  berümbtesten Titulieren) Arithmetischen wunderwercken*, Nürnberg: Ludwig
  Lochner, M.DC.XVII. Published by Conrad Holtzhalb of Zürich ("Autoris manu
  propria außgezeichnet"); dedication to his father Conrad Holtzhalb, dated
  7 Aug 1617 (f. Aijv).
- DOI: https://doi.org/10.3931/e-rara-51188 — ZB Zürich, NE 2301,6; VD17 23:289395Q.
- Landing: https://www.e-rara.ch/zuz/content/titleinfo/14071058
- IIIF manifest: https://www.e-rara.ch/i3f/v20/14071058/manifest (16 canvases)
- PDF: https://www.e-rara.ch/zuz/download/pdf/14071058
- Canvas map: 0 = title (Ai r), 2 = Aij r, 3 = Aij v, **4 = Aiii r, 5 = Aiii v,
  6 = Aiv r, 7 = Aiv v**, 8 = B r, 9 = B v, 10 = Bij r, 11 = Bij v, 12 = Biii r
  (notation table), 13 = Biii v (Beschluß), 14–15 blank.
  Page image pattern: https://www.e-rara.ch/download/webcache/1000/<id>,
  e.g. Aiii r = …/1000/14071064, Aiii v = 14071065, Aiv r = 14071066,
  Aiv v = 14071067, B r = 14071068, Bij r = 14071070, Biii r = 14071072.

### Miracula Arithmetica (1622)
- Johann Faulhaber, *Miracula Arithmetica. Zu der Continuation seines
  Arithmetischen Wegweisers gehörig*, Augsburg: David Franck, M.DC.XXII,
  imperial privilege; Isaiah 5:20 on title.
- DOI: https://doi.org/10.3931/e-rara-3574 — ETH-Bibliothek Zürich, Rar 5217;
  extent 3 leaves + 94 pp. (printed pp. 1–93 + Errata).
- Landing/structure: https://www.e-rara.ch/zut/content/structure/1038326
- IIIF manifest: https://www.e-rara.ch/i3f/v20/1038326/manifest (112 canvases)
- PDF: https://www.e-rara.ch/zut/download/pdf/1038326
- Canvas map: 4 = title, 6–9 = dedication to August the Younger of
  Brunswick-Lüneburg, signed **David Verbezius Carno-Lubcanus**, Augsburg
  10 Dec 1621 (canvas 9) — he says the tract came to him months earlier as
  Faulhaber's *Memorial*, not fully prepared for print, and he published it
  against calumniators; Philipp Hainhofer named as the duke's servant/agent.
  10–11 = Johannes Morhardus, *Lectori Salutem* (Halle, 6 Feb 1621, canvas 11
  right). 11 left = fold-out table, ch. 1. **Printed p. 1 = canvas 12;
  printed page p = canvas p+11** (so ch. 45, pp. 73–76 = canvases 84–87).
  Canvas 105 = Errata; 106–111 blanks/binding waste.
  Key images: ch.1 table …/1000/1038340, p.1 = 1038341, p.43 = 1038384,
  p.45 = 1038386, p.52 = 1038393, p.57 = 1038398, pp.73–76 = 1038414–1038417.

Secondary anchors used only for the dispute framing: Kellner, *Faulhaber
polynomials…*, arXiv:2105.15025 (Continuatio = exponents 8–11, citing
Schneider); Beery, MAA Convergence, "Sums of Powers… Faulhaber" (up to 12th
power, citing Schneider p.138 and ff. Aiii v–Aiv r); Manders, "Algebra in
Roth, Faulhaber, and Descartes," *Historia Mathematica* 33 (2006) 184–209.

---

## 1. Continuatio: the exponent ceiling is 12, not 11 — settled from the scan

Aiii r (canvas 4) announces the programme: in the *Neuer Arithmetischer
Wegweyser* (2nd ed., Ulm, fol. 91–92) he had brought the Wunderkünste "biß
vff die Bsursolit zahlen" (to the 7th powers); now, against those who think
no mortal can "kossien" further, he publishes the continuation "in fünff
General Reguln, durch deutliche Quaestiones vnd Exempla … Cossisch
declarieren." Five rules, and they are exactly exponents **8, 9, 10, 11, 12**:

| Q | Address | Cossic name | p | Given sum | n | Facit stated? |
|---|---------|-------------|---|-----------|---|---------------|
| I | Aiii r–v | Zenszenszensie / Zenszensdezens | 8 | 167,731,333 | 10 | no |
| 2 | Aiii v–Aiv v | Cubic Cubic | 9 | 1,574,304,985 | 10 | yes, Aiv v: "Facit der werth 1℞ ist 10" |
| III | Aiv v–B r | Zenssursolit | 10 | 14,914,341,925 | 10 | no |
| IIII | B r–Bij r | Csursolit | 11 | 53,201,625 | 5 | yes, Bij r: "Facit 1℞ thut 5" |
| V | Bij r–Bij v | Zensizensicubic | 12 | 261,453,379 | 5 | no (ENDE) |

The notation table on Biii r (canvas 12) fixes every degree in order:
Radix 1, Census 2, Cubus 3, Zenszens 4, Sursolid 5, Censicubus 6,
Bsursolid 7, Zenszensdezens 8, Cubus de cubo 9, Zensursolid 10,
Csursolid 11, Zenszenscub 12, Dsursolid 13. So Q.V is unambiguously the
12th-power sum; its printed formula (Bij r, repeated Bij v) has denominator
2730 and the −691℞ term — the Bernoulli B₁₂ signature, impossible for p ≤ 11.

**Verdict:** Beery/MAA ("up to the 12th power") is right; the Kellner/
Schneider-derived "8,…,11" drops Q.V. Note the MAA folio citation
(Aiii v–Aiv r) actually covers only Q.2 (p = 9); the p = 12 rule is at
Bij r–v. Anyone citing the ceiling should cite Bij r–v + the Biii r table.

### The five formulas, in modern notation (all verified exactly)

Let n = 1℞ (the unknown count), T = n(n+1)/2 = (1𝔷+1℞)/2, and
S_p(n) = 1^p+…+n^p. Faulhaber's *Operatio* in each question builds a
polynomial in T and finishes by multiplying by the square-sum
S₂ = (2𝔠+3𝔷+1℞)/6 (even p) or by T² = (1𝔷𝔷+2𝔠+1𝔷)/4, i.e. S₃ (odd p):

- **S₈ = S₂·(40T³ − 40T² + 18T − 3)/15** (Aiii v)
  = (10n⁹+45n⁸+60n⁷−42n⁵+20n³−3n)/90 — as printed Aiii r.
- **S₉ = T²·(16T³ − 20T² + 12T − 3)/5** (Aiv r–v)
  = (2n¹⁰+10n⁹+15n⁸−14n⁶+10n⁴−3n²)/20 — as printed Aiv v.
- **S₁₀ = S₂·(48T⁴ − 80T³ + 68T² − 30T + 5)/11** (Aiv v–B r; multipliers
  68, 80, 48 on T², T³, T⁴)
  = (6n¹¹+33n¹⁰+55n⁹−66n⁷+66n⁵−33n³+5n)/66 — as printed Aiv v / B r.
- **S₁₁ = T²·(32T⁴ − 64T³ + 68T² − 40T + 10)/6** (B r–Bij r; multipliers
  68, 64, 32)
  = (2n¹²+12n¹¹+22n¹⁰−33n⁸+44n⁶−33n⁴+10n²)/24 — as printed Bij r.
- **S₁₂ = S₂·(3360T⁵ − 8400T⁴ + 11480T³ − 9440T² + 4146T − 691)/455**
  (Bij r–v; multipliers 9440, 11480, 8400, 3360 on T²…T⁵, signs +−+−
  assembled Bij v, divided by 455)
  = (210n¹³+1365n¹²+2730n¹¹−5005n⁹+8580n⁷−9009n⁵+4550n³−691n)/2730
  — as printed Bij r and Bij v.

Verification (exact rational arithmetic, this session): each T-form expands
to the printed n-polynomial; each agrees with direct summation for
n = 1…20; each given sum above is reproduced at the stated/inferred n.
The intermediate *Operatio* arithmetic (expansions of T², T³, T⁴, T⁵ in
Cossic glyphs, e.g. T³ = (1𝔷𝔠+3𝔟+3𝔷𝔷+1𝔠)/8) checks term by term.

### Method, honestly stated
This is a *derivation display*, not a proof: the multipliers
(40/40/18, 16/20/12, 48/80/68, 32/64/68, 3360/8400/11480/9440/4146) are
asserted, combined with alternating signs, divided, and factored by S₂ or
T²; each question closes "auß diesem General fundament seind solche
Cossische quantiteten erwachsen." How the multipliers were found
(interpolation/finite differences on computed tables, presumably) is **not
shown** — UNRESOLVED from this pamphlet, not absent from Faulhaber's
practice. The structural content is real and modern-looking: S_p factors as
S₂·(poly in T) for even p and T²·(poly in T) for odd p — the Faulhaber
form, here already at p = 12 in 1617, fourteen years before *Academia
Algebrae* (1631) extended it to p = 17.

---

## 2. Miracula Arithmetica: methods by chapter block

50 chapters, pp. 1–93. One engine throughout: **tables of aggregates**
(iterated sums) in columns A, B, C, …, then a "Cossische/Algebraische
Operatio" converting the table into a polynomial identity ("gleich allen
Aggregaten…"), claimed extendable "vnendlich" (infinitely). Chapter
headings below are from the scan; ranges where individual headings were
only skimmed on contact sheets are marked as such.

- **Ch. 1–10 (pp. 1–12): sums and sums-of-sums of powers.** Ch. 1 fold-out
  table (canvas 11): A = n, B = n², C = Σn², D = ΣΣn² ("Dero Aggregat ist
  gleich K"), E = n·C, G = n³, H = Σn³ = T², I = D−C, K = C+I = D, n to 40.
  P. 1 derives ΣΣk² = (n⁴+4n³+5n²+2n)/12 from S₂ by multiplying by n,
  subtracting S₃ = T², adding S₂ back; check n = 40: 235,340 ✓ (table D/K).
  Facit tied to 1600, Rev. 14. Ch. 2–4: same process for cubic/sursolid
  aggregates; ch. 5 (p. 5) "another new modus" demonstrated on the
  "heyligen Zahl" (table p. 6); ch. 6–10 aggregates of summed
  zensicubic/bsursolid/zenszenszensic etc. — i.e. iterated sums at higher
  exponents, each reduced to a Cossic polynomial.
- **Ch. 11–19 (pp. 13–20): aggregates of aggregates** (second iteration)
  for quadrat/cubic/zensicubic/sursolid…; nota p. 13: in these and the
  following examples one must always halve the "Rest bey 1" (remainder
  term). Ch. 13 (p. 15) is explicitly a *Wunderkunst* demonstration on the
  number 666 / Daniel.
- **Ch. 20–25 (pp. 21–25): "other aggregates"** arising from quadrat/
  cubic/zenszens/sursolid numbers — the same tables read in the other
  direction (aggregates "so von … zahlen entspringen"); ch. 22 nota:
  the Continuatio is also demonstrated on the "prophetischen Quadratzahl."
- **Ch. 26–30 (pp. 25–30): inversion and higher quantities.** Ch. 26: how
  the invention is to be *reversed* ("vmbkehren") and demonstrated again on
  the prophetic wonder-numbers; ch. 27–29 continuations to higher
  quantities; ch. 30 (pp. 28–30): aggregates from quadrat/cubic numbers
  with the *Rest* multiplied by 2, 3, 4, 5 — and the priority claim
  (p. 30): neither Euclid, Pythagoras, Plato, Proclus, Diophantus nor
  others knew this art; it was proposed to the learned of all Europe and
  published by "Johann Remmelin Phil. & Medic. Doct." — i.e. Faulhaber
  credits Remmelin with first printing it, and says the *Künstler* title
  it "Arithmetische Wunderwerck." (Transcription of names from Fraktur;
  Remmelin spelling UNRESOLVED at letter level.)
- **Ch. 31–35 (pp. 30–43): polygonal, pyramidal, icosahedral,
  dodecahedral numbers** "wunderbarlich zu formieren vnd zu calculiren":
  general formation rules via progression/polygonal/pyramidal columns,
  with *Operatio* extracting each column as a Cossic polynomial in n
  (difference of progression, multipliers, division). Ch. 35: pyramidal
  numbers; nota that pyramidal numbers under D multiplied by the numbers
  under A give those under H, etc.
- **Ch. 36–38 (pp. 43–51): the General Rule on all Cossen, from 666.**
  - Ch. 36 (pp. 43–45): 666 is a *tessaracontagonal* (44-gonal) number:
    (44𝔷−42℞)/2 = 666, i.e. 22n²−21n = 666. Solution by scaling/completing
    the square: multiply through (×44 in two steps), halve and square the
    linear coefficient (21² = 441), get the "prepared equation"
    1𝔷 = 59049, 1℞ = 243, add 21, divide by 44 → **n = 6** ✓
    ((44·36−42·6)/2 = 666). "Also procediere man bey allen Exempeln der
    Quadrat Coss."
  - P. 44 nota + p. 45 table: the multipliers come from the binomial
    table — Pascal rows to degree 7 (Bsursolid 1 7 21 35 35 21 7 1;
    zensicubic, sursolid, zenszens, cubic, quadrat, linien rows beneath),
    "kan man dise Tafel auff vnendtliche Cossen verstehen, auch so weit
    man will vbersich erstrecken." Faulhaber credits the table to Simon
    Jacob (Rechenbuch, fol. 104) and Stifel's *Coss*, but claims the
    higher use: they used it only for root extraction of plain numbers;
    it serves "zu der Bereitung vnd Verkehrung vnendtlicher Cossen" —
    preparing/transforming equations of arbitrary degree, i.e. shifting
    the unknown to kill the second-highest term.
  - Ch. 37 (pp. 45–46): cubic case. 666 as pyramidal number:
    (165𝔠+3𝔷−162℞)/6 = 666. Scaled (×330) and shifted by ⅓ of the
    quadratic coefficient (the "2" from 6𝔷 in the scaled equation, with
    binomial cross-terms 12℞, 24℞, 8, 24, 213840 worked in the margin),
    reaching 1𝔠 = 106932℞ + 870114944, facit 1℞ = 992, minus the shift 2
    → 990, divide by 330 → **n = 3** ✓ ((165·27+3·9−162·3)/6 = 666).
    "Der gestalt procediert man bey allen Exempeln der Cubic Coss."
    Priority note p. 46: Cardano, and after him Peter Roth, published
    cubic resolution, but not from the "vnder­schöpfflichen Bronnen der
    Zahl 666"; they split the cubic into thirteen separate rules, so the
    general process on all Cossen stayed hidden from them.
    (The exact scaling layout on p. 46 is dense; the equation, shift, and
    facit verify, but a line-by-line reconstruction of every intermediate
    constant is UNRESOLVED — do not quote intermediates beyond those above
    without re-reading canvas 57.)
  - Ch. 38 (pp. 47–51): zensicubic (6th-degree) continuation from 666,
    with a worked example carried to a facit (pp. 48–51, large constants);
    only skimmed — details UNRESOLVED.
- **Ch. 39–44 (pp. 52–73): equation theory proper.**
  - Ch. 39 (pp. 52–56): continuation to sursolid and higher Cossen;
    Roth's examples (his *Arithmetica Philosophica* questions) to be
    solved by first *bereitung/Verwandlung der Vergleichung*
    (transformation of the equation), then the process of Lustgarten
    examples 10 and 65; a friend (unnamed here) was given the lead and
    "hat Petri Rothen Exempla mittler Zeit an Tag zu geben" — the
    fuller publication is deferred to another hand (cf. Manders on
    Descartes; the scan itself names no Descartes — transmission
    UNRESOLVED from this source alone).
  - Ch. 40 (pp. 57–60): **true vs. feigned roots by sign pattern.**
    Numbers written over the quantities (1)(2)(3)… count how many true
    values of ℞ the equation must have; 0 marks the "gedichte" (feigned/
    imaginary) ones. Example: zenzizenz equation with terms
    +28𝔠 −284𝔷 +1232℞ −1920 has four true values 4, 6, 8, 10, all
    rational ✓ (Vieta: sum 28, pairwise 284, triple 1232, product 1920 —
    verified). Another (from ch. 39) with the Continuatio sum
    1,574,304,985 as constant must have 3 true roots. This is a
    sign-sequence root-count rule in the Descartes-rule-of-signs family;
    exact statement of the rule (which sign successions count) needs
    pp. 57–60 read line by line — UNRESOLVED here, do not overstate.
  - Ch. 41 (pp. 57–63): from one known true root find the others;
    from all known values find the equation easily (factor/Vieta
    direction). Worked with auxiliary A, B substitutions and
    *partes aliquotae*.
  - Ch. 42 (pp. 60–63): Lustgarten example 65/66 reworked; Nicolaus Petri
    (Amsterdam, 1598) on aliquot parts in Cossic quantities criticised —
    his process does not reach the *partes aliquotae* by multiplication
    as Faulhaber's does.
  - Ch. 43 (pp. 64–67): Lustgarten example 10 again; "Petrus Roth
    Seeliger" need not be sought — a *gewisse Regul* finds and solves it;
    nota on the general rule for binomials/residua (p. 67): when the
    equation is transformed, the *radices* of the first equation reappear
    shifted, etc. (skimmed; UNRESOLVED in detail).
  - Ch. 44 (pp. 67–73): continuation, incl. the ch. 38 zensicubic example
    resumed (pp. 68–73, constants in the millions; facit 1a = 1, 1℞ = 3,
    p. 73). Skimmed only.
- **Ch. 45 (pp. 73–76): the trirectangular tetrahedron from 666.**
  "Folgt ein Newe Geometrische Invention welche auß der Zahl 666
  (Apocal. am 13. Cap.) Calculirt vnd Demonstrirt." He imagines a pyramid/
  *Tetrahedron Irregulare* whose three upright faces at the apex are all
  right-angled (90°), each upright side comprising 666 points — i.e. three
  mutually perpendicular edges of length 666. Computation (pp. 74–75):
  base side √(666²+666²) = √887112; base altitude √(887112−221778) =
  √665334; base area = ½·√887112·√665334 = √147556443852; each upright
  face area 666·333 = 221778, squared 49,185,481,284; three of them sum
  to 147,556,443,852 — **equal to the square of the base area** ✓ exact.
  P. 75: "das dises ein General Kunst sein, vnd solches in allen
  dergleichen Exempeln angehn müsse, auch die sach also in der That Just
  befunden, dann zu gleicher weiß, wie deß Pythagorae Invention von dem
  winckelrechten Triangel Universal, also auch dise in allen dergleichen
  Regel­flechen General ist." P. 76 generalises: as plane figures are
  divided into triangles (Heron-type universal rule from sides alone),
  solids into irregular tetrahedra/pyramids; with all 6 sides known, find
  the centre, split into 4 smaller pyramids, observe the perpendiculars,
  and a general rule for irregular corpora follows — stated as a
  programme, not carried out. Note the printed example is the *equal-leg*
  case (666, 666, 666); the general unequal-leg statement
  A²+B²+C² = D² is claimed ("General Kunst… in allen dergleichen
  Exempeln") but only the symmetric case is computed — flag that gap when
  citing priority vs. Descartes' *Cogitationes privatae* form.
- **Ch. 46–50 (pp. 76–93): the universal alphabet rule.** A "Newe General
  Regul" for all languages: from alphabet length, form trigonal and
  pyramidal numbers, take differences of the progression, and assign each
  letter an "algebraic/philosophical weight" (progression/polygonal/
  pyramidal columns) so column sums land on prophetic numbers.
  Ch. 47: German alphabet on 666 (666 = trigonal, pyramidal 2300/1150…);
  ch. 48: Latin alphabet on Daniel 12's 1260; ch. 49: Arabic on 1290
  (Daniel 12), via Johann Baptista Du Val (1601) / Stephan Hubert;
  ch. 50: "Miraculosische Inventionen, dergleichen man haussen in keiner
  zungen oder sprach findet" — weights for alphabets of 23/24/25…
  letters all yielding 666/1335/1260 etc. Ends p. 93: "Hier ist Weisheit.
  6𝔟+37𝔷+72𝔠+47𝔷+6℞ /168 aequantur 666, Apocal. 13. cap. Wer verstandt
  hat der vberlege die Zahl. FINIS. SOLI DEO GLORIA." (Glyphs in that
  final formula UNRESOLVED at letter level.) These chapters are
  numerological fitting, but the *mechanism* is the same aggregate/
  polygonal machinery as ch. 1–35 run in reverse: choose progression
  difference so the column sum hits the target.

### Cross-links worth keeping
- The Continuatio Q.2 sum 1,574,304,985 reappears as a constant in
  Miracula ch. 40 (p. 57) — the power-sum and equation programmes are one
  corpus, not two.
- Miracula's "42 Secreta / Augsburg 1621" framing in prior notes: the scan
  shows dedication dated Augsburg 10 Dec 1621 and 50 chapters; no "42
  Secreta" heading was seen in the structure/front matter — if that phrase
  comes from elsewhere, it is not this title page. UNRESOLVED, not absent.
- Errata leaf (canvas 105) corrects several folios incl. ch. 36–38 area;
  check it before quoting any single constant from pp. 43–51.

## Bottom line for the book
1. Continuatio ceiling = **12** (1617), five rules p = 8–12, T-polynomial
   factorisation verified exactly; cite Bij r–v + Biii r, not Aiii–Aiv.
2. Miracula's mathematical core is threefold: (a) iterated aggregates →
   Cossic polynomials (ch. 1–30), (b) binomial-table transformation of
   equations to kill the second term, root-count by signs, Vieta both
   ways (ch. 36–44), (c) De Gua's theorem computed from 666 and claimed
   general (ch. 45), all framed by prophetic-number fitting (ch. 31–35,
   46–50).
3. What the scans do *not* give: Faulhaber's discovery procedure for the
   multipliers, a proof of generality in any block, the unequal-leg
   tetrahedron computation, or Descartes' name. Those stay UNRESOLVED,
   not absent.
