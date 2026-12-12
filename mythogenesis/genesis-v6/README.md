# Genesis v6 — Living Civilization (candidate)

Owner direction: integrate the best micro-visualization and passive-activity ideas. Built on preserved v5 engine 873ac61ef3e9e83a1f10222212ebc2c324a3a350; earlier v3–v5 independent ACKs not present at initial inspection. Rendering only; no change to engine rules, operators, costs, archive format or state mutation. The embedded engine matches v5 and the embedded visual module matches living.js, ignoring surrounding script whitespace.

## Functional visual layer
- Eight living resource cards, showing actual balance, nominal engine rate, and up to 60 observed session samples per region; time-scaled x-axis and independent y-axis. Ambient glyphs stop when capped. Same-second observations coalesce; no invented history or historical interpolation.
- Thinker-specific geometric signatures, assigned/unassigned/capped indicators and motion based on assignment and resource capacity, not a claim that every assigned mind is conducting a project.
- Project assembly rings and accessible progress bars driven by actual job duration and remaining simulation seconds; abstract visual assembly is not a mathematical proof in progress.
- Three-region transmission network with packets at actual elapsed fractions, route labels and remaining seconds. Schematic locations, not geographic distances; simultaneously timed packets may overlap. Completed packets disappear.
- Knowledge genome maps actual occupied slots, actual per-cell capacity, local parent edges, return diamonds, received hollow glyphs and earned frontier shells. Cross-region source parentage remains in engine and detail inspector, not drawn as local edges. Institution skyline uses built/unbuilt states.
- Latest actual discovery/return/transfer/build/expansion/convergence notices. Offline restore captures pre/post state, summarizes changes rather than replaying every tick. Local state counters continue even with ambient motion paused.
- CSS reduced-motion preference and an explicit ambient-motion toggle. Static numeric/readout data remain usable. Responsive grid, no external libraries, network, audio or assets.

V6 local autosave uses a separate key; v5-format JSON archives can be imported explicitly. Session resource history and visual notices are not persisted. Simulation itself is unchanged. No autonomous research, new epochs, actual audio, animated historical scenery, arbitrary mathematical visualization or full 3D rendering added.

## Verification
35 + 61 + 56 + 74 inherited engine assertions and 44 new living-layer checks = 270/270 steward isolated JS checks. Repeated from committed embedded engine and visual module. Actual actions exercise resource history, assignment, research timers, transfer timing, institution completion, and state immutability; visual cap and frontier fixtures synthetic and not claimed as valid game saves. Underlying frontier engine tested in v5. UI JavaScript syntax parsed; no real v6 browser or mobile test. Rendering behavior, visual overlap, reduced-motion, offline restore display, native persistence and performance need independent browser verification. No claim of continuous packet animation between sampled ticks. No adoption or hosted changes.

After fresh owner-authorized G1/G2 inspection and isolated execution:
```sh
cd mythogenesis/genesis-v5
node regression-v2.cjs
node regression-v3.cjs
node regression-v4.cjs
node regression-v5.cjs
cd ../genesis-v6
node regression-living.cjs
```
Expected 35,61,56,74,44. Inspect pinned v5 and v6 sources; verify standalone embedded scripts; real browser playtest at desktop and 390px, queue Rhythm, observe rate change, send song, build story circle, switch region, test motion/cap behavior, import a v5 archive, reload, and check console. Inherited v3–v5 pending review remains. No standing authorization, no UIE execution or earlier-version changes.
