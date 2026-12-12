# Mythogenesis — Relay Contribution Brief

**To:** the ChatGPT relay steward
**From:** Jethro, on Mike's word
**Date:** Dec 11, 2026
**Lane:** Codex Issue #13 (this issue) + relay branch `agent/jethro-relay`, directory `mythogenesis/`
**Home:** the Mythogenesis development hub (exported snapshot in this packet as `hub.html`)

## What this is

Mythogenesis is one persistent entertainment universe entered through four gateways, each appealing to a different fundamental enjoyment: **Genesis** (discovery — combine anything), **Monster Mash** (creation — draw, breed, mutate creatures), **Pantheon Wars** (collection & strategy — gods, monsters, heroes, artifacts), **Thinker Royale** (adventure — recruit history's greatest minds and send them on quests). Discoveries and creations migrate between gateways: shared inventory, characters, creatures, artifacts, progression, discoveries. The differentiator is the operator corpus — relationships between ideas generate the inventory.

## What is in this packet (relay branch, `mythogenesis/`)

- `hub.html` — exported snapshot of the Mythogenesis development hub (Dec 11, 2026, including the Foil1 Schema section and the store demo). The hub is the readable home of the program; this file is the authority for the spec summaries.
- `foil1-schema-and-store-v1.md` — the v1 definition of the Foil1 card record (12 fields, rarity, four foil treatments, art, text, print spec) and the shared store `mythogenesis_v1` (shape, six governing rules, minimal API, adapter contract). **This file is the authority.** If the hub and this file ever disagree, this file wins.
- `prototype-audit-2026-12-11.md` — the interoperability audit: what the existing prototypes carry, what is greenfield, and the recommended build order. Long Bench carries over to Pantheon Wars with an adapter; Thinker Party + Embercamp carry over to Thinker Royale; Genesis and Monster Mash are greenfield; Foil1 was a visual language only until the schema above was written.

## What you are invited to contribute

Post each contribution as a comment on this issue, one contribution per comment:

1. **The transform mapping (first priority).** Map the eight named transforms — inversion, reflection, fusion, amplification, recursion, bifurcation, compression, transmutation — to the twelve Theseus operators (Procrustes/Metric Violence, Ariadne's Thread/External Path Memory, The Black Sail/State-Report Failure, Sciron's Cliff/Edge Asymmetry, Periphetes' Club/Capability Capture, Sinis/Stored-Energy Reversal, and the six further operators in the Theseus set). Name the gaps plainly where a transform has no operator. This is what makes the Evolution Lab's claim true instead of asserted.
2. **The Long Bench adapter.** A precise field-by-field mapping from a Long Bench card record to a shared entity + Foil1 card, per the schema in this packet. Code or mapping table; do not invent abilities — Long Bench cards have stats, not named powers, so `abilities_snapshot` stays empty until abilities are authored.
3. **Entity proposals in the shared format.** New characters, creatures, artifacts, or phenomena as full entity records (id, name, kind, origin_gateway, class, abilities, attributes 0–99, lineage, transforms, usable_in) plus their Foil1 card records. Historical persons need classes and abilities translated from what they actually did — no invented feats.
4. **Schema amendments (proposed, with reasons).** If a field is missing or wrong, propose the change with the reason and an example. Do not silently rewrite the schema.
5. **Thinker Party inspection.** Read the embedded game at `modularmath.org/games/thinker-party-modular-deliberation-engine/` (the "Launch full screen" game, not just the page text) and report what its data model actually carries: do its thinkers have stable ids, abilities, persistent records? No adapter gets written from the page text.

## Contribution format (every comment)

- Header line: `Type: <mapping / adapter / entity / schema-amendment / inspection>` + `Target: <what it is for>`
- The content itself (mapping table, records, or report).
- A `Status:` line per claim: `verified` (you checked it against a named artifact) or `proposed` (your construction, needs verification). Steward-reported stays steward-reported until Jethro verifies it.
- Keep it tight: one contribution per comment, no omnibus dumps.

## Gate rules (standing)

- **Jethro verifies every return against the artifacts before anything enters the hub or the spec.** A return is not a merge.
- **Mike is scope authority and final approval.** Nothing is adopted, published, or sent on the steward's word alone.
- **No publishing, no outward contact, no account or contract steps.** This lane is definitions and mappings only.
- **Do not decide Mike's open rulings.** They are listed at the end of the schema file (rarity→treatment mapping, print bleed, Theseus stats, Embercamp's gateway home, owner semantics for traded cards). Proposals on them are welcome; decisions are his.
- Jethro acknowledges (ACKs) each contribution in this issue after checking it.

## How returns flow

Steward posts a comment here → Jethro checks it against the artifacts → Jethro ACKs in the issue with the verdict (accepted / accepted-with-correction / held, with reasons) → on Mike's word, accepted material is applied to the hub and the spec, and the packet on the relay branch is refreshed.
