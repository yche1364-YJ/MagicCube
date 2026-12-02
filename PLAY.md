# Magic Cube: how the game plays

This file describes the game as it works in the current integration build
(branch `integrate/croth-koki-design`). It is written for the team: what the
player does, in what order, and which rule produces each thing they see.

## The story

A girl is playing in her playroom with a toy explorer and a Magic Cube.
Everything inside the cube is her imagination. The explorer walks on the cube,
goes into its rooms, and collects a key. When the key is complete the last
door opens, the imagination ends, and the game returns to the playroom for one
final puzzle.

The illustration of the playroom stays on screen for the whole game. The toy
explorer in the girl's hands is the narrator: on the cube, he is the one who
talks to the player.

## The goal in one line

Solve the rooms of five colours to fill in the key, open the green door, then
finish the playroom.

## How the cube is organised

- The cube has 26 doors: one on every outer piece.
- Five colours have five rooms each: white, blue, orange, yellow, pink.
  That is 25 rooms.
- The green face has one door only. It is the last door, not a colour to
  collect.
- In each colour, four doors are ordinary rooms and one, the centre of that
  face, is the locked room.

| Colour | Room type | Made by |
|---|---|---|
| White | Number wall (6×6 Sudoku) and a floor to cross | croth03 |
| Blue | A number hidden in the stars, or a number made with shells in a pool | croth03 |
| Orange | Mirrors that send sunlight to crystals | Koki |
| Yellow | Hide a toy from a robot wearing coloured glasses | integrator |
| Pink | Make a shadow fill a dotted outline | integrator |

## Order and difficulty

- White, orange, yellow and pink give their levels in the order the player
  enters them. The first room entered in a colour is level 1, the next is
  level 2, and so on up to 4. The centre room is always level 5.
- Blue is different. Each blue door shows the number it gives, and the puzzle
  type (stars or pool) belongs to the door, not to the order of visits.

## Locks

There are two layers.

1. **Centre rooms.** Each colour's centre door carries a padlock in that
   colour with four red lights. Every ordinary room solved in that colour
   gives one key piece and turns one light off. At four pieces the lock opens.
2. **The green door.** It carries a larger green padlock. Solving a colour's
   centre room completes that colour on the key. When all five colours are
   complete, the green door opens.

## The key and the bag

- **Key (top left).** A small picture of the key, split into five coloured
  parts. Missing parts are pale with dotted edges; collected parts are filled.
  Clicking it opens a larger view with a count for each colour out of 5.
- **Bag (beside the key).** Things the explorer picks up line up to the right
  of the bag. Clicking one uses it in the room that needs it.

## Numbers: how white and blue connect

The white number walls start with some numbers missing. The player cannot
place a missing number until they own it. Missing numbers come from two
places:

- **On the cube.** White balls with a red number rest beside the path. Walking
  onto that tile picks the ball up. Balls for the next white level appear only
  after the current white level is solved.
- **In blue rooms.** Solving a blue room gives the number written beside its
  door. The four ordinary blue rooms give 2, 5, 6 and 3; the blue centre gives
  4 and 6.

White level 1 needs only a ball from the cube. Levels 2 to 5 each need a blue
number as well, so the player goes back and forth between white and blue.

Inside a white room the game says what is missing and where it is, for example
"We need a 2. It's out on the cube." or "We need a 5. A blue room has it."

## Playing on the cube

| Action | Mouse | Keyboard |
|---|---|---|
| Walk to a tile | Click the tile | W A S D or arrow keys, one tile at a time |
| Turn one tile's path | Hold the mouse on it, or right-click | |
| Turn a whole row | Drag across the cube | |
| Look around | Drag the empty space | |
| Zoom | Scroll | |
| Go into a door | Walk onto it, then click it again | Enter |

- A door with a soft breathing outline and small sparkles is the suggested
  next door. It is the nearest unsolved white door.
- Standing on a door for a moment makes the explorer say what it is:
  a door to enter, a locked room and how many rooms are left, or a solved room.
- Clicking somewhere with no path makes the explorer say so.
- The first time a path connects to the suggested door, "Path open! Let's go!"
  floats up once.

## Inside a room

- The first time the player enters each room, a card appears in the middle of
  the screen, framed in the room's colour: the room's name, a row of pictures,
  and one sentence. The player closes it with the X.
- The **?** button (bottom right) shows the same card again, plus mouse and
  keyboard controls. In a white room it also has "Show me a hint".
- Reference information the player needs while solving (the yellow colour
  chart and countdown, the blue number pictures) sits in a see-through panel
  at the top of the screen, framed in the room's colour.
- The bottom bar has the room's own buttons on the left, a large cube button
  in the middle (back to the cube), and a small round arrow (start the room
  again) on the right.
- While inside a room the narrator in the girl's hands stays quiet. Lines
  appear in the middle of the screen with the explorer's face.

## Rewards

- **Key piece.** A coloured badge rises with rays of light, shows the count
  (for example 1 / 4), then flies to the key, which flashes and fills in.
- **Number.** The same effect, flying to the bag.
- **Solved room.** The door becomes a pair of footprints, and a round sticker
  in that colour is stuck beside the path. Each colour has its own picture:
  grid, star, sun, glasses, triangle.

## The ending

1. With the key complete, the player walks through the green door.
2. "Welcome to the hidden room!" appears, followed by a few lines that bring
   the story back to the playroom.
3. The playroom becomes a small 3D room the explorer can walk in. One last
   puzzle uses things from all five colours: the clock, a coloured film, the
   mirror, a toy, and the cube itself.
4. Solving it turns the cube into a kaleidoscope and the game ends.

## Buttons around the screen

| Place | Button | What it does |
|---|---|---|
| Top left | Key, bag | Progress and collected items |
| Top right | Explorer | Change colour, look and hat |
| Top right | Sound | Volume or mute, separately for effects and music |
| Top right | Home | Pause: keep playing, start over, or back to the title |
| Bottom right | Brain | Room shortcuts: jump to any room, or ask for the room to be solved |
| Bottom right | ? | How to play, or the current room's card |
| Bottom left | Dev tool | Team page, behind a password |

The wall clock in the illustration is the play timer. It starts at 2:00 and
moves in real time while the game is being played.

## Saving

Progress is kept in the browser on the device being used. It records solved
rooms, key pieces, collected numbers, play time, the explorer's look and which
introductions have been seen. It does not follow the player to another browser
or device, and it does not record how the cube was turned.

## Open points for the team

- Blue rooms are not ordered by visit. Changing that would touch the door
  numbers the white rooms depend on.
- White and star rooms have no "start again" button.
- "YOU GOT A GREEN KEY FRAGMENT" is still croth03's original text.
- Room shortcuts are open to every player in this build.
- The phone layout has not been reworked yet. Several of the features above
  fall back to simpler versions on a narrow screen.
