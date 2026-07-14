import type { Coord, ShipType } from './types';

/** Column letters A-J used for human-readable coordinates (e.g. "B4"). */
export const COL_LETTERS = 'ABCDEFGHIJ';

/** Formats a coordinate as a Battleship-style label, e.g. { row: 3, col: 1 } -> "B4". */
export function cellLabel({ row, col }: Coord): string {
  return `${COL_LETTERS[col]}${row + 1}`;
}

/** Kid-friendly Japanese names for each ship type. */
const SHIP_NAMES_JA: Record<ShipType, string> = {
  carrier: 'くうぼ',
  battleship: 'せんかん',
  cruiser: 'じゅんようかん',
  submarine: 'せんすいかん',
  destroyer: 'くちくかん',
};

/** Returns the Japanese display name for a ship type (e.g. 'carrier' -> 'くうぼ'). */
export function shipNameJa(type: ShipType): string {
  return SHIP_NAMES_JA[type];
}
