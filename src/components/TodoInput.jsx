import { useState, useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";

export default function TodoInput() {
  const { addTodo } = useContext(TodoContext);
  const [text,setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo(text.trim());
    setText("");
  }
  
  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo"
      />
      <button type="submit">Add</button>
    </form>
  );
}