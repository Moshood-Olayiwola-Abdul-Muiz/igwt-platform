import React, { useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import { LanguageContext, languages } from './utils/i18n';

const App = () => {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'neon' : 'dark'));
    document.documentElement.style.setProperty('--bg', theme === 'dark' ? '#02020a' : '#05060b');
  };

  const i18n = useMemo(() => ({
    language,
    setLanguage,
    t: (key) => languages[language]?.[key] ?? key
  }), [language]);

  return (
    <LanguageContext.Provider value={i18n}>
      <div className={theme === 'dark' ? 'theme-dark' : 'theme-neon'}>
        <Navbar onToggleTheme={toggleTheme} />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <Footer />
      </div>
    </LanguageContext.Provider>
  );
};

export default App;
