import { Route, Routes } from "react-router";
import "./App.css";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import LiveSearch from "./feature/live-search/LiveSearch";
import Stopwatch from "./feature/Stopwatch/Stopwatch";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/*" element={<NotFoundPage />} />
        <Route path="/search" element={<LiveSearch />} />
        <Route path="/Stopwatch" element={<Stopwatch />} />
      </Routes>
    </>
  );
}

export default App;
