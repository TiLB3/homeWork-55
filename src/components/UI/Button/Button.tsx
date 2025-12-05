import '../Button/Button.css'
import type {MouseEventHandler} from "react";

interface Props {
  img: string;
  name?: string;
  addIngredient: MouseEventHandler
}

const Button: React.FC<Props> = ({img, name,addIngredient}) => {
  return (
    <button className={"ingredient-btn"} onClick={addIngredient}>
      <img
        src={img}
        alt={name}
      />
      {name}
    </button>
  );
};

export default Button;