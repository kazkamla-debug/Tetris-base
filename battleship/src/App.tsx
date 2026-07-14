import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { Board } from './components/Board';
import { coordLabel } from './game/format';
import { GameLog } from './components/GameLog';
import { StatusMessage } from './components/StatusMessage';
import {
  chooseAttack,
  createAiState,
  registerResult,
  type AiState,
} from './game/ai';
import {
  areAllShipsSunk,
  createEmptyBoard,
  placeShipsRandomly,
  receiveAttack,
} from './game/logic';
import type { Board as BoardModel, Coord } from './game/types';

type Phase = 'player' | 'computer' | 'over';
type Tone = 'neutral' | 'hit' | 'miss' | 'win' | 'lose' | 'thinking';

interface Status {
  message: string;
  tone: Tone;
}

const COMPUTER_DELAY_MS = 900;
const MAX_LOG_ENTRIES = 12;

function freshBoard(): BoardModel {
  return placeShipsRandomly(createEmptyBoard());
}

export default function App() {
  // Refs hold the authoritative game models; state holds render-friendly copies.
  // Keeping mutation out of React's state updaters means StrictMode's double
  // invocation can't accidentally run an AI move (or log) twice.
  const playerBoardRef = useRef<BoardModel>(freshBoard());
  const enemyBoardRef = useRef<BoardModel>(freshBoard());
  const aiRef = useRef<AiState>(createAiState());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playerBoard, setPlayerBoard] = useState<BoardModel>(
    () => playerBoardRef.current,
  );
  const [enemyBoard, setEnemyBoard] = useState<BoardModel>(
    () => enemyBoardRef.current,
  );
  const [phase, setPhase] = useState<Phase>('player');
  const [status, setStatus] = useState<Status>({
    message: 'Your turn',
    tone: 'neutral',
  });
  const [log, setLog] = useState<string[]>([]);

  const addLog = useCallback((entry: string) => {
    setLog((prev) => [entry, ...prev].slice(0, MAX_LOG_ENTRIES));
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const newGame = useCallback(() => {
    clearTimer();
    playerBoardRef.current = freshBoard();
    enemyBoardRef.current = freshBoard();
    aiRef.current = createAiState();
    setPlayerBoard(playerBoardRef.current);
    setEnemyBoard(enemyBoardRef.current);
    setPhase('player');
    setStatus({ message: 'Your turn', tone: 'neutral' });
    setLog([]);
  }, [clearTimer]);

  // Clean up any pending timer if the component unmounts.
  useEffect(() => clearTimer, [clearTimer]);

  // The computer's turn: pick a target on the player's board, resolve it, then
  // hand the turn back (or end the game).
  const runComputerTurn = useCallback(() => {
    timerRef.current = null;
    const board = structuredClone(playerBoardRef.current);
    const move = chooseAttack(aiRef.current);
    const result = receiveAttack(board, move);
    registerResult(aiRef.current, move, result.hit, result.sunkShip !== null);
    playerBoardRef.current = board;
    setPlayerBoard(board);

    const outcome = result.sunkShip
      ? `Sank your ${result.sunkShip.type}!`
      : result.hit
        ? 'Hit!'
        : 'Miss!';
    addLog(`Computer fired at ${coordLabel(move)} — ${outcome}`);

    if (areAllShipsSunk(board)) {
      setPhase('over');
      setStatus({ message: 'Computer won!', tone: 'lose' });
    } else {
      setPhase('player');
      setStatus({
        message: result.hit ? 'Hit!' : 'Miss!',
        tone: result.hit ? 'hit' : 'miss',
      });
    }
  }, [addLog]);

  // The player's turn: fire at the enemy board, then schedule the computer's
  // reply after a short delay so the UI can show a "thinking" state.
  const handleEnemyClick = useCallback(
    (coord: Coord) => {
      if (phase !== 'player') return;

      const board = structuredClone(enemyBoardRef.current);
      const result = receiveAttack(board, coord);
      // Ignore clicks on already-attacked cells so no turn is consumed.
      if (result.alreadyAttacked) return;
      enemyBoardRef.current = board;
      setEnemyBoard(board);

      const outcome = result.sunkShip
        ? `Sank the enemy ${result.sunkShip.type}!`
        : result.hit
          ? 'Hit!'
          : 'Miss!';
      addLog(`You fired at ${coordLabel(coord)} — ${outcome}`);

      if (areAllShipsSunk(board)) {
        setPhase('over');
        setStatus({ message: 'You won!', tone: 'win' });
        return;
      }

      setPhase('computer');
      setStatus({ message: 'Computer is attacking…', tone: 'thinking' });
      clearTimer();
      timerRef.current = setTimeout(runComputerTurn, COMPUTER_DELAY_MS);
    },
    [phase, addLog, clearTimer, runComputerTurn],
  );

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">AI Battleship</h1>
        <button type="button" className="app__new-game" onClick={newGame}>
          New Game
        </button>
      </header>

      <StatusMessage message={status.message} tone={status.tone} />

      <main className="app__boards">
        <Board
          title="Player Board"
          board={playerBoard}
          hideShips={false}
          interactive={false}
          onCellClick={() => {}}
        />
        <Board
          title="Enemy Board"
          board={enemyBoard}
          hideShips
          interactive={phase === 'player'}
          onCellClick={handleEnemyClick}
        />
      </main>

      <GameLog entries={log} />

      <footer className="app__footer">
        <Legend />
      </footer>
    </div>
  );
}

function Legend() {
  const items: { state: string; label: string }[] = [
    { state: 'ship', label: 'Ship' },
    { state: 'hit', label: 'Hit' },
    { state: 'miss', label: 'Miss' },
    { state: 'sunk', label: 'Sunk' },
    { state: 'unknown', label: 'Unknown' },
  ];
  return (
    <div className="legend" aria-label="Legend">
      {items.map((item) => (
        <span key={item.state} className="legend__item">
          <span className={`cell cell--${item.state} legend__swatch`} />
          {item.label}
        </span>
      ))}
    </div>
  );
}
