import { applyMove } from '../moves';
import { gridFrom, pieceById } from '../notation';
import { createGame, drawTray, type GameState } from '../state';
import { undoTarget } from '../undo';

const dot = pieceById('dot');
const h3 = pieceById('h3');
const sq2 = pieceById('sq2');

const ONE_CELL_FROM_CLEAR = gridFrom([
  'rrrrrrr.',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
]);

function gameWith(overrides: Partial<GameState>): GameState {
  return { ...createGame(7), ...overrides };
}

describe('undoTarget', () => {
  it('gives back the grid, tray, score, streak and statistics from before a clear', () => {
    const before = gameWith({
      grid: ONE_CELL_FROM_CLEAR,
      tray: [dot, h3, sq2],
      score: 50,
      streak: 2,
      stats: { piecesPlaced: 9, linesCleared: 1, bestStreak: 1 },
    });
    const snapshot = structuredClone(before);
    const after = applyMove(before, 0, 7, 0);

    expect(after.score).toBe(50 + 1 + 20);
    expect(undoTarget(before, after)).toEqual(snapshot);
  });

  it('goes back to the previous tray, and the same next tray comes again', () => {
    const before = gameWith({ tray: [null, null, dot] });
    const after = applyMove(before, 2, 0, 0);
    expect(after.draws).toBe(2);

    const undone = undoTarget(before, after);
    expect(undone?.tray).toEqual([null, null, dot]);
    expect(undone?.draws).toBe(1);
    expect(undone && applyMove(undone, 2, 5, 5).tray).toEqual(drawTray(7, 1));
  });

  it('has nothing to undo before the first move', () => {
    expect(undoTarget(null, createGame(7))).toBeNull();
  });

  it('is not allowed in the daily challenge', () => {
    const before = createGame(7, 'daily');
    expect(undoTarget(before, applyMove(before, 0, 0, 0))).toBeNull();
  });

  it('is not allowed once the game is over', () => {
    const before = gameWith({ tray: [dot, null, null] });
    expect(undoTarget(before, { ...before, isOver: true })).toBeNull();
  });
});
