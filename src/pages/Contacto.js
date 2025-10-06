import React from 'react';
import './Pages.css';
import SEO from '../components/SEO';
import SEO_CONFIG from '../config/seo';

const Contacto = () => {
  return (
    <div className="page-container">
      <SEO {...SEO_CONFIG.contacto} />
      <div className="page-hero contacto-hero">
        <h1 className="page-title">¡Hablemos, Che!</h1>
        <p className="page-subtitle">
          Todas las formas de encontrarnos. Dale que te estamos esperando.
        </p>
      </div>

      <div className="container">
        <section className="contacto-main">
          <div className="contacto-grid">
            <div className="contacto-card whatsapp-card">
              <div className="card-icon">📱</div>
              <h3>WhatsApp</h3>
              <p>La forma más rápida de contactarnos</p>
              <a
                href="https://wa.me/5493513088400"
                className="btn btn-gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                +54 9 351 3088400
              </a>
            </div>

            <div className="contacto-card">
              <div className="card-icon">📍</div>
              <h3>Dónde Jugamos</h3>
              <p>La Gran 7 [Complejo Tribunales]</p>
              <address>
                Córdoba Capital
                <br />
                <a
                  href="https://www.google.com/maps/place/La+Gran+7+%5BComplejo+Tribunales%5D/@-31.4340075,-64.1809108,15z/data=!4m6!3m5!1s0x9432a2ed17f69df1:0x4b6c077a65895199!8m2!3d-31.4340075!4d-64.1809108!16s%2Fg%2F11b8_qw629"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--dorado)', textDecoration: 'none' }}
                >
                  🗺️ Ver en Google Maps
                </a>
                <br />
                <strong>Sábados 20:00hs</strong>
                <br />
                <small style={{ color: 'var(--texto-secundario)' }}>
                  ⚽ Equipo de Despeñaderos
                </small>
              </address>
            </div>

            <div className="contacto-card">
              <div className="card-icon">📧</div>
              <h3>Email</h3>
              <p>Para cosas más formales</p>
              <a href="mailto:info@tercertiempofc.com" className="contact-link">
                info@tercertiempofc.com
              </a>
            </div>
          </div>
        </section>

        <section className="redes-section">
          <h2>Seguinos en las Redes</h2>
          <div className="redes-grid">
            <a
              href="https://instagram.com/tercertiempofc"
              className="red-social instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="red-icon">📷</span>
              <span className="red-name">@tercertiempofc</span>
              <span className="red-info">Las mejores fotos y videos</span>
            </a>

            <a
              href="https://facebook.com/tercertiempofc"
              className="red-social facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="red-icon">📘</span>
              <span className="red-name">Tercer Tiempo FC</span>
              <span className="red-info">Eventos y noticias</span>
            </a>

            <a
              href="https://youtube.com/@tercertiempofc"
              className="red-social youtube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="red-icon">📺</span>
              <span className="red-name">Tercer Tiempo FC</span>
              <span className="red-info">Los goles y jugadas</span>
            </a>
          </div>
        </section>

        <section className="mapa-section">
          <h2>¿Dónde Queda La Gran 7?</h2>
          <div className="mapa-container">
            <div className="mapa-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.0171!2d-64.1831208!3d-31.4340075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432a2ed17f69df1%3A0x4b6c077a65895199!2sLa%20Gran%207%20%5BComplejo%20Tribunales%5D!5e0!3m2!1ses!2sar!4v1697834567890!5m2!1ses!2sar"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="La Gran 7 [Complejo Tribunales] - Córdoba"
              ></iframe>
            </div>
            <div className="mapa-info">
              <h3>Cómo Llegar</h3>
              <ul>
                <li>🚌 Colectivos: Líneas 10, 11, 20</li>
                <li>🚗 Estacionamiento: Hay lugar en la calle</li>
                <li>🚲 Bici: Hay bicicletero seguro</li>
              </ul>
              <p className="mapa-tip">
                <strong>Tip:</strong> Llegá 15 minutos antes para cambiarte tranquilo y entrar en
                calor.
              </p>
              <div
                style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  backgroundColor: 'rgba(57, 255, 20, 0.1)',
                  borderRadius: '8px',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--verde-oscuro)' }}>
                  💡 <strong>Somos de Despeñaderos</strong> pero jugamos el campeonato en Córdoba
                  Capital los <strong>sábados</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="contacto-cta">
          <h3>¿Qué esperás?</h3>
          <p>Dale que la banda te está esperando</p>
          <a
            href="https://wa.me/5493513088400?text=Hola!%20Quiero%20info%20sobre%20el%20equipo"
            className="btn btn-gold btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            ¡Escribinos Ahora!
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contacto;
