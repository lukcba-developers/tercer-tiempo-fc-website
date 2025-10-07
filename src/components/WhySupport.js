import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useAnalytics from '../hooks/useAnalytics';
import Button from './common/Button/Button';
import FadeIn from './FadeIn';
import './WhySupport.css';

const WhySupport = () => {
  const navigate = useNavigate();
  const { trackWhySupportView, trackSponsorCTA } = useAnalytics();
  const sectionRef = useRef(null);

  // Track when section is visible
  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackWhySupportView();
        }
      },
      { threshold: 0.5 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [trackWhySupportView]);

  const handleCTAClick = () => {
    trackSponsorCTA('why_support_cta');
    navigate('/bancanos');
  };

  const benefits = [
    {
      id: 1,
      icon: '🎯',
      title: 'Visibilidad Real',
      description:
        'Tu logo en nuestras remeras. 15+ jugadores lo usan cada sábado + Redes sociales (1000+ seguidores)',
    },
    {
      id: 2,
      icon: '🤝',
      title: 'Networking Local',
      description:
        'Conectá con otros comercios y familias de Despeñaderos. Eventos exclusivos para sponsors.',
    },
    {
      id: 3,
      icon: '💚',
      title: 'Impacto Comunitario',
      description:
        'Ayudás a mantener vivo el fútbol amateur en el barrio. Los pibes te lo van a agradecer.',
    },
  ];

  return (
    <section ref={sectionRef} className="why-support section">
      <div className="container">
        <div className="why-support-header">
          <span className="section-badge">🤝 Sponsors</span>
          <h2 className="section-title">¿Por Qué Bancarnos?</h2>
          <p className="section-subtitle">
            No vendemos humo, che. Acá está lo que realmente ganás siendo sponsor de Tercer Tiempo
            FC.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <FadeIn key={benefit.id} direction="up" delay={index * 100}>
              <div className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="why-support-cta">
          <Button variant="gold" size="large" onClick={handleCTAClick}>
            Ver Paquetes y Precios
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhySupport;
