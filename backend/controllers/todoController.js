const todoModel = require("../models/todoModel");

// GET all todos
const getAllTodos = async (req, res) => {
  try {
    const todos = await todoModel.getAllTodos();
    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch todos",
      error: error.message,
    });
  }
};

// GET single todo
const getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await todoModel.getTodoById(parseInt(id));

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch todo",
      error: error.message,
    });
  }
};

// POST create todo
const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const newTodo = await todoModel.createTodo(
      title.trim(),
      description ? description.trim() : ""
    );

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: newTodo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create todo",
      error: error.message,
    });
  }
};

// PUT update todo
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const existingTodo = await todoModel.getTodoById(parseInt(id));
    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const updatedTodo = await todoModel.updateTodo(
      parseInt(id),
      title.trim(),
      description ? description.trim() : "",
      is_completed !== undefined ? is_completed : existingTodo.is_completed
    );

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update todo",
      error: error.message,
    });
  }
};

// PATCH toggle complete
const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_completed } = req.body;

    const existingTodo = await todoModel.getTodoById(parseInt(id));
    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const updatedTodo = await todoModel.toggleTodo(parseInt(id), is_completed);

    res.status(200).json({
      success: true,
      message: "Todo status updated",
      data: updatedTodo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to toggle todo",
      error: error.message,
    });
  }
};

// DELETE todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const existingTodo = await todoModel.getTodoById(parseInt(id));
    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    await todoModel.deleteTodo(parseInt(id));

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete todo",
      error: error.message,
    });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};