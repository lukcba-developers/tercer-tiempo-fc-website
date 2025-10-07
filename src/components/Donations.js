import React, { useState } from 'react';
import './Donations.css';
import { useWhatsApp } from '../hooks';
import LazyImage from './LazyImage';

/**
 * Donations component
 * Refactored to use custom hooks and constants
 */
const Donations = () => {
  const [selectedAmount, setSelectedAmount] = useState(2500);
  const [customAmount, setCustomAmount] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const { sendDonationMessage } = useWhatsApp();

  // Extended donation levels with additional tiers
  const donationLevels = [
    {
      amount: 1000,
      name: 'El Cebador del Alma',
      description: 'Para el fernet del domingo, che',
      icon: '🧋',
      benefits: ['Tu nombre en la web', 'Gracias en el grupo de WhatsApp'],
    },
    {
      amount: 2500,
      name: 'El Maestro Asador',
      description: 'Asegurás el carbón y un buen vacío',
      icon: '🥩',
      popular: true,
      benefits: ['Todo lo anterior', 'Remera del equipo', 'Prioridad en los picados'],
    },
    {
      amount: 5000,
      name: 'El Corazón de la Cancha',
      description: 'Bancás la bocha nueva y el alquiler',
      icon: '⚽',
      benefits: ['Todo lo anterior', 'Asado gratis mensual', 'Voz en las decisiones'],
    },
    {
      amount: 10000,
      name: 'El Padrino del Equipo',
      description: '¡Sos el 10 de la hinchada, loco!',
      icon: '🏆',
      benefits: [
        'Todo lo anterior',
        'Camiseta con tu nombre',
        'Invitado VIP a todos los eventos',
        'El respeto eterno de la banda',
      ],
    },
  ];

  const handleDonation = () => {
    const amount = isCustom ? customAmount : selectedAmount;
    const tierName = donationLevels.find((l) => l.amount === selectedAmount)?.name || '';

    if (!amount || amount < 100) {
      alert('El monto mínimo es $100');
      return;
    }

    sendDonationMessage(amount, tierName);
  };

  return (
    <section id="donations" className="donations section">
      <div className="container">
        <div className="donations-hero">
          <LazyImage
            src="/apoyo_al_club_donaciones.png"
            alt="Apoya al Tercer Tiempo FC"
            className="donations-hero-image"
            priority={false}
          />
          <div className="donations-hero-overlay"></div>
          <div className="donations-hero-content">
            <span className="badge-tercer-puesto">💚 ¡Sumate al Equipo!</span>
            <h2 className="section-title">Con tu Donación, Seguimos en la Cancha</h2>
            <p className="section-subtitle">
              Es fácil: transferí al alias <strong>tercer-tiempo-fc</strong> y listo. Cada aporte
              suma para la cancha, las pelotas y el tercer tiempo.
            </p>
            <div className="hero-alias-highlight">
              <span className="alias-icon">📱</span>
              <span className="alias-text">tercer-tiempo-fc</span>
            </div>
          </div>
        </div>

        {/* Selector de cantidad */}
        <div className="donation-selector">
          <h3 className="selector-title">¿Cuánto podés bancar?</h3>
          <p className="selector-subtitle">
            Cualquier monto ayuda a mantener al equipo en la cancha. Solo transferí al alias{' '}
            <strong>tercer-tiempo-fc</strong>
          </p>

          <div className="donation-amounts">
            {donationLevels.map((level) => (
              <div
                key={level.amount}
                className={`donation-card ${selectedAmount === level.amount && !isCustom ? 'selected' : ''} ${level.popular ? 'popular' : ''}`}
                onClick={() => {
                  setSelectedAmount(level.amount);
                  setIsCustom(false);
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedAmount(level.amount);
                    setIsCustom(false);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                {level.popular && <span className="popular-badge">¡El favorito de la banda!</span>}
                <div className="donation-icon">{level.icon}</div>
                <div className="donation-amount">${level.amount.toLocaleString('es-AR')}</div>
                <div className="donation-name">{level.name}</div>
                <div className="donation-description">{level.description}</div>
                {level.benefits && (
                  <ul className="donation-benefits">
                    {level.benefits.map((benefit, idx) => (
                      <li key={idx}>✓ {benefit}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Cantidad personalizada */}
            <div
              className={`donation-card custom-card ${isCustom ? 'selected' : ''}`}
              onClick={() => setIsCustom(true)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setIsCustom(true);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <div className="donation-icon">💚</div>
              <input
                type="number"
                placeholder="$"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setIsCustom(true);
                }}
                onClick={(e) => e.stopPropagation()}
                className="custom-input"
                min="100"
                step="100"
              />
              <div className="donation-name">Lo que te pinte</div>
              <div className="donation-description">Dale que va, todo suma</div>
            </div>
          </div>

          {/* Métodos de pago */}
          <div className="payment-methods">
            <h4>Formas de bancar:</h4>
            <div className="payment-grid">
              <div className="payment-method">
                <span className="payment-icon">💳</span>
                <span>MercadoPago</span>
              </div>
              <div className="payment-method">
                <span className="payment-icon">🏦</span>
                <span>Transferencia</span>
              </div>
              <div className="payment-method">
                <span className="payment-icon">💵</span>
                <span>Efectivo en la cancha</span>
              </div>
              <div className="payment-method">
                <span className="payment-icon">📱</span>
                <span>Alias: tercer-tiempo-fc</span>
              </div>
            </div>
          </div>

          {/* Botón de donación */}
          <div className="donation-action">
            <button className="btn btn-gold btn-lg donation-btn" onClick={handleDonation}>
              ¡Poné ${isCustom ? customAmount || '0' : selectedAmount.toLocaleString('es-AR')} para
              la banda!
            </button>
            <p className="donation-secure">
              <span className="secure-icon">📱</span>
              Te mandamos por WhatsApp los datos · 100% transparente
            </p>
          </div>
        </div>

        {/* Testimonios */}
        <div className="donor-testimonials">
          <h3>Lo que dice la banda que banca</h3>
          <div className="testimonials-grid">
            <div className="testimonial">
              <p>
                "Dale que va, loco. Pongo $2500 todos los meses porque acá encontré amigos de
                verdad. El fútbol es la excusa, che."
              </p>
              <div className="testimonial-author">
                <strong>El Toti Rodríguez</strong>
                <span>Fundador · Mediocampista · Asador oficial</span>
              </div>
            </div>
            <div className="testimonial">
              <p>
                "Metele que son pasteles! Desde que empecé a bancar con $5000, tengo asado gratis y
                la remera con mi nombre. ¡Una masa!"
              </p>
              <div className="testimonial-author">
                <strong>Fede 'La Muralla'</strong>
                <span>Arquero · 300 penales atajados</span>
              </div>
            </div>
            <div className="testimonial">
              <p>
                "Empecé poniendo $1000 y ahora soy padrino. Ver crecer esto desde aquel miércoles
                del asado... no tiene precio, negro."
              </p>
              <div className="testimonial-author">
                <strong>Juan 'El Profe'</strong>
                <span>DT · Motivador · 10 copas ganadas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action con WhatsApp */}
        <div className="whatsapp-cta">
          <h3>¿Tenés dudas? ¡Hablemos por WhatsApp!</h3>
          <a
            href="https://wa.me/5493513088400"
            className="btn btn-primary btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>📱</span> Escribinos al +54 9 351 3088400
          </a>
        </div>
      </div>
    </section>
  );
};

export default Donations;
