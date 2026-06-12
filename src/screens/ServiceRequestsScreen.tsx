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

export function ServiceRequestsScreen({goBack, switchTab, navigate}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();

  return (
    <Screen>
      <TopBar title="Service Requests" onBack={goBack} />
      <View style={styles.content}>
        <Display>Service Requests</Display>
        <Body>Track all your service and booking requests.</Body>
        {state.serviceRequests.map(request => (
          <Card key={request.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <Text numberOfLines={1} style={styles.title}>{request.title}</Text>
              <StatusPill label={request.status} tone="orange" />
            </View>
            <Text style={styles.meta}>Type: {request.type}</Text>
            <Text style={styles.meta}>{request.date} · {request.time}</Text>
            <View style={styles.actions}>
              <Button title="View Status" variant="outline" onPress={() => navigate({name: 'bookingStatus', requestId: request.id})} style={styles.smallButton} />
              <Button title="Request Center" variant="text" onPress={() => navigate({name: 'requestCenter'})} style={styles.smallButton} />
            </View>
          </Card>
        ))}
        {!state.serviceRequests.length ? (
          <View style={styles.empty}>
            <Body style={styles.emptyText}>No service requests yet.</Body>
            <Button title="Book Service" onPress={() => switchTab('services')} />
          </View>
        ) : null}
        <Button title="Open Request Center" variant="text" onPress={() => navigate({name: 'requestCenter'})} style={styles.link} />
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
    gap: 7,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 4,
  },
  smallButton: {
    minHeight: 32,
  },
  empty: {
    gap: 12,
    paddingTop: 20,
  },
  emptyText: {
    textAlign: 'center',
  },
  link: {
    alignSelf: 'flex-start',
  },
});
