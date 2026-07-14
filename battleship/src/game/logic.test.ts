import { describe, it, expect } from 'vitest';
import {
  areAllShipsSunk,
  canPlaceShip,
  createEmptyBoard,
  inBounds,
  isShipSunk,
  placeShip,
  placeShipsRandomly,
  receiveAttack,
  shipCells,
} from './logic';
import { BOARD_SIZE, SHIP_SIZES, SHIP_TYPES, type Coord } from './types';

describe('createEmptyBoard', () => {
  it('creates a 10x10 grid of unknown cells with no ships', () => {
    const board = createEmptyBoard();
    expect(board.ships).toHaveLength(0);
    expect(board.grid).toHaveLength(BOARD_SIZE);
    for (const row of board.grid) {
      expect(row).toHaveLength(BOARD_SIZE);
      expect(row.every((c) => c === 'unknown')).toBe(true);
    }
  });
});

describe('inBounds', () => {
  it('accepts in-range coords and rejects out-of-range ones', () => {
    expect(inBounds({ row: 0, col: 0 })).toBe(true);
    expect(inBounds({ row: 9, col: 9 })).toBe(true);
    expect(inBounds({ row: -1, col: 0 })).toBe(false);
    expect(inBounds({ row: 0, col: 10 })).toBe(false);
  });
});

describe('placeShipsRandomly', () => {
  it('places all ships in bounds and without overlap across many runs', () => {
    for (let run = 0; run < 500; run++) {
      const board = placeShipsRandomly(createEmptyBoard());

      // One ship per type, correct sizes.
      expect(board.ships).toHaveLength(SHIP_TYPES.length);
      for (const type of SHIP_TYPES) {
        const ship = board.ships.find((s) => s.type === type);
        expect(ship).toBeDefined();
        expect(ship!.cells).toHaveLength(SHIP_SIZES[type]);
      }

      // No cell is out of bounds and no two ships overlap.
      const seen = new Set<string>();
      for (const ship of board.ships) {
        for (const cell of ship.cells) {
          expect(inBounds(cell)).toBe(true);
          const k = `${cell.row},${cell.col}`;
          expect(seen.has(k)).toBe(false);
          seen.add(k);
        }
      }

      // Total occupied cells equals the sum of ship sizes.
      const totalSize = SHIP_TYPES.reduce((sum, t) => sum + SHIP_SIZES[t], 0);
      expect(seen.size).toBe(totalSize);
    }
  });

  it('uses a deterministic RNG reproducibly', () => {
    // Small deterministic PRNG (mulberry32) so the same seed reproduces a board.
    const makeRng = (seed: number) => () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const a = placeShipsRandomly(createEmptyBoard(), makeRng(42));
    const b = placeShipsRandomly(createEmptyBoard(), makeRng(42));
    expect(a.ships).toEqual(b.ships);
  });
});

describe('canPlaceShip', () => {
  it('rejects out-of-bounds placements', () => {
    const board = createEmptyBoard();
    const cells = shipCells({ row: 0, col: 8 }, 5, 'horizontal');
    expect(canPlaceShip(board, cells)).toBe(false);
  });

  it('rejects overlapping placements', () => {
    const board = createEmptyBoard();
    placeShip(board, 'destroyer', shipCells({ row: 0, col: 0 }, 2, 'horizontal'));
    const overlap = shipCells({ row: 0, col: 1 }, 3, 'horizontal');
    expect(canPlaceShip(board, overlap)).toBe(false);
  });

  it('accepts a valid non-overlapping placement', () => {
    const board = createEmptyBoard();
    placeShip(board, 'destroyer', shipCells({ row: 0, col: 0 }, 2, 'horizontal'));
    const ok = shipCells({ row: 2, col: 0 }, 3, 'horizontal');
    expect(canPlaceShip(board, ok)).toBe(true);
  });
});

describe('receiveAttack', () => {
  it('reports a miss on empty water', () => {
    const board = createEmptyBoard();
    placeShip(board, 'destroyer', shipCells({ row: 0, col: 0 }, 2, 'horizontal'));
    const result = receiveAttack(board, { row: 5, col: 5 });
    expect(result.hit).toBe(false);
    expect(result.alreadyAttacked).toBe(false);
    expect(result.sunkShip).toBeNull();
    expect(board.grid[5][5]).toBe('miss');
  });

  it('reports a hit and increments the ship hit count', () => {
    const board = createEmptyBoard();
    placeShip(board, 'cruiser', shipCells({ row: 0, col: 0 }, 3, 'horizontal'));
    const result = receiveAttack(board, { row: 0, col: 0 });
    expect(result.hit).toBe(true);
    expect(board.ships[0].hits).toBe(1);
    expect(board.grid[0][0]).toBe('hit');
  });

  it('flags a repeat attack and does not double-count hits', () => {
    const board = createEmptyBoard();
    placeShip(board, 'cruiser', shipCells({ row: 0, col: 0 }, 3, 'horizontal'));
    receiveAttack(board, { row: 0, col: 0 });
    const repeat = receiveAttack(board, { row: 0, col: 0 });
    expect(repeat.alreadyAttacked).toBe(true);
    expect(repeat.hit).toBe(false);
    expect(board.ships[0].hits).toBe(1);
  });

  it('flags a repeat attack on a missed cell', () => {
    const board = createEmptyBoard();
    receiveAttack(board, { row: 4, col: 4 });
    const repeat = receiveAttack(board, { row: 4, col: 4 });
    expect(repeat.alreadyAttacked).toBe(true);
  });

  it('marks a ship sunk when all cells are hit', () => {
    const board = createEmptyBoard();
    const cells = shipCells({ row: 0, col: 0 }, 2, 'horizontal');
    placeShip(board, 'destroyer', cells);
    receiveAttack(board, cells[0]);
    const result = receiveAttack(board, cells[1]);
    expect(result.sunkShip).not.toBeNull();
    expect(board.ships[0].sunk).toBe(true);
    for (const cell of cells) {
      expect(board.grid[cell.row][cell.col]).toBe('sunk');
    }
  });
});

describe('isShipSunk / areAllShipsSunk', () => {
  it('detects an individual sunk ship', () => {
    const board = createEmptyBoard();
    placeShip(board, 'destroyer', shipCells({ row: 0, col: 0 }, 2, 'horizontal'));
    const ship = board.ships[0];
    expect(isShipSunk(ship)).toBe(false);
    ship.hits = 2;
    expect(isShipSunk(ship)).toBe(true);
  });

  it('returns false for an empty board', () => {
    expect(areAllShipsSunk(createEmptyBoard())).toBe(false);
  });

  it('returns true only after every ship is sunk', () => {
    const board = placeShipsRandomly(createEmptyBoard());
    const allCells: Coord[] = board.ships.flatMap((s) => s.cells);
    // Attack all but the last ship cell.
    for (let i = 0; i < allCells.length - 1; i++) {
      receiveAttack(board, allCells[i]);
    }
    expect(areAllShipsSunk(board)).toBe(false);
    receiveAttack(board, allCells[allCells.length - 1]);
    expect(areAllShipsSunk(board)).toBe(true);
  });
});
