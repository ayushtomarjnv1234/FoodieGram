import React, { useState } from 'react';
import axios from 'axios';
import '../styles/video-actions.css';

const VideoActions = ({ foodId, initialLikes = 0, initialSaves = 0, initialComments = 0, onCommentClick }) => {
  const [likes, setLikes] = useState(initialLikes);
  const [saves, setSaves] = useState(initialSaves);
  const [comments, setComments] = useState(initialComments);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleLike = async () => {
    try {
      await axios.post('http://localhost:3000/api/food/like', { foodItemId: foodId }, {
        withCredentials: true
      });
      if (!liked) {
        setLikes(likes + 1);
        setLiked(true);
      } else {
        setLikes(likes - 1);
        setLiked(false);
      }
    } catch (error) {
      console.error('Error liking food:', error);
    }
  };

  const handleSave = async () => {
    try {
      await axios.post('http://localhost:3000/api/food/save', { foodItemId: foodId }, {
        withCredentials: true
      });
      if (!saved) {
        setSaves(saves + 1);
        setSaved(true);
      } else {
        setSaves(saves - 1);
        setSaved(false);
      }
    } catch (error) {
      console.error('Error saving food:', error);
    }
  };

  return (
    <div className="video-actions">
      <div className="action-button" onClick={handleLike}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} 
             stroke="currentColor" strokeWidth="2" className={liked ? 'liked' : ''}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        <span className="action-count">{likes}</span>
      </div>

      <div className="action-button" onClick={handleSave}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} 
             stroke="currentColor" strokeWidth="2" className={saved ? 'saved' : ''}>
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
        </svg>
        <span className="action-count">{saves}</span>
      </div>

      <div className="action-button" onClick={onCommentClick}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span className="action-count">{comments}</span>
      </div>
    </div>
  );
};

export default VideoActions;
