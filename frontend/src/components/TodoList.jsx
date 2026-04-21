import { useState, useEffect } from "react";
import { getAllTodos } from "../services/api";
import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";

function TodoList({ refreshTrigger }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState("all"); // all | active | completed

  useEffect(() => {
    fetchTodos();
  }, [refreshTrigger]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getAllTodos();
      setTodos(response.data.data);
    } catch (err) {
      setError("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (updatedTodo) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleTodoUpdated = (updatedTodo) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
    );
    setEditingTodo(null);
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.is_completed;
    if (filter === "completed") return todo.is_completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.is_completed).length;
  const activeCount = todos.filter((t) => !t.is_completed).length;

  if (loading) return <div className="loading">Loading todos...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="todo-list-container">
      {/* Stats */}
      <div className="todo-stats">
        <span>Total: {todos.length}</span>
        <span>Active: {activeCount}</span>
        <span>Completed: {completedCount}</span>
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button
          onClick={() => setFilter("all")}
          className={`btn filter-btn ${filter === "all" ? "active" : ""}`}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`btn filter-btn ${filter === "active" ? "active" : ""}`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`btn filter-btn ${
            filter === "completed" ? "active" : ""
          }`}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* Todo Items */}
      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>No todos found! Add one above ☝️</p>
        </div>
      ) : (
        <div className="todo-list">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingTodo && (
        <EditTodo
          todo={editingTodo}
          onTodoUpdated={handleTodoUpdated}
          onCancel={() => setEditingTodo(null)}
        />
      )}
    </div>
  );
}

export default TodoList;