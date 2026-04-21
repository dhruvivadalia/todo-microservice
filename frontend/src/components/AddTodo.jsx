import { useState } from "react";
import { createTodo } from "../services/api";

function AddTodo({ onTodoAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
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
      const response = await createTodo({ title, description });
      onTodoAdded(response.data.data);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-todo-container">
      <h2>Add New Todo</h2>
      <form onSubmit={handleSubmit} className="add-todo-form">
        {error && <div className="error-message">{error}</div>}
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter todo title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Enter description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea"
            rows={3}
          />
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? "Adding..." : "Add Todo"}
        </button>
      </form>
    </div>
  );
}

export default AddTodo;