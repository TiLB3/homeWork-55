import type {Ingredient, IngredientState} from "../../types";
import IngredientBlock from "./IngredientBlock/IngredientBlock.tsx";

interface Props {
  INGREDIENTS: Ingredient[];
  deleteOneIngredient: (nameOfIngredient: string) => void;
  ingredients: IngredientState[];
  addIngredient: (nameOfIngredient: string) => void;
}

const IngredientBlocks: React.FC<Props> = ({INGREDIENTS, deleteOneIngredient,ingredients,addIngredient}) => {
  return (
    <div className={"ingredients-wrapper"}>
      {INGREDIENTS.map((ingredient, index) => (
        <IngredientBlock
          key={index}
          image={ingredient.image}
          name={ingredient.name}
          count={ingredients[index].count}
          deleteOneIngredient={() => deleteOneIngredient(ingredient.name)}
          addIngredient={addIngredient}
        />))
      }
    </div>
  );
};

export default IngredientBlocks;