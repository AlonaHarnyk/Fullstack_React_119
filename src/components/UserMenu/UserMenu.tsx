const userName = "Jack";
import styles from './UserMenu.module.css'

const UserMenu = () => (
  <div>
    <p>Hello, <span className={styles.name}>{userName}</span></p>
    <button>Logout</button>
  </div>
);

export default UserMenu