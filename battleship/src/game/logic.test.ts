import { describe, it, expect } from 'vitest';
import {
  areAllShipsSunk,
  canPlaceShip,
  createEmptyBoard,
  inBounds,
  isShipSunk,
  placeShipsRandomly,
  receiveAttack,
} from './logic';
import { BOARD_SIZE, SHIP_DEFINITIONS, type Coord } from './types';

describe('createEmptyBoard', () => {
  it('creates a 10x10 grid of unknown cells and no ships', () => {
    const board = createEmptyBoard();
    expect(board.grid).toHaveLength(BOARD_SIZE);
    for (const row of board.grid) {
      expect(row).toHaveLength(BOARD_SIZE);
      expect(row.every((c) => c === 'unknown')).toBe(true);
    }
    expect(board.ships).toHaveLength(0);
  });
});

describe('placeShipsRandomly', () => {
  it('places all ships within bounds and without overlap (many runs)', () => {
    for (let run = 0; run < 500; run++) {
      const board = placeShipsRandomly(createEmptyBoard());

      // All five ships placed with the expected sizes.
      expect(board.ships).toHaveLength(SHIP_DEFINITIONS.length);

      const seen = new Set<string>();
      let totalCells = 0;
      for (const ship of board.ships) {
        expect(ship.cells).toHaveLength(ship.size);
        for (const cell of ship.cells) {
          // In bounds.
          expect(inBounds(cell)).toBe(true);
          // No overlap.
          const k = `${cell.row},${cell.col}`;
          expect(seen.has(k)).toBe(false);
          seen.add(k);
          totalCells++;
        }
      }
      const expectedCells = SHIP_DEFINITIONS.reduce((s, d) => s + d.size, 0);
      expect(totalCells).toBe(expectedCells);
    }
  });

  it('ships occupy contiguous cells in a single row or column', () => {
    const board = placeShipsRandomly(createEmptyBoard());
    for (const ship of board.ships) {
      const sameRow = ship.cells.every((c) => c.row === ship.cells[0].row);
      const sameCol = ship.cells.every((c) => c.col === ship.cells[0].col);
      expect(sameRow || sameCol).toBe(true);
    }
  });
});

describe('canPlaceShip', () => {
  it('rejects out-of-bounds placements', () => {
    const board = createEmptyBoard();
    const cells: Coord[] = [
      { row: 0, col: 8 },
      { row: 0, col: 9 },
      { row: 0, col: 10 },
    ];
    expect(canPlaceShip(board, cells)).toBe(false);
  });

  it('rejects overlapping placements', () => {
    const board = createEmptyBoard();
    board.ships.push({
      type: 'destroyer',
      size: 2,
      cells: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
      ],
      hits: 0,
      sunk: false,
    });
    expect(canPlaceShip(board, [{ row: 0, col: 1 }])).toBe(false);
    expect(canPlaceShip(board, [{ row: 1, col: 1 }])).toBe(true);
  });
});

describe('receiveAttack', () => {
  function boardWithDestroyer() {
    const board = createEmptyBoard();
    const cells: Coord[] = [
      { row: 2, col: 2 },
      { row: 2, col: 3 },
    ];
    board.ships.push({
      type: 'destroyer',
      size: 2,
      cells,
      hits: 0,
      sunk: false,
    });
    for (const c of cells) board.grid[c.row][c.col] = 'ship';
    return board;
  }

  it('reports a miss on empty water', () => {
    const board = boardWithDestroyer();
    const result = receiveAttack(board, { row: 5, col: 5 });
    expect(result.hit).toBe(false);
    expect(result.alreadyAttacked).toBe(false);
    expect(board.grid[5][5]).toBe('miss');
  });

  it('reports a hit and increments the ship hit count', () => {
    const board = boardWithDestroyer();
    const result = receiveAttack(board, { row: 2, col: 2 });
    expect(result.hit).toBe(true);
    expect(result.sunkShip).toBeNull();
    expect(board.ships[0].hits).toBe(1);
    expect(board.grid[2][2]).toBe('hit');
  });

  it('flags an already-attacked cell and does not double-count', () => {
    const board = boardWithDestroyer();
    receiveAttack(board, { row: 2, col: 2 });
    const again = receiveAttack(board, { row: 2, col: 2 });
    expect(again.alreadyAttacked).toBe(true);
    expect(again.hit).toBe(false);
    // Hit count unchanged from the single real hit.
    expect(board.ships[0].hits).toBe(1);
  });

  it('does not double-count a repeated miss', () => {
    const board = boardWithDestroyer();
    receiveAttack(board, { row: 9, col: 9 });
    const again = receiveAttack(board, { row: 9, col: 9 });
    expect(again.alreadyAttacked).toBe(true);
  });

  it('marks a ship sunk when all its cells are hit', () => {
    const board = boardWithDestroyer();
    receiveAttack(board, { row: 2, col: 2 });
    const final = receiveAttack(board, { row: 2, col: 3 });
    expect(final.hit).toBe(true);
    expect(final.sunkShip).not.toBeNull();
    expect(board.ships[0].sunk).toBe(true);
    expect(board.grid[2][2]).toBe('sunk');
    expect(board.grid[2][3]).toBe('sunk');
  });
});

describe('win detection', () => {
  it('isShipSunk reflects hit count vs size', () => {
    const ship = {
      type: 'destroyer' as const,
      size: 2,
      cells: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
      ],
      hits: 1,
      sunk: false,
    };
    expect(isShipSunk(ship)).toBe(false);
    ship.hits = 2;
    expect(isShipSunk(ship)).toBe(true);
  });

  it('areAllShipsSunk is false on an empty board', () => {
    expect(areAllShipsSunk(createEmptyBoard())).toBe(false);
  });

  it('areAllShipsSunk is true once every ship is sunk', () => {
    const board = placeShipsRandomly(createEmptyBoard());
    expect(areAllShipsSunk(board)).toBe(false);
    for (const ship of board.ships) {
      for (const cell of ship.cells) {
        receiveAttack(board, cell);
      }
    }
    expect(areAllShipsSunk(board)).toBe(true);
  });
});
