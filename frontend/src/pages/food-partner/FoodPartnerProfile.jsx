import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import '../../styles/profile.css';

const FoodPartnerProfile = () => {
  const navigate = useNavigate();
  const { foodPartnerId } = useParams();
  const [foodPartner, setFoodPartner] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOwnProfile, setIsOwnProfile] = useState(false);

  useEffect(() => {
    const fetchFoodPartnerData = async () => {
      try {
        // If foodPartnerId is provided in URL, fetch public profile
        if (foodPartnerId) {
          const response = await axios.get(`http://localhost:3000/api/auth/foodpartner/profile/${foodPartnerId}`);
          setFoodPartner(response.data.foodPartner);
          setFoods(response.data.foods || []);
          setIsOwnProfile(false);
        } else {
          // Otherwise fetch authenticated user's profile
          const response = await axios.get('http://localhost:3000/api/auth/foodpartner/profile', {
            withCredentials: true
          });
          setFoodPartner(response.data.foodPartner);
          setFoods(response.data.foods || []);
          setIsOwnProfile(true);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching food partner data:', error);
        if (!foodPartnerId) {
          navigate('/food-partner/login');
        } else {
          setLoading(false);
        }
      }
    };
    fetchFoodPartnerData();
  }, [navigate, foodPartnerId]);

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
      console.log('Attempting to delete food with ID:', foodId);
      const response = await axios.delete(`http://localhost:3000/api/food/${foodId}`, {
        withCredentials: true
      });
      console.log('Delete response:', response.data);
      // Remove the deleted food from state
      setFoods(foods.filter(food => food.id !== foodId));
      alert('Food item deleted successfully!');
    } catch (error) {
      console.error('Error deleting food:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      alert(`Failed to delete food item: ${error.response?.data?.message || error.message}`);
    }
  };

  if (loading) {
    return <div className="profile-container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Restaurant Profile</h1>
      </div>

      {foodPartner && (
        <div className="profile-content">
          <div className="user-info-card">
            <div className="user-avatar">
              {foodPartner.businessname ? foodPartner.businessname[0].toUpperCase() : 'R'}
            </div>
            <div className="user-details">
              <h2>{foodPartner.businessname || 'Restaurant'}</h2>
              <p className="owner">Owner: {foodPartner.ownername}</p>
              <p className="email">{foodPartner.email}</p>
              <p className="phone">{foodPartner.phonenumber || 'N/A'}</p>
            </div>
            {isOwnProfile && (
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>

          <div className="liked-section">
            <h3>Posted Foods ({foods.length})</h3>
            {foods.length === 0 ? (
              <p className="empty-message">No foods posted yet. Create your first food item!</p>
            ) : (
              <div className="liked-grid">
                {foods.map((food) => (
                  <div key={food.id} className="liked-card">
                    <video
                      src={food.video}
                      className="liked-video"
                      muted
                      loop
                      onMouseEnter={(e) => e.target.play()}
                      onMouseLeave={(e) => e.target.pause()}
                    />
                    <div className="liked-info">
                      <h4>{food.name}</h4>
                      <p>{food.description.substring(0, 50)}...</p>
                      {isOwnProfile && (
                        <button 
                          className="delete-food-btn"
                          onClick={() => handleDeleteFood(food.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {isOwnProfile && (
        <nav className="bottom-nav">
          <div className="nav-item" onClick={() => navigate('/create-food')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            <span>Create</span>
          </div>
          <div className="nav-item active">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <span>Profile</span>
          </div>
        </nav>
      )}
      {!isOwnProfile && (
        <nav className="bottom-nav">
          <div className="nav-item" onClick={() => navigate('/')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span>Home</span>
          </div>
        </nav>
      )}
    </div>
  );
};

export default FoodPartnerProfile;
