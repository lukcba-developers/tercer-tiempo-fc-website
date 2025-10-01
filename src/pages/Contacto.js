import React from 'react';
import './Pages.css';

const Contacto = () => {
  return (
    <div className="page-container">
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
              <a href="https://wa.me/5493512345678"
                 className="btn btn-gold"
                 target="_blank"
                 rel="noopener noreferrer">
                +54 9 351 234-5678
              </a>
            </div>

            <div className="contacto-card">
              <div className="card-icon">📍</div>
              <h3>La Cancha</h3>
              <p>La Gran 7</p>
              <address>
                Av. Hipólito Yrigoyen 496<br />
                Barrio Jardín, Córdoba<br />
                <strong>Domingos 20:00hs</strong>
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
            <a href="https://instagram.com/tercertiempofc"
               className="red-social instagram"
               target="_blank"
               rel="noopener noreferrer">
              <span className="red-icon">📷</span>
              <span className="red-name">@tercertiempofc</span>
              <span className="red-info">Las mejores fotos y videos</span>
            </a>

            <a href="https://facebook.com/tercertiempofc"
               className="red-social facebook"
               target="_blank"
               rel="noopener noreferrer">
              <span className="red-icon">📘</span>
              <span className="red-name">Tercer Tiempo FC</span>
              <span className="red-info">Eventos y noticias</span>
            </a>

            <a href="https://youtube.com/@tercertiempofc"
               className="red-social youtube"
               target="_blank"
               rel="noopener noreferrer">
              <span className="red-icon">📺</span>
              <span className="red-name">Tercer Tiempo FC</span>
              <span className="red-info">Los goles y jugadas</span>
            </a>
          </div>
        </section>

        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>¿Cualquiera puede sumarse?</summary>
              <p>¡Obvio! Si te gusta el fútbol y la buena onda, sos bienvenido. No importa tu nivel, acá jugamos para divertirnos.</p>
            </details>

            <details className="faq-item">
              <summary>¿Cuánto sale jugar?</summary>
              <p>$2000 por domingo. Incluye la cancha, las pelotas y el tercer tiempo con asado y fernet. Una ganga, che.</p>
            </details>

            <details className="faq-item">
              <summary>¿Hay que llevar algo?</summary>
              <p>Botines, ganas de jugar y buena onda. La camiseta te la prestamos si no tenés. El resto lo ponemos nosotros.</p>
            </details>

            <details className="faq-item">
              <summary>¿Y si llueve?</summary>
              <p>Se juega igual, negro. Solo suspendemos si hay tormenta eléctrica o la cancha está inundada.</p>
            </details>

            <details className="faq-item">
              <summary>¿Puedo ir a ver nomás?</summary>
              <p>Dale, vení. Siempre necesitamos hinchas. Y si te pintó, te sumás al tercer tiempo.</p>
            </details>
          </div>
        </section>

        <section className="mapa-section">
          <h2>¿Dónde Queda La Gran 7?</h2>
          <div className="mapa-container">
            <div className="mapa-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.0175!2d-64.1945!3d-31.4201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI1JzEyLjQiUyA2NMKwMTEnNDAuMiJX!5e0!3m2!1ses!2sar!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación La Gran 7"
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
                <strong>Tip:</strong> Llegá 15 minutos antes para cambiarte tranquilo y entrar en calor.
              </p>
            </div>
          </div>
        </section>

        <div className="contacto-cta">
          <h3>¿Qué esperás?</h3>
          <p>Dale que la banda te está esperando</p>
          <a href="https://wa.me/5493512345678?text=Hola!%20Quiero%20info%20sobre%20el%20equipo"
             className="btn btn-gold btn-lg"
             target="_blank"
             rel="noopener noreferrer">
            ¡Escribinos Ahora!
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contacto;