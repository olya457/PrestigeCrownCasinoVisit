import React, {useMemo, useState} from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/Button';
import {Card} from '../components/Card';
import {Chip} from '../components/Chip';
import {Counter} from '../components/Counter';
import {Header} from '../components/Header';
import {StatusPill} from '../components/StatusPill';
import {Body, Display} from '../components/Typography';
import {dishes} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {useVisitStore} from '../storage/VisitStore';
import {colors} from '../theme';

const categories = ['All', 'Signature Plates', 'Light Bites', 'Desserts', 'Fine Dining', 'Casual Dining', 'Quick Bites'];

export function DiningScreen({navigate, openPass}: ScreenProps): React.JSX.Element {
  const [category, setCategory] = useState('All');
  const {state, setCartQuantity} = useVisitStore();
  const visibleDishes = useMemo(
    () => (category === 'All' ? dishes : dishes.filter(dish => dish.category === category)),
    [category],
  );

  return (
    <>
      <Header title="Dining" onPass={openPass} />
      <View style={styles.intro}>
        <Display>Dining Menu</Display>
        <Body>Browse elegant plates, desserts, drinks, and relaxed dining options.</Body>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map(item => (
          <Chip key={item} label={item} active={category === item} onPress={() => setCategory(item)} />
        ))}
      </ScrollView>
      {visibleDishes.map(dish => {
        const quantity = state.cart[dish.id] ?? 0;
        return (
          <Card key={dish.id} style={styles.card}>
            <Pressable onPress={() => navigate({name: 'dishDetails', dishId: dish.id})}>
              <Image source={dish.image} style={styles.image} resizeMode="cover" />
              <View style={styles.body}>
                <View style={styles.rowBetween}>
                  <Text numberOfLines={2} style={styles.title}>{dish.title}</Text>
                  <Text style={styles.price}>${dish.price}</Text>
                </View>
                <StatusPill label={dish.category} tone="gold" />
                <Body numberOfLines={2} style={styles.description}>{dish.description}</Body>
                <View style={styles.actions}>
                  <Button title="View Details" variant="outline" onPress={() => navigate({name: 'dishDetails', dishId: dish.id})} style={styles.smallButton} />
                  <Counter value={quantity} onChange={value => setCartQuantity(dish.id, value)} />
                </View>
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
    marginTop: 18,
    gap: 6,
    marginBottom: 10,
  },
  chips: {
    paddingBottom: 14,
  },
  card: {
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 156,
    backgroundColor: colors.panelSoft,
  },
  body: {
    padding: 14,
    gap: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 22,
  },
  price: {
    color: colors.gold,
    fontSize: 15,
    fontWeight: '900',
  },
  description: {
    fontSize: 13,
  },
  actions: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  smallButton: {
    minHeight: 34,
  },
});
