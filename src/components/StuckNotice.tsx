import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { FONTS, TEXT_SCALE, UI } from '../theme';

/** Leaves time to see the last move before the notice covers the tray. */
const APPEAR_DELAY_MS = 450;
const APPEAR_MS = 200;
const PILL_HEIGHT = 44;

interface StuckNoticeProps {
  /** Number of swaps left in this game. */
  rerollsLeft: number;
  onReroll: () => void;
}

/** Covers the tray when none of its pieces fits: the game goes on by swapping them. */
export function StuckNotice({ rerollsLeft, onReroll }: StuckNoticeProps) {
  return (
    <Animated.View
      entering={FadeIn.delay(APPEAR_DELAY_MS).duration(APPEAR_MS).reduceMotion(ReduceMotion.Never)}
      style={styles.notice}
    >
      <Text maxFontSizeMultiplier={TEXT_SCALE.title} style={styles.message}>
        Plus aucune pièce ne rentre
      </Text>
      <Pressable accessibilityRole="button" onPress={onReroll}>
        <View style={styles.pill}>
          <Text maxFontSizeMultiplier={TEXT_SCALE.title} style={styles.label}>
            Changer les pièces ({rerollsLeft})
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  notice: {
    ...StyleSheet.absoluteFill,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    // The tray color, nearly opaque: the pieces that do not fit stay visible behind.
    backgroundColor: `${UI.tray}E6`,
  },
  message: {
    color: UI.text,
    fontFamily: FONTS.bodyBold,
    fontSize: 15.5,
  },
  pill: {
    height: PILL_HEIGHT,
    paddingHorizontal: 22,
    borderRadius: PILL_HEIGHT / 2,
    justifyContent: 'center',
    backgroundColor: UI.accent,
  },
  label: {
    color: UI.background,
    fontFamily: FONTS.title,
    fontSize: 17,
  },
});
