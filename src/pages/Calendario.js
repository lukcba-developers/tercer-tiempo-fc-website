import React from 'react';
import './Pages.css';

const Calendario = () => {
  const proximosPartidos = [
    {
      fecha: 'Domingo 15 Dic',
      hora: '20:00',
      rival: 'Los Pibes del Barrio',
      lugar: 'La Gran 7',
      tipo: 'Liga del Potrero',
    },
    {
      fecha: 'Domingo 22 Dic',
      hora: '20:00',
      rival: 'Los Changos Unidos',
      lugar: 'La Gran 7',
      tipo: 'Copa de la Amistad',
    },
    {
      fecha: 'Domingo 29 Dic',
      hora: '21:00',
      rival: 'Los del Fondo',
      lugar: 'La Gran 7',
      tipo: 'Amistoso',
    },
  ];

  return (
    <div className="page-container">
      <div className="page-hero">
        <h1 className="page-title">¿Cuándo Jugamos?</h1>
        <p className="page-subtitle">
          Todos los domingos a las 20hs en La Gran 7. Llueva, truene o haga 40 grados.
        </p>
      </div>

      <div className="container">
        <section className="calendario-section">
          <h2>Próximos Picados</h2>
          <div className="partidos-grid">
            {proximosPartidos.map((partido, index) => (
              <div key={index} className="partido-card">
                <div className="partido-fecha">
                  <span className="fecha">{partido.fecha}</span>
                  <span className="hora">{partido.hora}hs</span>
                </div>
                <div className="partido-info">
                  <h3>vs {partido.rival}</h3>
                  <p className="lugar">📍 {partido.lugar}</p>
                  <span className="tipo-badge">{partido.tipo}</span>
                </div>
                <div className="partido-actions">
                  <button className="btn btn-primary">Confirmar Asistencia</button>
                  <a
                    href="https://wa.me/5493512345678?text=Confirmo%20para%20el%20domingo!"
                    className="btn btn-outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Avisar por WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="horarios-section">
          <h2>Horarios de Siempre</h2>
          <div className="horarios-info">
            <div className="horario-item">
              <span className="dia">Domingos</span>
              <span className="hora">20:00 - 22:00</span>
              <span className="descripcion">Partido oficial + Tercer tiempo</span>
            </div>
            <div className="horario-item">
              <span className="dia">Miércoles (opcional)</span>
              <span className="hora">21:00 - 23:00</span>
              <span className="descripcion">Entrenamiento liviano + Asado</span>
            </div>
          </div>
        </section>

        <div className="cta-section">
          <h3>¿Querés jugar con nosotros?</h3>
          <p>Dale que va, siempre hay lugar para uno más</p>
          <a href="https://wa.me/5493512345678" className="btn btn-gold btn-lg">
            ¡Escribinos por WhatsApp!
          </a>
        </div>
      </div>
    </div>
  );
};

export default Calendario;
