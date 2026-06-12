import React from 'react';
import {Pressable, StyleSheet, Text, ViewStyle} from 'react-native';
import {colors} from '../theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'gold' | 'outline' | 'soft' | 'text';
  style?: ViewStyle;
};

export function Button({title, onPress, variant = 'gold', style}: ButtonProps): React.JSX.Element {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        style,
      ]}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.label, styles[`${variant}Label`]]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  gold: {
    backgroundColor: colors.gold,
  },
  outline: {
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: 'transparent',
  },
  soft: {
    backgroundColor: colors.panelSoft,
  },
  text: {
    minHeight: 32,
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: 0.78,
    transform: [{scale: 0.99}],
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
  },
  goldLabel: {
    color: '#171204',
  },
  outlineLabel: {
    color: colors.gold,
  },
  softLabel: {
    color: colors.text,
  },
  textLabel: {
    color: colors.gold,
  },
});
