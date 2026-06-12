import React from 'react';
import {ImageBackground, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card, Divider} from '../components/Card';
import {Header} from '../components/Header';
import {Body, Display, Label, SectionTitle} from '../components/Typography';
import {dishes, events} from '../data/content';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';
import type {ScreenProps} from '../navigation/types';

export function HomeScreen({navigate, openPass, switchTab}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();
  const visitor = state.visitorProfile;
  const savedEvents = events.filter(item => state.savedEventIds.includes(item.id));
  const featuredEvents = savedEvents.length ? savedEvents.slice(0, 2) : events.slice(0, 2);
  const featuredDishes = dishes.slice(0, 2);
  const visitorName = visitor.name || 'Visitor';

  return (
    <>
      <Header title="Prestige Crown" onPass={openPass} />
      <Card highlight style={styles.hero}>
        <Label>Tonight at Crown</Label>
        <Display style={styles.heroTitle}>Your Evening Awaits</Display>
        <Body>Explore dining, events, lounge moments, and guest services for a polished evening visit.</Body>
      </Card>

      <Card highlight style={styles.builderCard}>
        <View style={styles.rowBetween}>
          <Label>Visit Builder</Label>
          <Text style={styles.builderProgress}>
            {state.savedEventIds.length + state.diningRequests.length + state.serviceRequests.length} planned
          </Text>
        </View>
        <Body>
          {visitor.created
            ? `${visitorName} · Room ${visitor.room} · ${visitor.type}`
            : 'Build a visit plan from details, events, dining, and guest services.'}
        </Body>
        <View style={styles.actionGrid}>
          <QuickAction icon="✦" title={visitor.created ? 'Edit Details' : 'Add Details'} onPress={() => navigate({name: 'visitorId'})} />
          <QuickAction icon="🎭" title="Events" onPress={() => switchTab('events')} />
          <QuickAction icon="🍽️" title="Dining" onPress={() => switchTab('dining')} />
          <QuickAction icon="🔔" title="Services" onPress={() => switchTab('services')} />
        </View>
      </Card>

      <SectionTitle title="Today's Event Highlights" action="See All" onAction={() => switchTab('events')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
        {featuredEvents.map(event => (
          <Pressable key={event.id} onPress={() => navigate({name: 'eventDetails', eventId: event.id})} style={styles.eventTile}>
            <Text numberOfLines={1} style={styles.tileTitle}>{event.title}</Text>
            <Text style={styles.tileSub}>{event.dateTime}</Text>
            <Text numberOfLines={1} style={styles.tileSub}>📍 {event.location}</Text>
            <Button title="Details" onPress={() => navigate({name: 'eventDetails', eventId: event.id})} style={styles.tileButton} />
          </Pressable>
        ))}
      </ScrollView>

      <SectionTitle title="Dining Highlights" action="See All" onAction={() => switchTab('dining')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
        {featuredDishes.map(dish => (
          <Pressable key={dish.id} onPress={() => navigate({name: 'dishDetails', dishId: dish.id})} style={styles.dishTile}>
            <ImageBackground source={dish.image} style={styles.dishImage} imageStyle={styles.dishImageRadius}>
              <View style={styles.imageShade} />
              <Text numberOfLines={1} style={styles.imageCategory}>{dish.category}</Text>
            </ImageBackground>
            <View style={styles.dishBody}>
              <Text numberOfLines={2} style={styles.tileTitle}>{dish.title}</Text>
              <Text style={styles.price}>${dish.price}</Text>
              <Button title="View Dish" variant="outline" onPress={() => navigate({name: 'dishDetails', dishId: dish.id})} style={styles.tileButton} />
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <Divider />
      <SectionTitle title="My Visit Snapshot" />
      <Card highlight style={styles.snapshot}>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{state.savedEventIds.length}</Text>
            <Text style={styles.statLabel}>Saved Events</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{state.diningRequests.length}</Text>
            <Text style={styles.statLabel}>Dining Reqs</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{state.serviceRequests.length}</Text>
            <Text style={styles.statLabel}>Service Reqs</Text>
          </View>
        </View>
        <Button title="Open Visit Plan" variant="outline" onPress={() => navigate({name: 'visitPlan'})} />
      </Card>
    </>
  );
}

function QuickAction({
  icon,
  title,
  onPress,
}: {
  icon: string;
  title: string;
  onPress: () => void;
}): React.JSX.Element {
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.quickAction, pressed && styles.quickActionPressed]}>
      <Text style={styles.quickIcon}>{icon}</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.quickTitle}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginTop: 16,
    padding: 18,
    gap: 8,
  },
  heroTitle: {
    fontSize: 28,
  },
  builderCard: {
    marginTop: 12,
    padding: 16,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  builderProgress: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '900',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAction: {
    width: '48%',
    minHeight: 56,
    borderRadius: 8,
    backgroundColor: colors.panelSoft,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 12,
  },
  quickActionPressed: {
    opacity: 0.76,
  },
  quickIcon: {
    fontSize: 19,
  },
  quickTitle: {
    flex: 1,
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
  },
  hList: {
    gap: 12,
    paddingRight: 4,
  },
  eventTile: {
    width: 200,
    minHeight: 108,
    borderRadius: 8,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
  },
  tileTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    lineHeight: 20,
  },
  tileSub: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  tileButton: {
    alignSelf: 'flex-start',
    minHeight: 32,
    marginTop: 10,
    paddingHorizontal: 12,
  },
  dishTile: {
    width: 180,
    borderRadius: 8,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  dishImage: {
    height: 86,
    justifyContent: 'flex-end',
  },
  dishImageRadius: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  imageShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  imageCategory: {
    color: colors.dim,
    fontSize: 10,
    textTransform: 'uppercase',
    fontWeight: '800',
    padding: 12,
  },
  dishBody: {
    padding: 12,
    minHeight: 104,
  },
  price: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 4,
  },
  snapshot: {
    padding: 16,
    gap: 14,
    marginBottom: 8,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
    minWidth: 82,
  },
  statValue: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.dim,
    fontSize: 11,
    marginTop: 2,
  },
});
