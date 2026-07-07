import type { Coord } from './types';

/** Column letters A-J used for human-readable coordinates (e.g. "B4"). */
const COL_LETTERS = 'ABCDEFGHIJ';

/** Formats a coordinate as a Battleship-style label, e.g. { row: 3, col: 1 } -> "B4". */
export function cellLabel({ row, col }: Coord): string {
  return `${COL_LETTERS[col]}${row + 1}`;
}
