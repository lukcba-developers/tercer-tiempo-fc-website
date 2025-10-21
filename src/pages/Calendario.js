import React, { useState } from 'react';
import './Pages.css';
import SEO from '../components/SEO';
import SEO_CONFIG from '../config/seo';
import AdBanner from '../components/AdBanner';

const Calendario = () => {
  const [activeTab, setActiveTab] = useState('resultados');

  // Resultados pasados de Tercer Tiempo en Copa Galaxy (ordenados: más reciente primero)
  const resultadosPasados = [
    {
      fecha: 'Sáb 18/10/2025',
      rival: 'La Calle 10',
      resultado: '1 - 4',
      ganado: false,
      cancha: 'Cancha 11',
    },
    {
      fecha: 'Sáb 04/10/2025',
      rival: 'Deportivo Sin Presión',
      resultado: '6 - 4',
      ganado: true,
      cancha: 'Cancha 5',
    },
    {
      fecha: 'Sáb 27/09/2025',
      rival: 'Pampa FC',
      resultado: '7 - 0',
      ganado: true,
      cancha: 'Cancha 10',
    },
    {
      fecha: 'Sáb 20/09/2025',
      rival: 'Basile',
      resultado: '4 - 3',
      ganado: true,
      cancha: 'Cancha 11',
    },
    {
      fecha: 'Sáb 13/09/2025',
      rival: 'La Vecchia Signora',
      resultado: '0 - 3',
      ganado: false,
      cancha: 'Cancha 5',
    },
    {
      fecha: 'Sáb 06/09/2025',
      rival: 'La Banda',
      resultado: '3 - 4',
      ganado: false,
      cancha: 'Cancha 9',
    },
    {
      fecha: 'Sáb 23/08/2025',
      rival: 'Residencial FC',
      resultado: '12 - 3',
      ganado: true,
      cancha: 'Cancha 4',
    },
  ];

  // Próximo partido pendiente
  const proximoPartido = {
    fecha: 'Por confirmar',
    rival: 'Por definir',
    hora: '-',
    lugar: 'Copa Galaxy',
    tipo: 'Zona Serie B',
  };

  // Tabla de posiciones actualizada - Zona Serie B (Fecha 8 - 18/10/2025)
  const tablaPosiciones = [
    {
      posicion: 1,
      equipo: 'La Vecchia Signora',
      puntos: 21,
      pj: 7,
      pg: 7,
      pe: 0,
      pp: 0,
      dg: '+19',
    },
    {
      posicion: 2,
      equipo: 'La Banda',
      puntos: 15,
      pj: 6,
      pg: 5,
      pe: 0,
      pp: 1,
      dg: '+8',
    },
    {
      posicion: 3,
      equipo: 'Algo Tranqui',
      puntos: 15,
      pj: 7,
      pg: 5,
      pe: 0,
      pp: 2,
      dg: '+8',
    },
    {
      posicion: 4,
      equipo: 'La Calle 10',
      puntos: 14,
      pj: 7,
      pg: 4,
      pe: 2,
      pp: 1,
      dg: '+15',
    },
    {
      posicion: 5,
      equipo: 'Tercer Tiempo',
      puntos: 12,
      pj: 7,
      pg: 4,
      pe: 0,
      pp: 3,
      dg: '+12',
      destacado: true,
    },
    {
      posicion: 6,
      equipo: 'Notti Pa',
      puntos: 12,
      pj: 7,
      pg: 4,
      pe: 0,
      pp: 3,
      dg: '+5',
    },
    {
      posicion: 7,
      equipo: 'Pampa FC',
      puntos: 12,
      pj: 7,
      pg: 4,
      pe: 0,
      pp: 3,
      dg: '-3',
    },
    {
      posicion: 8,
      equipo: 'Deportivo Sin Presión',
      puntos: 9,
      pj: 8,
      pg: 2,
      pe: 3,
      pp: 3,
      dg: '+1',
    },
    {
      posicion: 9,
      equipo: 'Basile',
      puntos: 9,
      pj: 8,
      pg: 3,
      pe: 0,
      pp: 5,
      dg: '-7',
    },
    {
      posicion: 10,
      equipo: 'El Gallo',
      puntos: 9,
      pj: 8,
      pg: 3,
      pe: 0,
      pp: 5,
      dg: '-8',
    },
    {
      posicion: 11,
      equipo: 'Los Ruleta F.C.',
      puntos: 7,
      pj: 8,
      pg: 2,
      pe: 1,
      pp: 5,
      dg: '-5',
    },
  ];

  return (
    <div className="page-container">
      <SEO {...SEO_CONFIG.calendario} />
      <div className="page-hero">
        <h1 className="page-title">Copa Galaxy - Zona Serie B</h1>
        <p className="page-subtitle">
          Seguí todos los resultados y la tabla de posiciones de Tercer Tiempo FC
        </p>
      </div>

      <div className="container">
        {/* Anuncio superior - después del hero */}
        <AdBanner
          slot="calendario.topBanner"
          size="leaderboard"
          format="horizontal"
          testMode="test"
        />

        {/* Tabs de navegación */}
        <div className="calendario-tabs">
          <button
            className={`tab ${activeTab === 'resultados' ? 'active' : ''}`}
            onClick={() => setActiveTab('resultados')}
          >
            📊 Resultados
          </button>
          <button
            className={`tab ${activeTab === 'tabla' ? 'active' : ''}`}
            onClick={() => setActiveTab('tabla')}
          >
            🏆 Tabla
          </button>
          <button
            className={`tab ${activeTab === 'proximo' ? 'active' : ''}`}
            onClick={() => setActiveTab('proximo')}
          >
            ⚽ Próximo Partido
          </button>
        </div>

        {/* Tab de Resultados */}
        {activeTab === 'resultados' && (
          <section className="resultados-section">
            <h2>Resultados de Tercer Tiempo</h2>
            <div className="resultados-stats">
              <div className="stat-box">
                <span className="stat-number">4</span>
                <span className="stat-label">Victorias</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">3</span>
                <span className="stat-label">Derrotas</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">33</span>
                <span className="stat-label">Goles a favor</span>
              </div>
            </div>

            <div className="partidos-grid">
              {resultadosPasados.map((partido, index) => (
                <div
                  key={index}
                  className={`partido-card ${partido.ganado ? 'victoria' : 'derrota'}`}
                >
                  <div className="partido-header">
                    <span className="partido-fecha-small">{partido.fecha}</span>
                    <span className={`partido-resultado ${partido.ganado ? 'win' : 'loss'}`}>
                      {partido.ganado ? '✅ Victoria' : '❌ Derrota'}
                    </span>
                  </div>
                  <div className="partido-info">
                    <h3>Tercer Tiempo vs {partido.rival}</h3>
                    <div className="resultado-marcador">{partido.resultado}</div>
                    <p className="lugar">📍 {partido.cancha}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Anuncio entre resultados */}
            <AdBanner slot="calendario.betweenResults" size="auto" format="auto" testMode="test" />
          </section>
        )}

        {/* Tab de Tabla de Posiciones */}
        {activeTab === 'tabla' && (
          <section className="tabla-section">
            <h2>Tabla de Posiciones - Zona Serie B</h2>
            <div className="tabla-container">
              <table className="tabla-posiciones">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Equipo</th>
                    <th>Pts</th>
                    <th>PJ</th>
                    <th>G</th>
                    <th>E</th>
                    <th>P</th>
                    <th>DG</th>
                  </tr>
                </thead>
                <tbody>
                  {tablaPosiciones.map((equipo) => (
                    <tr key={equipo.posicion} className={equipo.destacado ? 'destacado' : ''}>
                      <td className="posicion">{equipo.posicion}</td>
                      <td className="equipo-nombre">
                        {equipo.destacado && <span className="badge-nuestro">⚽</span>}
                        {equipo.equipo}
                      </td>
                      <td className="puntos">{equipo.puntos}</td>
                      <td>{equipo.pj}</td>
                      <td>{equipo.pg}</td>
                      <td>{equipo.pe}</td>
                      <td>{equipo.pp}</td>
                      <td className={equipo.dg.startsWith('+') ? 'positivo' : 'negativo'}>
                        {equipo.dg}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="tabla-info">
              <p>
                <strong>Tercer Tiempo está 5º</strong> con 12 puntos en 7 partidos jugados. 4
                victorias, 3 derrotas y diferencia de gol de +12.
              </p>
            </div>
          </section>
        )}

        {/* Tab de Próximo Partido */}
        {activeTab === 'proximo' && (
          <section className="proximo-section">
            <h2>Próximo Partido</h2>
            <div className="proximo-partido-card">
              <div className="proximo-header">
                <span className="proximo-torneo">{proximoPartido.tipo}</span>
              </div>
              <div className="proximo-info">
                <h3>Tercer Tiempo vs {proximoPartido.rival}</h3>
                <div className="proximo-detalles">
                  <div className="detalle-item">
                    <span className="icon">📅</span>
                    <span>{proximoPartido.fecha}</span>
                  </div>
                  <div className="detalle-item">
                    <span className="icon">⏰</span>
                    <span>{proximoPartido.hora}</span>
                  </div>
                  <div className="detalle-item">
                    <span className="icon">📍</span>
                    <span>{proximoPartido.lugar}</span>
                  </div>
                </div>
                <p className="proximo-nota">
                  ⚠️ Fecha y rival por confirmar. Seguinos en redes para enterarte cuando se
                  programe el próximo partido.
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="horarios-section">
          <h2>Horarios Habituales</h2>
          <div className="horarios-info">
            <div className="horario-item">
              <span className="dia">Sábados</span>
              <span className="hora">20:00 - 22:00</span>
              <span className="descripcion">Copa Galaxy + Tercer tiempo</span>
            </div>
            <div className="horario-item">
              <span className="dia">Miércoles (opcional)</span>
              <span className="hora">21:00 - 23:00</span>
              <span className="descripcion">Entrenamiento + Asado</span>
            </div>
          </div>
        </section>

        {/* Anuncio inferior - antes del CTA */}
        <AdBanner slot="calendario.sidebar" size="rectangle" format="rectangle" testMode="test" />

        <div className="cta-section">
          <h3>¿Querés venir a alentar?</h3>
          <p>Vení a la cancha, che. Bancá a la banda los sábados</p>
          <a href="https://wa.me/5493513088400" className="btn btn-gold btn-lg">
            ¡Consultá dónde jugamos!
          </a>
        </div>
      </div>
    </div>
  );
};

export default Calendario;
