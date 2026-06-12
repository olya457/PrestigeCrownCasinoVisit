import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {colors} from '../theme';

export function Card({
  children,
  style,
  highlight = false,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  highlight?: boolean;
}): React.JSX.Element {
  return <View style={[styles.card, highlight && styles.highlight, style]}>{children}</View>;
}

export function Divider(): React.JSX.Element {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  highlight: {
    backgroundColor: colors.panelDeep,
    borderColor: 'rgba(227, 189, 77, 0.28)',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
});
