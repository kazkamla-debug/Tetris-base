import { describe, it, expect } from 'vitest';
import { chooseAttack, createAiState, registerResult } from './ai';
import {
  areAllShipsSunk,
  createEmptyBoard,
  placeShip,
  placeShipsRandomly,
  receiveAttack,
  shipCells,
} from './logic';
import { BOARD_SIZE, type Coord } from './types';

function key(c: Coord): string {
  return `${c.row},${c.col}`;
}

describe('chooseAttack (hunt mode)', () => {
  it('never repeats a previously attacked cell', () => {
    const state = createAiState();
    const seen = new Set<string>();
    // Exhaust the whole board.
    for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i++) {
      const move = chooseAttack(state);
      expect(seen.has(key(move))).toBe(false);
      seen.add(key(move));
      registerResult(state, move, false, false);
    }
    expect(seen.size).toBe(BOARD_SIZE * BOARD_SIZE);
  });
});

describe('registerResult (target mode)', () => {
  it('enqueues in-bounds neighbours after a non-sinking hit', () => {
    const state = createAiState();
    registerResult(state, { row: 5, col: 5 }, true, false);
    const queued = state.targetQueue.map(key).sort();
    expect(queued).toEqual(['4,5', '5,4', '5,6', '6,5'].sort());
  });

  it('clips neighbours that fall off the board edge', () => {
    const state = createAiState();
    registerResult(state, { row: 0, col: 0 }, true, false);
    const queued = state.targetQueue.map(key).sort();
    expect(queued).toEqual(['0,1', '1,0'].sort());
  });

  it('does not enqueue neighbours on a miss', () => {
    const state = createAiState();
    registerResult(state, { row: 5, col: 5 }, false, false);
    expect(state.targetQueue).toHaveLength(0);
  });

  it('clears the target queue when a ship is sunk', () => {
    const state = createAiState();
    registerResult(state, { row: 5, col: 5 }, true, false);
    expect(state.targetQueue.length).toBeGreaterThan(0);
    registerResult(state, { row: 5, col: 6 }, true, true);
    expect(state.targetQueue).toHaveLength(0);
  });

  it('prefers a queued target over a random hunt', () => {
    const state = createAiState();
    registerResult(state, { row: 5, col: 5 }, true, false);
    const move = chooseAttack(state);
    // The next move must be one of the queued neighbours.
    expect(['4,5', '6,5', '5,4', '5,6']).toContain(key(move));
  });

  it('skips queued targets that were already attacked', () => {
    const state = createAiState();
    // Mark one neighbour as already attacked before queuing.
    registerResult(state, { row: 4, col: 5 }, false, false);
    registerResult(state, { row: 5, col: 5 }, true, false);
    const move = chooseAttack(state);
    expect(key(move)).not.toBe('4,5');
  });
});

describe('AI end-to-end', () => {
  it('eventually sinks a whole fleet without repeating cells', () => {
    const board = placeShipsRandomly(createEmptyBoard());
    const state = createAiState();
    let turns = 0;
    while (!areAllShipsSunk(board) && turns < BOARD_SIZE * BOARD_SIZE) {
      const move = chooseAttack(state);
      const result = receiveAttack(board, move);
      expect(result.alreadyAttacked).toBe(false);
      registerResult(state, move, result.hit, result.sunkShip !== null);
      turns++;
    }
    expect(areAllShipsSunk(board)).toBe(true);
  });

  it('focus-fires down a ship once it finds one', () => {
    const board = createEmptyBoard();
    const cells = shipCells({ row: 2, col: 2 }, 4, 'horizontal');
    placeShip(board, 'battleship', cells);
    const state = createAiState();

    // Seed the AI with the first hit directly.
    const first = receiveAttack(board, cells[0]);
    registerResult(state, cells[0], first.hit, first.sunkShip !== null);

    let guard = 0;
    while (!board.ships[0].sunk && guard < 50) {
      const move = chooseAttack(state);
      const result = receiveAttack(board, move);
      registerResult(state, move, result.hit, result.sunkShip !== null);
      guard++;
    }
    expect(board.ships[0].sunk).toBe(true);
    // Targeted search should sink a 4-cell ship well under the full-board budget.
    expect(guard).toBeLessThan(30);
  });
});
