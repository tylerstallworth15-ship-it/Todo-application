import { useContext } from "react";
import { ThemeContext } from "./contexts/ThemeContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import ThemeToggleButton from "./components/ThemeToggleButton";

export default function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app-container ${theme}`}>
      <header className="header">
        <h1>Todo Application (Context API)</h1>
        <ThemeToggleButton />
      </header>

      <main className="main-content">
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </main>
    </div>
  );
}

