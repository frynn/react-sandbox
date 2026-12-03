import { useCartStore } from "../useCartStore";
import styles from "./CartStyle.module.css";

export default function CartList() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const deleteProduct = useCartStore((state) => state.removeItem);

  return (
    <div>
      <h1> Корзина</h1>
      <h2>Добавленные товары:</h2>
      {items.length !== 0 ? (
        <div className={styles.productCard}>
          {items.map((item) => (
            <div key={item.id}>
              <h2>{item.title}</h2>
              <p>Количество: {item.quantity}</p>
              <b>{item.price}</b>
              <button onClick={() => deleteProduct(item.id)}>
                Удалить товар
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>Товаров нет в корзине</p>
      )}
      <button disabled={items.length === 0} onClick={() => clearCart()}>
        Очистить корзину
      </button>
    </div>
  );
}
