import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => { 
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;
    
    try {
      const response = await axios.post('http://localhost:3000/api/auth/foodpartner/login',{
        email: email,
        password: password
      },{
        withCredentials: true
      });
      console.log('Success:', response.data);
      navigate(`/food-partner/profile/${response.data.foodpartner.id}`);
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Partner Login</h1>
          <p className="auth-subtitle">Access your business dashboard</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Business Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="contact@restaurant.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••"
            />
          </div>

          <div className="forgot-password">
            <a href="#" className="forgot-password-link">
              Forgot password?
            </a>
          </div>

          <div className="form-checkbox-group">
            <input 
              type="checkbox" 
              id="partner-remember" 
              className="form-checkbox"
            />
            <label htmlFor="partner-remember" className="form-checkbox-label">
              Remember me
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Sign In
            </button>
          </div>
        </form>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Not registered yet?{' '}
            <Link to="/food-partner/register" className="auth-link">
              Register your business
            </Link>
          </p>
        </div>

        <div className="auth-divider">
          <span className="auth-divider-text">OR</span>
        </div>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Looking to order food?{' '}
            <Link to="/user/login" className="auth-link">
              User sign in
            </Link>
          </p>
        </div>

        <div className="auth-footer">
          <Link to="/" className="auth-link">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
