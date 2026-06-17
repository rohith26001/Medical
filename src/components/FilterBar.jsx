function FilterBar({
  availableOnly,
  setAvailableOnly,
  sortOption,
  setSortOption,
}) {
  return (
    <div className="filters">
      <label>
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={() =>
            setAvailableOnly(
              !availableOnly
            )
          }
        />
        Available Only
      </label>

      <select
        value={sortOption}
        onChange={(e) =>
          setSortOption(
            e.target.value
          )
        }
      >
        <option value="">
          Sort By
        </option>

        <option value="experience">
          Experience
        </option>

        <option value="fee">
          Fee
        </option>
      </select>
    </div>
  );
}

export default FilterBar;