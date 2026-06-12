import {dishes} from '../data/content';

export function getCartLines(cart: Record<string, number>) {
  return Object.entries(cart)
    .map(([dishId, quantity]) => {
      const dish = dishes.find(item => item.id === dishId);
      return dish && quantity > 0 ? {dish, quantity, subtotal: dish.price * quantity} : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function getCartTotal(cart: Record<string, number>) {
  return getCartLines(cart).reduce((sum, item) => sum + item.subtotal, 0);
}

export function getCartCount(cart: Record<string, number>) {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}
