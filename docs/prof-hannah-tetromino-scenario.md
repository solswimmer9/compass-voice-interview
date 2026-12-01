# Draft scenario for Prof Hannah (maths): tiling with tetrominoes

Status: **draft, not reviewed.** Written in our own words from a public mock interview on YouTube
(Dr Tom Crawford, Robinson College, Cambridge: https://www.youtube.com/watch?v=C6U4KPb1rj8). The
puzzles are classic ones. The transcript is not stored in the repo. Prof Hannah must never say or
imply these questions were asked in a real interview.

Fields match `Scenario` in `src/content/types.ts`, so this can become
`src/content/scenarios/maths-tetrominoes.ts` once a `maths` tutor exists. Every number below was
checked by hand. The step 4 construction was found by a computer search (see the end).

## knowledge (for the checker and feedback only)

- A domino covers two adjacent squares. On a chessboard colouring, it always covers one black and
  one white square.
- An 8x8 board with two opposite corners removed has 62 squares, so it would need 31 dominoes.
  Opposite corners are the same colour, so 30 of one colour and 32 of the other remain. 31
  dominoes cover 31 of each, so no tiling exists, however the dominoes are arranged.
- Tetrominoes are shapes made of four squares joined edge to edge. Counting rotations as the same
  but reflections as different gives 7: I, O, T, S, Z, L, J (the Tetris pieces). Counting
  reflections as the same too gives 5, because S and Z, and L and J, are mirror pairs.
- Using k of each of the 7 pieces on an n x n board, area gives 28k = n^2. Since 7 and 4 both
  divide n^2, 14 divides n. So n = 14m and k = 7m^2. The smallest candidate is n = 14, k = 7 (49
  pieces, 196 squares).
- Colouring: I, O, S, Z, L and J always cover 2 black and 2 white squares, in any position. T
  always covers 3 of one colour and 1 of the other. An n x n board with n even has equal numbers
  of each colour. So the Ts must split equally between "3 black" and "3 white", which means the
  number of Ts (k = 7m^2) must be even, so m must be even.
- For n = 14: after the six balanced types (42 pieces, 84 black, 84 white), 14 black and 14 white
  squares remain for 7 Ts. With a Ts of the 3-black kind and 7 - a of the other: 3a + (7 - a) = 14,
  so 2a = 7. That has no whole-number solution, so 14 x 14 is impossible.
- n = 28, k = 28 passes both tests, and it does tile. Two of each piece tile a 4 x 14 rectangle
  (below), and 14 of those rectangles fill 28 x 28. In general, a square can be tiled exactly
  when n is a multiple of 28.
- What the interview rewards: drawing and experimenting, telling rotation from reflection, setting
  up and solving equations with several variables, and seeing that a necessary condition (area,
  colouring) is not a sufficient one. Slips in mental arithmetic do not matter.

## steps

### 1. `mutilated-board`

**ask:** "Picture an 8 by 8 chessboard and dominoes that each cover exactly two squares. Clearly 32
dominoes cover the board. Now remove two opposite corner squares. Can the remaining 62 squares be
covered exactly by dominoes?"

**points**
- `domino-colours`: every domino covers one black and one white square
- `corners-same`: the two removed corners are the same colour
- `imbalance`: this leaves 30 of one colour and 32 of the other, so a tiling is impossible

**hints**
1. "Is there anything about the chessboard itself, beyond its shape, that might help?"
2. "What colours does a single domino cover, wherever you put it?"
3. "What colour are the two squares we removed?"

**answer:** "Every domino covers one black and one white square, but we removed two squares of the
same colour. That leaves 30 of one colour and 32 of the other, so no arrangement can work."

**rules**
- If they start trying arrangements, let them for a moment, then ask whether a counting argument
  could settle it for every arrangement at once.
- If they say "parity", ask them to explain exactly what is being counted.

**exact check:** 62 squares, 31 dominoes, 30 versus 32.

### 2. `count-tetrominoes`

**ask:** "Now join four squares edge to edge. Treating two shapes as the same if one can be
rotated into the other, how many different shapes are there?"

**points**
- `systematic`: lists the shapes in an organised way, for example by how many squares are in the
  longest row
- `rotation-vs-reflection`: sees that a mirror image is a different shape here
- `seven`: there are 7

**hints**
1. "Drawing them is a good idea. Can you organise your list so you know you haven't missed any?"
2. "Take two shapes that look alike. Can you rotate one into the other, or do you have to flip it?"

**answer:** "There are seven: the straight line, the square, the T, the two zigzags and the two L
shapes. The zigzags and the Ls come in mirror pairs, and a rotation can't turn one into its
mirror image."

**rules**
- If they say 5, ask whether a rotation can turn the L into the backwards L.
- If they double-count a shape, ask them to check whether two in their list are rotations of each
  other.

**exact check:** 7 (5 if reflections are allowed).

### 3. `square-area`

**ask:** "Take k copies of each of the seven shapes, the same k for all of them. For which square
boards, n by n, could they possibly fill the board exactly? Rotations are allowed."

**points**
- `area-equation`: the total area is 7 x 4 x k = 28k, which must equal n^2
- `n-multiple-14`: so n is a multiple of 14 and k = 7m^2
- `smallest-candidate`: the smallest candidate is 14 x 14 with 7 of each

**hints**
1. "Before worrying about the shapes, what did we count in the very first question?"
2. "How many small squares do all the pieces cover together?"
3. "What does n have to be for n squared to be a multiple of 28?"

**answer:** "The pieces cover 28k squares, so n squared is 28k. That forces n to be a multiple of
14, and the smallest case is a 14 by 14 board with seven of each shape."

**rules**
- If they spend a long time fitting shapes together, steer them back: "We've tried this. Did we do
  something earlier that could help?" (the nudge the interviewer used in the source).
- If they say the area condition proves it works, ask whether matching areas guarantees a tiling.

**exact check:** 28k = n^2, so n = 14m and k = 7m^2. Smallest: n = 14, k = 7.

### 4. `colouring-test`

**ask:** "So 14 by 14 passes the area test. Is it actually possible? And if not, what is the
smallest square that could work?"

**points**
- `colour-pieces`: colours the board like a chessboard and checks each shape: six cover 2 and 2,
  but the T covers 3 and 1
- `t-equation`: sets up an equation for the Ts and finds no whole-number solution (2a = 7), so 14 x
  14 fails
- `double-it`: an even number of Ts is needed, so m must be even, and 28 x 28 is the next
  candidate
- `necessary-not-sufficient`: passing the tests does not by itself prove a tiling exists; one must
  be built

**hints**
1. "Is there a colouring idea from the dominoes that might help here?"
2. "How many black and white squares does each shape cover? Does it depend on where it sits?"
3. "If the Ts are the problem, what would fix them?"

**answer:** "The T is the only shape that covers three of one colour. On 14 by 14, the seven Ts
would have to cover exactly 14 black and 14 white squares between them, which needs three and a
half Ts of each kind, so it's impossible. With an even number of Ts they can pair off, so 28 by
28 is the next candidate. It does work: two of each shape fill a 4 by 14 rectangle, and fourteen
of those fill the board."

**rules**
- Arithmetic slips do not matter: correct them lightly and keep going.
- If they claim 28 x 28 definitely works because it passes the tests, ask what else would be
  needed to be sure.

**exact check:** 14 x 14 is impossible. Smallest possible n = 28, k = 28. In general, n must be a
multiple of 28.

## closing

"That's where we'll stop. You moved from drawing to counting and colouring, and saw the difference
between showing something is possible and showing it is impossible. Thank you."

## Construction: two of each tetromino in a 4 x 14 rectangle

Found by a backtracking search over the 19 fixed orientations. The same search confirmed that one
of each piece cannot tile 4 x 7, as the colouring argument predicts. Letters name the piece; same
letters next to each other can be different pieces.

```
IIIIIIIIOOSJJJ
LLLTTTZZOOSSSJ
LTZZTOOZZLJSSS
TTTZZOOLLLJJJS
```
