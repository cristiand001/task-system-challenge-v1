import axios from "axios";
import { Task, CreateTaskDTO, UpdateTaskDTO } from "../types/task";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/tasks";
export const api = {
  // Get all tasks
  getTasks: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: string;
  }) => {
    const { data } = await axios.get(API_URL, { params });
    return data;
  },

  // Get task by ID
  getTask: async (id: string): Promise<Task> => {
    const { data } = await axios.get(`${API_URL}/${id}`);
    return data;
  },

  // Create task
  createTask: async (task: CreateTaskDTO): Promise<Task> => {
    const { data } = await axios.post(API_URL, task);
    return data;
  },

  // Update task
  updateTask: async (id: string, task: UpdateTaskDTO): Promise<Task> => {
    const { data } = await axios.put(`${API_URL}/${id}`, task);
    return data;
  },

  // Delete task
  deleteTask: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },
};
