import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { PostsResponse } from "../infinite-scroll/post";

export default function PostsWithQuery() {
  const [page, setPage] = useState<number>(1);
  const { data, isLoading, isError, error, isFetching } =
    useQuery<PostsResponse>({
      queryKey: ["posts", page],
      queryFn: async () => {
        const skip = (page - 1) * 10;
        const res = await fetch(
          `https://dummyjson.com/posts?limit=10&skip=${skip}`,
        );
        if (!res.ok) throw new Error("Ошибка загрузки постов");
        console.log();
        return res.json();
      },
    });

  if (isLoading) return <p>Загрузка страницы...</p>;
  if (isError) return <p style={{ color: "red" }}>Ошибка: {error.message}</p>;

  return (
    <div>
      <h2>
        Посты (Страница {page}) {isFetching && <span>Фетчу...</span>}
      </h2>

      <div>
        {data?.posts.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <span>Reactions: {item.reactions.likes}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Предыдущая
        </button>

        <span>Страница {page}</span>

        <button
          disabled={!data || page * 10 >= data.total}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Следующая
        </button>
      </div>
    </div>
  );
}
