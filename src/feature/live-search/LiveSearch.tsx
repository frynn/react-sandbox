import { useEffect, useState } from "react";

type Product = {
  id: string;
  title: string;
  price: number;
};

export default function LiveSearch() {
  const [query, setQuery] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>();

  useEffect(() => {
    if (query.trim() === "") {
      setProducts([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController(); //тут создаем контроллер

    async function getProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`, //важно исп. encodeURI, если вдруг будут пробелы
          { signal: controller.signal }, //коннект фетча с контроллером
        );
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        if (err instanceof Error) {
          //игнорим аборт еррор если запрос отменен
          if (err.name === "AbortError") return;
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    const timerId = setTimeout(() => {
      getProducts();
    }, 1000);

    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <h1>Search page</h1>
      <input
        type="text"
        name="search-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {products.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
