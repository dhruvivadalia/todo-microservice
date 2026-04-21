const express = require("express");
const router = express.Router();
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
} = require("../controllers/todoController");

// GET    /api/todos         - Get all todos
// GET    /api/todos/:id     - Get single todo
// POST   /api/todos         - Create todo
// PUT    /api/todos/:id     - Update todo
// PATCH  /api/todos/:id     - Toggle complete
// DELETE /api/todos/:id     - Delete todo

router.get("/", getAllTodos);
router.get("/:id", getTodoById);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.patch("/:id/toggle", toggleTodo);
router.delete("/:id", deleteTodo);

module.exports = router;