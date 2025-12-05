import "./App.css"
import {INGREDIENTS} from "./globalConstants.ts";
import {useState} from "react";
import type {IngredientState} from "./types";
import IngredientBlocks
  from "./components/IngredientBlocks/IngredientBlocks.tsx";
import TotalPrice from "./components/TotalPrice/TotalPrice.tsx";

const App = () => {
  const [ingredients, setIngredients] = useState<IngredientState[]>([
    {name: 'Meat', count: 0},
    {name: 'Cheese', count: 0},
    {name: 'Salad', count: 0},
    {name: 'Bacon', count: 0},
  ]);

  const [listOfIngridients, setListOfIngridients] = useState<string[]>([]);

  const [totalPrice, setTotalPrice] = useState(30);

  const getTotalPrice = (ingredients: IngredientState[]) => {
    setTotalPrice(30 + INGREDIENTS.reduce((acc, item, index) => {
      if (ingredients[index].count > 0) acc += item.price * ingredients[index].count;

      return acc
    }, 0));

  }

  const deleteOneIngredient = (nameOfIngredient: string) => {
    const indexOfIngredient = ingredients.findIndex(({name}) => name === nameOfIngredient);

    if (ingredients[indexOfIngredient].count > 0) {
      const newIngredients = [...ingredients];
      const newIngredient = {...newIngredients[indexOfIngredient]};
      newIngredient.count--;
      newIngredients[indexOfIngredient] = newIngredient

      setIngredients(newIngredients);
      getTotalPrice(newIngredients);
    }
  }

  const addIngredient = (nameOfIngredient: string) => {
    const indexOfIngredient = ingredients.findIndex(({name}) => name === nameOfIngredient);
    const newIngredients = [...ingredients];
    const newIngredient = {...newIngredients[indexOfIngredient]};
    newIngredient.count++;
    newIngredients[indexOfIngredient] = newIngredient

    setIngredients(newIngredients);
    getTotalPrice(newIngredients);
  }

  return (
    <>
      <div className="container">
        <IngredientBlocks
          ingredients={ingredients}
          INGREDIENTS={INGREDIENTS}
          deleteOneIngredient={deleteOneIngredient}
          addIngredient={addIngredient}
        />


        <div className={"burger-wrapper"}>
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
          <TotalPrice totalPrice={totalPrice} />
        </div>

      </div>
    </>
  )
};

export default App
