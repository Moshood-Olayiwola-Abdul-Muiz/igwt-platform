import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import ProjectCard from '../components/ProjectCard';
import SearchFilter from '../components/SearchFilter';
import ReviewCard from '../components/ReviewCard';
import { LanguageContext } from '../utils/i18n';
import { sampleProjects } from '../utils/sampleData';

const Landing = () => {
  const { t } = useContext(LanguageContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = sampleProjects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge">{t('hero.badge')}</span>
            <h1 className="section-title" style={{ marginTop: '1rem' }}>{t('hero.title')}</h1>
            <p style={{ color: 'var(--muted)', maxWidth: '640px', marginTop: '1rem' }}>{t('hero.subtitle')}</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <button className="btn">{t('hero.primary')}</button>
              <button className="btn secondary">{t('hero.secondary')}</button>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <div>
                <h3>0% commission</h3>
                <p style={{ color: 'var(--muted)' }}>Keep 100% of earnings</p>
              </div>
              <div>
                <h3>$3/month</h3>
                <p style={{ color: 'var(--muted)' }}>7-day free trial</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('features.title')}</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>{t('features.subtitle')}</p>
          <div className="grid grid-3">
            {t('features.items').map((feature) => (
              <FeatureCard key={feature.title} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 className="section-title">{t('search.title')}</h2>
              <p style={{ color: 'var(--muted)' }}>{t('search.subtitle')}</p>
            </div>
            <button className="btn secondary">{t('search.cta')}</button>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <SearchFilter onSearch={setSearchTerm} />
          </div>
          <div className="grid grid-3" style={{ marginTop: '2rem' }}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('pricing.title')}</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>{t('pricing.subtitle')}</p>
          <div className="grid grid-2">
            <PricingCard
              title="Starter"
              price="$0"
              description="Preview the marketplace"
              features={["Browse projects", "Limited messaging", "Try AI suggestions"]}
            />
            <PricingCard
              title="Pro"
              price="$3 / month"
              badge="7-day free trial"
              description="Unlimited access to IGWT features"
              features={["Post & apply to projects", "Unlimited messaging", "Priority support", "No commission cuts"]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('testimonials.title')}</h2>
          <div className="grid grid-3" style={{ marginTop: '2rem' }}>
            {t('testimonials.items').map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{t('reviews.title')}</h2>
          <div className="grid grid-3" style={{ marginTop: '2rem' }}>
            {t('reviews.items').map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container card" style={{ display: 'grid', gap: '1.5rem', textAlign: 'center' }}>
          <h2 className="section-title">{t('cta.title')}</h2>
          <p style={{ color: 'var(--muted)' }}>{t('cta.subtitle')}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn">{t('cta.primary')}</button>
            <button className="btn secondary">{t('cta.secondary')}</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
