import React, { useState, useEffect } from 'react';
import './PlayerOfTheWeek.css';
import SafeImage from './common/SafeImage';
import '../components/common/SafeImage.css';
import { loadAndValidateJSON, validateCrackJSON } from '../utils/jsonValidation';

const PlayerOfTheWeek = () => {
  // Estado para manejar los datos del jugador (cargados desde JSON)
  const [playerData, setPlayerData] = useState({
    nombre: 'Cargando...',
    apodo: '',
    posicion: '',
    partidosJugados: 0,
    goles: 0,
    asistencias: 0,
    rendimiento: 0,
    laRompioPor: '',
    foto: null,
  });

  const [cracksAnteriores, setCracksAnteriores] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    // Cargar datos desde JSON con validación
    const cargarDatosJugador = async () => {
      const result = await loadAndValidateJSON('/crack-de-la-semana.json', validateCrackJSON);

      if (result.success && result.data) {
        // Actualizar jugador actual
        setPlayerData({
          nombre: result.data.jugadorActual.nombre,
          apodo: result.data.jugadorActual.apodo,
          posicion: result.data.jugadorActual.posicion,
          partidosJugados: result.data.jugadorActual.partidosJugados,
          goles: result.data.jugadorActual.goles,
          asistencias: result.data.jugadorActual.asistencias,
          rendimiento: result.data.jugadorActual.rendimiento || 85,
          laRompioPor: result.data.jugadorActual.laRompioPor,
          foto: result.data.jugadorActual.foto,
        });

        // Actualizar cracks anteriores
        setCracksAnteriores(result.data.cracksAnteriores || []);
      } else {
        console.error('❌ Error validando JSON:', result.errors);
      }

      setDataLoading(false);
    };

    cargarDatosJugador();

    // Animación de entrada
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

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

  // Mostrar loading mientras carga datos
  if (dataLoading) {
    return (
      <section id="player-of-week" className="player-of-week section">
        <div className="container">
          <div className="player-section-header">
            <h2 className="section-title">Cargando crack de la semana...</h2>
          </div>
        </div>
      </section>
    );
  }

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
                    {playerData.foto ? (
                      <SafeImage
                        src={playerData.foto}
                        alt={playerData.nombre}
                        className="player-photo"
                        fallbackIcon={`${getInitials(playerData.nombre, playerData.apodo)} ⚽`}
                      />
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
                    <p className="highlight-description">{playerData.laRompioPor}</p>
                  </div>

                  <div className="performance-bar">
                    <div className="performance-label">Rendimiento</div>
                    <div className="performance-track">
                      <div
                        className="performance-fill"
                        style={{ width: `${playerData.rendimiento}%` }}
                      >
                        <span className="performance-value">{playerData.rendimiento}%</span>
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
        {cracksAnteriores.length > 0 && (
          <div className={`previous-players ${isVisible ? 'animate-in-delayed-2' : ''}`}>
            <h3>Cracks Anteriores</h3>
            <div className="players-carousel">
              {cracksAnteriores.map((crack, index) => (
                <div key={index} className="previous-player-card">
                  <div className="previous-player-image">
                    {crack.foto ? (
                      <SafeImage
                        src={crack.foto}
                        alt={crack.nombre}
                        fallbackIcon={crack.iniciales}
                      />
                    ) : (
                      <span>{crack.iniciales}</span>
                    )}
                  </div>
                  <div className="previous-player-info">
                    <p className="previous-player-name">
                      {crack.nombre.split(' ')[0]} "{crack.apodo}"
                    </p>
                    <span className="previous-player-date">
                      {crack.semanasPasadas === 1
                        ? 'Semana pasada'
                        : `Hace ${crack.semanasPasadas} semanas`}
                    </span>
                    <div className="previous-player-stats">
                      <span>{crack.destacadoPor}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlayerOfTheWeek;
