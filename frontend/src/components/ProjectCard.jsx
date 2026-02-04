import React from 'react';

const ProjectCard = ({ title, budget, skills, status }) => (
  <div className="card" style={{ display: 'grid', gap: '0.8rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h4>{title}</h4>
      <span className="badge">{status}</span>
    </div>
    <p style={{ color: 'var(--muted)' }}>Budget: {budget}</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {skills.map((skill) => (
        <span key={skill} className="badge">{skill}</span>
      ))}
    </div>
    <button className="btn secondary">View Details</button>
  </div>
);

export default ProjectCard;
