import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { sampleProjects, stats } from '../utils/sampleData';

const Dashboard = () => (
  <section className="section">
    <div className="container" style={{ display: 'grid', gap: '2rem' }}>
      <div className="card" style={{ display: 'grid', gap: '1rem' }}>
        <h2>Welcome back, Amina</h2>
        <p style={{ color: 'var(--muted)' }}>Manage your profile, subscription, and active projects.</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <p style={{ color: 'var(--muted)' }}>Subscription</p>
            <h3>Pro • Trial Day 4/7</h3>
          </div>
          <div>
            <p style={{ color: 'var(--muted)' }}>Next billing</p>
            <h3>$3 on May 18</h3>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn">Manage subscription</button>
          <button className="btn secondary">Update profile</button>
        </div>
      </div>

      <div className="grid grid-3">
        {stats.map((item) => (
          <div key={item.label} className="card">
            <h3>{item.value}</h3>
            <p style={{ color: 'var(--muted)' }}>{item.label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 style={{ marginBottom: '1rem' }}>Active Projects</h2>
        <div className="grid grid-3">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>

      <div className="card" style={{ display: 'grid', gap: '1rem' }}>
        <h2>AI Project Suggestions</h2>
        <p style={{ color: 'var(--muted)' }}>Based on your profile, we found projects that match your network marketing experience.</p>
        <ul style={{ color: 'var(--muted)', display: 'grid', gap: '0.6rem', marginLeft: '1rem' }}>
          <li>Lead generation funnel setup for wellness brand</li>
          <li>Social media launch campaign for SaaS tool</li>
          <li>Affiliate onboarding and training program</li>
        </ul>
      </div>
    </div>
  </section>
);

export default Dashboard;
