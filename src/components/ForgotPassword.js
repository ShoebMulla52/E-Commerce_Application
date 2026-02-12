import React, { useState } from 'react';
import './ForgotPassword.css';

function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('email'); // 'email', 'verify', 'reset'
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const validateEmail = (emailValue) => {
    if (!emailValue.trim()) {
      return 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      return 'Please enter a valid email';
    }
    return '';
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Generate a random OTP for demo
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      alert(`For demo purposes, your OTP is: ${otp}`);
      setStep('verify');
      setErrors({});
    }, 1000);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (!otp.trim()) {
      setErrors({ otp: 'OTP is required' });
      return;
    }

    if (otp !== generatedOtp) {
      setErrors({ otp: 'Invalid OTP. Please try again.' });
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep('reset');
      setErrors({});
    }, 800);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!newPassword) {
      newErrors.newPassword = 'Password is required';
    } else if (newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage('✅ Password reset successfully! You can now login with your new password.');
      setTimeout(() => {
        onBackToLogin();
      }, 2000);
    }, 1000);
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-wrapper">
        <div className="forgot-password-card">
          <div className="forgot-password-header">
            <button className="back-btn" onClick={onBackToLogin}>
              <i className="fas fa-arrow-left"></i>
            </button>
            <div>
              <i className="fas fa-key"></i>
              <h1>Reset Password</h1>
              <p>Get back to your account</p>
            </div>
          </div>

          {successMessage && (
            <div className="success-message">
              {successMessage}
            </div>
          )}

          {/* Step 1: Email */}
          {step === 'email' && (
            <form onSubmit={handleSendOtp} className="forgot-form">
              <p className="step-description">
                Enter your email address and we'll send you an OTP to reset your password.
              </p>

              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors({ email: '' });
                    }
                  }}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Sending OTP...
                  </>
                ) : (
                  <>
                    <i className="fas fa-envelope"></i> Send OTP
                  </>
                )}
              </button>
            </form>
          )}

          {/* Step 2: Verify OTP */}
          {step === 'verify' && (
            <form onSubmit={handleVerifyOtp} className="forgot-form">
              <p className="step-description">
                Enter the OTP sent to your email.
              </p>

              <div className="form-group">
                <label htmlFor="otp">
                  <i className="fas fa-key"></i> One-Time Password (OTP)
                </label>
                <input
                  type="text"
                  id="otp"
                  placeholder="Enter 6-digit OTP"
                  maxLength="6"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/[^0-9]/g, ''));
                    if (errors.otp) {
                      setErrors({ otp: '' });
                    }
                  }}
                  className={errors.otp ? 'error' : ''}
                />
                {errors.otp && <span className="error-message">{errors.otp}</span>}
              </div>

              <div className="form-info">
                <small>💡 Tip: Check your email for the OTP code</small>
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Verifying...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check"></i> Verify OTP
                  </>
                )}
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setStep('email');
                  setOtp('');
                  setErrors({});
                }}
              >
                Try another email
              </button>
            </form>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <form onSubmit={handleResetPassword} className="forgot-form">
              <p className="step-description">
                Create a new password for your account.
              </p>

              <div className="form-group">
                <label htmlFor="newPassword">
                  <i className="fas fa-lock"></i> New Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="newPassword"
                    placeholder="At least 6 characters"
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (errors.newPassword) {
                        setErrors({ ...errors, newPassword: '' });
                      }
                    }}
                    className={errors.newPassword ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                  </button>
                </div>
                {errors.newPassword && <span className="error-message">{errors.newPassword}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">
                  <i className="fas fa-lock"></i> Confirm Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword) {
                        setErrors({ ...errors, confirmPassword: '' });
                      }
                    }}
                    className={errors.confirmPassword ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <i className={`fas fa-eye${showConfirmPassword ? '-slash' : ''}`}></i>
                  </button>
                </div>
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Resetting...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle"></i> Reset Password
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="forgot-image">
          <div className="image-content">
            <i className="fas fa-lock-open"></i>
            <h2>Secure Your Account</h2>
            <p>Reset your password safely and securely</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
