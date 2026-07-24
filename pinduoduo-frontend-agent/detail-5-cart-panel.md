# Detail 5: CartPanel Component

## Owner

Member 5

## Component Name

`CartPanel`

## Purpose

Create a simple shopping cart preview so the homepage has real frontend interaction.

## File

```text
src/components/CartPanel.jsx
```

## Props

```js
{
  items: array,
  onRemove: function,
  onQuantityChange: function
}
```

## Cart Item Shape

Cart items should use the product fields plus `quantity`:

```js
{
  id: 1,
  title: "云南高山蓝莓 2 盒装",
  price: 19.9,
  quantity: 2
}
```

## UI Requirements

Include:

- Title such as `购物车`
- Empty state: `购物车还是空的`
- Cart item title
- Quantity controls
- Remove button
- Total price
- Checkout button, for example `去结算`

## Behavior

- Calculate total price from `items`.
- Increase or decrease quantity through `onQuantityChange(productId, nextQuantity)`.
- If quantity would become less than 1, either keep it at 1 or call `onRemove(productId)`.
- Remove button calls `onRemove(productId)`.
- Checkout button can be visual only.

## Example JSX Shape

```jsx
function CartPanel({ items, onRemove, onQuantityChange }) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <aside className="cart-panel">
      <h2>购物车</h2>
      {items.length === 0 ? (
        <p className="empty-cart">购物车还是空的</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.title}</span>
                <div className="quantity-controls">
                  <button onClick={() => onQuantityChange(item.id, item.quantity - 1)}>-</button>
                  <strong>{item.quantity}</strong>
                  <button onClick={() => onQuantityChange(item.id, item.quantity + 1)}>+</button>
                </div>
                <button onClick={() => onRemove(item.id)}>删除</button>
              </div>
            ))}
          </div>
          <div className="cart-total">合计 ¥{total.toFixed(2)}</div>
          <button className="checkout-button">去结算</button>
        </>
      )}
    </aside>
  );
}

export default CartPanel;
```

## Styling Notes

- Cart panel can sit on the right side of the page on desktop.
- On mobile, it can appear below the product grid.
- Total price should be easy to see.
- Quantity controls should have stable button sizes.

## Acceptance Criteria

- Empty cart state displays correctly.
- Added products appear in the cart.
- Quantity changes update the total.
- Remove button removes products.
- Cart panel layout does not become too wide or crowded.

