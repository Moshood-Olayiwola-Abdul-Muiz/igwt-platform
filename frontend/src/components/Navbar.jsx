import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../utils/i18n';

const Navbar = ({ onToggleTheme }) => {
  const { language, setLanguage, t } = useContext(LanguageContext);

  return (
    <nav className="container" style={{ padding: '1.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
      <Link to="/" style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '0.12rem' }}>IGWT PLATFORM</Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/dashboard">{t('nav.dashboard')}</Link>
        <Link to="/admin">{t('nav.admin')}</Link>
        <label className="toggle">
          <span>{t('nav.language')}</span>
          <select
            className="input"
            style={{ padding: '0.4rem 0.6rem' }}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            <option value="en">English</option>
            <option value="yo">Yorùbá</option>
            <option value="fr">Français</option>
          </select>
        </label>
        <button className="btn secondary" onClick={onToggleTheme}>{t('nav.toggle')}</button>
        <button className="btn">{t('nav.cta')}</button>
      </div>
    </nav>
  );
};

export default Navbar;
