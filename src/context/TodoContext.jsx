import { createContext, useContext, useEffect, useReducer, useMemo } from "react";

const TodoContext = createContext(null);

const todoReducer = (state, action) => {
  switch (action.type) {
    case "SET_TODOS":
      return { todos: action.todos };

    case "ADD_TODO":
      return {
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.text, completed: false }
        ]
      };

    case "TOGGLE_TODO":
      return {
        todos: state.todos.map(todo =>
          todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
        )
      };

    case "DELETE_TODO":
      return {
        todos: state.todos.filter(todo => todo.id !== action.id)
      };

    case "EDIT_TODO":
      return {
        todos: state.todos.map(todo =>
          todo.id === action.id ? { ...todo, text: action.newText } : todo
        )
      };

    case "CLEAR_COMPLETED":
      return {
        todos: state.todos.filter(todo => !todo.completed)
      };

    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, { todos: [] });

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      dispatch({ type: "SET_TODOS", todos: JSON.parse(stored) });
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  const addTodo = text => dispatch({ type: "ADD_TODO", text });
  const toggleTodo = id => dispatch({ type: "TOGGLE_TODO", id });
  const deleteTodo = id => dispatch({ type: "DELETE_TODO", id });
  const editTodo = (id, newText) => dispatch({ type: "EDIT_TODO", id, newText });
  const clearCompleted = () => dispatch({ type: "CLEAR_COMPLETED" });

  const value = useMemo(
    () => ({
      todos: state.todos,
      addTodo,
      toggleTodo,
      deleteTodo,
      editTodo,
      clearCompleted
    }),
    [state.todos]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodos = () => useContext(TodoContext);