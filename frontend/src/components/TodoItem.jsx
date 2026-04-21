import { useState } from "react";
import { toggleTodo, deleteTodo } from "../services/api";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    try {
      setLoading(true);
      const response = await toggleTodo(todo.id, !todo.is_completed);
      onToggle(response.data.data);
    } catch (err) {
      console.error("Failed to toggle todo", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this todo?")) return;
    try {
      setLoading(true);
      await deleteTodo(todo.id);
      onDelete(todo.id);
    } catch (err) {
      console.error("Failed to delete todo", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`todo-item ${todo.is_completed ? "completed" : ""}`}>
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.is_completed}
          onChange={handleToggle}
          disabled={loading}
          className="todo-checkbox"
        />
        <div className="todo-content">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && (
            <p className="todo-description">{todo.description}</p>
          )}
          <span className="todo-date">
            {new Date(todo.created_at).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="todo-actions">
        <button
          onClick={() => onEdit(todo)}
          disabled={loading}
          className="btn btn-edit"
        >
          ✏️ Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="btn btn-delete"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;