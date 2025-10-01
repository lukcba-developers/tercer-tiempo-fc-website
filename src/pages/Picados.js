import React, { useState } from 'react';
import './Pages.css';

const Picados = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apodo: '',
    posicion: '',
    whatsapp: '',
    experiencia: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Crear mensaje de WhatsApp con los datos
    const mensaje = `Hola! Quiero sumarme a los picados!
Nombre: ${formData.nombre}
Apodo: ${formData.apodo}
Posición: ${formData.posicion}
WhatsApp: ${formData.whatsapp}
Experiencia: ${formData.experiencia}`;

    const whatsappUrl = `https://wa.me/5493512345678?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="page-container">
      <div className="page-hero picados-hero">
        <h1 className="page-title">¿Cuándo Pinta un Picado?</h1>
        <p className="page-subtitle">
          Todos los domingos sin falta. Si querés sumarte, acá te contamos cómo.
        </p>
      </div>

      <div className="container">
        <section className="picados-info">
          <h2>La Dinámica de los Picados</h2>
          <div className="info-grid">
            <div className="info-card">
              <span className="info-icon">⚽</span>
              <h3>El Formato</h3>
              <p>Jugamos 11 vs 11 en cancha grande. Si somos muchos, rotamos cada 15 minutos.</p>
            </div>
            <div className="info-card">
              <span className="info-icon">📍</span>
              <h3>El Lugar</h3>
              <p>La Gran 7 - Av. Hipólito Yrigoyen 496. La cancha con el mejor césped de la zona.</p>
            </div>
            <div className="info-card">
              <span className="info-icon">💰</span>
              <h3>La Vaquita</h3>
              <p>$2000 por cabeza. Incluye cancha, pelotas y el tercer tiempo con chori y fernet.</p>
            </div>
            <div className="info-card">
              <span className="info-icon">🍻</span>
              <h3>El Tercer Tiempo</h3>
              <p>Lo más importante del día. Asado, fernet y las mejores anécdotas del partido.</p>
            </div>
          </div>
        </section>

        <section className="inscripcion-section">
          <h2>¡Sumate a la Banda!</h2>
          <p className="form-intro">
            Completá tus datos y te agregamos al grupo de WhatsApp
          </p>

          <form className="inscripcion-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Juan Pérez"
                />
              </div>

              <div className="form-group">
                <label htmlFor="apodo">Apodo (si tenés)</label>
                <input
                  type="text"
                  id="apodo"
                  name="apodo"
                  value={formData.apodo}
                  onChange={handleChange}
                  placeholder="El Colo"
                />
              </div>

              <div className="form-group">
                <label htmlFor="posicion">¿Dónde jugás?</label>
                <select
                  id="posicion"
                  name="posicion"
                  value={formData.posicion}
                  onChange={handleChange}
                  required
                >
                  <option value="">Elegí una posición</option>
                  <option value="arquero">Arquero</option>
                  <option value="defensor">Defensor</option>
                  <option value="mediocampista">Mediocampista</option>
                  <option value="delantero">Delantero</option>
                  <option value="donde-haga-falta">Donde haga falta</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="whatsapp">WhatsApp</label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  placeholder="351 234 5678"
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="experiencia">Contanos un poco de vos</label>
                <textarea
                  id="experiencia"
                  name="experiencia"
                  value={formData.experiencia}
                  onChange={handleChange}
                  rows="4"
                  placeholder="¿Jugaste en algún club? ¿Hace cuánto jugás? ¿Qué te gusta del fútbol?"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-gold btn-lg">
                ¡Quiero Jugar!
              </button>
            </div>
          </form>
        </section>

        <section className="reglas-section">
          <h2>Los Códigos de la Banda</h2>
          <ul className="reglas-list">
            <li>⚽ El que puede jugar, juega. El que no, avisa con tiempo.</li>
            <li>🤝 Acá no hay estrellas, todos somos iguales.</li>
            <li>💪 Se juega fuerte pero limpio. Somos amigos ante todo.</li>
            <li>🍖 El tercer tiempo es sagrado. El que juega, se queda al asado.</li>
            <li>📱 Confirmar asistencia por el grupo antes del viernes.</li>
            <li>💰 La vaquita se paga antes de jugar, sin excepción.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Picados;