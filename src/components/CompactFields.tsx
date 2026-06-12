import React, {useState} from 'react';
import {Modal, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {colors, shadow} from '../theme';

type CompactInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  label?: string;
  placeholder?: string;
  multiline?: boolean;
  mode?: 'text' | 'number';
};

type SelectFieldProps = {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
};

const textRows = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const numberRows = ['123', '456', '789', '0'];

export function CompactInput({
  value,
  onChangeText,
  label,
  placeholder = '',
  multiline = false,
  mode = 'text',
}: CompactInputProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const rows = mode === 'number' ? numberRows : textRows;

  function pressKey(key: string) {
    if (key === 'space') {
      onChangeText(`${value} `);
      return;
    }
    if (key === 'back') {
      onChangeText(value.slice(0, -1));
      return;
    }
    if (key === 'clear') {
      onChangeText('');
      return;
    }
    onChangeText(`${value}${mode === 'text' ? key : key}`);
  }

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={({pressed}) => [styles.field, multiline && styles.multiline, pressed && styles.pressed]}>
        <Text
          numberOfLines={multiline ? 3 : 1}
          style={[styles.fieldText, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
        <View style={[styles.keyboard, shadow]}>
          <View style={styles.keyboardTop}>
            <View style={styles.keyboardInfo}>
              {label ? <Text style={styles.keyboardLabel}>{label}</Text> : null}
              <Text numberOfLines={1} style={[styles.preview, !value && styles.placeholder]}>
                {value || placeholder}
              </Text>
            </View>
            <Pressable onPress={() => setOpen(false)} style={styles.doneButton}>
              <Text style={styles.doneText}>Done</Text>
            </Pressable>
          </View>
          {rows.map(row => (
            <View key={row} style={styles.keyRow}>
              {row.split('').map(key => (
                <Pressable key={key} onPress={() => pressKey(key)} style={styles.key}>
                  <Text style={styles.keyText}>{key}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          <View style={styles.keyRow}>
            {mode === 'text' ? (
              <Pressable onPress={() => pressKey('space')} style={[styles.key, styles.spaceKey]}>
                <Text style={styles.keyText}>Space</Text>
              </Pressable>
            ) : null}
            <Pressable onPress={() => pressKey('clear')} style={[styles.key, styles.actionKey]}>
              <Text style={styles.keyText}>Clear</Text>
            </Pressable>
            <Pressable onPress={() => pressKey('back')} style={[styles.key, styles.actionKey]}>
              <Text style={styles.keyText}>⌫</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

export function SelectField({
  value,
  options,
  onChange,
  placeholder = 'Select',
}: SelectFieldProps): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={({pressed}) => [styles.field, pressed && styles.pressed]}>
        <Text numberOfLines={1} style={[styles.fieldText, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Text style={styles.arrow}>⌄</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
        <View style={[styles.menu, shadow]}>
          <Text style={styles.menuTitle}>{placeholder}</Text>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.options}>
            {options.map(option => (
              <Pressable
                key={option}
                onPress={() => {
                  onChange(option);
                  setOpen(false);
                }}
                style={[styles.option, option === value && styles.optionActive]}>
                <Text style={[styles.optionText, option === value && styles.optionTextActive]}>{option}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 54,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.panelSoft,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  multiline: {
    minHeight: 72,
    alignItems: 'flex-start',
    paddingTop: 13,
    paddingBottom: 12,
  },
  pressed: {
    opacity: 0.78,
  },
  fieldText: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  placeholder: {
    color: colors.dim,
  },
  arrow: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: '900',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  keyboard: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 18,
    borderRadius: 16,
    backgroundColor: '#11121a',
    borderWidth: 1,
    borderColor: colors.line,
    padding: 10,
    gap: 8,
  },
  keyboardTop: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  keyboardInfo: {
    flex: 1,
    gap: 3,
  },
  keyboardLabel: {
    color: colors.gold,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  preview: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  doneButton: {
    height: 34,
    borderRadius: 8,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  doneText: {
    color: '#171204',
    fontWeight: '900',
    fontSize: 12,
  },
  keyRow: {
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
  },
  key: {
    minWidth: 29,
    height: 38,
    borderRadius: 8,
    backgroundColor: colors.panelSoft,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  spaceKey: {
    flex: 1,
  },
  actionKey: {
    minWidth: 72,
  },
  keyText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  menu: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 24,
    maxHeight: 360,
    borderRadius: 16,
    backgroundColor: '#11121a',
    borderWidth: 1,
    borderColor: colors.line,
    padding: 12,
  },
  menuTitle: {
    color: colors.gold,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  options: {
    gap: 8,
  },
  option: {
    minHeight: 42,
    borderRadius: 8,
    backgroundColor: colors.panelSoft,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  optionActive: {
    borderColor: colors.gold,
    backgroundColor: 'rgba(227,189,77,0.12)',
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
  },
  optionTextActive: {
    color: colors.gold,
  },
});
