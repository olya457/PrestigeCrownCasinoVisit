import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {colors} from '../theme';

type ChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function Chip({label, active = false, onPress}: ChipProps): React.JSX.Element {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [styles.chip, active && styles.active, pressed && styles.pressed]}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.text, active && styles.activeText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 34,
    borderRadius: 17,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.panelSoft,
    borderWidth: 1,
    borderColor: colors.line,
    marginRight: 8,
  },
  active: {
    borderColor: colors.gold,
    backgroundColor: 'rgba(227, 189, 77, 0.12)',
  },
  pressed: {
    opacity: 0.78,
  },
  text: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  activeText: {
    color: colors.gold,
  },
});
