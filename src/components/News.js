import React, { useState, useMemo, useEffect } from 'react';
import { useInstagram } from '../hooks/useInstagram';
import NewsSkeleton from './NewsSkeleton';
import { trackEvent, SPONSOR_EVENTS } from '../utils/analytics';
import './News.css';

// News estáticas como fallback (fuera del componente para evitar re-renders)
const STATIC_NEWS = [
  {
    id: 'static-1',
    title: "¡Volvió el 'Cachengue'! Dejó el laburo y se suma al mediocampo",
    excerpt:
      'Después de 2 años en Río Cuarto, el Negro vuelve a la banda. Ya estamos armando el asado de bienvenida.',
    date: 'Hace 2 horas',
    category: 'Se suma la banda',
    image: 'transfer',
    featured: true,
    type: 'static',
  },
  {
    id: 'static-2',
    title: "¡Ganamos 5-3 y se armó el asado épico! El 'Negro' metió un triplete",
    excerpt:
      'Le dimos una paliza a Los del Cerro y después nos cebamos todos los fernets. El Pollo se durmió en la cancha.',
    date: 'Ayer',
    category: 'Los Picados',
    image: 'match',
    type: 'static',
  },
];

const News = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Obtener posts de Instagram (máximo 3 para la sección)
  const { posts: instagramPosts, loading, error } = useInstagram({ limit: 3 });

  // Track visualización de sección con Instagram
  useEffect(() => {
    if (!loading && instagramPosts.length > 0) {
      trackEvent(SPONSOR_EVENTS.INSTAGRAM_SECTION_VIEW, {
        instagram_posts_count: instagramPosts.length,
      });
    }
  }, [loading, instagramPosts.length]);

  // Handler para click en imagen de Instagram
  const handleInstagramImageClick = (post) => {
    trackEvent(SPONSOR_EVENTS.INSTAGRAM_POST_CLICK, {
      post_id: post.id,
      media_type: post.media_type,
    });
  };

  // Handler para click en link "Ver en Instagram"
  const handleInstagramLinkClick = (post) => {
    trackEvent(SPONSOR_EVENTS.INSTAGRAM_LINK_CLICK, {
      post_id: post.id,
    });
  };

  // Convertir posts de Instagram a formato de news
  const instagramNews = useMemo(() => {
    return instagramPosts.map((post) => {
      // Extraer primer línea del caption como título
      const caption = post.caption || '';
      const firstLine = caption.split('\n')[0] || '📸 Nueva publicación';
      const title = firstLine.length > 60 ? firstLine.substring(0, 60) + '...' : firstLine;

      // Extraer excerpt (primeros 150 caracteres)
      const excerpt = caption.length > 150 ? caption.substring(0, 150) + '...' : caption;

      // Formatear fecha
      const postDate = new Date(post.timestamp);
      const now = new Date();
      const diffHours = Math.floor((now - postDate) / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);

      let dateStr;
      if (diffHours < 1) {
        dateStr = 'Recién';
      } else if (diffHours < 24) {
        dateStr = `Hace ${diffHours}h`;
      } else if (diffDays === 1) {
        dateStr = 'Ayer';
      } else if (diffDays < 7) {
        dateStr = `Hace ${diffDays} días`;
      } else {
        dateStr = postDate.toLocaleDateString('es-AR', {
          day: 'numeric',
          month: 'short',
        });
      }

      return {
        id: post.id,
        title,
        excerpt,
        date: dateStr,
        category: '📸 Instagram',
        image: post.media_url,
        thumbnail: post.thumbnail_url, // Para videos
        link: post.permalink,
        type: 'instagram',
        mediaType: post.media_type, // IMAGE, VIDEO, CAROUSEL_ALBUM
        featured: false,
      };
    });
  }, [instagramPosts]);

  // Combinar Instagram + news estáticas (prioridad a Instagram)
  const allNews = useMemo(() => {
    // Si hay posts de Instagram, mostrar 3 de Instagram + 0 estáticos
    // Si NO hay Instagram, mostrar 2 estáticos
    if (instagramNews.length > 0) {
      return instagramNews.slice(0, 3);
    }
    return STATIC_NEWS;
  }, [instagramNews]);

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
        <p className="section-subtitle">
          Todo lo que pinta en el barrio, la cancha y en{' '}
          <a
            href="https://www.instagram.com/teamtercertiempo/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--verde-neon)', textDecoration: 'none' }}
          >
            Instagram
          </a>
        </p>

        {/* Error state (no bloqueante, carga fallback) */}
        {error && !loading && (
          <div className="news-error">
            <p>⚠️ No pudimos cargar Instagram, pero acá va lo último:</p>
          </div>
        )}

        <div className="news-grid">
          {/* Loading state - Skeleton loaders */}
          {loading && <NewsSkeleton count={3} />}

          {/* Posts reales (Instagram o estáticos) */}
          {!loading &&
            allNews.map((article) => (
              <article
                key={article.id}
                className={`news-card ${article.featured ? 'featured' : ''}`}
              >
                {/* Imagen: real para Instagram, placeholder para estáticos */}
                {article.type === 'instagram' ? (
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="news-image instagram-image"
                    onClick={() =>
                      handleInstagramImageClick(instagramPosts.find((p) => p.id === article.id))
                    }
                  >
                    <img
                      src={article.thumbnail || article.image}
                      alt={article.title}
                      loading="lazy"
                      className="instagram-photo"
                    />
                    <div className="instagram-badge">
                      <span>📸</span>
                    </div>
                    {article.mediaType === 'VIDEO' && (
                      <div className="video-badge">
                        <span>▶️</span>
                      </div>
                    )}
                  </a>
                ) : (
                  <div className="news-image">
                    <div className="image-placeholder">{getImagePlaceholder(article.image)}</div>
                    <div className="news-category">{article.category}</div>
                  </div>
                )}

                <div className="news-content">
                  <h3 className="news-title">{article.title}</h3>
                  <p className="news-excerpt">{article.excerpt}</p>
                  <div className="news-meta">
                    <span className="news-date">{article.date}</span>
                    {article.type === 'instagram' ? (
                      <a
                        href={article.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="news-link instagram-link"
                        onClick={() =>
                          handleInstagramLinkClick(instagramPosts.find((p) => p.id === article.id))
                        }
                      >
                        Ver en Instagram →
                      </a>
                    ) : (
                      <button className="news-link">Leer más →</button>
                    )}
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
