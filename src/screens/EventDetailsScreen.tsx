import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, Label} from '../components/Typography';
import {events} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

type EventDetailsScreenProps = ScreenProps & {
  eventId: string;
};

export function EventDetailsScreen({eventId, goBack, navigate}: EventDetailsScreenProps): React.JSX.Element {
  const {state, toggleSavedEvent} = useVisitStore();
  const event = events.find(item => item.id === eventId) ?? events[0];
  const saved = state.savedEventIds.includes(event.id);

  return (
    <Screen>
      <TopBar title="Event Details" onBack={goBack} />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <StatusPill label={event.tag} tone={event.tag.includes('Dining') ? 'orange' : 'gold'} />
          <Button
            title={saved ? '★ Saved' : '☆ Save'}
            variant="outline"
            onPress={() => toggleSavedEvent(event.id)}
            style={styles.saveButton}
          />
        </View>
        <Display>{event.title}</Display>
        <Text style={styles.meta}>{event.dateTime} · 📍 {event.location}</Text>
        <Body style={styles.description}>{event.description}</Body>

        <Card style={styles.info}>
          <Label>What to Expect</Label>
          <Body style={styles.infoBody}>{event.expect}</Body>
        </Card>

        <Card style={styles.twoCol}>
          <View style={styles.infoCol}>
            <Label>Best For</Label>
            <Text style={styles.value}>{event.bestFor}</Text>
          </View>
          <View style={styles.infoCol}>
            <Label>Dress Mood</Label>
            <Text style={styles.value}>{event.dressMood}</Text>
          </View>
        </Card>

        <Card highlight style={styles.note}>
          <Label>Guest Note</Label>
          <Body>{event.guestNote} This event listing is for prototype presentation only.</Body>
        </Card>

        <Button title={saved ? 'Saved to Visit Plan' : 'Add to Visit Plan'} variant="outline" onPress={() => toggleSavedEvent(event.id)} style={styles.fullButton} />
        <Button title="Book Table Nearby" variant="soft" onPress={() => navigate({name: 'serviceBooking', serviceId: 'table-reservation'})} style={styles.fullButton} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 24,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  saveButton: {
    minHeight: 34,
  },
  meta: {
    color: colors.gold,
    fontSize: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
  },
  info: {
    padding: 16,
    gap: 8,
  },
  infoBody: {
    fontSize: 14,
  },
  twoCol: {
    padding: 16,
    flexDirection: 'row',
    gap: 16,
  },
  infoCol: {
    flex: 1,
    gap: 6,
  },
  value: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
  },
  note: {
    padding: 14,
    gap: 8,
  },
  fullButton: {
    marginTop: 8,
  },
});
