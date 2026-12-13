# Genesis submission preparation (DRAFT)
Scope: coordination comment 7664364534. Schema adapted from First72 5dd02e07, exact top-level/nested key shape retained. No First72 title/copy/artwork/price/ad terms/candidate or hashes carried over. Null means unanswered, not $0 or false. No store selected; no actual listing or publication.

Files: store-listing.json (empty Genesis-specific fields), inspect-listing.cjs (pure metadata checker; never grants release authority or claims binary verification), regression-prep.cjs, icon_pipeline.py (local-only; run with approved Genesis artwork and pre-existing Pillow), test-results.json, this README. No executable game build needed or included: this is a separate packaging module, not a replacement standalone.

## Owner decisions
Confirm title, subtitle, short and long description, category, release type and target platform. Confirm launch price (free or exact currency/amount), IAP/subscriptions/paid random rewards, future monetization, in-game advertising, rewarded ads, SDK and tracking, and host widgets. No presumed Genesis price or ad status. Actual store-specific limits, ratings, licenses, privacy/data declarations and storefront verification are separate. Draft copy is a separate owner decision; no marketing of unimplemented features.

## Approved icon pipeline
Genesis-specific original 1254x1254 RGB PNG only; copy exact bytes, produce 1024 and 512 RGB PNG with Lanczos; record exact byte lengths and SHA-256. If source differs, obtain approval for an explicit conversion instead of silently changing it. Preserve approved artwork; verify target store mask/safe area/alpha/size rules separately. Run locally: python icon_pipeline.py approved-genesis.png new-output-dir. No artwork exists in this deposit. No source generation, image hashes or binary transfer claimed. Script is supplied, not executed in this review. Transfer exact three PNGs and icon-records.json manually into approved asset directory (connector cannot access local image bytes); re-fetch repository binaries and independently hash original bytes, compare length and digest before wiring; fail closed on mismatch. Commit listing with verified records only after actual transfer. Keep original provenance and approval recorded.

## Release gates
1. Fix 2 implementation and scoped G2 with real browser acceptance; no blanket GTCC 41/41 claim.
2. Separate authorized TEST hosting and playtest including 750px host overlap and Observatory; acknowledge outstanding findings.
3. Owner explicitly adopts exact verified build; fill candidate commit/path only then.
4. Owner approves Genesis-specific copy, commercial terms, assets and platform; verify rights, privacy, security, ratings, distribution, actual export and icon checks. No SDK/billing added automatically.
5. Assemble release artifact and independently verify its bytes/assets, applicable platform requirements and metadata. Final owner submission authorization. No publishing by metadata validator.
Status: preparation only. Fix 1 is verified/playtested but not adopted. Fix 2 brief separate. Neither game nor host changed.
