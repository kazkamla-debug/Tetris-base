export const BOARD_SIZE = 10;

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

/**
 * The visible state of a single cell.
 * - `unknown`: nothing known / empty water.
 * - `ship`: an un-hit ship segment (only revealed on one's own board).
 * - `hit`: a ship segment that has been hit but not yet sunk.
 * - `miss`: an attack that hit water.
 * - `sunk`: a segment belonging to a fully sunk ship.
 */
export type CellState = 'unknown' | 'ship' | 'hit' | 'miss' | 'sunk';

export interface Board {
  /** 10x10 grid of visible cell states, indexed as grid[row][col]. */
  grid: CellState[][];
  ships: Ship[];
}

export type Player = 'human' | 'computer';

/** Canonical ship definitions with their sizes. */
export const SHIP_DEFINITIONS: { type: ShipType; size: number }[] = [
  { type: 'carrier', size: 5 },
  { type: 'battleship', size: 4 },
  { type: 'cruiser', size: 3 },
  { type: 'submarine', size: 3 },
  { type: 'destroyer', size: 2 },
];

/** Result of resolving an attack against a board. */
export interface AttackResult {
  /** True when a ship segment was struck. */
  hit: boolean;
  /** True when the attacked cell had already been attacked (turn not consumed). */
  alreadyAttacked: boolean;
  /** The ship that was sunk by this attack, if any. */
  sunkShip: Ship | null;
}
