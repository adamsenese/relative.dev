# Artist notes: the Hour Field

Status: all seven scenes delivered against DIRECTION.md v1.0. Public API, events and DOM hooks are implemented exactly as section 6.3. Nothing outside `assets/immersive/**` and `_design/lab/` was touched (plus this file).

Code size: about 62KB unminified across 10 files (budget 70KB), three.js excluded.

## Files

| File | What |
|---|---|
| `assets/immersive/field.js` | Public API (`VERSION`, `SCENES`, `supported`, `createField`), loop, scatter transition, tone, quality, reduced motion |
| `assets/immersive/lattice.js` | The three passes: scene targets, compose + persistence, diamond lattice. The tide lives in the compose shader |
| `assets/immersive/util.js` | The three easing curves as functions, spring, GLSL noise, slab material, quad helpers |
| `assets/immersive/scenes/*.js` | `mark`, `hourglass`, `week`, `dusk`, `pair`, `sort` |
| `_design/lab/index.html` | Harness |

## Viewing in the lab

`http://localhost:8765/_design/lab/?scene=<name>` with:

| Param | Meaning |
|---|---|
| `scene` | one of `tide mark hourglass week dusk pair sort` |
| `p` | initial progress (default 0.5) |
| `tone` | `paper` or `dusk` |
| `motion=reduce` | reduced-motion field (still frames at stops) |
| `pitch` | force a pitch in CSS px |
| `params` | URL-encoded JSON, e.g. `%7B%22fill%22%3A0.3%7D` |
| `stage` | `full` (viewport), `hire` (the /hire sticky stage box), `box` (force the home box for dusk). Default: the home slide box; dusk defaults to full |
| `w`, `h` | stage width / height in px |
| `ui=0` | hide the panel and the stage outline (for captures) |
| `quiet=1` | show a statement and register it as a quiet zone |
| `immediate=1` | skip the scatter on first show |
| `to=<p>&at=<ms>` | move progress to `to` after `at` ms (default 1200) |
| `totone=dusk&at=` | change tone later |
| `next=<scene>&at=` | show another scene later (to see the scatter) |
| `pulse=1` | pulse-on-click mode, and one automatic pulse at 2.6s |
| `adaptive=1` | enable adaptive quality (off by default in the lab so captures stay at the nominal pitch) |

The panel has: scene, progress, pitch, params JSON, tone, reduced motion, pulse on click (shift = clay), quiet zone, show again, bench, destroy + recreate, fps / frame-time readout, event log. The stage box can be dragged, and resized from its lower right corner. `window.field` is the live field.

Useful states:

- Mark: `?scene=mark` (full intro), `&p=0.72&immediate=1` (dial), `&params={"intro":"short"}`
- Hourglass: `&p=0`, `&p=0.5`, `&p=0.62&immediate=1` (mid-turn), `&p=1`, `&p=0.5&to=1` (the turn), `&stage=hire&p=1&params={"fill":0.3,"side":"returned"}` (calculator)
- Week: `?scene=week` (plays 16 hours), `&to=0.85&at=6500` (lanterns), `&stage=hire`
- Dusk: `?scene=dusk&p=0`, `?scene=dusk&p=1&tone=dusk` (wait about 7s for the constellation), `&motion=reduce`
- Pair: `?scene=pair&stage=hire`, `&params={"lead":"b"}`
- Sort: `?scene=sort&stage=hire&p=0` (30% unsorted), `&p=0.7&params={"lane":1}`

## Scene status

| Scene | Status | Notes |
|---|---|---|
| `tide` | Done | In the compose pass. 30fps when it is the only thing on screen. `level` is read from `show()` params or `set({level})` for any scene (default 0.5), eased 900ms |
| `mark` | Done | 12 instanced slabs. Clay slab = local hour mod 12 in the specified order. Full intro (2.3s) on the first `show`; `intro:'short'` or any later re-entry uses the 700ms version. Dial at p 0.5 to 0.85, fade to 1. The clock-hand light is a point light orbiting once per 24s, starting at the clay hour |
| `hourglass` | Done | One raymarched quad, 48 steps. Glass outline + streak, two caps, sand clipped by a world-horizontal plane so it slumps during the turn, stream, landing scatter. `turn` events at smoothed p = 0.65. `fill`, `side` params. Stops 0, 0.5, 1 |
| `week` | Done | 40 slabs + 40 shadow tiles (2 draws). Admin spread ported from `Relative.week` verbatim (same seed and comparator, so same pattern in the same browser). `hour` events at the edge-on moment; fired synchronously in order on `show` when reduced |
| `dusk` | Done | One quad. Sun, halo, banded water with a reflection column (clay-lit in dusk tone), 40 hashed stars, the twelve-star mark upper right. Stars need p > 0.6 and dusk tone |
| `pair` | Done | One quad, analytic spheres. `lead` param. Down-tau 700ms for the trail |
| `sort` | Done | 900 instanced tiles, positions entirely in the vertex shader, plus the gate (2 draws). `lane` param; flow direction follows the stage aspect |

## Things the Front-end should know

- **`turn` on entry.** If `hourglass` is shown with progress already at or above 0.65 (deep link to slide 4, or `#calc` at fixed 1), it emits `turn {side:'returned'}` once on its first frame, so a `data-say="turn"` statement never waits forever.
- **`hour` restarts** each time `week` is shown again (the timeline runs from `in`). Counters should take `count` as the truth, not increment.
- **Extra option, additive:** `createField(canvas, { adaptive: false })` turns adaptive quality off. Unknown to the contract and safe to ignore. Useful under software WebGL (headless captures at DPR 2), where the frame time would otherwise trip the quality drop and raise the pitch by 2px.
- **Pointer wake** scales with pointer movement: full strength while moving, falling to 25% when the pointer rests, so a parked cursor does not leave a blue patch over the page.
- `show()` with the same scene and a different stage eases the subject from the old rect to the new one over 900ms (5.4). `progress` in that case goes through the spring instead of jumping, unless `immediate`.
- The field also pauses itself when the canvas is not intersecting the viewport (an IntersectionObserver on the canvas), in addition to `document.hidden`.

## Deviations from the letter of the direction (API unchanged)

1. **Persistence resolution.** The state buffer is `cols × rows` (one texel per tile), not `2·cols × 2·rows`. The scene buffer is still 2× and each tile takes a 4-tap average of it, then quantises to the seven sizes, then persists. This makes the size steps exact at rest and lets them glide in time, which is what 3.1 asks for.
2. **Hourglass grains.** The stream and landing scatter are drawn in the same fragment shader rather than as a separate instanced grain draw. One draw call instead of two; same look at lattice resolution.
3. **Hourglass colour change.** Clay to blue is a per-tile dither (blue rises through the clay) instead of a tint crossfade. A linear crossfade passes through a muddy violet that means nothing in the colour code.
4. **Hourglass centre** is snapped horizontally to a tile column so the stream is exactly one tile wide. On narrow screens the 6% move-in during the turn becomes a slight move-out, so the caps never clip the viewport edge.
5. **Mark size.** Fits 88% of the stage's shorter side rather than 80%; at 80% each slab was only 7 tiles across. Now about 8 to 10.
6. **Dusk sun radius** is `min(0.22·stageH, 0.30·stageW)`. At 0.22 of height alone it would span the whole width of a phone. The 22% above / 6% below travel is scaled with it.
7. **Dusk glitter** reseeds per tile every 480ms at staggered phases rather than everything every 120ms, which read as noise rather than water.
8. **Week leaving.** Returned slabs rise 5.5 units and fade, not 3: at 3 units they were still in frame at p = 1.
9. **Pair `lead`.** The orbit holds 0.72 rad before the nearest point, not at it. At the exact nearest point the two bodies overlap into one blob. The other body also dims to 55%.
10. **Constellation spacing** is `max(2, round(0.1·stageW / 4 / pitch))` tiles between stars, so on a phone it is a little wider than 10% of the stage, otherwise the twelve stars would touch.
11. **Viewport-edge tiles** that would be cut by the canvas edge are not drawn (checklist: no half-drawn tiles).

## Possible flaws in the contract

- 3.1 asks for quantising in the lattice pass and also for step changes to glide through persistence. Both cannot hold if quantising happens after persistence; see deviation 1.
- `Relative.week` sorts with a stateful comparator, so its result depends on the engine's sort algorithm. The port is verbatim, so the 3D week and the DOM fallback agree within one browser, but the pattern can differ between engines.
- 3.2 `week` says 3 units of rise leaves the frame; with the specified camera it does not. See deviation 8.

## Performance

No real GPU was available here; everything was measured under SwiftShader (software WebGL on 4 CPU cores), which is a worst case by a wide margin.

| Measure | Result |
|---|---|
| Software WebGL, 1440×900 DPR 1, lab fps | tide 60, mark 60, week 60, pair 58, sort 56, dusk 54, hourglass 52 |
| Software WebGL, 390×844 DPR 2, lab fps | 54 to 60 for every scene |
| Software WebGL, forced synchronous frame (bench button) | 13 to 16ms for every scene; tide alone is 14.5ms, so the lattice pass is nearly all of it and a subject scene adds under 2ms even on a CPU |
| Draw calls per frame | 2 passes + scene: mark 1, hourglass 1, week 2, dusk 1, pair 1, sort 2. During a scatter two scenes render, so at most 6 |
| Triangles | at most 1,800 (sort) |
| Scene buffer | `2·cols × 2·rows`, capped 320×220 (288×180 at 1440×900) |

Estimate on an M1 / iPhone 13 (not measured): the scene pass is at most 70k texels (hourglass: 48 march steps each), the persistence pass about 13k texels with two noise lookups, and the lattice pass is one nearest texture fetch and a few ops per device pixel. That is well under 1ms GPU in total, against the 4ms / 8ms budget.

Other behaviour: DPR capped at 2 (`dprCap`). Adaptive quality: mean frame time over 60 frames above 22ms drops DPR to 1, then raises the pitch 2px, and emits `quality`. Loop stops when the tab is hidden, the canvas is off-screen, the context is lost, or after `pause()`. Reduced motion runs no loop at all. `destroy()` cancels the frame, removes every listener and observer, disposes all geometry, materials and targets, and loses the context; 12 create / show / destroy cycles in a row ran clean, and every method is a safe no-op afterwards.

## Known limits

- Not seen on real hardware or a real phone. Tuning (densities, light gain, glitter rate) was judged from software-rendered stills at 1440×900 and 390×844.
- The headless captures run below 60fps at times, so intro and pulse frames in them look weaker than they will at full rate. The pulse in particular reads as a soft blue disc with a faint front; at 60fps the ring front should be stronger. Worth a look on a real machine.
- `pair` is small on a phone (each body about 7 tiles across) because the orbit's 3:1 width sets the scale.
- `sort` entry side is a fairly dense cloud; at p = 0 on a small stage it is busy.
- The star count is about 40 by probability per sky tile, not exactly 40, and positions change with viewport size.
- Context restore re-creates the buffers and continues, but was only exercised through `destroy()`'s forced loss, not a real GPU reset.
- The state buffer uses half-float where the browser allows rendering to it and falls back to 8-bit with a snap on the tail; the 8-bit path was not exercised.
- Console: zero errors and warnings in every lab capture. Unknown scene names log one `console.info`, as the contract says.
