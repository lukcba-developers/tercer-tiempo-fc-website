/**
 * Utilidades para manejo de datos del Crack de la Semana
 *
 * Funciones puras extraídas de PlayerOfTheWeek.js para mejorar testabilidad y reusabilidad.
 */

/**
 * Configuración por defecto para el jugador
 */
export const DEFAULT_PLAYER = {
  nombre: 'Cargando...',
  apodo: '',
  posicion: '',
  partidosJugados: 0,
  goles: 0,
  asistencias: 0,
  rendimiento: 85,
  laRompioPor: '',
  foto: null,
};

/**
 * Obtiene las iniciales de un jugador para usar como placeholder
 * Prioriza el apodo si existe, de lo contrario usa el nombre completo
 *
 * @param {string} nombre - Nombre completo del jugador
 * @param {string} apodo - Apodo del jugador (opcional)
 * @returns {string} Iniciales en mayúsculas (máximo 2 caracteres)
 *
 * @example
 * getInitials('Juan Pérez', 'Juancho') // => 'JU'
 * getInitials('Juan Pérez') // => 'JP'
 * getInitials('Toti') // => 'TO'
 */
export const getInitials = (nombre, apodo) => {
  if (!nombre) {
    return '??';
  }

  // Si hay apodo y es diferente del nombre, usar primeras 2 letras del apodo
  if (apodo && apodo !== nombre) {
    return apodo.slice(0, 2).toUpperCase();
  }

  // De lo contrario, usar iniciales del nombre completo
  const parts = nombre.split(' ').filter((part) => part.length > 0);

  if (parts.length === 0) {
    return '??';
  }

  return parts
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

/**
 * Transforma un jugador del formato JSON al formato del componente
 *
 * @param {Object} jugador - Jugador del JSON
 * @returns {Object} Jugador formateado para el componente
 */
export const mapPlayer = (jugador) => {
  if (!jugador) {
    return DEFAULT_PLAYER;
  }

  return {
    nombre: jugador.nombre || DEFAULT_PLAYER.nombre,
    apodo: jugador.apodo || '',
    posicion: jugador.posicion || '',
    partidosJugados: jugador.partidosJugados || 0,
    goles: jugador.goles || 0,
    asistencias: jugador.asistencias || 0,
    rendimiento: jugador.rendimiento || DEFAULT_PLAYER.rendimiento,
    laRompioPor: jugador.laRompioPor || '',
    foto: jugador.foto || null,
  };
};

/**
 * Transforma un crack anterior del JSON, agregando las iniciales
 *
 * @param {Object} crack - Crack anterior del JSON
 * @returns {Object} Crack formateado con iniciales
 */
export const mapPreviousCrack = (crack) => {
  if (!crack) {
    return null;
  }

  return {
    ...crack,
    iniciales: getInitials(crack.nombre, crack.apodo),
  };
};

/**
 * Transforma datos del crack de la semana del JSON al formato del componente
 *
 * @param {Object} data - Datos completos del JSON (/crack-de-la-semana.json)
 * @returns {Object} Datos transformados { playerData, cracksAnteriores }
 */
export const mapCrackData = (data) => {
  if (!data) {
    throw new Error('Datos del crack inválidos');
  }

  // Mapear jugador actual
  const playerData = mapPlayer(data.jugadorActual);

  // Mapear cracks anteriores
  const cracksAnteriores = (data.cracksAnteriores || [])
    .map(mapPreviousCrack)
    .filter((crack) => crack !== null);

  return {
    playerData,
    cracksAnteriores,
  };
};

/**
 * Formatea el tiempo relativo para cracks anteriores
 *
 * @param {number} semanasPasadas - Número de semanas desde que fue crack
 * @returns {string} Texto formateado
 *
 * @example
 * formatRelativeTime(1) // => 'Semana pasada'
 * formatRelativeTime(3) // => 'Hace 3 semanas'
 */
export const formatRelativeTime = (semanasPasadas) => {
  if (semanasPasadas === 1) {
    return 'Semana pasada';
  }
  return `Hace ${semanasPasadas} semanas`;
};

const playerOfTheWeekUtils = {
  DEFAULT_PLAYER,
  getInitials,
  mapPlayer,
  mapPreviousCrack,
  mapCrackData,
  formatRelativeTime,
};

export default playerOfTheWeekUtils;
