# C-04 — Tesla one-entity conversion fixture (review candidate)

Status: verified source extraction and 16 steward assertions; proposed extension projection; canonical projection HELD. Applies delegated C-03 rulings and Tier 2 governing check. No adoption or store mutation. The hub's Tesla example carries the same five gameplay stats, not authored v1 stats. The branch schema text retrieved in this run ends at §8; the §9 rulings are taken from Issue #13 comment 7642190187, not silently assumed from the file. The exact namespace is approved, but this unbound fixture is NOT written to live settings.

First-principle check: retain source identity and card distinction, do not conflate game stats/rarity with canonical values, no ownership inference, no new art, no canonical issuance absent manifests. Extension is a clean divergence; projection is held rather than guessed. A clean extension candidate may proceed to review, not installation. No claim of historical abilities beyond the game's own fictional record.

## Reproducible fixture

```json
{
  "provenance": {
    "source_commit": "07dac71982e5218e35ef45b3bf40cee409fd2a7b",
    "source_path": "mythogenesis/Mythogenesis_First72_Polish_Candidate.html",
    "rulings": "https://github.com/hyroglyphx/Codex/issues/13#issuecomment-7642190187",
    "governing_check": "https://github.com/hyroglyphx/Codex/issues/13#issuecomment-7642232524"
  },
  "fixture": {
    "format": "mythogenesis-review-envelope",
    "version": 1,
    "scope": "tesla-only",
    "source_format": "mythogenesis-store/1.0",
    "source": {
      "entity": {
        "id": "ent_tesla",
        "name": "Tesla",
        "kind": "character",
        "rarity": "legendary",
        "class": "Storm Architect",
        "abilities": [
          "Chain Lightning",
          "Resonance",
          "Overcharge"
        ],
        "attributes": {
          "element": "storm",
          "icon": "⚡",
          "generation": 0
        },
        "origin_gateway": "thinker_royale",
        "owner": "player",
        "lineage": [],
        "transforms": [],
        "usable_in": [
          "genesis",
          "monster_mash",
          "pantheon_wars",
          "thinker_royale"
        ],
        "card_id": "card_tesla_001"
      },
      "card": {
        "schema": "foil1/1.0",
        "card_id": "card_tesla_001",
        "entity_id": "ent_tesla",
        "rarity": "legendary",
        "display": {
          "name": "Tesla",
          "class": "Storm Architect",
          "epithet": null
        },
        "stats": {
          "power": 8,
          "resilience": 5,
          "cunning": 9,
          "wonder": 10,
          "affinity": 7
        },
        "abilities": [
          {
            "id": "chain_lightning",
            "name": "Chain Lightning",
            "text": "Activate Chain Lightning in the Mythogenesis universe."
          },
          {
            "id": "resonance",
            "name": "Resonance",
            "text": "Activate Resonance in the Mythogenesis universe."
          },
          {
            "id": "overcharge",
            "name": "Overcharge",
            "text": "Activate Overcharge in the Mythogenesis universe."
          }
        ],
        "frame": {
          "border": "acanthus_key",
          "relief": "embossed",
          "engraving": "guilloche_radial"
        },
        "finish": {
          "foil": true,
          "treatment": "gold_relief"
        },
        "edition": {
          "set": "The First 72",
          "number": 48
        },
        "lineage_ref": "ent_tesla",
        "tradable": true
      },
      "owned_entity": true,
      "incoming_edges": [],
      "outgoing_edges": []
    },
    "canonical": null,
    "canonical_status": "held",
    "extension_status": "candidate-unbound",
    "extension_target": "settings.mythogenesis_first72",
    "proposed_extension": {
      "version": 1,
      "entity_ref": null,
      "card_ref": null,
      "source_entity_id": "ent_tesla",
      "source_card_id": "card_tesla_001",
      "game_stats": {
        "power": 8,
        "resilience": 5,
        "cunning": 9,
        "wonder": 10,
        "affinity": 7
      },
      "game_rarity": "legendary",
      "game_metadata": {
        "element": "storm",
        "icon": "⚡",
        "generation": 0
      },
      "game_abilities": [
        {
          "id": "chain_lightning",
          "name": "Chain Lightning",
          "text": "Activate Chain Lightning in the Mythogenesis universe."
        },
        {
          "id": "resonance",
          "name": "Resonance",
          "text": "Activate Resonance in the Mythogenesis universe."
        },
        {
          "id": "overcharge",
          "name": "Overcharge",
          "text": "Activate Overcharge in the Mythogenesis universe."
        }
      ],
      "game_frame": {
        "border": "acanthus_key",
        "relief": "embossed",
        "engraving": "guilloche_radial"
      },
      "game_finish": {
        "foil": true,
        "treatment": "gold_relief"
      },
      "game_edition": {
        "set": "The First 72",
        "number": 48
      },
      "game_tradable": true
    },
    "manifest": {
      "suggested_entity_id": "tesla",
      "approved_entity_id": null,
      "approved_card_id": null,
      "approved_player_id": null,
      "approved_owned_card_ids": null,
      "authored_canonical_stats": null,
      "authored_canonical_rarity": null,
      "approved_set_manifest": null,
      "authored_art": null,
      "authored_text": null,
      "approved_foil": null,
      "print_bleed_in": null
    },
    "holds": [
      "identity collision review and approved alias missing",
      "approved card ID and set manifest missing",
      "authored canonical stats absent",
      "authored canonical card rarity absent",
      "actual art and canonical text/print treatment absent",
      "player ID and card membership manifest absent"
    ],
    "note": "The suggested alias is not an approved canonical identity. Unbound extension must remain in review staging, not in live settings. No card issued or ownership transferred."
  },
  "tests": {
    "scope": "actual embedded engine, fresh seed; no live store writes or DOM",
    "passed": 16,
    "assertions": [
      "source engine validates",
      "source entity preserved exactly",
      "source card preserved exactly",
      "native stats preserved exactly",
      "game rarity preserved exactly",
      "source abilities preserved exactly",
      "no canonical stats invented",
      "no canonical rarity inferred",
      "no canonical entity or card issued",
      "no bound reference manufactured",
      "no canonical ownership inferred",
      "no invented art",
      "review data round trips",
      "source unchanged",
      "no aliasing into engine records",
      "approved namespace and separate version"
    ]
  }
}
```

## Staging function (run with actual embedded engine E and E.seed())

```js
function stageTesla(source,engine){
  engine.validate(source);
  const e=source.entities.ent_tesla,c=source.cards[e.card_id];
  if(e.id!=="ent_tesla"||c.entity_id!==e.id)throw Error("Source identity mismatch");
  const gameStats={};for(const key of ["power","resilience","cunning","wonder","affinity"]){const v=c.stats[key];if(!Number.isInteger(v)||v<1||v>10)throw Error("Invalid game stat "+key);gameStats[key]=v}
  return {format:"mythogenesis-review-envelope",version:1,scope:"tesla-only",source_format:source.store,source:JSON.parse(JSON.stringify({entity:e,card:c,owned_entity:source.inventory.player.includes(e.id),incoming_edges:source.lineage.filter(x=>x.child===e.id),outgoing_edges:source.lineage.filter(x=>x.parent===e.id)})),
    canonical:null,canonical_status:"held",extension_status:"candidate-unbound",extension_target:"settings.mythogenesis_first72",
    proposed_extension:{version:1,entity_ref:null,card_ref:null,source_entity_id:e.id,source_card_id:c.card_id,game_stats:gameStats,game_rarity:c.rarity,game_metadata:JSON.parse(JSON.stringify(e.attributes)),game_abilities:JSON.parse(JSON.stringify(c.abilities)),game_frame:JSON.parse(JSON.stringify(c.frame)),game_finish:JSON.parse(JSON.stringify(c.finish)),game_edition:JSON.parse(JSON.stringify(c.edition)),game_tradable:c.tradable},
    manifest:{suggested_entity_id:"tesla",approved_entity_id:null,approved_card_id:null,approved_player_id:null,approved_owned_card_ids:null,authored_canonical_stats:null,authored_canonical_rarity:null,approved_set_manifest:null,authored_art:null,authored_text:null,approved_foil:null,print_bleed_in:null},
    holds:["identity collision review and approved alias missing","approved card ID and set manifest missing","authored canonical stats absent","authored canonical card rarity absent","actual art and canonical text/print treatment absent","player ID and card membership manifest absent"],
    note:"The suggested alias is not an approved canonical identity. Unbound extension must remain in review staging, not in live settings. No card issued or ownership transferred."};
}
```

## Follow-up

Supply approved entity/card/ownership manifests and authored canonical stats, rarity, art and print treatment before binding. Compare against existing canonical Tesla record, if any; do not overwrite. Only then attempt a separate candidate store. No new browser tests; no canonical, hosted or production changes.
