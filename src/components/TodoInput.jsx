import { useState } from "react";
import { useTodos } from "../context/TodoContext";

const TodoInput = () => {
  const { addTodo } = useTodos();
  const [text, setText] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a todo"
        style={{ padding: "0.5rem", width: "250px" }}
      />
      <button style={{ marginLeft: "0.5rem" }}>Add</button>
    </form>
  );
};

export default TodoInput;