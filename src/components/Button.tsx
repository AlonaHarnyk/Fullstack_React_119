interface Props {
  handleClick: () => void;
  textContent: string;
}

export default function Button({ handleClick, textContent }: Props) {
  return (
    <>
      <button onClick={handleClick} type="button">
        {textContent}
      </button>
    </>
  );
}
