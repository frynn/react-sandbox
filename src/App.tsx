import { Route, Routes } from "react-router";
import "./App.css";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import LiveSearch from "./feature/live-search/LiveSearch";
import Stopwatch from "./feature/stopwatch/Stopwatch";
import DependentSelect from "./feature/dependent-select/DependentSelect";
import InifiniteScroll from "./feature/infinite-scroll/InfiniteScroll";
import NestedComments from "./feature/nested-comments/NestedComments";
import { MOCK_COMMENTS } from "./feature/nested-comments/mockComments";
import CartDemo from "./feature/zustand-cart/ui/CartDemo";
import CardApplicationForm from "./feature/react-hook-form-zod/CardApplicationForm";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<LiveSearch />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/selects" element={<DependentSelect />} />
        <Route path="/scroll" element={<InifiniteScroll />} />
        <Route
          path="/nested-comments"
          element={MOCK_COMMENTS.map((comment) => (
            <NestedComments key={comment.id} comment={comment} />
          ))}
        />
        <Route path="/zustand-cart" element={<CartDemo />} />
        <Route path="/react-form" element={<CardApplicationForm />} />

        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
