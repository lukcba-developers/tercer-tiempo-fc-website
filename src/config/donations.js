/**
 * Configuración de Donaciones
 *
 * Centraliza niveles de donación y configuración relacionada
 */

export const DONATIONS_CONFIG = {
  // Montos
  MIN_AMOUNT: 100,
  DEFAULT_AMOUNT: 2500,

  // Validación
  MAX_AMOUNT: 1000000, // 1 millón de pesos
  AMOUNT_STEP: 100, // Incrementos de $100

  // Datos bancarios
  ALIAS: 'tercer-tiempo-fc',
};

/**
 * Montos rápidos para página de donaciones
 * Optimizados para conversión con diferentes opciones
 */
export const QUICK_AMOUNTS = [
  {
    amount: 500,
    label: '$500',
    icon: '💧',
    desc: 'Hidratación para el equipo',
    mobileHidden: true,
  },
  {
    amount: 1000,
    label: '$1.000',
    icon: '⚽',
    desc: 'Material deportivo',
    mobileHidden: true,
  },
  {
    amount: 2500,
    label: '$2.500',
    icon: '🥩',
    desc: 'Asado del tercer tiempo',
    popular: true,
  },
  {
    amount: 5000,
    label: '$5.000',
    icon: '👕',
    desc: 'Camiseta para un jugador',
  },
  {
    amount: 10000,
    label: '$10.000',
    icon: '🏟️',
    desc: 'Alquiler de cancha',
  },
  {
    amount: 20000,
    label: '$20.000',
    icon: '🏆',
    desc: 'Equipamiento completo',
    mobileHidden: true,
  },
];

/**
 * Niveles de donación
 * Cada nivel tiene montos, beneficios y metadata
 */
export const DONATION_LEVELS = [
  {
    id: 'cebador',
    amount: 1000,
    name: 'El Cebador del Alma',
    description: 'Para el fernet del domingo, che',
    icon: '🧋',
    benefits: ['Tu nombre en la web', 'Gracias en el grupo de WhatsApp'],
    popular: false,
  },
  {
    id: 'asador',
    amount: 2500,
    name: 'El Maestro Asador',
    description: 'Asegurás el carbón y un buen vacío',
    icon: '🥩',
    benefits: ['Todo lo anterior', 'Remera del equipo', 'Prioridad en los picados'],
    popular: true, // Nivel más popular
  },
  {
    id: 'corazon',
    amount: 5000,
    name: 'El Corazón de la Cancha',
    description: 'Bancás la bocha nueva y el alquiler',
    icon: '⚽',
    benefits: ['Todo lo anterior', 'Asado gratis mensual', 'Voz en las decisiones'],
    popular: false,
  },
  {
    id: 'padrino',
    amount: 10000,
    name: 'El Padrino del Equipo',
    description: '¡Sos el 10 de la hinchada, loco!',
    icon: '🏆',
    benefits: [
      'Todo lo anterior',
      'Camiseta con tu nombre',
      'Invitado VIP a todos los eventos',
      'El respeto eterno de la banda',
    ],
    popular: false,
  },
];

/**
 * Helper: Obtener nivel por monto
 * @param {number} amount - Monto de la donación
 * @returns {object|null} Nivel de donación o null
 */
export const getDonationLevelByAmount = (amount) => {
  return DONATION_LEVELS.find((level) => level.amount === amount) || null;
};

/**
 * Helper: Validar monto de donación
 * @param {number} amount - Monto a validar
 * @returns {object} { valid: boolean, error: string|null }
 */
export const validateDonationAmount = (amount) => {
  if (!amount || isNaN(amount)) {
    return {
      valid: false,
      error: 'Ingresá un monto válido',
    };
  }

  if (amount < DONATIONS_CONFIG.MIN_AMOUNT) {
    return {
      valid: false,
      error: `El monto mínimo es $${DONATIONS_CONFIG.MIN_AMOUNT}`,
    };
  }

  if (amount > DONATIONS_CONFIG.MAX_AMOUNT) {
    return {
      valid: false,
      error: `El monto máximo es $${DONATIONS_CONFIG.MAX_AMOUNT.toLocaleString()}`,
    };
  }

  return {
    valid: true,
    error: null,
  };
};

export default DONATIONS_CONFIG;
