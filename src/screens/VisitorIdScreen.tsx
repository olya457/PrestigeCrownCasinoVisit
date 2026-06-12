import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {CompactInput, SelectField} from '../components/CompactFields';
import {InfoRow} from '../components/InfoRows';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Label} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

const visitTypes = ['Guest Browse', 'Evening Visit', 'Dining Visit', 'Event Visit', 'Lounge Visit'];
const statusOptions = ['Created', 'Awaiting Reception', 'Not Created'];

export function VisitorIdScreen({goBack}: ScreenProps): React.JSX.Element {
  const {state, saveVisitorProfile} = useVisitStore();
  const visitor = state.visitorProfile;
  const [name, setName] = useState(visitor.name);
  const [room, setRoom] = useState(visitor.room === 'Not selected' ? '' : visitor.room);
  const [type, setType] = useState(visitor.type);
  const [status, setStatus] = useState(visitor.created ? visitor.status : 'Created');

  useEffect(() => {
    setName(visitor.name);
    setRoom(visitor.room === 'Not selected' ? '' : visitor.room);
    setType(visitor.type);
    setStatus(visitor.created ? visitor.status : 'Created');
  }, [visitor]);

  function save() {
    const cleanName = name.trim();
    const cleanRoom = room.trim();
    saveVisitorProfile({
      name: cleanName,
      room: cleanRoom || 'Not selected',
      type,
      status,
    });
  }

  return (
    <Screen padded={false}>
      <TopBar title="Visitor ID" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.form}>
          <Label>Enter Visit Details</Label>
          <Text style={styles.helper}>Tap a field to open the compact input panel.</Text>
          <Text style={styles.formLabel}>Guest Name</Text>
          <CompactInput value={name} onChangeText={setName} label="Guest Name" />
          <Text style={styles.formLabel}>Room Number</Text>
          <CompactInput value={room} onChangeText={setRoom} label="Room Number" mode="number" />
          <Text style={styles.formLabel}>Visit Type</Text>
          <SelectField value={type} options={visitTypes} onChange={setType} placeholder="Visit Type" />
          <Text style={styles.formLabel}>Status</Text>
          <SelectField value={status} options={statusOptions} onChange={setStatus} placeholder="Status" />
          <Button title="Save Visit Details" onPress={save} />
        </Card>

        <Label>Current Visit Details</Label>
        <Card style={styles.info}>
          <InfoRow label="Visitor ID" value={visitor.id} />
          <InfoRow label="Room Number" value={visitor.room} />
          <InfoRow label="Visit Type" value={visitor.type} />
          <InfoRow label="Guest Name" value={visitor.name || 'Not added'} />
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status</Text>
            <StatusPill label={visitor.statusLabel} tone="gold" />
          </View>
        </Card>
        <Card highlight style={styles.instructions}>
          <Label>Visit Information</Label>
          <Body>A visitor ID is not created at first launch. Your visit plan starts empty and fills only after you save events, add dining items, or submit service requests.</Body>
          <Text style={styles.prototypeNote}>This screen is for prototype presentation only. It does not represent a real guest record.</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingTop: 32,
    paddingBottom: 34,
    gap: 18,
  },
  info: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statusRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  statusLabel: {
    color: colors.muted,
    fontSize: 13,
  },
  instructions: {
    padding: 16,
    gap: 10,
  },
  prototypeNote: {
    color: colors.gold,
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
    marginTop: 8,
  },
  form: {
    padding: 16,
    gap: 12,
  },
  helper: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  formLabel: {
    color: colors.gold,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});
