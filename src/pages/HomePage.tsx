import { Link } from "react-router";

type FeatureRoute = {
  path: string;
  label: string;
};

const FEATURES: FeatureRoute[] = [
  { path: "/search", label: 'Компонент "Поиск"' },
  { path: "/stopwatch", label: 'Компонент "Секундомер"' },
  { path: "/selects", label: 'Компонент "Зависимые селекты"' },
  { path: "/scroll", label: 'Компонент "Infinite Scroll"' },
  { path: "/nested-comments", label: 'Компонент "Nested Comments"' },
  { path: "/zustand-cart", label: 'Компонент "Zustand Cart"' },
  { path: "/react-form", label: 'Компонент "RHF + Zod"' },
];

export default function HomePage() {
  return (
    <div>
      <h1>Home page</h1>
      <nav style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {FEATURES.map((feature) => (
          <Link key={feature.path} to={feature.path}>
            {feature.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
