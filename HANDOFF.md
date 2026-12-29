<!-- ABOUTME: Records the deployed Fork the Future interaction and sound refinements. -->
<!-- ABOUTME: Identifies the branch, tuning controls, verification steps, and review boundary. -->

# Fork the Future: refinement handoff

## Current state

Fabian’s requested changes are complete on `ftf-refinement` in `FH-Potsdam/speculativesoftware.design`. The branch is stacked on `feat/import-fork-the-future-website` at `fb24121`, not directly on `main`. Seven commits are pushed through `0d016a8`, matching `origin/ftf-refinement`. The working tree was clean at handoff. This file is local and excluded from Git.

[Branch preview](https://sites-ftf-ftf-refinement-61c622-j27v4h.b-cdn.net/) deployed successfully. No merge or production deployment was requested. Wait for Fabian’s feedback before making further changes. If asked to open a stacked PR, check the parent branch status first.

## Design and behavior

- Desktop menu labels are underlined and invert individually on hover or keyboard focus. Mobile menus are left-aligned with full-width buttons. Privacy and Imprint are separate FH Potsdam links, including without JavaScript.
- The three moving lines use local Monaspace Argon Variable v1.101. Menus and body text use BDO Grotesk. Keep the letters at a steady size and spacing. The broken-neon effect uses opacity masks and small weight changes, not skew or scaling.
- Bursts happen without a click or sound. The interval is 4–8 seconds at the edges and counts down up to 2.25 times faster near the center. Clicks and taps stop a burst and add 3 seconds of calm before the next interval. Reduced motion and hidden tabs suppress the effect.
- Each burst lasts 0.28–0.55 seconds. Three cuts displace coarse, high-contrast gradient bands. One tear spans 65–100% of the viewport width across the date, title, subtitle, and surrounding canvas. The text masks and canvas share the same horizontal bounds. Keep text in HTML and avoid whole-screen flashes.
- Sound is opt-in. The latest request explicitly adds sound to visual flickers **only while noise is enabled**. Each cut lowers the ambient noise and adds a 100 Hz buzz and a short high-frequency crackle in proportion to the light loss. Section-click sounds remain separate.

## Quick edit map

| What to change                               | Start here                                                            |
| -------------------------------------------- | --------------------------------------------------------------------- |
| Visual glitch parameters                     | [config.ts:119–143](src/scripts/future-gradients/config.ts#L119-L143) |
| Timing, row selection, and synchronized cuts | [glitch.ts](src/scripts/future-gradients/glitch.ts)                   |
| Canvas artifacts and banner paint order      | [render.ts:115–145](src/scripts/future-gradients/render.ts#L115-L145) |
| Text masks and font weight                   | [globals.css:414–442](src/styles/globals.css#L414-L442)               |
| Audio parameters                             | [config.ts:75–110](src/scripts/future-gradients/config.ts#L75-L110)   |
| Neon buzz and crackle                        | [tube.ts](src/scripts/future-gradients/tube.ts)                       |
| Background noise and click sounds            | [sound.ts](src/scripts/future-gradients/sound.ts)                     |

## What actually glitches

The effect can look like an overlay covering the banners. It is not a screenshot or a single layer over the page. The canvas and HTML change separately, using the same clock and horizontal bounds.

1. **Canvas:** `src/scripts/future-gradients/glitch.ts` selects ordinary gradient rows in `tearRows()` and assigns larger blocks across the three central banners in `tearCenter()`. In `src/scripts/future-gradients/render.ts:131`, `drawRow()` paints the normal gradient or solid banner background first, then `paintStrip()` paints displaced, coarse samples of another gradient over that background. This includes the solid bars behind the date, title, and subtitle.
2. **HTML above the canvas:** `src/styles/globals.css:414` dims the same screen region on all three `.ticker` elements. The `.ticker__track` mask at line 425 adds moving gaps and dim letters, with a small Monaspace weight change. The text is not copied, sliced, or displaced like the pixels. The masks make it fade, exposing the block beneath. Menus, links, and information panels are not masked. The cursor cross sits above both layers.
3. **Audio:** `cut()` in `src/scripts/future-gradients/glitch.ts` passes `1 - light` to the sound callback. Dimmer cuts produce stronger buzz and crackle and lower the ambient noise. `clear()` sends zero. `main.ts` connects this to `Sound.flicker`; the visuals run regardless of the sound switch.

To isolate the layers in browser DevTools, temporarily disable `mask-image` on **both** `.ticker` and `.ticker__track` during a burst. The canvas still paints blocks through the banner backgrounds. To preserve solid banner backgrounds instead, the design decision is whether `tearCenter()` should skip text rows. Do not change that behavior without Fabian’s direction.

## Where to refine the visuals

Start in `src/scripts/future-gradients/config.ts`. Line numbers refer to `0d016a8`. Most ranges are `[minimum, maximum]`, not fixed values. To inspect the effect locally, temporarily increase `GLITCH_DURATION` to `[2, 2]` so the three cuts are easy to see. Restore the tuning before committing unless requested.

| Lines   | Controls                                                                                                                                       | Effect                                                                                                                                                            |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 119–122 | `GLITCH_INTERVAL`, `GLITCH_DURATION`, `GLITCH_CALM`, `GLITCH_CENTER_RATE`                                                                      | Seconds between bursts, burst length, pause after interaction, and countdown speed near the center.                                                               |
| 124     | `GLITCH_TUBE_FLICKER`                                                                                                                          | Opacity per cut: `[0.08, 0.72, 0.16]`. Each entry also regenerates the canvas and triggers audio. Keep the sequence short to avoid rapid flashes.                 |
| 125–128 | `GLITCH_ROWS`, `GLITCH_ROW_BOOST`, `GLITCH_ROW_FIELD`, `GLITCH_BAND_ROWS`                                                                      | Row count, center multiplier, vertical reach, and height of repeated bands.                                                                                       |
| 129–131 | `GLITCH_TEAR_WIDTH`, `GLITCH_TEAR_ROWS`, `GLITCH_TEAR_BLOCK`                                                                                   | Width across the banners (65–100%), extra rows above and below, and individual block width. Increase block width for chunkier pixels without increasing coverage. |
| 132–138 | `GLITCH_STRIP_WIDTH`, `GLITCH_STRIP_SHIFT`, `GLITCH_DRIFT`, `GLITCH_BLOCK_WIDTH`, `GLITCH_LEVELS`, `GLITCH_CONTRAST`, `GLITCH_CENTER_STRENGTH` | Outer strip geometry, displacement, sampling, and contrast. Fewer levels give harder color steps; use at least two.                                               |
| 139–143 | `GLITCH_TUBE_SPACING`, `GLITCH_TUBE_LENGTH`, `GLITCH_TUBE_BREAK`, `GLITCH_TUBE_GAP`, `GLITCH_TUBE_WEIGHT`                                      | Character spacing and length of dim sections, vertical position and thickness of the horizontal break, and stroke weights.                                        |

For different behavior rather than tuning, edit `src/scripts/future-gradients/glitch.ts` (`advance`, `cut`, `tearRows`, `tearCenter`, `settle`, `clear`), `render.ts:115` (`paintStrip`), or `src/styles/globals.css:414–442` (masks). The row data is in `src/scripts/future-gradients/state.ts`.

## Where to refine the sound

- **Broken neon:** `src/scripts/future-gradients/config.ts:101–106`. `TUBE_HUM` is the pitch in Hz, `TUBE_VOLUME` the buzz level, and `TUBE_CRACKLE` the ignition noise level. `TUBE_CROSSOVER` separates low buzz from high hiss. Increase `TUBE_DECAY` for a longer spark or `TUBE_RESPONSE` for a softer transition. Change `src/scripts/future-gradients/tube.ts:14` for the oscillator, filters, and gain envelopes.
- **Continuous background noise:** `config.ts:75–84` and `108–110` in the same directory. `MASTER_VOLUME` affects everything. `VOLUME` affects noise over gradients; `NEUTRAL.volume` applies away from them, including over the banners. `BRIGHT`, `DARK`, and `WHISTLE` shape the tone. `sound.ts:65` maps pointer samples to sound, and `sound.ts:135` applies them.
- **Click sounds:** `config.ts:88–98` and `sound.ts:166` (`playBurst`). `BURST_*` is separate from the flicker. `NOISE_DUCK` is shared by click sounds and the neon effect; changing it affects both. Keep all sound behind the user’s switch and limiter.

## Other relevant files

`src/data/site.ts`, `src/lib/page-model.ts`, and `src/components/PageContent.astro` contain the content, legal destinations, and markup. `astro.config.mjs` registers the local fonts. The Argon license is in `public/fonts/monaspace-ofl.txt`.

## Verification and next steps

1. Read `AGENTS.md` and check `git status --short --branch` before editing. Use pnpm with the project’s mise tools. For the branch-only diff, compare `feat/import-fork-the-future-website...HEAD`.
2. For visual or sound review, use the deployed preview. For local checks, run `pnpm format`, `pnpm format:check`, `pnpm check`, and `STAGING=true pnpm build`. These passed. Serve `dist/` with `pnpm astro preview --background --port 4396` and stop it with `pnpm astro preview stop` when finished. Astro’s dev toolbar can overlap the mobile footer; test those links on the built preview.
3. Compare idle and center bursts on desktop and a phone-sized viewport. Confirm the three lines and canvas break and recover together, a click settles them, and reduced motion leaves them still. Check desktop keyboard focus and both legal links. These browser checks passed in Chromium with phone emulation, not on physical phones.
4. With noise off, verify visual flicker stays silent. Enable noise and listen at the center, then click during a burst and turn noise off. A browser analyser confirmed the 100 Hz signal followed all three cuts, subsided on click, and stayed off when muted. The perceived loudness and character still need Fabian’s listening judgment.
