import React from 'react';
import {SafeAreaView, ScrollView, StatusBar, StyleSheet, View} from 'react-native';
import {colors} from '../theme';
import {floatingBarGap, horizontalPadding, tabBarHeight, topInset} from '../utils/layout';

type ScreenProps = {
  children: React.ReactNode;
  withTabBar?: boolean;
  padded?: boolean;
  extraBottomPadding?: number;
};

export function Screen({children, withTabBar = false, padded = true, extraBottomPadding = 0}: ScreenProps): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View
        style={[
          styles.container,
          {
            paddingTop: topInset,
            paddingBottom: withTabBar
              ? tabBarHeight + floatingBarGap + 18 + extraBottomPadding
              : floatingBarGap + extraBottomPadding,
          },
          padded && styles.padded,
        ]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

export function ScrollScreen({children, withTabBar = false, extraBottomPadding = 0}: ScreenProps): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: topInset + 8,
            paddingBottom: withTabBar
              ? tabBarHeight + floatingBarGap + 28 + extraBottomPadding
              : floatingBarGap + extraBottomPadding,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  padded: {
    paddingHorizontal: horizontalPadding,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    paddingHorizontal: horizontalPadding,
  },
});
