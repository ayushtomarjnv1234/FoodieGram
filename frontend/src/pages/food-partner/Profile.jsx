import React, { useState, useEffect } from 'react';
import './profile.css';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [foodPartner, setFoodPartner] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [isOwnProfile, setIsOwnProfile] = useState(false);
  const [loggedInPartner, setLoggedInPartner] = useState(null);

  useEffect(() => {
    const checkLoggedInPartner = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/auth/foodpartner/profile', {
          withCredentials: true
        });
        setLoggedInPartner(response.data.foodPartner);
      } catch (error) {
        setLoggedInPartner(null);
      }
    };

    checkLoggedInPartner();
  }, []);

  useEffect(() => {
    const fetchFoodPartner = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/auth/foodpartner/profile/${id}`);
        
        setFoodPartner(response.data.foodPartner);
        setFoodItems(response.data.foods || []);
        
        // Check if this is the logged-in partner's profile
        if (loggedInPartner && loggedInPartner.id === parseInt(id)) {
          setIsOwnProfile(true);
        } else {
          setIsOwnProfile(false);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching food partner data:', error);
        setLoading(false);
      }
    };

    if (id) {
      fetchFoodPartner();
    }
  }, [id, loggedInPartner]);

  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:3000/api/auth/foodpartner/logout', {
        withCredentials: true
      });
      navigate('/food-partner/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleDeleteFood = async (foodId) => {
    if (!window.confirm('Are you sure you want to delete this food item? This action cannot be undone.')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/api/food/${foodId}`, {
        withCredentials: true
      });
      // Remove the deleted food from state
      setFoodItems(foodItems.filter(food => food.id !== foodId));
      alert('Food item deleted successfully!');
    } catch (error) {
      console.error('Error deleting food:', error);
      alert('Failed to delete food item. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!foodPartner) {
    return (
      <div className="profile-container">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column' }}>
          <h2>Food Partner Not Found</h2>
          <p>The requested food partner does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-header">
          {/* Profile Image */}
          <div className="profile-image" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            backgroundColor: '#007bff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            fontWeight: 'bold',
            color: 'white'
          }}>
            {foodPartner?.businessname ? foodPartner.businessname[0].toUpperCase() : 'B'}
          </div>

          {/* Business Info */}
          <div className="business-info">
            <input
              type="text"
              className="business-name-input"
              value={foodPartner.businessname || 'Business Name'}
              readOnly
              placeholder="Business Name"
            />
            <input
              type="text"
              className="address-input"
              value={foodPartner.ownername || 'Owner Name'}
              readOnly
              placeholder="Owner Name"
            />
          </div>

          {isOwnProfile && (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => navigate('/create-food')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                + Create Food
              </button>
              <button 
                className="logout-btn" 
                onClick={handleLogout}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-item">
            <div className="stat-label">Total Videos</div>
            <div className="stat-value">{foodItems.length}</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Phone Number</div>
            <div className="stat-value" style={{ fontSize: '16px' }}>{foodPartner.phonenumber || 'N/A'}</div>
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="videos-section">
        <h2 className="videos-title">Food Videos</h2>
        {foodItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
            <p>No videos available yet</p>
          </div>
        ) : (
          <div className="videos-grid">
            {foodItems.map((item) => (
              <div key={item.id} className="video-card">
                <video
                  className="video-placeholder"
                  src={item.video}
                  controls
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {isOwnProfile && (
                  <button 
                    className="delete-video-btn"
                    onClick={() => handleDeleteFood(item.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>Home</span>
        </div>
        {isOwnProfile && (
          <div className="nav-item active">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <span>Profile</span>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Profile;