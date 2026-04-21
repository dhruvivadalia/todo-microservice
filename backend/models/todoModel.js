const { sql, poolPromise } = require("../config/db");

// Get all todos
const getAllTodos = async () => {
  const pool = await poolPromise;
  const result = await pool.request().query(`
    SELECT id, title, description, is_completed, created_at, updated_at 
    FROM todos 
    ORDER BY created_at DESC
  `);
  return result.recordset;
};

// Get single todo by ID
const getTodoById = async (id) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query("SELECT * FROM todos WHERE id = @id");
  return result.recordset[0];
};

// Create new todo
const createTodo = async (title, description) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("title", sql.NVarChar(255), title)
    .input("description", sql.NVarChar(500), description)
    .query(`
      INSERT INTO todos (title, description) 
      OUTPUT INSERTED.*
      VALUES (@title, @description)
    `);
  return result.recordset[0];
};

// Update todo
const updateTodo = async (id, title, description, is_completed) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .input("title", sql.NVarChar(255), title)
    .input("description", sql.NVarChar(500), description)
    .input("is_completed", sql.Bit, is_completed)
    .query(`
      UPDATE todos 
      SET title = @title, 
          description = @description, 
          is_completed = @is_completed,
          updated_at = GETDATE()
      OUTPUT INSERTED.*
      WHERE id = @id
    `);
  return result.recordset[0];
};

// Toggle complete status
const toggleTodo = async (id, is_completed) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .input("is_completed", sql.Bit, is_completed)
    .query(`
      UPDATE todos 
      SET is_completed = @is_completed,
          updated_at = GETDATE()
      OUTPUT INSERTED.*
      WHERE id = @id
    `);
  return result.recordset[0];
};

// Delete todo
const deleteTodo = async (id) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query("DELETE FROM todos OUTPUT DELETED.id WHERE id = @id");
  return result.recordset[0];
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};