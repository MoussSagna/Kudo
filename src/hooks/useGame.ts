import { useRef, useState } from 'react';

import { isStuck, playMove, type MoveResult } from '../game/moves';
import { rerollsLeft, rerollTray } from '../game/reroll';
import type { GameState } from '../game/state';
import { undoTarget } from '../game/undo';

/** The last move played, for the interface to animate it. */
export interface MoveEvent extends MoveResult {
  /** Changes with every move. */
  id: number;
  /** Where the piece was released: its top-left corner, in points from the first grid cell. */
  from: { left: number; top: number };
}

/** Holds the game state. Every rule goes through `playMove`. */
export function useGame(createInitialGame: () => GameState) {
  const [game, setGame] = useState(createInitialGame);
  const [lastMove, setLastMove] = useState<MoveEvent | null>(null);
  const moveCount = useRef(0);
  /**
   * The state after the last move, known at once. Two pieces can be released before the screen is
   * drawn again: each move must start from the previous one, not from the state of the last render.
   */
  const latestGame = useRef(game);
  /** The state before the last move, null when there is no move to undo. */
  const [previousGame, setPreviousGame] = useState<GameState | null>(null);
  const latestPrevious = useRef(previousGame);

  /** Number of tray swaps already made in this game. */
  const [rerollsUsed, setRerollsUsed] = useState(0);
  const latestRerollsUsed = useRef(rerollsUsed);

  const remember = (previous: GameState | null) => {
    latestPrevious.current = previous;
    setPreviousGame(previous);
  };

  /**
   * Plays the piece of a tray slot with its top-left corner at (col, row). Returns what the move
   * changed, or null when the move is invalid.
   */
  const place = (
    trayIndex: number,
    col: number,
    row: number,
    from: { left: number; top: number },
  ): MoveResult | null => {
    const canReroll = rerollsLeft(latestGame.current, latestRerollsUsed.current) > 0;
    const result = playMove(latestGame.current, trayIndex, col, row, canReroll);
    if (!result) {
      return null;
    }
    remember(latestGame.current);
    latestGame.current = result.next;
    moveCount.current += 1;
    setGame(result.next);
    setLastMove({ ...result, id: moveCount.current, from });
    return result;
  };

  /** Takes back the last move, once. Returns false when it cannot be undone. */
  const undo = (): boolean => {
    const target = undoTarget(latestPrevious.current, latestGame.current);
    if (!target) {
      return false;
    }
    remember(null);
    latestGame.current = target;
    setGame(target);
    // The grid then draws every block itself, without the animations of the undone move.
    setLastMove(null);
    return true;
  };

  /**
   * Swaps the tray for three new pieces. Returns false when it is not allowed. The move before a
   * swap can no longer be undone: the player would otherwise see the next pieces for free.
   */
  const reroll = (): boolean => {
    const next = rerollTray(latestGame.current, latestRerollsUsed.current);
    if (!next) {
      return false;
    }
    remember(null);
    latestRerollsUsed.current += 1;
    setRerollsUsed(latestRerollsUsed.current);
    latestGame.current = next;
    setGame(next);
    return true;
  };

  const remainingRerolls = rerollsLeft(game, rerollsUsed);

  return {
    game,
    lastMove,
    place,
    undo,
    canUndo: undoTarget(previousGame, game) !== null,
    reroll,
    rerollsLeft: remainingRerolls,
    isStuck: isStuck(game),
    canReroll: !game.isOver && remainingRerolls > 0,
  };
}
