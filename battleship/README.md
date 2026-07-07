# AI Battleship

A single-player Battleship web game: you versus a simple, explainable computer
opponent. Built with **React + TypeScript + Vite** and plain CSS, with a pure,
framework-agnostic game core that is unit-tested with **Vitest**.

> This project lives in the `battleship/` subdirectory of the repository and is
> completely independent of the Unity/C# Tetris project at the repo root.

## What was built

- A 10×10 Battleship game with the classic five-ship fleet.
- Two boards side by side: your **Player Board** (ships visible) and the
  **Enemy Board** (ships hidden; click to fire).
- A hunt/target computer AI that focuses fire around hits until a ship sinks.
- Turn-based flow with status messages, a rolling action log, and a **New Game**
  button that fully resets the match.
- A responsive layout that stacks the boards on narrow screens.

## Running locally

Requires Node `>= 20.19` (or `>= 22.12`). A `.nvmrc` pins Node 22.

```bash
cd battleship
npm install
npm run dev      # start the Vite dev server (prints a local URL)
```

Other scripts:

```bash
npm run test     # run the Vitest unit tests once (vitest run)
npm run build    # type-check (tsc -b) and produce a production build
npm run lint     # run oxlint
npm run preview  # preview the production build
```

## How to play

Click any cell on the **Enemy Board** to fire. A hit is marked in orange, a miss
in grey, and a fully sunk ship in red. After your shot the computer takes its
turn against your board after a short delay. Sink the entire enemy fleet before
the computer sinks yours. Cells that have already been fired at are disabled, as
is the board while the computer is attacking or once the game is over.

## Ships

| Ship       | Size |
| ---------- | ---- |
| Carrier    | 5    |
| Battleship | 4    |
| Cruiser    | 3    |
| Submarine  | 3    |
| Destroyer  | 2    |

## Key files

```
battleship/
├─ src/
│  ├─ game/
│  │  ├─ types.ts        # core types + constants (BOARD_SIZE, ship defs)
│  │  ├─ logic.ts        # pure game logic: board, placement, attacks, win check
│  │  ├─ ai.ts           # BattleshipAI: hunt/target computer opponent
│  │  ├─ format.ts       # coordinate formatting (e.g. "B4")
│  │  ├─ logic.test.ts   # unit tests for game logic
│  │  └─ ai.test.ts      # unit tests for the AI
│  ├─ components/
│  │  ├─ Board.tsx       # renders a 10x10 grid of cells
│  │  ├─ Cell.tsx        # a single interactive cell
│  │  ├─ GameLog.tsx     # recent actions list
│  │  └─ StatusMessage.tsx # turn/status banner
│  ├─ App.tsx            # wires the UI to the game core via React state
│  ├─ App.css / index.css
│  └─ main.tsx
└─ index.html
```

## Architecture

The design deliberately separates **game logic from UI**:

- `src/game/` contains _pure, React-free_ modules. `logic.ts` operates on plain
  `Board` objects (a 10×10 grid of `CellState` plus a list of `Ship`s) and
  exposes small, testable functions: `createEmptyBoard`, `placeShipsRandomly`,
  `canPlaceShip`, `receiveAttack`, `isShipSunk`, and `areAllShipsSunk`.
- `ai.ts` holds the opponent's decision-making in a `BattleshipAI` class that
  only depends on coordinates and attack outcomes — no rendering concerns.
- `src/components/` are presentational React components driven entirely by props.
- `App.tsx` is the only stateful piece: it owns the two boards, the current
  phase, the status message, and the log, and it orchestrates the turn cycle.

Because the core is pure, the game rules can be exercised thousands of times in
tests without a DOM.

### Game logic

- **Placement** (`placeShipsRandomly`): for each ship it repeatedly picks a
  random orientation and origin and validates the candidate with `canPlaceShip`,
  retrying on out-of-bounds or overlap. This guarantees a legal, non-overlapping
  layout inside the 10×10 grid.
- **Attacks** (`receiveAttack`): returns `{ hit, alreadyAttacked, sunkShip }`.
  Re-attacking a cell is flagged via `alreadyAttacked` so the UI does not consume
  a turn. A hit increments the owning ship's `hits`; when `hits === size` the
  ship is marked `sunk` and its cells are upgraded to the `sunk` state.
- **Win detection** (`areAllShipsSunk`): true once every ship on a board is sunk.

### Computer AI (hunt & target)

The AI keeps a set of already-attacked cells and a **target queue**:

- **Hunt mode** — with an empty queue it fires at a random un-attacked cell.
- **Target mode** — on a hit it enqueues the hit cell's in-bounds, un-attacked
  orthogonal neighbours and drains that queue first, concentrating fire around a
  wounded ship. When a ship is sunk the queue is flushed and it returns to
  hunting. It never repeats a shot.

This is intentionally simple and explainable rather than optimal (it does not,
for example, infer ship orientation from two aligned hits or use a probability
density map).

## Tests

Run with `npm run test` (`vitest run`). Coverage includes:

- **Placement invariants** — 500 randomized placements asserting every ship
  stays in bounds, ships never overlap, and cells are contiguous.
- **Attack handling** — hit vs. miss correctness, sinking, and that attacking the
  same cell twice is flagged as already-attacked and never double-counts.
- **Win condition** — sinking every ship makes `areAllShipsSunk` return `true`.
- **AI behavior** — never repeats a shot across a full sweep, only chooses
  in-bounds cells, enqueues orthogonal neighbours after a hit, filters
  out-of-bounds neighbours at corners, flushes the queue on a sink, and can sink
  an entire randomly-placed fleet.

## Trade-offs & limitations

- The player's fleet is auto-placed randomly; there is no manual ship-placement
  phase.
- The AI is deliberately basic (hunt/target only) for clarity.
- No persistence (score/history is not saved) and no sound.
- `Math.random` is used directly, so games are not seeded/reproducible.

## Suggested next improvements

- Manual ship placement (drag-and-drop or rotate-and-click) before the match.
- A smarter AI: orientation inference after two aligned hits and a parity/
  probability targeting heuristic.
- Win/loss statistics with `localStorage` persistence.
- Animations and sound effects for hits, misses, and sinks.
- A seeded RNG for reproducible games and deterministic tests.
- Component/interaction tests (e.g. React Testing Library) on top of the
  existing logic tests.
