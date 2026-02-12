import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        {product.image}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="product-rating">
            <i className="fas fa-star"></i> {product.rating}
          </div>
          <div className="product-price">${product.price.toFixed(2)}</div>
        </div>
        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          <i className="fas fa-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
