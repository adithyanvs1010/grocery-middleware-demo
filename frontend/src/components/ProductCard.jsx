export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">₹{(product.price * 83).toFixed(2)}</span>
          <button className="add-button" onClick={() => onAddToCart(product)}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
