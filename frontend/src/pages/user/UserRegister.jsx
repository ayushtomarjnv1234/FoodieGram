import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

const UserRegister = () => {

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstname = e.target[0].value;
    const lastname = e.target[1].value;
    const email = e.target[2].value;
    const phone = e.target[3].value;
    const password = e.target[4].value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register',{
      fullName: firstname + " " + lastname,
      email: email,
      phone: phone,
      password: password
    },{
      withCredentials: true
    });
  
  console.log(response.data);
  navigate('/');
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join FoodieGram as a user</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="John"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="john.doe@example.com"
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
              id="terms" 
              className="form-checkbox"
            />
            <label htmlFor="terms" className="form-checkbox-label">
              I agree to the Terms of Service and Privacy Policy
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Create Account
            </button>
          </div>
        </form>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link to="/user/login" className="auth-link">
              Sign in
            </Link>
          </p>
        </div>

        <div className="auth-divider">
          <span className="auth-divider-text">OR</span>
        </div>

        <div className="auth-footer">
          <p className="auth-footer-text">
            Want to partner with us?{' '}
            <Link to="/food-partner/register" className="auth-link">
              Register as Food Partner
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

export default UserRegister;
