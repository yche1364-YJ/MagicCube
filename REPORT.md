# REPORT — Magic Cube

**Course:** AME 294 — Games and AI (Capstone)
**Studio:** Team 23D
**Members:** Ying-Ju Chen · Koki Kamijima · Christopher Roth
**Play:** https://yche1364-yj.github.io/MagicCube/ (how to play: `HOW-TO-PLAY.md`)
**Prompt archive:** [`PROMPT_LOG.md`](PROMPT_LOG.md). References such as `C-06`, `K#047` or `Y-42` point to entries there.


---

# Part 1 — Game Design Document (shipped game)

## 1.1 One sentence

*Magic Cube* is a browser 3D puzzle game set in a child's imagination: you walk the surface of a toy cube, turn its tiles and rows to reach 26 doors, solve one kind of puzzle per colour to fill in a five-colour key, and open the last green door, where the imagination ends and a final puzzle in the child's real playroom turns the cube into a kaleidoscope.

**Theme.** Any space, even a flat 2D surface, holds room for creativity and imagination. A girl is playing in her playroom with a toy explorer and a Magic Cube; everything inside the cube is her imagination, and each colour is a different imagined world (`Y-43`).

**Platform.** Browser, computer with mouse and keyboard. No install.

## 1.2 Core loop

1. **Explore the outer cube.** Walk the paths, turn single tiles or whole rows so the paths connect, and pick up number balls (`C-14`).
2. **Enter a door.** The suggested next door has a breathing outline.
3. **Read the room card.** The first time you enter a room, a card explains it in pictures and one sentence.
4. **Solve the room.** Each colour has one mechanic. Some rooms need something from elsewhere: white number walls need numbers found on the cube or won in blue rooms (`Y-13`, `C-03`).
5. **Collect the reward** (a key piece, sometimes a number), then go back to the cube.
6. **Four rooms in a colour** unlock that colour's centre room. **Five centre rooms** complete the key, which opens the **green door**.

## 1.3 ★ Key design rule: difficulty follows the player, not the map

We wrote one rule into the game on purpose: **a room's level is decided by how many times the player has entered that colour, not by where the door is** (`Y-25`; Koki uses the same rule for orange, `K#038`).

- The **first** door a player enters in a colour is always **level 1**: the easiest puzzle, introduced by a guide card with pictures.
- The **second** door entered in that colour is level 2, and so on up to level 4. Each level adds one new element on top of what the player already knows.
- The **centre room** of each colour is always **level 5**, the hardest, and opens only after the other four.
- So whatever path a player takes around the cube, they always meet a colour's ideas in the right order. Nobody lands in a hard room first by accident.
- **Exception:** in blue, the puzzle type and the number it gives belong to the door, because white rooms depend on those numbers (open point in HOW-TO-PLAY.md).

**How the levels were made harder** (Ying's method for pink and yellow): first write the level-1 rule in plain words, then ask the AI for the next level by adding exactly **one** thing: one more colour, one more object, one more robot, or one more condition. The tables in 1.6 show the result.

## 1.4 Controls

**On the cube**

| Action | Mouse | Keyboard |
|---|---|---|
| Walk to a tile | Click the tile | W A S D or arrow keys, one tile at a time |
| Turn one tile's path | Hold the mouse on it, or right-click | |
| Turn a whole row | Drag across the cube | |
| Look around / zoom | Drag empty space / scroll | |
| Go into a door | Walk onto it, then click it again | Enter |

Sources: `Y-32`, `Y-47`, `C-14`. One control scheme replaced the earlier separate Explore / Rotate modes (`Y-10` → `Y-32`).

**In rooms**

| Colour | What the player does |
|---|---|
| White | Click a floor tile or an available number (either first) to fill the 6×6 board; then walk across the solved floor in groups that add up to the target (`C-04`, `C-05`) |
| Blue sky | Move until the stars line up into a number; hold the view; cross the glowing pieces (`C-06`, `C-07`) |
| Blue water | Click shells to add/remove exactly the required number to form a digit (`C-06`, `C-08`) |
| Orange | Click a mirror face to rotate it; click its blue base / MOVE, then + HERE, to move it. The explorer stands still (`K#038`, `K#051`) |
| Pink | Move the toy to a tile that looks the same as the toy through the robot's coloured glasses, before the robot looks (`Y-41`, `Y-42`) |
| Yellow | Click a thing, then click the stand in front of the lamp; click a ring on the lamp pole to slide the lamp (`Y-41`) |
| Every room | **?** shows the room card and controls again; the big cube button goes back to the cube; the round arrow restarts the room |

## 1.5 Reward, Damage and End

**Reward.** 25 key fragments in total (`Y-35`, `Y-39`, `C-12`):

- **20 colour pieces:** in each of the five colours, each of the four ordinary rooms gives one piece of that colour's key (4 × 5 = 20). Four pieces open that colour's locked centre room.
- **5 green fragments:** each colour's centre room gives one green fragment and completes that colour on the big key.
- The big key in the top-left corner is split into five coloured parts. Pale, dotted parts are still missing; collected parts fill in (`Y-39`).
- Blue rooms also give a number (2, 5, 6, 3; the blue centre gives 4 and 6) that goes into the bag and is needed in white rooms.
- Feedback: a coloured badge rises with rays of light, shows the count (for example "1 / 4"), and flies to the key. The solved door turns into footprints, and a sticker in that colour's picture appears beside the path: grid, star, sun, triangle, glasses (`C-13`).

**Damage.** There is no health, no damage and no game over. Every room can be retried without limit: wrong Sudoku entries turn red, invalid traversal steps are rejected, a misdirected beam stops, the robot finds the toy and the round starts again, and the round-arrow button restarts a room. The game is about a child's imagination, so failing is part of experimenting, not a punishment.

**End** (`Y-43`, `Y-45`, `Y-46`):

1. When all five colours are complete, the big green padlock opens and the player walks through the **green door**, the 26th door.
2. "Welcome to the hidden room!" The player reaches the **core**, the hidden 27th piece at the very center of the cube, and light blooms.
3. The imagination ends and the game returns to the girl's real **playroom**, now a small 3D room the explorer can walk in.
4. **Final puzzle:** one sunbeam and five things that stand for the five colours (clock, window film, toy, mirror, stars). Their settings affect each other. The player must find the one mark where the right shadow lands, and put the cube there.
5. The cube turns out to be a translucent **kaleidoscope** and fills the room with coloured light. The game ends.

## 1.6 Structure and progression

**26 doors + 1 hidden core = the 27 pieces of a Rubik's Cube** (`Y-09`).

**Door allocation** (`Y-24`, confirmed in the game data): white 5, blue 5, orange 5, yellow 5, pink 5, **green 1**. In each colour, four doors are ordinary rooms and the centre of the face is the locked room. Green is the single last door, not a colour to collect. (Koki's own fork briefly used pink 6 / green 0, `K#042`–`K#043`; the integrated build uses the allocation above.)

**Levels in the shipped build** (from the game's level data):

| Colour | Built by | L1 | L2 | L3 | L4 | L5 (centre) |
|---|---|---|---|---|---|---|
| White — Sudoku → number floor | Chris | 1 locked number; groups of 2 = 7 | 2 locked numbers | 3 locked numbers | groups of 3 = 11 | 5 locked numbers |
| Blue — sky / water | Chris | Sky 2 | Water 5 | Sky 6 | Water 3 | Deep Blue: two numbers (4, 6) in one sky |
| Orange — Solar Reflection | Koki | Turn from Above (3 mirrors) | Find the Missing Corner (move a mirror) | Build a Solar Circuit (2 receivers) | Shifting Reflections (4 reflections) | Traffic Jam (order matters) |
| Pink — hide and seek with colour | Ying | Red glasses, red toy | Blue toy (looks dark through red) | Two robots: red + blue glasses | Robot changes glasses: red, then green | Two robots, two toys |
| Yellow — shadow lamp | Ying | Pick the thing that fits the outline | Moonrise: slide the lamp to move the shadow | Look-alikes: book, can, block | Camping night: two stands | Lollipop: stack two things |

**Pink, the idea:** through coloured glasses every colour reads as either light or dark. A light bear on a light, near-red background disappears under a red filter. The robot in the middle turns its head and looks around; while it looks, the room turns red, and the player must already have hidden its toy on a tile that matches. Inspired by a French children's picture book and the science of optical illusions about light and colour.

**Yellow, the idea:** yellow suggests a lamp, and a child making shadows with everyday things in their room. The player chooses objects, stacks them and moves the lamp until the shadow fills the dotted outline.

**Numbers link white and blue.** White level 1 needs one ball from the cube; levels 2–5 also need numbers from blue rooms, so the player goes back and forth between the two colours. Inside a white room, the explorer says what is missing and where to find it ("We need a 5. A blue room has it.").

## 1.7 Art and sound direction

- **World:** the girl's playroom illustration stays on screen the whole game. The cube is a toy on her table and casts a shadow; the explorer she holds is the narrator and talks to the player on the cube (`C-18`). Rounded blocks, soft, slightly desaturated colours, white paths (`Y-30`). Sans-serif fonts only.
- **Explorer:** a small oval character with one eye and a backpack, simple like an early arcade character; the player chooses its colour, look and hat (`Y-27`).
- **Rooms:** the same light style inside and outside the cube; each colour has its own wall, accent and floor tint. Small props sit outside the playfield: a toy boat (water), a telescope (sky), an oversized pencil (Sudoku) (`C-17`).
  - **Orange:** gold and amber, silver mirrors, a bright beam, glowing crystals; a dark room revealed by the beam (`K#026`, `K#049`).
  - **Pink:** a cute robot whose head turns; only the room tints red, never the whole screen (`Y-42`).
  - **Yellow:** warm lamp light and cast shadows.
- **Finale:** the cube becomes a translucent kaleidoscope that throws coloured light around the room (`Y-45`).
- **Music:** *Chasing Critters (No Drums)* by Chris Raggatt (SoundQ Music, Team License), in two cuts made by the team: a 27-second loop for the opening and the cube, and a 21-second loop for the core, playroom and ending. Two original tracks composed by Ying (*Hammered Wood*, *Glass Echoes Arp*) were used in earlier builds and then dropped. Credits are in `CREDITS-music.md`.
- **Sound effects:** all synthesised in code (WebAudio), with separate volume controls for effects and music.

## 1.8 UX flow

1. **Title screen** "Magic Cube" → Start
2. **Choose your explorer**: colour, look, hat
3. **The cube in the playroom.** The nearest unsolved white door breathes; "Path open! Let's go!" appears the first time a path reaches it.
4. **Enter a room.** A room card in the room's colour appears the first time; **?** shows it again (with a hint button in white rooms).
5. **Solve.** A reward animation plays, the key or bag fills in, and the solved door gets footprints and a sticker.
6. **Back to the cube.** Colour centres unlock at 4/4; when the key is 5/5, the green door opens.
7. **The core → the 3D playroom puzzle → kaleidoscope ending.**

**Around the screen:** key and bag (top left); explorer, sound and home/pause (top right); room shortcuts and **?** (bottom right). The wall clock in the illustration is the play timer. Progress (solved rooms, key pieces, numbers, play time, explorer look, seen introductions) is saved in the browser.

## 1.9 What changed since the pitch, and why

| Pitch / early version | Shipped version | Why |
|---|---|---|
| A 2D puzzle that opens into a related 3D world (nine squares that flip, then tilt to reveal an entrance) | Rooms inside the 27 pieces of a walkable cube | Koki's cube prototype gave a stronger base; "27 pieces = 27 puzzles" tied structure to theme (`Y-08`, `Y-09`) |
| Three separate prototypes (Koki's in Unity) | One browser game (HTML / JavaScript / Three.js), based on Chris's latest build, with Koki's orange rooms and Ying's visual design | Easy to test and share through a link; respects each member's latest work (`Y-34`, `K#016`–`K#021`) |
| Separate "Explore" and "Puzzle/Rotate" modes | One control scheme: keys or click to walk, mouse to turn, Enter to go in | Switching modes confused players, including us (`Y-10` → `Y-32`) |
| A delivery-driver story ("Delivery to the Hidden House") | A child's imagination in her playroom | The delivery story did not explain why the world is a cube (`Y-33` → `Y-43`) |
| Ten different mini-games for yellow and pink | One mechanic per colour (shadow lamp; colour hide-and-seek), harder by adding one element per level | Five rule sets per colour was too much to teach (`Y-25` → `Y-41`) |
| Room level fixed by door position | Level set by how many times the player has entered that colour; first visit always level 1 with a guide card | Every route around the cube meets the ideas in the right order (`Y-25`, `K#038`) |
| Clock room that supplies a missing number | Cut | Scope; see PLAN.md (`Y-13`) |
| Separate inventory rows and a TOP/MID/BOT layer panel | One big key of five coloured parts | Too many small, repeated panels (`Y-39`) |
| Water rooms used the same alignment idea as sky | Water uses add/remove shells | Playtesting showed they felt too similar (`C-06`) |
| Orange rooms were item-collection rooms | Solar Reflection mirror rooms | Koki's new idea, approved by the team (`K#037`) |
| Glass observation deck in orange rooms | Removed | Tried, then judged visually weak (`K#041`, `K#043`) |
| Computer and phone controls | Computer only; phone planned for later | Cut for time (`Y-48`; README) |
| A table-top 2D finale | A walkable 3D playroom finale | A recorded full solve showed the 2D version did not feel like an ending (`Y-46`) |
| Original team music (two tracks composed by Ying) | Licensed track in two cuts | Ying felt her tracks were not lively enough for a playful toy world, so she chose a licensed ragtime track |

---

# Part 2 — Human Reflections

> The question: **what did the AI do, and what did YOU do?** Every member wrote a reflection: Christopher (2.1, which also gives the studio overview and tool chain), Koki (2.2) and Ying-Ju (2.3).

## 2.1 Christopher Roth — reflection on how the studio built it

*Written by Christopher Roth. It covers the whole studio and his own white and blue rooms; his prompt evidence is in PROMPT_LOG Part A.*

### Human First

The studio's first concept was a Rubik's Cube-style shell with 2D puzzles that transported players into related 3D worlds. Through design discussions and playtesting, this became an explorable 3D cube with an outer maze, interior puzzle rooms, collectible numbers, colored keys and center cubes that lead toward completing the game. The studio also created the child's-imagination narrative, toy-like art direction, Sudoku progression and distinct sky and water mechanics. When testing showed that the blue rooms felt too similar, the team decided that sky would use perspective-based star alignment while water would use shell patterns based on adding and removing pieces.

### AI in the Middle

The game used a browser-based HTML, JavaScript and 3D workflow because it was lightweight and easy to test and share. AI coding assistants implemented the studio's designs, generated and validated 6×6 Sudoku boards and traversal routes, connected inventory and key progression, and revised cameras, controls, layouts and feedback. Image-generation and editing tools supported the playroom background and other visual assets, while GitHub handled collaboration and publishing. AI translated decisions into playable systems; it did not determine the game's creative direction.

**Tool chain by member:**

| Member | Main AI tool | Used for | Tools tried and dropped |
|---|---|---|---|
| Christopher Roth | ChatGPT Codex | White and blue rooms, outer-cube controls, keys and inventory; ChatGPT for the playroom background image | — |
| Koki Kamijima | OpenAI Codex | Unity prototype; orange rooms in Three.js; automated solvability checks with Playwright | Unity: dropped for the shared browser build (`K#016`–`K#021`) |
| Ying-Ju Chen | Claude | Concept, dev tool, integration of all three members' work, pink/yellow rooms, UI, story, finale | Ying's own build as the integration base (`Y-34`); separate phone controls (`Y-48`) |

### Human Last

The studio repeatedly tested the complete build and decided what worked. Human evaluation identified confusing controls, inconsistent cameras, blocked playfields, broken routes, incorrect rewards and visual elements that failed to communicate their purpose. Functional versions were rejected or revised when they did not feel understandable or visually correct. AI proved effective at rapid implementation, repetitive coding, debugging and producing alternatives, but weaker at spatial judgment, intuitive interaction and evaluating the full player experience. The concepts, narrative, mechanic choices and final decisions remained human responsibilities.

### Reflection and Prompt Archive Evidence

- **Human First — Core concept:** The studio expanded the original 2D-to-3D Rubik's Cube idea into an explorable cube with an outer maze and interior rooms.
  Prompt: "A 3D spatial puzzle game set inside a magic cube, where every face is its own level." → `A2-a`; see also `Y-09`
- **Human First — Connected progression:** The studio chose the collected-number, colored-key and center-cube progression.
  Prompt: "The four solutions for white reward a part of a white key that unlocks the center cube—same for blue." → `A2-b`, `C-12`; extended to all colours in `Y-35`
- **Human First — Blue-room differentiation:** Playtesting led the studio to separate sky alignment from water shell manipulation.
  Prompt: "The star and water levels are too similar in nature…need to consider alternatives." → `A2-c`, `C-06` (★ 2)
- **AI in the Middle — Sudoku implementation:** AI implemented and validated the 6×6 boards and traversal routes based on the studio's rules.
  Prompt: "We need to be sure we have five different Sudoku puzzles with traversable solutions." → `A2-d`, `C-02`, `C-05`
- **AI in the Middle — Iteration and debugging:** AI revised cameras, signs, controls, rewards and room layouts after problems were identified.
  Prompt: "We should see the character in the same place and the same amount of the room in all." → `A2-e`, `C-10`
- **Human Last — Testing and selection:** The studio rejected functional versions when they were confusing or visually incorrect.
  Prompt: "Pattern traversal in water is still broken—no logical or possible solve route." → `A2-f`, `C-09`

**Collaboration evidence:** the team's Slack channel (messages and a recorded 33-minute huddle among all three members) is in [`evidence/slack-collaboration.png`](evidence/slack-collaboration.png).

## 2.2 Koki Kamijima — individual reflection

### Human First: My Ideas and Team Development

At the beginning of this project, each of our three team members created their own game prototype. Then, we combined our ideas and polished them into one game.

My original idea was to create a game where players rotate parts of a Rubik's Cube to connect paths and move a character along them. This idea became the foundation of our final game, Magic Cube. Ying-Ju did a great job of combining our different ideas, and I think this greatly improved the overall quality of the game.

*Archive evidence: `K#002` (core concept), `K#006` (★ 1); the team adopted this prototype as the base in `Y-08`.*

### AI in the Middle: How I Used AI

I mainly used OpenAI Codex for development. In my first Unity prototype, I used Codex to implement cube rotation, character movement, and other basic mechanics.

Later, I was responsible for the orange rooms. Inspired by the color orange, I came up with a sunlight reflection puzzle where players rotate mirrors to guide light toward crystals. I used Codex to implement this puzzle in Three.js. AI also helped me check whether the puzzles had valid solutions and fix technical problems.

*Archive evidence: `K#003`–`K#015` (Unity), `K#026` (Solar Reflection brief), `K#029` and `K#057` (solvability checks).*

### Human Last: Problems and My Decisions

One of the biggest challenges was adjusting the difficulty of the puzzles. In the orange rooms, the first level had a good difficulty level, but the later levels were not much harder. To improve this, I added a mechanic that allowed players to move mirrors to different positions. I also asked AI to generate several challenging puzzles, tested them myself, and chose the ones I thought worked best.

Another problem was that my first Unity prototype looked more like a regular maze than the Rubik's Cube game I had imagined. I had to explain my vision more clearly to AI and ask it to redesign the game.

*Archive evidence: `K#028`–`K#030`, `K#053`, `K#054` → `K#057` (★ 4); `K#005` → `K#006` (★ 1). Also see `K#015`: the AI reported that the 1/2/3 keys were fixed, but Koki's manual test showed they still failed.*

### What I Learned

I'm an exchange student majoring in law, so AI and game development are quite different from my field of study. I never expected that I could help create a game of this quality, and I'm really happy with what we achieved as a team.

The most important thing I learned is that AI can implement game mechanics very well, but it doesn't necessarily know what makes a game fun. That's why I need to clearly explain what kind of game I want to create and what kind of experience I want players to have.

I also learned that it's important to test AI-generated results myself and make improvements based on my own judgment. This project showed me that combining AI's technical abilities with human creativity and decision-making can help people bring their ideas to life, even without a strong programming background.

## 2.3 Ying-Ju Chen — individual reflection

### Human First

At the start I was stuck on the "2D to 3D" idea. I found it hard to give the AI instructions, because I could not yet explain the rule myself. My early prompts produced a diagram when I wanted a picture (`Y-04`), and a misreading of my three-panel sketch (`Y-07`). So I stepped away from the AI and built a **physical prototype** of the cube by hand, from wooden blocks I coloured myself ([photo](evidence/physical-prototype.jpg)). Turning it, I found the logic I needed: a Rubik's Cube is made of 27 small pieces, so it can hold 27 puzzles, 26 doors and one hidden core (`Y-09`). Each piece has one, two or three coloured faces.

With that logic I asked the AI to build a **dev tool** for our team: the cube taken apart into its 27 pieces, linked to a 3D view, where I could draw the paths myself (`Y-19`). I used this tool to discuss the design with my teammates. Once we had it, it became much easier for all three of us to think about the whole player experience and the level design, not just single rooms. Later I added a second tab that showed all 27 rooms side by side like a street of houses, which made it obvious how inconsistent the rooms looked (`Y-37`).

The ideas that defined the game came from me and my teammates, not from the AI: the 27-piece structure, the door allocation (`Y-24`), difficulty by visit order, so the first room a player enters in any colour is always the easy one with a guide (`Y-25`), the big key made of five colours (`Y-39`), the pink and yellow mechanics (`Y-41`), and the story that everything on the cube is a child's imagination that ends in her real playroom (`Y-43`, `Y-45`). The pink room comes from a French children's picture book and the science of optical illusions: under a red filter, a light bear on a light background disappears.

### AI in the Middle

I used **Claude** for almost all of my work, in one long conversation: brainstorming, prototypes, the dev tool, integrating my teammates' rooms, my pink and yellow rooms, the UI, the story and the finale. I chose it because I could think out loud in Chinese, ask for options and pictures before anything was built, and then have it build and test in the browser.

Because the three of us built our parts separately and then merged them, many rules conflicted or overlapped. These needed to be discussed with my teammates right away, not decided by the AI. When I was integrating, I told Claude how our work was divided (`Y-34`, `Y-40`). After that, while working, it reminded me which part belonged to whom, and that I should ask that person first before changing it. Each teammate's rooms got a check script that had to pass after every integration change (`Y-40`), so my integration could restyle their rooms without changing how they play.

Tools and approaches I tried and dropped: my own build as the integration base (I gave it up and kept only its visual design, `Y-34`); separate phone controls (`Y-48`); ten different mini-games for my two colours (`Y-25`).

### Human Last

**Problem 1 — The AI built what I said, not what I meant.** In pink, my short prompt ("a toy that only sees red") produced the wrong rule. The AI only got it right when I explained the actual optics: under a red filter, colours are judged by relative lightness, so an object vanishes on a background of the same lightness (`Y-41` → `Y-42`, ★ 5). In the finale, I mentioned a film where nesting dolls trigger the ending, and the AI built actual nesting dolls (`Y-44`). The same happened with the shadow room: "make yellow clearer" changed the visuals, so I wrote the mechanic myself in three lines and that became the final room (`Y-53`). And when I reported "the cube turns the wrong way", the AI could not find the bug; when I said what I saw (it rolls toward the player) and what I expected (away), it found the cause in minutes (`Y-61`). I learned to give the rule or the observation, not an adjective or an example.

**Problem 2 — Judging by playing, not by the AI's report.** When I first integrated Chris's rooms, the AI said the work was done but did not give me anything I could play (`Y-22`). After that I judged every change by playing it. I also asked the AI to record a video of itself solving the whole finale. Watching it showed me at once that the 2D table-top ending did not feel like an ending, so I had it rebuilt as a walkable 3D room (`Y-46`).

**Problem 3 — An idea that was executed well but was the wrong idea.** I wrote a delivery-driver story, and the AI built it faithfully. But it did not explain why the world is a cube, so I threw it away and replaced it with the child in her playroom (`Y-33` → `Y-43`). Only a person could make that judgment.

I also had to correct how the AI worked with me. Twice it changed the game when I only wanted to talk about it, so "discuss first, show me pictures, then build" became a standing rule (`Y-05`, `Y-18`). One of my own instructions caused a bug: I asked for every tile to turn on click, which made the two mouse buttons do the same thing. A teammate caught it, and the AI laid out two options instead of just changing it (`Y-47`).

### What I Learned

AI was very good at building quickly, offering several options when I asked, and checking that other people's rooms still worked after a change. It was also a useful play-tester when I gave it that role (`Y-51`), and it was honest about what it had not tested or had guessed. It was not good at understanding a rule from a sketch or a one-word answer, at telling an example from a design, or at knowing whether something was fun or meaningful. The clearer I was about the *rule* and the *experience*, the better the result.

The most valuable thing I found is that working with AI does not have to be impersonal. I could put my own personality and the things I care about into how I worked with it: discussing before building, respecting each teammate's work, and keeping the game playful and understandable. The AI then carried those priorities into the work and even reminded me of them. That, to me, is what human–AI co-creation should feel like.
