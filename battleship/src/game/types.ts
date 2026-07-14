// Core domain types for the Battleship game.
// These types are shared between the pure game logic, the AI, and the UI.

export type ShipType =
  | 'carrier'
  | 'battleship'
  | 'cruiser'
  | 'submarine'
  | 'destroyer';

export type Orientation = 'horizontal' | 'vertical';

export interface Coord {
  row: number;
  col: number;
}

export interface Ship {
  type: ShipType;
  size: number;
  cells: Coord[];
  hits: number;
  sunk: boolean;
}

// State of a single grid cell.
// - unknown: nothing known / empty water that hasn't been fired at
// - ship:    an un-hit ship segment (only revealed on the owner's own board)
// - hit:     a fired shot that struck a ship
// - miss:    a fired shot that hit water
// - sunk:    a ship segment belonging to a fully-sunk ship
export type CellState = 'unknown' | 'ship' | 'hit' | 'miss' | 'sunk';

export const BOARD_SIZE = 10;

export interface Board {
  // grid[row][col] -> visual state of the cell.
  grid: CellState[][];
  ships: Ship[];
}

export type Player = 'human' | 'computer';

// Canonical ship definitions (type -> size).
export const SHIP_SIZES: Record<ShipType, number> = {
  carrier: 5,
  battleship: 4,
  cruiser: 3,
  submarine: 3,
  destroyer: 2,
};

// Ordered list used when placing the full fleet.
export const SHIP_TYPES: ShipType[] = [
  'carrier',
  'battleship',
  'cruiser',
  'submarine',
  'destroyer',
];
