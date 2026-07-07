// Pure game logic for Battleship. No React, no DOM, no randomness leaks into
// the UI layer. Everything here is deterministic given its inputs, except the
// explicitly random ship placement (which uses Math.random by default but
// accepts an injectable RNG for testing).

import {
  BOARD_SIZE,
  SHIP_SIZES,
  SHIP_TYPES,
  type Board,
  type Coord,
  type Orientation,
  type Ship,
  type ShipType,
} from './types';

export type Rng = () => number;

/** Result of a single attack against a board. */
export interface AttackResult {
  // Whether a ship segment was struck.
  hit: boolean;
  // True when the attack targeted a cell that was already fired at. When this
  // is true the caller should NOT consume a turn.
  alreadyAttacked: boolean;
  // The ship that was sunk by this attack, if any.
  sunkShip: Ship | null;
  // The coordinate that was attacked.
  coord: Coord;
}

/** Creates an empty 10x10 board with no ships placed. */
export function createEmptyBoard(): Board {
  const grid = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => 'unknown' as const),
  );
  return { grid, ships: [] };
}

/** True when the coordinate is inside the 10x10 grid. */
export function inBounds(coord: Coord): boolean {
  return (
    coord.row >= 0 &&
    coord.row < BOARD_SIZE &&
    coord.col >= 0 &&
    coord.col < BOARD_SIZE
  );
}

/** Computes the cells a ship would occupy from an origin + orientation. */
export function shipCells(
  origin: Coord,
  size: number,
  orientation: Orientation,
): Coord[] {
  const cells: Coord[] = [];
  for (let i = 0; i < size; i++) {
    cells.push({
      row: orientation === 'vertical' ? origin.row + i : origin.row,
      col: orientation === 'horizontal' ? origin.col + i : origin.col,
    });
  }
  return cells;
}

/**
 * Validates that a set of cells can host a ship: every cell must be in-bounds
 * and must not overlap a cell already occupied by an existing ship.
 */
export function canPlaceShip(board: Board, cells: Coord[]): boolean {
  const occupied = new Set<string>();
  for (const ship of board.ships) {
    for (const cell of ship.cells) {
      occupied.add(key(cell));
    }
  }
  for (const cell of cells) {
    if (!inBounds(cell)) return false;
    if (occupied.has(key(cell))) return false;
  }
  return true;
}

/**
 * Randomly places all five ships on the board. Guarantees ships stay in bounds
 * and never overlap by re-picking a position whenever a collision occurs.
 *
 * Mutates and returns the given board. Marks each occupied cell as 'ship' so an
 * owner board can render its own fleet.
 */
export function placeShipsRandomly(board: Board, rng: Rng = Math.random): Board {
  for (const type of SHIP_TYPES) {
    const size = SHIP_SIZES[type];
    let placed = false;

    // Retry loop: re-pick origin/orientation until a valid, non-overlapping
    // position is found. With only 5 ships on a 10x10 grid this converges very
    // quickly, but we cap attempts as a safety valve against pathological RNGs.
    for (let attempt = 0; attempt < 1000 && !placed; attempt++) {
      const orientation: Orientation =
        rng() < 0.5 ? 'horizontal' : 'vertical';
      const maxRow =
        orientation === 'vertical' ? BOARD_SIZE - size : BOARD_SIZE - 1;
      const maxCol =
        orientation === 'horizontal' ? BOARD_SIZE - size : BOARD_SIZE - 1;
      const origin: Coord = {
        row: Math.floor(rng() * (maxRow + 1)),
        col: Math.floor(rng() * (maxCol + 1)),
      };
      const cells = shipCells(origin, size, orientation);
      if (canPlaceShip(board, cells)) {
        placeShip(board, type, cells);
        placed = true;
      }
    }

    if (!placed) {
      throw new Error(`Failed to place ship "${type}" after many attempts`);
    }
  }
  return board;
}

/** Places a single ship (assumed valid) onto the board, updating the grid. */
export function placeShip(board: Board, type: ShipType, cells: Coord[]): Ship {
  const ship: Ship = {
    type,
    size: SHIP_SIZES[type],
    cells: cells.map((c) => ({ ...c })),
    hits: 0,
    sunk: false,
  };
  board.ships.push(ship);
  for (const cell of cells) {
    board.grid[cell.row][cell.col] = 'ship';
  }
  return ship;
}

/**
 * Applies an attack at the given coordinate.
 *
 * - Returns `alreadyAttacked: true` (without changing state) if the target was
 *   previously fired at, so the caller can avoid consuming a turn.
 * - Marks the cell 'hit' or 'miss', increments the owning ship's hit count, and
 *   flips the ship (and all its cells) to 'sunk' when fully destroyed.
 */
export function receiveAttack(board: Board, coord: Coord): AttackResult {
  const current = board.grid[coord.row][coord.col];

  // 'hit', 'miss' and 'sunk' all indicate the cell was already fired at.
  if (current === 'hit' || current === 'miss' || current === 'sunk') {
    return { hit: false, alreadyAttacked: true, sunkShip: null, coord };
  }

  const ship = findShipAt(board, coord);
  if (!ship) {
    board.grid[coord.row][coord.col] = 'miss';
    return { hit: false, alreadyAttacked: false, sunkShip: null, coord };
  }

  board.grid[coord.row][coord.col] = 'hit';
  ship.hits += 1;

  let sunkShip: Ship | null = null;
  if (isShipSunk(ship)) {
    ship.sunk = true;
    sunkShip = ship;
    // Re-render all of the ship's cells as 'sunk'.
    for (const cell of ship.cells) {
      board.grid[cell.row][cell.col] = 'sunk';
    }
  }

  return { hit: true, alreadyAttacked: false, sunkShip, coord };
}

/** Finds the ship occupying a coordinate, if any. */
export function findShipAt(board: Board, coord: Coord): Ship | undefined {
  return board.ships.find((ship) =>
    ship.cells.some((c) => c.row === coord.row && c.col === coord.col),
  );
}

/** A ship is sunk once every one of its cells has been hit. */
export function isShipSunk(ship: Ship): boolean {
  return ship.hits >= ship.size;
}

/** True once every ship on the board is sunk (win condition). */
export function areAllShipsSunk(board: Board): boolean {
  return board.ships.length > 0 && board.ships.every((ship) => isShipSunk(ship));
}

function key(coord: Coord): string {
  return `${coord.row},${coord.col}`;
}
