import type { Board as BoardModel, Coord } from '../game/types';
import { Cell } from './Cell';

interface BoardProps {
  title: string;
  board: BoardModel;
  /** Hide un-hit ship cells (used for the enemy board). */
  hideShips: boolean;
  /** Disable all cell interaction. */
  disabled: boolean;
  onCellClick?: (coord: Coord) => void;
}

export function Board({
  title,
  board,
  hideShips,
  disabled,
  onCellClick,
}: BoardProps) {
  return (
    <section className="board">
      <h2 className="board__title">{title}</h2>
      <div className="board__grid" role="grid" aria-label={title}>
        {board.grid.map((row, r) =>
          row.map((state, c) => (
            <Cell
              key={`${r}-${c}`}
              state={state}
              coord={{ row: r, col: c }}
              hideShips={hideShips}
              disabled={disabled}
              onClick={onCellClick}
            />
          )),
        )}
      </div>
    </section>
  );
}
