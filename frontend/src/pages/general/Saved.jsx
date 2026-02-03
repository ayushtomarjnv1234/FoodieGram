import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../styles/saved.css';

const Saved = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSavedItems = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/food/saved', {
          withCredentials: true
        });
        setSavedItems(response.data.savedItems || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching saved items:', error);
        setLoading(false);
      }
    };

    fetchSavedItems();
  }, []);

  const handleRemove = async (foodId) => {
    try {
      await axios.post('http://localhost:3000/api/food/save', { foodId }, {
        withCredentials: true
      });
      setSavedItems(savedItems.filter(item => item.id !== foodId));
    } catch (error) {
      console.error('Error removing saved item:', error);
    }
  };

  if (loading) {
    return (
      <div className="saved-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="saved-container">
      <div className="saved-header">
        <h1>Saved Items</h1>
      </div>

      {savedItems.length === 0 ? (
        <div className="empty-state">
          <h2>No saved items yet</h2>
          <p>Save your favorite food items to view them here</p>
          <button onClick={() => navigate('/')} className="back-button">
            Back to Home
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {savedItems.map((item) => (
            <div key={item.id} className="saved-card">
              <div className="saved-card-image">
                <video
                  src={item.video}
                  className="saved-video"
                  muted
                  loop
                  onMouseEnter={(e) => e.target.play()}
                  onMouseLeave={(e) => e.target.pause()}
                />
              </div>
              <div className="saved-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="saved-card-actions">
                  <button
                    className="visit-store-btn"
                    onClick={() => navigate(`/food-partner/profile/${item.foodPartnerId}`)}
                  >
                    Visit Store
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <nav className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          <span>Home</span>
        </div>
        <div className="nav-item active">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
          </svg>
          <span>Saved</span>
        </div>
      </nav>
    </div>
  );
};

export default Saved;
