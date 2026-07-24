# Detail 2: CategoryNav Component

## Owner

Member 2

## Component Name

`CategoryNav`

## Purpose

Create a product category navigation area so users can filter the product list.

## File

```text
src/components/CategoryNav.jsx
```

## Props

```js
{
  categories: array,
  activeCategory: string,
  onCategoryChange: function
}
```

## Category Data Example

```js
const categories = [
  { id: "all", name: "All", label: "全部" },
  { id: "food", name: "Food", label: "食品生鲜" },
  { id: "daily", name: "Daily", label: "日用百货" },
  { id: "digital", name: "Digital", label: "手机数码" },
  { id: "home", name: "Home", label: "家居家装" },
  { id: "beauty", name: "Beauty", label: "美妆个护" }
];
```

## UI Requirements

Include:

- A title such as `热门分类`
- Category buttons
- Active category visual state
- Optional small icon or emoji-free symbol through CSS or icon library

## Behavior

- Render all categories from props.
- When a category is clicked, call `onCategoryChange(category.id)`.
- Highlight the currently active category.

## Example JSX Shape

```jsx
function CategoryNav({ categories, activeCategory, onCategoryChange }) {
  return (
    <aside className="category-nav">
      <h2>热门分类</h2>
      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category.id}
            className={activeCategory === category.id ? "active" : ""}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default CategoryNav;
```

## Styling Notes

- Category buttons should be easy to scan.
- Active category can use red background and white text.
- Use consistent spacing.
- On small screens, categories can wrap into multiple rows.

## Acceptance Criteria

- All categories render from data.
- Clicking a category changes the active state.
- Product filtering works after integration with `App.jsx`.
- Component does not hardcode product filtering logic.

