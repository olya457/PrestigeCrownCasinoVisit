import React from 'react';
import {StyleSheet, View} from 'react-native';

const pattern = [
  '1111111001011111111',
  '1000001001110000001',
  '1011101010011011101',
  '1011101001101011101',
  '1011101011011011101',
  '1000001010101000001',
  '1111111010101111111',
  '0000000011010000000',
  '1010111110101110101',
  '0111010011110011010',
  '1110011100101110111',
  '0011100111010100010',
  '1010111011110111101',
  '0000000010011100100',
  '1111111011101010111',
  '1000001010010010100',
  '1011101011111011111',
  '1011101001010010010',
  '1111111010111110101',
];

export function QrCode(): React.JSX.Element {
  return (
    <View style={styles.wrap}>
      {pattern.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.split('').map((cell, cellIndex) => (
            <View key={`${rowIndex}-${cellIndex}`} style={[styles.cell, cell === '1' && styles.dark]} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 184,
    height: 184,
    borderRadius: 10,
    backgroundColor: '#f6ecd8',
    padding: 12,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    aspectRatio: 1,
  },
  dark: {
    backgroundColor: '#141414',
  },
});
