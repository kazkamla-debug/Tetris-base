# AI Battleship

A single-player Battleship game: you versus a simple computer opponent. Built
with **React + TypeScript + Vite** and plain CSS. The game logic is fully
decoupled from the UI and covered by **Vitest** unit tests.

> This project lives in the `battleship/` subdirectory of the repo and is
> completely independent of the surrounding Unity/C# Tetris project.

## What was built

- A classic 10×10 Battleship board with the standard five-ship fleet
  (Carrier 5, Battleship 4, Cruiser 3, Submarine 3, Destroyer 2).
- Random, non-overlapping, in-bounds ship placement for both sides.
- A player board (your own ships are visible) and an enemy board (ships hidden;
  click cells to fire).
- A computer opponent with a "hunt / target" strategy: it fires randomly until
  it lands a hit, then focuses fire on adjacent cells until the ship sinks.
- Turn-based flow with a status banner, an action log, win/lose detection, and a
  "New Game" button that fully resets state.
- A responsive layout that stacks the two boards on narrow screens.

## Running locally

Prerequisites: Node 18+ (developed on Node 22) and npm.

```bash
cd battleship
npm install
npm run dev      # start the Vite dev server (prints a local URL)
```

Other scripts:

```bash
npm run test     # run the Vitest unit tests once (vitest run)
npm run build    # type-check (tsc -b) and produce a production build
npm run preview  # preview the production build locally
npm run lint     # run oxlint
```

## Key files

| File | Responsibility |
| --- | --- |
| `src/game/types.ts` | Core domain types (`Ship`, `Board`, `Coord`, `CellState`, …) and ship-size constants. |
| `src/game/logic.ts` | Pure game logic: board creation, ship placement/validation, attacks, sink/win detection. No React. |
| `src/game/ai.ts` | Computer opponent: hunt/target attack selection and result bookkeeping. |
| `src/game/format.ts` | Coordinate → label formatting (e.g. `B4`). |
| `src/game/logic.test.ts` | Unit tests for placement, attacks, and win detection. |
| `src/game/ai.test.ts` | Unit tests for the AI's hunt/target behaviour. |
| `src/components/Board.tsx` | Renders a 10×10 grid with row/column headers. |
| `src/components/Cell.tsx` | A single interactive cell. |
| `src/components/GameLog.tsx` | Recent actions list. |
| `src/components/StatusMessage.tsx` | Turn/status banner. |
| `src/App.tsx` | Top-level component wiring the UI to the game logic via React state. |
| `src/App.css`, `src/index.css` | Styling and cell-state colours. |

## Architecture

The project deliberately separates **pure logic** from **presentation**:

- Everything under `src/game/` is plain TypeScript with no React or DOM
  dependencies. Functions like `receiveAttack` and `placeShipsRandomly` operate
  on plain data structures, which makes them trivial to unit-test and reason
  about. Randomness is injectable (`placeShipsRandomly(board, rng)` /
  `chooseAttack(state, rng)`) so tests can be deterministic.
- `App.tsx` owns all React state. It holds the authoritative game models in
  refs (so React StrictMode's double-invocation can never run an AI move or log
  twice) and mirrors render-friendly copies into state. On each interaction it
  calls into the pure logic, clones the affected board, and updates state.
- The presentational components (`Board`, `Cell`, `GameLog`, `StatusMessage`)
  are stateless and only render the data handed to them.

### Game-logic explanation

- **Board**: a `10×10` grid of `CellState` values plus a list of `Ship`s. Each
  ship records the cells it occupies, how many times it's been hit, and whether
  it's sunk.
- **Placement** (`placeShipsRandomly`): for each ship it picks a random
  orientation and origin, computes the occupied cells, and validates them with
  `canPlaceShip` (in-bounds + no overlap). On collision it simply re-picks
  (retry loop), which converges quickly for five ships on a 100-cell grid.
- **Attacks** (`receiveAttack`): returns whether the shot hit, whether the cell
  was *already* attacked (so the caller can avoid consuming a turn), and which
  ship — if any — was sunk. It marks the grid `hit`/`miss` and flips a ship (and
  all its cells) to `sunk` once every cell is hit.
- **Win detection**: `isShipSunk` (a ship's hits ≥ its size) and
  `areAllShipsSunk` (every ship on a board is sunk).

### Computer AI explanation

The AI (`src/game/ai.ts`) keeps two pieces of state: the set of cells it has
already fired at, and a **target queue**.

- **Hunt mode** (queue empty): it fires at a uniformly random cell it hasn't
  attacked yet.
- **Target mode** (queue non-empty): after any hit that didn't sink a ship, it
  enqueues the orthogonally-adjacent, in-bounds, not-yet-attacked cells and
  drains that queue first — concentrating fire to finish the ship.
- When a ship is sunk, the queue is cleared and the AI returns to hunting.

## Trade-offs & limitations

- **Ship placement is not spaced** — ships may touch edge-to-edge (adjacent),
  which is allowed by these rules. There's no "no-touching" constraint.
- **The player's fleet is auto-placed**, not manually arranged. There is no
  drag-to-place UI.
- **The AI is intentionally simple.** It uses a hunt/target heuristic but no
  parity search or probability-density targeting, so it isn't optimal.
- **No persistence** — refreshing the page starts a new game; there is no
  save/restore or online play.

## Suggested next improvements

- Let the player manually place ships (drag & drop or click-to-rotate).
- Smarter AI: parity-based hunting and probability-density targeting; keep the
  ship's hit axis in mind when extending along a line.
- Enforce a "no adjacent ships" placement rule as an option.
- Sound effects and hit/miss animations.
- Persist game state to `localStorage` and add a move-history scrubber.
- Add component/interaction tests (e.g. with Testing Library) on top of the
  existing pure-logic tests.
