const FilterInput = ({ filter, onFilterChange }) => {
  return (
    <div className="filter">
      <input
        type="text"
        value={filter}
        placeholder="Filter Coins By Name Or Symbol"
        onChange={(e) => onFilterChange(e.target.value)}
        style={{ outline: "none" }}
      />
    </div>
  );
};

export default FilterInput;
