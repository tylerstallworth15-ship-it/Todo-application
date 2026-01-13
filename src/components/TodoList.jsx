import { useTodos } from "../context/TodoContext";
import { useFilter } from "../context/FilterContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();

  const filtered = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filtered.length === 0) return <p>No todos yet!</p>;

  return (
    <div>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {filtered.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      <button onClick={clearCompleted}>Clear Completed</button>
    </div>
  );
};

export default TodoList;