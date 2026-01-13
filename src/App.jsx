import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  const appStyles = {
    minHeight: "100vh",
    paddingTop: "3rem",
    display: "flex",
    justifyContent: "center",
    backgroundColor: theme === "light" ? "#f5f5f5" : "#1f2933",
    color: theme === "light" ? "#111827" : "#f9fafb"
  };

  const cardStyles = {
    backgroundColor: theme === "light" ? "#ffffff" : "#111827",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow:
      theme === "light"
        ? "0 4px 10px rgba(0,0,0,0.1)"
        : "0 4px 10px rgba(0,0,0,0.4)",
    width: "400px"
  };

  return (
    <div style={appStyles}>
      <div style={cardStyles}>
        <h1>Todo App</h1>
        <ThemeToggleButton />
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </div>
    </div>
  );
};

export default App;