function CategoryFilter({ categories, activeCategory, onCategoryChange, productCounts }) {
  return (
    <div className="category-filter" id="category-filter">
      <div className="category-filter__scroll">
        {categories.map((category) => (
          <button
            key={category}
            id={`category-btn-${category.toLowerCase()}`}
            className={`category-filter__pill ${
              activeCategory === category ? 'category-filter__pill--active' : ''
            }`}
            onClick={() => onCategoryChange(category)}
          >
            <span className="category-filter__pill-text">{category}</span>
            {productCounts[category] !== undefined && (
              <span className="category-filter__pill-count">
                {productCounts[category]}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
