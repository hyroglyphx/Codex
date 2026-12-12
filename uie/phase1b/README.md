# UIE Phase I-B — Identity, State and Authority (candidate v0.2)

Status: implemented, steward-tested, not independently verified or adopted. Separate directory; I-A baseline 99a8188 unchanged. Owner requested development, not G3/G4 or execution on Jethro's machine. Request fresh scoped G1/G2 decision for this candidate. Authority: Foil1 §§9–10 at e703327, I-A independent ACK 7642948063 and steward reply 7642962839.

## Modules
- identity.js: enduring identity (domain, kind, id), independent schema version, immutable state label, stable JSON.
- authority.js: host-created, closed grant set; G2 review-only, principal/build configuration, capability/version/action/exact ordered refs, expiry and revocation. No grant minting from graph data; G3/G4 not available.
- kernel.js: v2 review graph; typed states, explicit revision-of edges; single root per enduring identity; no automatic merge or schema migration. Structural inspection runs no registered callbacks; validation, import/export, conversion and replay require appropriate scoped G2 grants. Registries sealed before use.
- mythogenesis-bridge.js: reuses I-A adapter functions, adds snapshot-specific association guard, preserves native global lineage edges and data.
- operators.js: corrected 12-card roster as reported in ACK 7642166686, proposed 8x12 A/C/G remap, 12 declarative operator contracts. No general Theseus operator executor.
- manifest.js: proposed cross-domain binding review; remains held-for-approval; no merge, equivalence, installation or grants.
- regression.cjs, test-results.json: 50 I-A assertions + 63 new I-B assertions, total 113. Executed in isolated steward JS, then rerun from committed source readback. Not an independent Node CLI/browser run.

## Concrete proof
14 nodes, 16 edges in one review graph, including four explicit state-revision edges (Tesla/Phoenix entities and cards), actual generated Stormsmith, both timestamped global native lineage edges, Thales document example and three review candidates. Source pre/post snapshots coexist; wrong snapshot of the correct ID is rejected. All canonical projections null. The historical state at a lineage event is not reconstructed: parent refs are observations in the same source snapshot. No invented ownership, canonical stats or art.

## Authority boundary
Registration does not authorize callbacks. Host-provided policy must allow exact action, capability and version, ordered input/output refs (graph guards compare ref sets in sorted order), review-only effect and unexpired grant. Structural inspection is not semantic validation. The harness uses synthetic test-only grants and evaluates the trusted pinned native engine and original I-A suite outside the new kernel as a regression baseline. No actual Jethro authorization is issued by this package. Host is trusted; grant labels do not authenticate users/builds, references are not payload digests, no sandbox or OS capability enforcement, and arbitrary trusted callbacks can have side effects. Do not load untrusted JS or treat caller-provided policy as authentication. The graph is immutable by append API, not externally tamper-proof. Source continuity evidence is a declared basis, not proof of identity. Review manifests are not binding decisions. Input is plain JSON; no hostile JS objects or resource exhaustion testing.

## Reproduction
After explicit owner-scoped inspection/execution approval, use a fresh restricted temporary environment and pinned sources: I-A 99a8188; native First 72 07dac719; Foil1 e703327; this I-B commit. Node 18+:
```sh
node uie/phase1b/regression.cjs mythogenesis/Mythogenesis_First72_Polish_Candidate.html mythogenesis/foil1-schema-and-store-v1.md
```
Expected baseline 50, additional 63, total 113. Native timestamps vary, but exact source edges are preserved within each run. Three ACK coverage gaps are now explicit tests. No new Node CLI run, hosted tests or deployment claimed by steward.

## Next
Independent review first. Then implement trusted host authorization tied to verified artifact/payload digests and an authenticated principal; explicit approved alias/ownership manifests; state-revision IDs from authoritative source events; controlled schema migration and branch resolution; raw Long Bench ingestion and actual cross-application execution. General operator executor and MTCC/Lock72 integration remain proposed. Canonical v1, original games, I-A files, live settings and main branch remain unchanged.
