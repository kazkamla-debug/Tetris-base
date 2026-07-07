import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { Board } from './components/Board';
import { GameLog } from './components/GameLog';
import { StatusMessage } from './components/StatusMessage';
import { BattleshipAI } from './game/ai';
import {
  areAllShipsSunk,
  createEmptyBoard,
  placeShipsRandomly,
  receiveAttack,
} from './game/logic';
import { cellLabel } from './game/format';
import type { Board as BoardModel, Coord } from './game/types';

type Phase = 'player' | 'computer' | 'over';
type Tone = 'neutral' | 'hit' | 'miss' | 'win' | 'lose';

const COMPUTER_DELAY_MS = 800;
const MAX_LOG = 12;

function freshBoard(): BoardModel {
  return placeShipsRandomly(createEmptyBoard());
}

/** Shallow-clones a board so React sees a new reference after a mutation. */
function cloneBoard(board: BoardModel): BoardModel {
  return { grid: board.grid.map((row) => [...row]), ships: board.ships };
}

export default function App() {
  const [playerBoard, setPlayerBoard] = useState<BoardModel>(freshBoard);
  const [enemyBoard, setEnemyBoard] = useState<BoardModel>(freshBoard);
  const [phase, setPhase] = useState<Phase>('player');
  const [status, setStatus] = useState('Your turn — fire at the Enemy Board!');
  const [tone, setTone] = useState<Tone>('neutral');
  const [log, setLog] = useState<string[]>([]);

  // Refs mirror the latest boards so event/timer callbacks can read current
  // state without stale closures, keeping side effects out of state updaters.
  const playerBoardRef = useRef(playerBoard);
  const enemyBoardRef = useRef(enemyBoard);
  playerBoardRef.current = playerBoard;
  enemyBoardRef.current = enemyBoard;

  // The AI opponent persists across renders; recreated on New Game.
  const aiRef = useRef(new BattleshipAI());
  // Track the pending computer-turn timer so we can clear it on reset/unmount.
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addLog = useCallback((entry: string) => {
    setLog((prev) => [entry, ...prev].slice(0, MAX_LOG));
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const newGame = useCallback(() => {
    clearTimer();
    aiRef.current = new BattleshipAI();
    setPlayerBoard(freshBoard());
    setEnemyBoard(freshBoard());
    setPhase('player');
    setStatus('Your turn — fire at the Enemy Board!');
    setTone('neutral');
    setLog([]);
  }, [clearTimer]);

  // The computer's turn: attack the player's board, then hand control back.
  const computerTurn = useCallback(() => {
    const next = cloneBoard(playerBoardRef.current);
    const target = aiRef.current.nextTarget();
    const result = receiveAttack(next, target);
    aiRef.current.registerResult(target, result.hit, result.sunkShip !== null);
    setPlayerBoard(next);

    const where = cellLabel(target);
    if (result.sunkShip) {
      addLog(`Computer fired at ${where} — Sunk your ${result.sunkShip.type}!`);
    } else {
      addLog(`Computer fired at ${where} — ${result.hit ? 'Hit!' : 'Miss!'}`);
    }

    if (areAllShipsSunk(next)) {
      setPhase('over');
      setStatus('Computer won! 💥');
      setTone('lose');
    } else {
      setPhase('player');
      setStatus(result.hit ? 'Computer hit you! Your turn.' : 'Your turn.');
      setTone(result.hit ? 'hit' : 'neutral');
    }
  }, [addLog]);

  const handleEnemyCellClick = useCallback(
    (coord: Coord) => {
      if (phase !== 'player') return;

      const board = enemyBoardRef.current;
      const state = board.grid[coord.row][coord.col];
      // Guard: ignore clicks on already-attacked cells.
      if (state === 'hit' || state === 'miss' || state === 'sunk') return;

      const next = cloneBoard(board);
      const result = receiveAttack(next, coord);
      setEnemyBoard(next);

      const where = cellLabel(coord);
      if (result.sunkShip) {
        addLog(`You fired at ${where} — Sunk their ${result.sunkShip.type}!`);
      } else {
        addLog(`You fired at ${where} — ${result.hit ? 'Hit!' : 'Miss!'}`);
      }

      if (areAllShipsSunk(next)) {
        setPhase('over');
        setStatus('You won! 🎉');
        setTone('win');
      } else {
        setStatus(result.hit ? 'Hit!' : 'Miss!');
        setTone(result.hit ? 'hit' : 'miss');
        // Hand the turn to the computer after a short, visible delay.
        setPhase('computer');
      }
    },
    [phase, addLog],
  );

  // When it becomes the computer's turn, show a message then attack.
  useEffect(() => {
    if (phase !== 'computer') return;
    setStatus('Computer is attacking…');
    setTone('neutral');
    clearTimer();
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      computerTurn();
    }, COMPUTER_DELAY_MS);
  }, [phase, computerTurn, clearTimer]);

  const boardsLocked = phase !== 'player';

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">AI Battleship</h1>
        <button type="button" className="btn" onClick={newGame}>
          New Game
        </button>
      </header>

      <StatusMessage message={status} tone={tone} />

      <main className="boards">
        <Board
          title="Player Board"
          board={playerBoard}
          hideShips={false}
          disabled
        />
        <Board
          title="Enemy Board"
          board={enemyBoard}
          hideShips
          disabled={boardsLocked}
          onCellClick={handleEnemyCellClick}
        />
      </main>

      <GameLog entries={log} />

      <footer className="app__footer">
        <p>
          Click a cell on the <strong>Enemy Board</strong> to fire. Sink the
          whole enemy fleet before the computer sinks yours.
        </p>
      </footer>
    </div>
  );
}
