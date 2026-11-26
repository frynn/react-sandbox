import { useNavigate } from "react-router";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home page</h1>
      <button onClick={() => navigate("/search")}>Компонент Поиска</button>
      <button onClick={() => navigate("/stopwatch")}>
        Компонент "Секундомер"
      </button>
    </div>
  );
}
