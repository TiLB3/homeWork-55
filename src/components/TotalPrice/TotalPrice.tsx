interface Props {
  totalPrice: number;
}

const TotalPrice:React.FC<Props> = ({ totalPrice }) => {
  return (
    <h1 className={'total-price'}>Price: {totalPrice}</h1>
  );
};

export default TotalPrice;