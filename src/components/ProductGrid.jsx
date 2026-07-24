import ProductCard from './ProductCard';
import './ProductGrid.css';

function ProductGrid({ products, onAddToCart }) {
  return (
    <section className="product-grid-section">
      <div className="product-grid-section__header">
        <span className="product-grid-section__title">精选好货</span>
        <span className="product-grid-section__sub">好货推荐 · 品质严选</span>
      </div>

      {products.length === 0 ? (
        <div className="product-grid--empty">没有找到相关商品</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductGrid;
