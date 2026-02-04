import React from 'react';

const ReviewCard = ({ name, rating, feedback }) => (
  <div className="card">
    <p style={{ fontWeight: 600 }}>{name}</p>
    <p style={{ color: 'var(--accent)' }}>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</p>
    <p style={{ color: 'var(--muted)' }}>{feedback}</p>
  </div>
);

export default ReviewCard;
