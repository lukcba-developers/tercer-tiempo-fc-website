import React, { useState, useEffect } from 'react';
import './Donaciones.css';
import { useWhatsApp } from '../hooks';
import SEO from '../components/SEO';
import SEO_CONFIG from '../config/seo';
import { trackEvent, SPONSOR_EVENTS } from '../utils/analytics';
import LazyImage from '../components/LazyImage';

/**
 * Página de Donaciones - Optimizada para conversión
 * Landing page dedicada con foco en captar donaciones
 */
const Donaciones = () => {
  const [copiedAlias, setCopiedAlias] = useState(false);
  const { sendDonationMessage } = useWhatsApp();

  const alias = 'tercer-tiempo-fc';

  // Track page view
  useEffect(() => {
    trackEvent(SPONSOR_EVENTS.DONACIONES_PAGE_VIEW);
  }, []);

  const handleCopyAlias = async () => {
    // Track alias copy
    trackEvent(SPONSOR_EVENTS.DONATION_ALIAS_COPY, {
      alias: alias,
    });
    try {
      // Intentar con Clipboard API (método moderno)
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(alias);
        setCopiedAlias(true);
        setTimeout(() => setCopiedAlias(false), 2000);
      } else {
        // Fallback para navegadores viejos o HTTP (no HTTPS)
        const textArea = document.createElement('textarea');
        textArea.value = alias;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          document.execCommand('copy');
          textArea.remove();
          setCopiedAlias(true);
          setTimeout(() => setCopiedAlias(false), 2000);
        } catch (err) {
          console.error('Fallback: Error copiando alias:', err);
          textArea.remove();
          // Mostrar alerta si todo falla
          alert(`Copiá este alias: ${alias}`);
        }
      }
    } catch (err) {
      console.error('Error copiando alias:', err);
      // Mostrar alerta como último recurso
      alert(`Copiá este alias: ${alias}`);
    }
  };

  const handleQuickDonation = (amount) => {
    // Track donation amount click
    trackEvent(SPONSOR_EVENTS.DONATION_AMOUNT_CLICK, {
      amount: amount,
      currency: 'ARS',
    });
    sendDonationMessage(amount, '');
  };

  // Montos sugeridos optimizados para conversión
  const quickAmounts = [
    {
      amount: 500,
      label: '$500',
      icon: '💧',
      desc: 'Hidratación para el equipo',
      mobileHidden: true,
    },
    { amount: 1000, label: '$1.000', icon: '⚽', desc: 'Material deportivo', mobileHidden: true },
    { amount: 2500, label: '$2.500', icon: '🥩', desc: 'Asado del tercer tiempo', popular: true },
    { amount: 5000, label: '$5.000', icon: '👕', desc: 'Camiseta para un jugador' },
    { amount: 10000, label: '$10.000', icon: '🏟️', desc: 'Alquiler de cancha' },
    {
      amount: 20000,
      label: '$20.000',
      icon: '🏆',
      desc: 'Equipamiento completo',
      mobileHidden: true,
    },
  ];

  return (
    <div className="donaciones-page">
      <SEO {...SEO_CONFIG.donaciones} />
      {/* Hero Section - Impacto Emocional */}
      <section className="donaciones-hero">
        <div className="hero-background">
          <LazyImage
            src="/apoyo_al_club_donaciones.png"
            alt="Apoyá al Tercer Tiempo FC"
            priority={true}
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="container">
            <span className="hero-badge">💚 Unite al Equipo</span>
            <h1 className="hero-title">
              <span className="title-line">Con tu Apoyo,</span>
              <span className="title-line">Seguimos en la Cancha</span>
            </h1>
            <p className="hero-subtitle">
              Cada peso que aportes va directo a la cancha, las pelotas y el tercer tiempo.
              <br />
              <strong>Transferí y listo. Sin vueltas.</strong>
            </p>

            {/* Alias Card - SUPER PROMINENTE */}
            <div className="alias-card">
              <div className="alias-label">Alias CBU</div>
              <div
                className="alias-value"
                onClick={handleCopyAlias}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleCopyAlias();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Copiar alias tercer-tiempo-fc"
              >
                <span className="alias-icon">📱</span>
                <span className="alias-text">{alias}</span>
                <button
                  className="alias-copy-btn"
                  aria-label="Copiar alias"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyAlias();
                  }}
                >
                  {copiedAlias ? '✓ Copiado' : '📋 Copiar'}
                </button>
              </div>
              <div className="alias-hint">
                Hace click para copiar · Funciona en Mercado Pago, todos los bancos y billeteras
              </div>
            </div>

            {/* Quick Amounts */}
            <div className="quick-amounts">
              <p className="quick-amounts-title">¿Cuánto querés aportar?</p>
              <div className="quick-amounts-grid">
                {quickAmounts.map((item) => (
                  <button
                    key={item.amount}
                    className={`quick-amount-btn ${item.popular ? 'popular' : ''} ${item.mobileHidden ? 'mobile-hidden' : ''}`}
                    onClick={() => handleQuickDonation(item.amount)}
                  >
                    {item.popular && <span className="popular-badge">Más elegido</span>}
                    <span className="amount-icon">{item.icon}</span>
                    <span className="amount-label">{item.label}</span>
                    <span className="amount-desc">{item.desc}</span>
                  </button>
                ))}
              </div>
              <p className="quick-amounts-note">
                Click para recibir los datos completos por WhatsApp
              </p>
            </div>

            {/* CTA Actions */}
            <div className="hero-cta-actions">
              <a
                href="https://wa.me/5493513088400?text=Hola!%20Quiero%20hacer%20una%20donación%20al%20equipo"
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>💬</span> Avisanos por WhatsApp
              </a>
              <a href="/" className="btn btn-secondary btn-lg">
                Volver al Inicio
              </a>
            </div>

            <p className="hero-cta-note">
              🔒 100% seguro y transparente · Gracias por bancar a la banda
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donaciones;
