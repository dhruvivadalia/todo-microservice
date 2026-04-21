import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTodoAdded = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo App</h1>
        <p>Stay organized, stay productive!</p>
      </header>

      <main className="app-main">
        <AddTodo onTodoAdded={handleTodoAdded} />
        <TodoList refreshTrigger={refreshTrigger} />
      </main>
    </div>
  );
}

export default App;