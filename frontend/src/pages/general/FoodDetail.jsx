import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Comments from '../../components/Comments';
import VideoActions from '../../components/VideoActions';
import '../../styles/food-detail.css';

const FoodDetail = () => {
  const { foodId } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [commentCount, setCommentCount] = useState(0);
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/food', {
          withCredentials: true
        });
        
        const foodItem = response.data.foodItems.find(item => item.id === parseInt(foodId));
        
        if (!foodItem) {
          setError('Food item not found');
          setLoading(false);
          return;
        }
        
        setFood(foodItem);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching food item:', err);
        setError('Failed to load food item');
        setLoading(false);
      }
    };

    if (foodId) {
      fetchFood();
    }
  }, [foodId]);

  const handleBack = () => {
    navigate('/');
  };

  const handleVisitStore = (foodPartnerId) => {
    navigate(`/food-partner/profile/${foodPartnerId}`);
  };

  if (loading) {
    return <div className="food-detail-container"><div className="loading">Loading...</div></div>;
  }

  if (error || !food) {
    return (
      <div className="food-detail-container">
        <div className="error-state">
          <h2>{error || 'Food item not found'}</h2>
          <button className="back-btn" onClick={handleBack}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="food-detail-wrapper">
      <button className="back-btn-header" onClick={handleBack}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
      </button>

      <div className="food-detail-container">
        <div className="food-detail-video-section">
          <video 
            className="food-detail-video" 
            controls 
            src={food.video}
          />
          <div className="video-branding">
            <div className="foodiegram-logo">FoodieGram</div>
          </div>
          <div className="video-actions-overlay">
            <VideoActions 
              foodId={food.id} 
              initialLikes={food.likeCount || 0}
              initialComments={commentCount}
              onCommentClick={() => setShowComments(!showComments)}
            />
          </div>
        </div>

        <div className="food-detail-info">
          <div className="food-detail-header">
            <h1>{food.name}</h1>
            <p className="food-description">{food.description}</p>
          </div>

          <div className="food-partner-card">
            <div className="partner-left">
              <h3>{food.FoodPartner?.businessname || 'Restaurant'}</h3>
              <p className="partner-owner">By {food.FoodPartner?.ownername || 'Unknown'}</p>
              <p className="partner-phone">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                {food.FoodPartner?.phonenumber || 'N/A'}
              </p>
            </div>
            <button 
              className="visit-store-btn-detail" 
              onClick={() => handleVisitStore(food.foodPartnerId)}
            >
              Visit Store
            </button>
          </div>

          <div className={`comments-section ${showComments ? 'active' : ''}`}>
            <Comments foodId={food.id} onCommentCountChange={setCommentCount} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
