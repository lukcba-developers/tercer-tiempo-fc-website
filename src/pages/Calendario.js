import React, { useState } from 'react';
import './Pages.css';
import SEO from '../components/SEO';
import SEO_CONFIG from '../config/seo';

const Calendario = () => {
  const [activeTab, setActiveTab] = useState('resultados');

  // Resultados pasados de Tercer Tiempo en Copa Galaxy (ordenados: más reciente primero)
  const resultadosPasados = [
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

  // Tabla de posiciones actualizada - Zona Serie B
  const tablaPosiciones = [
    {
      posicion: 1,
      equipo: 'La Vecchia Signora',
      puntos: 18,
      pj: 6,
      pg: 6,
      pe: 0,
      pp: 0,
      dg: '+16',
    },
    {
      posicion: 2,
      equipo: 'Algo Tranqui',
      puntos: 15,
      pj: 7,
      pg: 5,
      pe: 0,
      pp: 2,
      dg: '+8',
    },
    {
      posicion: 3,
      equipo: 'La Banda',
      puntos: 15,
      pj: 6,
      pg: 5,
      pe: 0,
      pp: 1,
      dg: '+8',
    },
    {
      posicion: 4,
      equipo: 'Tercer Tiempo',
      puntos: 12,
      pj: 6,
      pg: 4,
      pe: 0,
      pp: 2,
      dg: '+15',
      destacado: true,
    },
    {
      posicion: 5,
      equipo: 'La Calle 10',
      puntos: 11,
      pj: 6,
      pg: 3,
      pe: 2,
      pp: 1,
      dg: '+14',
    },
    {
      posicion: 6,
      equipo: 'Basile',
      puntos: 9,
      pj: 7,
      pg: 3,
      pe: 0,
      pp: 4,
      dg: '-4',
    },
    {
      posicion: 7,
      equipo: 'Notti Pa',
      puntos: 9,
      pj: 6,
      pg: 3,
      pe: 0,
      pp: 3,
      dg: '-1',
    },
    {
      posicion: 8,
      equipo: 'Pampa FC',
      puntos: 9,
      pj: 7,
      pg: 3,
      pe: 0,
      pp: 4,
      dg: '-9',
    },
    {
      posicion: 9,
      equipo: 'El Gallo',
      puntos: 9,
      pj: 7,
      pg: 3,
      pe: 0,
      pp: 4,
      dg: '-11',
    },
    {
      posicion: 10,
      equipo: 'Deportivo Sin Presión',
      puntos: 5,
      pj: 6,
      pg: 1,
      pe: 2,
      pp: 3,
      dg: '-2',
    },
    {
      posicion: 11,
      equipo: 'Los Ruleta F.C.',
      puntos: 3,
      pj: 6,
      pg: 1,
      pe: 0,
      pp: 5,
      dg: '-10',
    },
    {
      posicion: 12,
      equipo: 'Residencial FC',
      puntos: 0,
      pj: 7,
      pg: 0,
      pe: 0,
      pp: 7,
      dg: '-24',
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
                <span className="stat-number">2</span>
                <span className="stat-label">Derrotas</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">32</span>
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
                <strong>Tercer Tiempo está 4º</strong> con 12 puntos en 6 partidos jugados. 4
                victorias, 2 derrotas y diferencia de gol de +15.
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
