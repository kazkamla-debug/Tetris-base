import type { Board as BoardModel, Coord } from '../game/types';
import { BOARD_SIZE } from '../game/types';
import { COLUMN_LABELS, coordLabel } from '../game/format';
import { Cell } from './Cell';

interface BoardProps {
  title: string;
  board: BoardModel;
  // Hide un-hit ships (used for the enemy board).
  hideShips: boolean;
  // When false, all cells are non-interactive (own board, or game over).
  interactive: boolean;
  onCellClick: (coord: Coord) => void;
}

export function Board({
  title,
  board,
  hideShips,
  interactive,
  onCellClick,
}: BoardProps) {
  return (
    <section className="board" aria-label={title}>
      <h2 className="board__title">{title}</h2>
      <div className="board__grid-wrap">
        {/* Column headers (A–J) */}
        <div className="board__col-headers">
          <span className="board__corner" />
          {COLUMN_LABELS.map((c) => (
            <span key={c} className="board__header">
              {c}
            </span>
          ))}
        </div>

        {Array.from({ length: BOARD_SIZE }, (_, row) => (
          <div key={row} className="board__row">
            {/* Row header (1–10) */}
            <span className="board__header">{row + 1}</span>
            {Array.from({ length: BOARD_SIZE }, (_, col) => {
              const state = board.grid[row][col];
              const attacked =
                state === 'hit' || state === 'miss' || state === 'sunk';
              return (
                <Cell
                  key={col}
                  state={state}
                  hideShips={hideShips}
                  disabled={!interactive || attacked}
                  onClick={() => onCellClick({ row, col })}
                  label={`${title} ${coordLabel({ row, col })}`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
