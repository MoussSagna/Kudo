import type { GameState } from './state';

/**
 * The state to go back to when the player undoes the last move, or null when it cannot be undone.
 * `previous` is the state before that move, null when there is none or when it was already undone.
 * Only a free game that is still going can be undone: the daily challenge is the same for
 * everyone, with a single attempt, and a finished game has already been counted.
 */
export function undoTarget(previous: GameState | null, current: GameState): GameState | null {
  return current.mode === 'free' && !current.isOver ? previous : null;
}
