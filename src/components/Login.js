import React, { useState } from 'react';
import './Login.css';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';

function Login({ onLogin }) {
  const [currentPage, setCurrentPage] = useState('login'); // 'login', 'signup', 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDemoLogin, setIsDemoLogin] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      const user = {
        email: email,
        name: email.split('@')[0],
        isDemoLogin: isDemoLogin
      };
      onLogin(user);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('demo@example.com');
    setPassword('password123');
    setErrors({});
    setIsDemoLogin(true);
  };

  const handleSignupClick = () => {
    setCurrentPage('signup');
  };

  const handleForgotPasswordClick = () => {
    setCurrentPage('forgot');
  };

  const handleBackToLogin = () => {
    setCurrentPage('login');
    setEmail('');
    setPassword('');
    setErrors({});
    setIsDemoLogin(false);
  };

  // Render Signup page
  if (currentPage === 'signup') {
    return <Signup onBackToLogin={handleBackToLogin} onLogin={onLogin} />;
  }

  // Render ForgotPassword page
  if (currentPage === 'forgot') {
    return <ForgotPassword onBackToLogin={handleBackToLogin} />;
  }

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-header">
            <i className="fas fa-shopping-bag"></i>
            <h1>E-Commerce Store</h1>
            <p>Welcome Back!</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors({ ...errors, email: '' });
                  }
                }}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <i className="fas fa-lock"></i> Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors({ ...errors, password: '' });
                    }
                  }}
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#forgot" className="forgot-password" onClick={(e) => { e.preventDefault(); handleForgotPasswordClick(); }}>Forgot Password?</a>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Logging in...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i> Login
                </>
              )}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button className="demo-login-btn" onClick={handleDemoLogin}>
            <i className="fas fa-user-circle"></i> Demo Login
          </button>

          <div className="login-footer">
            <p>Don't have an account? <button className="link-btn" onClick={handleSignupClick}>Sign up here</button></p>
          </div>
        </div>

        <div className="login-image">
          <div className="image-content">
            <i className="fas fa-shopping-cart"></i>
            <h2>Shop Smart, Buy Smart</h2>
            <p>Discover amazing products at unbeatable prices</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
