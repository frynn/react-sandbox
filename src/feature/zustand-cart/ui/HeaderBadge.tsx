import { useCartStore } from "../useCartStore";

export default function HeaderBadge() {
  const cartItems = useCartStore((state) => state.items);
  const totalCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return <p>В корзине:{totalCount}шт.</p>;
}
