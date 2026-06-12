import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {InfoRow} from '../components/InfoRows';
import {Screen} from '../components/Screen';
import {TopBar} from '../components/TopBar';
import {Body, Display, Label} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

type BookingStatusScreenProps = ScreenProps & {
  requestId: string;
};

export function BookingStatusScreen({requestId, goBack, navigate, switchTab}: BookingStatusScreenProps): React.JSX.Element {
  const {state} = useVisitStore();
  const request = state.serviceRequests.find(item => item.id === requestId) ?? state.serviceRequests[0];

  return (
    <Screen>
      <TopBar title="Booking Status" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.icon}>📋</Text>
        <Display style={styles.title}>Request Submitted</Display>
        <Body style={styles.message}>Your booking request is being reviewed by the Crown team.</Body>
        <Text style={styles.status}>{request?.status ?? 'WAITING FOR CONFIRMATION'}</Text>

        <Card style={styles.card}>
          <Label>Request Details</Label>
          <InfoRow label="Service" value={request?.title ?? 'Guest Service'} />
          <InfoRow label="Date" value={request?.date ?? 'Today'} />
          <InfoRow label="Time" value={request?.time ?? '7:00 PM'} />
          <InfoRow label="Guests" value={request?.guests ?? '2'} />
          <InfoRow label="Submitted" value={request?.submittedAt ?? 'Now'} />
        </Card>

        <Card style={styles.timeline}>
          <Label>Request Timeline</Label>
          {['Submitted', 'Waiting for Confirmation', 'Confirmed', 'Needs More Details', 'Completed'].map((item, index) => (
            <View key={item} style={styles.timelineRow}>
              <View style={[styles.dot, index < 2 && styles.dotActive]} />
              <View>
                <Text style={[styles.timelineText, index < 2 && styles.timelineActive]}>{item}</Text>
                {index === 1 ? <Text style={styles.current}>Current Status</Text> : null}
              </View>
            </View>
          ))}
        </Card>

        <Button title="View All Requests" variant="outline" onPress={() => navigate({name: 'serviceRequests'})} />
        <Button title="Back to Services" variant="text" onPress={() => switchTab('services')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 28,
    paddingBottom: 38,
    gap: 12,
  },
  icon: {
    textAlign: 'center',
    fontSize: 42,
  },
  title: {
    textAlign: 'center',
    color: colors.gold,
    fontSize: 26,
  },
  message: {
    textAlign: 'center',
  },
  status: {
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: 6,
    backgroundColor: 'rgba(216,138,55,0.18)',
    color: colors.orange,
    fontSize: 10,
    fontWeight: '900',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  card: {
    padding: 14,
  },
  timeline: {
    padding: 14,
    gap: 14,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.line,
  },
  dotActive: {
    backgroundColor: colors.gold,
  },
  timelineText: {
    color: colors.dim,
    fontSize: 13,
    fontWeight: '800',
  },
  timelineActive: {
    color: colors.text,
  },
  current: {
    color: colors.gold,
    fontSize: 11,
    marginTop: 2,
  },
});
