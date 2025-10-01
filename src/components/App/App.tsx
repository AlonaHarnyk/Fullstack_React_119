import { useQuery, keepPreviousData } from "@tanstack/react-query";
// import { fetchPerson } from "../../services/swapiService";
import { useState } from "react";
import ArticleList from "../ArticleList";
import SearchForm from "../SearchForm";
import { fetchArticles } from "../../services/articleService";
import ReactPaginate from "react-paginate";
import css from "../Pagination/Pagination.module.css";

export default function App() {
  const [topic, setTopic] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const [count, setCount] = useState(0)
  // const { data, isLoading, isError, refetch } = useQuery({
  //   queryKey: ["person", count],
  //   queryFn: () => fetchPerson(count),
  //   retry: false,
  //   enabled: count > 0
  // });

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["articles", topic, currentPage],
    queryFn: () => fetchArticles(topic, currentPage),
    enabled: topic.trim().length > 0,
    placeholderData: keepPreviousData
  });

  const handleSubmit = (topic: string) => {
    setTopic(topic);
    setCurrentPage(1)
  };

  const totalPages = data?.nbPages ?? 0;

  return (
    <>
      <h1>TanStack Query</h1>
      {/* <button onClick={() => setCount(count + 1)}>Fetch persom with id {count}</button>
      <button onClick={() => refetch()}>Refetch</button>
      {isLoading && <p>Loading..</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
      {isError && <p>Whoops, it's error!</p>} */}
      <SearchForm onSubmit={handleSubmit} />
      {data && data.hits.length > 0 && <ArticleList items={data.hits} />}
      {/* <button onClick={() => setCurrentPage(currentPage + 1)}>Load more</button> */}
      {isSuccess && (
        <ReactPaginate
          breakLabel="..."
          nextLabel=">"
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          pageRangeDisplayed={5}
          pageCount={totalPages}
          previousLabel="<"
          containerClassName={css.pagination}
          activeClassName={css.active}
          marginPagesDisplayed={1}
          renderOnZeroPageCount={null}
          forcePage={currentPage - 1}
        />
      )}
      {isLoading && <p>Loading..</p>}
      {isError && <p>Whoops, it's error!</p>}
    </>
  );
}
