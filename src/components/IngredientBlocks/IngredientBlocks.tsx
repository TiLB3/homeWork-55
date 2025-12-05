import type {Ingredient, IngredientState} from "../../types";
import IngredientBlock from "./IngredientBlock/IngredientBlock.tsx";

interface Props {
  INGREDIENTS: Ingredient[];
  deleteOneIngredient: (nameOfIngredient: string) => void;
  ingredients: IngredientState[];
}

const IngredientBlocks: React.FC<Props> = ({INGREDIENTS, deleteOneIngredient,ingredients}) => {
  return (
    <>
      {INGREDIENTS.map((ingredient, index) => (
        <IngredientBlock
          key={index}
          image={ingredient.image}
          name={ingredient.name}
          count={ingredients[index].count}
          deleteOneIngredient={() => deleteOneIngredient(ingredient.name)}
        />))
      }
    </>
  );
};

export default IngredientBlocks;