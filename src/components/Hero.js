import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAnalytics from '../hooks/useAnalytics';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { trackSponsorCTA } = useAnalytics();

  const handleSponsorClick = () => {
    trackSponsorCTA('hero_cta');
    navigate('/bancanos');
  };

  const slides = [
    {
      title: 'La banda que no para de crecer',
      subtitle: '15+ locos, ∞ risas, puro fútbol amateur',
      cta: '🤝 Bancá al Equipo',
      ctaAction: handleSponsorClick,
      secondaryCta: 'Conocé más',
      secondaryAction: () => {
        const teamSection = document.getElementById('team');
        if (teamSection) {
          teamSection.scrollIntoView({ behavior: 'smooth' });
        }
      },
      image: 'fans',
    },
    {
      title: (
        <>
          <span className="title-line">¡Acá se patea la bocha</span>
          <span className="title-line">y se cultiva la amistad!</span>
        </>
      ),
      subtitle: 'Desde aquel picado, ¡formamos una familia que no se achica con nada!',
      cta: '🤝 Bancá al Equipo',
      ctaAction: handleSponsorClick,
      secondaryCta: '¿Cuándo jugamos?',
      secondaryAction: () => navigate('/calendario'),
      image: 'stadium',
    },
    {
      title: 'El verdadero Tercer Tiempo',
      subtitle: 'Donde el asado y la amistad son tan importantes como el gol',
      cta: '🤝 Bancá al Equipo',
      ctaAction: handleSponsorClick,
      secondaryCta: 'Ver Partidos',
      secondaryAction: () => navigate('/calendario'),
      image: 'celebration',
    },
  ];

  // Auto-avance del carrusel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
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
                  <div className="stat-item">
                    <span className="stat-number">2025</span>
                    <span className="stat-label">Desde que la bocha nos unió</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">15+</span>
                    <span className="stat-label">La banda que no para de crecer</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">∞</span>
                    <span className="stat-label">Risas compartidas</span>
                  </div>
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
