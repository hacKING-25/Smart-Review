import React, { useState } from 'react';

function ReviewForm({ onAddReview }) {
  const [formData, setFormData] = useState({ username: '', rating: '', comment: '' });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let currentErrors = {};
    if (!formData.username.trim()) currentErrors.username = "Name is required.";
    if (!formData.comment || formData.comment.length < 10) currentErrors.comment = "Must be 10+ chars.";
    if (!formData.rating) currentErrors.rating = "Rating required.";
    
    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onAddReview(formData); //  Triggering the parent function UP with data
      setFormData({ username: '', rating: '', comment: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
      <input 
        value={formData.username} 
        onChange={(e) => setFormData({...formData, username: e.target.value})} 
        placeholder="Your Name"
      />
      {errors.username && <span style={{color: 'red'}}>{errors.username}</span>}

      <input 
        type="number" 
        value={formData.rating} 
        onChange={(e) => setFormData({...formData, rating: e.target.value})} 
        placeholder="Rating (1-5)"
      />
      {errors.rating && <span style={{color: 'red'}}>{errors.rating}</span>}

      <textarea 
        value={formData.comment} 
        onChange={(e) => setFormData({...formData, comment: e.target.value})} 
        placeholder="Comment"
      />
      {errors.comment && <span style={{color: 'red'}}>{errors.comment}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}


export default ReviewForm;