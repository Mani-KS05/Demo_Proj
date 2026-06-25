// Add this import at the top
import axios from 'axios';

// Replace the handleSubmit function with:
const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
    }

    setIsLoading(true);
    try {
        const response = await axios.post('http://localhost:5000/api/users/login', {
            email: formData.email,
            password: formData.password
        });
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', response.data.user.email);
        localStorage.setItem('userName', response.data.user.fullName);
        navigate('/dashboard');
    } catch (error) {
        setErrors({ 
            email: error.response?.data?.message || 'Login failed. Please try again.' 
        });
    } finally {
        setIsLoading(false);
    }
};
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', formData.email);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="auth-page dodge-auth">
      <div className="auth-container dodge-auth-container">
        <div className="auth-card dodge-auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <span>🏎️</span>
              <h1>Dodge<span>Cars</span></h1>
            </div>
            <p className="auth-subtitle">Welcome back! Login to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">
                <span>📧</span> Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <span>🔒</span> Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="auth-btn dodge-btn" disabled={isLoading}>
              {isLoading ? (
                <span className="spinner"></span>
              ) : (
                'Sign In 🚗'
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <div className="social-auth">
            <button className="social-btn google">
              <span>G</span> Google
            </button>
            <button className="social-btn facebook">
              <span>f</span> Facebook
            </button>
            <button className="social-btn apple">
              <span>🍎</span> Apple
            </button>
          </div>

          <div className="auth-footer">
            <p>Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link></p>
          </div>

          <div className="auth-back">
            <Link to="/" className="back-link">← Back to Home</Link>
          </div>
        </div>

        <div className="auth-side dodge-auth-side">
          <div className="auth-side-content">
            <div className="dodge-car-showcase">
              <div className="car-animation">
                <span>🏎️</span>
                <span>🚗</span>
                <span>🏁</span>
              </div>
            </div>
            <h2>Welcome to Dodge Family</h2>
            <p>Access your account to explore our premium collection of Dodge vehicles, track your favorites, and get exclusive offers.</p>
            <div className="auth-features">
              <div className="feature-item">
                <span>🚗</span>
                <div>
                  <h4>Browse Cars</h4>
                  <p>Explore our complete Dodge lineup</p>
                </div>
              </div>
              <div className="feature-item">
                <span>⭐</span>
                <div>
                  <h4>Save Favorites</h4>
                  <p>Keep track of your dream cars</p>
                </div>
              </div>
              <div className="feature-item">
                <span>🏷️</span>
                <div>
                  <h4>Exclusive Offers</h4>
                  <p>Get special deals and discounts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;