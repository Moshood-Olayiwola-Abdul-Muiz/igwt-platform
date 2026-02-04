import React from 'react';

const FeatureCard = ({ title, description }) => (
  <div className="card">
    <h3 style={{ marginBottom: '0.6rem' }}>{title}</h3>
    <p style={{ color: 'var(--muted)' }}>{description}</p>
  </div>
);

export default FeatureCard;
