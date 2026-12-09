# Director's review: The Hour Field, first delivery

Reviewed against section 7 of `DIRECTION.md`. Captures are in `/tmp/claude-0/s/977915048394/scratchpad/director/` (home and /hire at 1440×900 and 390×844, over time and through every scroll step; `?field=off`; `?motion=reduce`; lab states for each scene).

**Not verified here:** real-GPU frame rate, a real phone, iOS address-bar behaviour, and a live form submission. Everything was judged from software-rendered stills; no console errors appeared in any capture. Form ids, field names, calculator maths and the `Relative.send` / `Relative.failed` calls are present in the markup; I did not re-run the Front-end's stubbed submit test.

## Verdict

**Close, not launch-ready. Four P0s: three for the Artist, one for the Front-end.**

The homepage already has its own world. The hourglass sequence is the best thing on the site: clay draining, the empty glass, "We turn it over." landing on blue sand. The dusk ending with the mark as a constellation is the second best. The settling reveal, the type, the paper palette and the form are all right. A CPA would trust /hire: prices are plain, the form is calm, two real faces sit beside it.

Three things hold it back from what the founders asked for:

1. **The week does not read as a week.** It is the /hire hero and a homepage screen, and it looks like scattered clay and blue clusters. The flat SVG fallback is more legible and more beautiful than the 3D scene.
2. **The mark looks flat and nearly still.** The frames at 3s and 5s are almost identical. The first object a visitor sees has to visibly be a 3D thing, turning.
3. **Tide tiles sit inside running text** and read as stray punctuation ("Dom.. We teach").

Fix those and it is unmistakably Relative.

## What is working (do not change)

- Hourglass, all three rests, desktop and phone. The outline glass, diamond caps and one-tile stream are exactly right.
- Dusk: tone change, sun, constellation of the Twelve on both pages.
- Word reveal: clay → blue → ink reads as writing; kept words in Fraunces blue; clay "The forms."
- /hire structure: bar with the fixed Free plan button, pricing columns, calculator sentence, form panel, FAQ.
- Fallbacks: `?field=off` looks deliberate; `?motion=reduce` is complete and still.
- The intro: seed tile at first paint, assembly, words, chrome. Second 3 is composed.

## Rulings on the team's flagged items

| Flag | Ruling |
|---|---|
| Pulse reads as a disc | Worse than that in capture: nothing identifiable 400ms after firing. P1, Artist. |
| `pair` small on a phone | Acceptable in size. The real issue is that it floats away from the portraits and means little. P1. |
| `sort` busy at p = 0 | Acceptable. It reads as tangle → five lanes on both sizes. Thin the entry cloud a little (P2). |
| Tide behind text in quiet zones | Not acceptable. My spec (halve the tide) was wrong. P0, both owners. |
| Edge labels on two lines; hidden on /hire below 1360px; title capped at ~83px | All approved. |
| /hire bar opaque once scrolled | Approved. |
| Reduced motion keeps the field's still frame on the /hire hero | Approved for now, but see A1: until the 3D week reads, the DOM week is the better still. Revisit after A1. |
| Button diamond flips on its diagonal | Approved; better than the spec. |
| Artist deviations 1–11 | All approved. |

## Fix list

### Artist

**P0**

- **A1. `scenes/week.js`: make the week read as a week.** Now: a −18° yaw and 52° pitch turn 40 slabs into an irregular blob; the 14 ordinary slabs (density 0.38) are nearly invisible, so no 5×8 grid is perceived; clay slabs merge into clusters. Right: at a glance, five columns by eight rows of separate diamonds, as clear as the `?field=off` SVG week, but with depth. Concretely:
  - Yaw 0° (columns vertical on screen), pitch about 68–72°, so rows barely foreshorten.
  - Ordinary slabs at density 0.55 with nearness 1; clay 0.88; blue 1.0.
  - Scale so each slab is at least 7 tiles across on desktop and 5 on a phone, with a clear one-tile gap between neighbours.
  - Keep depth through the lift, the flip, the hover height and the contact shadow, not through camera angle.
  - Check at `?scene=week` and `?scene=week&stage=hire` at 1440 and 390.
- **A2. `scenes/mark.js`: give the mark visible depth and motion.** Now: reads as a flat pattern; yaw ±10° over 14s on 0.18-thick slabs is imperceptible. Right: within two seconds of the assembly finishing, a visitor can see it is a solid object turning. Concretely:
  - Yaw sway ±22°, base tilt 26–28°, slab thickness 0.3.
  - Side faces clearly darker or lighter than tops (at least two size steps apart).
  - The clock-hand light should change top-face density across the group by at least three steps as it sweeps.
  - Keep the assembled silhouette recognisable as the logo at the sway's extremes.
- **A3. `lattice.js` line 50: cut the tide fully inside quiet zones.** Now: `mix(0.5, 1.0, q)` leaves step-1 tiles inside text, which read as full stops and dots (home screen 4's small line on a phone; /hire body copy). Right: `tide *= q` (zero inside the rect, same 48px feather). Pairs with F1.

**P1**

- **A4. `pulse` (`lattice.js` / `field.js`).** Now: no visible ring in `?scene=tide&pulse=1`. Right: a crisp ring two to three tiles wide at steps 5–6 in blue, clearly a ring (empty centre) from 150ms onward, crossing a 1440 viewport in about 1.6s and fading only in its last third. It is the one reward for sending the form.
- **A5. `scenes/pair.js`.** Bodies are small and far apart with nothing between them. Right: about 1.5× larger, orbit semi-axes tightened so the two fill the stage's width, and the trail visibly drawn so the orbit reads as one system.
- **A6. `scenes/dusk.js`, full-viewport stage at p = 1.** The reflection column brightens into a second glowing mass at the bottom of the screen (see `ldusk-t5000.png`). Right: the column narrows and dims toward the viewer's edge; nothing below the horizon is ever denser than the sun.
- **A7. `scenes/dusk.js` on /hire (`enter`).** The sun floats with no horizon. Right: the horizon band and a short reflection are visible at the footer's stage size on both widths.

**P2**

- A8. `sort`: reduce entry-side particle count or density by about a quarter at p < 0.3.
- A9. `hourglass` with `fill: 1`: cap the upper level so a clear gap remains under the top cap.
- A10. Verify frame time, the 8-bit state-buffer path and a real context loss on hardware.

### Front-end

**P0**

- **F1. `index.html`, `hire/index.html`: mark all running text as quiet.** Now: only statements carry `data-quiet`; body copy, the hero paragraph, counters, label rows and the small line on screen 4 sit over the tide. Right: every chapter passes one or two `data-quiet` rects that cover its whole copy column (wrapper elements are fine; stay within six per chapter). After A3, no tile may be visible inside any text block at 1440 or 390. Check `rm-s2`-style frames: mono labels such as "HOURS BACK EACH WEEK" currently have tiles through them.

**P1**

- **F2. `hire/index.html` hero on phones.** The week sits below the button and is cut by the fold; the counter comes after it. Right: at 390×844 the first screen shows h1, body, button and at least the top two-thirds of the week (shorten the body's top margin and the stage to about 40svh), with the counter directly under the stage.
- **F3. Dom's portrait (`site.css`).** The diamond clips his hat and shows the photo's pale lower corners. Right: `object-position` / scale so both faces sit at the same size and height in their diamonds, eyes on the horizontal diagonal.
- **F4. /hire `#who` layout.** Portraits and the `pair` stage feel unrelated. Right: on desktop the stage's vertical centre aligns with the portraits; on phones the stage follows the portraits instead of preceding the label.
- **F5. `#end` tone trigger.** Dusk begins while the last FAQ row is still half under the bar. Right: add 104px of space above `#end` or trigger the tone when `#end`'s top passes 60% of the viewport, so the FAQ leaves in daylight.
- **F6. After A1 lands:** re-check the reduced-motion hero. If the still 3D week is not as clear as the DOM week, use the DOM week there.

**P2**

- F7. Home screen 6: the sun at p = 0 is large and close to the statement on desktop; move the statement to 72svh or ask for a slightly smaller stage.
- F8. Real-device pass: iOS address bar with snap, 200% zoom, and one live FormSubmit send.

## Done by the Director

Nothing was edited. Every issue above sits in a file one builder owns, and none was faster to fix than to describe safely.

## Re-review

When A1–A3 and F1 are in, send the same eight captures (home and /hire, both widths, with and without `?field=off`) plus `?scene=week`, `?scene=mark` at 3s and 5s, and `?scene=tide&pulse=1`.

---

# Round 2

Same method: home and /hire at 1440×900 and 390×844 over time and through every scroll step; `?field=off`; `?motion=reduce`; lab states for pulse, pair (anchored), dusk and sort. Captures are in `/tmp/claude-0/s/977915048394/scratchpad/director/r2/`. No console errors in any capture. Still judged from software-rendered stills: real-GPU frame rate, a real phone and a live form send remain unverified (A10, F8).

## Verdict

**Not launch-ready yet, by one issue: 0 P0, 2 P1 (Artist 1, Front-end 1), both halves of the same fix.**

Everything else from round 1 is verified. The week now reads instantly as a week and is a real hero on /hire. The mark visibly turns. The pulse is a crisp ring. Dusk is clean on both pages. The /hire phone layout is composed. The one remaining flaw is tide tiles inside text that belongs to a chapter other than the active one, most visibly through the Care Plan price line on a phone.

## Round 1 items

| Item | Status | Note |
|---|---|---|
| A1 week reads as a week | **Verified** | Clear 5×8 on home and /hire, both widths. The lift and hover carry the depth. |
| A2 mark depth and motion | **Verified** | Frames at 1.5s, 3s and 5s differ clearly; silhouette holds at the sway's extremes. Thickness 0.4 approved. |
| A3 tide cut in quiet zones | **Verified** | No tiles inside any rect that is passed. See N1 for rects that are not passed. |
| A4 pulse | **Verified** | Crisp blue ring, empty centre (`lpulse-t3000.png`). |
| A5 pair | **Verified** | Superseded by the anchors work; see N3. |
| A6 dusk second glow | **Verified** | Gone. |
| A7 dusk horizon on /hire | **Verified** | Horizon row and short reflection at both widths. |
| A8 sort entry density | **Verified** | |
| A9 hourglass fill cap | Accepted on the Artist's report | Not captured at `fill: 1`. |
| A10 hardware | **Open (P2)** | Needs a real machine. |
| F1 all running text quiet | **Partly** | True for the active chapter. Fails for text of neighbouring chapters in view. See N1. |
| F2 phone hero | **Verified** | h1, body, button, link and the whole week on the first screen. |
| F3 Dom's portrait | **Verified** | Faces match in size and eye line. |
| F4 `#who` layout | **Verified** | Portraits and copy in one row on desktop; label, portraits, copy on phones. |
| F5 dusk trigger | **Verified** | FAQ leaves in daylight. See N2 for the space it cost. |
| F6 reduced-motion hero | **Verified** | The still 5×8 with sixteen blue is as clear as the DOM week. Keep it. |
| F7 screen 6 statement | **Verified** | |
| F8 real-device pass | **Open (P2)** | |
| Home week stage (addition) | **Verified** | 7-tile slabs, clear of the bar and the statement at 1440×900. |
| `pair` anchors (addition) | **Verified, with N3** | Bodies track the portraits after scroll; reduced motion is clean. |

## New items

### P1

- **N1 (Artist + Front-end). Tide tiles inside text outside the active chapter.** Seen on a phone through "Hosting, updates & basic support · $99/mo, billed annually" (`rm-s9.png`), through the "Stay." paragraph (`rm-s7.png`), and on desktop through "What leaves your desk" and the first service row while `#who` is active (`rd-s2.png`). Cause: quiet rects come only from the active chapter and are capped at six, but two or three chapters are often in view at once.
  - *Artist, `lattice.js` and `field.js`:* raise the quiet-zone limit from 6 to 16 (`uQuiet[16]`, the loop bound, and wherever the list is truncated). Rects fully outside the viewport can be skipped before upload.
  - *Front-end, `site.js`:* build the quiet list each time the active chapter or the set of visible chapters changes, from every `[data-quiet]` element in any chapter intersecting the viewport (active chapter's first), up to 16. Keep the bar and edge labels in the list.
  - *Right:* scroll /hire top to bottom at 390 and 1440, stopping anywhere: no tile inside any line of text, label or price.

### P2

- **N2 (Front-end). Empty stretch before the ending on desktop.** After the last FAQ row there is most of a screen of bare paper before dusk (`rd-s8.png`). Bring the gap above `#end` down to about 168px at ≥960px while keeping the rule that the tone turns only after the FAQ has passed under the bar.
- **N3 (Artist). Anchored `pair` halo is lopsided.** Adam's body shows as a heavy checkered crescent on the left; Dom's as a thin one on the right. It reads as intended only once it moves. Make the two crescents equal in weight at any moment (same radius, opposite phase), and let a tile or two of the clay and blue terminators show, so the colour code is visible in a still.
- **A10, F8.** Hardware and real-device verification, including one live FormSubmit send.

## Re-review

When N1 is in, send /hire at 390×844 with 22 scroll steps and at 1440×900 with 13. If no text has a tile in it, this is launch-ready.

---

# Round 3 (final)

## Verdict

**Launch-ready.** No P0 or P1 remains for either owner.

This is a verdict on software-rendered captures. Two checks still need a person with real hardware before the founders announce it; they are listed under P2 and neither is a design issue.

## How it was checked

- **Independent quiet-zone scan** (`/tmp/claude-0/s/977915048394/scratchpad/director/r3/scan.js` and `count.py`), written separately from the Front-end's. It measures the line boxes of the actual text nodes on screen, not the `[data-quiet]` rects, then hides the page content, captures the field alone and counts tile pixels inside each line box.

  | Page | Viewport | Scroll | Stops | Text line boxes | Lines with tiles |
  |---|---|---|---|---|---|
  | /hire | 1440×900 | instant jumps, incl. five far jumps | 20 | 453 | 0 |
  | /hire | 1440×900 | wheel scrolling | 24 | 580 | 0 |
  | /hire | 390×844 | instant jumps, incl. five far jumps | 26 | 391 | 0 |
  | /hire | 390×844 | wheel scrolling | 34 | 540 | 2, both negligible |
  | / | 1440×900 | instant jumps | 15 | 98 | 0 |
  | / | 390×844 | instant jumps | 15 | 86 | 0 |

  The two phone hits are 9 and 5 pixels at the edge of the hero's large "16" numeral, in the feather beside the week. Not visible as a tile in the numeral.

  Limits of the scan: closed FAQ answers were excluded (they are not rendered, but still report boxes). On the homepage my hiding rule did not hide the bar and edge labels, so those two were not measured there; they are clean by eye in every capture. The form panel is opaque and was excluded.
- **End-to-end captures** of both pages at both widths, over time and through every scroll step (`r3/hd-*`, `hm-*`, `rd-*`, `rm-*`). No console errors.

## Round 2 items

| Item | Status | Note |
|---|---|---|
| N1 tiles in text outside the active chapter | **Verified** | Scan above. The Care Plan line, "Stay." and the service rows are clean at both widths. |
| `pair` ghost after a jump (Front-end's find) | **Verified** | No residue inside `#who`'s copy after instant jumps or wheel scrolling through it. |
| N2 empty stretch before the ending | **Verified** | The sun now rises on paper directly under the FAQ; the tone turns after the FAQ has passed. |
| N3 lopsided `pair` halo | **Verified** | Both halos are equal in weight, with clay showing under Adam and blue under Dom. |

Nothing new was broken by the fixes. Checked again by eye: intro and mark, all three hourglass rests, the week on both pages, dusk and the constellation on both pages, calculator hourglass, pricing, form, FAQ, and the phone hero.

## How it stands against the brief

- **Captivating:** yes. The hourglass turn, the week coming back in blue, and the dusk ending are each worth the scroll, and the page is calm between them.
- **Unmistakably Relative:** yes. Everything is drawn in the logo's tile, and the clay-to-blue code carries from the first screen to the form.
- **Trustworthy:** yes. Prices and terms are plain, the form is unchanged and sits on quiet paper beside two real faces.
- **Mobile:** composed at 390 wide on both pages; no text has a tile in it.

## Remaining, P2 only

- **A10 (Artist) / F8 (Front-end): real hardware.** Frame rate on a MacBook and a recent iPhone, the iOS address bar with snap on the homepage, and the pulse ring at full frame rate.
- **One live form send (Front-end or founders).** The submit path was only tested against a stubbed FormSubmit. Send one real request on the deployed site and confirm it reaches adam@relative.dev.
- **A9 (Artist).** `hourglass` at `fill: 1` was accepted on report; glance at it in the calculator with a team of 20.
