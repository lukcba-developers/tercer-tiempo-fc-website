import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import useAnalytics from '../hooks/useAnalytics';
import { HERO_CONFIG, HERO_STATS, buildSlidesWithHandlers } from '../config/hero';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { trackSponsorCTA } = useAnalytics();

  // Handlers para las diferentes acciones de los slides
  const handlers = useMemo(
    () => ({
      sponsor: () => {
        trackSponsorCTA('hero_cta');
        navigate('/bancanos');
      },
      'scroll-team': () => {
        const teamSection = document.getElementById('team');
        if (teamSection) {
          teamSection.scrollIntoView({ behavior: 'smooth' });
        }
      },
      'navigate-calendario': () => navigate('/calendario'),
    }),
    [navigate, trackSponsorCTA]
  );

  // Construir slides con handlers desde la configuración
  const slides = useMemo(() => buildSlidesWithHandlers(handlers), [handlers]);

  // Auto-avance del carrusel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, HERO_CONFIG.CAROUSEL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Función para cambiar de slide mediante dots
  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  // Función para scroll to matches
  const scrollToMatches = () => {
    const matchesSection = document.getElementById('matches');
    if (matchesSection) {
      matchesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div key={index} className={`hero-slide ${index === currentSlide ? 'active' : ''}`}>
            <div className="hero-overlay"></div>
            <div className="container">
              <div className="hero-content">
                <h1 className="hero-title animate-fadeInUp">{slide.title}</h1>
                <p className="hero-subtitle animate-fadeInUp">{slide.subtitle}</p>
                <div className="hero-actions animate-fadeInUp">
                  <button
                    className="btn btn-gold btn-lg hero-btn-primary"
                    onClick={slide.ctaAction}
                    type="button"
                  >
                    {slide.cta}
                  </button>
                  <button
                    className="btn btn-lg hero-btn-secondary"
                    onClick={slide.secondaryAction || scrollToMatches}
                    type="button"
                  >
                    {slide.secondaryCta || '¿Cuándo jugamos?'}
                  </button>
                </div>

                <div className="hero-stats">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.id} className="stat-item">
                      <span className="stat-number">{stat.number}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => handleDotClick(index)}
            aria-label={`Ir a slide ${index + 1}`}
            type="button"
          />
        ))}
      </div>

      <div className="hero-scroll">
        <span>Scroll para más</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;
