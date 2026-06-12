import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {CompactInput, SelectField} from '../components/CompactFields';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Display} from '../components/Typography';
import {services} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

const dateOptions = ['Today', 'Tomorrow', 'Friday', 'Saturday', 'Sunday', 'Next Week'];
const timeOptions = ['Anytime', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];
const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8'];

type ServiceBookingScreenProps = ScreenProps & {
  serviceId: string;
};

export function ServiceBookingScreen({serviceId, goBack, navigate}: ServiceBookingScreenProps): React.JSX.Element {
  const service = services.find(item => item.id === serviceId) ?? services[0];
  const {submitServiceRequest} = useVisitStore();
  const [guestName, setGuestName] = useState('');
  const [date, setDate] = useState('Today');
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState('2');
  const [specialRequest, setSpecialRequest] = useState('');
  const [notes, setNotes] = useState('');

  function submit() {
    const request = submitServiceRequest({
      serviceId: service.id,
      guestName,
      date,
      time,
      guests,
      specialRequest,
      notes,
    });
    navigate({name: 'bookingStatus', requestId: request.id});
  }

  return (
    <Screen padded={false}>
      <TopBar title="Book Service" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Display>Service Booking</Display>
        <Card highlight style={styles.serviceCard}>
          <Text style={styles.icon}>{service.icon}</Text>
          <View style={styles.serviceText}>
            <Text numberOfLines={1} style={styles.serviceTitle}>{service.title}</Text>
            <StatusPill label={service.tag} />
          </View>
        </Card>

        <Text style={styles.formLabel}>Guest Name</Text>
        <CompactInput value={guestName} onChangeText={setGuestName} label="Guest Name" />
        <View style={styles.formRow}>
          <View style={styles.field}>
            <Text style={styles.formLabel}>Date</Text>
            <SelectField value={date} options={dateOptions} onChange={setDate} placeholder="Date" />
          </View>
          <View style={styles.field}>
            <Text style={styles.formLabel}>Time</Text>
            <SelectField value={time} options={timeOptions} onChange={setTime} placeholder="Time" />
          </View>
        </View>
        <Text style={styles.formLabel}>Number of Guests</Text>
        <SelectField value={guests} options={guestOptions} onChange={setGuests} placeholder="Number of Guests" />
        <Text style={styles.formLabel}>Special Request</Text>
        <CompactInput value={specialRequest} onChangeText={setSpecialRequest} label="Special Request" placeholder="Any specific requirements..." />
        <Text style={styles.formLabel}>Additional Notes</Text>
        <CompactInput value={notes} onChangeText={setNotes} label="Additional Notes" placeholder="Any other notes..." multiline />
        <Button title="Submit Booking Request" onPress={submit} />
        <Button title="Cancel" variant="soft" onPress={goBack} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 10,
    paddingBottom: 34,
  },
  serviceCard: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 36,
    fontSize: 27,
  },
  serviceText: {
    flex: 1,
    gap: 6,
  },
  serviceTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  formRow: {
    flexDirection: 'row',
    gap: 10,
  },
  field: {
    flex: 1,
    gap: 8,
  },
  formLabel: {
    color: colors.gold,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});
