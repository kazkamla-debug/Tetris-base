---
name: testing-battleship
description: Test the AI Battleship game (battleship/) end-to-end. Use when verifying Battleship UI or game-logic changes.
---

# Testing AI Battleship

The game lives in `battleship/` (React + TS + Vite + Vitest), independent of the
root Unity/C# Tetris project.

## Environment
- Requires **Node >= 22.12** (Vite 8 / rolldown). The repo's default Node may be
  20.x which fails the build with a rolldown `MODULE_NOT_FOUND`. Use nvm:
  `source ~/.nvm/nvm.sh && nvm use 22.12.0` (a `.nvmrc` pins this).
- Setup: `cd battleship && npm install`.

## Fast checks (shell, no recording)
- `npm run test` — 19 Vitest unit tests (logic + AI). Best evidence for
  placement invariants and win detection (`areAllShipsSunk`).
- `npm run build` and `npm run lint` should both pass clean.

## UI end-to-end (record this)
Run `npm run dev -- --host`, open http://localhost:5173, maximize the window.
Primary flow to prove:
1. Initial render: two 10×10 boards; **Player Board shows ships**, **Enemy Board
   hidden (all water)**; status "Your turn — fire at the Enemy Board!".
2. Click an Enemy Board cell → marks miss (grey •) or hit (orange ✳); the
   computer then counter-attacks the Player Board after ~800ms.
3. Sink an enemy ship → its cells turn red ✖ and the log says
   "Sunk their <type>!".
4. Re-click an already-fired cell → nothing happens (no log entry, no turn).
5. "New Game" → both boards reset, ships re-placed, log cleared.

## Gotchas / tips
- **Enemy ships are hidden even in the DOM**, so you cannot know their positions
  up front. To land a hit you must probe cells; RNG can leave whole rows empty.
  Fire row-by-row until you get an orange ✳, then hunt its orthogonal neighbours
  (skip neighbours already shown as miss) to sink it.
- **Between clicks, wait ~1.3s.** After each player shot the Enemy Board is
  disabled during the computer's turn (`phase !== 'player'`), so rapid clicks are
  dropped. The annotated DOM (`aria-label="<cell> <state>"`, e.g. "D3 hit") is
  the reliable way to read cell state — screenshots alone can be ambiguous.
- **Demonstrating the win/lose banner live is impractical** (needs sweeping up to
  100 hidden cells). Rely on the unit test for `areAllShipsSunk` and show the
  sink mechanic instead; call the banner out as untested-via-UI honestly.
- The computer AI hunt/target behavior is visible in the log: a hit is followed
  by shots on adjacent cells until a ship sinks — good bonus evidence.

## Devin Secrets Needed
- None. The game is fully local with no external services or auth.
