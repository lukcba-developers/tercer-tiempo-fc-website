/**
 * Utilidades para manejo de datos del equipo
 *
 * Funciones puras extraídas de Team.js para mejorar testabilidad y reusabilidad.
 */

import { STATUS_BADGES, STAT_LABELS } from '../data/team';

/**
 * Mapeo de posiciones del JSON al código usado en el componente
 */
export const POSITION_MAP = {
  Arquero: 'GK',
  Defensa: 'DEF',
  Mediocampista: 'MID',
  Delantero: 'FWD',
};

/**
 * Opciones de filtros de posición para UI
 */
export const POSITION_FILTER_OPTIONS = [
  { code: 'all', name: 'Todo el Plantel' },
  { code: 'GK', name: 'Arqueros' },
  { code: 'DEF', name: 'Defensores' },
  { code: 'MID', name: 'Mediocampistas' },
  { code: 'FWD', name: 'Delanteros' },
];

/**
 * Mapea posición del JSON al código usado en el componente
 *
 * @param {string} posicion - Posición en español (ej: "Arquero", "Defensa")
 * @returns {string} Código de posición (ej: "GK", "DEF")
 *
 * @example
 * mapPosition('Arquero') // => 'GK'
 * mapPosition('Mediocampista') // => 'MID'
 * mapPosition('Desconocido') // => 'MID' (fallback)
 */
export const mapPosition = (posicion) => {
  return POSITION_MAP[posicion] || 'MID';
};

/**
 * Obtiene badge de estado del jugador
 *
 * @param {string} status - Estado del jugador ('active', 'inactive', etc.)
 * @returns {Object} Badge con text y class
 *
 * @example
 * getStatusBadge('active') // => { text: 'Activo', class: 'active' }
 */
export const getStatusBadge = (status) => {
  return STATUS_BADGES[status] || { text: status, class: 'default' };
};

/**
 * Obtiene label de estadística
 *
 * @param {string} key - Key de la estadística
 * @returns {string} Label de la estadística
 *
 * @example
 * getStatLabel('goals') // => 'Goles'
 */
export const getStatLabel = (key) => {
  return STAT_LABELS[key] || key;
};

/**
 * Transforma un jugador del formato JSON al formato del componente
 *
 * @param {Object} jugador - Jugador del JSON
 * @returns {Object} Jugador formateado para el componente
 */
export const mapPlayer = (jugador) => {
  // Determinar el estado: si está lesionado, ese tiene prioridad
  let status = jugador.activo ? 'active' : 'inactive';
  if (jugador.lesionado === true) {
    status = 'injured';
  }

  return {
    id: jugador.id,
    name: jugador.nombreCompleto,
    nickname: jugador.apodo,
    position: mapPosition(jugador.posicion),
    positionName: jugador.posicion,
    number: jugador.numero,
    photo: jugador.foto,
    description: jugador.descripcion,
    descriptionShort: jugador.descripcionCorta,
    stats: {}, // Stats eliminadas - no se muestran en las tarjetas
    status: status,
    injured: jugador.lesionado || false,
  };
};

/**
 * Transforma datos del plantel del JSON al formato del componente
 *
 * @param {Object} data - Datos completos del JSON (/plantel.json)
 * @returns {Object} Datos transformados { teamMembers, teamStats }
 */
export const mapTeamData = (data) => {
  if (!data || !data.jugadores) {
    throw new Error('Datos del plantel inválidos: se requiere array de jugadores');
  }

  const teamMembers = data.jugadores.map(mapPlayer);

  const estadisticas = data.estadisticasEquipo || {};
  const teamStats = {
    activePlayers: estadisticas.totalJugadores || 0,
    averageAge: estadisticas.promedioEdad || '-',
    tournamentPosition: '4º', // Hardcoded por ahora
    willToPlay: '100%', // Hardcoded por ahora
  };

  return {
    teamMembers,
    teamStats,
  };
};

const teamUtils = {
  POSITION_MAP,
  POSITION_FILTER_OPTIONS,
  mapPosition,
  getStatusBadge,
  getStatLabel,
  mapPlayer,
  mapTeamData,
};

export default teamUtils;
