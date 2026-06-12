import React, {useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Chip} from '../components/Chip';
import {Header} from '../components/Header';
import {StatusPill} from '../components/StatusPill';
import {Body, Display} from '../components/Typography';
import {services} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {colors} from '../theme';

const serviceFilters = ['All', 'Dining', 'Relax', 'Lounge', 'Guest Care', 'Transport', 'Celebration'];

export function ServicesScreen({navigate, openPass}: ScreenProps): React.JSX.Element {
  const [filter, setFilter] = useState('All');
  const visibleServices = useMemo(
    () => (filter === 'All' ? services : services.filter(item => item.tag === filter)),
    [filter],
  );

  return (
    <>
      <Header title="Services" onPass={openPass} />
      <View style={styles.intro}>
        <Display>Guest Services</Display>
        <Body>Request dining, lounge, relaxation, celebration, and visitor assistance services.</Body>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {serviceFilters.map(item => (
          <Chip key={item} label={item} active={filter === item} onPress={() => setFilter(item)} />
        ))}
      </ScrollView>
      {visibleServices.map(service => (
        <Card key={service.id} style={styles.card}>
          <View style={styles.iconBox}>
            <Text style={styles.icon}>{service.icon}</Text>
          </View>
          <View style={styles.cardBody}>
            <View style={styles.rowBetween}>
              <Text numberOfLines={2} style={styles.title}>{service.title}</Text>
              <StatusPill label={service.tag} />
            </View>
            <Text style={styles.time}>⏱ {service.time}</Text>
            <Body numberOfLines={3}>{service.description}</Body>
            <Button title="Book Service" onPress={() => navigate({name: 'serviceBooking', serviceId: service.id})} style={styles.smallButton} />
          </View>
        </Card>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  intro: {
    marginTop: 18,
    gap: 8,
    marginBottom: 16,
  },
  chips: {
    paddingBottom: 16,
  },
  card: {
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: colors.panelSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 21,
  },
  cardBody: {
    flex: 1,
    gap: 6,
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
    lineHeight: 21,
  },
  time: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
  },
  smallButton: {
    alignSelf: 'flex-start',
    minHeight: 34,
    marginTop: 2,
  },
});
