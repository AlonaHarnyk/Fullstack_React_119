import axios from "axios";
import type { NewTaskData, Task, TaskUpdateData } from "../types/task";

axios.defaults.baseURL = "https://62584f320c918296a49543e7.mockapi.io";

export const getTasks = async () => {
  const res = await axios.get<Task[]>("/tasks");
  return res.data;
};

export const addTask = async (newTaskData: NewTaskData) => {
  const res = await axios.post<Task>("/tasks", newTaskData);
  return res.data;
};

export const deleteTask = async (taskId: string) => {
  const res = await axios.delete<Task>(`/tasks/${taskId}`);
  return res.data;
};

export const updateTask = async (taskUpdateData: TaskUpdateData) => {
  const { id, ...dataForUpdate } = taskUpdateData;
  const res = await axios.put<Task>(`/tasks/${id}`, dataForUpdate);
  return res.data;
};
