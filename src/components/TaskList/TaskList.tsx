import { deleteTask, updateTask } from "../../services/taskService";
import type { Task, TaskUpdateData } from "../../types/task";
import css from "./TaskList.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps) {
  const queryClient = useQueryClient();

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
    // onSuccess(deletedTask) {
    //   queryClient.setQueryData<Task[]>(["tasks"], (prevTasks) => {
    //     if (!prevTasks) return [];
    //     return prevTasks.filter((task) => task.id !== deletedTask.id);
    //   });
    // },
  });

  const { mutate: updateMutate } = useMutation({
    mutationFn: (taskUpdateData: TaskUpdateData) => updateTask(taskUpdateData),
    // onSuccess() {
    //   queryClient.invalidateQueries({
    //     queryKey: ["tasks"],
    //   });
    // },
    onSuccess(updatedTask) {
      queryClient.setQueryData<Task[]>(["tasks"], (prevTasks) => {
        if (!prevTasks) return [];
        return prevTasks.map((task) =>
          updatedTask.id === task.id ? updatedTask : task
        );
      });
    },
  });

  const handleDelete = (taskId: string) => {
    deleteMutate(taskId);
  };

  const handleUpdate = (task: Task) => {
    updateMutate({
      id: task.id,
      completed: !task.completed,
    });
  };

  return (
    <ul className={css.list}>
      {tasks.map((task) => (
        <li key={task.id} className={css.item}>
          <input
            type="checkbox"
            defaultChecked={task.completed}
            className={css.checkbox}
            onChange={() => handleUpdate(task)}
          />
          <span className={css.text}>{task.text}</span>
          <button
            type="button"
            onClick={() => handleDelete(task.id)}
            className={css.button}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
