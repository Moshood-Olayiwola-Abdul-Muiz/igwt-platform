import React from 'react';

const SearchFilter = ({ onSearch }) => (
  <div className="card" style={{ display: 'grid', gap: '1rem' }}>
    <h3>Search Projects & Freelancers</h3>
    <input className="input" placeholder="Search by skill, title, or name" onChange={(event) => onSearch(event.target.value)} />
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <button className="btn secondary">Marketing</button>
      <button className="btn secondary">Design</button>
      <button className="btn secondary">Development</button>
      <button className="btn secondary">Strategy</button>
    </div>
  </div>
);

export default SearchFilter;
