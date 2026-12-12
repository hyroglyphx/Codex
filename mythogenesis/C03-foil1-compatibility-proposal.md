# C-03 — Foil1 v1 bridge and gameplay extension proposal
Status: proposed, not adopted. Source inspected: canonical foil1-schema-and-store-v1.md at 40ad5a11 and First 72 polish candidate at 07dac719. Executed the actual embedded engine in an isolated JS environment, seeded and called its validator. No DOM or live storage tests performed.

## Source observations (verified by steward)
```json
{
  "entities": 72,
  "cards": 72,
  "owned": 23,
  "edges": 2,
  "noncanonicalRarity": 10,
  "missingArt": 72,
  "missingCanonicalVersion": 72,
  "missingEntityVersion": 72,
  "noncanonicalEntityAttributes": 72,
  "noncanonicalClass": 53,
  "missingCanonicalStats": 72,
  "sourceRarities": {
    "common": 17,
    "rare": 11,
    "epic": 21,
    "uncommon": 9,
    "legendary": 13,
    "mythic": 1
  }
}
```
The engine's own validator passes; that is not Foil1 conformance. The counts concern a fresh seed only.

## Decision proposal
Keep canonical v1 authoritative. Use a separately versioned gameplay extension in settings under a reserved namespace, provisionally settings.mythogenesis_first72 (owner approval required). Canonical entities and cards remain authoritative for identity, canonical attributes, ownership and snapshots. Game-only values are keyed by canonical entity/card ID, not embedded in numeric attributes. Never read or overwrite the existing First 72 save as mythogenesis_v1. The review envelope is a staging format only, not a canonical store. No automatic conversion or schema amendment.

| First 72 source | v1 projection / extension policy |
|---|---|
| ent_* / card_* | Explicit stable alias manifest; reuse canonical entity ID for known identities only after collision review; card IDs allocated by approved set manifest, never by mutable array order |
| snake_case gateways | Exact map genesis→genesis, monster_mash→monster-mash, pantheon_wars→pantheon-wars, thinker_royale→thinker-royale; reject unknowns |
| owner world/player; inventory.player entity IDs | world→null candidate; player→explicit player ID only if ruled; entity ownership does not imply ownership of every print; explicit card-ID membership manifest; hold trading |
| class null on noncharacters | Require authored class, or explicit nullable-class amendment; no silent placeholder |
| rarity on entity and card | Canonical rarity belongs to card; preserve source six-tier rarity in extension. Four shared names may map directly, uncommon/mythic require owner-approved mapping or hold. No silent downcast |
| 1–10 power/resilience/cunning/wonder/affinity | Preserve exactly as game stats. Do not multiply by 10 and call it rigor/insight/chaos/reach/endurance/pwr. Canonical stat values need authored mapping or separate ruling for unscored cards |
| attributes element/icon/generation/recipe | Preserve as namespaced gameplay metadata, not canonical numeric map |
| card display, frame, finish, edition, tradable | Preserve in extension; map display only where compatible. Require manifest for set/number/total, explicit art, text, foil, print and version; no art fabricated; keep unresolved bleed null |
| entity ability names + card ability objects | Canonical ability names from entity; snapshot must equal entity abilities. Preserve gameplay descriptions and IDs separately; any source card subset is a view, not canonical snapshot |
| global lineage edges | Canonical child lineage from global edges with exact at timestamp and remapped parent/gateway; verify local mirrors agree, reject dangling parents |
| parent.transforms objects pointing to children | Outgoing descendant adjacency retained in extension; canonical transforms strings describe operations applied to entity, derived from incoming event(s) with deduplication by verified event identity. Existing source lacks event IDs: hold ambiguity instead of guessing multiple events |
| discoveries, prototype state | Map resolvable discovery IDs; preserve recipes/events/daily/expeditions/wins/losses in extension. Never assume progression levels, pack counts or migrations |
| schema string / store string | Add canonical integer versions only to validated projections, not to relabel incompatible raw records |

## Proposed stage and gate
1. Archive entire First 72 source in lossless review envelope, never mutate it.
2. Produce a dry-run projection report: every record either ready or held with reasons; include alias manifest and provenance. No publishable card without actual art, canonical stat ruling, class and complete manifest. No mutation to existing v1 entities on collisions.
3. On approval, create a separate canonical candidate; validate cross-references, snapshots, ownership, version and full export/import. Commit atomically after confirmation; preserve pre-migration backups.
4. Runtime gateway access reads canonical entities/cards and resolves game-only stats via extension; refuse missing extension stats in combat rather than silently substituting Long Bench values. A Long Bench entity can be collected without being combat-ready.

## Executable preservation proof
Run the following against the original embedded engine (E). This only validates a reversible staging envelope; it is not the production adapter.
```js
(source)=>({format:"mythogenesis-review-envelope",version:1,source_format:"mythogenesis-store/1.0",source:JSON.parse(JSON.stringify(source)),canonical:null,status:"held-for-mapping"})
(p)=>{if(p.format!=="mythogenesis-review-envelope"||p.version!==1||p.source_format!=="mythogenesis-store/1.0")throw Error("Unknown envelope");E.validate(p.source);return JSON.parse(JSON.stringify(p.source))}
```
Executed 7 assertions: exact JSON round trip, null canonical projection, no source aliasing, no output aliasing, owned count preserved, lineage count preserved, unknown envelope version rejected.

## Owner rulings requested
Approve or reject namespaced extension; decide six→four rarity projection vs hold; decide canonical unscored-card policy, class policy, and identity/ownership manifests. Existing five open rulings remain open. Proposed immediate safe next step: use an explicit one-entity conversion fixture (Tesla) only after supplying missing canonical fields; then test a Long Bench character and Stormsmith without lossy stat mapping.

## Test scope
No browser, publishing, site, main-branch, canonical schema, or adoption changes. C-01 and C-02 have their own independent source blockers.