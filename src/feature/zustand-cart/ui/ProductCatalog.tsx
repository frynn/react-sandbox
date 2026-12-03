import { useCartStore, type CartItem } from "../useCartStore";
import styles from "./CartStyle.module.css";

type ProductsCatalog = Omit<CartItem, "quantity">;
const products: ProductsCatalog[] = [
  { id: "1", title: "Подписка Pro", price: 299 },
  { id: "2", title: "Страховка путешествий", price: 500 },
  { id: "3", title: "Кэшбэк-пакет", price: 150 },
];

export default function ProductCatalog() {
  const addToCart = useCartStore((state) => state.addItem);

  return (
    <>
      <h1>Каталог</h1>
      {products.map((item) => (
        <div className={styles.productCard} key={item.id}>
          <h2>{item.title}</h2>
          <p>Некоторое описание товара, которое тут должно быть</p>
          <p>
            <b>{item.price}</b>
          </p>
          <button onClick={() => addToCart(item)}>Добавить</button>
        </div>
      ))}
    </>
  );
}
