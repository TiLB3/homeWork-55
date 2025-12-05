import meatImage from '../src/assets/meat.png';
import cheese from '../src/assets/cheese.png';
import salad from '../src/assets/salad.png';
import bacon from '../src/assets/bcn.png';
import type { Ingredient } from './types';

export const INGREDIENTS: Ingredient[] = [
  { name: 'Meat', price: 80, image: meatImage },
  { name: 'Cheese', price: 50, image: cheese },
  { name: 'Salad', price: 10, image: salad },
  { name: 'Bacon', price: 60, image: bacon },
];
