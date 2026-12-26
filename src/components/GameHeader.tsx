import { Pressable, StyleSheet, Text, View } from 'react-native';

import { capitalize, dateFromDailySeed, formatWeekdayAndDate } from '../game/dates';
import type { GameMode } from '../game/state';
import { FONTS, TEXT_SCALE, UI } from '../theme';
import { Chevron } from './Chevron';
import { RerollButton } from './RerollButton';
import { UndoButton } from './UndoButton';

const BUTTON_SIZE = 44;
const SIDE_MARGIN = 19;
const ACTION_GAP = 10;

interface GameHeaderProps {
  mode: GameMode;
  /** Seed of the game: for the daily challenge, it tells the day. */
  seed: number;
  onBack: () => void;
  canUndo: boolean;
  onUndo: () => void;
  /** Number of tray swaps left in this game. */
  rerollsLeft: number;
  canReroll: boolean;
  onReroll: () => void;
}

/**
 * The top of the game screen: the way back to the home screen, which game this is and, in a free
 * game only, the buttons swapping the pieces and undoing the last move.
 */
export function GameHeader({
  mode,
  seed,
  onBack,
  canUndo,
  onUndo,
  rerollsLeft,
  canReroll,
  onReroll,
}: GameHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retour à l'accueil"
        onPress={onBack}
        style={styles.back}
      >
        <Chevron direction="left" color={UI.text} />
      </Pressable>
      <View pointerEvents="none" style={[styles.title, mode === 'free' && styles.freeTitle]}>
        <Text maxFontSizeMultiplier={TEXT_SCALE.title} style={styles.mode}>
          {mode === 'daily' ? 'DÉFI DU JOUR' : 'PARTIE LIBRE'}
        </Text>
        {mode === 'daily' ? (
          <Text maxFontSizeMultiplier={TEXT_SCALE.title} style={styles.date}>
            {capitalize(formatWeekdayAndDate(dateFromDailySeed(seed)))}
          </Text>
        ) : null}
      </View>
      {mode === 'free' ? (
        <View style={styles.actions}>
          <RerollButton left={rerollsLeft} enabled={canReroll} onPress={onReroll} />
          <UndoButton enabled={canUndo} onPress={onUndo} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: BUTTON_SIZE,
    paddingHorizontal: SIDE_MARGIN,
    justifyContent: 'center',
  },
  back: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.cell,
  },
  actions: {
    position: 'absolute',
    right: SIDE_MARGIN,
    flexDirection: 'row',
    gap: ACTION_GAP,
  },
  title: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  /** Centered between the back button and the two actions, to clear them on a narrow screen. */
  freeTitle: {
    left: SIDE_MARGIN + BUTTON_SIZE,
    right: SIDE_MARGIN + 2 * BUTTON_SIZE + ACTION_GAP,
  },
  mode: {
    color: UI.accent,
    fontFamily: FONTS.bodyBold,
    fontSize: 13,
    letterSpacing: 1.1,
  },
  date: {
    marginTop: 2,
    color: UI.textSoft,
    fontFamily: FONTS.body,
    fontSize: 15.5,
  },
});
