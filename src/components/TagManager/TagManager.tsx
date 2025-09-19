import { useState } from "react";
import css from "./TagManager.module.css";

const initialTags = [
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
  "Ideas",
  "Travel",
  "Finance",
  "Health",
  "Important",
  "Todo",
];

export default function TagManager() {
  const [tags, setTags] = useState<string[]>(initialTags);
  const [searchText, setSearchText] = useState("");

  const deleteTag = (tagName: string) => {
    setTags((prevTags) => prevTags.filter((tag) => tag !== tagName));
  };

  const updateSearchText = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const visibleTags = tags.filter(tag => tag.toLowerCase().includes(searchText.toLowerCase()))

  return (
    <>
      <label className={css.label}>
        Search tag:
        <input
          className={css.input}
          type="text"
          value={searchText}
          onChange={updateSearchText}
        />
      </label>
      <ul className={css.tagList}>
        {visibleTags.map((tag) => {
          return (
            <li className={css.tagItem} key={tag}>
              <span className={css.tagText}>{tag}</span>
              <button
                className={css.closeButton}
                onClick={() => deleteTag(tag)}
              >
                &times;
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
