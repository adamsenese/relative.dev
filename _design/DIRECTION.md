# Relative Industries: Creative Direction and Build Contract

**Working title: The Hour Field.** Version 1.0. Written by the Design Director for two builders working in parallel: the **3D & Motion Artist** ("Artist") and the **Front-end Designer** ("Front-end").

If something here is wrong or missing, stop and ask the Director to amend this file. Do not improvise across the boundary in section 6.

---

## 0. What we learned from the reference

sci-fi.com does four things, and only four:

1. **One glyph.** Their logo's star is the pixel of everything. An eye is drawn out of ~3,000 tiny stars in three or four sizes.
2. **One sentence per screen.** Full-height slides, native scroll with mandatory snap, almost no chrome: a 30px logo at the top, two 12px labels at the screen edges.
3. **Words that arrive.** Each word unblurs in sequence, passing through violet, then mint, before settling to black, as if the sentence were being written by light.
4. **Nothing else.** White page, black ink, no cards, no shadows, no nav.

What we take: the discipline. What we do not take: the eye, the stars, the violet and mint, the fonts, the loop-back scroll.

**Our glyph is our logo's tile.** The Relative mark is a 4×4 grid of diamonds touching tip to tip, with the four corners removed: twelve tiles. So the mark is literally a 4×4 patch of a diamond lattice. Any surface drawn in that lattice can resolve into the logo, and the logo can dissolve into anything.

Two facts carry the meaning:

- **A tile is an hour.** A working week is 40 tiles (5 days × 8 hours). The site already says this in the week grid on /hire.
- **The mark has twelve tiles. A clock has twelve hours.** The logo is a clock face we have not been reading.

---

## 1. Concept and mood

### The idea in one sentence

**Every form on the site is made of hours (diamond tiles), and the story is those hours being turned over: from clay (spent) to blue (returned).**

### Metaphors

| Metaphor | Meaning | Where |
|---|---|---|
| **The tile is an hour** | Time is the material everything is made from | Everywhere: the dither lattice |
| **The Twelve** | The logo is a clock; the clay tile is the current hour | Intro, final constellation |
| **The Turn** | We turn the hourglass over. Spent time becomes returned time | Homepage centre, /hire calculator |
| **Forty Hours** | A week is a finite slab of 40 tiles; some are busywork | Homepage, /hire hero |
| **Evening** | What the hours are for. The page itself goes to dusk | End of both pages |
| **Two** | Adam and Dom, always in relation to each other | /hire intro |
| **Sorted** | Busywork goes in tangled and comes out in order | /hire services |

**The brand gesture is turning over.** A tile flips on its diagonal, an hourglass inverts, a button's diamond rotates 180°, the page turns from day to dusk. When in doubt about how something should move: it turns over, then settles.

**Colour is semantic and never decorative.** Clay is time spent. Blue is time returned. Ink is everything settled. A visitor should be able to learn this without being told.

### The feeling

Quiet, slow, exact. Late afternoon light in a tidy office. Not futuristic, not "AI". Closer to a well-made watch or a letterpress print than to a tech site. Warm paper, black ink, long pauses. The motion is sand and tide: things fall, drift, settle. Nothing bounces, nothing zooms, nothing glows.

- **Second 3.** "This is beautiful, and it is calm." A large mark made of hundreds of small diamonds turns slowly between the words *Relative* and *Industries*. One tile is clay. Nothing is asking for a click. The visitor slows down.
- **Second 30.** "They understand my week." The visitor has scrolled twice, watched the sand run out in clay, read "We turn it over", and felt the hourglass invert under their own thumb as the sand turned blue. They now know the colour code and what we do, without a feature list.
- **At the form.** "These are two careful people and this costs me nothing." The field has gone almost still. The form sits on plain paper with two faces beside it. The ask is small and specific, and the price was shown plainly on the way down. Sending it releases one quiet ripple of blue across the page.

---

## 2. Narrative script

Conventions used below:

- `[word]` marks **kept words**: they settle in blue Fraunces italic instead of ink (see 4.5).
- "Rest p" is the scene progress when the slide is snapped in place.
- Copy is final unless marked *(optional)*. Facts (names, prices, weeks, offer) must not change.

### 2.1 Homepage `/` : seven screens, snap scrolling

Chrome on every screen: the **bar** (top; small mark + "Relative Industries" at left, text link "Work with us" → `/hire` at right) and two **edge labels** at mid-height (4.7). On a ≤600px viewport the bar shows the mark only at left.

---

**Screen 1. The Twelve** · chapter `#ch-mark` · scene `mark` · tone paper · 1 slide

- Copy: the two words **Relative** (left of the mark) and **Industries** (right of the mark), as the `<h1>`. On mobile the words stack: *Relative* above the mark, *Industries* below.
- Visible: paper. The mark, large (subject box 46svh), built of small tiles, tilted 18° in space, turning slowly. One of its twelve slabs is clay: the one for the current local hour.
- Moves: intro sequence (5.3). After that, slow yaw, a light that sweeps round like a clock hand, pointer tilt.
- A **grain cue** sits at bottom centre: one 8px clay diamond falling 14px and fading, every 1.6s. No word "scroll".
- Leaving (p 0.5→1): the words drift apart and blur out; the twelve slabs travel outward to a clock dial, then scatter (scene transition 5.4).

**Screen 2. Relative time** · chapter `#ch-turn` · scene `hourglass` · tone paper · slide 1 of 3 · rest p = 0

> Time is relative. An hour of paperwork is long. `[An evening is short.]`

- Visible: an hourglass drawn in tiles, capped top and bottom by two diamond tiles. Clay sand in the top bulb, a steady stream of single tiles falling.
- Moves: sand falls (time-driven); the level drops as the visitor scrolls on.

**Screen 3. The hours that only look like work** · same chapter · slide 2 of 3 · rest p = 0.5

> Somewhere in your week are hours that only look like work. The inbox. The quotes. The follow-ups. `[The forms.]`

- Visible: the top bulb is empty. All the sand is a clay heap at the bottom. Stillness. One grain falls every 2.4s.
- Note: "The forms." is a kept phrase, but on this slide kept words settle in **clay**, not blue (`data-keep="clay"`). This is the only place clay is used for kept words. It is spent time.

**Screen 4. The Turn** · same chapter · slide 3 of 3 · rest p = 1

> We turn it over.

Small line beneath, 17px, ink-2:

> Relative is Adam and Dom. We teach Claude, Anthropic's AI assistant, to carry the busywork, and we stay beside your team until it feels easy.

- Visible/moves: as the visitor scrolls from screen 3 to 4 the glass rotates 180° under their scroll, the sand crosses from clay to blue mid-turn, and at rest blue sand is falling. This is the emotional centre of the site. The statement "We turn it over." starts its reveal when p crosses 0.65 (the field's `turn` event), not on slide entry.

**Screen 5. Forty Hours** · chapter `#ch-week` · scene `week` · tone paper · 1 slide

> The hours come back. For clients. For craft. `[For evenings.]`

- Visible: a week seen from a three-quarter angle: 40 diamond slabs, 5 by 8. Twenty-six are clay.
- Moves: sixteen clay slabs, one by one, lift, turn over, and come to rest blue, floating slightly above the week. A small mono counter under the statement counts with them: `16 hours back · a team of six, one ordinary week`.
- Leaving: the blue hours rise out of frame like lanterns.

**Screen 6. Where we came from** · chapter `#ch-dusk` · scene `dusk` · slide 1 of 2 · tone paper · rest p = 0

> We began by making quiet apps: simple tools for focus and feeling better. Now we bring the same care to `[other people's businesses.]`

- Visible: a sun of clay tiles above a horizon; ink glitter on water below. Late afternoon.
- Moves: water bands drift toward the viewer; the sun lowers as the visitor scrolls.

**Screen 7. Evening** · same chapter · slide 2 of 2 · **tone dusk** · rest p = 1

> It starts with a gift: a free Time-Back Plan, `[made just for you.]`

Button: **Get your free plan →** → `/hire`. Under it, 14px: `A homepage concept and ten ideas for your week. Free, no call needed.`

Footer line at the bottom of this slide: `We have much to build.` at left, `© 2026 Relative Industries LLC` at right, and a text link `Back to the start ↑`.

- Visible: the page has turned to dusk (ink ground, paper tiles). The sun is half below the horizon, its reflection a column of clay-lit tiles. Stars come out one at a time. Over two seconds, twelve of them resolve into the mark, small, upper right: the logo as a constellation.
- The dusk turn begins when this slide's centre crosses the viewport centre (5.5).

---

### 2.2 Sales page `/hire` : ten sections, free native scroll, no snap

Chrome: the bar is fixed. Left: mark + "Relative Industries" → `/`. Right: text links `Sample plan` (→ `/for/`) and `Pricing` (→ `#pricing`), hidden ≤600px, and a small ink button **Free plan** → `#start`, always visible. The form is never more than one tap away.

All existing facts, ids and form fields are preserved (section 6.6). The hand-drawn SVG illustrations are retired from this page (do not delete the files; `/for/` uses some).

---

**H1. Hero** · `#top` · scene `week` · progress `pass` · min-height 100svh

- Label (mono): `Relative Industries · Adam & Dom`
- `<h1>`: **Get your week `[back.]`**
- Body: We help established small businesses hand their busywork to Claude, and give their website the care it deserves. Then we stay beside your team until it feels easy.
- Button: **Get your free Time-Back Plan →** (`#start`). Text link: `See a sample plan` (`/for/`).
- Counter block next to the stage: big numeral `#heroCount` + `hours back`, then caption: *A team of six, one ordinary week. Each blue tile is an hour Claude took off someone's desk.* Under it a one-line **ticker** `#heroTip` (mono, ink-2) that swaps to the task for each returned hour: "Replied to 6 inquiries", "Drafted a proposal", "Sent quote follow-ups", "Summarized intake forms", "Wrote the weekly report", "Answered a policy question", "Scheduled 4 callbacks", "Updated the CRM".
- Visible: desktop: copy in the left 6 columns, the week in a sticky stage on the right 5. Mobile: label, h1, body, button, then the stage (48svh), then counter.
- Moves: no long intro here. h1 settles (5.2), the week drops in over 600ms, hours begin returning at 500ms.
- Fallback (no field or reduced motion): the existing DOM week grid `Relative.week($('heroWeek'), …)` renders in the stage instead. Keep `#heroWeek` in the markup for it.

**H2. Two** · `#who` · scene `pair`

- Label: `Who you'll work with`
- Lead: We're Adam and Dom. There are two of us, and `[you'll work with both.]`
- Body: From the first conversation to the final review session. No hand-offs, no sales team, and no jargon. We believe good technology should quietly give you time back: for your clients, your craft, and your evenings.
- Visible: the two portraits (`/images/adam.jpg`, `/images/dom.jpg`) as two diamond-clipped tiles touching tip to tip, greyscale, each 132px (96px mobile), names under each in mono. Beside them, two tile-drawn bodies in slow orbit.
- Moves: hovering or focusing a portrait brings that body to the front (`set({lead})`).

**H3. What leaves your desk** · `#work` · scene `sort` · progress `through`

- Label row: `What leaves your desk` / `Typical time back`
- Five rows, each: name, one sentence, time. Hover or focus a row to light its lane in the scene.

| # | Name | Sentence | Time |
|---|---|---|---|
| 1 | Inbox & new inquiries | Every message read, sorted, and answered in your voice. You glance, then send. | ~3 h / wk |
| 2 | Quotes, proposals & letters | Call notes become polished documents from your own templates, in minutes. | ~4 h / wk |
| 3 | Follow-ups & reminders | Nothing slips. Every quote, recall, and check-in goes out on time. | ~2 h / wk |
| 4 | Intake & forms | No more printed PDFs or retyping. Clean summaries land where you work. | ~3 h / wk |
| 5 | A website that does its job | Warm, fast, mobile-first, and wired straight into everything above. | + inquiries |

- Visible: tangled clay tiles enter on one side, pass a single line, and leave as five orderly blue lanes.

**H4. The gift** · `#plan` · scene `tide`

- Label: `We start with the work`
- `<h2>`: Before we ask for anything, `[we make you something.]`
- Body: Every business we talk to gets a free Time-Back Plan, made just for them. It's our way of saying hello properly.
- List (mono numerals 01–03): A first sketch of your homepage, reimagined · Ten ways to get hours back, ranked for your business · The three you could have running next week
- The sample plan preview stays: the lazy `<iframe src="/for/">` inside a plain 1px ink frame, with the button **Open a sample plan →** (`/for/`).

**H5. Your numbers** · `#calc` · scene `hourglass` held at p = 1

- Label row: `Your numbers` / `Change the blue numbers`
- The sentence calculator, same ids and maths as today: *We're a team of `[6]`. Each of us spends about `[8]` hours a week on admin, and an hour of our time is worth about $`[45]`.*
- Three answers: **Hours back each week** · **Of time, every year** · **To pay back Foundations**
- Fine print, unchanged in substance: We assume Claude takes on about a third of admin time once your team is comfortable, which is a conservative target for us. We'll measure the real number together. Link `#useCalc`: **Send these with my free plan request →**
- Visible/moves: an hourglass of blue sand beside the sentence. The amount of sand follows the weekly answer: `field.set({ fill })` on every input (6.4). Typing a bigger team visibly pours more hours in.

**H6. How it goes** · `#how` · scene `tide`

- Label row: `How it goes` / `6–10 weeks, side by side`
- Three steps, each a mono label, a word, a sentence:
  - `01 · Week one` **Listen.** We shadow how your week really goes and find the hours worth winning back.
  - `02 · Weeks two to four` **Build.** We set Claude up for your team, build your workflows, and redesign your site if you'd like.
  - `03 · From then on` **Stay.** Weekly review sessions until it's second nature. Then a playbook, so it keeps working.
- Each step is headed by a single 12px tile: clay, then half clay half blue (split on the diagonal), then blue.

**H7. Pricing** · `#pricing` · scene `tide` (level 0.25)

- Label row: `When you're ready` / `One price, agreed up front`
- Two columns, separated by a 1px rule, no cards, no shadows. Prices in the statement size, tabular figures.
  - **Foundations · $9,000** · `One-time · 6 weeks of hands-on help` · For teams who like their website and want the busywork gone. · Workflow audit of your real week / Claude set up for your whole team, with guardrails / 3 custom workflows, built with you / Team training + 4 review sessions / 30 days of follow-up support · button (line) **Start with a free plan →** `data-pkg="Foundations"`
  - **Full Studio · $12,000** · `One-time · 10 weeks of hands-on help` · A new first impression and a smoother back office, together. · Everything in Foundations / Your website, redesigned and built / 5 custom workflows, including your new site's forms / 8 review sessions / 60 days of follow-up support · button (ink) **Start with a free plan →** `data-pkg="Full Studio"`
- Under both: **Care Plan** · Hosting, updates & basic support · **$99/mo, billed annually** · optional, with either package.
- Full Studio is marked only by a blue tile beside its name and the ink button. No "most popular" badge.

**H8. The form** · `#start` · scene `tide` (level 0.15)

- Label: `Free, no call needed`
- `<h2>`: Get your `[free plan.]`
- Body: Tell us a little about your week. Within two business days, we'll send you: 01 A first sketch of your homepage, reimagined · 02 Ten ways to get hours back, ranked for your business · 03 The three you could have running next week
- Beside the form: the two diamond portraits at 40px and *Written personally by Adam or Dom. Every word you send is read by a person.*
- The form: exactly today's fields, on an opaque paper panel with a 1px ink border (6.6). Button: **Send me my free plan →**. Under it: `Prefer email? adam@relative.dev`.
- Success state (`#done`): **Thank you, {first name}.** It's with us now. Your plan will arrive within two business days, made just for you.
- Moves: on success, one blue ripple leaves the button and crosses the whole field (`field.pulse`).

**H9. Good questions** · `#faq` · scene `tide`

- Label row: `Good questions` / `Ask us anything else`
- The four existing `<details>` items, verbatim questions and answers (not technical / what Claude costs / client data / when the package ends). The `+` becomes a small diamond that turns 45° to a square when open.

**H10. Evening** · `#end` · scene `dusk` · progress `enter` · **tone dusk** · min-height 70svh

> We have much to build. `[You have somewhere to be.]`

- Then: `© 2026 Relative Industries LLC · Adam & Dom`, `adam@relative.dev`, and a text link `Back to the form ↑` (`#start`).
- Visible: the same dusk as the homepage ending, sun already low, constellation resolving as the footer comes fully into view.

---

## 3. The 3D asset list

### 3.1 The renderer: the Hour Field

One fixed, full-viewport, transparent `<canvas id="hourfield">` per page. One WebGL context. Three passes per frame:

1. **Scene pass.** The active scene (plus the ambient `tide` ground) renders with three.js into a small offscreen target, the **field buffer**, sized `2·cols × 2·rows` texels where `cols = ceil(viewportW / pitch)`, `rows = ceil(viewportH / pitch)`. On a 1440×900 desktop at pitch 10 that is 288×180 texels. At this size scenes can be meshes or fully raymarched SDFs on a quad; either is nearly free. The Artist chooses per scene.
2. **Persistence pass** (field-buffer resolution, ping-pong). `state = mix(state, scene, 1 − exp(−dt/τ))` with τ = 90ms on the way up and 260ms on the way down. Tiles swell fast and relax slowly: motion leaves a short, sand-like trail, and tiles never pop.
3. **Lattice pass** (device resolution). For each fragment: find its cell on a square grid of `pitch` CSS px, sample the state at the cell centre (linear filter), and draw a diamond: `abs(dx) + abs(dy) < r`, with a 1-device-pixel smooth edge. Output premultiplied alpha over a transparent canvas; the page background shows through.

**Field buffer encoding** (what every scene writes):

| Channel | Meaning | Effect in the lattice pass |
|---|---|---|
| R | density, 0 = paper, 1 = full | picks tile size |
| G | warm, 0..1 | mixes ink → clay |
| B | cool, 0..1 | mixes ink → blue (applied after G) |
| A | nearness, 1 = near, 0 = far | ink alpha from 0.42 (far) to 1.0 (near): atmospheric depth |

**Tile sizes.** Density is quantised to seven steps: `s ∈ {0, 0.22, 0.38, 0.55, 0.72, 0.88, 1.0}`; half-diagonal `r = s · pitch/2`. At `s = 1` neighbouring tiles touch at their tips, exactly as in the logo, and the gaps between them are diamonds too. Before quantising, add a fixed per-cell hash offset of ±0.5 step so contours break up organically and never band. The persistence pass makes step changes glide.

**Pitch.** 10px at viewport width ≥1200, 9px at 601–1199, 7px at ≤600. The lattice is anchored to the viewport's top-left and does not scroll: forms move through a fixed lattice, like the reference.

**Composition.** Every scene is a **subject** drawn inside the stage rectangle the page provides, over the shared ambient **tide** ground that fills the viewport. The subject follows the stage element's rect every frame, so it scrolls with the page as if it were in the document.

**Quiet zones.** Up to six page rectangles where the subject's density is multiplied to 0 and the tide is halved, with a 48px feather. Tiles part around text.

**Pointer.** Tiles within 140px of a fine pointer gain +0.18 density and +0.5 cool. The persistence pass turns this into a soft blue wake that fades in about 600ms. On touch devices there is no wake.

**Global budget.** One context. DPR cap 2. Field buffer never larger than 320×220. ≤ 40 draw calls and ≤ 60k triangles per frame. No other post-processing. Target ≤ 4ms GPU per frame on an M1 MacBook, ≤ 8ms on an iPhone 13. `tide` alone renders at 30fps. Adaptive quality: if the mean frame time over 60 frames exceeds 22ms, drop DPR to 1; if still over, raise pitch by 2px; emit `quality`. All Artist code together ≤ 70KB unminified, excluding three.

**Lighting convention.** One key light per scene, no ambient fill above 0.15. Forms should read as silhouette plus one lit side: at this resolution, contrast is shape.

### 3.2 Scenes

Each scene lists: form, meaning, look, timeline (autonomous, in seconds from `in`), progress (scroll), pointer, params, events, stops (reduced-motion poster states), priority.

Easing names refer to 5.1. "Smoothed" means the scene follows its target with a critically damped spring, τ = 180ms, so snap scrolling feels like a camera move.

---

#### `tide` · the ground · **P0**

- **Form.** No object. Two octaves of simplex noise over the viewport, drifting toward the upper right at 12 CSS px/s (along the lattice diagonal), with a very slow second layer moving the other way at 5px/s.
- **Meaning.** Time passing quietly underneath everything.
- **Look.** Density capped at 0.38 (steps 1–2 only), nearness 0.0 (lightest ink), no tint. Reads as a faint breathing lattice, never as texture behind text.
- **Params.** `level` 0..1, default 0.5; scales density cap from 0.12 to 0.38. Transitions between levels over 900ms.
- **Stops.** A single still frame.

#### `mark` · The Twelve · **P0**

- **Form.** The logo, extruded: twelve square slabs, each 1 × 1 × 0.18 units, rotated 45° about Z, on a 4×4 tip-touching grid without its corners. Whole group tilted 18° back (X) so slab edges catch light. Fits 80% of the stage's shorter side.
- **Meaning.** The logo is made of hours, and it is a clock.
- **Look.** Top faces at density 0.55–1.0 by Lambert term; side faces 0.25 lower; nearness from depth. Ink, except **one clay slab**: index = local hour mod 12, counting clockwise from the top-right tile of the upper pair (outer eight first, then the inner four). The mark is drawn at a scale where each slab is about 9–12 lattice tiles across: a mark made of marks.
- **Timeline (intro, full).** 0.0s: one slab (the clay one) scales 0→1 at the stage centre, 600ms `settle`. 0.6s: it slides to its place in the mark (500ms `turn`) while the other eleven arrive clockwise at 90ms stagger; each arrives by flipping 180° about its own horizontal diagonal, 700ms `settle`, density rising with the flip. Complete at 2.3s. With `params.intro = 'short'`: all twelve flip in together over 700ms.
- **Idle.** Group yaw sways ±10° over 14s (sine). Key light orbits the Z axis once every 24s, so a highlight sweeps the slabs like a clock hand. Each slab breathes ±0.03 units in Z, phase offset by index.
- **Progress (`pass`).** p ≤ 0.5: no change. p 0.5→0.85, smoothed: the twelve slabs travel to twelve positions on a dial of radius 2.6 units (assignment by nearest angle, no crossings), group tilt eases to 0°, camera pulls back 20%. p 0.85→1: density falls to 0.
- **Pointer.** Group tilts toward the pointer: yaw ±8°, pitch ±5°, τ = 400ms.
- **Stops.** p = 0.5 (assembled).
- **Budget.** 12 instanced boxes. Trivial.

#### `hourglass` · The Turn · **P0**

- **Form.** An hourglass 4 units tall: two bulbs of radius 1.15 meeting at a neck of radius 0.09, capped top and bottom by two square slabs rotated 45° (two tiles of the logo, 1.9 units across, 0.14 thick). Sand in three parts: the upper mass (the bulb volume below a level plane, with a shallow funnel dimple above the neck), the lower heap (a cone at a 32° angle of repose, growing from the floor), and the stream (a column one tile wide, plus 300–500 grains with a little scatter where it lands).
- **Meaning.** Spent time runs out in clay. We turn it over. Returned time keeps coming, in blue.
- **Look.** Glass: Fresnel only, so it draws as an outline one or two tiles thick with a single vertical specular streak; density 0.38–0.72, no tint. Caps: solid, density 1.0, ink. Sand: density 0.88–1.0 with fine animated noise so the surface tiles shimmer between the top two steps; tint by `side`: warm = 1 (spent) or cool = 1 (returned). Stream grains: single tiles at step 3–5, flickering.
- **Timeline.** Stream shimmer and landing scatter run continuously. Nothing else is time-driven except: at rest near p = 0.5, one grain falls every 2.4s; at rest near p = 1, the upper level breathes between 0.62 and 0.70 over 20s so it never runs out.
- **Progress (`through`, three slides; rests at 0, 0.5, 1), smoothed.**
  - 0.00–0.40: upright. Upper level falls from 0.78 to 0.10 of bulb height (`sand` easing); lower heap grows to match. Sand is clay.
  - 0.40–0.50: the stream thins to single grains and stops at 0.48. Upper bulb empty.
  - 0.50–0.80: **the turn.** Rotation about the view axis 0°→180° with `turn` easing over this range. Glass yaws 0→25°→0 and the camera moves in 6% and back, so it reads as a 3D object turning, not a 2D spin. Sand stays level with world gravity throughout (clip the mass with a world-horizontal plane), so it visibly slumps through the neck side. Tint crossfades clay→blue from 0.58 to 0.78.
  - 0.80–1.00: upright again, inverted. Blue sand falls. Upper level 0.78→0.66.
- **Events.** `turn` with `{ side: 'returned' }` when smoothed p rises through 0.65; `{ side: 'spent' }` when it falls back through it.
- **Params.** `fill` 0.12..1 (default 0.78): total sand, as a fraction of one bulb. Changes ease over 900ms and the stream thickens briefly while it rises. `side`: `'auto'` (default; from progress) | `'spent'` | `'returned'`.
- **Pointer.** Yaw ±8°, τ = 400ms.
- **Stops.** 0, 0.5, 1.
- **Budget.** Recommended as one raymarched quad (≤ 48 steps, soft shadow optional) plus one instanced grain draw. ≤ 1ms.

#### `week` · Forty Hours · **P0**

- **Form.** 40 square slabs, 1 × 1 × 0.16, rotated 45°, on a tip-touching lattice 5 wide (days) by 8 deep (hours). Camera: perspective, fov 28°, pitched 52° down, yawed −18°. Soft contact shadow under each slab (density 0.22, no tint).
- **Meaning.** A week is finite. Some of it is busywork. Watch it come back.
- **Look.** 26 "admin" slabs: density 0.88, warm 0.9. The other 14: density 0.38, ink. Returned slabs: density 1.0, cool 1.0. Port the deterministic admin spread from `Relative.week` in `assets/relative.js` (same `seed`, same order), so the 3D week and the DOM fallback show the same pattern.
- **Timeline.** 0.0s: slabs drop in from 0.6 units above in a diagonal wave (front-left to back-right), 600ms `settle` each, 18ms stagger. From 0.5s: the `back` slabs return one at a time in reading order, one every `cadence` ms (default 220). Each: lift 0.9 units (420ms `settle`), flip 180° about its horizontal diagonal (600ms `turn`, starting 120ms into the lift) with tint crossing clay→blue at the edge-on moment, then lower to a hover 0.25 above the week (500ms `settle`). Hovering slabs bob ±0.04 over 5s, phase by index. Sixteen take about 4.9s in all.
- **Progress (`pass`).** p ≤ 0.5: none. p 0.5→1, smoothed: camera pitch eases 52°→64°; every returned slab rises a further `3·e(p)` units with a slight yaw, staggered by index, leaving the frame upward. Clay and grey slabs stay.
- **Events.** `hour` `{ index, count, total }` at the edge-on moment of each flip. `index` is the cell (0–39, row-major, Monday 9am = 0), `count` runs 1..total.
- **Params.** `admin` 26, `back` 16, `seed` 7, `cadence` 220.
- **Pointer.** Camera yaw ±5°; the slab under the pointer lifts 0.12.
- **Stops.** p = 0.5 with all `back` slabs already returned (and `hour` events fired synchronously, in order, on show).
- **Budget.** 40 instanced boxes + 40 shadow quads.

#### `dusk` · Evening · **P0**

- **Form.** A sun (sphere, radius 0.22 of stage height) and a water plane meeting the sky at a horizon 58% down the stage. Water is not geometry: it is a shader. Horizontal bands `sin(k/z + t)` compressed toward the horizon, thresholded by noise, strongest in a reflection column under the sun that widens toward the viewer.
- **Meaning.** Evening is what the hours are for. Day turns to dusk; the mark is there in the stars.
- **Look, paper tone.** Sun: density 1.0 at centre to 0.55 at the limb, warm 1.0, with a sparse halo (steps 1–2) to 1.6 radii. Water glitter: ink, density ≤ 0.72 in the column, ≤ 0.38 elsewhere, nearness rising toward the viewer. Sky: empty.
- **Look, dusk tone** (the field's ink is now the light colour, see 4.1). Same buffer; additionally stars: up to 40 single tiles at steps 1–2 at fixed hashed positions in the sky, twinkling between two steps over 3–7s each. Twelve further stars, upper right, at 10% of stage width, sit exactly on the mark's twelve positions.
- **Timeline.** Water bands scroll toward the viewer at 0.25 bands/s. Glitter reseeds every 120ms. Stars, after the tone turns to dusk: appear one at a time, 110ms apart, random order. The twelve mark stars appear last, in clock order, 160ms apart, and hold one step brighter than the rest.
- **Progress** (`through` on home, rests 0 and 1; `enter` on /hire), smoothed. Sun centre from 22% of stage height above the horizon (p = 0) to 6% below it (p = 1), `sand` easing; squash 1→0.94 vertically as it meets the horizon; the part below the horizon is clipped and its reflection column brightens by 0.2. Stars need both p > 0.6 and dusk tone.
- **Pointer.** Wake only.
- **Stops.** 0 and 1 (at 1: all stars present).
- **Budget.** One quad. ≤ 0.5ms.

#### `pair` · Two · **P1**

- **Form.** Two spheres, radii 0.62 and 0.56, on one elliptical orbit (semi-axes 1.5 and 0.9) tilted 62° to the view, period 16s, opposite each other.
- **Meaning.** Two people, always in relation to each other. The studio's name.
- **Look.** Lambert from a key light upper left; density 0.22 (shadow side) to 1.0. Body A has a clay terminator band (warm 1 where the Lambert term is 0.1–0.3); body B a blue one. The persistence pass draws their orbit as a fading trail; raise the down-τ to 700ms for this scene.
- **Timeline.** Continuous orbit. Twice per period they cross in view; for the 300ms of overlap the overlapping region goes to density 1.0, then relaxes.
- **Params.** `lead`: `null` | `'a'` | `'b'`. When set, the orbit eases (600ms `settle`) to the phase where that body is nearest and holds; `null` resumes.
- **Stops.** Bodies side by side, A left.
- **Budget.** Two spheres or one quad.

#### `sort` · Sorted · **P1**

- **Form.** ~900 instanced tile-particles (thin square slabs, 0.12 units). On the entry side (40% of the stage) they tumble in curl noise with random orientation. They drift toward a **gate**, a line across the stage centre drawn as a single column of step-1 tiles. Past it they snap flat-on and march in five straight, evenly spaced lanes at constant speed, leaving the stage.
- **Meaning.** Busywork goes in tangled and comes out in order. Five lanes for the five things that leave your desk. The gate is Claude; we never draw a robot.
- **Look.** Entry side: density 0.55–0.88, warm 0.7, nearness varied. Exit side: density 1.0, cool 0.8 easing to ink at the far edge.
- **Orientation.** Stage wider than tall: flow left → right. Taller than wide: top → bottom.
- **Timeline.** Continuous flow; a particle takes ~9s to cross.
- **Progress (`through`), smoothed.** Gate efficiency: at p = 0, 30% of particles pass through still tumbling and clay; by p = 0.6 every particle is sorted.
- **Params.** `lane`: `null` | 0..4. When set, that lane is density 1.0 and blue; the other four drop to 0.38. 420ms `settle`.
- **Stops.** p = 1, frozen mid-flow.
- **Budget.** One instanced draw, positions computed in the vertex shader from a per-instance seed and time. No CPU particle loop.

**If a P1 scene is not delivered, `show()` falls back to `tide` (6.3) and the page still works.** The Artist ships P0 scenes first, in the order: renderer + `tide`, `mark`, `hourglass`, `week`, `dusk`, then `pair`, `sort`.

---

## 4. Visual system

### 4.1 Palette

A light page, like the reference, but warm paper instead of white: white reads as software, paper reads as craft, and clay needs a warm ground to sit in. One deliberate inversion, **dusk**, used only at the end of each page.

| Token | Paper tone | Dusk tone | Use |
|---|---|---|---|
| `--ground` | `#F4F0E8` | `#12100E` | page background |
| `--ink` | `#161412` | `#EFE9DF` | text, tiles |
| `--ink-2` | `#5C5852` | `#A8A198` | secondary text (≥ 4.5:1 on ground) |
| `--hair` | `rgba(22,20,18,0.14)` | `rgba(239,233,223,0.18)` | 1px rules |
| `--edge` | `rgba(22,20,18,0.50)` | `rgba(239,233,223,0.55)` | input borders (≥ 3:1) |
| `--clay` | `#B04F2F` | `#E08A61` | time spent |
| `--blue` | `#2F5BFF` | `#8FA6FF` | time returned, links, focus |
| `--panel` | `#FBF8F4` | `#1B1815` | form panel, opaque |

The founders' clay `#B04F2F` and blue `#2F5BFF` are unchanged on paper. The dusk variants are lighter only so they pass contrast on the dark ground. The field uses the same six ink/clay/blue values (they are constants in the Artist's code; keep them identical to this table).

**Rules for clay and blue.**

- Clay means spent, blue means returned. Never use either as decoration, and never put them side by side without that meaning.
- Blue is also the only interactive colour: links underline in blue on hover, focus rings are 2px blue with a 2px offset, calculator inputs are blue.
- At most one clay element and one blue element in the DOM per screen, besides the field. Buttons are ink, not blue.
- No gradients, no shadows, no glows, no rounded cards. Corner radius is 2px on controls, 0 elsewhere.

### 4.2 Typography (Google Fonts only)

```
https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,400&family=Geist:wght@400..600&family=Geist+Mono:wght@400&display=swap
```

- **Geist** (400, 500, 600): everything. A quiet, exact grotesque; it steps back so the field can speak. Replaces Bricolage Grotesque and Figtree on these two pages.
- **Fraunces Italic** (400, optical size auto): kept words only. This is the one warm, human voice, carried over from the current brand. Never for whole sentences.
- **Geist Mono** (400): labels, counters, edge labels, numerals in lists. Uppercase with 0.08em tracking for labels; normal case for the ticker and times.

Fallback stack: `'Geist', system-ui, -apple-system, 'Segoe UI', sans-serif`. `font-display: swap`. Use `font-variant-numeric: tabular-nums` on all counters and prices.

### 4.3 Type scale

| Name | Size | Line | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `title` | `clamp(40px, 7.4vw, 116px)` | 1.0 | 600 | −0.035em | the two intro words only |
| `display` | `clamp(44px, 6.4vw, 96px)` | 1.02 | 600 | −0.03em | /hire `<h1>` |
| `say` | `clamp(26px, 3.3vw, 50px)` | 1.2 | 450 | −0.02em | slide statements, /hire `<h2>`, prices |
| `lead` | `clamp(20px, 1.9vw, 26px)` | 1.35 | 450 | −0.01em | lead paragraphs, row names |
| `body` | 17px | 1.55 | 400 | 0 | body copy (never smaller for running text) |
| `small` | 14px | 1.5 | 400 | 0 | captions, fine print |
| `label` | 12px (11px ≤600) | 1.3 | 400 mono | 0.08em caps | labels, edge labels |

Statements are centred and `text-wrap: balance`, max width 22em on desktop and `100vw − 88px` on mobile (clears the edge labels). Body copy is left-aligned, max width 34em.

### 4.4 Grid and spacing

- Spacing unit 8px. Allowed steps: 8, 16, 24, 40, 64, 104, 168.
- Gutter: `clamp(20px, 4vw, 56px)`. Max content width 1240px.
- **Homepage slides:** one centred column. The stage box is centred, top at 14svh, height 50svh, width `min(86vw, 760px)`. The statement block's top sits at 70svh. Screen 1 differs: stage height 46svh centred at 50svh, the two words on the same centre line either side of it (stacked above and below on mobile). On the dusk chapter the stage is the full viewport and the statement is a quiet zone.
- **/hire, ≥960px:** 12 columns, 24px gaps. Chapters with a subject scene: copy in columns 1–6, sticky stage in columns 8–12 (top 18svh, height 64svh). H3 mirrors this (stage columns 1–5, rows 7–12) for rhythm. Chapters on `tide` alone: content in columns 2–11.
- **/hire, <960px:** single column. The stage is a normal block, 48svh tall, full width, placed after the chapter's heading and before its details. It is not sticky.
- Section rhythm on /hire: 168px between chapters on desktop, 104px on mobile. Each chapter starts with a 1px `--hair` rule and a label row.
- Use `svh` for all viewport heights; fall back to `vh`.

### 4.5 The word reveal: "settling"

Our version of the reference's violet→mint writing effect, using our own colour meaning: a word arrives as **clay**, passes through **blue**, and settles to **ink**. Spent, returned, settled.

- The page script splits each `[data-say]` element into words: `<span class="w" style="--i:N">word</span>`, with the full sentence in `aria-label` on the parent and `aria-hidden="true"` on the spans' wrapper.
- Each word runs one 900ms animation, delayed `calc(var(--i) * 55ms)`, easing `settle`:

| At | opacity | blur | translateY | colour |
|---|---|---|---|---|
| 0% | 0 | 8px | 0.18em | clay |
| 35% | 1 | 3px | 0.06em | clay |
| 60% | 1 | 0 | 0 | blue |
| 100% | 1 | 0 | 0 | ink |

- So at any instant two or three words are in colour: the newest clay, the one before it blue, the rest ink. It reads as being written.
- **Kept words** (`<em data-keep>`): Fraunces italic; they stop at blue and stay there. `data-keep="clay"` stops at clay (used once, screen 3).
- Triggered once, when the statement is ≥ 55% visible (or by the `turn` event on screen 4). It does not replay on re-entry.
- Sentence breaks: add 260ms extra delay after a word ending in a full stop, so "For clients. For craft. For evenings." lands as three beats.

### 4.6 Components

- **Bar.** Height 64px (56 mobile), transparent, no border. Mark 20px. Fades in after the intro on `/`.
- **Buttons.** Height 52px (44 for the bar button), padding 0 22px, radius 2px, Geist 500 16px. *Ink*: `--ink` ground, `--ground` text. *Line*: 1px `--ink` border. Each carries a 9px diamond before the label, blue on ink buttons and ink on line buttons. Hover: the diamond turns 180° (420ms `turn`) and the arrow moves 4px. Active: translateY 1px.
- **Text links.** Ink, 1px underline in `--hair`; hover: underline turns blue, 180ms.
- **Portraits.** Square image, greyscale, contrast 1.05, `clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)`. Two together overlap by nothing: they touch at one tip. Real faces stay; they are the trust on the page.
- **Form.** Opaque `--panel`, 1px `--ink` border, no shadow, padding 32px (20 mobile). Inputs: transparent, 1px `--edge` bottom border only, 48px tall, 17px text, labels in `small` above. Focus: border turns blue 2px. Chips: 1px `--edge` outline, radius 2px, 44px tall; checked: ink ground, `--ground` text, with a small blue diamond.
- **Rules and labels.** A label row is two mono labels, left and right, over a 1px rule.
- **List markers.** A 7px ink diamond, never a bullet.

### 4.7 Edge labels

Two mono labels fixed at the left and right screen edges, mid-height, 20px in from the edge (rotated 90°, reading upward on the left and downward on the right, when the viewport is ≤600px). They are the site's quiet joke about relative time, and they are live.

- **Left:** local weekday and time, e.g. `Wed 4:52 pm`. Updates on the minute.
- **Right:** time until evening (17:30 local):
  - Mon–Fri before 17:30: `Evening in 2 h 14 min` (under an hour: `Evening in 38 min`)
  - Mon–Fri from 17:30: `It's evening.`
  - Sat–Sun: `It's the weekend.`
- `aria-hidden="true"`. Colour `--ink-2`. Hidden on /hire below 960px.

---

## 5. Motion system

### 5.1 Principles and tokens

1. **Sand, not springs.** Things fall, drift, settle. No overshoot, no bounce, no elastic.
2. **Turn over, then settle.** The signature move is a 180° turn followed by a long, soft landing.
3. **One thing moves at a time.** When the field is performing, the text is still, and the other way round.
4. **Time tells the story inside a screen; scroll moves between states.** Scroll never scrubs text.
5. **Stillness is part of it.** Every sequence ends in near-rest. Idle motion is slow enough to ignore.

| Token | Curve | Use |
|---|---|---|
| `--settle` | `cubic-bezier(0.16, 1, 0.3, 1)` | arrivals, reveals, hovers |
| `--turn` | `cubic-bezier(0.77, 0, 0.175, 1)` | turns, tone change, anything that reverses |
| `--sand` | `cubic-bezier(0.5, 0, 0.2, 1)` | falling, draining, sinking |

| Duration | Use |
|---|---|
| 180ms | colour and underline changes |
| 420ms | button diamond, chips, small UI |
| 900ms | word settle, parameter changes, tone change |
| 1000ms | scene transition (whole) |
| 2300ms | intro assembly |

The Artist uses the same three curves inside the field (as functions) so page and field feel like one hand.

### 5.2 Text entrances on /hire

`<h1>` and every `<h2>`/lead marked `data-say` use the settling reveal. Other content uses one quiet entrance: opacity 0→1 and translateY 12px→0, 700ms `--settle`, staggered 70ms within a group, once, at 15% visibility. The existing `.rv` / `Relative.reveal` mechanism may be reused.

### 5.3 Homepage intro

T = 0 is the field's `ready` event, or 1200ms after `DOMContentLoaded` if the field has not reported by then (in which case the fallback mark is used, 5.7).

| T | What |
|---|---|
| first paint | Paper only, and `#seed`: a 10px clay diamond at the exact viewport centre, scaling 0→1 over 400ms `--settle`. Pure CSS, so there is something alive before three.js has loaded. |
| 0 | `field.show('mark', …)`. The field's first slab grows from the same point; `#seed` fades out over 200ms. |
| 0.6–2.3s | The twelve assemble (scene timeline). |
| 0.9s | "Relative" enters: opacity 0→1, blur 12px→0, 8px toward the mark, 900ms `--settle`. |
| 1.08s | "Industries", same. |
| 2.6s | Bar and edge labels fade in, 600ms. |
| 3.2s | Grain cue starts. |

Scrolling is never locked. If the visitor scrolls during the intro, everything jumps to its end state within 200ms.

Repeat visits in the same session (`sessionStorage`): pass `params: { intro: 'short' }`, words and chrome all in by 0.9s.

### 5.4 Scene transition: "scatter"

When the active chapter changes, the outgoing subject dissolves and the incoming one condenses, tile by tile, in a diagonal dithered wipe.

- Each cell has a fixed threshold `m = 0.6·hash(cell) + 0.4·diag(cell)`, where `diag` runs 0 at the lower left of the viewport to 1 at the upper right.
- Out: cells vanish when `m < k`, k from 0→1 over 520ms `--sand`.
- In: starts 280ms after out begins; cells appear when `m < k`, k from 0→1 over 720ms `--settle`.
- Total 1000ms. The `tide` ground does not dissolve; only its level eases.
- If the next scene is the same as the current one (two adjacent chapters), there is no scatter; only stage, params and progress change, eased over 900ms.

### 5.5 Tone change: day to dusk

The page sets `data-tone` on `<html>` and calls `field.setTone()` in the same task. CSS transitions `background-color` and `color` on `html`, and all token-coloured borders, over 900ms `--turn`; the field tweens its three ink colours over the same 900ms with the same curve. Triggered when a slide or chapter with a different `data-tone` becomes active; reversible on scrolling back.

### 5.6 Pointer and hover

- Fine pointers leave a faint blue wake in the field (3.1) and tilt the subject slightly. There is no custom cursor.
- Hovering a row in H3, or a portrait in H2, changes a scene param (6.4). On touch, the same happens on focus/tap, and resets on blur.
- Controls respond within 100ms. Hover never moves layout.

### 5.7 Reduced motion and no WebGL

**`prefers-reduced-motion: reduce`** (also forced by `?motion=reduce` for QA):

- The field draws still frames only. On `show()` it renders the scene once at its nearest **stop** and poster time; no scatter (a 200ms opacity crossfade of the canvas is allowed); it re-renders only on `show`, `set`, `setTone`, `setProgress` crossing to a different stop, and resize. No pointer wake, no tilt, no idle loop running.
- Word reveal becomes a single 200ms opacity fade per statement. No blur, no translate, no stagger.
- Tone change is instant. Intro: everything is in its end state at first paint. Grain cue hidden. Smooth scrolling off. Snap becomes `proximity`.

**No WebGL** (or `createField` returned `null`, or the import failed, or `?field=off`):

- `<html>` gets class `no-field`. The canvas is `display: none`.
- A CSS-only lattice stands in: a fixed pseudo-element with a repeating diamond pattern at 10px pitch (two `linear-gradient`s at ±45°, or one small inline SVG data URL), ink at 7% opacity, masked by a radial gradient so it is strongest toward the screen edges and absent behind text.
- Each stage shows a static inline SVG instead: the mark (screen 1), a simple tile hourglass, the DOM week grid (`Relative.week`) on /hire's hero and a 5×8 SVG on home, a diamond sun over a rule. These are the Front-end's to draw; keep each under 2KB.
- Everything else (copy, reveal, tone, form) works unchanged.

---

## 6. Build contract

### 6.1 Ownership

| | 3D & Motion Artist | Front-end Designer |
|---|---|---|
| **Owns** | `assets/immersive/field.js` (public API, the only file the page imports) · `assets/immersive/lattice.js` (the three passes) · `assets/immersive/scenes/{tide,mark,hourglass,week,dusk,pair,sort}.js` · `assets/immersive/util.js` · `_design/lab/index.html` (test harness, unpublished) | `index.html` · `hire/index.html` · `assets/site.css` (new) · `assets/site.js` (new ES module: all page wiring, shared by both pages) |
| **May edit, additively only** | nothing else | `assets/relative.js`, `assets/relative.css`: add, never rename, remove or restyle anything existing (`/for/` depends on them) |
| **Must not touch** | any `.html` outside `_design/lab/`, `assets/site.*`, `assets/relative.*`, `assets/concept.*`, `for/`, `assets/vendor/` | `assets/immersive/**`, `for/**`, `assets/concept.*`, `assets/vendor/**`, `legacy.html`, `_ops/**` |

Neither builder adds libraries, CDNs (other than Google Fonts), build steps, images or video.

**Name collision warning.** `assets/relative.css` already uses the class `.field` for form fields. The canvas is `#hourfield`. Nobody uses `.field` for anything to do with the canvas.

**CSS scoping.** `index.html` loads `site.css` only. `hire/index.html` loads `relative.css` first (form, chips, week-grid fallback, `.hp`, `.form-error`) and then `site.css`. Everything in `site.css` is scoped under `html.im` so it wins by specificity, and `site.css` re-declares its own tokens (4.1) on `html.im` rather than editing `:root` in `relative.css`. The inline `<style>` blocks in both pages are removed.

**Scripts.** `/hire` keeps `<script src="/assets/relative.js?v=6">` (classic), then `<script type="module" src="/assets/site.js?v=1">`, then its small inline script for calculator and form. `/` loads `site.js` only. `field.js` imports three exactly as `'/assets/vendor/three.module.min.js'` (no query string), and `site.js` loads the field with a dynamic `import('/assets/immersive/field.js')` inside `try/catch`, after first paint. Both pages add `<link rel="modulepreload" href="/assets/vendor/three.module.min.js">`.

### 6.2 DOM contract (Front-end writes; Artist can rely on)

```html
<html lang="en" class="im" data-tone="paper">
<body>
  <a class="skip" href="#story">Skip to content</a>
  <canvas id="hourfield" aria-hidden="true"></canvas>   <!-- fixed, inset 0, z-index 0, pointer-events none -->
  <div id="seed" aria-hidden="true"></div>              <!-- homepage only -->
  <header class="bar">…</header>                        <!-- z-index 10 -->
  <div class="edge edge-l" id="edgeTime" aria-hidden="true"></div>
  <div class="edge edge-r" id="edgeEvening" aria-hidden="true"></div>

  <main id="story" data-snap="mandatory">               <!-- "mandatory" on /, "none" on /hire; z-index 1 -->

    <section class="chapter" id="ch-turn"
             data-scene="hourglass"                     <!-- one of SCENES, required -->
             data-progress="through"                    <!-- through | pass | enter | fixed:<n> -->
             data-tone="paper"                          <!-- paper | dusk, default paper -->
             data-params='{"fill":0.78}'>               <!-- JSON, optional -->
      <div class="stage" data-stage></div>              <!-- its border box is where the subject is drawn -->
      <div class="slide" data-slide>                    <!-- data-tone here overrides the chapter's -->
        <p class="say" data-say data-quiet>Time is relative. … <em data-keep>An evening is short.</em></p>
      </div>
      …
    </section>

  </main>
</body>
```

| Hook | Meaning |
|---|---|
| `.chapter[data-scene]` | A stretch of page that owns one scene. |
| `[data-stage]` | Exactly one per chapter that has a subject. Empty, `aria-hidden`, has real layout size. Absent on `tide` chapters. |
| `[data-progress]` | How `site.js` computes progress for this chapter (6.4). Default `pass`. |
| `[data-params]` | Passed as `params` to `show()`. |
| `[data-tone]` | On a chapter or slide. |
| `[data-slide]` | A 100svh snap unit (homepage). |
| `[data-say]` | Gets the settling reveal. `data-say="turn"` waits for the field's `turn` event. |
| `[data-keep]` | Kept words. Value `clay` optional. |
| `[data-quiet]` | Element whose rect is a quiet zone while its chapter is active. Max six per chapter. |
| `[data-lane="0..4"]` | H3 rows; hover/focus sets `sort`'s `lane`. |
| `[data-lead="a|b"]` | H2 portraits; hover/focus sets `pair`'s `lead` (a = Adam, b = Dom). |

Chapter ids. Home: `ch-mark`, `ch-turn`, `ch-week`, `ch-dusk`. Hire: `top`, `who`, `work`, `plan`, `calc`, `how`, `pricing`, `start`, `faq`, `end`.

Classes the page sets on `<html>` for CSS: `im` (always), `field-ready` (after `ready`), `no-field`, `reduced`, `intro-done`.

### 6.3 The field API (Artist implements exactly; Front-end codes against exactly)

```js
// /assets/immersive/field.js
export const VERSION = '1.0.0';
export const SCENES = ['tide', 'mark', 'hourglass', 'week', 'dusk', 'pair', 'sort'];

/** True if a WebGL context can be created. Cheap; creates and discards a context once. */
export function supported(): boolean;

/**
 * Take over a canvas. Returns null (never throws) if WebGL is unavailable.
 * Starts rendering `tide` immediately. Sizes itself to the canvas's CSS box and
 * watches it with a ResizeObserver. Pauses itself while document.hidden.
 * Listens to window `pointermove` itself when (pointer: fine).
 */
export function createField(canvas: HTMLCanvasElement, options?: {
  tone?: 'paper' | 'dusk',        // default 'paper'
  pitch?: number,                 // CSS px; default 10 / 9 / 7 by viewport width (3.1)
  dprCap?: number,                // default 2
  reducedMotion?: boolean,        // default: matchMedia('(prefers-reduced-motion: reduce)').matches
}): Field | null;

interface Field {
  readonly canvas: HTMLCanvasElement;
  readonly scene: string;         // name of the current (or incoming) scene
  readonly reduced: boolean;

  /**
   * Make `name` the active scene, with the scatter transition (5.4).
   * Unknown or undelivered names behave as 'tide' and log one console.info.
   * Resolves when the transition has finished (immediately if reduced or immediate).
   * Calling show() again mid-transition retargets cleanly; the earlier promise still resolves.
   */
  show(name: string, opts?: {
    stage?: Element | null,       // subject is drawn inside this element's bounding rect, read every frame.
                                  // null = full viewport.
    progress?: number,            // initial progress, applied without smoothing
    params?: object,              // scene params (3.2); unknown keys ignored
    quiet?: Element[],            // replaces the quiet-zone list (max 6)
    immediate?: boolean,          // skip the transition
  }): Promise<void>;

  /** Raw scroll progress 0..1 for the active scene. The field smooths it (τ 180ms). Cheap; call every frame. */
  setProgress(p: number): void;

  /** Merge scene params for the active scene. Eased by the scene. */
  set(params: object): void;

  /** Tween ink/clay/blue to the tone's values over 900ms `turn` (instant if reduced or immediate). */
  setTone(tone: 'paper' | 'dusk', opts?: { immediate?: boolean }): void;

  /** Replace the quiet-zone list. */
  setQuiet(elements: Element[]): void;

  /** Override the pointer position in CSS px, viewport coordinates. Pass null to release to the window listener. */
  setPointer(x: number | null, y?: number): void;

  /**
   * One expanding ring of tiles from a point: +0.6 density in the given tint,
   * ring width 90px, speed 900px/s, fading over 1.6s. Ignored if reduced.
   */
  pulse(opts: { x: number, y: number, tint?: 'blue' | 'clay' | 'ink' }): void;

  pause(): void;                  // stop the render loop (page-initiated)
  resume(): void;                 // restart, unless document.hidden
  resize(): void;                 // force a re-measure
  destroy(): void;                // remove listeners, dispose GPU resources, lose the context

  /** Subscribe. Returns an unsubscribe function. */
  on(type: FieldEvent, handler: (detail: object) => void): () => void;
}
```

**Events**

| Type | Detail | When |
|---|---|---|
| `ready` | `{}` | The first frame has been presented. Fires once; a handler added later is called immediately. |
| `scene` | `{ name, phase: 'in' \| 'shown' \| 'out' }` | Transition milestones. |
| `turn` | `{ side: 'spent' \| 'returned' }` | `hourglass`, smoothed p crossing 0.65. |
| `hour` | `{ index, count, total }` | `week`, each returned hour. |
| `quality` | `{ dpr, pitch }` | Adaptive quality changed. |
| `contextlost` / `contextrestored` | `{}` | The field handles restoration itself; the page may show the fallback meanwhile. |

**Guarantees the Artist makes.** No method throws. No DOM is created or modified except the canvas's `width`/`height`. No CSS is injected. No listeners on anything but `window`, `document` and the canvas. The canvas is transparent wherever there is no tile. `field.js` is the only entry point; everything else is imported relatively from it. Reads of `stage`/`quiet` rects happen once per frame, in one batch, before drawing.

**Guarantees the Front-end makes.** Exactly one `createField` call per page. The canvas is fixed, full viewport, behind content. `show()` is only called with elements that are in the document. `setProgress` is called at most once per animation frame.

### 6.4 Page wiring (Front-end implements in `assets/site.js`)

1. **Boot.** Add `reduced` if reduced motion. After first paint, `import()` the field; on failure or `null`, add `no-field` and continue with everything below except field calls (guard every call: `field?.…`).
2. **Active chapter** = the `.chapter` whose rect contains the viewport's vertical midpoint. **Active slide** = likewise among `[data-slide]`. Recompute on scroll and resize, rAF-throttled, passive listeners.
3. **On active chapter change:** `field.show(scene, { stage, params, quiet, progress })`.
4. **Every scroll frame:** `field.setProgress(p)` for the active chapter, where, with `r = chapter.getBoundingClientRect()` and `vh = window.innerHeight`:

   | Mode | Formula (clamped 0..1) | Rest values |
   |---|---|---|
   | `through` | `−r.top / (r.height − vh)` | first slide 0, last slide 1 |
   | `pass` | `(vh − r.top) / (vh + r.height)` | 0.5 when a 100svh chapter fills the screen |
   | `enter` | `(vh − r.top) / min(r.height, vh)` | 1 once fully in view |
   | `fixed:n` | `n` | |

   `through` chapters must be taller than the viewport. Their `[data-stage]` sits in a sticky, 100svh-tall pin so the subject holds still while the slides pass.
5. **Tone:** tone of the active slide, else of the active chapter, else `paper`. On change: set `html[data-tone]` and call `field.setTone()` together.
6. **Reveal:** IntersectionObserver on `[data-say]` at 0.55; `data-say="turn"` waits for `field.on('turn')` with `side: 'returned'` (or reveals on intersection if there is no field).
7. **Scene-specific wiring:**
   - `hour` → set `#heroCount` (and the homepage counter) to `count`, and `#heroTip` to the next tip.
   - Calculator `update()` → `field.set({ fill: clamp(weekly / 40, 0.12, 1) })` while `#calc` is active. `#calc` uses `data-progress="fixed:1"` and `data-params='{"side":"returned"}'`.
   - `[data-lane]` `pointerenter`/`focusin` → `field.set({ lane: n })`; `pointerleave`/`focusout` → `{ lane: null }`. Same for `[data-lead]`.
   - Form success → `field.pulse({ x, y, tint: 'blue' })` from the centre of `#submitBtn`.
8. **Pausing.** The field pauses itself when the tab is hidden. The page additionally calls `field.pause()` while any `<input>`, `<select>` or `<textarea>` inside `#leadForm` has focus on a coarse-pointer device (keeps typing smooth on phones), and `resume()` on blur.
9. **Edge labels**, intro timeline, `sessionStorage` flag, skip link, QA flags (`?field=off`, `?motion=reduce`).

### 6.5 The lab (Artist's harness)

`_design/lab/index.html`, served at `http://localhost:8765/_design/lab/`. A bare page with the canvas, a movable/resizable stage box, and controls: scene select, progress slider, tone toggle, reduced-motion toggle, pitch, JSON params, a pulse-on-click mode, an FPS and frame-time readout, and an event log. URL parameters `?scene=hourglass&p=0.5&tone=dusk&w=390` so every state can be captured with `capture.js`. The Artist does all development and review here and never needs the real pages.

### 6.6 Conversion: what must survive on /hire, unchanged

- `<form id="leadForm" novalidate>` with fields named exactly: `name`, `email`, `business`, `website`, `team_size` (select, same five options), `pain` (seven checkboxes, same values), `message`, `package` (hidden, `#pkgField`), `company_url` (honeypot inside `.hp`).
- Element ids: `name`, `email`, `business`, `website`, `team`, `message`, `estNote`, `estText`, `pkgField`, `submitBtn`, `done`, `doneName`, `doneText`, `cTeam`, `cHours`, `cRate`, `rHours`, `rYear`, `rPay`, `useCalc`, `heroWeek`, `heroCount`, and section ids `calc`, `pricing`, `start`.
- The inline submit handler, validation, honeypot check, `Relative.send(lead)` → success state, and `Relative.failed(btn, subject, body)` fallback: carried over line for line. The calculator's maths (a third of admin time, 48 weeks, payback against $9,000) and the `[data-pkg]` handler: carried over line for line.
- `Relative.send`, `Relative.failed`, `Relative.emailFields`, `Relative.week`, `Relative.reveal`, `Relative.decodePlan`, `Relative.nav`: signatures and behaviour untouched.
- `.form-error` must be visible and legible in the new styling, in both tones (the form only appears on paper).

### 6.7 Working in parallel

- The Front-end builds and reviews with `?field=off` first (fallback is a deliverable, not an afterthought), then against whatever scenes exist. Unknown scenes fall back to `tide`, so no page ever breaks on a missing scene.
- The Artist builds and reviews in the lab only.
- Integration order: `tide` + API skeleton (all methods present, no-ops allowed) lands first, so the Front-end can wire everything on day one. Then scenes in priority order.
- Shared constants that must match on both sides: the palette (4.1), the three easing curves and the 900ms tone duration (5.1), the pitch breakpoints (3.1), the chapter modes and rest values (6.4).

---

## 7. Acceptance checklist

Review with: `node /tmp/claude-0/s/977915048394/scratchpad/capture.js <url> <out> 1440 900 8` and `… 390 844 10`, for `/`, `/hire/`, each with `?field=off` and `?motion=reduce`, plus the lab for each scene at its stops in both tones.

### Visual
- [ ] At a glance the page is paper, ink and tiles. No cards, shadows, gradients, rounded boxes or illustrations.
- [ ] Every tile is a diamond on one fixed square lattice; full-density tiles touch at their tips exactly like the logo. No bands, no moiré, no half-drawn tiles at the viewport edge.
- [ ] Each P0 scene reads instantly as its object at both 1440 and 390 wide, including in a still frame.
- [ ] Clay only ever means spent; blue only ever means returned or interactive. Count the clay and blue DOM elements per screen: at most one each.
- [ ] The mark's clay slab matches the current hour. The dusk constellation is recognisably the mark.
- [ ] Type uses only Geist, Geist Mono and Fraunces italic, at the sizes in 4.3. Kept words are the only italics.
- [ ] The palette matches 4.1 exactly in both tones, in CSS and in the field.

### Motion
- [ ] Second 3 on `/`: the mark is assembled and turning, both words are in, nothing else is moving.
- [ ] The intro has something visible at first paint (the seed) and never blocks scrolling.
- [ ] Scrolling from screen 3 to 4 turns the hourglass under the scroll; the sand changes colour mid-turn; "We turn it over." begins as it lands.
- [ ] The settling reveal shows clay → blue → ink in sequence, kept words stay blue, and it plays once.
- [ ] Scene changes scatter and condense diagonally in about a second, with no blank frame and no pop.
- [ ] Day to dusk takes 900ms and the page and field change together.
- [ ] Nothing bounces. Nothing loops fast enough to distract while reading.
- [ ] Pointer wake is visible but faint; subjects tilt, they do not chase.

### Performance
- [ ] 60fps while scrolling on a MacBook and a recent iPhone; frame time in the lab ≤ 8ms for every scene at 1440×900 DPR 2.
- [ ] One WebGL context per page. DPR capped at 2. Field buffer ≤ 320×220.
- [ ] Rendering stops when the tab is hidden, and (on phones) while typing in the form.
- [ ] First contentful paint does not wait for three.js. Text is readable before the field is ready.
- [ ] No layout shift when the field or fonts arrive. No console errors or warnings in any capture.
- [ ] No new network origins other than Google Fonts and FormSubmit.

### Accessibility
- [ ] All running text ≥ 4.5:1 against its ground in both tones; borders of inputs ≥ 3:1. Text is never drawn over tiles denser than `tide` (quiet zones work).
- [ ] `?motion=reduce`: still frames, no scatter, no blur reveals, instant tone, no wake; every piece of content still present.
- [ ] `?field=off`: the CSS lattice and static SVG stand-ins look deliberate; nothing is missing or broken.
- [ ] Canvas and decorative labels are `aria-hidden`. Split statements expose their full sentence once to assistive tech.
- [ ] One `<h1>` per page, ordered headings, a skip link, visible 2px blue focus rings on every control, full keyboard access including chips, `<details>` and the calculator.
- [ ] Scroll is native. No wheel or touch handlers that call `preventDefault`. Snap only on `/`, and every slide's content fits in 100svh at 390×664 (a short phone with browser chrome) and at 200% zoom on desktop without clipping.

### Conversion
- [ ] The **Free plan** button in the bar is visible at every scroll position on /hire and lands on `#start` with the first field in view.
- [ ] The form submits through `Relative.send`; success shows the thank-you with the first name; a forced failure shows `.form-error` with the mailto link and re-enables the button.
- [ ] All field names and ids in 6.6 are present. Honeypot still silently drops.
- [ ] Choosing a package sets `#pkgField`. "Send these with my free plan request" attaches the estimate and shows `#estNote`.
- [ ] Calculator gives the same three answers as the current site for the defaults: 16, $34,560, 13 wks.
- [ ] Pricing is plainly visible without interaction: $9,000 / 6 weeks, $12,000 / 10 weeks, Care Plan $99/mo billed annually, every bullet present.
- [ ] `/for/` renders exactly as before (diff a capture taken before and after).

### Mobile (390 wide)
- [ ] No horizontal scroll. Gutters 20px. Statements clear the edge labels.
- [ ] Screen 1 stacks *Relative* / mark / *Industries* and feels composed, not shrunk.
- [ ] Stages on /hire are 48svh blocks in the flow; copy never overlaps a subject.
- [ ] Tap targets ≥ 44px. Inputs are 17px text (no iOS zoom on focus).
- [ ] The address bar showing and hiding does not make slides jump (svh, not vh) or the lattice swim.
- [ ] Pitch is 7px and the hourglass, week and mark are still unmistakable.
