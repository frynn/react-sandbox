import { Link } from "react-router";
import { FEATURES_CONFIG } from "../shared/config/featuresConfig";

export default function HomePage() {
  return (
    <div>
      <h1>Мой полигон задач</h1>
      <div style={{ display: "grid", gap: "12px" }}>
        {FEATURES_CONFIG.map((feature) => (
          <Link
            key={feature.path}
            to={feature.path}
            style={{
              padding: "16px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <h3 style={{ margin: "0 0 6px 0" }}>{feature.title}</h3>
            <p style={{ margin: 0, color: "#666" }}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
