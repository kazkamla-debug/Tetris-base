// Computer opponent logic. A simple, explainable "hunt / target" AI.
//
// The AI has two modes:
//
//   HUNT   - No known un-sunk hits to follow up on. It fires at a random cell
//            it has not attacked yet.
//   TARGET - It has previously hit a ship that isn't sunk yet. Adjacent cells
//            of that hit are queued up, and the AI drains this queue to "focus
//            fire" and finish the ship before returning to hunting.
//
// State is kept explicit and serialisable so the UI can store it in React
// state and pass it back in on each turn.

import { BOARD_SIZE, type Coord } from './types';
import { inBounds } from './logic';

export interface AiState {
  // Every cell the AI has already fired at (as "row,col" keys).
  attacked: Set<string>;
  // Queue of promising cells to try next (the "target" mode work list).
  targetQueue: Coord[];
}

/** Creates a fresh AI state at the start of a game. */
export function createAiState(): AiState {
  return { attacked: new Set<string>(), targetQueue: [] };
}

function key(coord: Coord): string {
  return `${coord.row},${coord.col}`;
}

/**
 * Chooses the AI's next move.
 *
 * TARGET mode: if the target queue has any cell we haven't already fired at,
 * take it — this concentrates fire around a known hit.
 *
 * HUNT mode: otherwise pick a uniformly random cell among all not-yet-attacked
 * cells. Using the full candidate list (rather than blind guess-and-retry)
 * keeps behaviour predictable and avoids infinite loops late in the game.
 */
export function chooseAttack(state: AiState, rng: () => number = Math.random): Coord {
  // Drain any stale (already-attacked) entries, then use the first live target.
  while (state.targetQueue.length > 0) {
    const candidate = state.targetQueue[0];
    if (state.attacked.has(key(candidate))) {
      state.targetQueue.shift();
      continue;
    }
    return candidate;
  }

  // Hunt mode: gather every cell we haven't fired at and pick one at random.
  const candidates: Coord[] = [];
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (!state.attacked.has(key({ row, col }))) {
        candidates.push({ row, col });
      }
    }
  }
  const index = Math.floor(rng() * candidates.length);
  return candidates[index];
}

/**
 * Records the outcome of an attack the AI just made so its next decision is
 * informed.
 *
 * - Always marks the cell as attacked and removes it from the queue.
 * - On a hit that did NOT sink a ship, enqueues the orthogonally-adjacent,
 *   in-bounds, not-yet-attacked cells so the AI hunts down the rest of the ship.
 * - When a ship is sunk, the target queue is cleared so the AI resumes hunting
 *   from scratch instead of chasing the now-dead ship's neighbourhood.
 */
export function registerResult(
  state: AiState,
  coord: Coord,
  hit: boolean,
  sunk: boolean,
): void {
  state.attacked.add(key(coord));
  // Remove this coord from the queue if present.
  state.targetQueue = state.targetQueue.filter((c) => key(c) !== key(coord));

  if (sunk) {
    // The ship is dead — abandon the neighbourhood and go back to hunting.
    state.targetQueue = [];
    return;
  }

  if (hit) {
    const neighbours: Coord[] = [
      { row: coord.row - 1, col: coord.col },
      { row: coord.row + 1, col: coord.col },
      { row: coord.row, col: coord.col - 1 },
      { row: coord.row, col: coord.col + 1 },
    ];
    for (const n of neighbours) {
      if (
        inBounds(n) &&
        !state.attacked.has(key(n)) &&
        !state.targetQueue.some((c) => key(c) === key(n))
      ) {
        state.targetQueue.push(n);
      }
    }
  }
}
