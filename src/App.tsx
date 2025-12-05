import "./App.css"
import {INGREDIENTS} from "./globalConstants.ts";
import {useState} from "react";
import type {IngredientState} from "./types";
import IngredientBlocks
  from "./components/IngredientBlocks/IngredientBlocks.tsx";

const App = () => {
  const [ingredients, setIngredients] = useState<IngredientState[]>([
    {name: 'Meat', count: 0},
    {name: 'Cheese', count: 0},
    {name: 'Salad', count: 0},
    {name: 'Bacon', count: 0},
  ]);

  const [totalPrice, setTotalPrice] = useState(30);

  const deleteOneIngredient = (nameOfIngredient: string) => {
    const indexOfIngredient = ingredients.findIndex(({name}) => name === nameOfIngredient);

    if (ingredients[indexOfIngredient].count > 0) {
      const newIngredients = [...ingredients];
      const newIngredient = {...newIngredients[indexOfIngredient]};
      newIngredient.count--;
      newIngredients[indexOfIngredient] = newIngredient

      setIngredients(newIngredients);
    }
  }

  return (
    <>
      <div className="container">
        <IngredientBlocks
          ingredients={ingredients}
          INGREDIENTS={INGREDIENTS}
          deleteOneIngredient={deleteOneIngredient}
        />

        <div className="Burger">
          <div className="BreadTop">
            <div className="Seeds1"></div>
            <div className="Seeds2"></div>
          </div>
          <div className="Salad"></div>
          <div className="Cheese"></div>
          <div className="Meat"></div>
          <div className="BreadBottom"></div>
        </div>
      </div>
    </>
  )
};

export default App
