# Detail 4: ProductGrid Component

## Owner

Member 4

## Component Name

`ProductGrid`

Optional helper component:

`ProductCard`

## Purpose

Render the main product recommendation area. This is the core shopping surface of the page.

## Files

```text
src/components/ProductGrid.jsx
src/components/ProductCard.jsx
```

## Props

`ProductGrid`:

```js
{
  products: array,
  onAddToCart: function
}
```

`ProductCard`:

```js
{
  product: object,
  onAddToCart: function
}
```

## Product Data Example

```js
{
  id: 1,
  title: "云南高山蓝莓 2 盒装",
  category: "food",
  image: "/images/blueberry.jpg",
  price: 19.9,
  originalPrice: 39.9,
  sold: 12000,
  shop: "果园直发店",
  tag: "万人拼团"
}
```

## UI Requirements

Each product card should show:

- Product image
- Product title
- Current price
- Original price
- Sold count
- Shop name
- Promotion tag
- Add-to-cart button

## Behavior

- Render products passed from `App.jsx`.
- If `products.length === 0`, show an empty state such as `没有找到相关商品`.
- Clicking `加入购物车` calls `onAddToCart(product)`.

## Example JSX Shape

```jsx
function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return <section className="product-grid empty">没有找到相关商品</section>;
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductGrid;
```

```jsx
function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="product-info">
        <span className="tag">{product.tag}</span>
        <h3>{product.title}</h3>
        <p className="shop">{product.shop}</p>
        <div className="price-row">
          <strong>¥{product.price}</strong>
          <span>¥{product.originalPrice}</span>
        </div>
        <p className="sold">已拼 {product.sold} 件</p>
        <button onClick={() => onAddToCart(product)}>加入购物车</button>
      </div>
    </article>
  );
}

export default ProductCard;
```

## Styling Notes

- Use a responsive grid.
- Product image should keep a stable aspect ratio.
- Price should be red and visually clear.
- Original price should use strikethrough.
- Cards should have subtle borders or shadows.

## Acceptance Criteria

- Products render from props.
- Empty state works.
- Add-to-cart button calls the parent handler.
- Product cards stay aligned even when titles have different lengths.

