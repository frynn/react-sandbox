import { Link, Outlet, useLocation } from "react-router";

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #ddd",
          paddingBottom: "12px",
          marginBottom: "24px",
        }}
      >
        <strong>React Sandbox</strong>
        {!isHome && <Link to="/">← Вернуться к списку задач</Link>}
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
