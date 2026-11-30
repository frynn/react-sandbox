import { Route, Routes } from "react-router";
import "./App.css";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import LiveSearch from "./feature/live-search/LiveSearch";
import Stopwatch from "./feature/stopwatch/Stopwatch";
import DependentSelect from "./feature/dependent-select/DependentSelect";
import InifiniteScroll from "./feature/infinite-scroll/InfiniteScroll";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/*" element={<NotFoundPage />} />
        <Route path="/search" element={<LiveSearch />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/selects" element={<DependentSelect />} />
        <Route path="/scroll" element={<InifiniteScroll />} />
      </Routes>
    </>
  );
}

export default App;
