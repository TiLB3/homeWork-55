import TotalPrice from '../TotalPrice/TotalPrice.tsx';

interface Props {
  listOfIngredients: string[];
  totalPrice: number;
}

const Burger: React.FC<Props> = ({ listOfIngredients, totalPrice }) => {
  return (
    <div className={'burger-wrapper'}>
      <div className="Burger">
        <div className="BreadTop">
          <div className="Seeds1"></div>
          <div className="Seeds2"></div>
        </div>
        {listOfIngredients.map((item, index) => (
          <div
            key={Date.now() + index}
            className={item}
          ></div>
        ))}
        <div className="BreadBottom"></div>
      </div>
      <TotalPrice totalPrice={totalPrice} />
    </div>
  );
};

export default Burger;