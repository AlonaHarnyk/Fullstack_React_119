import styles from './CatInfo.module.css'
import clsx from 'clsx'


interface CatInfo {
  image: string;
  name: string;
  age: number;
  email: string;
  available: boolean;
}

interface CatInfoProps {
  cat: CatInfo;
}

const CatInfo = ({
  cat: { name, image, email, age, available },
}: CatInfoProps) => {

  return (
    <div className={clsx(styles.card, available ? styles.available : styles.taken)}>
      <img src={image} alt="cats photo" width={200} />
      <h3 className={styles.name}>{name}</h3>
      <p>Age: {age}</p>
      <p className={styles.email}>Email: {email}</p>
      {/* {available && <p>AVAILABLE!!!</p>} */}
      <p>Is available: {available ? "Yes" : "No"}</p>
    </div>
  );
};

export default CatInfo;
