import { useFilter } from "../context/FilterContext";

const FilterButtons = () => {
  const { filter, setFilter } = useFilter();

  const active = f => (filter === f ? "bold" : "normal");

  return (
    <div style={{ margin: "1rem 0" }}>
      <button style={{ fontWeight: active("all") }} onClick={() => setFilter("all")}>
        All
      </button>
      <button style={{ fontWeight: active("active"), marginLeft: "0.5rem" }} onClick={() => setFilter("active")}>
        Active
      </button>
      <button style={{ fontWeight: active("completed"), marginLeft: "0.5rem" }} onClick={() => setFilter("completed")}>
        Completed
      </button>
    </div>
  );
};

export default FilterButtons;