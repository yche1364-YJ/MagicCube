# Magic Cube — White + Blue + Orange

> A puzzle game by **Team 23D**: Christopher Roth, Koki Kamijima, Ying-Ju Chen.

| | Link |
|---|---|
| 🎮 **Play the demo** | https://yche1364-yj.github.io/MagicCube/ |
| 🛠 **Dev tool** (team only, password) | https://yche1364-yj.github.io/MagicCube/dev/ |
| 📄 Design doc (EN) | https://claude.ai/artifact/75xEzGdAY1R79nwgBR6trb |

Based on Koki's Unity prototype: https://kkoki0808.github.io/MagicCubePrototype_Koki-Demo/

<img src="docs/images/demo.png" width="320" alt="Demo screenshot">

---

## Concept

The world is a **scrambled Rubik's cube**. Every square carries a raised black path.
A little traveller walks along those paths — but the paths only connect when the cube is turned the right way.

A 3×3 Rubik's cube has **54 coloured facelets**: nine of each colour. There are **26 entrances — exactly one white dot on each outer piece** (6 centres + 12 edges + 8 corners); the hidden core is the 27th piece.

| Colour | Entrances | Rooms |
|---|---|---|
| White | 5 | 6×6 Sudoku (croth03): 5 boards, 0 → 13 blanks |
| Blue | 5 | Sky ×2 · Water ×2 (helpers for white) · Deep-blue centre (2 stages) |
| Orange | 5 | Solar Reflection, levels 1–5 |
| Yellow | 5 | Colour match: paint · mix · light · sequence · restore a face |
| Pink | 5 | Shape: shadow · push · sorter · walk the shape · fold the net |
| Green | 1 (centre) | *being designed* |

<img src="docs/images/entrances_26.png" width="520" alt="26 entrance positions">

Dot positions live in `ENTRANCE_PLAN` in `index.html`; `node scripts/validate-orange.js` checks there is one dot per piece.

Step into a registered facelet entrance to enter its puzzle space. White entrances contain 6×6 Sudoku levels. Blue entrances contain sky and water alignment puzzles that provide numbers or number fragments required by the white rooms.

## Your explorer

The game starts on a **Choose your explorer** screen: pick a colour, eyes (one eye / two eyes / happy) and a hat (none / keyboard cap / explorer hat). The explorer always carries a backpack — a treasure peeks out of it while your bag holds an item. The choice is remembered on that device; the **Explorer** button (bottom right) changes it while on the surface.

## How to play

**Two modes** (switch at the bottom):

- 🧩 **Puzzle mode** — rearrange the cube
  - **Swipe** across the cube → turn a row
  - **Tap** a square → spin that square
  - **↶** undo · **◀ ▶** rotate the view
- 🚶 **Explore mode** — walk the paths
  - **Tap** a square or use the **arrow keys** to walk
  - Paths can wrap around the cube's edges

**Rooms**

1. Walk onto a registered pit → an **Enter** button appears.
2. Inside the room, solve the puzzle. Press **Return to surface** to go back to the same facelet.
3. A solved entrance turns into a **gold square**. Visited white entrances retain a symbol showing their current requirement, even after the cube moves.
4. Items you collect go into the **bag** (bottom left). In a room that needs one, tap the item to use it.

**White-and-blue first pass**

- Enter any unvisited white facelet to assign the next Sudoku difficulty.
- Restore puzzle-specific numbers found in blue rooms or along the outer maze.
- Complete the physical 6×6 Sudoku board using numbers 1–6 and 2×3 regions. The physical board is the puzzle; there is no duplicate popup grid.
- The solved Sudoku becomes a 3D floor. Cross it in consecutive two-step pairs totalling seven.
- Reaching the door completes the white entrance; its future door reward is intentionally still open.
- The first blue alignment teaches the mechanic by revealing a complete number.
- Sky rooms are perspective puzzles: the grounded player changes viewpoint until only the stars form the target. Water rooms reuse the original demo's clearer wall-reference language: the player starts on the green submerged block and traces the continuous 3×3 wall path to its gold endpoint; any wrong step resets the trace.
- Later sky and water alignments reveal matching top and bottom fragments that combine into a number.

**Orange — Solar Reflection** *(ported from the orange contributor's prototype, original in `prototypes/orange-solar-reflection.html`)*

- Enter any orange facelet: the five orange entrances get mirror levels 1–5 in the order you enter them.
- Sunlight enters the room from one wall. **Tap a gold mirror** to turn it 90°. **Blue mirrors on wheels**: tap to select → tap a glowing floor tile to move it → tap it again (or **R**) to rotate.
- Light every crystal at the same time to solve the room. Orange rooms are independent: they need no items from other colours.
- Levels are checked by `node scripts/validate-orange.js`.

**Levels are triggered, not placed** — for orange, yellow and pink, the Nth entrance of a colour you enter is that colour's level N, wherever it is on the cube (white already works this way; blue is still position-based).

**White levels 2–5** follow croth03's method: a valid 6×6 solution is chosen first, a sum-7 pair route from the entry to the door is verified, then clues are removed (4, 7, 10, 13 blanks) keeping a single solution. Each needs one number made from a sky ▲ and a water ▼ fragment. Checked by `node scripts/validate-white-levels.js`.

**Blue** — sky and water rooms are reusable helpers; they turn gold once every white room is solved. The **deep-blue centre** then opens: stage 1 traces a long water path, stage 2 is a sky alignment from the corner marker (look up until the stars form ◆).

**Yellow — colour match** 1 Paint the floor (tap tiles to copy the wall) · 2 Mix colours (stop on paint pads, light lamps with the matching mix) · 3 Coloured light (buttons switch red/green/blue lamps, match the crystal) · 4 Colour sequence (stop on colours in the order the wall flashes) · 5 Restore a face (swap tiles so no colour repeats in a row or column)

**Pink — shape** 1 Shadow match (turn/tip a floating shape until its shadow fits) · 2 Push the pieces (sokoban into outlines) · 3 Shape sorter (carry shapes to matching holes) · 4 Walk the shape (paint the U in one stroke) · 5 Fold the net (pick the net that folds into a cube)

**Legacy prototype room types**

- **Give / need pairs (10 pairs)** — one room gives an item, another room needs it:
  - Clock → Sudoku (a number 1–4)
  - Lamps → Gem door (red / blue / green gem)
  - One-stroke drawing → Shape pedestal (star / triangle / heart)
- **Stand-alone rooms (6)** — solve it and get a reward:
  - One-stroke → ✏️ **Path pen** (redraw a square's path)
  - Lamps → 🧭 **Guiding light** (shows where to go)

| Clock | Sudoku | Lamps | Gem door | One-stroke | Pedestal |
|---|---|---|---|---|---|
| <img src="docs/images/clock.png" width="110"> | <img src="docs/images/sudoku.png" width="110"> | <img src="docs/images/lamps.png" width="110"> | <img src="docs/images/gemdoor.png" width="110"> | <img src="docs/images/stroke.png" width="110"> | <img src="docs/images/pedestal.png" width="110"> |

**Tutorial (first rooms)**

A glowing square shows the first white entrance: a physical 6×6 Sudoku with one externally locked number.
You cannot finish it → return to the surface → follow the marked blue entrance → collect the number → return to the same marked white entrance → restore the physical tile → complete the Sudoku → the same board becomes the sum-seven floor → reach the door.

**Faces** — when all nine squares of one face line up, that face's paths glow.

**Ending** — the full entrance plan and central reward structure are still being designed by the team.

## Dev tool

A page for the team to **design paths by hand**: draw freely on the unfolded six-face map, and the drawing shows up live on the 27 pieces in 3D.
Tools: Draw · Erase · Pick piece · line size · ink colour · Undo · Clear all.

<img src="docs/images/dev_desk.png" width="560" alt="Dev tool">

- Protected by a simple password (ask the team). It only keeps casual visitors out — it is **not** real security, since this is a static site.
- On GitHub Pages, drawings are saved **on your own device only**. The claude.ai version of the Dev tool shares drawings with the team.

## Open questions

- What the solved cube looks like (gift box vs. one big loop — see `docs/images/`)
- How each contributor's colour registers entrances and contributes to restoration
- Story / narrative
- Ending inside the core

## Project structure

```
index.html        Game demo (single file, three.js r128 from CDN)
scripts/          Deterministic puzzle and route validation
                  plus a zero-dependency local preview server
dev/index.html    Dev tool (path designer)
docs/images/      Screenshots used in this README
prototypes/       Earlier experiments (2D squares, 9 cubes, illusion rooms, …)
```

No build step — open `index.html` in a browser, or use GitHub Pages.

### Turn on GitHub Pages (one time)

Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.

---

## How to play

See [PLAY.md](PLAY.md) for the full walkthrough of the rules, the key, the rooms and the ending.

## Team

**Team 23D**: Christopher Roth, Koki Kamijima, Ying-Ju Chen.

The game concept, the story, the puzzle designs and the art direction are the team's own.

## Tools

We used AI coding assistants (OpenAI Codex and Anthropic Claude) to help write and integrate the code. The playroom illustration was made with ChatGPT from the team's direction. The ideas and design decisions are ours.

## Music and sound

| Track | Used for | Source and licence |
|---|---|---|
| Chasing Critters (No Drums), by Chris Raggatt | Opening and cube music, ending music (two cuts) | SoundQ Music, Team License |
| Hammered Wood | Playroom puzzle | Original, composed by Ying-Ju Chen |

All sound effects are generated in code. Details are in [CREDITS-music.md](CREDITS-music.md).

## Platform and what is next

This version is made for a computer with a mouse and keyboard. A phone version is planned for a later release.
