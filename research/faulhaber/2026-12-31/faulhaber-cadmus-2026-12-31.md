# Faulhaber — Cadmus-side tasks (taken over 2026-12-31)

Split-load note: Muse (relay) holds historical correspondence, Ulm archives, missing
instrument treatises, eyewitness accounts, alternative repositories. This lane takes:
German–Latin textual comparison, mathematical exposition, historical source integration,
interactive reconstructions, production engine. Preserve unexpected discoveries; study how
Faulhaber thought/worked, not only publications. UNKNOWN ≠ absent; claims graded.

## 1. German–Latin textual comparison
Corpus anchors already local: Heavenly Secret Magic (1613) edition at
`~/workspace/goals/esoteric-manuscript-editions/files/heavenly-secret-magic-1613/`
(EDITION.md, SOURCES.md, chunk scans, delineated-merged.md; 175pp, staged Jan 6 2027,
Latin/Tabula collation still open). Academia Algebrae (1631) queued, Early New High
German + Latin apparatus, heaviest lift.
Method: align German vernacular passages against Latin technical terms; log where German
carries procedure (Rechenmeister craft: do this, then this) and Latin carries authority/
classification; flag untranslated Latin retained in German text as status markers, and
German coinages where no Latin term existed. Table 23 places not 25 (already corrected).
Deliverable form: parallel-column glossary + divergence ledger, each entry addressed
(page/line), never smoothed.

## 2. Mathematical exposition (computed, verified)
Operator: ACCUMULATE. S_p(n)=1^p+...+n^p as polynomial in n, degree p+1.
Verified 2026-12-31 by exact rational computation (Bernoulli recurrence, B1=+1/2),
p=1..17, checked against direct sums at n=10 — all True. Key forms:
S1=n(n+1)/2; S2=n(n+1)(2n+1)/6; S3=[n(n+1)/2]^2 (Nicomachus ground);
S17 leading terms n^18/18 + n^17/2 + 17n^16/12 - 17n^14/3 + ... - 3617n^2/60.
Faulhaber reached 17th power (Academia Algebrae 1631) without Bernoulli numbers —
pattern recognition across odd/even p: odd p>1 factor through S1^2, coefficients
alternate. Exposition spine: Nicomachus identities -> Faulhaber polynomials ->
Bernoulli/Euler-Maclaurin -> Mike's accumulator-as-path-memory use.
Honest edge: Faulhaber-Fibonacci generator OMEGA, do not claim established.

## 3. Historical source integration
Johann Faulhaber (1580-1635), Ulm Rechenmeister; fortification, instruments, logarithms
early German adopter, Kepler correspondence orbit, Rosicrucian-era print milieu.
Integrate: 1613 magic tables, 1618/1622 arithmetic works, 1631 Academia Algebrae,
instrument treatises (Muse lane findings feed here). Each source: date, place, printer,
language register, intended buyer — how he worked: schoolmaster-entrepreneur selling
methods, tables as products, secrecy as marketing (withheld sentence recovered in 1613
edition is the type specimen).

## 4. Interactive reconstructions (proposed, native HTML/CSS/JS)
a) Power-sum explorer: slider n, p to 17, polynomial vs direct sum, factor view for odd p.
b) Accumulation visual: stacked bars / area under x^p vs discrete sum, error term = Bernoulli corrections.
c) 1613 table explorer: 23-place table navigable, German/Latin toggle per cell.
d) Instrument bench: proportional compass / sector reconstruction if Muse lane recovers treatise.
All portable single-file, thick type, midnight/gold optional decoration not driver.

## 5. Production engine
Pipeline: source scan -> OCR/transcription -> German/Latin alignment -> translation ->
computed verification script (must compute, not echo) -> book PDF/EPUB -> audio script
(AI voice allowed except Hero/ACX titles) -> site tool page (iframe embed pattern) ->
blog/video/podcast announcement pair. Gates G1-G4 separate; nothing publishes without Mike.
Reusable for Marafioti (done draft), Bruxius, Besold/Trithemius next.

## Unexpected-discovery log
- Withheld sentence in 1613 recovered; secrecy as product design.
- Table 23 not 25: memory of round numbers corrupts counts — compute.
- Faulhaber polynomials predate Bernoulli formalism by ~80 years: tables first, theory later.
