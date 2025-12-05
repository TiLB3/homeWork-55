import type { Ingredient, IngredientState } from '../../types';
import IngredientBlock from './IngredientBlock/IngredientBlock.tsx';

interface Props {
  INGREDIENTS: Ingredient[];
  ingredients: IngredientState[];
  calcIngredient: (operation: string , nameOfIngredient: string) => void;
}

const IngredientBlocks: React.FC<Props> = ({ INGREDIENTS, calcIngredient,ingredients }) => {
  return (
    <div className={'ingredients-wrapper'}>
      {INGREDIENTS.map((ingredient, index) => (
        <IngredientBlock
          key={index}
          image={ingredient.image}
          name={ingredient.name}
          count={ingredients[index].count}
          calcIngredientDiff={() => calcIngredient('-',ingredient.name)}
          calcIngredientSum={calcIngredient}
        />))
      }
    </div>
  );
};

export default IngredientBlocks;