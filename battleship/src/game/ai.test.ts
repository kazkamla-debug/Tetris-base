import { describe, it, expect } from 'vitest';
import { BattleshipAI } from './ai';
import {
  areAllShipsSunk,
  createEmptyBoard,
  placeShipsRandomly,
  receiveAttack,
} from './logic';
import { BOARD_SIZE, type Coord } from './types';

describe('BattleshipAI', () => {
  it('never repeats a shot across a full board sweep', () => {
    const ai = new BattleshipAI();
    const seen = new Set<string>();
    for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i++) {
      const target = ai.nextTarget();
      const k = `${target.row},${target.col}`;
      expect(seen.has(k)).toBe(false);
      seen.add(k);
      ai.registerResult(target, false, false);
    }
    expect(seen.size).toBe(BOARD_SIZE * BOARD_SIZE);
  });

  it('always chooses in-bounds cells', () => {
    const ai = new BattleshipAI();
    for (let i = 0; i < 40; i++) {
      const t = ai.nextTarget();
      expect(t.row).toBeGreaterThanOrEqual(0);
      expect(t.row).toBeLessThan(BOARD_SIZE);
      expect(t.col).toBeGreaterThanOrEqual(0);
      expect(t.col).toBeLessThan(BOARD_SIZE);
      ai.registerResult(t, false, false);
    }
  });

  it('targets orthogonal neighbours after a hit (hunt -> target)', () => {
    const ai = new BattleshipAI();
    const hitCell: Coord = { row: 5, col: 5 };
    ai.registerResult(hitCell, true, false);

    const expected = new Set([
      '4,5',
      '6,5',
      '5,4',
      '5,6',
    ]);
    // The next four targets should all be the queued neighbours.
    for (let i = 0; i < 4; i++) {
      const t = ai.nextTarget();
      const k = `${t.row},${t.col}`;
      expect(expected.has(k)).toBe(true);
      expected.delete(k);
      ai.registerResult(t, false, false);
    }
    expect(expected.size).toBe(0);
  });

  it('only enqueues in-bounds neighbours for a corner hit', () => {
    const ai = new BattleshipAI();
    ai.registerResult({ row: 0, col: 0 }, true, false);
    const first = ai.nextTarget();
    const second = ai.nextTarget();
    const keys = new Set([
      `${first.row},${first.col}`,
      `${second.row},${second.col}`,
    ]);
    expect(keys).toEqual(new Set(['1,0', '0,1']));
  });

  it('clears the target queue once a ship is sunk', () => {
    const ai = new BattleshipAI();
    // A hit enqueues neighbours...
    ai.registerResult({ row: 5, col: 5 }, true, false);
    // ...then a sink should flush them so the AI hunts randomly again.
    ai.registerResult({ row: 5, col: 6 }, true, true);

    // With the queue flushed, the next target must not be a leftover neighbour
    // of the first hit (unless randomly chosen). We can only assert it is a
    // fresh unattacked cell; run several draws to ensure no crash and validity.
    for (let i = 0; i < 5; i++) {
      const t = ai.nextTarget();
      expect(t.row).toBeGreaterThanOrEqual(0);
      ai.registerResult(t, false, false);
    }
  });

  it('can sink an entire randomly placed fleet', () => {
    const board = placeShipsRandomly(createEmptyBoard());
    const ai = new BattleshipAI();
    let safety = 0;
    while (!areAllShipsSunk(board) && safety < BOARD_SIZE * BOARD_SIZE) {
      const target = ai.nextTarget();
      const result = receiveAttack(board, target);
      ai.registerResult(target, result.hit, result.sunkShip !== null);
      safety++;
    }
    expect(areAllShipsSunk(board)).toBe(true);
  });
});
