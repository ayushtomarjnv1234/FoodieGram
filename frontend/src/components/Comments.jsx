import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/comments.css';

const Comments = ({ foodId, onCommentCountChange }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/auth/user/profile', {
          withCredentials: true
        });
        setIsLoggedIn(true);
        setCurrentUserId(response.data.user.id);
      } catch (error) {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  }, []);

  // Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/comments/${foodId}`);
        setComments(response.data.comments || []);
        setLoading(false);
        if (onCommentCountChange) {
          onCommentCountChange(response.data.comments?.length || 0);
        }
      } catch (error) {
        console.error('Error fetching comments:', error);
        setLoading(false);
      }
    };

    fetchComments();
  }, [foodId, onCommentCountChange]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/comments',
        { foodId, text: newComment },
        { withCredentials: true }
      );
      const updatedComments = [response.data.comment, ...comments];
      setComments(updatedComments);
      setNewComment('');
      if (onCommentCountChange) {
        onCommentCountChange(updatedComments.length);
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      alert('Failed to add comment. Please try again.');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await axios.delete(`http://localhost:3000/api/comments/${commentId}`, {
        withCredentials: true
      });
      const updatedComments = comments.filter(c => c.id !== commentId);
      setComments(updatedComments);
      if (onCommentCountChange) {
        onCommentCountChange(updatedComments.length);
      }
    } catch (error) {
      console.error('Error deleting comment:', error);
      alert('Failed to delete comment.');
    }
  };

  const handleEditComment = async (commentId) => {
    if (!editText.trim()) return;

    try {
      const response = await axios.put(
        `http://localhost:3000/api/comments/${commentId}`,
        { text: editText },
        { withCredentials: true }
      );
      setComments(comments.map(c => c.id === commentId ? response.data.comment : c));
      setEditingId(null);
      setEditText('');
    } catch (error) {
      console.error('Error updating comment:', error);
      alert('Failed to update comment.');
    }
  };

  const startEditing = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
  };

  if (loading) {
    return <div className="comments-container">Loading comments...</div>;
  }

  return (
    <div className="comments-container">
      <div className="comments-header">
        <h3>Comments ({comments.length})</h3>
      </div>

      {isLoggedIn ? (
        <form className="comment-form" onSubmit={handleAddComment}>
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="comment-input"
          />
          <button type="submit" className="comment-submit-btn">Post</button>
        </form>
      ) : (
        <div className="login-prompt">
          <p>Please log in to add comments</p>
        </div>
      )}

      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <div className="comment-user-info">
                  <span className="comment-username">{comment.user?.fullName || 'Anonymous'}</span>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
                {isLoggedIn && currentUserId === comment.userId && (
                  <div className="comment-actions">
                    <button 
                      className="comment-action-btn edit-btn"
                      onClick={() => startEditing(comment)}
                    >
                      Edit
                    </button>
                    <button 
                      className="comment-action-btn delete-btn"
                      onClick={() => handleDeleteComment(comment.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {editingId === comment.id ? (
                <div className="comment-edit-form">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="comment-edit-input"
                  />
                  <div className="edit-actions">
                    <button 
                      className="edit-save-btn"
                      onClick={() => handleEditComment(comment.id)}
                    >
                      Save
                    </button>
                    <button 
                      className="edit-cancel-btn"
                      onClick={cancelEditing}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="comment-text">{comment.text}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Comments;
