import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/profile.css';

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [likedFoods, setLikedFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/auth/user/profile', {
          withCredentials: true
        });
        setUser(response.data.user);
        setLikedFoods(response.data.likedFoods || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
        navigate('/user/login');
      }
    };
    fetchUserData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:3000/api/auth/user/logout', {
        withCredentials: true
      });
      navigate('/user/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return <div className="profile-container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
      </div>

      {user && (
        <div className="profile-content">
          <div className="user-info-card">
            <div className="user-avatar">
              {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
            </div>
            <div className="user-details">
              <h2>{user.fullName || 'User'}</h2>
              <p className="email">{user.email}</p>
              <p className="phone">{user.phone || 'N/A'}</p>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className="liked-section">
            <h3>Liked Foods ({likedFoods.length})</h3>
            {likedFoods.length === 0 ? (
              <p className="empty-message">No liked foods yet. Start liking some foods!</p>
            ) : (
              <div className="liked-grid">
                {likedFoods.map((food) => (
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <nav className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          <span>Home</span>
        </div>
        <div className="nav-item" onClick={() => navigate('/saved')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
          </svg>
          <span>Saved</span>
        </div>
        <div className="nav-item active">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <span>Profile</span>
        </div>
      </nav>
    </div>
  );
};

export default UserProfile;
