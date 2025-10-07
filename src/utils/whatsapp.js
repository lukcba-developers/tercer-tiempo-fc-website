import { CONTACT } from '../config/constants';
import logger from './logger';

/**
 * Crea un enlace de WhatsApp con mensaje pre-rellenado
 * @param {string} message - Mensaje a enviar
 * @returns {string} URL completa de WhatsApp
 * @example
 * createWhatsAppLink('Hola equipo')
 * // returns 'https://wa.me/5493512345678?text=Hola%20equipo'
 */
export const createWhatsAppLink = (message) => {
  if (typeof message !== 'string') {
    logger.warn('createWhatsAppLink expects a string message');
    return `https://wa.me/${CONTACT.WHATSAPP}`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.WHATSAPP}?text=${encodedMessage}`;
};

/**
 * Abre WhatsApp en una nueva ventana con mensaje pre-rellenado
 * @param {string} message - Mensaje a enviar
 * @returns {void}
 */
export const openWhatsApp = (message) => {
  const link = createWhatsAppLink(message);
  window.open(link, '_blank', 'noopener,noreferrer');
};

/**
 * Crea mensaje de donación formateado (deprecated - usar createSponsorMessage)
 * @param {number|string} amount - Monto de la donación
 * @param {string} tierName - Nombre del tier de donación
 * @returns {string} Mensaje formateado
 * @deprecated Use createSponsorMessage instead
 */
export const createDonationMessage = (amount, tierName = '') => {
  if (tierName) {
    return `Hola! Quiero bancar al equipo con el plan "${tierName}" de $${amount}`;
  }
  return `Hola! Quiero bancar al equipo con $${amount}`;
};

/**
 * NUEVAS FUNCIONES PARA SPONSORS
 */

/**
 * Crea mensaje para sponsor general
 * @returns {string} Mensaje formateado
 */
export const createSponsorGeneralMessage = () => {
  return 'Hola! Me interesa ser sponsor de Tercer Tiempo FC. ¿Me pueden dar más info sobre los paquetes?';
};

/**
 * Crea mensaje para paquete de sponsor específico
 * @param {string} packageName - Nombre del paquete (Colaborador, Oficial, Principal)
 * @param {string} price - Precio del paquete
 * @returns {string} Mensaje formateado
 */
export const createSponsorPackageMessage = (packageName, price = '') => {
  if (price) {
    return `Hola! Me interesa el paquete "${packageName}" (${price}/año) para sponsor. ¿Hablamos?`;
  }
  return `Hola! Me interesa el paquete "${packageName}". ¿Me dan más detalles?`;
};

/**
 * Crea mensaje para sponsor custom
 * @returns {string} Mensaje formateado
 */
export const createSponsorCustomMessage = () => {
  return 'Hola! Quiero armar un paquete personalizado de sponsor. ¿Podemos hablar?';
};

/**
 * Crea mensaje desde página de sponsors
 * @param {string} businessName - Nombre del negocio (opcional)
 * @returns {string} Mensaje formateado
 */
export const createSponsorContactMessage = (businessName = '') => {
  if (businessName) {
    return `Hola! Soy de ${businessName}. Quiero info sobre ser sponsor de Tercer Tiempo FC.`;
  }
  return 'Hola! Mi negocio quiere ser sponsor. ¿Me dan más información?';
};

/**
 * Crea mensaje para consultas del equipo
 * @param {string} playerName - Nombre del jugador (opcional)
 * @returns {string} Mensaje formateado
 */
export const createTeamInquiryMessage = (playerName = '') => {
  if (playerName) {
    return `Hola! Me gustaría saber más sobre el jugador ${playerName}`;
  }
  return 'Hola! Me gustaría saber más sobre el equipo';
};

/**
 * Crea mensaje para contacto general
 * @returns {string} Mensaje formateado
 */
export const createGeneralContactMessage = () => {
  return 'Hola! Me gustaría ponerme en contacto con Tercer Tiempo FC';
};

/**
 * Crea mensaje para sumarse al equipo
 * @param {string} position - Posición del jugador (opcional)
 * @returns {string} Mensaje formateado
 */
export const createJoinTeamMessage = (position = '') => {
  if (position) {
    return `Hola! Me gustaría sumarme al equipo como ${position}`;
  }
  return 'Hola! Me gustaría sumarme al equipo';
};
