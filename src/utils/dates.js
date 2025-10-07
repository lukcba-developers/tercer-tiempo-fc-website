import logger from './logger';

/**
 * Formatea una fecha en formato legible en español
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada
 * @example
 * formatDate('2025-01-15') // '15 de enero de 2025'
 */
export const formatDate = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    logger.warn('Invalid date provided to formatDate');
    return '';
  }

  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  return dateObj.toLocaleDateString('es-AR', options);
};

/**
 * Formatea una fecha en formato corto
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada (ej: '15/01/2025')
 */
export const formatDateShort = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return '';
  }

  return dateObj.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * Calcula cuánto tiempo ha pasado desde una fecha
 * @param {string|Date} date - Fecha a comparar
 * @returns {string} Tiempo transcurrido (ej: 'hace 2 días')
 */
export const timeAgo = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return '';
  }

  const now = new Date();
  const diffInMs = now - dateObj;
  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInWeeks = Math.floor(diffInDays / 7);
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);

  if (diffInYears > 0) {
    return diffInYears === 1 ? 'hace 1 año' : `hace ${diffInYears} años`;
  }
  if (diffInMonths > 0) {
    return diffInMonths === 1 ? 'hace 1 mes' : `hace ${diffInMonths} meses`;
  }
  if (diffInWeeks > 0) {
    return diffInWeeks === 1 ? 'hace 1 semana' : `hace ${diffInWeeks} semanas`;
  }
  if (diffInDays > 0) {
    return diffInDays === 1 ? 'hace 1 día' : `hace ${diffInDays} días`;
  }
  if (diffInHours > 0) {
    return diffInHours === 1 ? 'hace 1 hora' : `hace ${diffInHours} horas`;
  }
  if (diffInMinutes > 0) {
    return diffInMinutes === 1 ? 'hace 1 minuto' : `hace ${diffInMinutes} minutos`;
  }
  return 'hace un momento';
};

/**
 * Verifica si una fecha es futura
 * @param {string|Date} date - Fecha a verificar
 * @returns {boolean}
 */
export const isFutureDate = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return false;
  }

  return dateObj > new Date();
};

/**
 * Verifica si una fecha es hoy
 * @param {string|Date} date - Fecha a verificar
 * @returns {boolean}
 */
export const isToday = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return false;
  }

  const today = new Date();
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
};

/**
 * Obtiene el nombre del día de la semana
 * @param {string|Date} date - Fecha
 * @returns {string} Nombre del día
 */
export const getDayName = (date) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj)) {
    return '';
  }

  return dateObj.toLocaleDateString('es-AR', { weekday: 'long' });
};
