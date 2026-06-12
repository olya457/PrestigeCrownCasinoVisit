import React from 'react';
import {Image, ImageBackground, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {assets} from '../assets';
import {colors, fonts} from '../theme';

export function SplashScreen(): React.JSX.Element {
  const {width} = useWindowDimensions();
  const logoSize = Math.min(282, width * 0.64);

  return (
    <ImageBackground source={assets.onboardingFinal} style={styles.root} resizeMode="cover">
      <View style={styles.scrim} />
      <View style={styles.content}>
        <Image source={assets.logo} style={[styles.logo, {width: logoSize, height: logoSize}]} />
        <Text style={styles.title}>Prestige Crown</Text>
        <Text style={styles.subtitle}>Casino Visit</Text>
        <Text style={styles.note}>Explore, Dine & Relax in Style</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    borderRadius: 44,
    marginBottom: 34,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 50,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.gold,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 42,
    marginTop: 18,
    textAlign: 'center',
  },
  note: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
