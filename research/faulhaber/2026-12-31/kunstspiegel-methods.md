# Faulhaber, *Newer Mathematischer Kunstspiegel* (Ulm, 1612) — mathematical methods extracted

Source scan: Internet Archive `newermathematisc00faul` (Thomas Fisher, Toronto), OCR read in full 2026-12-31; DWD record 705738. Addresses are printed page numbers (front matter unpaginated). OCR is rough Fraktur: readings below are CONTENT-VERIFIED where sense/numbers cohere, flagged where not. Nothing invented; uncertain readings marked.

## Structure (title page)
Three pieces: (1) register of properties of numbers of Daniel and Revelation; (2) newly invented use of Daniel Specklin's instrument for height/depth/width/breadth and planimetric ground-laying; (3) short report on a six-pointed proportional compass. Dedication to Conrad, Leo, Hans Ulrich and Hans Kraft, dated Ulm, last day of December 1611.

## 1. Nested polygonal radix chains (title verso)
Method: a scriptural number is shown polygonal/pronic with a *radix*; that radix is itself polygonal/pronic with a smaller radix; iterate down to 2. Computed verification, P(s,n)=(s−2)n(n−1)/2+n, pronic(n)=n(n+1):
- Dan 8: 2300 = P14(20); 20 = pronic(4); 4 = P4(2); 2 = pronic(1). ✓
- Dan 12: 1335 = P5(30); 30 = pronic(5); 5 = P5(2); 2 = pronic(1). ✓ (OCR polygon name garbled; pentagonal computed, not read.)
- Rev 13: 666 = P3(36); 36 = P4(6); 6 = pronic(2). ✓
- Rev 11–12: 1260 = pronic(35); 35 = P5(5); 5 = P5(2); 2 = pronic(1). ✓
- Dan 12: 1290 "polygonal, radix &c." — no (s,n) with 3≤s≤29 gives 1290, and 1290 is not pronic. UNRESOLVED: either OCR numeral or a different polygonal convention. Do not cite as verified.
This is the seed of the later power-sum programme: figurate generation read backwards from a given total to its radix, then recursively.

## 2. Testimonial methods claimed (front matter, extracts Num. 1–9)
- Resolving the Coss (algebra), held impossible by learned men (Num. 1).
- Single-station perspective: all buildings/cities/camps/landscapes laid in ground plan and drawn perspectivally in true diminished proportion from one station (Num. 4).
- Two-station ground-laying without magnet, learned by inspection alone (Num. 4); magnet's defects in mining deferred to his other tract, fol. 24–25 (p.11).
- Night artillery without magnet: withheld as secret (preface).
- Preface: 1604 polygonal-cubic inventions published; 1608 Nürnberg print praises surdic questions; secret points reserved for oral demonstration.

## 3. Specklin's instrument, quoted (pp.5–8)
Construction: turned wooden disc (nut/pear), exact cross-lines, compass sunk flush 1 Zoll from rim on meridian line, brass plate with circular compass window, OR/M/OCC/S letters, double brass ruler pivoted at centre, inner ruler through diameter, outer ruler parallel offset, projecting ½ Zoll beyond disc.
Specklin's planimetric method (pp.6–8): 10-Schuh measuring rod against wall at a corner/gate; outer ruler against rod, rotate disc until compass settles; scribe sharp line both sides of inner ruler on paper ring, number it; measure wall length in Schuh, tabulate; repeat at every corner/tower/bridge until closure. Transfer: glue rings with all lines concurrent at centre; bend bevel (Schrägmaß) between successive numbered lines, lay off scaled Schuh lengths successively around; then add wall thickness, gates, bridges, water, ditch widths. Method = angular traverse recorded graphically on the ring, lengths by rod, reconstruction by successive angle transfer at reduced scale.

## 4. Faulhaber's new use (pp.9–12)
Modification: two sights on inner ruler aligned to centre; true cross-lines on paper ring; instrument screwed to staff with one cross-line vertical, other horizontal.
- Height (pp.9–10): sight tower tip; mark where ruler cuts ring front and back; measure station-to-perpendicular distance; at home lay that distance at reduced scale on horizon line from centre, erect perpendicular, extend the scribed line to intersect it — intersection is the tip; read height on reduced scale, add eye height above ground. Similar triangles, done graphically.
- Depth/well: invert the triangle.
- Width/breadth: planimetry itself.
- Two-station ground-laying (pp.10–11): level instrument, magnet on meridian; rotate rulers to sight second station, scribe and mark; sight every target fore and aft, scribe numbered/lettered; move to second station, re-orient by magnet, back-sight first station on first scribe, sight all targets again. Separate ring per station if confusion feared. At home glue rings with centres separated by true measured baseline at reduced scale; extend all scribed lines to intersection — intersections are the ground points; prick through to clean paper, join lines. This is intersection triangulation with bearings stored as physical scribes, no degree graduation — Faulhaber notes the certainty difference from degree-divided instruments and points to Speckle and Tycho's *Astronomiae Instauratae Mechanica* for a perpendicular second disc (pp.11–12).
- Sundial aside (p.12): concave (Münster/Scultetus) newly used for dials on regulated/irregular bodies and any wall orientation, via movable instrument rods; treatise sent to Nürnberg, not printed here.

## 5. Six-pointed proportional compass (pp.13–14)
Transfer of figures (e.g. city ground plan ABCDEFG… on a wall to paper on a table): lower three feet numbered 1,2,3 set in A,B,C; lift unshifted, prick ABC on paper. Then foot1→B, foot2→C, foot3 advances to D; prick again. Foot1→C, foot2→D, foot3→E; continue around until foot3 has visited every point. Method = rigid-triangle stepping: each new point fixed by two already-transferred points, congruence preserved mechanically, no measurement.
Scaling: pre-divide the compass for half/third/quarter/fifth size and use the other three points likewise — similarity by preset ratio.
Extensions (p.14): round proportional instrument (clockmakers' divisions), broad proportional compass in his tract fol.30, half-round disc inside a pointed compass for gunnery proportions.

## 6. Cipher of the compass's source (pp.15–16)
Who communicated the six-pointed compass is hidden "through concealed speech": Latin alphabet numbered by natural order of hendecagonal numbers, A=1 … Z=2300. Verified: P11(23)=2300 for the 23-letter alphabet; sequence 1,11,30,58,95,141,196,260,333,415,506,606,715,833,960,1096,1241,1395,1558,1730,1911,2101,2300. ✓
Then a cubic-cossic equation (Question 10 of his *Arithmetischer Cubiccossischer Lustgarten*, where 2300 stands) is reduced by adding, subtracting, extracting until only zens:cub: equals some cub: minus some num:; letter values of the person's Christian name and surname are then derived by stated multiplications/additions/subtractions from the equation's coefficients and the radix of Lustgarten example 159, with eneagonal neighbours giving further letters. OCR of the coefficient values is unreliable — the algebraic recipe structure is CONTENT-VERIFIED, the exact numerals and hence the name are UNRESOLVED pending page-image collation. Do not guess the name.

## 7. Close (pp.17–18)
Wolfgang Büttner on a cubic-cossic equation; letters from learned foreign preachers on polygonal numbers; extract of a pastor's letter dated St Nicholas' day 1608: polygonal art learned from no book, special grace of God, in ministry and marriage since '12 [OCR year uncertain], cannot leave it till the grave. Acrostic poem against despisers; FINIS, Soli Deo Gloria.

## Assessment
One pamphlet, four methods: recursive figurate radix extraction; graphical angular traverse; similar-triangle heighting and two-station intersection without graduation; rigid-triangle figure transfer with preset similarity. Number, instrument, and secrecy are one programme already in 1612.
