import axios from "axios";
import type { Article } from "../types";

interface FetchArticlesResponce {
  hits: Article[];
}

export const fetchArticles = async (topic: string) => {
  const {
    data: { hits },
  } = await axios.get<FetchArticlesResponce>(
    `https://hn.algolia.com/api/v1/search?query=${topic}`
  );
  return hits;
};
