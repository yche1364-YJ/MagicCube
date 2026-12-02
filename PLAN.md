# Magic Cube: plan, and what we cut

Studio: **Team 23D** (Christopher Roth, Koki Kamijima, Ying-Ju Chen)

This file records what we set out to build, what is in the final game, and what we cut and why.
The rules of the finished game are in [HOW-TO-PLAY.md](HOW-TO-PLAY.md).

## What we set out to build

A puzzle game on a Rubik's cube. Every tile carries a piece of path, a small traveller walks along the paths, and the paths only connect when the cube is turned the right way. Behind doors on the cube are puzzle rooms. Each of us designed the rooms of our own colours, and one of us integrated everything into a single game.

## What is in the final game

- One cube with 26 doors: five colours with five rooms each, plus the green door.
- White (number wall) and blue (stars, shell pool) by Christopher. Orange (mirrors and sunlight) by Koki. Yellow (shadow lamp) and pink (robot hide and seek) by Ying-Ju.
- One shared goal: every room adds a piece to a key; the complete key opens the green door.
- A story frame: a girl imagining the adventure in her playroom, with her toy explorer as the narrator.
- A playroom ending with one last puzzle.
- A six-step tutorial, a card that explains each room, a picture help page, save and continue, music and sound.

## What we cut, and why

| Cut | Why |
|---|---|
| Phone version | Touch controls for turning tiles, turning rows and looking around kept fighting each other. With the time left we chose to make the computer version solid. A phone version is planned for later. |
| Two separate modes (Puzzle mode and Explore mode) | Players had to switch modes to do anything. We merged them: click to walk, hold or right-click to turn a tile, drag to turn a row. |
| The early room types (clock, lamps, one-stroke drawing, gem door, pedestal) and their give-and-need item pairs | They came from the first prototype and did not belong to any teammate's colour. Once every colour had its own five rooms, they only added confusion. |
| The first yellow and pink designs (paint the floor, mix colours, push the pieces, shape sorter, fold the net) | Five different mini-games per colour meant five sets of rules to teach. We replaced each colour with one mechanic that grows over five levels. |
| A delivery story (the explorer as a courier bringing orders to rooms) | It did not connect to the cube or the rooms. The playroom story explains why the world is a toy cube and gives the ending a place to return to. |
| A fully 3D playroom with an animated girl as the background | Our 3D version looked much weaker than the illustration. We kept the illustration and animate small overlays on top of it. The walkable 3D room appears only in the ending, where the girl is not shown. |
| Dark, high-contrast room art (black floors, navy signs, neon text) | It clashed with the soft playroom look. Rooms were restyled to match the illustration. |
| Instruction signs on room walls and large text banners | They repeated each other and covered the puzzle. Each room now has one card on the first visit, and the same card behind the "?" button. |
| Walking in the shadow-lamp rooms | Carrying things one tile at a time was slow and hid the idea. Those rooms are now click only: pick a thing, click the stand, click the lamp. |
| A "put down" step in the robot rooms | The toy now follows the explorer, so hiding it is just walking to the right tile. |
| A separate lock message and banner for green key fragments | The key picture already shows progress, so the extra text was removed. |
| Making blue rooms follow the "Nth visit is level N" rule | Blue doors give specific numbers that the white rooms need. Reordering them would have broken that link. |

## How we worked with AI

- **We decide first.** The concept, the story, each room's mechanic and the look were decided by the team. Design changes were discussed, and usually shown as pictures or short videos, before they were built.
- **AI in the middle.** We used OpenAI Codex and Anthropic Claude to write and integrate the code, and ChatGPT to produce the playroom illustration from our direction. Each teammate's rooms keep their own check scripts (`scripts/`), which had to pass after every integration change so that one person's work never silently broke another's.
- **We judge last.** Every change was played and reviewed by a teammate. Many AI results were sent back: a 3D background that did not match the art, hints that explained controls instead of rules, prompts that repeated each other, and controls that were correct but not intuitive.

### What we learned

- AI is fast at building a variation once the rule is clear, and weak at knowing which rule is fun or clear to a new player. Play-testing by people found almost every real problem.
- It tends to add: more text, more buttons, more hints. Most of our direction was asking it to remove things.
- Automatic checks for each person's levels were what made it safe to let AI change a shared file.
- Visual consistency has to be stated as a rule and re-checked. Left alone, each new piece drifts to its own style.

## Still open

- A phone version.
- Blue rooms ordered by difficulty.
