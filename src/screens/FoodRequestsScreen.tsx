import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

export function FoodRequestsScreen({goBack, switchTab, navigate}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();

  return (
    <Screen>
      <TopBar title="Food Requests" onBack={goBack} />
      <View style={styles.content}>
        {state.diningRequests.length ? (
          <>
            <Display>Food Requests</Display>
            <Body>Track your submitted dining orders and their status.</Body>
            {state.diningRequests.map(request => (
              <Card key={request.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text numberOfLines={1} style={styles.title}>{request.title}</Text>
                  <StatusPill label={request.status} tone="blue" />
                </View>
                <Text style={styles.meta}>Items: {request.itemSummary}</Text>
                <View style={styles.rowBetween}>
                  <Text style={styles.submitted}>Submitted: {request.submittedAt}</Text>
                  <Text style={styles.total}>${request.total}</Text>
                </View>
                <Button title="View Status" variant="outline" onPress={() => undefined} style={styles.smallButton} />
              </Card>
            ))}
            <Button title="Open Request Center" variant="text" onPress={() => navigate({name: 'requestCenter'})} style={styles.link} />
          </>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🍽️</Text>
            <Display style={styles.emptyTitle}>Start Your Order</Display>
            <Body style={styles.emptyBody}>Select items and quantities from the dining menu, then review your order before submitting.</Body>
            <Button title="Browse Dining Menu" onPress={() => switchTab('dining')} />
            <Button title="Review Current Order" variant="text" onPress={() => undefined} />
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 24,
    gap: 10,
  },
  card: {
    padding: 14,
    gap: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  submitted: {
    color: colors.gold,
    fontSize: 11,
  },
  total: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '900',
  },
  smallButton: {
    alignSelf: 'flex-start',
    minHeight: 32,
  },
  link: {
    alignSelf: 'flex-start',
  },
  empty: {
    flex: 1,
    minHeight: 520,
    justifyContent: 'center',
    gap: 10,
  },
  emptyIcon: {
    textAlign: 'center',
    fontSize: 42,
  },
  emptyTitle: {
    textAlign: 'center',
    fontSize: 25,
  },
  emptyBody: {
    textAlign: 'center',
    marginBottom: 8,
  },
});
