import { ThemeProvider } from "./contexts/ThemeContext";
import { FilterProvider } from "./contexts/FilterContext";
import { TodoProvider } from "./contexts/TodoContext";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <FilterProvider>
        <TodoProvider>
          {children}
        </TodoProvider>
      </FilterProvider>
    </ThemeProvider>
  );
}
