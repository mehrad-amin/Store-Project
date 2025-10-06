import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { Link } from "react-router-dom";
import { useCard } from "../context/CardContext";
import styles from "./layout.module.css";
function Layout({ children }) {
  const [state] = useCard();
  return (
    <>
      <header className={styles.header}>
        <Link to="/products">Shop</Link>
        <Link to="/checkout">
          <div>
            <PiShoppingCartSimpleBold />
            {!!state.itemCounter && (
              <span className={styles.span}>{state.itemCounter}</span>
            )}
          </div>
        </Link>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>Developed by Mehrad</p>
      </footer>
    </>
  );
}

export default Layout;
