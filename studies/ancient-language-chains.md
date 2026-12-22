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

## Ugarit · King and lord

[Four entries with damage marks and sources](../data/calibration/ugarit-king-lord-v0.1.yaml) extend E022 and RN13. The question is whether two Ugaritic spellings recur when the surrounding sign entries change.

| Meaning | [RS 20.149 group](https://cdli.earth/artifacts/332946), reverse i | [RS 20.123+](https://oracc.museum.upenn.edu/dcclt/P332950.140), obverse ii | [Ugaritic lemma](https://oracc.museum.upenn.edu/dcclt/cbd/uga/onebigfile.html) |
|---|---|---|---|
| King | 13′ ma-al-ku | 35′ ma-al-ku | mlk |
| Lord | 14′ ba-a-lu-ma | 33′ ba-a-lu-ma | bʿl |

Among these four selected entries, pairing by relative position gives zero matching spellings out of two. Pairing by the published gloss gives two. This is a descriptive check within one scribal tradition. The paired entries occupy different sign contexts, and 34′ lies between the two selected entries on the second tablet.

The first record preserves damaged Akkadian *šarru* and partly restored *bēlu*. The second lacks both Akkadian readings here. All four initial sign entries are editorial restorations. Both Ugaritic forms survive without restoration marks. Compare the column that survives before trying to supply a missing neighbor.

An [Akkadian synonym list](https://oracc.museum.upenn.edu/dcclt/Q000311) also puts *ma-al-ku* beside *šarru* in its first entry. A loose fragment with *ma-al-ku* alone would leave the language open.

The Hebrew comparisons test how far meaning travels. [Deuteronomy 17:14–15](https://www.sefaria.org/Deuteronomy.17.14-15) uses מלך for a king. In [Exodus 21:28](https://www.sefaria.org/Exodus.21.28-29), בעל identifies the owner of an ox. The second comparison suggests a question for new texts. What person, place or object, if any, is governed or possessed?

## From Ugarit to the Coptic Psalter

[Five witnesses and edition-specific references](../data/calibration/psalm-145-kingdom-v0.1.yaml) follow the phrase “your kingdom.” The [Baal Cycle comparison](https://intertextual.bible/read/psalm-145.13/ktu-1.2-iv.10) supplies a poetic parallel. The same-passage comparison starts in the psalm.

| Edition | Verse | Your kingdom |
|---|---|---|
| [Hebrew](https://www.mechon-mamre.org/p/pt/pt26e5.htm) | 145:13 | מלכותך |
| [Syriac](https://syriacorthodox.church/bible/psalms/145/) | 145:12 | ܡܠܟܘܬܟ |
| [Greek](https://bible.wrootpress.com/lxx/ps/144) | 144:13 | ἡ βασιλεία σου |
| [Latin](https://scriptura.fsspx.org/en/vulgata/ps/144) | 144:13 | regnum tuum |
| [Coptic, p. 305](https://www.saintjohnthebaptistcoptic.com/wp-content/uploads/2019/05/Rites_Book_Psalms.pdf#page=305) | 144:13 | ⲧⲉⲕⲙⲉⲧⲟⲩⲣⲟ |

Greek opens the route to Coptic. Follow the possessor across the line. Hebrew and Syriac attach it at the end, Greek and Latin place it in a following word, and Coptic puts ⲧⲉⲕ- before [ⲙⲉⲧⲟⲩⲣⲟ](https://coptic-dictionary.org/entry/C3141). To recover the line when numbering shifts, look for the pairing of kingdom with all ages and dominion with successive generations.

The Egyptian connection has two separate histories. Greek and Egyptian share the Rosetta decree (E028). Greek and Coptic share the psalm (E319). The historical relationship between Egyptian and Coptic (E046) cannot supply an earlier Egyptian translation of the psalm.

## From Coptic back to the Great House

[Evidence and source locations](../data/calibration/egyptian-king-kingship-v0.1.yaml) connect the Rosetta decree to the Psalter through two different questions. Where did the Coptic word for king come from? How did each text express the authority of a king?

The Egyptian expression *pr-ꜥꜣ*, Great House, came to designate the ruler through the [royal estate](https://www.metmuseum.org/essays/kings-and-queens-of-egypt). Demotic could then place another *pr* before the title. The [resulting compound](https://thesaurus-linguae-aegyptiae.de/lemma/d2028), *pr-pr-ꜥꜣ*, designates the king’s palace. The whole title now occupies the possessor position.

| Witness | Ruler | Authority |
|---|---|---|
| [Rosetta HDG 13](https://ugarit.ialigner.com/text.php?id=25697), Demotic | Pr-ꜥꜣ | tꜣi=f iꜣw.t (n) Pr-ꜥꜣ, his office as Pharaoh |
| Same passage, Greek | βασιλεύς | βασιλεία, here his dominion |
| [Coptic Psalm 144](https://www.saintjohnthebaptistcoptic.com/wp-content/uploads/2019/05/Rites_Book_Psalms.pdf#page=304), vv. 1 and 13 | ⲡⲁ-ⲟⲩⲣⲟ, my king | ⲧⲉⲕ-ⲙⲉⲧ-ⲟⲩⲣⲟ, your kingdom |

Hyphens show analysis. The psalm switches possessor as well as noun. Remove the possessives before comparing ⲟⲩⲣⲟ and ⲙⲉⲧⲟⲩⲣⲟ. The Sahidic pair is ⲣⲣⲟ and ⲙⲛⲧⲣⲣⲟ.

Two checks prevent overextension. In [HDG 36](https://ugarit.ialigner.com/text.php?id=25720) the hieroglyphic title *nsw-bjtj* stands alongside Demotic *Pr-ꜥꜣ* for the same king. In a [text about Horus](https://thesaurus-linguae-aegyptiae.de/sentence/token/ICIBdWALMhTZF0kBnyB5ky5NELM), *nsw.yt* denotes the kingship of Shu that Horus continues. The latter is evidence for an office that outlasts its holder. Its function invites comparison with *malkhut*, while its word history remains separate.

## The house that enters and the house you enter

[Five-language evidence table](../data/calibration/house-palace-v0.1.yaml) · [Ugarit title comparison](../data/calibration/ugarit-king-lord-v0.1.yaml)

Two routes meet in Northwest Semitic poetry.

| Route | Evidence | Limit |
|---|---|---|
| House | [RS 20.123+, obverse i 6′](https://oracc.museum.upenn.edu/dcclt/P332950) pairs damaged Sumerian É with Akkadian *bi-tum*. Akkadian *bītu*, Ugaritic *bt* and Hebrew *bayit* are related Semitic words. | The last two cells are lost. [KTU 3.2:5](https://oracc.museum.upenn.edu/aemw/ugarit/P520902) supplies *bt* separately in a property grant. |
| Palace | [Sumerian É.GAL](https://oracc.museum.upenn.edu/saao/aebp/downloads/finkel_reade_za86_1996.pdf#page=16), literally Great House, passed into Akkadian as *ēkallu*. Ugaritic *hkl* and Hebrew *hēkāl* belong to the western loan tradition. | The order of the western attestations does not establish a direct Ugaritic-to-Hebrew transfer. |
| Egyptian comparison | Egyptian *pr-ꜥꜣ* also means Great House. The title came to designate the ruler. [Demotic pr-pr-ꜥꜣ](https://thesaurus-linguae-aegyptiae.de/lemma/d2028) names the ruler’s palace. | This parallel in word formation supplies no proof of contact by itself. |

In [KTU 1.4 VI 36–38](https://www.academia.edu/98294099/The_Ugaritic_Baal_Cycle), silver and gold accompany the paired descriptions of Baal’s house and palace. In [Psalm 5:8](https://www.sefaria.org/Psalms.5.8), the speaker enters the divine house and bows toward the holy sanctuary. The comparison concerns paired vocabulary. Neither passage serves as a translation of the other.

### A test with the spelling held constant

In [Genesis 7:1](https://www.sefaria.org/Genesis.7.1), Noah and ביתך enter the ark. In Psalm 5:8 the speaker enters ביתך. The first occupies the role of a participant, the second a destination. This distinguishes household from sanctuary even before consulting the gloss.

[2 Samuel 7](https://www.sefaria.org/II_Samuel.7) changes the builder and beneficiary. David lives in a cedar residence (v. 2). God promises a house to David through his offspring (vv. 11–12). The offspring builds a house for the divine name (v. 13). Track the giver, beneficiary and succession clause to recover the change from residence to dynasty to temple.

## The seat and the office

[Seven source records and a translation test](../data/calibration/seat-throne-v0.1.yaml) connect the house of David with kingship. Start with [2 Samuel 7:16](https://www.sefaria.org/II_Samuel.7.16). A single promise names the house, the kingdom and the throne. The [Greek edition](https://www.thekoinebible.com/text/rahlfs/2-samuel/07.html) keeps all three in order but shifts the possessor from “your” to “his.” Hebrew *mamlakhah* here and *malkhut* in Psalm 145 both correspond to Greek *basileia*. A reverse lookup therefore needs the passage.

### Hold the noun constant

| Setting | Hebrew | Greek | What the surrounding words establish |
|---|---|---|---|
| [Elisha’s room](https://www.sefaria.org/II_Kings.4.10) | כסא | [δίφρον](https://www.thekoinebible.com/text/rahlfs/2-kings/04.html) | The seat belongs with a bed, table and lamp. |
| [Solomon’s court](https://www.sefaria.org/I_Kings.2.19) | כסאו and כסא | [θρόνου and θρόνος](https://www.thekoinebible.com/text/rahlfs/1-kings/02.html) | A second throne is placed for the king’s mother. Her position at his right matters even though the nouns match. |
| [David’s dynasty](https://www.sefaria.org/II_Samuel.7.16) | כסאך | θρόνος | The promise extends beyond the lifetime of the occupant. |

### Compare the actions

- [Emar](https://oracc.museum.upenn.edu/dcclt/signlists/cbd/sux/N.html) pairs Sumerian *gu-za* with an Akkadian form of *kussû* in an assembly context. [An Assyrian royal inscription](https://oracc.museum.upenn.edu/riao/Q004621) places GIŠ.GU.ZA at the start of a reign. The [borrowing direction remains disputed](https://sahd-online.com/words/kisse2/).
- In [KTU 1.2 IV 11–13](https://www.sbl-site.org/wp-content/uploads/2024/11/StarbuckOracles.pdf#page=166), Yam is to be driven from his throne. The command makes loss of rule visible as removal from a seat.
- In [Daniel 7:9–14](https://www.sefaria.org/Daniel.7.9-14), the Ancient of Days sits. A figure who approaches him receives dominion. [Theodotion’s Greek](https://thekoinebible.com/text/rahlfs/daniel-theodotion/07.html) preserves the shift from thrones to kingship.

For each new passage record who sits, who places or removes the seat, who grants authority, who receives it, and how long it lasts. Leave roles open when the text does.

## Crown and kingship

[Source records and grammar test](../data/calibration/crown-kingship-v0.1.yaml) · [Throne comparison](../data/calibration/seat-throne-v0.1.yaml)

### One spelling, two readings on the Rosetta Stone

| Passage | Greek | Grammatical clue | Egyptian check |
|---|---|---|---|
| [HDG 40](https://ugarit.ialigner.com/text.php?id=25724) | χρυσᾶς βασιλείας δέκα | Accusative plural. Ten golden objects go on the shrine. | Demotic *sḥn*, crowns |
| Same section | βασιλεία Ψχέντ | A named crown occupies the middle. | Hieroglyphic *sḫm.tj*, Demotic *pꜣ sḫnt*, the Double Crown |
| [HDG 41](https://ugarit.ialigner.com/text.php?id=25725) | τῆς βασιλείας | Genitive singular. The wearer assumes kingship at Memphis. | Hieroglyphic *jꜣw.t=f wr.t*, his supreme office |

Mask the Egyptian column. In the first and last rows the written word βασιλείας is identical. Number, agreement and the governing action distinguish an object that can be counted from an office that can be assumed. Unmask Egyptian to check each prediction. The difference matters when tracing βασιλεία back from [Psalm 145](../data/calibration/psalm-145-kingdom-v0.1.yaml).

### A Hebrew phrase and its later uses

[Esther 2:17](https://www.sefaria.org/Esther.2.17) places *keter malkhut*, a royal crown, on Esther’s head. [Greek Esther](https://www.thekoinebible.com/text/rahlfs/esther-greek/02.html) uses *diadēma*. In [Esther 8:15](https://www.sefaria.org/Esther.8.15) the gold *ʿaṭarah* corresponds to [Greek *stephanos*](https://thekoinebible.com/text/rahlfs/esther-greek/08.html). The second scene contains *diadēma* too, for a separate linen item. Align the materials before assigning the nouns.

[Pirkei Avot 4:13](https://www.sefaria.org/Pirkei_Avot.4.13) compares the crown of kingship with those of Torah and priesthood, ranking a good name above them. [Solomon ibn Gabirol](https://www.posenlibrary.com/entry/kingly-crown-praise-god) uses *Keter Malkhut* as a devotional title. In the [sefirotic sequence](https://www.sefaria.org/topics/Nefesh) the words name the first and last positions. These are distinct uses. Their chronology alone cannot establish a line of transmission.

For a separate lexical parallel, [an ORACC entry](https://oracc.museum.upenn.edu/epsd2/sux/o0037222) pairs Sumerian *saŋ ⸢aga⸣* with Akkadian *a-gu-u₂*. The damaged sign and the surrounding expression belong in the record.

## Rod, staff and tribe

[Hebrew and Greek comparisons with source locations](../data/calibration/rod-staff-v0.1.yaml)

### What does the object establish?

In [Genesis 37:32–33](https://www.mechon-mamre.org/p/pt/pt0137.htm) Jacob recognizes Joseph’s coat and infers a violent death. In [Genesis 38:18, 25–26](https://www.mechon-mamre.org/p/pt/pt0138.htm) Tamar produces Judah’s seal, cord and staff. Judah recognizes them and acknowledges his failure to give her to Shelah. Both requests use הכר נא, “please identify.” Greek preserves ἐπίγνωθι in [chapter 37](https://thekoinebible.com/text/rahlfs/genesis/37.html) and [chapter 38](https://thekoinebible.com/text/rahlfs/genesis/38.html). Separate the object’s owner from any claim about what happened to that person.

In [Numbers 17](https://www.mechon-mamre.org/p/pt/pt0417.htm) each staff links a named leader to an ancestral house. The name identifies the representative. Flowering marks the selection. Keeping the rod preserves the sign. Compare [Numbers 1:4](https://www.mechon-mamre.org/p/pt/pt0401.htm), where *maṭṭeh* denotes the tribe itself.

### Which word survives translation?

[Psalm 23:4](https://www.mechon-mamre.org/p/pt/pt2623.htm) pairs *šēveṭ* with *mišʿenet*. [Psalm 45:7](https://www.mechon-mamre.org/p/pt/pt2645.htm) pairs the throne with *šēveṭ* qualified by equity. The same Greek noun *rhabdos* occurs in both. The setting changes what the reader pictures.

In [Genesis 49](https://www.mechon-mamre.org/p/pt/pt0149.htm), follow Judah (v. 10), Dan (v. 16) and the twelve (v. 28). The [Greek](https://thekoinebible.com/text/rahlfs/genesis/49.html) moves from ruler to tribe to sons of Jacob. Try both readings of *šēveṭ* in [Ezekiel 19:11](https://www.mechon-mamre.org/p/pt/pt1219.htm) before opening the [Greek](https://thekoinebible.com/text/rahlfs/ezekiel/19.html). Its “tribe of leaders” preserves a different interpretation from the Hebrew edition’s “sceptres for them that bore rule.” The surviving texts alone do not settle why.

[Assyrian investiture](https://oracc.museum.upenn.edu/riao/Q004610) puts regalia into a ruler’s hands. [Esther 5:2](https://www.mechon-mamre.org/p/pt/pt3305.htm) describes contact with the king’s scepter while he retains it. [Greek Esther](https://thekoinebible.com/text/rahlfs/esther-greek/05.html) changes who initiates contact. Track the holder, recipient, action and consequence separately.

## Whose seal, whose act?

[Evidence for seals and authority](../data/calibration/seal-authority-v0.1.yaml) extends the [staff and pledge comparison](../data/calibration/rod-staff-v0.1.yaml). Record the tool, the impression, the authority named, the hand that used it and the permission given. A record may establish only some of these.

### Read the house grant twice

[KTU 3.2](https://oracc.museum.upenn.edu/aemw/ugarit/P520902) names ʿAmmiṯtamru in the grant and Yaqaru in the cylinder seal legend. [Ignacio Márquez Rowe](https://www.ub.edu/ipoa/wp-content/uploads/2021/08/20132AuOrMarquez.pdf#page=4) documents the dynastic seal or its replica across seven reigns. Reading the legend alone would assign the property grant to the wrong king. The person who rolled the cylinder remains unknown.

### Compare actions

| Witness | Question answered |
|---|---|
| [Tamar’s pledge](https://www.mechon-mamre.org/p/pt/pt0138.htm) | Whose belongings does Judah recognize? |
| [Jezebel’s letters](https://www.mechon-mamre.org/p/pt/pt09a21.htm) and [Esther’s decree](https://www.mechon-mamre.org/p/pt/pt3308.htm) | Both involve another person using the royal seal. Where does the king explicitly authorize that use? |
| [Kanesh loan case](https://www.metmuseum.org/art/collection/search/328900) and [Jeremiah’s deed](https://www.mechon-mamre.org/p/pt/pt1132.htm) | What can someone consult without opening the protected record? The case repeats the text externally. Jeremiah distinguishes sealed and open records. |
| [Egyptian sealing](https://www.metmuseum.org/art/collection/search/546814) | How much can an impression reveal about a missing tool? The museum identifies a probable scarab. |
| [Jeremiah 22:24](https://www.mechon-mamre.org/p/pt/pt1122.htm) and [Haggai 2:23](https://www.mechon-mamre.org/p/pt/pt2202.htm) | What happens when a ruler is himself the signet? Removal and selection reverse the force of the same image. |

### When should the words circulate?

[Daniel 12:4](https://thekoinebible.com/text/rahlfs/daniel-theodotion/12.html) commands sealing until the end. [Revelation 5](https://www.newadvent.org/bible/rev005.htm) asks who is worthy to open the scroll. [Revelation 22:10](https://www.newadvent.org/bible/rev022.htm) forbids sealing the prophecy because the time is near. Distinguish the stated time, the authorized reader and the particular text at issue.


## Who may put whose name where?

[Name comparisons and source texts](../data/calibration/name-authority-v0.1.yaml)

The sharpest distinction at [Tell Fekheriye](https://carlylcrouch.net/wp-content/uploads/2025/12/hutton_crouch_hebai_vol7_no2_201-252.pdf) is one of possession. Read A:18c–19c twice, following “my name” and then “his name.” The donor expects a later hand to renew the statue and put the donor’s name on it. When the later hand substitutes its own name, the donor calls on Hadad to oppose the offender. A new inscription can preserve an old claim.

| Case | Whose name? | What settles the question? |
|---|---|---|
| Ugarit, KTU 3.2 | Yaqaru on the seal, ʿAmmiṯtamru in the grant | The grant identifies the acting king. The impression alone cannot tell us who rolled the seal. |
| Esther 8:8 | The king’s name in a document others write | The king expressly delegates writing and sealing. Greek “my” and Hebrew “the king’s” identify the same speaker. |
| Numbers 17:17–25 | Aaron on Levi’s staff | Before flowering, each name identifies a candidate. After flowering, the preserved staff records the choice. |
| Rosetta decree, HDG36 | A title for the royal image | The decree prescribes what the image will be called. Greek carries the naming in a verb. |

### When the name moves onto people

In Numbers 6 the priests place the divine name on Israel. Align the words before looking up the verse number. The Hebrew clause follows the blessing at 6:27 and the linked Greek text places it before the blessing at 6:23. Neither specifies a forehead. Revelation 7 and 14 supply an internal comparison where the location and the number of people recur. Only the latter passage identifies the written names.

A useful next question comes from [1 Kings 8:29](https://www.mechon-mamre.org/p/pt/pt09a08.htm). If the name is at the house, where is the prayer heard? Track the location of the name, the direction of prayer and the place of hearing separately in verses 27–30.


## Whose voice does the king hear?

[Hannah’s explanation](https://www.mechon-mamre.org/p/pt/pt08a01.htm) in 1 Samuel 1:20 turns on שאל, “ask.” Keep that wordplay separate from [the proposed derivation of Samuel from šēm and El](https://classic.net.bible.org/passage.php?passage=1Sa+1%3A20). The following comparison holds whichever etymology one adopts.

| Passage | Listener | What the listener does |
|---|---|---|
| [1 Samuel 8:9, 22](https://www.mechon-mamre.org/p/pt/pt08a08.htm) | Samuel | Twice God tells him שמע בקולם, “heed their voice.” He must warn the people and grant them a king. |
| [15:1, 13–14](https://www.mechon-mamre.org/p/pt/pt08a15.htm) | Saul, then Samuel | Samuel recalls Saul’s anointing and tells him to heed God’s voice. Saul claims compliance. Samuel hears the livestock that should have been destroyed. |
| [15:19–24, 28](https://www.mechon-mamre.org/p/pt/pt08a15.htm) | Saul | Saul first claims he heeded God. Then he admits ואשמע בקולם, “I heeded their voice,” out of fear of the people. Samuel announces the transfer of the kingdom. |
| [16:12–13](https://www.mechon-mamre.org/p/pt/pt08a16.htm) | Samuel | On receiving the command, Samuel anoints David. |

The phrase that authorizes Samuel to grant kingship returns in Saul’s account of losing it. Between the two uses, the animals give the reader something audible to test Saul’s claim against. Hebrew קול can designate both a speaking voice and an animal sound. The issue is whose instruction governs each act.

### Check against the two languages at Ugarit

The [Ugaritic glossary](https://oracc.museum.upenn.edu/aemw/ugarit/cbd/uga/SH.html) lists five instances of šmʿ under “hear.” The [Akkadian glossary for Ugarit](https://oracc.museum.upenn.edu/aemw/ugarit/cbd/akk-x-mbperi/x000003230.html) distinguishes hearing from obeying under šemû, assigning five of 36 occurrences to obedience. These are corpus-specific lexical comparisons. Neither entry establishes a shared coronation formula. For each new passage record the speaker, listener, audible evidence and resulting action separately.


## From the ear to the heart

What faculty does Solomon ask for? Follow the verbs that accompany the noun. In 1 Kings 3:9 the king needs to hear a case, distinguish good from evil and judge his people.

| Witness | Expression | What the wording brings out |
|---|---|---|
| [Hebrew 1 Kings 3:9](https://www.mechon-mamre.org/p/pt/pt09a03.htm) | לב שמע, lēḇ šōmēaʿ | A heart listening. The participle continues Samuel’s verb שמע. |
| [Greek 3 Kingdoms 3:9](https://www.die-bibel.de/en/bible/LXX/1KI.3) | καρδίαν ἀκούειν | A heart to hear. The next infinitive adds judging or distinguishing. |
| [Latin 1 Kings 3:9](https://www.die-bibel.de/en/bible/VUL/1KI.3) | cor docile | A teachable heart. The next clauses retain judging and discerning. |

The case of the two women in verses 16–28 tests this request. Both make claims the king cannot verify by hearing them repeated. His proposed division of the child elicits a response that distinguishes the claimants.

### Greek καρδία connects two source languages

[Aramaic Daniel 2:30](https://www.mechon-mamre.org/p/pt/pt3402.htm) has רעיוני לבבך, the thoughts of your heart. [Theodotion’s Greek](https://thekoinebible.com/text/rahlfs/daniel-theodotion/02.html) has διαλογισμοὺς τῆς καρδίας σου. Solomon seeks to understand other people’s claims. Daniel explains how a king comes to know his own thoughts. The two Greek renderings give independent points of comparison for Hebrew לב and Aramaic לבב.

### What can the heart do?

[Deuteronomy 29:3](https://www.mechon-mamre.org/p/pt/pt0529.htm) (29:4 in many English editions) separates three capacities. [Greek 29:3](https://www.die-bibel.de/en/bible/LXX/DEU.29) retains the distribution.

| Faculty | Hebrew | Greek |
|---|---|---|
| Heart to know | לב לדעת | καρδίαν εἰδέναι |
| Eyes to see | עינים לראות | ὀφθαλμοὺς βλέπειν |
| Ears to hear | אזנים לשמע | ὦτα ἀκούειν |

Solomon’s phrase joins the first organ to the third action. Compare [Quran 22:46](https://corpus.quran.com/wordbyword.jsp?chapter=22&verse=46), where hearts (qulūb) reason and ears hear (yasmaʿūna). Blindness is then attributed to hearts. This is a functional comparison across texts. The Arabic consonantal comparison with l-b-b belongs under [albāb, understanding, e.g. 2:179](https://corpus.quran.com/qurandictionary.jsp?q=lbb). Keep q-l-b and l-b-b separate.

### Before the biblical translations

| Evidence | Reading | What it supports |
|---|---|---|
| [Sumerian lexical entry](https://oracc.museum.upenn.edu/epsd2/emesal/cbd/sux-x-emesal/SH.html) | šag, heart, with Akkadian libbu | Lexical equivalence across languages |
| [Middle Assyrian at Ugarit](https://oracc.museum.upenn.edu/aemw/ugarit/cbd/akk-x-midass/L.html) | ŠA₃-ia read libbiya, my heart | The written sign and the spoken stem can differ |
| [Schniedewind and Hunt, Ugaritic primer](https://e-learning.tsu.ge/pluginfile.php/5817/mod_resource/content/0/Ugaritic_language_-_William_M._Schneidewind.pdf#page=181) | lb, heart | Ugaritic consonantal spelling. The supplied vowels are a reconstruction. |

These witnesses support a comparison of vocabulary. They do not establish a shared royal formula.

### What gets written where?

| Passage in linked edition | What is given or placed | Where it is written |
|---|---|---|
| [Hebrew Jeremiah 31:32](https://www.mechon-mamre.org/p/pt/pt1131.htm), often 31:33 | My instruction, within them (בקרבם) | On their heart (על לבם) |
| [Greek Jeremiah 38:33](https://thekoinebible.com/text/rahlfs/jeremiah/38.html) | My laws, into their mind (διάνοια) | On their hearts (καρδία) |
| [Hebrews 8:10](https://www.die-bibel.de/en/bible/NA28/HEB.8) | Laws into mind | On hearts |
| [Hebrews 10:16](https://www.die-bibel.de/en/bible/NA28/HEB.10) | Laws upon hearts | On mind |

Two changes matter. Greek Jeremiah gives the less specific Hebrew “within them” a cognitive term. The second citation in Hebrews exchanges the two destinations. An index of words would miss the exchange. Record the verb, its object and its destination together, and mark the Hebrews passages as reuse of Jeremiah rather than two independent translations.


## Egypt · When the listening heart becomes a witness

Solomon wants a heart capable of hearing a case. In the Egyptian judgment scene, the heart is itself examined. Between these two uses, track who receives speech, who issues it and who records the result. These are comparisons across distinct works and periods. The bilingual controls come from the decree below.

### Learning to hear

In [Ptahhotep 534–541](https://livrepository.liverpool.ac.uk/3174534/1/501586.pdf#page=157), forms of **sḏm** make listening both an activity and the identity of the listener. Listen for the move from good hearing to good speech. [Papyrus section 16.7–9](https://en.mouseia.org/texts/ptahhotep/section-13) makes the heart responsible for whether its owner listens. The test comes afterward in what the listener does. Compare Saul’s account of whose voice he followed in 1 Samuel 15:24.

For a separate lexical check on **jb**, see [TLA 96730, rḏi̯ (jb)](https://thesaurus-linguae-aegyptiae.de/lemma/96730?lang=en), turning the heart toward something. This is a dictionary example. It does not identify the Egyptian spelling behind every English rendering of “heart.”

### The heart and the tongue

[Memphite Theology, Shabaka Stone, §§53–55 and following](https://assets.press.princeton.edu/chapters/s9293.pdf#page=2) gives the senses an audience. Eyes, ears and nose report to the heart. The tongue announces its thought. In the account of Ptah, naming brings the gods into the story and command extends to the movements of limbs and the work of craftspeople. Compare Deuteronomy 29:3 above. There the faculties appear side by side. Here the text specifies who reports to whom.

Keep **ḥkꜣ** as a distinct comparison. In [Coffin Texts 261, University of Chicago discussion](https://isac.uchicago.edu/sites/default/files/uploads/shared/N_and_N/nn252.pdf#page=19), the reciter speaks in the person of Heka, divine magic. Ask whose identity the recitation confers before equating a ritual utterance with a creator's command.

### Evidence and verdict

In [Ani’s judgment scene](https://smarthistory.org/reframing-art-history/ancient-egyptian-religious-life-and-afterlife/), Anubis oversees the balance, the feather of **mꜣꜥt** supplies the standard of truth and order, and Thoth records the verdict. A separate object, [Manhata’s heart-shaped amulet at the Met](https://www.metmuseum.org/art/collection/search/547646), takes the place usually occupied by a scarab. The museum explains the purpose of Spell 30B. The deceased asks the heart to refrain from testifying against its owner. The scene and petition give two different roles to the heart, something weighed and someone addressed.

### Rosetta Stone · Which equivalents actually occur?

| Digital Rosetta Stone passage | Egyptian | Greek | Comparison |
|---|---|---|---|
| [HDG 20](https://ugarit.ialigner.com/text.php?id=25704), justice for people | Demotic pꜣ hp | τὸ δίκαιον | What the king administers. The hieroglyphic column has a gap here. This row cannot supply a translation of mꜣꜥt. |
| Same clause, divine model | Ḏḥw.tj, Thoth | Ἑρμῆς, Hermes | Both versions invoke a god as the model for royal justice. |
| Same clause, epithet | pꜣ-ꜥꜣ pꜣ-ꜥꜣ | ὁ μέγας καὶ μέγας | Two expressions of greatness on each side. Count the repetitions before comparing later titles. |
| [HDG 36](https://ugarit.ialigner.com/text.php?id=25720), naming a royal image | Hieroglyphic kꜣ.tw rn=f, Demotic mtw=w ḏd n=f | ἣ προσονομασθήσεται | The noun **rn**, name, appears within an act Greek conveys by a verb. |

The strongest connection back to kingship runs through Thoth. He records a judgment in the funerary scene and supplies the king’s example in the decree. Only the decree gives a direct Egyptian–Greek name pairing. A separate witness is needed to connect its doubled epithet to the triple title Trismegistus.


## When a divine title becomes a teacher’s name

[Christian H. Bull, The Tradition of Hermes Trismegistus, §§2.1–2.2](https://attfinnasanningen.se/dokument_offentligt/books/mystery_school/hermetic_philosofy/the%20tradition%20of%20hermes%20trismegistus%20-%20christian%20h%20bull.pdf#page=51) supplies a check on the sequence suggested above. Compare what each source asks its audience to do with the name.

| Witness | Form or role | Evidentiary limit |
|---|---|---|
| Flinders-Petrie papyrus, third century BCE | Thoth receives five expressions of greatness in Bull’s account following Ritner. | A higher count already occurs before the Rosetta decree. |
| Rosetta decree, 196 BCE, HDG 20 | Twice great. The king administers justice like the god. | A parallel clause in a single decree. |
| Archive of Hor, Saqqara, second century BCE | Demotic Ḏḥwty pꜣ ꜥꜣ pꜣ ꜥꜣ pꜣ ꜥꜣ. Greek μέγιστος καὶ μέγιστος θεός μεγάλος Ἑρμῆς. | Separate ostraca in one archive. Greek uses two superlatives and a positive adjective. See Bull notes 6–7 citing Ray, The Archive of Ḥor, p. 15, and Skeat and Turner, JEA 54, pp. 202–204. |
| Thrasyllus, Pinax, early first century CE, reported in Bull §2.2 | Hermes Trismegistus is cited on how to name and assess the twelve divisions of a natal chart. | Evidence for attribution of technical teaching. It does not date all texts bearing his name. |
| [Nag Hammadi VI,6, Discourse on the Eighth and Ninth](https://newensign.com/wp-content/uploads/2020/06/The-Discourse-on-the-Eighth-and-Ninth.pdf) | A pupil addresses Hermes as father and Trismegistus. The teacher instructs him to inscribe the teaching for a temple at Diospolis. | The surviving witness is Coptic. The dialogue describes hieroglyphic writing on stone. That instruction alone cannot establish an earlier stone exemplar. |

### One prayer across three settings

[Dylan M. Burns, discussion of the Asclepius](https://pure.uva.nl/ws/files/74932605/Burns_Middle_Platonic_Fate_in_the_Asclepius_Nock_volume_offprint_.pdf#page=7) identifies the prayer in Greek PGM III.591–609, Coptic Nag Hammadi VI,7 and Latin Asclepius 41. The Coptic prayer follows the Discourse as a separate work. Compare each gift with the action it enables. This aligns parallel versions without assuming any surviving copy was translated from another surviving copy.

| Position | [Greek PGM III, around line 597](https://theemeraldtablet.com/books/preisendanz-pgm-1928/p-iii/) | [Coptic VI,7 in English translation](https://kg.vkk.nl/lcis/scriptures/gnostic/naghammadi/texts/prayerofthanksgiving.html) | [Latin Asclepius 41](https://atlas.perseus.tufts.edu/library/passage/urn%3Acts%3AlatinLit%3Astoa0030p.stoa001.nd-dlc-lat1%3A1.41/) |
|---|---|---|---|
| 1 | νοῦν, to apprehend | Mind, to understand | sensu, to know |
| 2 | λόγον, to invoke (ἐπικαλέσωμεν) | Speech, to expound | ratione, to trace by conjectures (suspicionibus indagemus) |
| 3 | γνῶσιν, to recognize | Knowledge, to know | intellegentia in the list, then cognitione, to rejoice in knowing |

The middle position is the revealing one. Invoking someone, explaining someone and reasoning toward knowledge of someone are different acts. Preserve the accompanying verb when indexing logos and ratio. The Latin text also changes its third noun between the list and explanation. The Coptic column records a translator’s interpretation, pending a check of the original wording.

### A scribe gives a reason for selection

The note printed after VI,7 describes receiving many discourses and worrying that the recipients already had copies. It furnishes evidence of an editor’s concern about duplication. The voice in this note should be distinguished from the teacher who commands inscription in VI,6. One explains why a text should be preserved, the other why a text might go uncopied.


## Who carries the word? The staff, the signet and the maker

### Follow the object through the hands

In [Iliad 2.100–108](https://www.poetryintranslation.com/PITBR/Greek/Iliad2.php), Hephaestus makes the sceptre. Zeus passes it to Hermes, who delivers it to Pelops. From Pelops it goes to Atreus, Thyestes and Agamemnon. At 2.185–206 Odysseus takes it from Agamemnon to turn the army back. He addresses leaders with persuasion and strikes ordinary soldiers with the sceptre. The poet gives us an inherited object, a temporary bearer and two ways to secure compliance. Homer’s Hermes here is a courier. The passage supplies no identification with the Hermetic teacher.

| Handoff | Wording | Result |
|---|---|---|
| [Genesis 41:40–42](https://www.mechon-mamre.org/p/pt/pt0141.htm) | על פיך, literally according to your mouth. Pharaoh moves his ring from his hand to Joseph’s. | Joseph directs the people. Pharaoh reserves the throne. An English “word” here can conceal the Hebrew mouth. |
| [2 Kings 4:29–35](https://www.mechon-mamre.org/p/pt/pt09b04.htm) and [Greek 4 Kingdoms](https://www.die-bibel.de/en/bible/LXX/2KI.4) | Elisha sends Gehazi with משענתי, my staff, τὴν βακτηρίαν μου. | At v. 31 the child gives no voice or response, קול / קשב, φωνή / ἀκρόασις. The child revives later when Elisha is present. The text leaves the cause of the first failure open. |

Two lexical checks belong beside these scenes. [Gardiner S43](https://digitalmapsoftheancientworld.com/wp-content/uploads/2019/06/gardiner_signlist.pdf#page=74) depicts a walking stick and occurs in writing Egyptian md(w), staff, and the verb for speaking. A sign can supply sound without supplying the meaning of its picture. The [Akkadian glossary](https://oracc.museum.upenn.edu/saao/aebp/cbd/akk-x-neobab/A.html) gives amātu and the specific expression amat šarri, the king’s word. These are independent comparisons.

### A name on a staff, a people over a heart

In [Numbers 17:18](https://www.mechon-mamre.org/p/pt/pt0417.htm) Levi’s staff bears Aaron’s name. In [Exodus 28:21,29](https://www.mechon-mamre.org/p/pt/pt0228.htm) Aaron bears all twelve names. The relationship reverses when we ask what carries whom.

| Stage | Source | Detail |
|---|---|---|
| Instructions | Exodus 28:9–12, 21, 36–38 | Two shoulder stones divide the names six and six. Twelve breastpiece stones carry a name each. A gold plate carries a dedication. All three use signet engraving as the craft model. |
| Fabrication | [Exodus 39:6–7, 14, 30](https://www.mechon-mamre.org/p/pt/pt0239.htm) | The account repeats the technique as work completed. It does not describe stamping these stones into clay. |
| Wearing | [Greek Exodus 28:21,29](https://www.die-bibel.de/en/bible/LXX/EXO.28) | γλυφαὶ σφραγίδων corresponds to signet engravings. Hebrew על לבו, over his heart, becomes ἐπὶ τοῦ στήθους, on the chest. The location survives while the organ changes. |

### The craftsman’s vocabulary in Philo

[Philo, On Flight and Finding §12](https://www.earlyjewishwritings.com/text/philo/book19.html) identifies the maker’s **λόγος** with the **σφραγίς** by which existing things receive form. [Greek text in comparison, table 12](https://openscience.ub.uni-mainz.de/server/api/core/bitstreams/fc4a785b-4a5d-4a75-b02a-2d550189af44/content#page=109). Greek Exodus gives us the same seal noun in a craft instruction. Philo uses the impression a seal can make to explain how form arises. This comparison does not require Philo to be commenting on Exodus 28 in §12.

### Compare the clauses before translating “word”

| Witness | Expression | Function |
|---|---|---|
| [Psalm 33:6](https://www.sefaria.org/Psalms.33.6?with=Targum) | בדבר יהוה | By the LORD’s word the heavens are made. Breath and mouth follow in the parallel line. |
| [Aramaic rendering of Psalm 33:6](https://www.matsati.com/wp-content/uploads/2014/01/Tehillim-33-Part1-and-2.pdf) | במימרא in the opening text | The same compilation prints במליא in a later quotation. Retain the discrepancy pending an edition check. It is insufficient to assert an ancient manuscript variant. |
| [Greek Psalm 32:6](https://www.die-bibel.de/en/bible/LXX/PSA.32) and [Latin](https://www.die-bibel.de/en/bible/VUL/PSA.32) | τῷ λόγῳ / verbo | The Greek heavens are established. Latin facti sunt expresses making. |
| [John 1:1–3,14](https://www.die-bibel.de/en/bible/NA28/JHN.1), [Latin](https://www.die-bibel.de/en/bible/VUL/JHN.1), [Syriac 1:1](https://dukhrana.com/peshitta/analyze_verse.php?font=Estrangelo+Edessa&size=125%25&source=ubs&verse=John+1%3A1) | λόγος / Verbum / ܡܠܬܐ | The opening names the Word. Verse 3 speaks of creation through him and v. 14 of becoming flesh. |
| [Quran 3:45](https://corpus.quran.com/wordbyword.jsp?chapter=3&verse=45) | بِكَلِمَةٍ مِنْهُ, a word from him | The next clause gives the name of the Messiah, Jesus son of Mary. This is a comparison of naming formulas across texts. |

Two further routes keep speech and thought distinct. In [Corpus Hermeticum I.1–3](https://www.cambridge.org/core/books/abs/hermetica/corpus-hermeticum-i/A5163B0741264BF34F2555B8C2B9BE4A), Poimandres calls the pupil by name and asks what he wishes to hear, see, learn and know. Compare the prayer above where Greek logos corresponds in position to Latin ratio. [Al-Farabi’s analogy](https://plato.stanford.edu/archives/fall2024/entries/arabic-islamic-language/) compares grammar governing expressions with logic governing intelligibles. That is a philosophical comparison, separate from the Arabic vocabulary of the annunciation.


## Whose image? Statue, successor, face and coin

### Read the statue twice

Return to [Hutton and Crouch, Appendix A, KAI 309, p. 250](https://carlylcrouch.net/wp-content/uploads/2025/12/hutton_crouch_hebai_vol7_no2_201-252.pdf#page=52). Read the Assyrian front and Old Aramaic back in the order of their aligned clauses. The direction of translation remains open.

| Unit | Akkadian | Old Aramaic | Referent |
|---|---|---|---|
| B:1a | ṣalam | ṣlm | Image of the named ruler |
| B:4a | qibīt pīšu | ʾmrt pmh | Utterance of his mouth, recalling the mouth in Genesis 41:40 |
| B:5a | ṣalma šuāte | dmwtʾ zʾt | This statue |
| B:9 | ṣalamšu | ṣlmh | His image, set up before Hadad |

The Akkadian forms belong to ṣalmu. The Aramaic switches from ṣlm to dmwt and back to ṣlm for one object. Common reference here establishes overlap. It leaves open how the two terms function elsewhere. Compare the earlier name-preservation clause on this same monument.

### When the image lives

In [SAA 10 228, obverse 18–19, cited by Johnson, note 191](https://www.divlaw.uzh.ch/dam/jcr%3Afdbda831-078c-450f-b850-066c1e864b42/Johnson%2C%20Lawgiving%2C%20Manuscript%20Version.pdf#page=362), Adad-šumu-uṣur calls both the king and his father the image of Bēl. The father and son each represent the deity. Genesis 5 gives the father a different role, as the one his son resembles.

| Passage | Hebrew | Greek | Latin |
|---|---|---|---|
| [Genesis 1:26](https://www.mechon-mamre.org/p/pt/pt0101.htm), humanity | בצלמנו כדמותנו, in our image, according to our likeness | [εἰκόνα / ὁμοίωσιν](https://www.die-bibel.de/en/bible/LXX/GEN.1) | [imaginem / similitudinem](https://www.die-bibel.de/en/bible/VUL/GEN.1) |
| [Genesis 5:1](https://www.mechon-mamre.org/p/pt/pt0105.htm), humanity | בדמות אלהים, in the likeness of God | [εἰκόνα](https://www.die-bibel.de/en/bible/LXX/GEN.5) | [similitudinem](https://www.die-bibel.de/en/bible/VUL/GEN.5) |
| Genesis 5:3, Seth | בדמותו כצלמו, in his likeness, according to his image | ἰδέαν / εἰκόνα | similitudinem / imaginem |

Hebrew keeps the prepositions in place while exchanging the nouns. Greek gives three different equivalents for דמות across these rows. Latin keeps the same noun. Looking up Greek εἰκών alone would miss which Hebrew noun stands behind it in 5:1. Genesis 1:27 explicitly includes male and female in the creation statement. The Assyrian court letter concerns two kings. Direct literary dependence is unestablished.

### A king makes an image and his own image changes

[Daniel 3:1 and 3:19](https://www.mechon-mamre.org/p/pt/pt3403.htm) use Aramaic צלם for the gold image and for the appearance of Nebuchadnezzar’s face when the three refuse worship. [Theodotion’s Greek](https://thekoinebible.com/text/rahlfs/daniel-theodotion/03.html) distinguishes εἰκόνα from ὄψις. The repetition is audible in Aramaic. The text leaves the identity depicted by the gold image unspecified.

### The coin and its reader

[Mark 12:15–17](https://www.die-bibel.de/en/bible/NA28/MRK.12) asks about both εἰκών, portrait, and ἐπιγραφή, inscription. Inspect [Berlin Münzkabinett 18211337](https://ikmk.smb.museum/object?id=18211337), an illustrative denarius of Tiberius. The head and the legend TI CAESAR DIVI AVG F AVGVSTVS allow two checks on attribution. Mark identifies no surviving specimen.

[Tertullian, On Idolatry 15](https://www.newadvent.org/fathers/0302.htm) supplies the interpretive step explicitly. Caesar’s image is carried by money, God’s by a human being. The two returns are the coin and oneself. Record this as reception of the saying. Mark does not state the second image comparison.

### Distinguish what each term does

| Witness | Expression | Relation |
|---|---|---|
| [Romans 5:14](https://www.die-bibel.de/en/bible/NA28/ROM.5) | τύπος | Adam as a pattern of the one to come |
| [Hebrews 1:3](https://www.die-bibel.de/en/bible/NA28/HEB.1) and [Latin](https://www.die-bibel.de/en/bible/VUL/HEB.1) | χαρακτὴρ τῆς ὑποστάσεως / figura substantiae | The Son as imprint or expression of divine being. Compare the [range of χαρακτήρ](https://ntib.org/lexicon/greek/G5481.html) with Philo’s σφραγίς above. The tool and the impression are distinct roles in our comparison. |
| [Quran 82:8](https://corpus.quran.com/translation.jsp?chapter=82&verse=8) | ṣūratin, form | The form in which a human is assembled. The verse leaves a divine likeness unstated. |

For the next comparison, identify the maker, the bearer, the original represented and the response demanded. In Daniel the response at issue is worship. In Mark it is payment. Tertullian extends the question to whom the person belongs.


## What changes when the image receives breath?

### The rods return after the bones

Read [Ezekiel 37](https://www.mechon-mamre.org/p/pt/pt1237.htm) through verse 24. The prophet performs two acts in succession. Each brings separated parts together. The text explains both.

| Verses | What is brought together | What remains to happen |
|---|---|---|
| 4–8 | Bones join, then sinews, flesh and skin cover them. | The bodies have no breath. |
| 9–14 | The prophet addresses the breath. It enters and the multitude stands. | Verse 11 identifies the bones as the whole house of Israel. Verse 14 promises God’s spirit and settlement in the land. |
| 16–20 | The prophet writes for Judah and Joseph on separate sticks and joins them. | Compare “your hand” in v. 17 with “my hand” in v. 19. The prophet holds the inscribed pieces in view in v. 20. |
| 21–24 | Two kingdoms become one nation. | One king and one shepherd govern the reunited people. |

The [Greek Ezekiel 37:16–17](https://www.die-bibel.de/en/bible/LXX/EZK.37) uses ῥάβδος for Hebrew עץ, wood or stick. [Greek Numbers 17:17–18](https://www.die-bibel.de/en/bible/LXX/NUM.17) uses the same noun for [Hebrew מטה](https://www.mechon-mamre.org/p/pt/pt0417.htm). A Greek search connects two Hebrew terms. In Numbers separate names allow the selection of one staff. In Ezekiel separate inscriptions make the joining of two groups intelligible.

### Track the action separately from the substance

| Witness | Action and recipient | Result |
|---|---|---|
| [Genesis 2:7](https://www.mechon-mamre.org/p/pt/pt0102.htm) | God breathes נשמת חיים into the human’s nostrils. | The human becomes נפש חיה, a living being. |
| [Greek Genesis 2:7](https://www.die-bibel.de/en/bible/LXX/GEN.2) and [Latin](https://www.die-bibel.de/en/bible/VUL/GEN.2) | ἐνεφύσησεν, breathed into the face. The gift is πνοὴν ζωῆς / spiraculum vitae. | ψυχὴν ζῶσαν / animam viventem. Keep what is given distinct from what the human becomes. |
| [Onkelos Genesis 2:7](https://www.sefaria.org/Onkelos_Genesis.2.7) | The Aramaic retains נשמתא דחיי, breath of life. | לרוח ממללא, a speaking spirit. The translation makes speech explicit. |
| Ezekiel 37:9 | רוח carries the senses wind and breath. Greek ἐμφύσησον is an imperative of the verb in Greek Genesis 2:7. | The slain live. |
| [John 20:21–22](https://www.die-bibel.de/en/bible/NA28/JHN.20) | After sending the disciples, Jesus breathes, ἐνεφύσησεν, the same form as in Greek Genesis. | He tells them to receive πνεῦμα ἅγιον, Holy Spirit. |
| [Quran 15:29](https://corpus.quran.com/wordbyword.jsp?chapter=15&verse=29) and [3:49](https://corpus.quran.com/wordbyword.jsp?chapter=3&verse=49) | Compare nafakhtu and fa-anfukhu, forms of n-f-kh. The first mentions rūḥī, my spirit. In the second Jesus breathes into a clay bird form. | The second becomes a bird by God’s permission. The shared verb permits comparison while the agents and recipients differ. |

### Opening a mouth and testing what it can do

[Sumerian zi](https://oracc.museum.upenn.edu/epsd2/cbd/sux/o0042682.html) has life, throat and breath senses. [Akkadian napištu](https://oracc.museum.upenn.edu/adsd/cbd/akk/x000003800.html) can be written with ZI, here ZI-ti₃-ku-nu. [Egyptian ṯꜣw](https://thesaurus-linguae-aegyptiae.de/sentence/token/IBUBdW7cpRoqxUzuqtU0bC6MyB8) covers air, wind and breath. These lexical entries do not establish the wording of a particular ritual.

- **Mesopotamia.** Distinguish mīs pî, washing the mouth, from pīt pî, opening it. [An incantation quoted in the ritual literature](https://cris.unibo.it/retrieve/79691de9-e512-4d19-b66c-eda8cb696fd4/683-162-PB.pdf#page=32) identifies the capacities at issue through incense, food and water. Do not infer speech from the name of the rite alone.
- **Egypt.** [UCL’s account](https://www.ucl.ac.uk/museums-static/digitalegypt/religion/wpr.html) describes ritual implements touching mouth and eyes on statues and coffins to enable a spirit to eat, drink, breathe and see.
- **Biblical critique.** [Psalm 135:15–18](https://www.mechon-mamre.org/p/pt/pt26d5.htm) and [Greek 134:15–18](https://www.die-bibel.de/en/bible/LXX/PSA.134) deny speech and breath to crafted idols. In [Daniel 5:23](https://www.mechon-mamre.org/p/pt/pt3405.htm) the king praises gods unable to perceive while his own breath, נשמתך, is in God’s hand.
- **Hermetic dialogue.** [Nag Hammadi VI,8, English translation](https://www.studylight.org/historical-writings/nag-hammadi/asclepius.html) reverses the direction of likeness. God forms the inner human in his image, then humans fashion gods in theirs. Hermes appeals to breath, prophecy, sickness and healing. Compare the [Latin Asclepius passage](https://wrap.warwick.ac.uk/id/eprint/4522/1/WRAP_THESIS_Mitchell_2000.pdf#page=20), statuas animatas sensu et spiritu plenas. These are claims made in the dialogue.
- **Revelation.** In [13:14–17](https://www.die-bibel.de/en/bible/NA28/REV.13), people make the image and the second beast receives permission to give it πνεῦμα. The image speaks and causes those refusing worship to be killed. [Latin 13:15](https://www.die-bibel.de/en/bible/VUL/REV.13) has spiritum imagini. The following verses turn to a mark, χάραγμα, governing access to trade. Compare the different wording of [7:3](https://www.die-bibel.de/en/bible/NA28/REV.7), σφραγίσωμεν, let us seal.

The sources disagree about what images can do and what response they deserve. In Revelation the image’s ability to speak makes its demands dangerous. The narrative separates the ability to issue a command from the right to be obeyed. This is a comparison of actions across texts, without a proposed chain of ritual borrowing.


## At Mankisum · A threat, a copy and a crossing

The midpoint of HamuraBee.txt preserves a useful lead. Search for “The cities of Eshnunna that you hold”. The closest English parallel is [Marc Van De Mieroop, King Hammurabi of Babylon, ch. 2, pp. 18–19 and notes 4–8](https://www.academia.edu/44650748/King_Hammurabi_of_Babylon). The transcript joins quotations that have different archival references.

### Who is speaking?

The Elamite ruler Siwe-palar-huppak, styled sukkal in this report, addresses Hammurabi of Babylon. Yasîm-Dagan, commander of Mari troops at Ešnunna, reports the ultimatum to Zimri-Lim. He says a copy reached him, Atamrum and military commanders. The surviving chain matters. The first-person speaker threatening invasion is embedded in someone else’s report.

| Question | Witness | What it establishes |
|---|---|---|
| What was threatened? | [A.3618, reverse 19′–31′, Charpin 1999, p. 122 n. 37](https://www.digitorient.com/wp/wp-content/uploads/2006/10/CHARPIN%201999%20CDOG%202.pdf#page=12) and [Sasson 2014, n. 13](https://cdn.vanderbilt.edu/vu-my/wp-content/uploads/sites/240/2019/04/14092623/Sasson-2014-casus-belli-AOAT-401.pdf#page=7) | Release the cities of Ešnunna and submit personally, or face raids and a crossing at Mankisum. |
| Where is the demand for troops against Larsa? | ARM XXVI/2 362, lines 5–10, reply 12–14, cited by Van De Mieroop | A different archival witness. The transcript’s “later on in the same letter” overstates what the citations establish about the original communications. |
| Who compared messages? | ARM XXVI/2 362, lines 25–37 | Yarim-Addu reports that Rīm-Sîn and Hammurabi exchanged the tablets each had received. Keep this exchange distinct from the copy reported by Yasîm-Dagan. |
| Did the army cross? | [Wolfgang Heimpel, Letters to the King of Mari, discussion of ARM XXVII 140, pp. 101–102](https://www.academia.edu/125767219/Letters_to_the_King_of_Mari) | Zimri-Addu reports the Elamite army across the Tigris at Mankisum and encamped. The ruler’s personal presence remains unverified. The precise site is uncertain. |

### Read the threat at word level

The following are excerpts from Charpin’s printed transliteration. Consult the page for line breaks, editorial marks and restorations.

| A.3618 | Form | What changes in translation |
|---|---|---|
| 22′–23′ | ki-ša-ad-ka / a-na ni-ri-ia šu-ri-ib | Your neck, my yoke. The cities are released, the addressee submits. The video’s English shifts the yoke onto the cities. |
| 24′ | iš-tu ma-an-ki-… | Charpin and Sasson read movement from Mankisum. Van De Mieroop has movement toward it. Both locate the intended crossing there. |
| 25′–26′ | i-ib-bi-ra-am / e-eb-bi-ir-ma | The army crosses, then the ruler says he himself will cross. The two forms of [ebēru, to cross](https://www.abualsoof.com/INP/Upload/pdf/Dictionary_of_Akkadian_language.pdf#page=46) change the subject. The Tigris is identified by the historical context. |
| 28′ | me-ḫe-er ṭup-pi-im | The copy of the tablet explains how the reporter knows the threat. |

### Three comparisons to keep separate

- [Joshua 1:2](https://www.mechon-mamre.org/p/pt/pt0601.htm) has עֲבֹר, cross, and [Greek διάβηθι](https://www.die-bibel.de/en/bible/LXX/JOS.1). The successor and the people are to cross together.
- [Jeremiah 27:12](https://www.mechon-mamre.org/p/pt/pt1127.htm) asks Judah’s king and his people to bring their necks under Babylon’s yoke. The reversal is political. Babylon now occupies the position Elam claimed over Hammurabi.
- [Isaiah 8:7–8](https://www.mechon-mamre.org/p/pt/pt1008.htm) presents the invading Assyrian king as the river itself. The flood passes through Judah and reaches the neck. [Greek Isaiah](https://www.die-bibel.de/en/bible/LXX/ISA.8) preserves the royal river in v. 7 but v. 8 speaks of raising a head and a camp filling the land. A search for neck alone misses the parallel.

These comparisons distinguish a crossing verb, a submission formula and a prophetic metaphor. They do not establish literary borrowing.


## When the river judges · A test for ambiguous evidence

**Audit, 19 December 2026.** At Mankisum the army crosses. In an ordeal a person enters the water so that River can decide a claim. In a punishment people are thrown into water after the finding. A search for movement into water retrieves all three. To tell them apart, ask what was still undecided at entry.

### Check the legal alternatives

Read [Martha Roth, Laws of Hammurabi](https://omnika.org/component/html5flippingbook/?filename=210_Roth_LoH.pdf&id=210&task=convert.getpdf) by section. [ORACC’s laws glossary](https://oracc.museum.upenn.edu/tcma/laws/cbd/qpn-x-divine/I.html) indexes Id as a divine name in ordeal contexts. The translation’s capital River carries information about agency.

| Witness | Evidence before the act | Who acts and what follows |
|---|---|---|
| §2 | Unproved sorcery charge | The accused submits to River. If overwhelmed, his accuser obtains his estate. If cleared and alive, he obtains the accuser’s estate and the accuser is put to death. |
| §129 | Couple caught together | Binding and casting into water are prescribed punishment. The husband can spare his wife, in which case the king spares the man. |
| §131 | Husband accuses, no discovery in the act | His wife swears a divine oath and goes home. |
| §132 | A finger is pointed concerning another man, no discovery in the act | The wife submits to River for her husband. The clause supplies no outcome or estate rule. |

The difference between §§131 and 132 disappears in a summary that merely says “suspected adultery.” Preserve the source of the charge. A husband is specified in §131. The finger-pointing formula leaves the accuser unnamed in §132.

### A case where the same number yields two histories

Meptum’s report to Zimri-Lim, **A.457 = ARM XXVI 249**, concerns the claims of Šubram and Haya-sumu to a town and territory. Deputies took the physical risk for the rulers. Compare [Jack Sasson, pp. 330–331](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/240/2022/10/Sasson-2022-Water-ordeals-final.pdf#page=11), [Wolfgang Heimpel, letter 26 249 and note 1](https://www.academia.edu/125767219/Letters_to_the_King_of_Mari), and [Joanna Töyräänvuori’s assessment, notes 114–119](https://biblioteca-digitala.ro/reviste/Studia-Antiqua-Archaeologica/027_Studia-Antiqua-Archaeologica_no_XXVII-2_2021.pdf#page=110). These publications discuss one letter. Count it once.

| Reading of 80 a-ša | What the number qualifies | Consequence |
|---|---|---|
| Distance, following Durand and reflected in Sasson | The elder’s movement in the water | The performance has a measured extent. The unit conversion is disputed. |
| Land, Heimpel | The agricultural holding covered by the elder’s statement | The claim has a measured extent. No swimming distance follows. |

**Retain under both readings.** A first woman, the elder and a second woman emerge. A third woman dies. Haya-sumu’s delegation declines to expose three more women. The elder offers to relinquish the claim. Officials have a document drawn up protecting Šubram against renewed claims. The report ends by inviting the king to question the participants.

**Withhold under both readings.** No fixed swimming distance can be assigned to Mari ordeals generally. No majority rule can be inferred from the three survivors and one death. The report gives us a reason to stop, the refusal to risk further lives. The record of concession explains how the matter could remain settled after the witnesses left.

**Check against a second case.** In ARM XXVI 253, [Sasson, p. 333](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/240/2022/10/Sasson-2022-Water-ordeals-final.pdf#page=13), a mother swears about alleged sorcery involving herself and her daughter and dies in the ordeal. The daughter’s fate remains unknown. Importing the estate outcome from §2 would manufacture a result for this case.

### Return to earlier links

- **Copies and claims.** [A.3618](https://cdn.vanderbilt.edu/vu-my/wp-content/uploads/sites/240/2019/04/14092623/Sasson-2014-casus-belli-AOAT-401.pdf#page=7) says a copy circulated. ARM XXVII 140 reports an army across the Tigris. The second witness supports the crossing, leaving the ruler’s personal participation open. In ARM XXVI 249 the report describes a separate concession document. A reference to a document does not put that document in our hands.
- **Throne and judge.** Return to Yam in KTU 1.2 IV. The title ṯpṭ nhr, conventionally Judge River, parallels Prince Sea. [Discussion of Ugaritic ṯpṭ and Hebrew špṭ](https://www.jamesclarke.co/storage/extracts/law-religion-part1.pdf#page=3) allows a broader sense of ruling. An epithet alone cannot establish a local ordeal procedure. Keep Hebrew שפט, judge, separate from שבט, rod or tribe.
- **Writing and erasure.** In [Numbers 5:23–24](https://www.mechon-mamre.org/p/pt/pt0405.htm) the priest writes curses and effaces them into water before the woman drinks. [Greek 5:23](https://www.die-bibel.de/en/bible/LXX/NUM.5) keeps γράψει and ἐξαλείψει, write and erase, and describes the water in terms of testing or exposure where Hebrew has bitterness. At Tell Fekheriye erasing a donor’s name to substitute another violates the inscription. Here the prescribed erasure carries out the instruction. In the Mari land case writing follows the concession. In Numbers writing precedes the test.

### Reusable audit for the lattice

For each new passage record the claim, the person whose interests are at stake, the person exposed to risk, the deciding authority, the event that ends the procedure and the record left behind. Track alternative readings against a single witness ID. Run the comparison once with each reading, then keep the conclusions common to both. Flag any result that depends on a disputed unit, an unreported outcome or an inferred participant.

| Test | Expected result |
|---|---|
| Does water alone identify an ordeal? | No. §129 and Mankisum are counterexamples. |
| Can the claimant and the person entering the water be merged? | No. ARM XXVI 249 separates rulers from deputies. |
| Does switching the interpretation of 80 change the concession? | No. It changes the object measured. |
| Does erasure always undo a claim? | No. Numbers 5 requires it as part of the procedure. |


## Daniel 5 · Can a total identify the inscription?

In the Mari dispute the number 80 survives while its referent changes. Daniel poses the reverse problem. We can recognize plausible units while their number and order vary across witnesses. Preserve the order before adding anything.

### The hand and the balance

In [Aramaic Daniel 5:23–28](https://www.mechon-mamre.org/p/pt/pt3405.htm), the king’s breath is in God’s hand in v. 23. A hand is sent to write in v. 24. Verse 25 gives four written tokens, מנא מנא תקל ופרסין. Verses 26–28 interpret three headings, מנא, תקל and פרס. The shift to a singular final heading makes the sound play with Persia especially clear.

| Heading | Proposed weight | Who or what undergoes the action? |
|---|---|---|
| Mene | Mina | God numbers the kingdom and brings it to an end. |
| Tekel | Shekel | The king himself is weighed and found deficient. |
| Peres | Half, often taken as half a mina | The kingdom is divided and given to Media and Persia. Compare פרס, the heading, פריסת, divided, and ופרס, and Persia. |

The change of subject matters. The kingdom frames the king’s personal evaluation. The [Theodotion text](https://thekoinebible.com/text/rahlfs/daniel-theodotion/05.html) uses feminine ὑστεροῦσα in v. 27, which fits βασιλεία, kingdom. The [Latin](https://vulgate.org/ot/daniel_5.htm) has inventus es, addressing the man. A translation can preserve the balance while changing what appears on it.

### The lexicon and the order

[WiBiLex, §§2–3](https://www.die-bibel.de/ressourcen/wibilex/altes-testament/mene-tekel-uparsin) compares Sumerian mana, Akkadian manû and Hebrew מנה for the mina, and Akkadian šiqlu, Hebrew שקל and Aramaic תקל for the shekel. It also compares Akkadian parāsu, to separate. For the interaction of weight names and verbal interpretation see [Wordplay in Ancient Near Eastern Texts](https://www.sbl-site.org/wp-content/uploads/2024/12/9780884144762_OA.pdf#page=224).

| Witness | Sequence | Test under one half-mina for a singular Peres |
|---|---|---|
| Masoretic Aramaic 5:25 | Mene, Mene, Tekel, u-Parsin | A repeated first term and plural final form need separate decisions. |
| Old Greek summary prologue, reported in WiBiLex §2 | μανη φαρες θεκελ | Mina, half-mina, shekel. Strictly descending at both standards. The prologue supplies its own interpretation. There is no matching Old Greek v. 25. |
| Theodotion 5:25 | μανη θεκελ φαρες | Mina, shekel, half-mina. Falls then rises. |
| Latin 5:25, linked edition | mane thecel fares | Same ordering as Theodotion. |

### Test the unit and the count independently

[Hebrew Ezekiel 45:12](https://www.mechon-mamre.org/p/pt/pt1245.htm) gives 20 + 25 + 15 = 60 shekels. [Greek Ezekiel 45:12](https://www.die-bibel.de/en/bible/LXX/EZK.45) explicitly gives 50. The [Met’s Old Babylonian weight entry](https://www.metmuseum.org/art/collection/search/327369) independently describes the 60-shekel system. These are comparison standards. Daniel specifies neither a conversion nor a command to sum.

Let U be shekels per mina, M the number of full minas counted and H the number of half-minas counted. Keep one shekel for Tekel. The conditional total in shekels is **U × (M + H/2) + 1**.

| M | H | U = 50 | U = 60 |
|---:|---:|---:|---:|
| 1 | 1 | 76 | 91 |
| 1 | 2 | 101 | 121 |
| 2 | 1 | 126 | 151 |
| 2 | 2 | 151 | 181 |

These four rows are sensitivity tests, not four attested inscriptions. Counting the repeated Mene twice assumes both tokens denote quantities. One interpretation takes a repetition as a confirmation of counting. Treating Parsin as exactly two halves follows a proposed dual reading. The plural alone fixes no precise count. The two-mina, one-half row deliberately mixes assumptions as a control.

**Two checks for future work.** First, 151 occurs for both (M,H,U) = (2,1,60) and (2,2,50). A matching sum cannot recover which assumptions produced it. Second, the Old Greek prologue and Theodotion give identical sums at a fixed standard under the first row, yet only the former descends. Keep a separate record of token order, grammatical number, unit, operation and grammatical subject. The descending sequence is an observation about that reading, not evidence of translator intent.

**What survives.** The Aramaic explanation moves from kingdom to king to kingdom. The final root associates the act of division with a recipient. No unique weight total, timetable or allocation of historical reigns follows from the wording.


## Aegean scripts · What can we test before reading the signs?

The Learn Hittite transcript suggests a way to extend the [multilingual anchor study](multilingual-anchor-density-decipherment-entropy.md) to inscriptions lacking a translation. Keep physical impressions, editorial sign numbers, adjacent pairs, hypothetical sounds and proposed meanings in separate fields. A shared sequence licenses a comparison before it licenses a gloss.

### What Davis tested

Brent Davis compares [five regions of Linear A](https://doi.org/10.1017/9781009562331.008), [the Phaistos Disc](https://doi.org/10.1017/9781009562331.009) and [Cretan Hieroglyphic](https://doi.org/10.1017/9781009562331.010). He reports support for a common language. His Cypriot Greek comparison against Linear B provides a known same-language test across scripts. The video’s 841 and 1,527 distinct pairs for 50 shared signs remain transcript figures here. The two inventory sizes cannot recover the overlap without the intersection.

In [Davis’s December 2026 article](https://doi.org/10.1017/S0068245426100446), distinguish testing preselected graphic counterparts from searching for a mapping that maximizes overlap. The latter measures how well the text can be made to fit. The experiment below checks sampling within the Disc only. It does not reproduce his Linear A alignment or assign sounds.

### Disc audit · face A versus face B

Input is the [Evans-number transcription, Numerical section](https://en.wikipedia.org/wiki/Phaistos_Disc#Numerical), a secondary source. Follow the printed order. Use the radial divisions as group boundaries without assuming they are words. Omit oblique strokes and winding markers. Count no pair touching the unreadable slot at the end of A8. The 242 positions include 241 readable signs.

| Face | Groups | Readable signs | Sign types | Adjacent pairs | Distinct ordered pairs |
|---|---:|---:|---:|---:|---:|
| A | 31 | 122 | 35 | 91 | 54 |
| B | 30 | 119 | 34 | 89 | 72 |
| Combined | 61 | 241 | 45 | 180 | 115 |

The 115 distinct pairs match Davis’s count. The two faces have 24 signs and 11 pairs in common. The complete group 29-45-07 occurs on both. For a mapping learned only on A, 49 of B’s 72 distinct pairs use signs seen on A. Of those 49, 38 are new combinations. In reverse, 33 of A’s 54 are eligible and 22 are new. These 38 and 22 are the useful prediction targets if whole groups or longer shared formulas are also screened for leakage. No claim of independent inscriptions follows.

### Repetition changes the comparison

Pool intact groups, shuffle and split them back into the original group counts. Count distinct ordered pairs common to both pseudo-faces. Repeat 10,000 times per row. Then repeat after counting any exact group once per face. A loses six group occurrences, B loses one. This changes the comparison distribution even though it preserves every observed pair type.

| Input | Group counts | Observed shared pairs | Shuffle median | Shuffles at or below observed |
|---|---|---:|---:|---:|
| All | 31 / 30 | 11 | 22 | 56 / 10,000 |
| Once per face | 25 / 29 | 11 | 14 | 1,718 / 10,000 |
| Omit A8 entirely | 30 / 30 | 11 | 22 | 67 / 10,000 |
| Omit A8 and collapse repeats | 24 / 29 | 11 | 14 | 2,287 / 10,000 |

A shuffle can scatter repeated groups between faces when the actual text concentrates them on one face. This makes the observed overlap look unusually low under the first comparison. Group counts are fixed, sign totals and local frequencies are not. These frequencies describe sensitivity to the assumption that groups can change places. They are not probabilities of language identity. Reversing both faces also preserves the shared-pair count exactly, so this statistic cannot settle reading direction.

### The libation formula · a second independent check on method

[Rose Thomas, Kadmos 2020, pp. 10–13 and appendix pp. 19–20](https://www.finnishsyntax.co.uk/wp-content/uploads/sites/3/2022/01/Reflections_on_Morphology_in_the_Language_of_the_Linear_A_Libation_Formula.pdf) supplies the missing examples behind the transcript’s discussion. Use her readings as hypotheses. Below, dots beneath signs flag uncertain readings and brackets mark missing material.

| Object | Selected sequence | What can be tested |
|---|---|---|
| KO Za1 | u-na-ka-na-si · i-pi-na-ma | Reference sequence. |
| PK Za10 | …]-si · i-pi-na-mi-na | The longer second form can follow visible -si. The preceding stem is lost. |
| PK Za11 | u-na-ru-ka-na-ti · i-pi-ṇa-mi-ṇa | Thomas proposes two dedicants. A second name, title or origin cannot be distinguished by counting groups alone. |
| PK Za12 | u-na-ru-ka-[…]-ja-si | The proposed reading combines ru with a different ending. The gap prevents a complete segmentation. |

Two simple rules fail as unconditional descriptions of these printed readings. The longer i-pi form does not always follow -ti. Visible ru does not guarantee final -ti in the proposed reconstruction. These observations help separate the variables. They do not by themselves identify a verb, prove plural agreement, or distinguish dual from plural. A label inferred from the same ending being tested cannot serve as an independent count of dedicants.

### Next test

Freeze a proposed sign correspondence on one training sample. Keep exact repeats and related formula families together. Score previously unseen combinations of known signs separately from unknown signs. Give randomized controls the same mapping search budget. Reverse the split. Calibrate on Cypriot Greek versus Linear B before interpreting Disc results. For morphology, withhold a whole sanctuary and require an independent clue to participant number. Carry alternate readings of SY Za2 (OLIV versus re) through both analyses whenever they affect the proposed segmentation.

<details>
<summary>Reproduce the face comparison in JavaScript</summary>

Paste the expression into a JavaScript console. The face rows follow the first table, then the two collapsed faces. Coverage reports eligible and shared pair counts. Shuffle arrays report sorted positions 250, 5000 and 9750 (zero-based), followed by the count at or below 11. The generator advances continuously across rows.

```js
(() => {
// Evans IDs. Split only at radial boundaries. A8 has an unreadable last slot.
const faces = [
  "0212130118 244012 294507 292934 0212044033 27450712 274408 02120618?? 312635 0212411935 01414007 0212322338 3911 022725102318 2801 02123126 02122727353721 3323 02123126 022725102318 2801 02123126 02122714321827 06181719 312612 02121301 231935 100338 02122727353721 1301 100338",
  "0212224007 27450735 02372305 222527 33242012 16231843 13013933 1507130118 22374225 07244035 02263640 27253801 2924242035 161418 293301 0635323933 02092701 29360708 290813 294507 2229360708 27342325 071835 074507 07231824 2229360708 0930391807 0206352307 29342325 4507"
].map(line => line.split(" ").map(group => group.match(/../g)));
const unique = g => [...new Map(g.map(w => [w.join(""),w])).values()];
const signs = g => new Set(g.flat().filter(x => x !== "??"));
const pairs = g => g.flatMap(w => w.slice(1).map((x,i) => w[i]+x))
  .filter(x => !x.includes("?"));
const types = g => new Set(pairs(g));
function summary(g) {
  return [g.length, g.flat().filter(x=>x!=="??").length, signs(g).size,
          pairs(g).length, types(g).size];
}
function test(train, target) {
  const known = signs(train), seen = types(train);
  const eligible = [...types(target)].filter(p =>
    known.has(p.slice(0,2)) && known.has(p.slice(2)));
  return [eligible.length, eligible.filter(p=>seen.has(p)).length];
}
const [a,b] = faces;
const rows = [a,b,a.concat(b),unique(a),unique(b)].map(summary);
const coverage = [test(a,b),test(b,a)];
let state = 20261222;
function draw(n) {
  state = (Math.imul(1664525,state) + 1013904223) >>> 0;
  return Math.floor(n*state/4294967296);
}
function baseline(x,y) {
  const groups = x.concat(y).map(g => [...types([g])]);
  const scores = [];
  for (let k=0;k<10000;k++) {
    const g = groups.slice();
    for(let j=g.length-1;j>0;j--) {
      const i = draw(j+1);
      [g[i],g[j]] = [g[j],g[i]];
    }
    const left = new Set(g.slice(0,x.length).flat());
    const right = new Set(g.slice(x.length).flat());
    scores.push([...left].filter(p=>right.has(p)).length);
  }
  scores.sort((m,n)=>m-n);
  return [scores[250],scores[5000],scores[9750],scores.filter(n=>n<=11).length];
}
const raw = baseline(a,b), collapsed = baseline(unique(a),unique(b));
const noA8 = a.filter((_,i)=>i!==7);
return {rows,coverage,raw,collapsed,dropA8: [summary(noA8.concat(b)),test(noA8,b),baseline(noA8,b),baseline(unique(noA8),unique(b))]};
})()
```

</details>


## Linear A · What follows a label when the list changes order?

Hagia Triada, selected accounting texts. Conventional readings serve as identifiers. These are retrospective tests on published transcriptions. The arithmetic checks the proposed grouping. It cannot establish spoken forms or the direction of a transfer.

### HT 9 · Match by sign before comparing quantity

[Face a](https://lineara.eu/documents/HT-9a/) and [face b](https://lineara.eu/documents/HT-9b/) each have seven numbered entries. The table omits AB on shared sign numbers and keeps A-only numbers explicit. AROM is retained as an adjacent sign without deciding whether it belongs to the label.

| Sign group | Conventional label | a position and quantity | b position and quantity |
|---|---|---|---|
| 03-45 | PA-DE | 1 → 5 + X | 1 → 3 |
| A306-69 | *306-TU | 2 → 10 | 3 → 8 |
| 07-06-10 | DI-NA-U | 3 → 4 | 7 → 4 |
| 78-50 | QE-PU | 4 → 2 | 5 → 2 |
| A324-07-60 | *324-DI-RA | 5 → 2 + J | 4 → 2 |
| 59-28 + 123 | TA-I + AROM | 6 → 2 + J | 6 → 2 |
| 08-26 | A-RU | 7 → 4 + E | absent |
| 08-41 | A-SI | absent | 2 → 3 |

Six matches by sequence, only two by row position. DI-NA-U moves from third to last while keeping 4. QE-PU keeps 2. The two entries carrying an extra J on a both have 2 on b. This is an internal parallel list. Different headings leave the units and transaction types open. Neither the two unmatched labels nor the two sides can be treated as translations. A repeated label need not identify a particular person.

### Does KU-RO (AB81-02) count entries or sum quantities?

| Selected block | Quantities | Written result | Discriminates? |
|---|---|---|---|
| [HT 88](https://lineara.eu/documents/HT-88/), lines 3–5 | six ones | 6 | No |
| [HT 94b](https://lineara.eu/documents/HT-94b/), lines 1–3 | five ones | 5 | No |
| [HT 117a](https://lineara.eu/documents/HT-117a/), lines 1–6 | ten ones | 10 | No |
| HT 9b, lines 2–6 | 3 + 3 + 8 + 2 + 2 + 2 + 4 | 24 | Yes |
| [HT 85a](https://lineara.eu/documents/HT-85a/), lines 2–6 | 12 + 12 + 6 + 24 + 5 + 3 + 4 | 66 with uncertainty in the total line | Yes, conditional on reading |

The first three blocks include KI-RO in their headings. Earlier quantities on HT 88 and subsequent entries on HT 94b and HT 117a fall outside these blocks. The two seven-entry lists distinguish summation from row count. The three unit lists help locate boundaries. Calling KI-RO a deficit requires a separate test. [Ruth Palmer, 1995](https://electronicsandbooks.com/edt/manual/Magazine/A/Aegaeum%20US/Aegaeum%2012%20%281995%29.%20Politeia.%20Society%20and%20State%20in%20the%20Aegean%20Bronze%20Age/Palmer.pdf#page=4) discusses the limits of comparison with Mycenaean Greek o-pe-ro.

### A larger scope on HT 122

[Face a, line 8](https://lineara.eu/documents/HT-122a/) ends KU-RO 31, KU-DA 1. [Face b, lines 5–6](https://lineara.eu/documents/HT-122b/) ends KU-RO 65, PO-TO-KU-RO 97. Taking the damaged lists' written subtotals as inputs gives 96. Including the separate unit produces 97, as [previously observed](https://www.geography.tsu.ge/index.php/linguistics/article/download/11364/11664/21519#page=10). This supports a grand total here. The subtotal inputs remain unverified and KU-DA remains untranslated.

### Preserve the residual before assigning fractions

- [HT 13, Mnamon](https://mnamon.sns.it/index.php?id=19&lang=en&page=Esempi) records 5[ ] J[ ], 56, 27 J, 18, 19, 5 against 130 J. Counting both input Js gives written minus computed = −J. Setting aside the damaged first J for sensitivity gives zero for every J. Neither reading determines a positive value.
- HT 9a displays A732 (X) after 5 and J E after 31. With X independent, the residual is 2 − J − X. Taking X as the same additive J + E cluster gives 2 − 2J − E. Under that assumption the final 31 requires 2J + E = 2. Using 30 before the reported added stroke requires 2J + E = 1. At E = ½ these imply J = ¾ and ¼ respectively. [Facchetti, Again on Linear A Metrograms J and E](https://www.academia.edu/2627486/_AGAIN_ON_LINEAR_A_METROGRAMS_J_AND_E_Giulio_Facchetti_in_Kadmos_51_2013) discusses both alternatives. The stroke and treatment of the compound sign matter to the inference.

### Next test

Look for the same sign group in independently identified assessed, delivered and outstanding quantities with compatible units. Predict the third from the first two before inspecting it. Compare against shuffled labels within the same account. Keep both faces together when withholding a tablet. HT 9 demonstrates the matching method but supplies no independent identification of those three roles.

<details><summary>Reproduce the arithmetic and sign matches in JavaScript</summary>

Each test reports tablet, sum agreement and count agreement. Positions are one-based with zero for absent. Inputs are manually transcribed above.

```js
(() => {
  const lists = [
    ["88", Array(6).fill(1), 6], ["94b", Array(5).fill(1), 5],
    ["117a", Array(10).fill(1), 10], ["9b",[3,3,8,2,2,2,4],24],
    ["85a",[12,12,6,24,5,3,4],66]
  ];
  const sum = a => a.reduce((x,y)=>x+y,0);
  const A = ["03-45","A306-69","07-06-10","78-50","A324-07-60","59-28-123","08-26"];
  const B = ["03-45","08-41","A306-69","A324-07-60","78-50","59-28-123","07-06-10"];
  // residual vectors use [whole units, J, E, X] where X denotes A732
  const residual = (total, rows) => total.map((v,i)=>v-sum(rows.map(r=>r[i]||0)));
  return {tests:lists.map(([id,a,t])=>[id,sum(a)===t,a.length===t]),
    positions:A.map(x=>B.indexOf(x)+1), ht122:[97-31-65,97-31-65-1],
    ht13:residual([130,1,0,0],[[5,1],[56],[27,1],[18],[19],[5]]),
    ht9a:residual([31,1,1,0],[[5,0,0,1],[10],[4],[2],[2,1],[2,1],[4,0,1]])};
})()
```

</details>
