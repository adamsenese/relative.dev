# Artist notes: the Hour Field

Status: all seven scenes delivered against DIRECTION.md v1.0. Public API, events and DOM hooks are implemented exactly as section 6.3. Nothing outside `assets/immersive/**` and `_design/lab/` was touched (plus this file).

**Revision 2** addresses the Director's review (`REVIEW.md`): see "Review fixes" below. Where that section and the older text disagree, the review section is current.

Code size: about 65KB unminified across 10 files (budget 70KB), three.js excluded.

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

## Review fixes (revision 2)

| Item | What changed |
|---|---|
| A1 `week` | Camera is now yaw 0, pitch 70 (fov 20), so it reads as five columns by eight rows. Ordinary hours are density 0.55 at full nearness, clay 0.88, blue 1.0. Slabs are 0.9 of the lattice cell so neighbours are separate. Depth comes from the lift (1.3), hover (0.5), bob and contact shadow. Leaving: pitch 70 to 77, and fading slabs now thin out texel by texel so a rising hour never hides the one behind it. Slab size: about 7 to 8 tiles across on the /hire stage and on phones, about 6 on the home desktop stage |
| A2 `mark` | Sway is +-22 degrees over 14s, eased in after the assembly and phased to cross centre at 4s, so 3s and 5s differ by roughly 19 degrees of yaw. Base tilt 27 degrees. Slabs 0.4 thick. Side faces 0.36 below tops. Light falloff tripled and the top range widened to 0.47 to 1.0 |
| A3 quiet zones | `tide *= q`: no tide tile inside a quiet rect, same 48px feather |
| A4 `pulse` | Moved out of the persistence pass into the lattice pass, so the ring is not smeared: about 2.5 tiles wide, steps 5 to 6, empty centre, 900px/s, full strength until the last third of 1.6s |
| A5 `pair` | Orbit semi-axes 0.85 by 0.75 and a tighter fit: bodies are about 1.45 times larger and together fill the stage width. The orbit is drawn as a ring of single tiles with a fading wake behind each body |
| A6 `dusk` | The reflection column is widest under the sun, narrows and dims toward the viewer, and is gone by 85% of the water depth. Nothing below the horizon exceeds density 0.86; the sun centre is 1.0 |
| A7 `dusk` | The horizon is a full row of tiles (density 0.45, nearness 0.7) at any stage size, with the short reflection directly under it |
| A8 `sort` | 27% of particles are hidden on the entry side at p = 0, fading in by p = 0.3 |
| A9 `hourglass` | The upper level is capped at 0.84 of the bulb, so `fill: 1` leaves a gap under the top cap |
| A10 | Not done: needs hardware |

Limits of these fixes:

- **A1 slab size on the home desktop stage is about 6 tiles, not 7.** Eight rows in a 450px stage allow 56px per row; the scene already overflows the stage by about 13% in height (roughly 30px above and below) to reach 6. Seven needs either a taller stage on that slide or permission to overflow further. On /hire and on phones it is 7 or more.
- **A2 side faces** are about one tile row deep at this resolution, even at thickness 0.4 (the review asked for 0.3; I went thicker because 0.3 projected to under one tile). The solidity reads mainly from the sway and the light, less from the edges.
- **A5 "relate to the portraits"** is now covered by the additive `anchors` param (see "For the Front-end").

## Round 2 fixes

| Item | What changed |
|---|---|
| N1 quiet limit | 6 to 16 in `lattice.js` (`uQuiet[16]`, loop bound) and `field.js` (both truncation points). Off-screen rects are skipped before upload. Checked with 16 rects on screen at 1440×900 and 390×844: every rect clear, no errors. Under software WebGL the tide ran at 52fps at 1440×900 with all 16 active (60 with none) and 60fps at 390×844; on a GPU the loop is 16 cheap iterations over about 13k texels |
| N3 anchored `pair` | When anchored, both bodies have the same radius and Dom's is lit from the mirrored side, so the two halos are equal crescents on the outer side of each portrait at any moment, with a few clay tiles under Adam's and blue under Dom's. The free orbit (no anchors) is unchanged |

## Round 2 follow-up: ghosts in quiet zones

- **Quiet zones now clear the persistence history too** (`lattice.js`): inside a quiet rect the stored state is clamped to the current target every frame, so a rect that has just become quiet is empty on the next frame instead of fading out. The 48px feather still fades.
- **Jumps snap** (`field.js`, `pair.js`): if the active stage rect, or a `pair` anchor, moves more than 12% of the viewport height in one frame (anchor link, instant scroll jump, scroll restore), that frame skips persistence, so the subject appears at its new place with no trail.
- **Scrolling shortens the `pair` trail**: while its stage or anchors are moving, `pair` uses the normal 260ms decay instead of its 700ms orbit trail.
- Reproduced in the lab by moving the fake portraits and the quiet text in one step (and over 500ms) at 390×844 and 1440×900: after a jump the next captured frame (60ms) has the bodies at the new position and nothing in the text; during a fast smooth move a short trail follows the bodies outside the text and is gone on settling. No console errors. Not re-run against the real /hire page.

## For the Front-end

- **`turn` on entry.** If `hourglass` is shown with progress already at or above 0.65 (deep link to slide 4, or `#calc` at fixed 1), it emits `turn {side:'returned'}` once on its first frame, so a `data-say="turn"` statement never waits forever.
- **`hour` restarts** each time `week` is shown again (the timeline runs from `in`). Counters should take `count` as the truth, not increment.
- **Extra option, additive:** `createField(canvas, { adaptive: false })` turns adaptive quality off. Unknown to the contract and safe to ignore. Useful under software WebGL (headless captures at DPR 2), where the frame time would otherwise trip the quality drop and raise the pitch by 2px.
- **Pointer wake** scales with pointer movement: full strength while moving, falling to 25% when the pointer rests, so a parked cursor does not leave a blue patch over the page.
- **`pair` anchors (new, additive).** Ties each body to its portrait:

  ```js
  field.set({ anchors: { a: adamEl, b: domEl } });   // while `pair` is the active scene
  field.set({ anchors: null });                      // back to the free orbit in the stage
  // or at show time: field.show('pair', { stage, params: { anchors: { a: adamEl, b: domEl } } })
  ```

  - `a` is Adam's body (clay terminator), `b` is Dom's (blue), matching `data-lead`.
  - Each value may be an **Element** (preferred), a rect (`{left, top, width, height}` or `{x, y, width, height}`, e.g. a `DOMRect`), a centre `{x, y}`, or `[x, y]`. All in viewport CSS px.
  - Elements are re-measured every frame, so scroll and resize need no further calls. Plain rects and points are static: call `set` again when they move.
  - Each body is centred on its anchor and circles it on a small orbit (up to about 0.16 of the portrait size from its centre), opposite its partner. Body radius is about 0.55 of the larger anchor's width, so a body shows around the corners of a diamond-clipped portrait that sits above the canvas. With centre-only anchors the size comes from the distance between them.
  - `lead` works as before: that body comes forward and the other dims to 55%.
  - The stage is still required by `show()`, but is only used when there are no anchors. The orbit ring is not drawn while anchored.
  - Both `a` and `b` must be given; anything else clears the anchors. They are cleared on every `show()`, so pass them in `params` or call `set` after each show. Without anchors, behaviour is exactly as before.
  - Reduced motion: a still frame with each body slightly off its anchor; it re-renders on `set`, but not on scroll, so on a reduced-motion page prefer no anchors (the free still in the stage) unless the portraits do not scroll relative to the viewport.
  - Lab: `?scene=pair&stage=hire&anchors=1` (two fake diamond portraits; add `&lead=a` or `&lead=b`).
- **Quiet zones: up to 16 (round 2, N1), and they remove the tide completely.** `show({ quiet })` and `setQuiet()` now keep the first 16 elements (was 6). Rects wholly outside the viewport (beyond the 48px feather) are dropped each frame before upload, but they still count toward the 16, so put on-screen elements first. Any rect passed is fully clear of tiles.
- **`pulse` is now drawn above everything in the field**, including inside quiet zones, for its 1.6s.
- **`week` overflows its stage** by up to about 13% in height on wide stages. Leave roughly 32px clear above and below the home week stage.
- **Reduced-motion `week` still** is now a clean 5 by 8 grid with the sixteen hours already blue (F6 can be re-judged against `?scene=week&motion=reduce&stage=hire`).
- No API, event or option changed in revision 2.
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
8. **Week leaving.** Returned slabs rise 5.5 units and fade, not 3: at 3 units they were still in frame at p = 1. (Camera and densities are now as the review's A1, not as 3.2.)
9. **Pair `lead`.** The orbit holds 0.95 rad before the nearest point, not at it. At the exact nearest point the two bodies overlap into one blob. The other body also dims to 55%.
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
- The headless captures run below 60fps at times, so intro frames in them look weaker than they will at full rate.
- The star count is about 40 by probability per sky tile, not exactly 40, and positions change with viewport size.
- Context restore re-creates the buffers and continues, but was only exercised through `destroy()`'s forced loss, not a real GPU reset.
- The state buffer uses half-float where the browser allows rendering to it and falls back to 8-bit with a snap on the tail; the 8-bit path was not exercised.
- Console: zero errors and warnings in every lab capture. Unknown scene names log one `console.info`, as the contract says.
