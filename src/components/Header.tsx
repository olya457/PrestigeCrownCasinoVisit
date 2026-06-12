import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {assets} from '../assets';
import {colors, fonts} from '../theme';

type HeaderProps = {
  title: string;
  subtitle?: string;
  onPass?: () => void;
};

export function Header({title, subtitle = 'Guest · Visit', onPass}: HeaderProps): React.JSX.Element {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <Image source={assets.logo} style={styles.logo} />
        <View style={styles.textBox}>
          <Text numberOfLines={1} style={styles.title}>{title}</Text>
          <Text numberOfLines={1} style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>
      {onPass ? (
        <Pressable onPress={onPass} style={({pressed}) => [styles.pass, pressed && styles.pressed]}>
          <Text style={styles.passText}>VISIT INFO</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  brand: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 26,
    height: 26,
    borderRadius: 6,
  },
  textBox: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 21,
  },
  subtitle: {
    color: colors.dim,
    fontSize: 11,
    marginTop: 1,
  },
  pass: {
    height: 32,
    minWidth: 86,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gold,
    paddingHorizontal: 10,
  },
  pressed: {
    opacity: 0.8,
  },
  passText: {
    color: '#1a1303',
    fontSize: 11,
    fontWeight: '900',
  },
});
