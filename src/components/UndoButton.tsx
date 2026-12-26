import { Pressable, StyleSheet, View } from 'react-native';

import { UI } from '../theme';

const BUTTON_SIZE = 44;
const DISABLED_OPACITY = 0.4;
const STROKE = 2.5;
const ICON_WIDTH = 17;
const ICON_HEIGHT = 15;
const HEAD_SIZE = 7;
/** Height of the top line of the arrow, at the middle of its head. */
const SHAFT_TOP = 4;

interface UndoButtonProps {
  /** False when there is no move to undo. */
  enabled: boolean;
  onPress: () => void;
}

/** The round button undoing the last move: an arrow turning back to the left, drawn with views. */
export function UndoButton({ enabled, onPress }: UndoButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Annuler le dernier coup"
      disabled={!enabled}
      onPress={onPress}
      style={styles.button}
    >
      <View style={[styles.icon, !enabled && styles.disabled]}>
        <View style={styles.shaft} />
        <View style={styles.head} />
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
    left: 2,
    right: 0,
    top: SHAFT_TOP - STROKE / 2,
    bottom: 0,
    borderColor: UI.text,
    borderTopWidth: STROKE,
    borderRightWidth: STROKE,
    borderBottomWidth: STROKE,
    borderTopRightRadius: ICON_HEIGHT / 2,
    borderBottomRightRadius: ICON_HEIGHT / 2,
  },
  head: {
    position: 'absolute',
    left: 1.5,
    top: SHAFT_TOP - HEAD_SIZE / 2,
    width: HEAD_SIZE,
    height: HEAD_SIZE,
    borderColor: UI.text,
    borderTopWidth: STROKE,
    borderLeftWidth: STROKE,
    transform: [{ rotate: '-45deg' }],
  },
});
