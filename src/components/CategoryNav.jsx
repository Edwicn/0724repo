function CategoryNav({
  categories,
  featuredActivities,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <section className="category-nav" aria-label="精彩活动分类">
      <header className="activity-head">
        <h2>精彩活动</h2>
        <button type="button" className="more-link">
          更多 &gt;
        </button>
      </header>

      <div className="activity-grid">
        <button
          type="button"
          className={`${featuredActivities[0].className} ${
            activeCategory === featuredActivities[0].id ? 'active' : ''
          }`}
          onClick={() => onCategoryChange(featuredActivities[0].id)}
        >
          <h3>
            {featuredActivities[0].title} <span>- {featuredActivities[0].subtitle} -</span>
          </h3>
          <div className="mock-visual" aria-hidden="true"></div>
        </button>

        <div className="activity-row">
          {featuredActivities.slice(1).map((activity) => (
            <button
              key={activity.id}
              type="button"
              className={`${activity.className} ${
                activeCategory === activity.id ? 'active' : ''
              }`}
              onClick={() => onCategoryChange(activity.id)}
            >
              <h3>
                {activity.title} <span>- {activity.subtitle} -</span>
              </h3>
              <div className="mock-visual" aria-hidden="true"></div>
            </button>
          ))}

          <button type="button" className="activity-card app-card" onClick={() => onCategoryChange('all')}>
            <p>下载APP</p>
            <div className="line" aria-hidden="true"></div>
            <p>更多精彩</p>
          </button>
        </div>
      </div>

      <div className="category-list" role="group" aria-label="商品分类">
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
    </section>
  )
}

export default CategoryNav