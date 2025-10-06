/**
 * Validación de esquemas JSON para datos externos
 * Previene errores por JSON mal formado o estructura inválida
 */

/**
 * Valida la estructura de un jugador del "Crack de la Semana"
 * @param {Object} jugador - Datos del jugador a validar
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export const validateCrackDeLaSemana = (jugador) => {
  const errors = [];

  if (!jugador) {
    return { valid: false, errors: ['Datos del jugador no proporcionados'] };
  }

  // Campos requeridos
  const requiredFields = ['nombre', 'apodo', 'posicion', 'partidosJugados', 'goles', 'asistencias'];
  requiredFields.forEach((field) => {
    if (jugador[field] === undefined || jugador[field] === null || jugador[field] === '') {
      errors.push(`Campo requerido faltante: ${field}`);
    }
  });

  // Validación de tipos
  if (typeof jugador.partidosJugados !== 'number' || jugador.partidosJugados < 0) {
    errors.push('partidosJugados debe ser un número positivo');
  }

  if (typeof jugador.goles !== 'number' || jugador.goles < 0) {
    errors.push('goles debe ser un número positivo');
  }

  if (typeof jugador.asistencias !== 'number' || jugador.asistencias < 0) {
    errors.push('asistencias debe ser un número positivo');
  }

  if (jugador.rendimiento && (jugador.rendimiento < 0 || jugador.rendimiento > 100)) {
    errors.push('rendimiento debe estar entre 0 y 100');
  }

  // Validación de posición
  const posicionesValidas = ['Arquero', 'Defensor', 'Mediocampista', 'Delantero'];
  if (jugador.posicion && !posicionesValidas.includes(jugador.posicion)) {
    errors.push(`Posición inválida. Debe ser: ${posicionesValidas.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
};

/**
 * Valida la estructura de un sponsor
 * @param {Object} sponsor - Datos del sponsor a validar
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export const validateSponsor = (sponsor) => {
  const errors = [];

  if (!sponsor) {
    return { valid: false, errors: ['Datos del sponsor no proporcionados'] };
  }

  // Campos requeridos
  if (!sponsor.id || typeof sponsor.id !== 'number') {
    errors.push('id es requerido y debe ser un número');
  }

  if (!sponsor.nombre || typeof sponsor.nombre !== 'string' || sponsor.nombre.trim() === '') {
    errors.push('nombre es requerido y debe ser un string no vacío');
  }

  if (!sponsor.tipo) {
    errors.push('tipo es requerido');
  }

  // Validación de tipo
  const tiposValidos = ['principal', 'colaborador', 'amigo'];
  if (sponsor.tipo && !tiposValidos.includes(sponsor.tipo)) {
    errors.push(`tipo inválido. Debe ser: ${tiposValidos.join(', ')}`);
  }

  // Validación de logo (debe ser emoji o URL)
  if (sponsor.logo) {
    const isUrl = sponsor.logo.startsWith('/') || sponsor.logo.startsWith('http');
    const isEmoji = /\p{Emoji}/u.test(sponsor.logo);
    if (!isUrl && !isEmoji) {
      errors.push('logo debe ser una URL (empieza con / o http) o un emoji');
    }
  }

  return { valid: errors.length === 0, errors };
};

/**
 * Valida estructura completa del JSON de crack de la semana
 * @param {Object} data - Datos completos del JSON
 * @returns {Object} { valid: boolean, errors: string[], data: Object }
 */
export const validateCrackJSON = (data) => {
  const errors = [];

  if (!data) {
    return { valid: false, errors: ['JSON vacío o inválido'], data: null };
  }

  if (!data.jugadorActual) {
    errors.push('Falta jugadorActual en el JSON');
    return { valid: false, errors, data: null };
  }

  // Validar jugador actual
  const jugadorValidation = validateCrackDeLaSemana(data.jugadorActual);
  if (!jugadorValidation.valid) {
    errors.push(...jugadorValidation.errors.map((e) => `jugadorActual: ${e}`));
  }

  // Validar cracks anteriores (opcional)
  if (data.cracksAnteriores) {
    if (!Array.isArray(data.cracksAnteriores)) {
      errors.push('cracksAnteriores debe ser un array');
    } else {
      data.cracksAnteriores.forEach((crack, index) => {
        if (!crack.nombre || !crack.apodo) {
          errors.push(`cracksAnteriores[${index}]: falta nombre o apodo`);
        }
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data: errors.length === 0 ? data : null,
  };
};

/**
 * Valida estructura completa del JSON de sponsors
 * @param {Object} data - Datos completos del JSON
 * @returns {Object} { valid: boolean, errors: string[], data: Array }
 */
export const validateSponsorsJSON = (data) => {
  const errors = [];

  if (!data) {
    return { valid: false, errors: ['JSON vacío o inválido'], data: [] };
  }

  if (!data.sponsors) {
    errors.push('Falta array "sponsors" en el JSON');
    return { valid: false, errors, data: [] };
  }

  if (!Array.isArray(data.sponsors)) {
    errors.push('sponsors debe ser un array');
    return { valid: false, errors, data: [] };
  }

  // Validar cada sponsor
  const sponsorsValidos = [];
  data.sponsors.forEach((sponsor, index) => {
    const validation = validateSponsor(sponsor);
    if (validation.valid) {
      sponsorsValidos.push(sponsor);
    } else {
      errors.push(`sponsors[${index}]: ${validation.errors.join(', ')}`);
    }
  });

  // Si hay al menos un sponsor válido, consideramos éxito parcial
  const isValid = sponsorsValidos.length > 0;

  return {
    valid: isValid,
    errors,
    data: sponsorsValidos,
    totalSponsors: data.sponsors.length,
    validSponsors: sponsorsValidos.length,
  };
};

/**
 * Valida un jugador individual del plantel
 * @param {Object} jugador - Datos del jugador
 * @returns {Object} Resultado de validación
 */
export const validateJugadorPlantel = (jugador) => {
  const errors = [];

  // Campos requeridos
  const requiredFields = [
    'id',
    'nombre',
    'apellido',
    'nombreCompleto',
    'posicion',
    'descripcion',
    'descripcionCorta',
    'activo',
  ];

  requiredFields.forEach((field) => {
    if (!(field in jugador)) {
      errors.push(`Campo requerido faltante: ${field}`);
    }
  });

  // Validar tipos
  if (typeof jugador.id !== 'number') {
    errors.push('id debe ser un número');
  }

  if (typeof jugador.nombre !== 'string' || jugador.nombre.trim() === '') {
    errors.push('nombre debe ser un string no vacío');
  }

  if (typeof jugador.apellido !== 'string' || jugador.apellido.trim() === '') {
    errors.push('apellido debe ser un string no vacío');
  }

  if (typeof jugador.nombreCompleto !== 'string' || jugador.nombreCompleto.trim() === '') {
    errors.push('nombreCompleto debe ser un string no vacío');
  }

  if (
    jugador.apodo !== null &&
    (typeof jugador.apodo !== 'string' || jugador.apodo.trim() === '')
  ) {
    errors.push('apodo debe ser un string no vacío o null');
  }

  // Validar posición
  const posicionesValidas = ['Arquero', 'Defensa', 'Mediocampista', 'Delantero'];
  if (!posicionesValidas.includes(jugador.posicion)) {
    errors.push(`posicion debe ser una de: ${posicionesValidas.join(', ')}`);
  }

  // Validar estadísticas
  if (jugador.estadisticas) {
    const requiredStats = [
      'partidosJugados',
      'goles',
      'asistencias',
      'tarjetasAmarillas',
      'tarjetasRojas',
    ];

    requiredStats.forEach((stat) => {
      if (typeof jugador.estadisticas[stat] !== 'number' || jugador.estadisticas[stat] < 0) {
        errors.push(`estadisticas.${stat} debe ser un número >= 0`);
      }
    });
  }

  // Validar activo
  if (typeof jugador.activo !== 'boolean') {
    errors.push('activo debe ser un booleano');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Valida el JSON completo del plantel
 * @param {Object} data - Datos del plantel
 * @returns {Object} Resultado de validación
 */
export const validatePlantelJSON = (data) => {
  const errors = [];

  // Validar estructura principal
  if (!data.jugadores || !Array.isArray(data.jugadores)) {
    errors.push('Debe tener un array de jugadores');
    return { valid: false, errors, data: null };
  }

  if (!data.estadisticasEquipo || typeof data.estadisticasEquipo !== 'object') {
    errors.push('Debe tener estadisticasEquipo');
  }

  // Validar cada jugador
  data.jugadores.forEach((jugador, index) => {
    const validation = validateJugadorPlantel(jugador);
    if (!validation.valid) {
      errors.push(
        `Jugador ${index + 1} (${jugador.nombre || 'sin nombre'}): ${validation.errors.join(', ')}`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    data: errors.length === 0 ? data : null,
  };
};

/**
 * Sanitiza HTML para prevenir XSS
 * @param {string} html - HTML a sanitizar
 * @returns {string} HTML seguro
 */
export const sanitizeHTML = (html) => {
  if (!html || typeof html !== 'string') {
    return '';
  }

  // Reemplazar caracteres peligrosos
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Carga JSON con validación y manejo de errores
 * @param {string} url - URL del JSON
 * @param {Function} validator - Función validadora
 * @returns {Promise<Object>} Resultado de la carga
 */
export const loadAndValidateJSON = async (url, validator) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const validation = validator(data);

    if (!validation.valid) {
      console.error(`⚠️ Errores de validación en ${url}:`, validation.errors);
    }

    return {
      success: validation.valid,
      data: validation.data,
      errors: validation.errors,
    };
  } catch (error) {
    console.error(`❌ Error cargando ${url}:`, error);
    return {
      success: false,
      data: null,
      errors: [error.message],
    };
  }
};
