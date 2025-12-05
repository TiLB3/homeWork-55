import '../Button/Button.css'

interface Props {
  img: string;
  name?: string;
}

const Button: React.FC<Props> = ({img, name}) => {
  return (
    <button className={"ingredient-btn"}>
      <img
        src={img}
        alt={name}
      />
      {name}
    </button>
  );
};

export default Button;