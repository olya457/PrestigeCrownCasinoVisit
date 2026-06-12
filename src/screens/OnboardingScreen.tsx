import React, {useState} from 'react';
import {Image, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {Button} from '../components/Button';
import {onboardingSlides} from '../data/content';
import {colors, fonts} from '../theme';
import {androidScreenPadding} from '../utils/layout';

type OnboardingScreenProps = {
  onDone: () => void;
};

export function OnboardingScreen({onDone}: OnboardingScreenProps): React.JSX.Element {
  const [index, setIndex] = useState(0);
  const {height, width} = useWindowDimensions();
  const slide = onboardingSlides[index];
  const imageHeight = Math.max(250, Math.min(height * 0.52, width * 1.16));
  const isLast = index === onboardingSlides.length - 1;

  function next() {
    if (isLast) {
      onDone();
    } else {
      setIndex(current => current + 1);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={[styles.root, {paddingTop: androidScreenPadding, paddingBottom: androidScreenPadding}]}>
        <Image source={slide.image} style={[styles.image, {height: imageHeight}]} resizeMode="cover" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.body}>{slide.body}</Text>
          <View style={styles.dots}>
            {onboardingSlides.map((_, dotIndex) => (
              <View key={dotIndex} style={[styles.dot, dotIndex === index && styles.activeDot]} />
            ))}
          </View>
          <Button title={slide.action} onPress={next} style={styles.button} />
          {!isLast ? (
            <Pressable onPress={onDone} style={styles.skip}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          ) : null}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  image: {
    width: '100%',
    backgroundColor: colors.panel,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 18,
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 23,
    lineHeight: 29,
    textAlign: 'center',
  },
  body: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 12,
    maxWidth: 310,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 22,
    marginBottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333746',
  },
  activeDot: {
    width: 22,
    backgroundColor: colors.gold,
  },
  button: {
    width: '100%',
    maxWidth: 340,
  },
  skip: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  skipText: {
    color: colors.goldDark,
    fontSize: 12,
    fontWeight: '800',
  },
});
