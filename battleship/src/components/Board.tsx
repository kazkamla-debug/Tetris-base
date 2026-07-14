import { Fragment } from 'react';
import type { Board as BoardModel, Coord } from '../game/types';
import { COL_LETTERS } from '../game/format';
import { Cell } from './Cell';

interface BoardProps {
  title: string;
  /** Short, friendly explanation shown under the title. */
  subtitle: string;
  board: BoardModel;
  /** Hide un-hit ship cells (used for the enemy board). */
  hideShips: boolean;
  /** Disable all cell interaction. */
  disabled: boolean;
  /** Highlight this board as the one the player should click right now. */
  active?: boolean;
  onCellClick?: (coord: Coord) => void;
}

export function Board({
  title,
  subtitle,
  board,
  hideShips,
  disabled,
  active = false,
  onCellClick,
}: BoardProps) {
  return (
    <section className={`board${active ? ' board--active' : ''}`}>
      <header className="board__head">
        <h2 className="board__title">{title}</h2>
        <p className="board__subtitle">{subtitle}</p>
      </header>
      <div className="board__grid" role="grid" aria-label={title}>
        <div className="board__corner" aria-hidden="true" />
        {[...COL_LETTERS].map((letter) => (
          <div key={`col-${letter}`} className="board__coord">
            {letter}
          </div>
        ))}
        {board.grid.map((row, r) => (
          <Fragment key={`row-${r}`}>
            <div className="board__coord">{r + 1}</div>
            {row.map((state, c) => (
              <Cell
                key={`${r}-${c}`}
                state={state}
                coord={{ row: r, col: c }}
                hideShips={hideShips}
                disabled={disabled}
                onClick={onCellClick}
              />
            ))}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
