import React, { useState } from "react";
import "./App.css"; // Import the CSS file

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Add a new todo
  const addTodo = () => {
    const trimmedInput = input.trim();
    if (trimmedInput === "") return; // prevent empty todos

    const newTodo = {
      id: Date.now(),
      text: trimmedInput,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInput("");
  };

  // Toggle completed
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // Count active (not completed) todos
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="todo-container">
      <h2 className="header">📝 Todo List</h2>

      {/* Input Row */}
      <div className="input-row">
        <input
          type="text"
          value={input}
          placeholder="Add a new task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          className="todo-input"
        />
        <button onClick={addTodo} className="add-button">
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
              className="checkbox"
            />
            <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="footer">``
        <span>
          {activeCount} task{activeCount !== 1 ? "s" : ""} left
        </span>
        <button onClick={clearCompleted} className="clear-button">
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default TodoList;
