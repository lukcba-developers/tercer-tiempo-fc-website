/**
 * Valida un email
 * @param {string} email - Email a validar
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  if (typeof email !== 'string') {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida un número de teléfono argentino
 * @param {string} phone - Teléfono a validar
 * @returns {boolean}
 */
export const isValidPhone = (phone) => {
  if (typeof phone !== 'string') {
    return false;
  }

  // Acepta formatos: +54 9 351 234-5678, 351 234 5678, 3512345678, etc.
  const phoneRegex = /^(\+?54)?\s?9?\s?\d{2,4}\s?\d{3,4}\s?-?\d{4}$/;
  return phoneRegex.test(phone.trim());
};

/**
 * Valida que un string no esté vacío
 * @param {string} value - Valor a validar
 * @returns {boolean}
 */
export const isNotEmpty = (value) => {
  return typeof value === 'string' && value.trim().length > 0;
};

/**
 * Valida longitud mínima de un string
 * @param {string} value - Valor a validar
 * @param {number} minLength - Longitud mínima
 * @returns {boolean}
 */
export const hasMinLength = (value, minLength) => {
  return typeof value === 'string' && value.trim().length >= minLength;
};

/**
 * Valida longitud máxima de un string
 * @param {string} value - Valor a validar
 * @param {number} maxLength - Longitud máxima
 * @returns {boolean}
 */
export const hasMaxLength = (value, maxLength) => {
  return typeof value === 'string' && value.trim().length <= maxLength;
};

/**
 * Valida que un valor sea un número
 * @param {any} value - Valor a validar
 * @returns {boolean}
 */
export const isNumber = (value) => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

/**
 * Valida que un número esté en un rango
 * @param {number} value - Valor a validar
 * @param {number} min - Valor mínimo
 * @param {number} max - Valor máximo
 * @returns {boolean}
 */
export const isInRange = (value, min, max) => {
  if (!isNumber(value)) {
    return false;
  }
  const num = parseFloat(value);
  return num >= min && num <= max;
};

/**
 * Valida un formulario de contacto
 * @param {Object} formData - Datos del formulario
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateContactForm = (formData) => {
  const errors = {};

  if (!isNotEmpty(formData.name)) {
    errors.name = 'El nombre es requerido';
  } else if (!hasMinLength(formData.name, 2)) {
    errors.name = 'El nombre debe tener al menos 2 caracteres';
  }

  if (!isNotEmpty(formData.email)) {
    errors.email = 'El email es requerido';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'El email no es válido';
  }

  if (!isNotEmpty(formData.message)) {
    errors.message = 'El mensaje es requerido';
  } else if (!hasMinLength(formData.message, 10)) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Valida un monto de donación
 * @param {number} amount - Monto a validar
 * @returns {Object} { isValid: boolean, error: string }
 */
export const validateDonationAmount = (amount) => {
  if (!isNumber(amount)) {
    return { isValid: false, error: 'El monto debe ser un número válido' };
  }

  const numAmount = parseFloat(amount);

  if (numAmount < 100) {
    return { isValid: false, error: 'El monto mínimo es $100' };
  }

  if (numAmount > 1000000) {
    return { isValid: false, error: 'El monto máximo es $1.000.000' };
  }

  return { isValid: true, error: null };
};

/**
 * Sanitiza un string removiendo caracteres peligrosos
 * @param {string} input - String a sanitizar
 * @returns {string}
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') {
    return '';
  }

  return input
    .replace(/[<>]/g, '') // Remove < and >
    .trim();
};
