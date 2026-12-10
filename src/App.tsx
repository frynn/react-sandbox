import { Route, Routes } from "react-router";
import "./App.css";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import { FEATURES_CONFIG } from "./shared/config/featuresConfig";
import { MainLayout } from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        {FEATURES_CONFIG.map((feature) => (
          <Route
            key={feature.path}
            path={feature.path}
            element={feature.element}
          />
        ))}
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
