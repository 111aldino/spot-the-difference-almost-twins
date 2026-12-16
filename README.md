# Almost Twins — A Spot-the-Difference Postcard Hunt

Entry for the Make Fun bounty **best-spot-the-difference-game-20261215-0400**
(reward pool $100, shared by the top 50; deadline Wednesday 16 December 2026,
11:00 WIB).

## The game

Four hand-painted postcards, each shown as a pair of near-identical twins.
Every postcard hides exactly **12 differences** — a missing bird, a repainted
door, a clock telling another time, a seahorse that turned around. Click
either picture to ring a difference in gold on both panels; the big counter
in the middle always shows how many are left.

1. **Dawn on Bramble Lane** — an Alpine bakery street at sunrise.
2. **Maple Hour** — a Kyoto tea garden in autumn, koi pond and crane.
3. **Reef Lab** — a research dome on the coral shelf, diver and octopus.
4. **Orbit Greens** — a retro space-station greenhouse with a robot gardener.

All art is original vector painting in canvas 2D code (no images, no
libraries, no network); all sound is procedural WebAudio. The scenes are
alive — clouds drift, leaves fall, bubbles rise — but both twins share the
same animation clock, so movement never betrays a difference. Differences
are fixed data with coordinates, radius and a written label, so every hunt
is fair and repeatable.

## How to play

- **Mouse / touch:** click a difference in either postcard.
- **Keyboard:** arrows or WASD move the mirrored crosshair, Enter/Space
  marks the spot (Shift for fine steps).
- **H** hint (pulsing ring, 12 s cooldown, −50), **Z** magnifier ×2,
  **P** pause, **R** restart postcard, **N** next postcard,
  **1–4** jump to a postcard, **M** mute.

Scoring: 100 points per find plus a combo bonus for streaks, −25 for a
miss, and a time bonus for finishing quickly. Each postcard earns 1–3
stars; solving all four gives a final grade from D to S.

## How to run

Play it with any static file server, then open `game/index.html` in a
desktop browser:

```sh
python3 -m http.server 8000
# open http://localhost:8000/game/
```

Package the entry (copies `game/` and `screenshots/` to the output
directory and writes `dossier.json`) with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/almost-twins-out node main.ts
```

## Layout

- `game/index.html` — page shell (system fonts only, works offline).
- `game/src/art.js` — seeded vector-painting toolkit.
- `game/src/scenes.js` — the four postcard painters + difference data.
- `game/src/audio.js` — procedural WebAudio sound effects.
- `game/src/main.js` — game state, HUD, input, effects, scoring.
- `screenshots/` — real 1280×720 renders of the game.
- `main.ts` — deterministic entry packager (see above).
- `vendor/makefun-game.ts` — kit dossier builder, copied unchanged.

## License

MIT — see `LICENSE`.
