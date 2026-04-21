import { useState } from "react";
import { updateTodo } from "../services/api";

function EditTodo({ todo, onTodoUpdated, onCancel }) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await updateTodo(todo.id, {
        title,
        description,
        is_completed: todo.is_completed,
      });
      onTodoUpdated(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-todo-overlay">
      <div className="edit-todo-modal">
        <h2>Edit Todo</h2>
        <form onSubmit={handleSubmit} className="edit-todo-form">
          {error && <div className="error-message">{error}</div>}
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows={3}
            />
          </div>
          <div className="modal-buttons">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTodo;