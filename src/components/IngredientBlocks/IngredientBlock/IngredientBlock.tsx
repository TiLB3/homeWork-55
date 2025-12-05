import type { MouseEventHandler } from 'react';
import Button from '../../UI/Button/Button.tsx';

interface Props {
  image: string;
  name: string;
  count: number;
  calcIngredientDiff: MouseEventHandler;
  calcIngredientSum: (operation: string , nameOfIngredient: string) => void;
}

const IngredientBlock: React.FC<Props> = ({ image, name, count, calcIngredientDiff,calcIngredientSum }) => {
  return (
    <div className="ingridient-block">
      <Button calcIngredientSum={() => calcIngredientSum('+',name)} image={image} />
      <span className={'ingredient-name'}>{name}</span>
      <span className={'ingredient-quantity'}>{count}</span>
      <button
        onClick={calcIngredientDiff}
        className={'btn-delete'}
        type={'button'}
      >Delete
      </button>
    </div>
  );
};

export default IngredientBlock;