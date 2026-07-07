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

export function Cell({ state, coord, hideShips, disabled, onClick }: CellProps) {
  // On the enemy board un-hit ship cells must look like water.
  const displayState = hideShips && state === 'ship' ? 'unknown' : state;
  const clickable = Boolean(onClick) && !disabled;

  return (
    <button
      type="button"
      className={`cell cell--${displayState}`}
      aria-label={`${cellLabel(coord)} ${displayState}`}
      disabled={!clickable}
      onClick={onClick ? () => onClick(coord) : undefined}
    >
      {displayState === 'hit' && '✳'}
      {displayState === 'sunk' && '✖'}
      {displayState === 'miss' && '•'}
    </button>
  );
}
