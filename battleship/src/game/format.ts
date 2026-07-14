import type { Coord } from './types';

const COLUMN_LABELS = 'ABCDEFGHIJ'.split('');

/** Human-friendly coordinate label, e.g. { row: 3, col: 1 } -> "B4". */
export function coordLabel(coord: Coord): string {
  return `${COLUMN_LABELS[coord.col]}${coord.row + 1}`;
}

export { COLUMN_LABELS };
