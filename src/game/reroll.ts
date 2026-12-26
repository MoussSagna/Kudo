import { hasAnyMove } from './moves';
import { drawTray, type GameState } from './state';

/** How many times the player can swap the tray during one free game. */
export const REROLLS_PER_GAME = 3;

/** How many swaps are left: none in the daily challenge, where everyone gets the same pieces. */
export function rerollsLeft(state: GameState, used: number): number {
  return state.mode === 'free' ? Math.max(REROLLS_PER_GAME - used, 0) : 0;
}

/**
 * The state after swapping the whole tray, already played slots included, for three new pieces, or
 * null when it is not allowed. `used` is the number of swaps already made in this game. Trays that
 * fit nowhere are skipped, so that a swap never ends the game: one is always found, since
 * full lines are cleared, there is always an empty cell for the one-block piece.
 */
export function rerollTray(state: GameState, used: number): GameState | null {
  if (state.isOver || rerollsLeft(state, used) === 0) {
    return null;
  }
  let draws = state.draws;
  let tray;
  do {
    tray = drawTray(state.seed, draws);
    draws += 1;
  } while (!hasAnyMove(state.grid, tray));
  return { ...state, tray, draws };
}
