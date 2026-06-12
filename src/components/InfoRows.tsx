import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

export function InfoRow({label, value}: {label: string; value: string}): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text numberOfLines={2} style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.045)',
  },
  label: {
    flex: 1,
    color: colors.muted,
    fontSize: 13,
  },
  value: {
    flex: 1,
    textAlign: 'right',
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
});
