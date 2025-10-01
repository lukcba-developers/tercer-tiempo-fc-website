import React, { useState } from 'react';
import './Membership.css';

const Membership = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');

  const plans = [
    {
      id: 'basic',
      name: 'Socio Básico',
      price: '19',
      period: '/mes',
      features: [
        'Acceso a noticias exclusivas',
        'Descuentos en merchandising',
        'Prioridad en compra de entradas',
        'Newsletter semanal',
        'Acceso a la app móvil'
      ],
      popular: false
    },
    {
      id: 'premium',
      name: 'Socio Premium',
      price: '39',
      period: '/mes',
      features: [
        'Todo lo del plan Básico',
        'Streaming de partidos en vivo',
        'Meet & Greet con jugadores',
        'Merchandising exclusivo gratis',
        'Acceso a zonas VIP del estadio',
        'Invitaciones a eventos especiales',
        'Certificado de socio premium'
      ],
      popular: true,
      savings: 'Ahorra 20%'
    },
    {
      id: 'vip',
      name: 'Socio VIP',
      price: '99',
      period: '/mes',
      features: [
        'Todo lo del plan Premium',
        'Palco privado en el estadio',
        'Parking reservado',
        'Cenas con el equipo',
        'Viajes con el equipo',
        'Merchandising ilimitado',
        'Asistente personal en eventos',
        'Acceso total a instalaciones'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Carlos Mendoza",
      role: "Socio Premium desde 2019",
      text: "Ser socio premium ha transformado mi experiencia como fan. Los beneficios son increíbles.",
      rating: 5
    },
    {
      name: "María González",
      role: "Socia VIP",
      text: "El trato VIP es excepcional. Cada partido es una experiencia única e inolvidable.",
      rating: 5
    }
  ];

  return (
    <section id="membership" className="membership section">
      <div className="container">
        <h2 className="section-title">Únete a la Familia Tercer Tiempo</h2>
        <p className="section-subtitle">
          Elige el plan perfecto para vivir tu pasión al máximo
        </p>

        <div className="urgency-banner">
          <span className="urgency-icon">🔥</span>
          <span>Oferta limitada: 50% de descuento en el primer mes - Solo quedan 48 horas</span>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`plan-card ${plan.popular ? 'popular' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="popular-badge">Más Popular</div>
              )}
              {plan.savings && (
                <div className="savings-badge">{plan.savings}</div>
              )}

              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="currency">€</span>
                <span className="amount">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>

              <ul className="plan-features custom-list">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`btn ${plan.popular ? 'btn-gold' : 'btn-primary'} btn-block`}>
                {plan.popular ? 'Comenzar Ahora' : 'Seleccionar Plan'}
              </button>
            </div>
          ))}
        </div>

        <div className="testimonials">
          <h3 className="testimonials-title">Lo que dicen nuestros socios</h3>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="membership-cta">
          <h3>¿Necesitas ayuda para elegir?</h3>
          <p>Nuestro equipo está aquí para ayudarte a encontrar el plan perfecto</p>
          <div className="cta-actions">
            <button className="btn btn-primary">Hablar con un Asesor</button>
            <button className="btn btn-outline">Comparar Planes</button>
          </div>
        </div>

        <div className="trust-badges">
          <div className="trust-item">
            <span className="trust-icon">🔒</span>
            <span>Pago 100% Seguro</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">💳</span>
            <span>Cancela cuando quieras</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🎯</span>
            <span>Garantía de satisfacción</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Membership;