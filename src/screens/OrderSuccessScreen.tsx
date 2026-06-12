import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Screen} from '../components/Screen';
import {Body, Display} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {colors} from '../theme';

export function OrderSuccessScreen({navigate, switchTab}: ScreenProps): React.JSX.Element {
  return (
    <Screen>
      <View style={styles.center}>
        <Text style={styles.icon}>✅</Text>
        <Display style={styles.title}>Order Submitted</Display>
        <Body style={styles.body}>Your dining order has been added to your Visit Plan and is awaiting confirmation.</Body>
        <Text style={styles.status}>WAITING FOR CONFIRMATION</Text>
      </View>
      <View style={styles.actions}>
        <Button title="View Visit Plan" onPress={() => navigate({name: 'visitPlan'})} />
        <Button title="View Food Requests" variant="outline" onPress={() => navigate({name: 'foodRequests'})} />
        <Button title="Back to Dining" variant="soft" onPress={() => switchTab('dining')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  icon: {
    fontSize: 44,
  },
  title: {
    color: colors.gold,
    fontSize: 26,
  },
  body: {
    textAlign: 'center',
    maxWidth: 290,
  },
  status: {
    overflow: 'hidden',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    color: colors.orange,
    backgroundColor: 'rgba(216,138,55,0.18)',
    fontSize: 10,
    fontWeight: '900',
  },
  actions: {
    gap: 10,
    paddingBottom: 16,
  },
});
