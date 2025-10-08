import { addTask } from "../../services/taskService";
import type { NewTaskData } from "../../types/task";
import css from "./TaskForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface FormProps {
  onClose: () => void;
}

export default function TaskForm({ onClose }: FormProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (newTaskData: NewTaskData) => addTask(newTaskData),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
      onClose();
    },
  });

  const handleSubmit = (formData: FormData) => {
    mutate({ text: formData.get("text") as string });
  };

  return (
    <form className={css.form} action={handleSubmit}>
      <label className={css.label}>
        Task text
        <textarea name="text" className={css.input} rows={5}></textarea>
      </label>

      <button type="submit" className={css.button}>
        {isPending ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
}
