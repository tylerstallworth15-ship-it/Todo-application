import { ThemeProvider } from "./ThemeContext";
import { FilterProvider } from "./FilterContext";
import { TodoProvider } from "./TodoContext";

export funtion AppProviders({ children }) {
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
