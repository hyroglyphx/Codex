# Ancient language chains

Read each row as a comparison route. An arrow in the evidence column gives the direction of translation. The [machine-readable records](../data/calibration/ancient-language-chains-v0.1.yaml) include the reverse lookups, sources and limits.

| Route | Evidence | What survives |
|---|---|---|
| Aramaic — Hebrew — Greek — Latin | Genesis 1:3 in Onkelos, Hebrew, Septuagint and Old Latin | One command across four traditions |
| Sumerian — Akkadian — Aramaic — Hebrew — Greek — Arabic | [A](https://oracc.museum.upenn.edu/tcma/signs/logograms/index.html), [KAI 309](../data/calibration/tell-fekheriye-first-alignment.yaml), [Genesis 31:47](https://www.sefaria.org/Genesis.31.47), Genesis 1:3, Ḥarrān | Each step has a separate anchor. Stop at each change of text. |
| Egyptian — Greek — Latin | [Rosetta](../data/calibration/rosetta-memphis-first-alignment.yaml) and Latin → Greek at Ancyra | Greek supplies two separate comparisons. There is no Latin Rosetta text in this chain. |
| Aramaic — Greek — Arabic | [Kandahar](../data/calibration/aramaic-crossings-v0.1.yaml) and Ḥarrān | Greek links two monuments centuries apart. |

## One command across four traditions

| Text | Command in normalized spelling | Light |
|---|---|---|
| [Hebrew](https://tanakh.info/gn1-3) | יהי אור | אור |
| [Aramaic Onkelos](https://www.sefaria.org/Onkelos_Genesis.1.3) | יהי נהורא | נהורא |
| [Greek Septuagint](https://tanakh.info/gn1-3) | Γενηθήτω φῶς | φῶς |
| [Old Latin](https://tanakh.info/gn1-3) | Fiat lux | lux |

The Hebrew tradition branches into Aramaic and Greek. The [Old Latin tradition](https://itseeweb.cal.bham.ac.uk/vetuslatina/) follows Greek. Reading back through Onkelos reverses the first comparison. It does not make Aramaic the source of the Septuagint.

Mask the noun in the command. Find its repetition in the outcome clause, then check the proposed meaning against the other versions. Repetition identifies a candidate. The parallel passages supply the gloss.

## Independent checks

- [Ancyra, Res Gestae 1.1](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Augustus/Res_Gestae/1%2A.html) gives a translation in the other direction. Latin *annos undeviginti natus* and Greek *ἐτῶν δεκαεννέα ὢν* identify Augustus at nineteen. The numeral is expressed as one short of twenty versus ten plus nine.
- [Ḥarrān, 568 CE](https://www.islamic-awareness.org/history/islam/inscriptions/harran) gives the builder, his father, the building and the year in Greek and Arabic. Predict these four fields. Leave the Greek writer's commemoration and the Arabic Khaybar reference unmatched.
- [Genesis 31:47–48](https://www.sefaria.org/Genesis.31.47) gives Laban and Jacob different names for the same witness heap. This is a literary gloss. It cannot establish how freely their communities conversed.
- [2 Kings 18:26–28](https://www.sefaria.org/II_Kings.18.26) singles out officials who say they understand Aramaic. Keep speaker, audience and direction separate. The passage supplies no reciprocal comprehension test.
