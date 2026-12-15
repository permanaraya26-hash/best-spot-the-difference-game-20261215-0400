# The Cartographer's Atlas — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/permanaraya26-hash/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/permanaraya26-hash/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Twin maps, one lie each. A spot-the-difference game entered in the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty "Make the best spot the difference game".

Five hand-drawn parchment plates — the Verdant Coast, the Ember Desert, the
Frostfjord, the Coral Reach, and the Capital at Dusk — each hiding eight
differences between the surveyor's original and the copyist's twin: 40 lies
in all. Early lies are bold (a whole whale gone); late ones are sly (one
letter in a place-name, a flag quietly re-coloured).

## How to play

- Click a difference on **either** map to ring it in red on both.
- Wrong clicks burn 8 seconds of candle; the clock tightens every plate.
- **H** spends a hint (3 per plate, −5s): a gold beacon marks a lie.
- **M** raises the magnifier — a brass lens on one twin, a ghost lens
  mirroring it on the other, so details compare side by side.
- Arrow keys steer a brass reticle, **Enter** rings the spot.
- **P** pauses, **R** restarts the plate, **N** mutes the chimes.
- Streaks pay: consecutive finds are worth more, and pitch climbs with them.

## Run it

Static files, no build step, no network. Serve `game/` with any static
server (or open `game/index.html` in desktop Chrome):

```sh
npx serve game   # or: python3 -m http.server -d game
```

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to `/output` and writes `dossier.json` with
`buildDossier` from `vendor/makefun-game.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/src/atlas-scenes.js` — the five plates and their forty lies
- `game/src/map-icons.js` — the hand-drawn symbol set (procedural canvas)
- `game/src/map-painter.js` — parchment, coastline, route, found-rings
- `game/src/game-state.js` — rules: clock, hints, streaks, scoring
- `game/src/magnifier.js` — the dual lens
- `game/src/hud.js` — counter, cartouche, buttons, end screens
- `game/src/input.js` — mouse + keyboard reticle
- `game/src/audio.js` — synthesised WebAudio chimes, no audio files
- `game/src/main.js` — the candle-lit loop that wires it together

All art is drawn procedurally in canvas 2D; no borrowed images.

## License

MIT — see [LICENSE](LICENSE).
