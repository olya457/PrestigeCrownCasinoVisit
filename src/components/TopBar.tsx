import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

type TopBarProps = {
  title: string;
  onBack: () => void;
  close?: boolean;
};

export function TopBar({title, onBack, close = false}: TopBarProps): React.JSX.Element {
  return (
    <View style={styles.bar}>
      <Pressable onPress={onBack} style={({pressed}) => [styles.back, pressed && styles.pressed]}>
        <Text style={styles.backText}>{close ? '× Close' : '‹ Back'}</Text>
      </Pressable>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.title}>{title}</Text>
      <View style={styles.side} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  back: {
    width: 94,
    justifyContent: 'center',
  },
  side: {
    width: 94,
  },
  pressed: {
    opacity: 0.72,
  },
  backText: {
    color: colors.gold,
    fontSize: 16,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '800',
    fontSize: 16,
  },
});
