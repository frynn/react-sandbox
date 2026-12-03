import CartList from "./CartList";
import HeaderBadge from "./HeaderBadge";
import ProductCatalog from "./ProductCatalog";
import styles from "./CartStyle.module.css";

export default function CartDemo() {
  return (
    <>
      <div className={styles.navSection}>
        <h1>Zustand - корзина</h1>
        <HeaderBadge />
      </div>
      <section className={styles.mainSection}>
        <div>
          <ProductCatalog />
        </div>
        <div>
          <CartList />
        </div>
      </section>
    </>
  );
}
