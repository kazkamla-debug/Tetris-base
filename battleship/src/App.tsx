import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { Board } from './components/Board';
import { GameLog } from './components/GameLog';
import { StatusMessage } from './components/StatusMessage';
import { HowToPlay } from './components/HowToPlay';
import { Legend } from './components/Legend';
import { FleetStatus } from './components/FleetStatus';
import { BattleshipAI } from './game/ai';
import {
  areAllShipsSunk,
  createEmptyBoard,
  placeShipsRandomly,
  receiveAttack,
} from './game/logic';
import { cellLabel, shipNameJa } from './game/format';
import type { Board as BoardModel, Coord } from './game/types';

type Phase = 'player' | 'computer' | 'over';
type Tone = 'neutral' | 'hit' | 'miss' | 'win' | 'lose';

const COMPUTER_DELAY_MS = 800;
const MAX_LOG = 12;

const START_STATUS = 'あなたのばん！みぎの「てきのうみ」をクリックしてね 👉';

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
  const [status, setStatus] = useState(START_STATUS);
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
    setStatus(START_STATUS);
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
      addLog(`🤖 コンピューター → ${where}：あなたの${shipNameJa(result.sunkShip.type)}をしずめた！💥`);
    } else {
      addLog(`🤖 コンピューター → ${where}：${result.hit ? 'あたり！🔥' : 'はずれ 💧'}`);
    }

    if (areAllShipsSunk(next)) {
      setPhase('over');
      setStatus('まけちゃった… 💥 コンピューターのかち');
      setTone('lose');
    } else {
      setPhase('player');
      setStatus(result.hit ? 'あてられた！つぎはあなたのばん 👉' : 'あなたのばん！こうげきしてね 👉');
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
        addLog(`🫵 あなた → ${where}：てきの${shipNameJa(result.sunkShip.type)}をしずめた！💥`);
      } else {
        addLog(`🫵 あなた → ${where}：${result.hit ? 'あたり！🔥' : 'はずれ 💧'}`);
      }

      if (areAllShipsSunk(next)) {
        setPhase('over');
        setStatus('かった！🎉 てきのふねをぜんぶしずめたよ！');
        setTone('win');
      } else {
        setStatus(result.hit ? 'あたり！🔥' : 'はずれ… 💧');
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
    setStatus('コンピューターがこうげきちゅう… 🤖');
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
        <div className="app__brand">
          <h1 className="app__title">バトルシップ</h1>
          <p className="app__tagline">コンピューターとたいせん！</p>
        </div>
        <button type="button" className="btn" onClick={newGame}>
          🔄 さいしょから
        </button>
      </header>

      <HowToPlay />

      <StatusMessage message={status} tone={tone} />

      <main className="boards">
        <Board
          title="🚢 あなたのかいぐん"
          subtitle="コンピューターがここをこうげきしてくるよ"
          board={playerBoard}
          hideShips={false}
          disabled
        />
        <Board
          title="🎯 てきのうみ"
          subtitle={
            boardsLocked ? 'まってね…' : '👇 ここのマスをクリックしてこうげき！'
          }
          board={enemyBoard}
          hideShips
          disabled={boardsLocked}
          active={!boardsLocked}
          onCellClick={handleEnemyCellClick}
        />
      </main>

      <section className="fleets" aria-label="ふねののこり">
        <FleetStatus label="🎯 てきのふね" ships={enemyBoard.ships} />
        <FleetStatus label="🚢 あなたのふね" ships={playerBoard.ships} />
      </section>

      <Legend />

      <GameLog entries={log} />
    </div>
  );
}
