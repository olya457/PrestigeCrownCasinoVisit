import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, SectionTitle} from '../components/Typography';
import {dishes, events} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

export function VisitPlanScreen({goBack, navigate, switchTab}: ScreenProps): React.JSX.Element {
  const {state, clearVisitPlan} = useVisitStore();
  const savedEvents = events.filter(item => state.savedEventIds.includes(item.id));
  const favoriteDishes = dishes.filter(item => state.favoriteDishIds.includes(item.id));

  return (
    <Screen padded={false}>
      <TopBar title="Visit Plan" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Display>My Visit Plan</Display>
        <Body>Your personal saved plan for this visit.</Body>

        <SectionTitle title="Saved Events" action="Add Event" onAction={() => switchTab('events')} />
        {savedEvents.map(event => (
          <Card key={event.id} style={styles.rowCard}>
            <StatusPill label={event.tag} tone={event.tag.includes('Dining') ? 'orange' : 'gold'} />
            <View style={styles.rowText}>
              <Text numberOfLines={1} style={styles.rowTitle}>{event.title}</Text>
              <Text style={styles.goldText}>{event.dateTime}</Text>
            </View>
            <Button title="View" variant="outline" onPress={() => navigate({name: 'eventDetails', eventId: event.id})} style={styles.viewButton} />
          </Card>
        ))}

        <SectionTitle title="Dining Requests" action="Add Request" onAction={() => switchTab('dining')} />
        {state.diningRequests.map(request => (
          <Card key={request.id} style={styles.requestCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.rowTitle}>{request.title}</Text>
              <StatusPill label={request.status} tone="blue" />
            </View>
            <Text style={styles.goldText}>Submitted: {request.submittedAt}</Text>
          </Card>
        ))}

        <SectionTitle title="Service Bookings" action="Book Service" onAction={() => switchTab('services')} />
        {state.serviceRequests.map(request => (
          <Card key={request.id} style={styles.requestCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.rowTitle}>{request.title}</Text>
              <StatusPill label={request.status} tone="orange" />
            </View>
            <Text style={styles.goldText}>{request.date} · {request.time}</Text>
          </Card>
        ))}

        <SectionTitle title="Favourite Dining Items" action="Browse Menu" onAction={() => switchTab('dining')} />
        {favoriteDishes.map(dish => (
          <Card key={dish.id} style={styles.rowCard}>
            <View style={styles.rowText}>
              <Text numberOfLines={1} style={styles.rowTitle}>{dish.title}</Text>
              <Text style={styles.goldText}>${dish.price}</Text>
            </View>
            <Button title="View" variant="outline" onPress={() => navigate({name: 'dishDetails', dishId: dish.id})} style={styles.viewButton} />
          </Card>
        ))}

        <SectionTitle title="Visit Notes" />
        <Card style={styles.notes}>
          <Text style={styles.noteText}>{state.note || 'No saved notes.'}</Text>
        </Card>
        <Button title="Clear Visit Plan" variant="soft" onPress={clearVisitPlan} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 34,
  },
  rowCard: {
    minHeight: 58,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  requestCard: {
    padding: 14,
    gap: 4,
    marginBottom: 8,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowTitle: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  goldText: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
  },
  viewButton: {
    minHeight: 34,
    minWidth: 58,
  },
  notes: {
    minHeight: 76,
    padding: 16,
    marginBottom: 16,
  },
  noteText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
});
