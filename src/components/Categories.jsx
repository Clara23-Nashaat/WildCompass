const categoryOptions = [
  "All",
  "Tents",
  "First Aid Kits",
  "Fire & Cooking",
  "Lighting",
  "Tools"
];

function Categories({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange
}) {
  return (
    <section className="categories-section">
      <div className="categories-top">
        <h2>Shop All Products</h2>

        <div className="sort-box">
          <span>Sort By: </span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="Most Popular">Most Popular</option>
            <option value="Price: Low to High">Price: Low to High</option>
            <option value="Price: High to Low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="categories-list">
        {categoryOptions.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Categories;