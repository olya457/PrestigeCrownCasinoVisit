import React from 'react';
import {StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle} from 'react-native';
import {colors, fonts} from '../theme';

type TextProps = {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
};

export function Display({children, style, numberOfLines}: TextProps): React.JSX.Element {
  return (
    <Text numberOfLines={numberOfLines} adjustsFontSizeToFit style={[styles.display, style]}>
      {children}
    </Text>
  );
}

export function Body({children, style, numberOfLines}: TextProps): React.JSX.Element {
  return (
    <Text numberOfLines={numberOfLines} style={[styles.body, style]}>
      {children}
    </Text>
  );
}

export function Label({children, style, numberOfLines}: TextProps): React.JSX.Element {
  return (
    <Text numberOfLines={numberOfLines} adjustsFontSizeToFit style={[styles.label, style]}>
      {children}
    </Text>
  );
}

export function SectionTitle({
  title,
  action,
  onAction,
  style,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}): React.JSX.Element {
  return (
    <View style={[styles.sectionTitle, style]}>
      <Display style={styles.sectionHeading}>{title}</Display>
      {action ? <Text onPress={onAction} style={styles.action}>{action}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  display: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 34,
    letterSpacing: 0,
  },
  body: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    letterSpacing: 0,
  },
  label: {
    color: colors.gold,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  sectionHeading: {
    flex: 1,
    fontSize: 18,
    lineHeight: 24,
  },
  action: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
  },
});
