import React, { useState } from "react";
import "./Todo.css";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    setTodo([...todo, input]);
    setInput("");
  };

  const handleDelete = (indexTodoDelete) => {
    const updatedTodos = todo.filter((_, index) => index !== indexTodoDelete);
    setTodo(updatedTodos);
  };

  return (
    <div className="container">
      <h1>Todo App</h1>
      <input
        type="text"
        placeholder="Type your task here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />

      <button onClick={handleAdd}>Add Task</button>

      <ul>
        {todo.map((item, index) => (
          <li key={index}>
            {item} <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
