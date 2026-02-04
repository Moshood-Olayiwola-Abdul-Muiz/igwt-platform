import React from 'react';

const Footer = () => (
  <footer className="section" style={{ borderTop: '1px solid rgba(20, 179, 255, 0.2)' }}>
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h4 style={{ marginBottom: '0.5rem' }}>IGWT PLATFORM</h4>
          <p style={{ color: 'var(--muted)', maxWidth: '320px' }}>
            A no-commission freelance marketplace for network marketers and global talent.
          </p>
        </div>
        <div>
          <p style={{ marginBottom: '0.4rem' }}>Contact</p>
          <p style={{ color: 'var(--muted)' }}>hello@igwtplatform.com</p>
        </div>
        <div>
          <p style={{ marginBottom: '0.4rem' }}>Legal</p>
          <p style={{ color: 'var(--muted)' }}>Privacy • Terms • Cookies</p>
        </div>
      </div>
      <p style={{ color: 'var(--muted)' }}>© 2024 IGWT PLATFORM. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
