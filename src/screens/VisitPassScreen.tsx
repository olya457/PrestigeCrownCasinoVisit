import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {InfoRow} from '../components/InfoRows';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, Label} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

export function VisitPassScreen({goBack}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();
  const visitor = state.visitorProfile;
  const totalRequests = state.diningRequests.length + state.serviceRequests.length;

  return (
    <Screen>
      <TopBar title="Visit Pass" onBack={goBack} close />
      <View style={styles.content}>
        <Display style={styles.title}>Crown Visit</Display>
        <Text style={styles.subtitle}>{visitor.created ? 'Visit Pass · Prototype Only' : 'Pass not created'}</Text>
        {!visitor.created ? (
          <Card highlight style={styles.emptyPass}>
            <Label>New Visit</Label>
            <Display style={styles.emptyTitle}>No Active Pass Yet</Display>
            <Body style={styles.emptyBody}>Add visit details on the Visitor ID screen to create a pass preview.</Body>
          </Card>
        ) : null}
        <Card style={styles.info}>
          <InfoRow label="Visitor ID" value={visitor.id} />
          <InfoRow label="Room Number" value={visitor.room} />
          <InfoRow label="Saved Events" value={`${state.savedEventIds.length}`} />
          <InfoRow label="Requests" value={`${totalRequests}`} />
          <InfoRow label="Visit Type" value={visitor.type} />
          <InfoRow label="Guest Name" value={visitor.name || 'Not added'} />
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status</Text>
            <StatusPill label={visitor.statusLabel} tone="gold" />
          </View>
        </Card>
        <Button title="Close Pass" variant="outline" onPress={goBack} style={styles.closeButton} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 24,
    gap: 22,
  },
  title: {
    color: colors.gold,
    fontSize: 34,
    lineHeight: 40,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
  },
  emptyPass: {
    alignSelf: 'stretch',
    padding: 16,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 24,
    lineHeight: 30,
  },
  emptyBody: {
    textAlign: 'center',
  },
  info: {
    alignSelf: 'stretch',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statusRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  statusLabel: {
    color: colors.muted,
    fontSize: 13,
  },
  closeButton: {
    alignSelf: 'stretch',
  },
});
