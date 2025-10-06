import React, { useState } from 'react';
import './News.css';

const News = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const news = [
    {
      id: 1,
      title: "¡Volvió el 'Cachengue'! Dejó el laburo y se suma al mediocampo",
      excerpt:
        'Después de 2 años en Río Cuarto, el Negro vuelve a la banda. Ya estamos armando el asado de bienvenida.',
      date: 'Hace 2 horas',
      category: 'Se suma la banda',
      image: 'transfer',
      featured: true,
    },
    {
      id: 2,
      title: "¡Ganamos 5-3 y se armó el asado épico! El 'Negro' metió un triplete",
      excerpt:
        'Le dimos una paliza a Los del Cerro y después nos cebamos todos los fernets. El Pollo se durmió en la cancha.',
      date: 'Ayer',
      category: 'Los Picados',
      image: 'match',
    },
  ];

  const getImagePlaceholder = (type) => {
    const placeholders = {
      transfer: '🤝',
      match: '⚽',
      facility: '🎨',
      youth: '🍻',
    };
    return placeholders[type] || '📰';
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      setSubmitMessage('⚠️ Por favor ingresá un email válido');
      setTimeout(() => setSubmitMessage(''), 3000);
      return;
    }

    setIsSubmitting(true);

    // Crear mensaje para WhatsApp
    const mensaje = `🔔 Nueva suscripción al Newsletter!\n\nEmail: ${email}\n\nQuiere recibir las novedades del equipo.`;
    const whatsappLink = `https://wa.me/5493513088400?text=${encodeURIComponent(mensaje)}`;

    // Abrir WhatsApp
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');

    // Mostrar mensaje de éxito
    setSubmitMessage('✅ ¡Listo! Te agregamos a la lista');
    setEmail('');
    setIsSubmitting(false);

    // Limpiar mensaje después de 5 segundos
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <section id="news" className="news section">
      <div className="container">
        <h2 className="section-title">Las Últimas de la Banda</h2>
        <p className="section-subtitle">Todo lo que pinta en el barrio y en la cancha</p>

        <div className="news-grid">
          {news.map((article) => (
            <article key={article.id} className={`news-card ${article.featured ? 'featured' : ''}`}>
              <div className="news-image">
                <div className="image-placeholder">{getImagePlaceholder(article.image)}</div>
                <div className="news-category">{article.category}</div>
              </div>

              <div className="news-content">
                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>
                <div className="news-meta">
                  <span className="news-date">{article.date}</span>
                  <button className="news-link">Leer más →</button>
                </div>
              </div>

              {article.featured && <div className="featured-badge">¡Lo más polenta!</div>}
            </article>
          ))}
        </div>

        <div className="news-newsletter">
          <div className="newsletter-content">
            <h3>¡Que no te cuenten nada! Suscribite a las novedades</h3>
            <p>Te mandamos las últimas de la banda directo al mail, sin chamuyo</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Tirame tu mail acá"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
              />
              <button type="submit" className="btn btn-gold" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : '¡Me Sumo a la lista!'}
              </button>
            </form>
            {submitMessage && (
              <p className="newsletter-message" style={{ marginTop: '10px', fontWeight: 'bold' }}>
                {submitMessage}
              </p>
            )}
            <p className="newsletter-privacy">🔒 Tranqui, no vendemos tu data ni te spameamos.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
