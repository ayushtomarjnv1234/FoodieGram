import React, { useRef, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import VideoActions from '../../components/VideoActions'
import '../../styles/home.css'

const Home = () => {
  const videoRefs = useRef([])
  const navigate = useNavigate()
  const [foodItems, setFoodItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [authChecked, setAuthChecked] = useState(false)
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false)
  const [isPartnerLoggedIn, setIsPartnerLoggedIn] = useState(false)

  useEffect(() => {
    // Fetch food items from backend
    const fetchFoodItems = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/food', {
          withCredentials: true
        });
        
        setFoodItems(response.data.foodItems || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching food items:', error);
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get('http://localhost:3000/api/auth/user/profile', {
          withCredentials: true
        });
        setIsUserLoggedIn(true);
      } catch (error) {
        setIsUserLoggedIn(false);
      }

      try {
        await axios.get('http://localhost:3000/api/auth/foodpartner/profile', {
          withCredentials: true
        });
        setIsPartnerLoggedIn(true);
      } catch (error) {
        setIsPartnerLoggedIn(false);
      }

      setAuthChecked(true);
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (foodItems.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.8 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [foodItems]);

  const handleVisitStore = (foodPartnerId) => {
    navigate(`/food-partner/profile/${foodPartnerId}`);
  };

  const handleProfileClick = () => {
    if (isPartnerLoggedIn) {
      navigate('/food-partner/profile-me');
    } else {
      navigate('/user/profile');
    }
  };

  if (loading) {
    return <div className="home-container">Loading...</div>;
  }

  if (foodItems.length === 0) {
    return (
      <div className="home-container">
        <div className="empty-state">
          <h2>No food items available</h2>
          <p>Please check back later!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {authChecked && !isUserLoggedIn && !isPartnerLoggedIn && (
        <div className="auth-cta">
          <div className="auth-cta-card">
            <h2>Welcome to FoodieGram</h2>
            <p>Sign in to like, save, and manage your food experience.</p>
            <div className="auth-cta-buttons">
              <button className="cta-btn primary" onClick={() => navigate('/user/login')}>
                User Login
              </button>
              <button className="cta-btn secondary" onClick={() => navigate('/food-partner/login')}>
                Food Partner Login
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="reels-feed">
        {foodItems.map((food, index) => (
          <div key={food.id} className="reel-card" onClick={() => navigate(`/food/${food.id}`)}>
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              className="reel-video"
              loop
              muted
              src={food.video}
            />
            
            <div className="foodiegram-logo">FoodieGram</div>
            
            <VideoActions foodId={food.id} initialLikes={food.likeCount || 0} />

            <div className="reel-info">
              <div className="food-description">
                <h3>{food.name}</h3>
                <p>{food.description}</p>
              </div>
              <button className="visit-store-btn" onClick={(e) => {
                e.stopPropagation();
                handleVisitStore(food.foodPartnerId);
              }}>
                Visit Store
              </button>
            </div>
          </div>
        ))}
      </div>

      <nav className="bottom-nav">
        <div className="nav-item active">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          <span>Home</span>
        </div>
        {!isPartnerLoggedIn && (
          <div className="nav-item" onClick={() => navigate('/saved')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
            </svg>
            <span>Saved</span>
          </div>
        )}
        <div className="nav-item" onClick={handleProfileClick}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <span>Profile</span>
        </div>
      </nav>
    </div>
  );
};

export default Home;
