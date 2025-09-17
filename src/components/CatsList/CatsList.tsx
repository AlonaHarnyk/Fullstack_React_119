import cats from "../../cats.json";
import CatInfo from "../CatInfo/CatInfo";

const CatsList = () => {
  return (
    <ul>
      {cats.map((cat) => (
        <li key={cat.id}>
            <CatInfo cat={cat} />
        </li>
      ))}
    </ul>
  );
};

export default CatsList;
