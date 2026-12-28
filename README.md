# Dino Run — Endless Desert Arcade

A complete, dependency-free pixel-art endless runner that runs entirely in the browser. Outrun cacti, duck pterodactyls, scoop up golden eggs and chase the sun across an endless desert as day turns to starry night and back again.

Everything on screen — the dino, the desert, the sun, particles and the synthesized chiptune sound effects — is generated in code. The only static assets are four small self-hosted webfont files.

## Play

The site is a static bundle: serve this folder over HTTP and open `index.html`. In this workspace the dev server is already wired up through `start.sh` on port `3000`.

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Start / restart | `Space`, `Enter` (or the on-screen buttons) | Tap **Start run**, **Jump** or the stage |
| Jump | `Space`, `↑`, `W` (hold for a higher jump) | **Jump** button or tap the stage; hold for a higher jump |
| Duck / fast-fall | `↓`, `S` | **Duck** button; swipe down on the stage |
| Pause / resume | `P`, `Esc` (`Enter` also resumes; header button works too) | Pause button in the header |
| Quick restart | `R` | — (use **Restart** on the pause card) |
| Mute / unmute | `M` or the speaker button | Speaker button |
| Dino den | Open from the start screen, game-over card or jungle-ending card; tabs switch Dinos / Colors / Chasers; `Esc` closes, `Tab` cycles cards, `Enter` equips | Tap **Dino den**; tap a tab, then tap a card to equip it |

Tips:

- A quick jump tap clears a single low cactus; hold the jump for full height.
- Low birds (near the ground) need a jump, mid birds need a duck (or a well-timed full jump) and high birds can be ignored.
- Pressing down while airborne slams the dino back to the ground, which is useful after hopping a cactus.
- Golden eggs arc through the air worth **25 points each**. Score also builds with distance.
- Every **10,000 m** of best distance unlocks one more dino, one more color coat and one more chaser. The **Dino den** shows progress for the next tier, ready to equip the moment a run crosses it.

## Features

- **Endless, fair procedural runner** — cactus groups (single, double, triple and flowering), three pterodactyl altitudes and parabolic egg arcs, with a gentle speed ramp and a raised spawn timer after each egg arc. A simple input bot can survive indefinitely at top speed, so every pattern is clearable.
- **100-dino roster** — 10 pixel-art species (Classic, Raptor, Spike, Trix, Riptide, Midas, Frost, Blaze, Titan and Wisp) × 10 colorways (Original, Dusk, Mint, Ember, Cobalt, Rose, Amber, Violet, Jade and Onyx), each with its own day and night palette and pixel-art gear (frills, horns, back plates, sails, crowns, crystals, flame crests, armor spikes, wings, antennae). One new dino unlocks per 10,000 m of best distance across 100 tiers, so the whole roster spans 0 m → 990,000 m.
- **Color coats & chasers** — 10 extra colour coats (Sunset, Lagoon, Toxic, Royal, Midnight, Bubblegum, Copper, Glacier, Magma, Meadow) layer over any equipped dino, and 10 extra chasers (Scout, Bandit, Warden, Dune, Nomad, Frost, Ember, Jade, Violet, Specter) recolour the chasing ranger and add pixel accessories (scarves, capes, bandanas, backpacks, goggles, headlamps, shoulder pads, horns). Each set starts with its original look and unlocks one more look per 10,000 m.
- **Dino den** — a tabbed modal with all three collections, live pixel previews, locked silhouettes, palette swatches, per-card unlock distances, a progress bar for the next dino tier, and one-tap equip. Gear and accessories draw around the unchanged runner/chaser sprites and hitboxes, so every look plays identically.
- **Day / night cycle** — the desert, sky, sun/moon, clouds, ground and the active dino's palette cross-fade every ~6,200 px of distance (`Day 01`, `Night 01`, `Day 02`, …). The HUD pill shows the current phase.
- **Hidden jungle ending** — reaching **1,000,000,000 m** cuts from the desert to a pixel-art jungle clearing: the dino sprints through a glowing vine-covered stone arch, the ranger gives up the chase, and an ending card reports the run with **Run again**, **Dino den** and **Menu** actions. The equipped dino, colour coat and chaser are preserved in the cinematic, the discovery is saved to `localStorage`, and the start screen points toward the ending once all 100 dinos are unlocked.
- **Juicy feedback** — dust bursts, landing puffs, egg sparkles, floating `+25` score pops, screen shake, score bumps, an in-run toast when a 10,000 m tier unlocks dinos / colors / chasers together, and a wipeout tumble with a short beat before the game-over card appears (which includes an **Equip** shortcut whenever the run unlocked something new).
- **Persistent progress** — best score, best distance (which drives unlocks), selected dino, colour coat, chaser and sound preference live in `localStorage`, with graceful fallback if storage is unavailable or values are invalid. Tier-crossing distance is saved immediately; ordinary progress is flushed in coarse steps, on crash, on return to the menu, and when the page is hidden. A “New best” ribbon appears when you beat your record.
- **Responsive & touch-ready** — dedicated layouts for desktop, tablet, portrait phones, small phones and landscape phones. The Dino den uses 5 / 4 / 3-column grids with a scrollable roster inside the stage (100 cards stay readable down to 320 px without name clipping or tab overflow), game-over cards with the unlock callout fit short landscape stages, touch buttons meet a comfortable tap size, the stage and controls respect `env(safe-area-inset-*)`, and browser scroll / zoom / context-menu gestures are suppressed on the playfield.
- **Accessible by default** — semantic buttons with labels and pressed states (`aria-pressed` on den cards, `aria-disabled` on locked cards), proper tablist/tab/tabpanel semantics with arrow/Home/End keys, visible focus outlines, focus moved to the primary action on pause / game over, focus trapping and restoration while the Dino den modal is open, `aria-hidden` on decorative overlays, and a `prefers-reduced-motion` mode that removes shake and animations.
- **Zero runtime dependencies** — no frameworks, no build step, no network requests. Game art is drawn on a low-resolution canvas (around 300–600 × 270 logical pixels) and nearest-neighbour scaled; static sky, mesa and ground layers are cached offscreen for speed. The chasing ranger and his net are decorative and spaced well clear of the dino at every stage size.

## Project layout

```
index.html          Page shell, HUD, overlays, Dino den, touch dock
styles.css          Theme, responsive layout, Dino den, safe-area and reduced-motion rules
game.js             Canvas renderer, physics, spawning, audio, input, dino roster, unlocks, persistence
assets/fonts/       Self-hosted woff2 webfonts (Bungee, Silkscreen, Space Grotesk)
screenshots/        Local visual-check captures (git-ignored)
start.sh            Static dev server entry point (workspace runtime)
```

### Debug hook

Appending `?debug=1` to the URL exposes a small `window.__dino` helper used by the automated checks (`snapshot`, `skip(seconds)`, `clear()`, `setTimer(seconds)`, `addCactus()`, `addBird()`, `addEggArc()`, jump/duck helpers, `setBestDistance(m)`, `setDistance(m)`, `ending()`, `finishEnding()`, `selectSkin(id)`, `selectDye(id)`, `selectChaser(id)` and `openDen(tab)` / `closeDen()`). `snapshot` also reports `bestDistance`, the equipped `skin`, `dye`, `chaserSkin`, `denOpen`, `jungleFound`, `endingShown` and the current `endingTime`, plus the full `skins`, `dyes` and `chasers` rosters with each entry's unlock tier and state. It is completely inactive on normal URLs.

## Tech notes

- **Rendering**: one `<canvas>` (`#game`), `image-rendering: pixelated`, logical resolution computed from the stage size so the runner stays readable in both portrait and landscape. Offscreen caches are rebuilt when the palette, size or night blend changes.
- **Loop**: `requestAnimationFrame` with fixed 1/60 s simulation substeps (capped at 9 per frame), so slow frames do not slow the game clock or let obstacles tunnel.
- **Audio**: Web Audio oscillators/noise for jump, land, duck, egg pickup, milestone chime, pause and crash — no audio files to download. The context is created lazily on the first user gesture so autoplay policies are respected.
- **Fonts**: Bungee, Silkscreen and Space Grotesk are self-hosted from `assets/fonts/` under the SIL Open Font License.

## Automated checks used during development

The following local-only scripts (not part of the shipped site) were used against the running server:

- mechanics regression: jump heights, cactus / bird hitboxes, egg arc bonus, night cycle labels, pause freeze, game-over UI, restart and mute;
- touch suite: tap-to-start, hold-to-jump, short hop, duck hold, stage tap / swipe, multi-touch fast-fall, header pause / resume, pause-card restart, game-over / menu dock states;
- persistence: best score and sound preference across reloads, new-best ribbon logic, corrupt-storage fallback;
- soak bot: six 150-second simulated runs at maximum speed with no failures;
- customization suite: reaching 10,000 m in a live run toasts and unlocks Raptor, the Sunset coat and Scout, all 10 unlock tiers (10,000 m – 100,000 m) gate dinos, colors and chasers correctly, equipping one of each survives reloads, locked cards reject clicks and keyboard shortcuts, invalid saved IDs fall back safely, every one of the 100 dino cards, 11 color cards and 11 chaser cards renders a non-empty preview, and the Dino den modal traps / restores focus, cycles tabs with arrow keys, and blocks game shortcuts;
- mobile layout suite: start, den (5 / 4 / 3-column scrollable grids) and game-over cards fit inside the stage at 320×568 through 1440×900 including 640×360 and 844×390, no den card name clips or tab overflows, spacing between dino, ranger and net stays clear, and touch controls (tap / hold jump, hold duck, swipe down) work;
- visual passes via Playwright screenshots at desktop, tablet, portrait / landscape phone sizes.

---

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/patriksuskovic-beep/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/patriksuskovic-beep/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/patriksuskovic-beep/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/patriksuskovic-beep/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/patriksuskovic-beep/PlayGround).
- 🛠️ [Check build runs](https://github.com/patriksuskovic-beep/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/patriksuskovic-beep/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/patriksuskovic-beep).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
