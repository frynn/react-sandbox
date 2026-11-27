import { Route, Routes } from "react-router";
import "./App.css";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import LiveSearch from "./feature/live-search/LiveSearch";
import Stopwatch from "./feature/stopwatch/Stopwatch";
import DependentSelect from "./feature/dependent-select/DependentSelect";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/*" element={<NotFoundPage />} />
        <Route path="/search" element={<LiveSearch />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/selects" element={<DependentSelect />} />
      </Routes>
    </>
  );
}

export default App;
