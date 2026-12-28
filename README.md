# PlayGround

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

---

# Saurian Empires — Age of the Sundered Sea

A complete, single-player **Total War-style dinosaur empire campaign**: conquer an illustrated continent province by province on a turn-based strategic map, then command your regiments in real-time tactical battles.

Everything runs locally in the browser — no build step, no network calls and no external services. Dinosaur artwork, the campaign map, battlefields and sound effects are all generated procedurally at runtime, with locally bundled fonts.

## Play

Serve the folder with any static HTTP server and open `index.html`:

```bash
python3 -m http.server 3000
# then visit http://127.0.0.1:3000/index.html
```

Or run `./start.sh` if you use the bundled OMGithub runtime.

## Features

- **Three playable empires** with distinct rosters and bonuses:
  - **Verdant Concord** (Normal) — resilient, prosperous, cheaper construction.
  - **Ashfang Dominion** (Hard) — melee frenzy, cheap recruits, starts at war with everyone.
  - **Skytalon Imperium** (Normal) — flying legions, extra campaign movement, stronger ranged units.
- **Turn-based campaign** — 18 illustrated provinces, army movement, mustering, recruiting, upgradeable hatcheries, walls and markets, economy, diplomacy (war, peace, pacts, tribute), an aggressive AI and victory/defeat conditions (hold 12 provinces).
- **General-led armies** — each empire's starting hosts are commanded by powerful crowned Generals with elite stats, command auras and battlefield abilities. Generals appear as map units; click a General (or its host) to open the army panel and recruit regiments. Generals fight alongside their regiments in tactical battles.
- **Real-time tactical battles (or auto-resolve)** — deploy and command multiple regiments, box-select and issue move/attack orders, trigger special abilities, manage morale, pause and change speed, or retreat.
- **Quality-of-life** — local autosave and manual save/continue, campaign chronicle, in-game help, mute toggle, and a responsive touch interface with zoomable/pannable map and mobile battle HUD.
- **Procedural presentation** — canvas-drawn dinosaurs and portraits, parchment-style campaign map, themed battlefields, and Web Audio synthesized sound effects.

## Controls

- **Campaign:** click/tap a province, a General, or an army token to select it. Clicking a crowned General opens its army panel so you can recruit regiments. With a host selected, click a highlighted neighbour to march or attack. Use **+ / ⤢ / −** to zoom and fit the map; drag to pan when zoomed; pinch or mouse-wheel to zoom. `Esc` closes dialogs / collapses the mobile command sheet.
- **Battles:** click or tap a regiment, then click ground to march or an enemy to charge. Drag to box-select; `Tab` cycles regiments and `1`–`9` pick one. `E` selects all, `Q` triggers the special ability, `Space` pauses, and the **Retreat** button withdraws (press twice to confirm). On touch screens: tap a regiment, then tap the field or an enemy.
- **Shortcuts:** `D` diplomacy, `C` chronicle, `H` help, `M` mute.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html` | Page shell, title, campaign HUD, battle HUD and modals root |
| `css/style.css`, `css/fonts.css` | Responsive UI, campaign and battle styling; local font faces |
| `js/data.js` | Factions, units, buildings, regions, themes and balance data |
| `js/geo.js` | Province geometry, adjacency and hit-testing |
| `js/art.js` | Procedural dinosaur drawing and portraits |
| `js/campaign.js` | Campaign rules: economy, recruitment, AI, battles resolution, saves |
| `js/campaign-map.js` | Animated illustrated campaign map (zoom, pan, markers) |
| `js/battlefield.js` | Procedural battlefield baking and ambient effects |
| `js/battle.js` | Real-time tactical battle simulation and controls |
| `js/audio.js` | Generated sound effects (Web Audio) and mute setting |
| `js/main.js` | Application shell wiring title, campaign, battles, saves and modals |
| `assets/fonts/` | Locally bundled Barlow, Barlow Condensed and Cinzel (OFL) |
