# Genesis submission preparation (DRAFT)

This package prepares Mythogenesis: Genesis for Apple first. It does not build, sign, upload, or submit the app. The frozen Fix 2 game is separate. The owner approved the listing copy, artwork, and launch terms: free, no ads, no purchases. No future monetization is planned. No final submission authorization is recorded.

## Files and checks

- `store-listing.json`: approved copy, launch settings, frozen candidate pin, and three icon records. `advertising.host_site_widgets` is text in this schema; it says none in the Apple store build. That is a packaging requirement, not a test result for the shell.
- `inspect-listing.cjs`: checks metadata only; it never verifies binary assets or grants release authority. `regression-prep.cjs` and `test-results.json` preserve the original draft-stage checks, not final submission evidence.
- The 1024, 512 and 1254 px PNGs are in this directory. On Dec 14, the checked-in files' byte counts and SHA-256 digests were independently matched to the manifest; their PNG headers confirm square 8-bit RGB. That does not verify the icon embedded in the iOS archive. Use the 1024 px export as the App Store icon input. Check the built asset and its display separately; do not rebuild approved artwork just to satisfy the historical pipeline. `icon_pipeline.py` uses Pillow ≥9.1. Retain the original and provenance for any future re-export.

## Apple Gate 4 checklist

| Area | Checked now | Still required |
| --- | --- | --- |
| Listing and commercial terms | Approved name (21 characters), subtitle (25) and description (1,080) fit Apple's 30/30/4,000 limits. Launch terms are recorded. The 200-character internal short description is not Apple's optional 170-character Promotional Text; omit it from that field rather than changing approved copy. | Choose applicable Games subcategories and territories; add support URL and current screenshots from the actual app. |
| Privacy and security | The pinned standalone contains inline scripts and uses local storage. A static scan found no literal HTTP(S) URLs and no calls named fetch, XMLHttpRequest, WebSocket or sendBeacon. This is not a runtime or shell audit. | Inspect the exact shell and all dependencies for network access, SDKs, tracking, entitlements and applicable privacy manifests. Cold-launch in airplane mode, verify local saves survive relaunch, and check actual outbound traffic separately. Only declare “Data Not Collected” if the complete app supports that answer. Provide a public privacy-policy URL. |
| Rights and ratings | Manifest records the owner's artwork choice; repository icon integrity checked. | Record source and usage rights for shipped artwork, text, fonts, and any bundled assets/dependencies. Complete Apple's age-rating and content-rights questions using the actual game and confirm export-compliance answers against the assembled app. No rating or export classification is preassigned. |
| Review readiness | Genesis is an interactive offline simulation, not a proposed link to the hosted TEST page. | [Guideline 4.2](https://developer.apple.com/app-store/review/guidelines/#minimum-functionality) still applies. On an actual iPhone, verify the locally bundled app's touch layout, safe areas, save/relaunch, and absence of site widgets. Review notes should tell the reviewer how to use the nine-step tour to research, synthesize, and transmit without an account; confirm the exact path in the build first. |

Apple references: [platform metadata](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/), [app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-compliance-information/), [privacy disclosures](https://developer.apple.com/app-store/app-privacy-details/), [age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/), and [export compliance](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance).

## Release gates
1. Fix 2 implementation and scoped G2 with real browser acceptance; no blanket GTCC 41/41 claim.
2. Separate authorized TEST hosting and playtest including 750px host overlap and Observatory; acknowledge outstanding findings.
3. Owner explicitly adopts exact verified build; fill candidate commit/path only then.
4. Owner approves Genesis-specific copy, commercial terms, assets and platform; verify rights, privacy, security, ratings, distribution, actual export and icon checks. No SDK/billing added automatically.
5. Assemble release artifact and independently verify its bytes/assets, applicable platform requirements and metadata. Final owner submission authorization. No publishing by metadata validator.
Status: Fix 2 adopted as the frozen Genesis submission candidate (G3, comment 7668069657). Implementation commit `3f919c4ce3a3a4727a04a67bc0563ff6531de1ec`; path `mythogenesis/genesis-v12/fix2/Genesis_Purpose_Workspaces_v12_Fix2.html`; actual standalone Git blob `e73d3ee60be7f10b86461df3bb22dffae45a0871`; package head `0539a538f175f9dba12a157fad7af2a5ead886f3`. Size 195,638 bytes; SHA-256 `c387850ed9c2fc30c33fb36c781480fa760a9db68275b4249fbec43dc2f64112` as independently verified in ACK 7665377857. Candidate.commit is a commit SHA, not a blob SHA (correction 7668392590). Gates 4–5 remain open. No game or host change; not submitted.
