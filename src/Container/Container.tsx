import IngredientBlocks
  from '../components/IngredientBlocks/IngredientBlocks.tsx';
import { INGREDIENTS } from '../globalConstants.ts';
import Burger from '../components/Burger/Burger.tsx';
import type { IngredientState } from '../types';
import { useState } from 'react';

const Container = () => {
  const [ingredients, setIngredients] = useState<IngredientState[]>([
    { name: 'Meat', count: 0 },
    { name: 'Cheese', count: 0 },
    { name: 'Salad', count: 0 },
    { name: 'Bacon', count: 0 },
  ]);

  const [listOfIngredients, setlistOfIngredients] = useState<string[]>([]);

  const [totalPrice, setTotalPrice] = useState(30);

  const getTotalPrice = (ingredients: IngredientState[]) => {
    setTotalPrice(30 + INGREDIENTS.reduce((acc, item, index) => {
      if (ingredients[index].count > 0) acc += item.price * ingredients[index].count;

      return acc;
    }, 0));

  };

  const calcIngredient = (operation: string, nameOfIngredient: string) => {
    const indexOfIngredient = ingredients.findIndex(({ name }) => name === nameOfIngredient);
    const newIngredients = [...ingredients];
    const newIngredient = { ...newIngredients[indexOfIngredient] };
    if (operation === '-') {
      newIngredient.count--;
      newIngredient.count = newIngredient.count < 0 ? 0 : newIngredient.count;

    } else if (operation === '+') {
      newIngredient.count++;
    } else {
      console.log('not found this operations');
      return;
    }

    newIngredients[indexOfIngredient] = newIngredient;
    const newListOfIngredients: string[] = [];
    newIngredients.forEach((item) => {
      for (let i = 0; i < item.count; i++) {
        newListOfIngredients.push(item.name);
      }
    });

    setIngredients(newIngredients);
    getTotalPrice(newIngredients);
    setlistOfIngredients(newListOfIngredients);
  };

  return (
    <div className="container">
      <IngredientBlocks
        ingredients={ingredients}
        INGREDIENTS={INGREDIENTS}
        calcIngredient={calcIngredient}
      />

      <Burger
        listOfIngredients={listOfIngredients}
        totalPrice={totalPrice}
      />
    </div>
  );
};

export default Container;