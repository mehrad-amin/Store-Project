import BasketCard from "../components/BasketCard";
import BasketSidebar from "../components/BasketSidebar";
import { useCard } from "../context/CardContext";
import styles from "./checkout.module.css";

function CheckoutPage() {
  const [state, dispatch] = useCard();
  console.log("state", state);
  const clickHandler = (type, data) => {
    dispatch({ type, payload: data });
  };
  if (!state.itemCounter) {
    return (
      <div className={styles.container}>
        <p>Empty</p>
      </div>
    );
  }
  return (
    <div className={styles.container}>
      <BasketSidebar data={state} clickHandler={clickHandler} />
      <div className={styles.products}>
        {state.selectedItem.map((products) => (
          <BasketCard
            key={products.id}
            data={products}
            clickHandler={clickHandler}
          />
        ))}
      </div>
    </div>
  );
}

export default CheckoutPage;
