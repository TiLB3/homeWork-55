import type { MouseEventHandler } from 'react';
import '../Button/Button.css';

interface Props {
  calcIngredientSum: MouseEventHandler;
  name?: string;
  image: string;
}

const Button: React.FC<Props> = ({ name, image, calcIngredientSum }) => {
  return (
    <button
      className={'ingredient-btn'}
      onClick={calcIngredientSum}
    >
      <img
        src={image}
        alt={name}
      />
      {name}
    </button>
  );
};

export default Button;