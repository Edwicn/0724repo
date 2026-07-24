import './ProductGrid.css';

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
        />
        {product.tag && (
          <span className="product-card__tag">{product.tag}</span>
        )}
      </div>
      <div className="product-card__info">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__shop">{product.shop}</p>
        <div className="product-card__price-row">
          <strong className="product-card__price">¥{product.price.toFixed(1)}</strong>
          <span className="product-card__original-price">¥{product.originalPrice.toFixed(1)}</span>
        </div>
        <p className="product-card__sold">已拼 {product.sold.toLocaleString()} 件</p>
        <button
          className="product-card__btn"
          onClick={() => onAddToCart(product)}
        >
          加入购物车
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
