import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all todos
export const getAllTodos = () => API.get("/todos");

// Get single todo
export const getTodoById = (id) => API.get(`/todos/${id}`);

// Create todo
export const createTodo = (data) => API.post("/todos", data);

// Update todo
export const updateTodo = (id, data) => API.put(`/todos/${id}`, data);

// Toggle complete
export const toggleTodo = (id, is_completed) =>
  API.patch(`/todos/${id}/toggle`, { is_completed });

// Delete todo
export const deleteTodo = (id) => API.delete(`/todos/${id}`);