import React from 'react';
import './News.css';

const News = () => {
  const news = [
    {
      id: 1,
      title: "¡Volvió el 'Cachengue'! Dejó el laburo y se suma al mediocampo",
      excerpt: "Después de 2 años en Río Cuarto, el Negro vuelve a la banda. Ya estamos armando el asado de bienvenida.",
      date: "Hace 2 horas",
      category: "Se suma la banda",
      image: "transfer",
      featured: true
    },
    {
      id: 2,
      title: "¡Ganamos 5-3 y se armó el asado épico! El 'Negro' metió un triplete",
      excerpt: "Le dimos una paliza a Los del Cerro y después nos cebamos todos los fernets. El Pollo se durmió en la cancha.",
      date: "Ayer",
      category: "Los Picados",
      image: "match"
    },
    {
      id: 3,
      title: "¡Pintamos la canchita! Se juntó la banda y quedó como nueva",
      excerpt: "Entre todos le dimos una manito de pintura a los arcos y arreglamos las redes. El Turco trajo el asado para todos.",
      date: "Hace 3 días",
      category: "La Banda",
      image: "facility"
    },
    {
      id: 4,
      title: "Los pibes del barrio ya somos 50 locos",
      excerpt: "Empezamos siendo 11 y mirá ahora negro. Ya no entramos en La Gran 7, vamos a tener que conseguir cancha más grande.",
      date: "Hace 5 días",
      category: "Los Pibes",
      image: "youth"
    }
  ];

  const getImagePlaceholder = (type) => {
    const placeholders = {
      transfer: "🤝",
      match: "⚽",
      facility: "🎨",
      youth: "🍻"
    };
    return placeholders[type] || "📰";
  };

  return (
    <section id="news" className="news section">
      <div className="container">
        <h2 className="section-title">Las Últimas de la Banda</h2>
        <p className="section-subtitle">Todo lo que pinta en el barrio y en la cancha</p>

        <div className="news-grid">
          {news.map((article) => (
            <article
              key={article.id}
              className={`news-card ${article.featured ? 'featured' : ''}`}
            >
              <div className="news-image">
                <div className="image-placeholder">
                  {getImagePlaceholder(article.image)}
                </div>
                <div className="news-category">{article.category}</div>
              </div>

              <div className="news-content">
                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>
                <div className="news-meta">
                  <span className="news-date">{article.date}</span>
                  <button className="news-link">
                    Leer más →
                  </button>
                </div>
              </div>

              {article.featured && (
                <div className="featured-badge">¡Lo más polenta!</div>
              )}
            </article>
          ))}
        </div>

        <div className="news-newsletter">
          <div className="newsletter-content">
            <h3>¡Que no te cuenten nada! Suscribite a las novedades</h3>
            <p>Te mandamos las últimas de la banda directo al mail, sin chamuyo</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Tirame tu mail acá"
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-gold">
                ¡Me Sumo a la lista!
              </button>
            </form>
            <p className="newsletter-privacy">
              🔒 Tranqui, no vendemos tu data ni te spameamos.
            </p>
          </div>
        </div>

        <div className="news-actions">
          <button className="btn btn-primary">Ver Todo el Chisme</button>
          <button className="btn btn-outline">Las Viejas Historias</button>
        </div>
      </div>
    </section>
  );
};

export default News;