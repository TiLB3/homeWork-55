import Button from "../../UI/Button/Button.tsx";
import type {MouseEventHandler} from "react";

interface Props {
  image: string;
  name: string;
  count: number;
  deleteOneIngredient: MouseEventHandler;
  addIngredient: (nameOfIngredient: string) => void;
}

const IngredientBlock: React.FC<Props> = ({image, name, count, deleteOneIngredient,addIngredient}) => {
  return (
    <div className="ingridient-block">
      <Button
        addIngredient={() => addIngredient(name)}
        img={image}
      />
      <span className={"ingredient-name"}>{name}</span>
      <span className={"ingredient-quantity"}>{count}</span>
      <button
        onClick={deleteOneIngredient}
        className={"btn-delete"}
        type={"button"}
      >Delete
      </button>
    </div>
  );
};

export default IngredientBlock;