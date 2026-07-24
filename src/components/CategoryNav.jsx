function CategoryNav({ categories, activeCategory, onCategoryChange }) {
  return (
    <aside className="category-nav" aria-label="分类导航">
      <h2>热门分类</h2>
      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
    </aside>
  )
}

export default CategoryNav