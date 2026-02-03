import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../styles/auth.css';

const CreateFood = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    video: null
  });
  const [videoPreview, setVideoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('video/')) {
        setFormData(prev => ({
          ...prev,
          video: file
        }));
        setVideoPreview(URL.createObjectURL(file));
        setError('');
      } else {
        setError('Please select a valid video file');
        e.target.value = '';
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('Please enter food name');
      return;
    }
    if (!formData.description.trim()) {
      setError('Please enter description');
      return;
    }
    if (!formData.video) {
      setError('Please select a video');
      return;
    }

    setLoading(true);

    try {
      const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('token='))
        ?.split('=')[1];

      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('video', formData.video);

      const response = await axios.post('http://localhost:3000/api/food', data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      });

      console.log('Food item created:', response.data);
      alert('Food item created successfully!');
      
      // Reset form
      setFormData({ name: '', description: '', video: null });
      setVideoPreview(null);
      
      // Navigate to home or food partner profile
      navigate('/');
    } catch (error) {
      console.error('Error creating food item:', error);
      setError(error.response?.data?.message || 'Failed to create food item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: '600px' }}>
        <div className="auth-header">
          <h1 className="auth-title">Create Food Item</h1>
          <p className="auth-subtitle">Add a new food video to your menu</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Food Name */}
          <div className="form-group">
            <label className="form-label">Food Name</label>
            <input 
              type="text" 
              name="name"
              className="form-input" 
              placeholder="e.g., Spicy Chicken Wings"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              name="description"
              className="form-input" 
              placeholder="Describe your food item..."
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
              required
            />
          </div>

          {/* Video Upload */}
          <div className="form-group">
            <label className="form-label">Upload Video</label>
            <input 
              type="file" 
              accept="video/*"
              onChange={handleVideoChange}
              className="form-input"
              style={{ padding: '8px' }}
              required
            />
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Supported formats: MP4, WebM, MOV
            </p>
          </div>

          {/* Video Preview */}
          {videoPreview && (
            <div className="form-group">
              <label className="form-label">Video Preview</label>
              <div style={{ 
                width: '100%', 
                maxHeight: '300px', 
                background: '#000',
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden'
              }}>
                <video 
                  src={videoPreview} 
                  controls 
                  style={{ 
                    width: '100%', 
                    height: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div style={{
              padding: '12px',
              background: '#fff3cd',
              border: '1px solid #ffc107',
              borderRadius: 'var(--border-radius)',
              color: '#856404',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              {loading ? 'Creating...' : 'Create Food Item'}
            </button>
          </div>

          {/* Cancel Button */}
          <div className="form-actions" style={{ marginTop: '10px' }}>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => navigate('/')}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;