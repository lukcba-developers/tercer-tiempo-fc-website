/**
 * Utilidades para manejo de datos de sponsors
 *
 * Funciones puras extraídas de Sponsors.js para mejorar testabilidad y reusabilidad.
 */

/**
 * Tipos de sponsors disponibles
 */
export const SPONSOR_TYPES = {
  PRINCIPAL: 'principal',
  COLABORADOR: 'colaborador',
  AMIGO: 'amigo',
};

/**
 * Configuración de categorías de sponsors para UI
 */
export const SPONSOR_CATEGORIES = [
  {
    type: SPONSOR_TYPES.PRINCIPAL,
    title: 'Los Grandes de Siempre',
    icon: '🏆',
    gridClass: 'principal',
  },
  {
    type: SPONSOR_TYPES.COLABORADOR,
    title: 'Los Colaboradores de Corazón',
    icon: '🤝',
    gridClass: 'colaboradores',
  },
  {
    type: SPONSOR_TYPES.AMIGO,
    title: 'Amigos del Equipo',
    icon: '💚',
    gridClass: 'amigos',
  },
];

/**
 * Transforma un sponsor del formato JSON al formato del componente
 *
 * @param {Object} sponsor - Sponsor del JSON
 * @returns {Object} Sponsor formateado para el componente
 */
export const mapSponsor = (sponsor) => {
  return {
    id: sponsor.id,
    name: sponsor.nombre,
    category: sponsor.categoria,
    description: sponsor.descripcion,
    logo: sponsor.logo,
    type: sponsor.tipo,
    contactInfo: sponsor.contacto || {},
    benefits: sponsor.beneficios,
  };
};

/**
 * Transforma datos de sponsors del JSON al formato del componente
 *
 * @param {Array} data - Array de sponsors del JSON (/sponsors.json)
 * @returns {Array} Array de sponsors transformados
 */
export const mapSponsorsData = (data) => {
  if (!Array.isArray(data)) {
    throw new Error('Datos de sponsors inválidos: se requiere un array');
  }

  return data.map(mapSponsor);
};

/**
 * Filtra sponsors por tipo
 *
 * @param {Array} sponsors - Array de sponsors
 * @param {string} type - Tipo de sponsor ('principal', 'colaborador', 'amigo')
 * @returns {Array} Sponsors filtrados por tipo
 *
 * @example
 * getSponsorsByType(sponsors, 'principal')
 * // => [{ id: 1, type: 'principal', ... }]
 */
export const getSponsorsByType = (sponsors, type) => {
  if (!Array.isArray(sponsors)) {
    return [];
  }

  return sponsors.filter((sponsor) => sponsor.type === type);
};

/**
 * Agrupa sponsors por tipo en un objeto
 *
 * @param {Array} sponsors - Array de sponsors
 * @returns {Object} Sponsors agrupados por tipo
 *
 * @example
 * groupSponsorsByType(sponsors)
 * // => { principal: [...], colaborador: [...], amigo: [...] }
 */
export const groupSponsorsByType = (sponsors) => {
  if (!Array.isArray(sponsors)) {
    return {
      principal: [],
      colaborador: [],
      amigo: [],
    };
  }

  return {
    principal: getSponsorsByType(sponsors, SPONSOR_TYPES.PRINCIPAL),
    colaborador: getSponsorsByType(sponsors, SPONSOR_TYPES.COLABORADOR),
    amigo: getSponsorsByType(sponsors, SPONSOR_TYPES.AMIGO),
  };
};

const sponsorsUtils = {
  SPONSOR_TYPES,
  SPONSOR_CATEGORIES,
  mapSponsor,
  mapSponsorsData,
  getSponsorsByType,
  groupSponsorsByType,
};

export default sponsorsUtils;
