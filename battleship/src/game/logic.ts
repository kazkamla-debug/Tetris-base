import {
  BOARD_SIZE,
  SHIP_DEFINITIONS,
  type AttackResult,
  type Board,
  type Coord,
  type Orientation,
  type Ship,
} from './types';

export function createEmptyBoard(): Board {
  const grid = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => 'unknown' as const),
  );
  return { grid, ships: [] };
}

export function inBounds({ row, col }: Coord): boolean {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

/**
 * Returns true when every cell is in bounds and none is already occupied by an
 * existing ship on the board.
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

function key(coord: Coord): string {
  return `${coord.row},${coord.col}`;
}

function shipCells(
  start: Coord,
  size: number,
  orientation: Orientation,
): Coord[] {
  const cells: Coord[] = [];
  for (let i = 0; i < size; i++) {
    cells.push(
      orientation === 'horizontal'
        ? { row: start.row, col: start.col + i }
        : { row: start.row + i, col: start.col },
    );
  }
  return cells;
}

/**
 * Randomly places all five ships on the board. Uses a retry loop that re-picks a
 * random position/orientation whenever the candidate placement would fall out of
 * bounds or overlap an already-placed ship, guaranteeing a valid layout.
 */
export function placeShipsRandomly(board: Board): Board {
  for (const def of SHIP_DEFINITIONS) {
    let placed = false;
    while (!placed) {
      const orientation: Orientation =
        Math.random() < 0.5 ? 'horizontal' : 'vertical';
      const maxRow =
        orientation === 'vertical' ? BOARD_SIZE - def.size : BOARD_SIZE - 1;
      const maxCol =
        orientation === 'horizontal' ? BOARD_SIZE - def.size : BOARD_SIZE - 1;
      const start: Coord = {
        row: randInt(maxRow + 1),
        col: randInt(maxCol + 1),
      };
      const cells = shipCells(start, def.size, orientation);
      if (canPlaceShip(board, cells)) {
        const ship: Ship = {
          type: def.type,
          size: def.size,
          cells,
          hits: 0,
          sunk: false,
        };
        board.ships.push(ship);
        for (const cell of cells) {
          board.grid[cell.row][cell.col] = 'ship';
        }
        placed = true;
      }
    }
  }
  return board;
}

function randInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export function isShipSunk(ship: Ship): boolean {
  return ship.hits >= ship.size;
}

export function areAllShipsSunk(board: Board): boolean {
  return board.ships.length > 0 && board.ships.every((s) => s.sunk);
}

function findShipAt(board: Board, coord: Coord): Ship | undefined {
  return board.ships.find((ship) =>
    ship.cells.some((c) => c.row === coord.row && c.col === coord.col),
  );
}

/**
 * Resolves an attack against the board, mutating it in place.
 * - If the cell was already attacked (its state is hit/miss/sunk) the attack is
 *   flagged as `alreadyAttacked` so the caller can avoid consuming a turn.
 * - On a hit the owning ship's hit count is incremented; when all of its cells
 *   are hit the ship is marked sunk and its cells are upgraded to `sunk`.
 */
export function receiveAttack(board: Board, coord: Coord): AttackResult {
  const current = board.grid[coord.row][coord.col];
  if (current === 'hit' || current === 'miss' || current === 'sunk') {
    return { hit: false, alreadyAttacked: true, sunkShip: null };
  }

  const ship = findShipAt(board, coord);
  if (!ship) {
    board.grid[coord.row][coord.col] = 'miss';
    return { hit: false, alreadyAttacked: false, sunkShip: null };
  }

  ship.hits += 1;
  board.grid[coord.row][coord.col] = 'hit';

  let sunkShip: Ship | null = null;
  if (isShipSunk(ship)) {
    ship.sunk = true;
    sunkShip = ship;
    for (const cell of ship.cells) {
      board.grid[cell.row][cell.col] = 'sunk';
    }
  }

  return { hit: true, alreadyAttacked: false, sunkShip };
}
