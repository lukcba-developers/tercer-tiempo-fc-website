import React, { useState } from 'react';
import './Donations.css';

const Donations = () => {
  const [selectedAmount, setSelectedAmount] = useState(2500);
  const [customAmount, setCustomAmount] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  const donationLevels = [
    {
      amount: 1000,
      name: 'El Cebador del Alma',
      description: 'Para el fernet del domingo, che',
      icon: '🧋',
      benefits: ['Tu nombre en la web', 'Gracias en el grupo de WhatsApp']
    },
    {
      amount: 2500,
      name: 'El Maestro Asador',
      description: 'Asegurás el carbón y un buen vacío',
      icon: '🥩',
      popular: true,
      benefits: ['Todo lo anterior', 'Remera del equipo', 'Prioridad en los picados']
    },
    {
      amount: 5000,
      name: 'El Corazón de la Cancha',
      description: 'Bancás la bocha nueva y el alquiler',
      icon: '⚽',
      benefits: ['Todo lo anterior', 'Asado gratis mensual', 'Voz en las decisiones']
    },
    {
      amount: 10000,
      name: 'El Padrino del Equipo',
      description: '¡Sos el 10 de la hinchada, loco!',
      icon: '🏆',
      benefits: ['Todo lo anterior', 'Camiseta con tu nombre', 'Invitado VIP a todos los eventos', 'El respeto eterno de la banda']
    }
  ];

  const impactAreas = [
    {
      title: 'Cancha La Gran 7',
      description: 'El alquiler de todos los domingos',
      percentage: 40,
      icon: '🏟️',
      amount: '$120.000/mes'
    },
    {
      title: 'Equipamiento',
      description: 'Pelotas, pecheras, botiquín',
      percentage: 20,
      icon: '👕',
      amount: '$60.000/mes'
    },
    {
      title: 'El Sagrado Tercer Tiempo',
      description: 'Chori, fernet y birra helada',
      percentage: 30,
      icon: '🍻',
      amount: '$90.000/mes'
    },
    {
      title: 'Torneo Relámpago',
      description: 'Inscripción y premios',
      percentage: 10,
      icon: '🏆',
      amount: '$30.000/mes'
    }
  ];

  const handleDonation = () => {
    const amount = isCustom ? customAmount : selectedAmount;
    console.log(`Procesando donación de $${amount} ARS`);
    // Integración con MercadoPago o transferencia bancaria
    window.open(`https://wa.me/5493512345678?text=Hola!%20Quiero%20bancar%20al%20equipo%20con%20$${amount}`, '_blank');
  };

  return (
    <section id="donations" className="donations section">
      <div className="container">
        <div className="donations-hero">
          <img src="/apoyo_al_club_donaciones.png" alt="Apoya al Tercer Tiempo FC" className="donations-hero-image" />
          <div className="donations-hero-overlay"></div>
          <div className="donations-hero-content">
            <span className="badge-tercer-puesto">🏆 3er Puesto Torneo Relámpago Invierno 2025</span>
            <h2 className="section-title">¡Bancá a la Banda, Che!</h2>
            <p className="section-subtitle">
              Desde aquel asado del miércoles que nos cambió la vida. Ahora somos 50+ locos que no paran de darle a la redonda.
            </p>
          </div>
        </div>

        {/* Impacto de las donaciones */}
        <div className="impact-section">
          <h3 className="impact-title">¿En qué se va la guita? (Total: $300.000/mes)</h3>
          <div className="impact-grid">
            {impactAreas.map((area, index) => (
              <div key={index} className="impact-card">
                <div className="impact-icon">{area.icon}</div>
                <h4>{area.title}</h4>
                <p>{area.description}</p>
                <div className="impact-amount">{area.amount}</div>
                <div className="impact-bar">
                  <div
                    className="impact-progress"
                    style={{ width: `${area.percentage}%` }}
                  >
                    <span>{area.percentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selector de cantidad */}
        <div className="donation-selector">
          <h3 className="selector-title">Elegí cuánto querés poner, loco</h3>

          <div className="donation-amounts">
            {donationLevels.map((level) => (
              <div
                key={level.amount}
                className={`donation-card ${selectedAmount === level.amount && !isCustom ? 'selected' : ''} ${level.popular ? 'popular' : ''}`}
                onClick={() => {
                  setSelectedAmount(level.amount);
                  setIsCustom(false);
                }}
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
                <span>Alias: TERCER.TIEMPO.FC</span>
              </div>
            </div>
          </div>

          {/* Botón de donación */}
          <div className="donation-action">
            <button
              className="btn btn-gold btn-lg donation-btn"
              onClick={handleDonation}
            >
              ¡Poné ${isCustom ? (customAmount || '0') : selectedAmount.toLocaleString('es-AR')} para la banda!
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
              <p>"Dale que va, loco. Pongo $2500 todos los meses porque acá encontré amigos de verdad. El fútbol es la excusa, che."</p>
              <div className="testimonial-author">
                <strong>El Toti Rodríguez</strong>
                <span>Fundador · Mediocampista · Asador oficial</span>
              </div>
            </div>
            <div className="testimonial">
              <p>"Metele que son pasteles! Desde que empecé a bancar con $5000, tengo asado gratis y la remera con mi nombre. ¡Una masa!"</p>
              <div className="testimonial-author">
                <strong>Fede 'La Muralla'</strong>
                <span>Arquero · 300 penales atajados</span>
              </div>
            </div>
            <div className="testimonial">
              <p>"Empecé poniendo $1000 y ahora soy padrino. Ver crecer esto desde aquel miércoles del asado... no tiene precio, negro."</p>
              <div className="testimonial-author">
                <strong>Juan 'El Profe'</strong>
                <span>DT · Motivador · 10 copas ganadas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contador de impacto */}
        <div className="impact-counter">
          <div className="counter-item">
            <span className="counter-number">52</span>
            <span className="counter-label">Locos en la banda</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">$3.6M</span>
            <span className="counter-label">Juntado en 2024</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">156</span>
            <span className="counter-label">Domingos jugados</span>
          </div>
          <div className="counter-item">
            <span className="counter-number">312</span>
            <span className="counter-label">Asados compartidos</span>
          </div>
        </div>

        {/* Call to action con WhatsApp */}
        <div className="whatsapp-cta">
          <h3>¿Tenés dudas? ¡Hablemos por WhatsApp!</h3>
          <a href="https://wa.me/5493512345678" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            <span>📱</span> Escribinos al +54 9 351 234-5678
          </a>
        </div>
      </div>
    </section>
  );
};

export default Donations;