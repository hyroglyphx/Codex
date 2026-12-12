# UIE — Stage I development wrap and re-entry handoff

Status: **development checkpoint frozen; I-A and I-B independently verified as reported; not adopted or deployed.** Owner requested a wrap for this stage to pivot to a different project. This is a documentation-only handoff, not an authorization or a release of production code.

## Frozen baselines

| Baseline | Pinned commit | Verification |
|---|---|---|
| I-A foundational kernel | 99a8188b24f46589c552312e148be460d015000c | 50/50 twice, independent ACK 7642948063 |
| I-B identity/state/authority | dee84131d2e5fcc67d196b41bb58e9016c9a1109 | 113/113 twice (50 original + 63 additional), independent ACK 7643259475 |
| First 72 native engine | 07dac71982e5218e35ef45b3bf40cee409fd2a7b | dependency |
| Foil1 governing specification | e703327d1955422689262ddd5f3316ac4750f45d | dependency; §§9–10 |

I-B ACK reports clean-environment and network-isolated runs, identical submitted results, no failures, I-A files byte-identical, all three I-A coverage gaps tested, and independent authority probes passing. See https://github.com/hyroglyphx/Codex/issues/13#issuecomment-7643259475.

## Accepted findings and limits

- Roster erratum: I-B operators.js entry VI says "Sinis"; the corrected card title is **"Sinis and the Bent Pines"**, operator Stored-Energy Reversal. The existing roster assertion misses this label. Carry the erratum forward; do not mutate the frozen tested code or claim a new verified build. All 96 A/C/G cells remain proposed; the matrix assertion checks structure, not meaning.
- Continuity evidence is declared, not authenticated. Fabricated continuity can pass.
- A consistent content forgery can pass; authority is scoped to references rather than verified content fingerprints. This is a trust-model limit, not a claim of cryptographic integrity. Never use the present kernel as an authentication, untrusted-code or production security boundary.
- I-B demonstrates immutable state references through the append API and logical scoped G2 execution, not a tamper-proof database or authenticated principal service.
- No canonical issuance; no live settings, main-branch, original game or production changes. No raw Long Bench import or actual independent application transfer demonstrated.

## Stage exit decision

Stop feature work here. The useful outcome is a reproducible research/development substrate and a documented boundary, not a finished universal interoperability service. Do not make completion of I-C/I-D/I-E a prerequisite for starting a different project. Keep Issue #13 available for later re-entry; no automatic follow-on execution.

G1/G2 completed for the respective scoped runs only. G3 adoption and G4 integration/deployment remain untouched. No grant carries forward to any new build or project. The owner may use the adopted governing principles in a new project without importing or executing these candidate modules.

## Parked backlog (not active assignments)

1. I-C: bind authorization to authenticated principals, verified build and input/output payload digests, trusted continuity evidence and explicit approved identity/ownership manifests. Add adversarial content substitution and forged continuity tests before any security-sensitive integration.
2. I-D: fix exact Sinis label and full roster regression, independently review the proposed 96-cell matrix; implement typed operator execution with explicit invariants and residue. MTCC/Lock72 mappings remain proposals until validated.
3. I-E: inspect actual raw Long Bench and other independent app sources, execute real adapter transfers, confirm storage and rollback; no invented field mappings or premature canonical issuance. Five Foil1 §8 owner rulings remain open.
4. Later gameplay: Labyrinth of Becoming and Monster Mash, deferred as requested by the earlier priority decision.

## Re-entry rule

Resume from the pinned baselines only when the owner requests it. First select a bounded task from the backlog and establish its acceptance tests and authority. Separate new candidate files/revisions from verified baselines, and require a fresh scoped G1/G2 decision before independent execution. No need to reopen the previous stage simply to apply its conceptual lessons.

**Standing invariant (adopted ecosystem-wide): Compatibility does not require equivalence. Divergence does not require disconnection.** Tier 2 steps return to first principles. Capability does not itself confer authority.
