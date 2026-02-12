import React from 'react';
import './Cart.css';

function Cart({ cartItems, onRemoveFromCart, onUpdateQuantity, onCheckout, onContinueShopping, isDemoLogin, onReLogin }) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (isDemoLogin) {
      alert('⚠️ Demo Account Restriction!\n\nYou cannot purchase items with a demo account.\n\nPlease log in with a real account to proceed with checkout.');
      if (onReLogin) onReLogin();
      return;
    }
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert(`🎉 Order Confirmed!\n\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase!`);
    if (onCheckout) onCheckout();
  };

  const handleContinueShopping = () => {
    if (onContinueShopping) onContinueShopping();
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>Shopping Cart</h2>
        <div className="empty-cart">
          <i className="fas fa-shopping-cart"></i>
          <p>Your cart is empty</p>
          <p className="empty-cart-text">Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {isDemoLogin && (
        <div className="demo-warning">
          <i className="fas fa-exclamation-circle"></i>
          <div className="warning-content">
            <h3>Demo Account</h3>
            <p>You are using a demo account. To purchase items, please log in with a real account.</p>
            <button className="login-again-btn" onClick={onReLogin}>
              <i className="fas fa-sign-in-alt"></i> Login with Real Account
            </button>
          </div>
        </div>
      )}
      <div className="cart-content">
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                {item.image}
              </div>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-category">{item.category}</p>
                <p className="item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="item-quantity">
                <button
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                >
                  <i className="fas fa-minus"></i>
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                  min="1"
                />
                <button
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                >
                  <i className="fas fa-plus"></i>
                </button>
              </div>
              <div className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="remove-btn"
                onClick={() => onRemoveFromCart(item.id)}
                title="Remove from cart"
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-title">Order Summary</div>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout} disabled={isDemoLogin}>
            <i className="fas fa-credit-card"></i> Proceed to Checkout
          </button>
          <button className="continue-shopping-btn" onClick={handleContinueShopping}>
            <i className="fas fa-arrow-left"></i> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
