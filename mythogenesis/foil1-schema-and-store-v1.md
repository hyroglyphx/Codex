# Mythogenesis — Foil1 Card Schema + Shared Store (v1)

**Date:** Dec 11, 2026
**Status:** v1 definition. Authority for what a Foil1 card *is* as data and where shared entities live.
**Follows:** the prototype audit (`mythogenesis-prototype-audit-2026-12-11.md`), which found Foil1 was a visual language only — no data schema — and that no shared store existed anywhere.
**Hub:** the Mythogenesis hub's Entity Format section summarizes this file; this file is the definition.

## Principles

1. **The entity is the truth; the card is a view.** A Foil1 card renders one entity (or one entity-state) for collection, trade, and play. Nothing that belongs on the entity (abilities, lineage, transforms) is duplicated as a separate truth on the card — the card carries *snapshots* for play, and the snapshot fields say so.
2. **Stable ids, additive fields.** Every record has a stable string id. New fields are added; existing fields are never renamed or retyped without a schema version bump and a migration.
3. **Browser-first, portable second.** The store lives in `localStorage` like Long Bench (`long_bench_v1`) and Embercamp — but localStorage is per-browser, so JSON export/import is part of the store, not an afterthought.
4. **Versioned from day one.** Every record and the store itself carry a `version`. A reader that meets a newer version refuses loudly instead of guessing.

## 1. The shared entity record (recap — the card points here)

From the hub's Entity Format section. Every entity carries:

| Field | Type | Notes |
|---|---|---|
| `id` | string | Stable, e.g. `"thales"`, `"tesla"` |
| `name` | string | Display name |
| `kind` | enum | `creature` / `character` / `substance` / `power` / `artifact` / `phenomenon` |
| `origin_gateway` | enum | `genesis` / `monster-mash` / `pantheon-wars` / `thinker-royale` |
| `owner` | string \| null | Player id; null = unowned / wild |
| `class` | string | e.g. `Storm Architect`, `PHILOSOPHER` |
| `abilities[]` | string[] | Named powers, e.g. `Chain Lightning` |
| `attributes{}` | map string→number | 0–99, e.g. the five Long Bench stats |
| `lineage[]` | object[] | `{parent, operator, via_gateway, at}` — what it was made from |
| `transforms[]` | string[] | Operators applied, from the eight-transform set |
| `usable_in[]` | enum[] | Gateways this entity may enter; default all four |
| `version` | integer | Entity-record schema version (1) |

## 2. Foil1 card record

One card = one entity-state rendered for collection and play. A card is **not** an entity; two cards may render the same entity (different sets, different foil states).

| Field | Type | Required | Notes |
|---|---|---|---|
| `card_id` | string | yes | `foil1:<set>:<number>`, e.g. `foil1:theseus:001` |
| `entity_id` | string | yes | References `entity.id`. The card is meaningless without it. |
| `set` | string | yes | Set slug, e.g. `theseus`, `long-bench-greek` |
| `set_name` | string | yes | Display name, e.g. `Theseus — Series I` |
| `number` | integer | yes | Card number within the set, 1-based |
| `total_in_set` | integer | yes | Set size, e.g. `12`, `40` |
| `name` | string | yes | Card display name (usually the entity's name) |
| `epithet` | string \| null | no | Short line under the name, e.g. `The First` |
| `cls` | string | yes | Class/operator line, e.g. `PHILOSOPHER`, `METRIC VIOLENCE` |
| `rarity` | enum | yes | `common` / `rare` / `epic` / `legendary` |
| `foil` | enum | yes | `none` / `foil` / `embossed` / `gilded` (see §3) |
| `frame_variant` | string \| null | no | Override for the border treatment; null = derived from `foil` |
| `art` | object | yes | `{kind, src, alt, artist?, plate?}` — see §4 |
| `text` | object | yes | `{hint?, lore?, quirk?, fact?, secret?, work?}` — carried from Long Bench |
| `attributes_snapshot` | object | yes | `{rigor, insight, chaos, reach, endurance, pwr}` 0–99 — denormalized for play; source of truth is `entity.attributes` |
| `abilities_snapshot` | string[] | yes | Denormalized from `entity.abilities` for card play |
| `operator` | string \| null | no | Theseus sets: the operator name, e.g. `Metric Violence` |
| `print` | object | yes | `{width_in: 2.5, height_in: 3.5, cut_guide: true, bleed_in}` — see §5 |
| `version` | integer | yes | Card-record schema version (1) |

### Rarity

The four tiers are Long Bench's, with its pack odds as the reference: Common 55%, Rare 27%, Epic 13%, Legendary 5%. Rarity is a property of the *card*, not the entity — the same entity can appear as a Common in one set and a Legendary in another.

## 3. Foil treatments (the visual language, made definite)

The dressed Theseus set is the reference for the top tier. Each tier is a *treatment*, not just a label:

| `foil` | Treatment | What it means visually |
|---|---|---|
| `none` | Flat | Flat gold rule on charcoal; no relief. The base print. |
| `foil` | Metallic | Metallic gold border + nameplate; flat field. |
| `embossed` | Relief | Raised relief field (tooled-leather texture), raised emblem. |
| `gilded` | Full relief | Everything in `embossed`, plus radial guilloché behind the emblem and acanthus corner pieces on the outer border. The Theseus dressed cards are gilded. |

### Rarity → treatment (v1 mapping, proposed)

| Rarity | Default `foil` |
|---|---|
| Common | `none` |
| Rare | `foil` |
| Epic | `embossed` |
| Legendary | `gilded` |

This mapping is a v1 proposal, not a law of nature: a Common may be printed gilded as a special, in which case `foil` is set explicitly and `frame_variant` records the occasion. **Open ruling for Mike:** confirm this mapping or change it (§8).

## 4. Art

```json
"art": {
  "kind": "data-uri",
  "src": "data:image/jpeg;base64,/9j/4AAQ...",
  "alt": "Thales measuring the Great Pyramid by its shadow",
  "artist": null,
  "plate": null
}
```

- `kind` is `data-uri` (Long Bench's pattern — base64 JPEG embedded in the record; works offline, single-file), `url` (hosted image), or `path` (workspace/site path, e.g. a generated plate in the Theseus set).
- `src` holds the data URI, URL, or path accordingly.
- `alt` is required: every card image must be describable in one line.
- `artist` / `plate` record provenance where known (generated plates name their generator + prompt seed where available).

## 5. Print spec

- Size: **2.5 × 3.5 in** (the Theseus print-and-cut size; standard trading-card size).
- Cut guides: dashed lines **5 pt outside** the face on the print sheet, as in the Theseus dressed PDF.
- Bleed: **undecided — open ruling** (§8). The Theseus dressed PDF prints the face to its edge with no bleed; a 0.125 in bleed is the usual print-shop expectation and would change the plate layout. Do not guess; rule it before the first paid print run.

## 6. Worked examples

### Theseus I — Procrustes (gilded Legendary)

```json
{
  "card_id": "foil1:theseus:001",
  "entity_id": "procrustes",
  "set": "theseus",
  "set_name": "Theseus — Series I",
  "number": 1,
  "total_in_set": 12,
  "name": "Procrustes",
  "epithet": null,
  "cls": "METRIC VIOLENCE",
  "rarity": "legendary",
  "foil": "gilded",
  "frame_variant": null,
  "art": {
    "kind": "path",
    "src": "theseus-cards-dressed/media-generation-theseus-card-i-procrustes-dressed.webp",
    "alt": "A bed and shears in raised gold relief on tooled black leather",
    "artist": "generated plate (dressed rebuild, Dec 11, 2026)",
    "plate": "I"
  },
  "text": {
    "hint": "The bed fits the guest, never the other way.",
    "lore": "Procrustes stretched the short and cut the tall to fit his iron bed.",
    "quirk": null,
    "fact": "The operator is Metric Violence: forcing a measure onto what it measures.",
    "secret": null,
    "work": null
  },
  "attributes_snapshot": {"rigor": 80, "insight": 40, "chaos": 70, "reach": 55, "endurance": 60, "pwr": 72},
  "abilities_snapshot": ["Metric Violence"],
  "operator": "Metric Violence",
  "print": {"width_in": 2.5, "height_in": 3.5, "cut_guide": true, "bleed_in": null},
  "version": 1
}
```

Note: the Procrustes `attributes_snapshot` numbers are illustrative placeholders (the Theseus set has no stats yet) — the *shape* is the definition, and a Theseus card must not ship with placeholder stats presented as real. Either score the set or ship `attributes_snapshot` empty with a ruling that Theseus cards carry no stats.

### Long Bench — Thales (Common, real record)

```json
{
  "card_id": "foil1:long-bench-greek:001",
  "entity_id": "thales",
  "set": "long-bench-greek",
  "set_name": "Long Bench — Greek",
  "number": 1,
  "total_in_set": 40,
  "name": "Thales",
  "epithet": "The First",
  "cls": "PHILOSOPHER",
  "rarity": "common",
  "foil": "none",
  "frame_variant": null,
  "art": {
    "kind": "data-uri",
    "src": "data:image/jpeg;base64,/9j/4AAQ... (as in long-bench.html)",
    "alt": "Thales measuring the Great Pyramid by its shadow",
    "artist": null,
    "plate": null
  },
  "text": {
    "hint": "A Milesian who looked at a pyramid and saw a proportion.",
    "lore": "He measured the Great Pyramid by its shadow and the moment his own shadow matched his height. Before him, the heavens were moods; after him, they were questions with answers. The bench starts with him.",
    "quirk": "Aristotle says he fell into a well while stargazing — then cornered the olive-press market and proved philosophers could be rich if they cared to be.",
    "fact": "He is credited with predicting the solar eclipse of 585 BC that stopped a war between the Lydians and the Medes mid-battle.",
    "secret": "He advised sailors to steer by the Little Bear rather than the Great: Ursa Minor turns in a tight circle around the pole, so its stars hold their bearings all night. The first philosopher's first instrument was a constellation used as a compass.",
    "work": "The Measure of the Great Pyramid"
  },
  "attributes_snapshot": {"rigor": 62, "insight": 78, "chaos": 35, "reach": 62, "endurance": 55, "pwr": 62},
  "abilities_snapshot": [],
  "operator": null,
  "print": {"width_in": 2.5, "height_in": 3.5, "cut_guide": true, "bleed_in": null},
  "version": 1
}
```

Note: Thales's `abilities_snapshot` is empty — Long Bench cards have stats, not named powers (audit §1). An adapter must not invent abilities; it leaves the array empty until abilities are authored for the card.

## 7. The shared store — `mythogenesis_v1`

### Location and shape

- **Key:** `mythogenesis_v1` in `localStorage` (browser-first, the Long Bench / Embercamp pattern).
- **Value:** one JSON object. Top level:

```json
{
  "version": 1,
  "entities": {
    "thales": { "...entity record..." },
    "tesla": { "...entity record..." }
  },
  "cards": {
    "foil1:long-bench-greek:001": { "...card record..." },
    "foil1:theseus:001": { "...card record..." }
  },
  "collection": {
    "owned_card_ids": ["foil1:long-bench-greek:001"],
    "packs_opened": 0,
    "discoveries": ["lightning"]
  },
  "progression": {
    "level": 1,
    "seasons": []
  },
  "migrations": [
    {"entity_id": "tesla", "from_gateway": "thinker-royale", "to_gateway": "pantheon-wars", "at": "2026-12-11T19:00:00Z"}
  ],
  "settings": {}
}
```

### Rules (the store enforces these; gateways may not work around them)

1. **One entity, one record.** An entity lives once in `entities`, keyed by `id`. A card never duplicates entity data except through its declared snapshots.
2. **Migration moves a reference, never a copy.** Moving an entity between gateways appends a `migrations[]` entry and appends to `lineage[]` (`{parent: <previous state>, operator: "migration", via_gateway: <destination>, at}`); the entity id does not change and no second entity is created.
3. **`usable_in` is enforced at read.** A gateway that loads an entity whose `usable_in` does not include it must refuse it, visibly — never silently drop it.
4. **Snapshots refresh on transform.** When an entity is transformed, every card rendering it refreshes `attributes_snapshot` / `abilities_snapshot` from the entity; stale snapshots are a bug, not a variant.
5. **Versioned, with migrations.** `store.version` is 1. A reader meeting a higher version refuses loudly. A version bump ships a migration function, never a silent rewrite.
6. **Export/import is part of the store.** `export()` downloads the whole store as one JSON file; `import()` replaces it after a version check. This is the portability mechanism — localStorage alone strands a collection in one browser.

### Minimal store API (language-agnostic; implement in the gateway shell)

- `load() → store` — read + parse + version-check, or return an empty v1 store.
- `save(store)` — write the whole object (stores are small; no partial writes in v1).
- `getEntity(id)`, `getCard(card_id)` — lookups; missing id is an error, not null.
- `addEntity(entity)`, `addCard(card)` — validate against the schemas above, then insert.
- `transformEntity(id, operator, via_gateway)` — apply operator, append to `lineage[]` + `transforms[]`, refresh snapshots.
- `migrateEntity(id, to_gateway)` — rule 2.
- `export() → file`, `import(file)` — rule 6.

### Adapter contract (from the audit)

- **Long Bench → shared entity:** `id` ✓, `name` ✓, `kind` = `character`, `attributes` ← the five stats + `pwr`, `card` ← rarity + set + art; `abilities[]` stays empty until authored; `lineage[]` / `transforms[]` start empty; `origin_gateway` = `pantheon-wars` (the collection gateway it feeds). The adapter is a fixed mapping — no existing Long Bench data is restructured.
- **Embercamp → shared entity:** `id` ✓, `name` ✓, `kind` ← traveler / animal / item, `attributes` ← trade / keepsake / base / costs (roughly); `origin_gateway` = `monster-mash` only by ruling — Embercamp is expedition material, and its gateway home is still open (see §8).
- **Thinker Party:** no adapter until the embedded game code is inspected (audit §2). Do not write it from the page text.

## 8. Open rulings for Mike

1. **Rarity → treatment mapping (§3):** confirm Common→none / Rare→foil / Epic→embossed / Legendary→gilded, or change it.
2. **Print bleed (§5):** 0.125 in bleed, or print-to-edge as the Theseus dressed PDF does now? Rule before the first paid print run.
3. **Theseus stats:** the Theseus set has no stats. Score it (0–99 on the five Long Bench stats), or rule that Theseus cards ship with empty `attributes_snapshot` and no stats.
4. **Embercamp's gateway home:** its travelers/animals/items feed Expedition mode — but which gateway *owns* them? `monster-mash` (creation — they are creatures/characters) or `thinker-royale` (adventure — they are a road party)? Rule it; the adapter's `origin_gateway` depends on it.
5. **Owner semantics for traded cards:** when a card is traded (Trading mode), does `owner` move on the entity, on the card, or both? Deferred to the Trading design unless ruled now.

## 9. C-03 extension rulings (Dec 11, 2026)

Authority: Mike delegated the C-03 call to Jethro, Dec 11, 2026, 20:17 CST. These are Jethro's rulings under that delegation, not Mike's own rulings; Mike can overturn any of them. They rule the C-03 extension proposal only. They adopt no content, change no canonical record, and do not close the five open rulings in §8 (rulings 1 and 5 are touched but remain open).

1. **Extension namespace — APPROVED.** `settings.mythogenesis_first72` is the designated, separately versioned gameplay-extension namespace. v1 stays authoritative and unchanged. This approves the namespace and the principle only; no specific mapping or content is adopted.
2. **Rarity — HOLD canonical projection.** No six→four projection. Uncommon and mythic are preserved exactly as game properties in the extension. A canonical card's rarity comes only from an authored manifest. (§8 ruling 1 stays open; uncommon/mythic have no treatment in it.)
3. **Unscored cards — HOLD canonical stats.** Game stats (power/resilience/cunning/wonder/affinity, 1–10) are never multiplied, renamed, or mapped onto the canonical five. No canonical card is issued for an entity without authored canonical stats; game stats live only in the extension.
4. **Class — require authored class.** Class stays required in v1. A null-class entity projected to canonical needs either an authored class or a formal nullable-class amendment. No silent placeholder.
5. **Identity / ownership manifests — explicit manifests required; trading HELD.** A canonical entity ID is reused for a known identity only after collision review; card IDs come only from an approved set manifest, never from mutable array order. Owner: `world`→`null` is the approved default for projection; `player`→explicit player ID only if ruled (still held). Entity ownership does not imply ownership of every print; card membership needs an explicit card-ID manifest. Trading is held until §8 ruling 5 is made.
6. **Stage-and-gate process — APPROVED.** Archive in a lossless review envelope; dry-run projection report (every record ready or held with reasons); separate canonical candidate; atomic commit after confirmation; pre-migration backups. No automatic conversion; no mutation of v1 entities on collision.
7. **Next step approved for the steward to attempt:** a one-entity conversion fixture (Tesla), then a Long Bench character and Stormsmith, without lossy stat mapping, under rulings 1–6. An attempt is not an adoption; the fixture returns for review like any other contribution.

Tier 2 governing check (Mike, Dec 11, 2026, 20:20 CST): "Tier 2 steps are recursively plugged back into the first principles to ensure appropriate divergence or bifurcation vs conflation or incompatibility." It applies to all extension work under these rulings; see Issue #13 comment 7642232524. A fixture that conflates is held; one that bifurcates cleanly proceeds to review.

## 10. Foundational invariant — adopted Dec 11, 2026

**Compatibility does not require equivalence. Divergence does not require disconnection.**

Formulated by the relay steward (C-04 return, Dec 11, 2026); adopted by Mike for Mythogenesis Dec 11, 2026, 20:27 CST, and extended by Mike to the broader development ecosystem Dec 11, 2026, 20:28 CST, on Jethro's viability call. Scope: Mythogenesis and the whole development ecosystem — games, tools, research lanes, publishing.

What it means here: a gameplay extension may diverge from v1 (separate versioned namespace, its own stats and tiers) and still be compatible (shared identity references, reversible staging, lossless envelopes) without ever being claimed equivalent to a canonical record; and a canonical projection may be held indefinitely without disconnecting the extension from the shared architecture. The Tier 2 governing check (§9) is this invariant applied as a test: a step that conflates is held; a step that bifurcates cleanly proceeds to review.

## What this unblocks

Audit steps 2 and 3 can now start: the Long Bench adapter (it has a target schema to map into) and the eight-transforms × twelve-Theseus-operators mapping (it has a `transforms[]` field to land in). Genesis (Phase I) builds on this store from its first entity.
