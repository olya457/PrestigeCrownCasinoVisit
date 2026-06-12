import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, SectionTitle} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

export function RequestCenterScreen({goBack, navigate, switchTab}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();
  const total = state.diningRequests.length + state.serviceRequests.length;

  return (
    <Screen padded={false}>
      <TopBar title="Request Center" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Display>Request Center</Display>
        <Body>Centralised tracking for all your dining and service requests.</Body>
        <View style={styles.stats}>
          <Stat value={total} label="Total Requests" />
          <Stat value={state.diningRequests.length} label="Dining Reqs" />
          <Stat value={state.serviceRequests.length} label="Service Reqs" />
        </View>

        <SectionTitle title="Dining Requests" action="New Request" onAction={() => switchTab('dining')} />
        {state.diningRequests.map(request => (
          <Card key={request.id} style={styles.request}>
            <View style={styles.rowBetween}>
              <Text numberOfLines={1} style={styles.requestTitle}>{request.title}</Text>
              <StatusPill label={request.status} tone="blue" />
            </View>
            <Text style={styles.meta}>Items: {request.itemSummary}</Text>
          </Card>
        ))}
        <Button title="Open Food Requests" variant="text" onPress={() => navigate({name: 'foodRequests'})} style={styles.link} />

        <SectionTitle title="Service Requests" action="Book Service" onAction={() => switchTab('services')} />
        {state.serviceRequests.map(request => (
          <Card key={request.id} style={styles.request}>
            <View style={styles.rowBetween}>
              <Text numberOfLines={1} style={styles.requestTitle}>{request.title}</Text>
              <StatusPill label={request.status} tone="orange" />
            </View>
            <Text style={styles.meta}>{request.date} · {request.time}</Text>
          </Card>
        ))}
        <Button title="Open Service Requests" variant="text" onPress={() => navigate({name: 'serviceRequests'})} style={styles.link} />
      </ScrollView>
    </Screen>
  );
}

function Stat({value, label}: {value: number; label: string}) {
  return (
    <Card style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 34,
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  stat: {
    flex: 1,
    minHeight: 76,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  statValue: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.dim,
    fontSize: 11,
    textAlign: 'center',
  },
  request: {
    padding: 14,
    gap: 6,
    marginBottom: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  requestTitle: {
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
  link: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
});
