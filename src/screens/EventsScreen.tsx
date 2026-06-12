import React, {useMemo, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Chip} from '../components/Chip';
import {Header} from '../components/Header';
import {StatusPill} from '../components/StatusPill';
import {Body, Display} from '../components/Typography';
import {events} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';
import type {EventItem} from '../types';

const eventCategories: Array<{label: string; matches: (event: EventItem) => boolean}> = [
  {label: 'All', matches: () => true},
  {label: 'Dining', matches: event => event.tag.includes('Dining') || event.tag.includes('Restaurant') || event.tag === 'Quick Bites'},
  {label: 'Live Music', matches: event => event.tag.includes('Live Music')},
  {label: 'Bars', matches: event => event.tag.includes('Bar') || event.tag === 'Bars'},
  {label: 'Entertainment', matches: event => event.tag.includes('Entertainment') || event.tag === 'Live Sports' || event.tag === 'Fun Activities'},
  {label: 'Offers', matches: event => event.tag.includes('Offers')},
];

export function EventsScreen({navigate, openPass}: ScreenProps): React.JSX.Element {
  const {state, toggleSavedEvent} = useVisitStore();
  const [category, setCategory] = useState('All');
  const visibleEvents = useMemo(() => {
    const filter = eventCategories.find(item => item.label === category);
    return filter ? events.filter(filter.matches) : events;
  }, [category]);

  return (
    <>
      <Header title="Events" onPass={openPass} />
      <View style={styles.intro}>
        <Display>Events Inside Crown</Display>
        <Body>Find music, dining, lounge, and seasonal moments for your visit.</Body>
      </View>
      <ScrollView horizontal nestedScrollEnabled showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {eventCategories.map(item => (
          <Chip key={item.label} label={item.label} active={category === item.label} onPress={() => setCategory(item.label)} />
        ))}
      </ScrollView>
      {visibleEvents.map(event => {
        const saved = state.savedEventIds.includes(event.id);
        return (
          <Card key={event.id} style={styles.card}>
            <Pressable onPress={() => navigate({name: 'eventDetails', eventId: event.id})} style={styles.cardPress}>
              <View style={styles.rowBetween}>
                <Text numberOfLines={1} style={styles.title}>{event.title}</Text>
                <StatusPill label={event.tag} tone={event.tag.includes('Dining') ? 'orange' : 'gold'} />
              </View>
              <Text style={styles.meta}>{event.dateTime} · {event.dressMood}</Text>
              <Body numberOfLines={3}>{event.description}</Body>
              <View style={styles.actions}>
                <Button title="View Details" onPress={() => navigate({name: 'eventDetails', eventId: event.id})} style={styles.actionButton} />
                <Button
                  title={saved ? '★ Saved' : 'Save Event'}
                  variant={saved ? 'gold' : 'outline'}
                  onPress={() => toggleSavedEvent(event.id)}
                  style={styles.actionButton}
                />
              </View>
            </Pressable>
          </Card>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  intro: {
    gap: 6,
    marginTop: 18,
    marginBottom: 10,
  },
  chips: {
    paddingBottom: 16,
  },
  card: {
    marginBottom: 8,
  },
  cardPress: {
    padding: 16,
    gap: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
  },
  meta: {
    color: colors.gold,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  actionButton: {
    minHeight: 36,
  },
});
