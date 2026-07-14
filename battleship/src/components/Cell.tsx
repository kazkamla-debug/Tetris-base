import type { CellState, Coord } from '../game/types';
import { cellLabel } from '../game/format';

interface CellProps {
  state: CellState;
  coord: Coord;
  /** When true the underlying ship (state 'ship') is hidden as water. */
  hideShips: boolean;
  disabled: boolean;
  onClick?: (coord: Coord) => void;
}

/** Emoji shown in a cell for each visible state (kid-friendly markers). */
const MARKERS: Record<CellState, string> = {
  unknown: '',
  ship: '🚢',
  hit: '🔥',
  miss: '💧',
  sunk: '💥',
};

/** Plain-language Japanese description of each state (for screen readers). */
const STATE_LABELS: Record<CellState, string> = {
  unknown: 'うみ',
  ship: 'じぶんのふね',
  hit: 'めいちゅう',
  miss: 'はずれ',
  sunk: 'しずんだ',
};

export function Cell({ state, coord, hideShips, disabled, onClick }: CellProps) {
  // On the enemy board un-hit ship cells must look like water.
  const displayState = hideShips && state === 'ship' ? 'unknown' : state;
  const clickable = Boolean(onClick) && !disabled;

  return (
    <button
      type="button"
      className={`cell cell--${displayState}`}
      aria-label={`${cellLabel(coord)} ${STATE_LABELS[displayState]}`}
      disabled={!clickable}
      onClick={onClick ? () => onClick(coord) : undefined}
    >
      {MARKERS[displayState]}
    </button>
  );
}
