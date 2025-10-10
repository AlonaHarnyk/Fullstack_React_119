import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import TaskList from "../TaskList/TaskList";
import Modal from "../Modal/Modal";
import TaskForm from "../TaskForm/TaskForm";
import { getTasks } from "../../services/taskService";
import css from "./App.module.css";
import SearchBox from "../SearchBox/SearchBox";

const useToggle = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);

  const close = () => setIsOpen(false);

  return { isOpen, open, close };
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["tasks", searchQuery],
    queryFn: () => getTasks(searchQuery),
  });

  // const [isModalOpen, setIsModalOpen] = useState(false);

  // const openModal = () => setIsModalOpen(true);

  // const closeModal = () => setIsModalOpen(false);

  const { isOpen, open, close } = useToggle();
  // const {
  //   isOpen: isModalOpen,
  //   open: openModal,
  //   close: closeModal,
  // } = useToggle();

  // const handleSearch = useDebouncedCallback((search: string) => {
  //   setSearchQuery(search);
  // }, 300);

  const handleSearch = useDebouncedCallback(setSearchQuery, 1000);


  return (
    <div className={css.container}>
      <header className={css.header}>
        <SearchBox onSearch={handleSearch} searchQuery={searchQuery} />
        <button className={css.createButton} onClick={open}>
          Create task
        </button>
      </header>
      {isLoading && <strong className={css.loading}>Loading tasks...</strong>}
      {data && !isLoading && <TaskList tasks={data} />}
      {isOpen && (
        <Modal onClose={close}>
          <TaskForm onSuccess={close} />
        </Modal>
      )}
    </div>
  );
}

  // function isEmpty<T>(obj: T): boolean {
  //   let result = false;
  //   if (Array.isArray(obj) && obj.length === 0) {
  //     result = true;
  //   } else if (
  //     typeof obj === "object" &&
  //     obj !== null &&
  //     Object.keys(obj).length === 0
  //   ) {
  //     return true;
  //   }
  //   return result;
  // }

  // console.log(isEmpty({}));
  // console.log(isEmpty({ a: 1 }));
  // console.log(isEmpty([]));
  // console.log(isEmpty([1]));
  // console.log(isEmpty(1));