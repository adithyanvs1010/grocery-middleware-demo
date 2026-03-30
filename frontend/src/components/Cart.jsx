export default function Cart({ isOpen, onClose, cartItems, onUpdateQuantity, onCheckout }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * 83) * item.quantity, 0);

  return (
    <div className={`cart-overlay ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      
      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6B7280' }}>Your cart is empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4 className="cart-item-title">{item.name}</h4>
                <div className="cart-item-price">₹{(item.price * 83).toFixed(2)}</div>
              </div>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button 
          className="checkout-btn" 
          disabled={cartItems.length === 0}
          onClick={() => onCheckout(total)}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
