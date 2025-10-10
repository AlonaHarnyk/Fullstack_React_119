import type { DebouncedState } from "use-debounce";
import css from "./SearchBox.module.css";

interface Props {
  onSearch: DebouncedState<(search: string) => void>,
  searchQuery: string;
}

export default function SearchBox({ onSearch, searchQuery }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <input type="text" defaultValue={searchQuery} className={css.searchInput} onChange={handleChange} />
  );
}
