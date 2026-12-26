import { applyMove, hasAnyMove, isStuck, playMove } from '../moves';
import { pieceById } from '../notation';
import { REROLLS_PER_GAME, rerollsLeft, rerollTray } from '../reroll';
import { NEAR_END_GAME } from '../sampleGame';
import { createGame, drawTray } from '../state';

describe('rerollTray', () => {
  it('gives the next three pieces and changes nothing else', () => {
    const before = applyMove(createGame(7), 0, 0, 0);
    const snapshot = structuredClone(before);

    expect(rerollTray(before, 0)).toEqual({ ...before, tray: drawTray(7, 1), draws: 2 });
    expect(before).toEqual(snapshot);
  });

  it('refills the slots already played', () => {
    const before = { ...createGame(7), tray: [null, null, pieceById('dot')] };
    expect(rerollTray(before, 0)?.tray.every((piece) => piece !== null)).toBe(true);
  });

  it('never gives a tray that fits nowhere', () => {
    let skipped = 0;
    for (let seed = 0; seed < 50; seed++) {
      const after = rerollTray({ ...NEAR_END_GAME, seed }, 0);
      expect(after && hasAnyMove(after.grid, after.tray)).toBe(true);
      skipped += after && after.draws > NEAR_END_GAME.draws + 1 ? 1 : 0;
    }
    expect(skipped).toBeGreaterThan(0);
  });

  it('is refused once every swap is used', () => {
    expect(rerollTray(createGame(7), REROLLS_PER_GAME - 1)).not.toBeNull();
    expect(rerollTray(createGame(7), REROLLS_PER_GAME)).toBeNull();
  });

  it('is refused in the daily challenge and once the game is over', () => {
    expect(rerollTray(createGame(7, 'daily'), 0)).toBeNull();
    expect(rerollTray({ ...createGame(7), isOver: true }, 0)).toBeNull();
  });
});

describe('a game where no piece fits any more', () => {
  it('goes on while a swap is left, and the swap gives a piece that fits', () => {
    const stuck = playMove(NEAR_END_GAME, 0, 0, 0, true)!.next;
    expect(stuck.isOver).toBe(false);
    expect(isStuck(stuck)).toBe(true);

    const after = rerollTray(stuck, REROLLS_PER_GAME - 1)!;
    expect(isStuck(after)).toBe(false);
    expect(after.score).toBe(stuck.score);
  });

  it('is over when no swap is left', () => {
    const over = playMove(NEAR_END_GAME, 0, 0, 0, false)!.next;
    expect(over.isOver).toBe(true);
    expect(isStuck(over)).toBe(false);
  });
});

describe('rerollsLeft', () => {
  it('counts down to zero in a free game, and is always zero in the daily challenge', () => {
    expect(rerollsLeft(createGame(7), 0)).toBe(REROLLS_PER_GAME);
    expect(rerollsLeft(createGame(7), 1)).toBe(REROLLS_PER_GAME - 1);
    expect(rerollsLeft(createGame(7), REROLLS_PER_GAME)).toBe(0);
    expect(rerollsLeft(createGame(7, 'daily'), 0)).toBe(0);
  });
});
