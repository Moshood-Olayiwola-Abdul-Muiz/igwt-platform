import React from 'react';

const TestimonialCard = ({ quote, name, role }) => (
  <div className="card">
    <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>“{quote}”</p>
    <p style={{ fontWeight: 600 }}>{name}</p>
    <p style={{ color: 'var(--muted)' }}>{role}</p>
  </div>
);

export default TestimonialCard;
