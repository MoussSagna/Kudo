import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FONTS, TEXT_SCALE, UI } from '../theme';

const BUTTON_SIZE = 44;
const DISABLED_OPACITY = 0.4;
const STROKE = 2.5;
const ICON_WIDTH = 20;
const ICON_HEIGHT = 16;
const HEAD_SIZE = 7;
/** Distance from the middle of each arrow to the top or the bottom of the icon. */
const SHAFT_INSET = 4;
const BADGE_SIZE = 18;

interface RerollButtonProps {
  /** Number of swaps left in this game. */
  left: number;
  /** False when the pieces cannot be swapped. */
  enabled: boolean;
  onPress: () => void;
}

/** The round button swapping the pieces: two opposite arrows drawn with views, and what is left. */
export function RerollButton({ left, enabled, onPress }: RerollButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Changer les pièces"
      accessibilityValue={{ text: left > 1 ? `${left} restants` : `${left} restant` }}
      disabled={!enabled}
      onPress={onPress}
      style={styles.button}
    >
      <View style={[styles.icon, !enabled && styles.disabled]}>
        <View style={[styles.shaft, styles.topShaft]} />
        <View style={[styles.head, styles.rightHead]} />
        <View style={[styles.shaft, styles.bottomShaft]} />
        <View style={[styles.head, styles.leftHead]} />
      </View>
      <View style={[styles.badge, !enabled && styles.disabledBadge]}>
        <Text maxFontSizeMultiplier={TEXT_SCALE.fixed} style={styles.count}>
          {left}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.cell,
  },
  icon: {
    width: ICON_WIDTH,
    height: ICON_HEIGHT,
  },
  disabled: {
    opacity: DISABLED_OPACITY,
  },
  shaft: {
    position: 'absolute',
    left: 1,
    right: 1,
    height: STROKE,
    borderRadius: STROKE / 2,
    backgroundColor: UI.text,
  },
  topShaft: {
    top: SHAFT_INSET - STROKE / 2,
  },
  bottomShaft: {
    bottom: SHAFT_INSET - STROKE / 2,
  },
  head: {
    position: 'absolute',
    width: HEAD_SIZE,
    height: HEAD_SIZE,
    borderColor: UI.text,
    borderTopWidth: STROKE,
  },
  rightHead: {
    right: 1.5,
    top: SHAFT_INSET - HEAD_SIZE / 2,
    borderRightWidth: STROKE,
    transform: [{ rotate: '45deg' }],
  },
  leftHead: {
    left: 1.5,
    bottom: SHAFT_INSET - HEAD_SIZE / 2,
    borderLeftWidth: STROKE,
    transform: [{ rotate: '-45deg' }],
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: UI.accent,
  },
  disabledBadge: {
    backgroundColor: UI.textMuted,
  },
  count: {
    color: UI.background,
    fontFamily: FONTS.bodyBold,
    fontSize: 12,
    lineHeight: 16,
  },
});
