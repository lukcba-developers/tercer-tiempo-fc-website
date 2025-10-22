/**
 * Mensajes centralizados del sitio
 *
 * Elimina strings hardcoded dispersos en componentes.
 * Facilita internacionalización futura y mantenimiento.
 */

export const MESSAGES = {
  // Newsletter
  NEWSLETTER: {
    SUCCESS: '✅ ¡Listo! Te agregamos a la lista',
    INVALID_EMAIL: '⚠️ Por favor ingresá un email válido',
    ERROR: '❌ Hubo un error. Intentá de nuevo.',
    PLACEHOLDER: 'tu@email.com',
    CTA: '🔔 Suscribirse',
    TITLE: 'Unite al Newsletter',
    SUBTITLE: '📧 Enterate de todo antes que nadie',
  },

  // Donaciones
  DONATIONS: {
    MIN_AMOUNT_ERROR: 'El monto mínimo es $100',
    SUCCESS: '✅ ¡Gracias por tu aporte!',
    ERROR: '❌ No se pudo procesar la donación',
    WHATSAPP_MESSAGE: (amount, tierName) =>
      `💰 Nueva Donación!\n\nMonto: $${amount}\nNivel: ${tierName}\n\n¡Gracias por bancar al equipo!`,
    CUSTOM_AMOUNT_PLACEHOLDER: 'Ingresá el monto',
    CTA: '💚 Donar Ahora',
  },

  // Validación
  VALIDATION: {
    REQUIRED_FIELD: 'Este campo es requerido',
    INVALID_FORMAT: 'Formato inválido',
    MIN_LENGTH: (min) => `Mínimo ${min} caracteres`,
    MAX_LENGTH: (max) => `Máximo ${max} caracteres`,
    EMAIL_INVALID: 'Email inválido',
  },

  // Errors generales
  ERRORS: {
    LOADING_DATA: 'Error al cargar los datos',
    NETWORK_ERROR: 'Error de conexión. Verificá tu internet.',
    GENERIC: 'Algo salió mal. Intentá de nuevo.',
    NOT_FOUND: 'No se encontraron datos',
  },

  // Loading states
  LOADING: {
    GENERIC: 'Cargando...',
    TEAM: 'Cargando plantel...',
    SPONSORS: 'Cargando sponsors...',
    NEWS: 'Cargando noticias...',
    PLAYER_OF_WEEK: 'Cargando crack de la semana...',
  },

  // Success states
  SUCCESS: {
    SAVED: '✅ Guardado exitosamente',
    SENT: '✅ Enviado correctamente',
    UPDATED: '✅ Actualizado',
  },

  // Contacto
  CONTACT: {
    SUCCESS: '✅ Mensaje enviado! Te respondemos pronto',
    ERROR: '❌ No se pudo enviar el mensaje',
    WHATSAPP_DEFAULT: 'Hola! Quiero contactarme con Tercer Tiempo FC',
  },

  // Team
  TEAM: {
    NO_PLAYERS: 'No hay jugadores para mostrar',
    FILTER_ALL: 'Todo el Plantel',
    VIEW_MODE_GRID: 'Ver en grilla',
    VIEW_MODE_ACCORDION: 'Ver por posición',
  },

  // Sponsors
  SPONSORS: {
    NO_SPONSORS: 'No hay sponsors para mostrar',
    BECOME_SPONSOR: '¿Querés ser sponsor?',
    CONTACT_CTA: 'Contactanos',
  },

  // News
  NEWS: {
    NO_NEWS: 'No hay noticias disponibles',
    LOAD_MORE: 'Ver más',
    READ_MORE: 'Leer más',
    DEFAULT_TITLE: '📸 Nueva publicación',
  },

  // Instagram
  INSTAGRAM: {
    LOADING: 'Cargando posts de Instagram...',
    ERROR: 'No se pudieron cargar los posts',
    NO_POSTS: 'No hay posts disponibles',
    FOLLOW_US: 'Seguinos en Instagram',
  },

  // Calendario
  CALENDARIO: {
    NO_MATCHES: 'No hay partidos programados',
    NEXT_MATCH: 'Próximo Partido',
    LAST_RESULTS: 'Últimos Resultados',
    STANDINGS: 'Tabla de Posiciones',
  },

  // Common CTAs
  CTA: {
    BACK: 'Volver',
    CONTINUE: 'Continuar',
    CANCEL: 'Cancelar',
    SAVE: 'Guardar',
    EDIT: 'Editar',
    DELETE: 'Eliminar',
    CONFIRM: 'Confirmar',
    CLOSE: 'Cerrar',
    LEARN_MORE: 'Conocer más',
    CONTACT: 'Contactar',
    SHARE: 'Compartir',
  },
};

export default MESSAGES;
