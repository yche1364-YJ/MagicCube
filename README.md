# Magic Cube

> **Game:** Magic Cube · **Studio:** Team 23D · **Members:** Christopher Roth, Koki Kamijima, Ying-Ju Chen

| | Link |
|---|---|
| 🎮 **Play** | https://yche1364-yj.github.io/MagicCube/ |
| 📄 How to play | [HOW-TO-PLAY.md](HOW-TO-PLAY.md) |
| 🎬 Trailer | [trailer/magic-cube-trailer.mp4](trailer/magic-cube-trailer.mp4) |
| 🗺 Plan and what we cut | [PLAN.md](PLAN.md) |
| 📊 Presentation | [docs/Magic-Cube-presentation.pdf](docs/Magic-Cube-presentation.pdf) |
| 🛠 Dev tool (team only, password) | https://yche1364-yj.github.io/MagicCube/dev/ |

<img src="docs/images/shot-title.jpg" width="49%" alt="Title screen"> <img src="docs/images/shot-cube.jpg" width="49%" alt="The cube in the playroom">

## The idea

A girl is playing in her playroom with a toy explorer and a Magic Cube. Everything inside the cube is her imagination.

The explorer walks along the paths on the cube. Paths only connect when the cube is turned the right way, so the player turns rows and single tiles to reach the doors. Behind each door is a small puzzle room. Every room solved adds a piece to a big key. When the key is complete, the last door opens and the story returns to the playroom.

## How the game is built

- The cube has **26 doors**, one on every outer piece.
- **Five colours** have five rooms each. In each colour, four are ordinary rooms and the centre one stays locked until the other four are solved.
- The **green door** is the last door. It opens when all five colours are complete.
- After the green door, the playroom becomes a small 3D room with one final puzzle.

| Colour | Room | Made by |
|---|---|---|
| White | Fill a 6×6 number wall, then cross the floor to the door | Christopher Roth |
| Blue | Find a number hidden in the stars, or make one with shells in a pool | Christopher Roth |
| Orange | Turn mirrors to send sunlight to every crystal | Koki Kamijima |
| Yellow | Use a lamp to make a shadow fill a dotted outline | Ying-Ju Chen |
| Pink | Hide a toy from a robot wearing coloured glasses | Ying-Ju Chen |

White rooms need numbers that are found outside them: some lie on the cube as number balls, others are won in blue rooms. This sends the player back and forth between the two colours.

## Screenshots

| | |
|---|---|
| <img src="docs/images/shot-explorer.jpg" alt="Choose your explorer"><br>Choose your explorer | <img src="docs/images/shot-tutorial.jpg" alt="Tutorial"><br>The explorer teaches the controls |
| <img src="docs/images/shot-roomcard.jpg" alt="Room card"><br>A card explains each room on the first visit | <img src="docs/images/shot-orange.jpg" alt="Orange room"><br>Orange: mirrors and sunlight |
| <img src="docs/images/shot-white.jpg" alt="White room"><br>White: the number wall | <img src="docs/images/shot-blue-stars.jpg" alt="Blue star room"><br>Blue: a number in the stars |
| <img src="docs/images/shot-blue-pool.jpg" alt="Blue pool room"><br>Blue: the shell pool | <img src="docs/images/shot-yellow.jpg" alt="Pink room"><br>Pink: hide the toy |
| <img src="docs/images/shot-pink.jpg" alt="Yellow room"><br>Yellow: the shadow lamp | <img src="docs/images/shot-playroom.jpg" alt="Playroom ending"><br>The playroom at the end |

## Controls

| Action | Mouse | Keyboard |
|---|---|---|
| Walk to a tile | Click the tile | W A S D or arrow keys |
| Turn one tile's path | Hold the mouse on it, or right-click | |
| Turn a whole row | Drag across the cube | |
| Look around | Drag the empty space | |
| Zoom | Scroll | |
| Go into a door | Walk onto it, then click it again | Enter |

The full rules are in [HOW-TO-PLAY.md](HOW-TO-PLAY.md).

## Team

**Team 23D**: Christopher Roth, Koki Kamijima, Ying-Ju Chen.

The three of us came up with the game together: the concept, the story, the puzzle designs and the art direction are the team's own.

## Tools

We used AI coding assistants (OpenAI Codex and Anthropic Claude) to help write and integrate the code. The playroom illustration was made with ChatGPT from the team's direction. The ideas and design decisions are ours.

## Music and sound

| Track | Used for | Source and licence |
|---|---|---|
| Chasing Critters (No Drums), by Chris Raggatt | Opening and cube music; the core, the playroom and the ending (two cuts) | SoundQ Music, Team License |

All sound effects are generated in code. Details are in [CREDITS-music.md](CREDITS-music.md).

## Platform and what is next

This version is made for a computer with a mouse and keyboard. A phone version is planned for a later release.

## Project structure

```
index.html        The game (single file, three.js r128 from a CDN)
dev/index.html    Team tool for designing paths and browsing the rooms
assets/           Playroom illustration and music
scripts/          Checks for the white, blue and orange levels
docs/images/      Screenshots used in this README
prototypes/       Earlier experiments
HOW-TO-PLAY.md           How the game plays
PLAN.md           The plan, what we cut and why, how we worked with AI
trailer/          The trailer
CREDITS-music.md  Music credits
```

There is no build step. Open `index.html` through any local web server, or use GitHub Pages.
