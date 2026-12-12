# Mythogenesis — Prototype Interoperability Audit

**Date:** Dec 11, 2026 (evening)
**Question:** what do the existing prototypes already carry that the Mythogenesis shared entity format needs, and what has to be built?
**Hub:** Mythogenesis development hub (`mythogenesis` space) — the audit the hub flags as its open next step ("Not yet done").
**Status:** audit complete; hub flag to be flipped on delivery.

## Method and scope

Each prototype below was read in its own source, not judged from its description. Where a judgment rests on a page rather than on code, that is stated — a page claim is not a data-model finding.

Sources opened:
- `~/workspace/games/long-bench/long-bench.html` + `README.md` (card data, stats, persistence)
- `~/workspace/embercamp/embercamp.html` (traveler, animal, item, event records; save path)
- `~/workspace/games/mod-72-field/mod-72-field.html` (head + structure)
- Live page `https://modularmath.org/games/thinker-party-modular-deliberation-engine/` (fetched Dec 11, 2026, 7:08 PM CST — concept text only; the embedded game itself was not inspected)
- `~/workspace/jethro-campus/launch-kit/ENTRANCES.md`, `NOW-3-theseus-cards.md` (Foil1; Theseus cards)
- `~/workspace/your_files/theseus-operator-cards.pdf` (12-operator corpus; dressed rebuild Dec 11, 2026)
- `~/workspace/your_files/operator-indexes-2026-12-10.md` (operator corpus — searched for the eight named transforms)
- Workspace inventory: `~/workspace/games/` (long-bench, mod-72-field only), `~/workspace/ts-spaces/` game spaces (mancala, ancient-tongues, mathematical-modeling-app, top-100-words-recall, monas-translation-drill-down, ludus-intake-prototype, common-hours-combinatorial-flow)

## The shared format under test

From the hub's Entity Format section. Every entity carries: `id`, `name`, `kind` (creature / character / substance / power / artifact / phenomenon), `origin_gateway`, `owner`, `class`, `abilities[]`, `attributes{}`, `lineage[]` (parent + operator + via_gateway), `transforms[]`, `card {architecture: "Foil1", foil}`, `usable_in[]` (default all four gateways).

## Findings

### 1. Long Bench → Pantheon Wars (collection) — CARRIES OVER with an adapter

The strongest existing prototype, and the only real collection system. Single-file, offline, iPhone Safari tested.

- **Already has:** stable string `id` per card (`"pingala"`, …); `name` + epithet; `set` (greek / transmission / operators / scribes); rarity tier (Common 55% / Rare 27% / Epic 13% / Legendary 5%); **five stats 0–99** (RIGOR / INSIGHT / CHAOS / REACH / ENDURANCE); lore / quirk / fact per card; pack opening with no-duplicates collection; goals with `reqs` naming card ids; upgrades and themes; persistence in `localStorage` under `long_bench_v1`.
- **Maps to:** `id` ✓, `name` ✓, `kind` = character (all 40) ✓, `attributes` ← the five stats ✓, `card` ← rarity + set + art ✓ (the Foil1 visual language lives here in spirit; see §6).
- **Missing:** `abilities[]` (stats are not abilities — no card has a named power); `lineage[]` (no card records what it was combined or bred from); `transforms[]`; `origin_gateway`; `usable_in[]`; `owner` (collection is single-player local, no owner field).
- **Verdict:** adapter, not rebuild. A Long Bench card converts to a shared entity by a fixed mapping (stats → attributes, rarity/set → card, kind = character). The adapter is small; the missing fields are additive, so no existing data has to be restructured.

### 2. Thinker Party → Thinker Royale (adventure) — CARRIES OVER at concept level; code unverified

Live at `modularmath.org/games/thinker-party-modular-deliberation-engine/`: "Assemble a council of mathematical perspectives, assign them to four interdependent research rooms" (Eta, Gamma, Theta, Zeta), "pair resonances, adjacent-room bridges," "publish research seasons that preserve discoveries and permanently strengthen future novelty."

- **Maps to Thinker Royale directly:** recruit minds (assemble a council) ✓ conceptually; develop abilities (rooms, affinities, seating limits) ✓ conceptually; quests (research seasons) ✓ conceptually.
- **Caveat:** this verdict is concept-level. The live page text was read; the embedded game ("Launch full screen") was not inspected, so no claim is made about its internal data model — whether its thinkers carry ids, abilities, or persistent records is **unverified, not absent**. That inspection is a follow-up, not assumed.
- **One structural note:** its thinkers are habits of thought (axiomatic foundations, symmetry, analysis…), explicitly "not… historical people literally." The hub's roster (Tesla, Diogenes, Archimedes, Da Vinci…) is historical persons with classes. The two rosters are compatible but not identical — the shared format's `class` field is where the difference lands, and it needs a ruling, not an assumption.
- **Verdict:** carry the concept over; verify the embedded data model before writing the adapter.

### 3. Embercamp → Expedition / shared inventory — CARRIES OVER with an adapter

"A quiet road game," single-file, `localStorage` save. The closest thing in the workspace to recruitable characters plus a shared inventory.

- **Already has:** traveler records with stable ids — `{id: "wren", name: "Wren", trade: "the Cook", keepsake: "Ladle", base, upBase, recruit}` (Wren, Tomas the Lantern-Keeper, Pell the Mapmaker, Sella the Beekeeper); animal companions with ids (Biscuit the cat, Vesper the owl, Magistrate the tortoise); items with ids (Kindling, Second Supper, Ember Charm, Honeycomb, Paper Firecracker, Old Coin, Smooth Stone); road events (a Grumbly Badger).
- **Maps to:** `id` ✓, `name` ✓, `kind` ← traveler / animal / item (a real kind taxonomy, the only one besides Long Bench's) ✓, `attributes` ← trade / keepsake / base / costs ✓ (roughly), `origin_gateway` ← embercamp as a place of origin, arguably.
- **Missing:** `abilities[]` (travelers have rates, not powers); `lineage[]`; `transforms[]`; `card` (no card representation); `usable_in[]`.
- **Verdict:** adapter, not rebuild. Its id/name/kind shape is already the closest to the shared format in the workspace. It is also the natural home of the Expedition mode: the road, the recruits, and the inventory already exist.

### 4. Genesis (discovery) — NO PROTOTYPE

No combination engine exists anywhere in the workspace inventory. Nothing combines two entities into a third, and nothing holds a discovery graph. The `~/workspace/games/` directory holds only Long Bench and Mod-72 Field; no game space implements combining. **Greenfield.** Phase I is a build, not an adaptation — which is consistent with the hub's phasing (Genesis first), but the hub should say so plainly: there is nothing to audit into Genesis.

### 5. Monster Mash (creation) — NO PROTOTYPE

No creature builder, drawing surface, breeding, or mutation system exists in the workspace. **Greenfield.** The nearest material is Embercamp's traveler/animal records (things with ids that could be bred) and Long Bench's card art pipeline — raw material, not a prototype.

### 6. Foil1 — visual language only; the data schema does not exist yet

Foil1 is attested as a **visual language** ("Foil1 visual language for future rarity tiers," `ENTRANCES.md`; "Foil1 visual language" as a reusable asset of the Theseus cards, `NOW-3-theseus-cards.md`). No Foil1 data schema was found — no field list, no card-record definition, no file defining what a Foil1 card *is* as data.

- The hub's `card: {architecture: "Foil1", foil: true}` therefore names a look, not a structure. Before any gateway can write a `card` field, Foil1 needs a data definition (which fields a card carries beyond the entity record: rarity, set, art reference, foil state).
- **Verdict:** define the schema; do not treat the visual language as the architecture.

### 7. The eight transforms are proposed, not grounded

The hub names the Evolution operator set as inversion, reflection, fusion, amplification, recursion, bifurcation, compression, transmutation. A search of the operator index (`operator-indexes-2026-12-10.md`) finds recursion, compression, bifurcation, and inversion only as passing research terms — not as a defined transformation system. The Theseus corpus (12 operators: Procrustes / Metric Violence, Ariadne's Thread / External Path Memory, The Black Sail / State-Report Failure, Sciron's Cliff / Edge Asymmetry, Periphetes' Club / Capability Capture, Sinis / Stored-Energy Reversal, and six further — print-ready, dressed rebuild Dec 11, 2026) is the real operator material, but **no mapping exists from the eight named transforms to Theseus operators**. The hub's claim that "our operator corpus becomes a genuine differentiator" is directionally right and currently unbuilt: the mapping table is the work.
- **Verdict:** write the mapping (eight transforms × twelve Theseus operators, with gaps named where a transform has no operator) before the Evolution Lab treats the set as settled.

### 8. No shared persistence exists

Each prototype saves to itself only: Long Bench → `localStorage` key `long_bench_v1`; Embercamp → its own `localStorage` save. There is no shared inventory store, no cross-game read, and no `usable_in` enforcement anywhere. Shared inventory is currently a hub statement, not a mechanism. The store itself (proposed key: `mythogenesis_v1`) is a small build, but it has to exist before any migration demo is real.

## Coverage matrix

| Shared-format field | Long Bench | Thinker Party | Embercamp | Genesis | Monster Mash |
|---|---|---|---|---|---|
| `id` | ✓ | ? (unverified) | ✓ | — | — |
| `name` | ✓ | ✓ concept | ✓ | — | — |
| `kind` | ✓ (character) | ? | ✓ (traveler/animal/item) | — | — |
| `origin_gateway` | ✗ | ✗ | ~ (implicit) | — | — |
| `class` | ✗ | ~ (rooms, not classes) | ✗ (trade instead) | — | — |
| `abilities[]` | ✗ (stats, not powers) | ? | ✗ (rates, not powers) | — | — |
| `attributes{}` | ✓ (five stats) | ? | ✓ (trade/keepsake/costs) | — | — |
| `lineage[]` | ✗ | ✗ | ✗ | — | — |
| `transforms[]` | ✗ | ✗ | ✗ | — | — |
| `card {Foil1}` | ~ (visual only) | ✗ | ✗ | — | — |
| `usable_in[]` | ✗ | ✗ | ✗ | — | — |

✓ has it · ~ partial or implicit · ✗ missing · ? unverified · — no prototype

## No mapping (checked, not assumed)

- **Mod-72 Field:** a residue-field exploration surface, not a game; no entities, no mapping.
- **Mancala, Go board:** abstract games with no entities; no mapping.
- **Ancient Tongues, Top 100 Words Recall, Monas Translation Drill-Down, Mathematical Modeling App:** learning tools; no entities, no mapping.
- **Thinker-sieve skill** (`local-thinker-sieve`): a bench of historical thinkers formalized as analytical parsers — not a game, but the nearest thing to a roster-and-lens system for Thinker Royale's character definitions. Worth carrying as roster material, not as a prototype.

## Recommended build order

Consistent with the hub's four phases, with the audit's findings applied:

1. **Define the Foil1 data schema + the shared store** (`mythogenesis_v1`). Without these, no gateway can write a conforming entity. Smallest load-bearing work in the whole program.
2. **Write the Long Bench adapter** (card → shared entity). Proves the format against real data before Genesis is built.
3. **Map the eight transforms to the twelve Theseus operators**, gaps named. This is what makes the Evolution Lab's claim true instead of asserted.
4. **Build Genesis greenfield** (Phase I) on the format from step 1, with the Theseus-mapped operators as its first transform set.
5. **Inspect Thinker Party's embedded game code** before adapting it; do not write its adapter from the page text.
6. **Monster Mash greenfield** (Phase II) after Genesis proves the combiner — it needs the lineage field Genesis creates.

## Bottom line

Two of the four gateways have something real to stand on (Pantheon Wars via Long Bench, Thinker Royale via Thinker Party + Embercamp's expedition material); two are greenfield (Genesis, Monster Mash). Nothing in the workspace has lineage, transforms, abilities, or a shared store — those four fields are the actual build, and they are the same build for every gateway, which is the point of doing the format first.
