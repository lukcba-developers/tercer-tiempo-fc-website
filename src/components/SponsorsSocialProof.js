import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useAnalytics from '../hooks/useAnalytics';
import './SponsorsSocialProof.css';

const SponsorsSocialProof = () => {
  const navigate = useNavigate();
  const { trackSocialProofView, trackSponsorCTA } = useAnalytics();
  const sectionRef = useRef(null);

  // Track when section is visible
  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackSocialProofView();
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
  }, [trackSocialProofView]);

  const handleCTAClick = () => {
    trackSponsorCTA('social_proof_cta');
    navigate('/bancanos');
  };

  // Sponsors destacados (solo logos/nombres)
  const featuredSponsors = [
    { id: 1, name: 'Bar El Colo', logo: '🍻' },
    { id: 2, name: 'Parrilla Don Luis', logo: '🥩' },
    { id: 3, name: 'Deportes Córdoba', logo: '⚽' },
    { id: 4, name: 'Kiosco La Esquina', logo: '🥤' },
    { id: 5, name: 'Ferretería El Martillo', logo: '🔨' },
    { id: 6, name: 'Farmacia San Martín', logo: '⚕️' },
  ];

  return (
    <section ref={sectionRef} className="sponsors-social-proof section">
      <div className="container">
        <div className="social-proof-header">
          <p className="social-proof-label">Ya nos bancan</p>
          <h3 className="social-proof-title">
            <span className="highlight-number">12</span> sponsors locales
          </h3>
        </div>

        <div className="sponsors-logos-grid">
          {featuredSponsors.map((sponsor) => (
            <div key={sponsor.id} className="sponsor-logo-card">
              <span className="sponsor-logo-emoji">{sponsor.logo}</span>
              <span className="sponsor-logo-name">{sponsor.name}</span>
            </div>
          ))}
        </div>

        <div className="social-proof-cta">
          <p className="cta-text">¿Querés que tu negocio esté acá?</p>
          <button className="cta-link" onClick={handleCTAClick} type="button">
            Conocé los paquetes →
          </button>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSocialProof;
