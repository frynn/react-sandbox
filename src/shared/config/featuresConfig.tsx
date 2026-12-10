import type { ReactNode } from "react";
import LiveSearch from "../../feature/live-search/LiveSearch";
import Stopwatch from "../../feature/stopwatch/Stopwatch";
import DependentSelect from "../../feature/dependent-select/DependentSelect";
import InfiniteScroll from "../../feature/infinite-scroll/InfiniteScroll";
import NestedComments from "../../feature/nested-comments/NestedComments";
import { MOCK_COMMENTS } from "../../feature/nested-comments/mockComments";
import CartDemo from "../../feature/zustand-cart/ui/CartDemo";
import CardApplicationForm from "../../feature/react-hook-form-zod/CardApplicationForm";
import PostsWithQuery from "../../feature/tan-stack-query/PostsWithQuery";

export type FeatureConfig = {
  path: string;
  title: string;
  description: string;
  element: ReactNode;
};

export const FEATURES_CONFIG: FeatureConfig[] = [
  {
    path: "/search",
    title: "Live Search",
    description: "Debounce + AbortController против гонки запросов",
    element: <LiveSearch />,
  },
  {
    path: "/stopwatch",
    title: "Секундомер",
    description: "useEffect + setInterval + круги",
    element: <Stopwatch />,
  },
  {
    path: "/selects",
    title: "Зависимые селекты",
    description: "Производное состояние без лишних useEffect",
    element: <DependentSelect />,
  },
  {
    path: "/scroll",
    title: "Infinite Scroll",
    description: "Пагинация на IntersectionObserver",
    element: <InfiniteScroll />,
  },
  {
    path: "/nested-comments",
    title: "Древовидные комментарии",
    description: "Рекурсивный рендер вложенных веток",
    element: (
      <div>
        <h2>Древовидные комментарии</h2>
        {MOCK_COMMENTS.map((c) => (
          <NestedComments key={c.id} comment={c} />
        ))}
      </div>
    ),
  },
  {
    path: "/zustand-cart",
    title: "Корзина на Zustand",
    description: "Глобальный стор с селекторами",
    element: <CartDemo />,
  },
  {
    path: "/react-form",
    title: "Анкета (RHF + Zod)",
    description: "Валидация схемой без лишних ререндеров",
    element: <CardApplicationForm />,
  },
  {
    path: "/tan-stack-query",
    title: "TanStack Query posts",
    description: "Подгружаем посты с пагинацией через TanStack Query",
    element: <PostsWithQuery />,
  },
];
