import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    const businessname = e.target[0].value;
    const ownername = e.target[1].value + " " + e.target[2].value;
    const email = e.target[3].value;
    const phonenumber = e.target[4].value;
    const password = e.target[5].value;
    
    try {
      const response = await axios.post('http://localhost:3000/api/auth/foodpartner/register',{
        Business_name: businessname,
        owner_name: ownername,
        email: email,
        phone_number: phonenumber,
        password: password
      },{
        withCredentials: true
      });
      console.log('Success:', response.data);
      navigate(`/food-partner/profile/${response.data.foodpartner.id}`);
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Partner With Us</h1>
          <p className="auth-subtitle">Register your food business</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Business Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Your Restaurant Name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Owner First Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="John"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Owner Last Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Business Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="contact@restaurant.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input 
              type="tel" 
              className="form-input" 
              placeholder="+1 (555) 000-0000"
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

          <div className="form-checkbox-group">
            <input 
              type="checkbox" 
              id="partner-terms" 
              className="form-checkbox"
            />
            <label htmlFor="partner-terms" className="form-checkbox-label">
              I agree to the Partner Terms and Conditions
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Register Business
            </button>
          </div>
        </form>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Already registered?{' '}
            <Link to="/food-partner/login" className="auth-link">
              Sign in
            </Link>
          </p>
        </div>

        <div className="auth-divider">
          <span className="auth-divider-text">OR</span>
        </div>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Looking to order food?{' '}
            <Link to="/user/register" className="auth-link">
              Register as User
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

export default FoodPartnerRegister;
