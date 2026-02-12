
import React, { useState } from 'react';
import './App.css';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Login from './components/Login';

function App() {
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isDemoLogin, setIsDemoLogin] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 79.99,
      category: 'Electronics',
      rating: 4.5,
      image: '🎧',
      description: 'High-quality sound with noise cancellation'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      category: 'Electronics',
      rating: 4.7,
      image: '⌚',
      description: 'Track your fitness and stay connected'
    },
    {
      id: 3,
      name: 'Laptop',
      price: 999.99,
      category: 'Electronics',
      rating: 4.8,
      image: '💻',
      description: 'Powerful performance for work and gaming'
    },
    {
      id: 4,
      name: 'Running Shoes',
      price: 129.99,
      category: 'Fashion',
      rating: 4.4,
      image: '👟',
      description: 'Comfortable and stylish athletic footwear'
    },
    {
      id: 5,
      name: 'Coffee Maker',
      price: 49.99,
      category: 'Home',
      rating: 4.3,
      image: '☕',
      description: 'Brew perfect coffee every morning'
    },
    {
      id: 6,
      name: 'Yoga Mat',
      price: 39.99,
      category: 'Sports',
      rating: 4.6,
      image: '🧘',
      description: 'Premium non-slip yoga mat'
    },
    {
      id: 7,
      name: 'Camera',
      price: 649.99,
      category: 'Electronics',
      rating: 4.7,
      image: '📷',
      description: '4K video recording capabilities'
    },
    {
      id: 8,
      name: 'Designer Sunglasses',
      price: 159.99,
      category: 'Fashion',
      rating: 4.5,
      image: '😎',
      description: 'UV protection and stylish design'
    }
  ];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const handleCheckout = () => {
    // Clear the cart after checkout
    setCart([]);
    // Optionally navigate to home after checkout
    setCurrentPage('home');
  };

  const handleContinueShopping = () => {
    // Navigate back to home page
    setCurrentPage('home');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsDemoLogin(userData.isDemoLogin || false);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setIsDemoLogin(false);
    setCart([]);
    setCurrentPage('home');
  };

  const handleReLogin = () => {
    handleLogout();
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <i className="fas fa-shopping-bag"></i>
            E-Commerce Store
          </div>
          <nav className="nav">
            <button
              className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              <i className="fas fa-home"></i> Home
            </button>
            <button
              className={`nav-btn ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => setCurrentPage('cart')}
            >
              <i className="fas fa-shopping-cart"></i> Cart ({totalItems})
            </button>
            <div className="user-section">
              <span className="user-name"><i className="fas fa-user-circle"></i> {user?.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {currentPage === 'home' ? (
          <div className="home">
            <section className="hero">
              <h1>Welcome to E-Commerce Store</h1>
              <p>Discover amazing products at great prices</p>
            </section>

            <section className="products-section">
              <h2>Featured Products</h2>
              <div className="products-grid">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          <Cart
            cartItems={cart}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
            onContinueShopping={handleContinueShopping}
            isDemoLogin={isDemoLogin}
            onReLogin={handleReLogin}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 E-Commerce Store. All rights reserved.</p>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
