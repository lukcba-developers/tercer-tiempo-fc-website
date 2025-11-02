import { useState } from 'react';
import useExitIntent from '../hooks/useExitIntent';
import ExitIntent from '../components/ExitIntent';
import { CONTACT } from '../config/constants';
import {
  createWhatsAppLink,
  createSponsorPackageMessage,
  createSponsorContactMessage,
} from '../utils/whatsapp';
import Button from '../components/common/Button/Button';
import Card from '../components/common/Card/Card';
import SEO from '../components/SEO';
import SEO_CONFIG from '../config/seo';
import './Bancanos.css';

const SPONSOR_PACKAGES = [
  {
    id: 'colaborador',
    name: 'Amigo del Equipo',
    price: '$20.000',
    period: 'por mes',
    benefits: [
      'Logo en sitio web oficial',
      'Mención en redes sociales',
      'Aparición en videos de partidos',
    ],
    popular: false,
  },
  {
    id: 'oficial',
    name: 'Sponsor Oficial',
    price: '$35.000',
    period: 'por mes',
    benefits: [
      'Todo lo anterior',
      'Logo destacado en banner de inicio',
      'Menciones en posts y stories',
      'Invitación a asados del equipo',
      'Publicidad en videos destacados',
    ],
    popular: true,
  },
  {
    id: 'principal',
    name: 'Sponsor Principal',
    price: '$50.000',
    period: 'por mes',
    benefits: [
      'Todo lo anterior',
      'Logo principal en sitio web',
      'Promoción en todas las redes',
      'Stand en eventos especiales',
      'Colaboración en contenido exclusivo',
      'Difusión en la comunidad del equipo',
    ],
    popular: false,
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    text: 'Desde que bancamos al Tercer Tiempo, vienen más clientes los sábados al bar. La gente del barrio valora que apoyemos al fútbol local.',
    author: 'Jorge',
    business: 'Bar El Colo',
  },
  {
    id: 2,
    text: 'Nos recomendó un amigo del equipo y la verdad que vale la pena. Conseguimos varios clientes nuevos de Despeñaderos.',
    author: 'Martín',
    business: 'Deportes Córdoba',
  },
];

const FAQS = [
  {
    question: '¿Cuánto dura el sponsoreo?',
    answer:
      'Lo charlamos según lo que te sirva. Puede ser por torneo, temporada o un acuerdo anual.',
  },
  {
    question: '¿Cómo aparece mi logo?',
    answer:
      'Dependiendo del paquete: sitio web, banners digitales en videos, menciones en redes sociales y eventos.',
  },
  {
    question: '¿Puedo ser sponsor si no soy de Despeñaderos?',
    answer:
      '¡Obvio! Mientras te cope bancarnos, sos bienvenido. Cualquier negocio o marca puede ser sponsor.',
  },
  {
    question: '¿Hay contrato?',
    answer:
      'Hacemos un acuerdo simple donde queda todo claro: beneficios, duración y formas de publicidad.',
  },
];

const Bancanos = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({
    businessName: '',
    whatsapp: '',
  });

  // Exit Intent Hook
  const { showExitIntent, hideExitIntent } = useExitIntent(true, 500);

  const handleWhatsAppClick = (packageName, price = '') => {
    const message = createSponsorPackageMessage(packageName, price);
    const link = createWhatsAppLink(message);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleDirectWhatsApp = () => {
    const message = createSponsorContactMessage();
    const link = createWhatsAppLink(message);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = createSponsorContactMessage(formData.businessName);
    const link = createWhatsAppLink(`${message}\nMi WhatsApp: ${formData.whatsapp}`);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bancanos-page">
      <SEO {...SEO_CONFIG.bancanos} />
      {/* Hero */}
      <section className="bancanos-hero">
        <div className="container">
          <span className="hero-badge">🤝 Sponsors</span>
          <h1 className="hero-title">Sumá tu Negocio al Equipo</h1>
          <p className="hero-description">
            Publicidad real con la comunidad de Despeñaderos.
            <br />
            15+ jugadores cada sábado en el campeonato amateur.
            <br />
            Tu marca en nuestro sitio web, redes sociales y eventos.
          </p>
          <div className="hero-contact">
            📞 Llamá o escribinos: <strong>{CONTACT.WHATSAPP_DISPLAY}</strong>
          </div>
        </div>
      </section>

      {/* Paquetes */}
      <section className="sponsor-packages">
        <div className="container">
          <h2 className="section-title">Elegí tu Paquete</h2>

          <div className="packages-grid">
            {SPONSOR_PACKAGES.map((pkg) => (
              <Card key={pkg.id} className="package-card">
                {pkg.popular && <div className="popular-badge">🔥 Popular</div>}

                <h3 className="package-name">{pkg.name}</h3>

                <div className="package-price">
                  <span className="price">{pkg.price}</span>
                  <span className="period">{pkg.period}</span>
                </div>

                <ul className="benefits-list">
                  {pkg.benefits.map((benefit, idx) => (
                    <li key={idx}>
                      <span className="check">✅</span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.popular ? 'gold' : 'primary'}
                  onClick={() => handleWhatsAppClick(pkg.name, pkg.price)}
                  fullWidth
                >
                  Contactar
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">💬 Testimonios de Sponsors</h2>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <Card key={testimonial.id} className="testimonial-card">
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-author">
                  - {testimonial.author}, <strong>{testimonial.business}</strong>
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Alcance */}
      <section className="reach-section">
        <div className="container">
          <h2 className="section-title">📊 Lo que Ofrecemos (Alcance Real)</h2>

          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Jugadores activos</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4+</span>
              <span className="stat-label">Partidos por mes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Alcance en redes</span>
            </div>
          </div>

          <div className="reach-benefits-grid">
            <div className="reach-benefit-card">
              <div className="benefit-icon">⚽</div>
              <h4 className="benefit-title">Partidos Semanales</h4>
              <p className="benefit-desc">Cada sábado del campeonato amateur</p>
            </div>
            <div className="reach-benefit-card">
              <div className="benefit-icon">📱</div>
              <h4 className="benefit-title">Redes Sociales</h4>
              <p className="benefit-desc">Contenido en Instagram y todas las plataformas</p>
            </div>
            <div className="reach-benefit-card">
              <div className="benefit-icon">🎉</div>
              <h4 className="benefit-title">Eventos Exclusivos</h4>
              <p className="benefit-desc">Asados y encuentros con los jugadores</p>
            </div>
            <div className="reach-benefit-card">
              <div className="benefit-icon">🏘️</div>
              <h4 className="benefit-title">Presencia Local</h4>
              <p className="benefit-desc">Comunidad activa en Despeñaderos</p>
            </div>
            <div className="reach-benefit-card">
              <div className="benefit-icon">📸</div>
              <h4 className="benefit-title">Cobertura Completa</h4>
              <p className="benefit-desc">Videos y fotos profesionales de cada partido</p>
            </div>
            <div className="reach-benefit-card mobile-hidden">
              <div className="benefit-icon">👕</div>
              <h4 className="benefit-title">Merchandising</h4>
              <p className="benefit-desc">Tu logo en camisetas y equipamiento oficial</p>
            </div>
            <div className="reach-benefit-card mobile-hidden">
              <div className="benefit-icon">📢</div>
              <h4 className="benefit-title">Difusión Permanente</h4>
              <p className="benefit-desc">Menciones en cada publicación y evento</p>
            </div>
            <div className="reach-benefit-card mobile-hidden">
              <div className="benefit-icon">🤝</div>
              <h4 className="benefit-title">Networking Local</h4>
              <p className="benefit-desc">Conexión con negocios y comunidad deportiva</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="faqs-section">
        <div className="container">
          <h2 className="section-title">🤔 Preguntas Frecuentes</h2>

          <div className="faqs-list">
            {FAQS.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={expandedFaq === index}
                >
                  {faq.question}
                  <span className="faq-icon" aria-hidden="true">
                    {expandedFaq === index ? '▲' : '▼'}
                  </span>
                </button>

                {expandedFaq === index && <div className="faq-answer">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="final-cta">
        <div className="container">
          <h2 className="cta-title">📞 ¿Listo para Sumar tu Negocio?</h2>
          <p className="cta-description">
            Hablemos sin compromiso. Te explicamos todo y armamos algo que le sirva a tu negocio.
          </p>

          <div className="cta-buttons-wrapper">
            <Button variant="primary" size="large" onClick={handleDirectWhatsApp}>
              Hablemos por WhatsApp
            </Button>

            <Button
              variant="outline"
              size="large"
              onClick={() => (window.location.href = `mailto:${CONTACT.EMAIL}`)}
            >
              Mandar Email
            </Button>
          </div>

          <div className="contact-details">
            <p>📞 {CONTACT.WHATSAPP_DISPLAY}</p>
            <p>✉️ {CONTACT.EMAIL}</p>
          </div>

          {/* Formulario rápido */}
          <div className="quick-form">
            <p className="form-intro">O si preferís, dejanos tu contacto:</p>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Nombre del negocio"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="WhatsApp (ej: 351 123 4567)"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  required
                />
                <Button type="submit" variant="gold">
                  Enviar
                </Button>
              </div>
              <p className="form-footer">Te contactamos en menos de 24hs</p>
            </form>
          </div>
        </div>
      </section>

      {/* Exit Intent Modal */}
      <ExitIntent show={showExitIntent} onClose={hideExitIntent} />
    </div>
  );
};

export default Bancanos;
