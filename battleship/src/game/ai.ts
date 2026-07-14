import { BOARD_SIZE, type Coord } from './types';
import { inBounds } from './logic';

/**
 * A simple, explainable "hunt & target" AI.
 *
 * The AI operates in two modes:
 * - HUNT: with no leads, it fires at a random cell it has not attacked yet.
 * - TARGET: after a hit, the orthogonally adjacent in-bounds cells are pushed
 *   onto a target queue. While that queue is non-empty the AI drains it,
 *   focusing fire around the wounded ship until it is sunk, after which the
 *   queue empties and it falls back to hunting.
 *
 * The AI never repeats a shot: every chosen cell is recorded in `attacked`, and
 * queued targets are filtered against it.
 */
export class BattleshipAI {
  /** Cells already fired upon, stored as "row,col" strings. */
  private readonly attacked = new Set<string>();
  /** Pending cells to focus fire on after a hit (the "target" queue). */
  private readonly targetQueue: Coord[] = [];

  private static key(coord: Coord): string {
    return `${coord.row},${coord.col}`;
  }

  private hasAttacked(coord: Coord): boolean {
    return this.attacked.has(BattleshipAI.key(coord));
  }

  /** Chooses the next cell to attack (TARGET mode first, else HUNT mode). */
  nextTarget(): Coord {
    // TARGET mode: drain the queue, skipping any already-attacked cells.
    while (this.targetQueue.length > 0) {
      const candidate = this.targetQueue.shift()!;
      if (!this.hasAttacked(candidate)) {
        return candidate;
      }
    }
    // HUNT mode: pick a random cell that has not been attacked yet.
    return this.randomUnattacked();
  }

  private randomUnattacked(): Coord {
    const available: Coord[] = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const coord = { row, col };
        if (!this.hasAttacked(coord)) available.push(coord);
      }
    }
    // Caller should stop the game before the board is fully exhausted, but guard
    // against an empty pool just in case.
    if (available.length === 0) return { row: 0, col: 0 };
    return available[Math.floor(Math.random() * available.length)];
  }

  /**
   * Records the outcome of the AI's most recent shot so it can update its state.
   * On a hit (that did not sink the ship) the neighbours are enqueued for
   * focused fire; when a ship is sunk the queue is cleared to resume hunting.
   */
  registerResult(coord: Coord, hit: boolean, sunk: boolean): void {
    this.attacked.add(BattleshipAI.key(coord));

    if (hit && !sunk) {
      for (const neighbour of this.neighbours(coord)) {
        if (!this.hasAttacked(neighbour)) {
          this.targetQueue.push(neighbour);
        }
      }
    }

    if (sunk) {
      // The ship is gone; abandon any leftover leads and hunt afresh.
      this.targetQueue.length = 0;
    }
  }

  private neighbours(coord: Coord): Coord[] {
    const deltas = [
      { row: -1, col: 0 },
      { row: 1, col: 0 },
      { row: 0, col: -1 },
      { row: 0, col: 1 },
    ];
    return deltas
      .map((d) => ({ row: coord.row + d.row, col: coord.col + d.col }))
      .filter((c) => inBounds(c));
  }
}
