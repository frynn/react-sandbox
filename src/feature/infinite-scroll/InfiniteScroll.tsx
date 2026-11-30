import { useEffect, useState, useRef } from "react";
import type { Post } from "./post";

export default function InifiniteScroll() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [skip, setSkip] = useState<number>(0);
  const [isLoading, setIsloading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const observerTarget = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function getMorePosts() {
      setIsloading(true);
      try {
        const response = await fetch(
          `https://dummyjson.com/posts?limit=10&skip=${skip}`,
        );
        const data = await response.json();

        if (skip + data.posts.length >= data.total || data.posts.length === 0) {
          setHasMore(false);
        }
        setPosts((prev) => [...prev, ...data.posts]);
      } catch (err) {
        console.error(err);
      } finally {
        setIsloading(false);
      }
    }

    getMorePosts();
  }, [skip]);

  useEffect(() => {
    if (!hasMore || isLoading) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setSkip((prev) => prev + 10);
      }
    });

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  return (
    <div>
      {posts.map((post) => (
        <div className="" key={post.id}>
          <h3>{post.title}</h3>
          <span>👍 {post.reactions.likes}</span>
        </div>
      ))}
      <div ref={observerTarget} style={{ height: "20px" }} />
      {isLoading && <p>Загрузка новых постов...</p>}
      {!hasMore && <p>Вы прочитали все посты!</p>}
    </div>
  );
}
