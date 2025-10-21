import React, { memo } from 'react';
import PropTypes from 'prop-types';
import SafeImage from '../common/SafeImage';

/**
 * Sponsor Card Component - Memoized for performance
 * Renders a sponsor card with logo, info, and contact button
 */
const SponsorCard = memo(({ sponsor, type, onContact }) => {
  const typeClasses = {
    principal: 'sponsor-card principal-card',
    colaborador: 'sponsor-card colaborador-card',
    amigo: 'sponsor-card amigo-card',
  };

  const badgeLabels = {
    principal: 'Principal',
    colaborador: 'Colaborador',
  };

  return (
    <div className={typeClasses[type]}>
      {badgeLabels[type] && (
        <div className={`sponsor-badge ${type}-badge`}>{badgeLabels[type]}</div>
      )}
      <div className="sponsor-logo">
        {sponsor.logo.startsWith('/') || sponsor.logo.startsWith('http') ? (
          <SafeImage
            src={sponsor.logo}
            alt={sponsor.name}
            className="sponsor-logo-img"
            fallbackIcon={sponsor.name.charAt(0)}
          />
        ) : (
          sponsor.logo
        )}
      </div>
      <h4 className="sponsor-name">{sponsor.name}</h4>
      {type !== 'amigo' && <span className="sponsor-category">{sponsor.category}</span>}
      <p className="sponsor-description">{sponsor.description}</p>
      <div className="sponsor-benefits">
        {type === 'principal' && <span className="benefits-label">🎁 Beneficio:</span>}
        {type === 'colaborador' && <span className="benefits-label">🎁</span>}
        <p>{sponsor.benefits}</p>
      </div>
      <div className="sponsor-contact-buttons">
        {sponsor.contactInfo?.whatsapp && (
          <button
            className="sponsor-contact-btn whatsapp-btn"
            onClick={() => onContact(sponsor.contactInfo.whatsapp)}
          >
            📱 WHATSAPP
          </button>
        )}
        {sponsor.contactInfo?.instagram && (
          <button
            className="sponsor-contact-btn instagram-btn"
            onClick={() => onContact(sponsor.contactInfo.instagram)}
          >
            📸 INSTAGRAM
          </button>
        )}
        {sponsor.contactInfo?.maps && (
          <button
            className="sponsor-contact-btn maps-btn"
            onClick={() => onContact(sponsor.contactInfo.maps)}
          >
            📍 MAPS
          </button>
        )}
      </div>
    </div>
  );
});

SponsorCard.displayName = 'SponsorCard';

SponsorCard.propTypes = {
  sponsor: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string,
    description: PropTypes.string.isRequired,
    logo: PropTypes.string.isRequired,
    type: PropTypes.string,
    contactInfo: PropTypes.shape({
      whatsapp: PropTypes.string,
      instagram: PropTypes.string,
      maps: PropTypes.string,
      telefono: PropTypes.string,
      email: PropTypes.string,
      web: PropTypes.string,
    }),
    benefits: PropTypes.string.isRequired,
  }).isRequired,
  type: PropTypes.oneOf(['principal', 'colaborador', 'amigo']).isRequired,
  onContact: PropTypes.func.isRequired,
};

export default SponsorCard;
