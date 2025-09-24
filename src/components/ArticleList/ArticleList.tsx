import type { Article } from "../../types";
import css from "./ArticleList.module.css";

interface Props {
  items: Article[]
}

export default function ArticleList({ items }: Props) {
  return (
    <ul className={css.list}>
      {items.map((item) => (
        <li key={item.objectID}>
          <a className={css.link} href={item.url} target="_blank">
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
