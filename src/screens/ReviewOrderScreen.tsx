import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {CompactInput, SelectField} from '../components/CompactFields';
import {Counter} from '../components/Counter';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, Label} from '../components/Typography';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';
import {getCartCount, getCartLines, getCartTotal} from '../utils/cart';

const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8'];
const timeOptions = ['Anytime', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];

export function ReviewOrderScreen({goBack, navigate, switchTab}: ScreenProps): React.JSX.Element {
  const {state, setCartQuantity, clearCart, submitDiningOrder} = useVisitStore();
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState('2');
  const [preferredTime, setPreferredTime] = useState('Anytime');
  const [notes, setNotes] = useState('');
  const lines = getCartLines(state.cart);
  const total = getCartTotal(state.cart);
  const count = getCartCount(state.cart);

  function submit() {
    const request = submitDiningOrder();
    if (request) {
      navigate({name: 'orderSuccess'});
    }
  }

  return (
    <Screen padded={false}>
      <TopBar title="Review Order" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Display>Your Order</Display>
        <Body>{count} items selected · Review, adjust, and submit.</Body>
        <Card style={styles.cartCard}>
          {lines.map(line => (
            <View key={line.dish.id} style={styles.line}>
              <View style={styles.lineText}>
                <Text numberOfLines={1} style={styles.lineTitle}>{line.dish.title}</Text>
                <Text style={styles.lineMeta}>${line.dish.price} each · Subtotal ${line.subtotal}</Text>
              </View>
              <StatusPill label={line.dish.category} />
              <Counter value={line.quantity} onChange={value => setCartQuantity(line.dish.id, value)} />
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Order Total</Text>
            <Text style={styles.total}>${total}</Text>
          </View>
        </Card>

        <Label>Order Details</Label>
        <Text style={styles.formLabel}>Guest Name</Text>
        <CompactInput value={guestName} onChangeText={setGuestName} label="Guest Name" />
        <View style={styles.formRow}>
          <View style={styles.field}>
            <Text style={styles.formLabel}>Guests</Text>
            <SelectField value={guests} options={guestOptions} onChange={setGuests} placeholder="Guests" />
          </View>
          <View style={styles.field}>
            <Text style={styles.formLabel}>Preferred Time</Text>
            <SelectField value={preferredTime} options={timeOptions} onChange={setPreferredTime} placeholder="Preferred Time" />
          </View>
        </View>
        <Text style={styles.formLabel}>Special Notes</Text>
        <CompactInput
          value={notes}
          onChangeText={setNotes}
          label="Special Notes"
          placeholder="Dietary requirements, occasion notes..."
          multiline
        />
        <Card highlight style={styles.summary}>
          <Label>Order Summary</Label>
          <View style={styles.summaryLine}><Text style={styles.summaryText}>Items</Text><Text style={styles.summaryValue}>{count} items</Text></View>
          <View style={styles.summaryLine}><Text style={styles.summaryText}>Estimated Response</Text><Text style={styles.summaryValue}>15-20 min</Text></View>
          <View style={styles.summaryLine}><Text style={styles.summaryText}>Total</Text><Text style={styles.summaryValue}>${total}</Text></View>
        </Card>
        <Button title={`Submit Order · $${total}`} onPress={submit} />
        <Button title="+ Add More Items" variant="outline" onPress={() => switchTab('dining')} />
        <Button title="Clear Order" variant="soft" onPress={clearCart} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 10,
    paddingBottom: 30,
  },
  cartCard: {
    marginTop: 4,
  },
  line: {
    padding: 14,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  lineText: {
    gap: 2,
  },
  lineTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '900',
  },
  lineMeta: {
    color: colors.gold,
    fontSize: 11,
  },
  totalRow: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: 14,
  },
  totalLabel: {
    color: colors.text,
    fontWeight: '900',
  },
  total: {
    color: colors.gold,
    fontSize: 16,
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
  summary: {
    padding: 14,
    gap: 8,
  },
  summaryLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryText: {
    color: colors.dim,
    fontSize: 12,
  },
  summaryValue: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
  },
});
