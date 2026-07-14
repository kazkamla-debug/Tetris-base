import type { CellState } from '../game/types';

interface CellProps {
  state: CellState;
  // On the enemy board we never reveal un-hit ships, so 'ship' is rendered as
  // plain water. `hideShips` toggles that behaviour.
  hideShips: boolean;
  disabled: boolean;
  onClick: () => void;
  label: string;
}

export function Cell({ state, hideShips, disabled, onClick, label }: CellProps) {
  // Enemy ships that haven't been hit look like unexplored water.
  const visualState: CellState =
    hideShips && state === 'ship' ? 'unknown' : state;

  const symbol =
    visualState === 'hit' || visualState === 'sunk'
      ? '✕'
      : visualState === 'miss'
        ? '•'
        : '';

  return (
    <button
      type="button"
      className={`cell cell--${visualState}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      {symbol}
    </button>
  );
}
