import React, { useState } from 'react';
import ReviewForm from './components/review'; 


function App() {
  // Global state to store all submitted reviews
  const [reviews, setReviews] = useState([]);

  const handleAddReview = (newReview) => {
    setReviews([...reviews, { ...newReview, id: Date.now() }]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Smart Review & Feedback Panel</h1>
      
      <ReviewForm onAddReview={handleAddReview} />
      
      <h3>Submitted Reviews ({reviews.length})</h3>
      <ul>
        {reviews.map((r) => (
          <li key={r.id} style={{ margin: '10px 0', borderBottom: '1px solid #ccc' }}>
            <strong>{r.username}</strong> ({r.rating} ⭐)
            <p>{r.comment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;