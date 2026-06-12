import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Counter} from '../components/Counter';
import {Screen} from '../components/Screen';
import {StatusPill} from '../components/StatusPill';
import {TopBar} from '../components/TopBar';
import {Body, Display, Label} from '../components/Typography';
import {dishes} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';
import {getCartTotal} from '../utils/cart';

type DishDetailsScreenProps = ScreenProps & {
  dishId: string;
};

export function DishDetailsScreen({dishId, goBack, navigate}: DishDetailsScreenProps): React.JSX.Element {
  const {state, setCartQuantity, toggleFavoriteDish} = useVisitStore();
  const dish = dishes.find(item => item.id === dishId) ?? dishes[0];
  const quantity = state.cart[dish.id] ?? 0;
  const total = getCartTotal(state.cart);
  const saved = state.favoriteDishIds.includes(dish.id);

  return (
    <Screen padded={false}>
      <TopBar title="Dish Details" onBack={goBack} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Image source={dish.image} style={styles.hero} resizeMode="cover" />
        <View style={styles.inner}>
          <View style={styles.rowBetween}>
            <View style={styles.titleBox}>
              <StatusPill label={dish.category} />
              <Display style={styles.title}>{dish.title}</Display>
              <Text style={styles.bestFor}>Best For: {dish.bestFor}</Text>
            </View>
            <Text style={styles.price}>${dish.price}</Text>
          </View>
          <Body style={styles.description}>{dish.description}</Body>
          <Card style={styles.info}>
            <Label>Preparation</Label>
            <Body>{dish.preparation}</Body>
            <Label style={styles.infoLabel}>Suggested Pairing</Label>
            <Body>{dish.pairing}</Body>
            <Label style={styles.infoLabel}>Allergen Note</Label>
            <Body>{dish.allergen}</Body>
          </Card>
          <Card highlight style={styles.orderBox}>
            <View style={styles.rowBetween}>
              <View style={styles.titleBox}>
                <Text style={styles.orderTitle}>{dish.title}</Text>
                <Text style={styles.bestFor}>${dish.price} per item</Text>
              </View>
              <Counter value={quantity} onChange={value => setCartQuantity(dish.id, value)} />
            </View>
            <Text style={styles.subtotal}>Subtotal: ${dish.price * quantity}</Text>
          </Card>
          <Button title={`Review Order ($${total}) →`} onPress={() => navigate({name: 'reviewOrder'})} />
          <Button title={saved ? '★ Saved to Visit Plan' : '☆ Save to Visit Plan'} variant="outline" onPress={() => toggleFavoriteDish(dish.id)} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 30,
  },
  hero: {
    width: '100%',
    height: 220,
    backgroundColor: colors.panel,
  },
  inner: {
    padding: 20,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 14,
  },
  titleBox: {
    flex: 1,
    gap: 7,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
  },
  price: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 20,
  },
  bestFor: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  info: {
    padding: 16,
    gap: 6,
  },
  infoLabel: {
    marginTop: 8,
  },
  orderBox: {
    padding: 14,
    gap: 10,
  },
  orderTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  subtotal: {
    color: colors.gold,
    textAlign: 'right',
    fontSize: 11,
    fontWeight: '900',
  },
});
