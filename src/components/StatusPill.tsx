import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {colors} from '../theme';

type StatusPillProps = {
  label: string;
  tone?: 'gold' | 'red' | 'blue' | 'orange';
};

export function StatusPill({label, tone = 'gold'}: StatusPillProps): React.JSX.Element {
  return (
    <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.pill, styles[tone]]}>
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  pill: {
    overflow: 'hidden',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  gold: {
    color: colors.gold,
    backgroundColor: 'rgba(227,189,77,0.13)',
  },
  red: {
    color: colors.danger,
    backgroundColor: 'rgba(216,95,95,0.16)',
  },
  blue: {
    color: colors.blue,
    backgroundColor: 'rgba(94,155,232,0.18)',
  },
  orange: {
    color: colors.orange,
    backgroundColor: 'rgba(216,138,55,0.18)',
  },
});
