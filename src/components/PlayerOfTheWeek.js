import React, { useState, useEffect } from 'react';
import './PlayerOfTheWeek.css';

const PlayerOfTheWeek = () => {
  // Estado para manejar los datos del jugador
  const [playerData] = useState({
    nombre: 'Matías González',
    apodo: 'El Colo',
    posicion: 'Mediocampista',
    partidosJugados: 12,
    goles: 8,
    asistencias: 5,
    descripcion: '¡Metió 2 golazos y armó el asado más épico del año!',
    foto: null, // En producción vendría de una API o CMS
  });

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animación de entrada
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  // Obtener iniciales para el placeholder
  const getInitials = (nombre, apodo) => {
    if (apodo && apodo !== nombre) {
      return apodo.slice(0, 2).toUpperCase();
    }
    const parts = nombre.split(' ');
    return parts
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <section id="player-of-week" className="player-of-week section">
      {/* Efectos de fondo decorativos */}
      <div className="background-effects">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
        <div className="glow-circle glow-3"></div>
        <div className="floating-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className={`player-section-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="section-badge">⚡ DESTACADO DE LA SEMANA</span>
          <h2 className="section-title gradient-text">¡El Crack de la Cancha de la Fecha!</h2>
          <p className="section-subtitle">
            Cada semana, destacamos al jugador que dejó todo en el potrero
          </p>
        </div>

        <div className={`player-showcase ${isVisible ? 'animate-in-delayed' : ''}`}>
          <div className="player-card-glassmorphism">
            <div className="player-card-content">
              <div className="player-grid">
                {/* Columna izquierda: Foto del jugador */}
                <div className="player-photo-section">
                  <div className="photo-container">
                    <div className="photo-glow"></div>
                    {playerData.foto && !imageError ? (
                      <>
                        {imageLoading && (
                          <div className="photo-loading">
                            <div className="loader"></div>
                          </div>
                        )}
                        <img
                          src={playerData.foto}
                          alt={playerData.nombre}
                          className="player-photo"
                          onLoad={handleImageLoad}
                          onError={handleImageError}
                          style={{ display: imageLoading ? 'none' : 'block' }}
                        />
                      </>
                    ) : (
                      <div className="photo-placeholder">
                        <span className="placeholder-initials">
                          {getInitials(playerData.nombre, playerData.apodo)}
                        </span>
                        <div className="placeholder-icon">⚽</div>
                      </div>
                    )}
                    <div className="photo-badge">
                      <span className="badge-number">#1</span>
                    </div>
                  </div>

                  <div className="player-name-section">
                    <h3 className="player-name">{playerData.nombre}</h3>
                    <div className="player-meta">
                      <span className="player-apodo">"{playerData.apodo}"</span>
                      <span className="player-separator">·</span>
                      <span className="player-position">{playerData.posicion}</span>
                    </div>
                  </div>
                </div>

                {/* Columna derecha: Estadísticas */}
                <div className="player-stats-section">
                  <div className="stats-grid">
                    <div className="stat-card stat-partidos">
                      <div className="stat-icon">🎯</div>
                      <div className="stat-content">
                        <span
                          className="stat-value counter"
                          data-target={playerData.partidosJugados}
                        >
                          {playerData.partidosJugados}
                        </span>
                        <span className="stat-label">Partidos</span>
                      </div>
                    </div>

                    <div className="stat-card stat-goles">
                      <div className="stat-icon">⚽</div>
                      <div className="stat-content">
                        <span className="stat-value counter" data-target={playerData.goles}>
                          {playerData.goles}
                        </span>
                        <span className="stat-label">Goles</span>
                      </div>
                    </div>

                    <div className="stat-card stat-asistencias">
                      <div className="stat-icon">👟</div>
                      <div className="stat-content">
                        <span className="stat-value counter" data-target={playerData.asistencias}>
                          {playerData.asistencias}
                        </span>
                        <span className="stat-label">Asistencias</span>
                      </div>
                    </div>
                  </div>

                  <div className="player-highlight-box">
                    <div className="highlight-header">
                      <span className="highlight-icon">🔥</span>
                      <span className="highlight-title">LA ROMPIÓ POR:</span>
                    </div>
                    <p className="highlight-description">{playerData.descripcion}</p>
                  </div>

                  <div className="performance-bar">
                    <div className="performance-label">Rendimiento</div>
                    <div className="performance-track">
                      <div className="performance-fill" style={{ width: '85%' }}>
                        <span className="performance-value">85%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decoración de la tarjeta */}
            <div className="card-decoration">
              <div className="decoration-line decoration-top"></div>
              <div className="decoration-line decoration-bottom"></div>
              <div className="corner-accent corner-tl"></div>
              <div className="corner-accent corner-tr"></div>
              <div className="corner-accent corner-bl"></div>
              <div className="corner-accent corner-br"></div>
            </div>
          </div>
        </div>

        {/* Sección de cracks anteriores mejorada */}
        <div className={`previous-players ${isVisible ? 'animate-in-delayed-2' : ''}`}>
          <h3>Cracks Anteriores</h3>
          <div className="players-carousel">
            <div className="previous-player-card">
              <div className="previous-player-image">
                <span>FM</span>
              </div>
              <div className="previous-player-info">
                <p className="previous-player-name">Federico "La Muralla"</p>
                <span className="previous-player-date">Semana pasada</span>
                <div className="previous-player-stats">
                  <span>3 atajadas</span>
                </div>
              </div>
            </div>
            <div className="previous-player-card">
              <div className="previous-player-image">
                <span>JP</span>
              </div>
              <div className="previous-player-info">
                <p className="previous-player-name">Juan "El Profe"</p>
                <span className="previous-player-date">Hace 2 semanas</span>
                <div className="previous-player-stats">
                  <span>2 goles</span>
                </div>
              </div>
            </div>
            <div className="previous-player-card">
              <div className="previous-player-image">
                <span>PN</span>
              </div>
              <div className="previous-player-info">
                <p className="previous-player-name">Pablo "El Negro"</p>
                <span className="previous-player-date">Hace 3 semanas</span>
                <div className="previous-player-stats">
                  <span>4 asistencias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlayerOfTheWeek;
