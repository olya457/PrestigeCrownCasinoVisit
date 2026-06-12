import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme';

type CounterProps = {
  value: number;
  onChange: (value: number) => void;
};

export function Counter({value, onChange}: CounterProps): React.JSX.Element {
  return (
    <View style={styles.counter}>
      <Pressable onPress={() => onChange(Math.max(0, value - 1))} style={styles.control}>
        <Text style={styles.controlText}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable onPress={() => onChange(value + 1)} style={[styles.control, styles.plus]}>
        <Text style={[styles.controlText, styles.plusText]}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  counter: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  control: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.panelSoft,
  },
  plus: {
    backgroundColor: colors.gold,
  },
  controlText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 20,
  },
  plusText: {
    color: '#161103',
  },
  value: {
    minWidth: 18,
    textAlign: 'center',
    color: colors.text,
    fontSize: 14,
    fontWeight: '900',
  },
});
