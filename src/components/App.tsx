// https://hn.algolia.com/api/v1/search?query=

import ArticleList from "./ArticleList/ArticleList";
import SearchForm from "./SearchForm/SearchForm";
import { useState } from "react";
import type { Article } from "../types";
import { fetchArticles } from "../services/fetchArticles";

// import OrderForm from "./OrderForm/OrderForm";

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false)
  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const form = e.currentTarget;
  //   console.log(form);

  //   const formData = new FormData(form);
  //   console.log(formData)
  //   const username = formData.get("username");
  //   console.log("Username:", username);

  //   form.reset()
  // };

  // const handleSubmit = (formData: FormData) => {
  //   const username = formData.get("username") as string;
  //   console.log("Username:", username);
  // };

  const handleSearch = async (topic: string) => {
    try {
      setIsError(false)
      setIsLoading(true);
      const hits  = await fetchArticles(topic)
      setArticles(hits);
    } catch {
      setIsError(true)
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Forms and HTTP requests</h1>
      {/* <OrderForm />
      <OrderForm /> */}
      {/* <form action={handleSubmit}>
        <input name="username" type="text" />
        <button>Submit</button>
      </form> */}
      <SearchForm onSearch={handleSearch} />
      {articles.length > 0 && !isLoading && <ArticleList items={articles} />}
      {isLoading && <strong>LOADING...</strong>}
      {isError && <strong>Whoops, it's error...</strong>}
    </>
  );
}
