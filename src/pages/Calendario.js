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
      fecha: 'Sáb 08/11/2025',
      rival: 'Algo Tranqui',
      resultado: '8 - 2',
      ganado: true,
      cancha: 'Por confirmar',
    },
    {
      fecha: 'Sáb 01/11/2025',
      rival: 'Notti Pa',
      resultado: '3 - 3',
      ganado: null,
      cancha: 'Cancha 10',
    },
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

  // Tabla de posiciones actualizada - Zona Serie B (Fecha 10 - 08/11/2025)
  const tablaPosiciones = [
    {
      posicion: 1,
      equipo: 'La Vecchia Signora',
      puntos: 27,
      pj: 10,
      pg: 9,
      pe: 0,
      pp: 1,
      dg: '+26',
    },
    {
      posicion: 2,
      equipo: 'La Banda',
      puntos: 24,
      pj: 10,
      pg: 8,
      pe: 0,
      pp: 2,
      dg: '+16',
    },
    {
      posicion: 3,
      equipo: 'La Calle 10',
      puntos: 20,
      pj: 10,
      pg: 6,
      pe: 2,
      pp: 2,
      dg: '+14',
    },
    {
      posicion: 4,
      equipo: 'Tercer Tiempo',
      puntos: 19,
      pj: 10,
      pg: 6,
      pe: 1,
      pp: 3,
      dg: '+21',
      destacado: true,
    },
    {
      posicion: 5,
      equipo: 'Notti Pa',
      puntos: 19,
      pj: 10,
      pg: 6,
      pe: 1,
      pp: 3,
      dg: '+11',
    },
    {
      posicion: 6,
      equipo: 'Algo Tranqui',
      puntos: 18,
      pj: 10,
      pg: 6,
      pe: 0,
      pp: 4,
      dg: '-1',
    },
    {
      posicion: 7,
      equipo: 'El Gallo',
      puntos: 15,
      pj: 10,
      pg: 5,
      pe: 0,
      pp: 5,
      dg: '+6',
    },
    {
      posicion: 8,
      equipo: 'Basile',
      puntos: 15,
      pj: 10,
      pg: 5,
      pe: 0,
      pp: 5,
      dg: '+1',
    },
    {
      posicion: 9,
      equipo: 'Deportivo Sin Presión',
      puntos: 12,
      pj: 11,
      pg: 3,
      pe: 3,
      pp: 5,
      dg: '-1',
    },
    {
      posicion: 10,
      equipo: 'Pampa FC',
      puntos: 12,
      pj: 10,
      pg: 4,
      pe: 0,
      pp: 6,
      dg: '-17',
    },
    {
      posicion: 11,
      equipo: 'Los Ruleta F.C.',
      puntos: 7,
      pj: 11,
      pg: 2,
      pe: 1,
      pp: 8,
      dg: '-19',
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
        {/* Anuncio superior - Calendario Top Banner */}
        <AdBanner slot="1490263990" size="leaderboard" format="auto" />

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
                <span className="stat-number">6</span>
                <span className="stat-label">Victorias</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">1</span>
                <span className="stat-label">Empates</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">3</span>
                <span className="stat-label">Derrotas</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">44</span>
                <span className="stat-label">Goles a favor</span>
              </div>
            </div>

            <div className="partidos-grid">
              {resultadosPasados.map((partido, index) => (
                <div
                  key={index}
                  className={`partido-card ${
                    partido.ganado === null ? 'empate' : partido.ganado ? 'victoria' : 'derrota'
                  }`}
                >
                  <div className="partido-header">
                    <span className="partido-fecha-small">{partido.fecha}</span>
                    <span
                      className={`partido-resultado ${
                        partido.ganado === null ? 'draw' : partido.ganado ? 'win' : 'loss'
                      }`}
                    >
                      {partido.ganado === null
                        ? '⚖️ Empate'
                        : partido.ganado
                          ? '✅ Victoria'
                          : '❌ Derrota'}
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

            {/* Anuncio entre resultados - Calendario Between Results */}
            <AdBanner slot="4200187817" size="auto" format="auto" />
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
                <strong>Tercer Tiempo está 4º</strong> con 19 puntos en 10 partidos jugados. 6
                victorias, 1 empate, 3 derrotas y diferencia de gol de +21. ¡Subimos una posición!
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

        {/* Anuncio inferior - Calendario Sidebar */}
        <AdBanner slot="6578939148" size="rectangle" format="auto" />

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
