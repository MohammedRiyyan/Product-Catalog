function SortDropdown({ sortBy, onSortChange, sortOptions }) {
  return (
    <div className="sort-dropdown" id="sort-dropdown">
      <label className="sort-dropdown__label" htmlFor="sort-select">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 16 4 4 4-4" />
          <path d="M7 20V4" />
          <path d="m21 8-4-4-4 4" />
          <path d="M17 4v16" />
        </svg>
        Sort by
      </label>
      <select
        id="sort-select"
        className="sort-dropdown__select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortDropdown;
