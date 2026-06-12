import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Card} from '../components/Card';
import {Header} from '../components/Header';
import {StatusPill} from '../components/StatusPill';
import {Body, Display, Label} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

export function MoreScreen({navigate, openPass}: ScreenProps): React.JSX.Element {
  const {state} = useVisitStore();
  const totalRequests = state.diningRequests.length + state.serviceRequests.length;

  return (
    <>
      <Header title="More" onPass={openPass} />
      <View style={styles.intro}>
        <Display>More</Display>
        <Body>Concierge help, visit planning, guest information, offers, updates, and request tracking.</Body>
      </View>
      <MenuRow icon="ℹ️" title="Guest Info" subtitle="Opening hours, dress code, parking & more" onPress={() => navigate({name: 'guestInfo'})} />
      <MenuRow icon="📋" title="Visit Plan" subtitle="Your saved events, requests, and notes" count={state.savedEventIds.length + state.favoriteDishIds.length + totalRequests} onPress={() => navigate({name: 'visitPlan'})} />
      <MenuRow icon="📬" title="Request Center" subtitle="Track all dining and service requests" count={totalRequests} onPress={() => navigate({name: 'requestCenter'})} />
      <Card highlight style={styles.disclaimer}>
        <Label>Prototype Disclaimer</Label>
        <Body>This application is a prototype for interface presentation only. All content, requests, bookings, and guest information are simulated and non-functional.</Body>
      </Card>
    </>
  );
}

function MenuRow({
  icon,
  title,
  subtitle,
  count,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  count?: number;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.iconBox}><Text style={styles.icon}>{icon}</Text></View>
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text numberOfLines={1} style={styles.rowSubtitle}>{subtitle}</Text>
      </View>
      {typeof count === 'number' ? <StatusPill label={`${count}`} /> : null}
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginTop: 18,
    gap: 6,
    marginBottom: 18,
  },
  row: {
    minHeight: 72,
    borderRadius: 8,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  pressed: {
    opacity: 0.78,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.panelSoft,
  },
  icon: {
    fontSize: 20,
  },
  rowText: {
    flex: 1,
    gap: 3,
  },
  rowTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  rowSubtitle: {
    color: colors.dim,
    fontSize: 12,
  },
  chevron: {
    color: colors.gold,
    fontSize: 22,
  },
  disclaimer: {
    marginTop: 16,
    padding: 16,
    gap: 8,
  },
});
