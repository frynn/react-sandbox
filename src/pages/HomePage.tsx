import { useNavigate } from "react-router";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home page</h1>
      <button onClick={() => navigate("/search")}>Компонент "Поиск"</button>
      <button onClick={() => navigate("/stopwatch")}>
        Компонент "Секундомер"
      </button>
      <button onClick={() => navigate("/selects")}>
        Компонент "Зависимые селекты"
      </button>
      <button onClick={() => navigate("/scroll")}>
        Комопнент "Infinite Scroll"
      </button>
      <button onClick={() => navigate("/nested-comments")}>
        Комопнент "Nested Comments"
      </button>
      <button onClick={() => navigate("/zustand-cart")}>
        Компонент "Zustand Cart"
      </button>
    </div>
  );
}
