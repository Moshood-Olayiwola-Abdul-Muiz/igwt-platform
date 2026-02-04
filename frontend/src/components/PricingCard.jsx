import React from 'react';

const PricingCard = ({ title, price, description, features, badge }) => (
  <div className="card" style={{ position: 'relative' }}>
    {badge && <span className="badge" style={{ position: 'absolute', top: '1rem', right: '1rem' }}>{badge}</span>}
    <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ fontSize: '2rem', fontWeight: 700 }}>{price}</p>
    <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>{description}</p>
    <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem', color: 'var(--muted)' }}>
      {features.map((feature) => (
        <li key={feature}>• {feature}</li>
      ))}
    </ul>
    <button className="btn" style={{ marginTop: '1.5rem', width: '100%' }}>Start Free Trial</button>
  </div>
);

export default PricingCard;
