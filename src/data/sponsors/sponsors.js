import { SPONSOR_CATEGORIES } from '../../config/constants';

/**
 * Sponsors data
 */
export const sponsors = [
  {
    id: 1,
    name: 'Bar El Colo',
    category: 'Gastronomía',
    description: 'Donde arrancó todo con el primer fernet de la banda',
    logo: '🍻',
    type: SPONSOR_CATEGORIES.PRINCIPAL,
    contact: 'https://wa.me/5493511234567?text=Hola!%20Vengo%20por%20Tercer%20Tiempo%20FC',
    benefits: 'Descuento 15% mostrando la remera del equipo',
  },
  {
    id: 2,
    name: 'Parrilla Don Luis',
    category: 'Gastronomía',
    description: 'El asado post-partido que nunca falta',
    logo: '🥩',
    type: SPONSOR_CATEGORIES.PRINCIPAL,
    contact: 'https://wa.me/5493511234568?text=Hola!%20Soy%20de%20Tercer%20Tiempo%20FC',
    benefits: 'Choripán gratis cada 10 asados',
  },
  {
    id: 3,
    name: 'Deportes Córdoba',
    category: 'Deportes',
    description: 'Nos banca con el equipamiento desde el 2019',
    logo: '⚽',
    type: SPONSOR_CATEGORIES.PRINCIPAL,
    contact: 'https://wa.me/5493511234569?text=Consulta%20por%20Tercer%20Tiempo%20FC',
    benefits: 'Precio especial en botines y pelotas',
  },
  {
    id: 4,
    name: 'Kiosco La Esquina',
    category: 'Comercio',
    description: 'Siempre con las gaseosas frías para después del partido',
    logo: '🥤',
    type: SPONSOR_CATEGORIES.COLABORADOR,
    contact: null,
    benefits: 'Crédito para la banda en fechas especiales',
  },
  {
    id: 5,
    name: 'Ferretería El Martillo',
    category: 'Servicios',
    description: 'Nos ayuda con el mantenimiento de la cancha',
    logo: '🔨',
    type: SPONSOR_CATEGORIES.COLABORADOR,
    contact: null,
    benefits: 'Herramientas y materiales a precio de costo',
  },
  {
    id: 6,
    name: 'Farmacia San Martín',
    category: 'Salud',
    description: 'Botiquín siempre completo gracias a ellos',
    logo: '⚕️',
    type: SPONSOR_CATEGORIES.COLABORADOR,
    contact: null,
    benefits: 'Descuentos en productos deportivos',
  },
  {
    id: 7,
    name: 'Taller Mecánico "El Checo"',
    category: 'Servicios',
    description: 'Mantiene andando las motos de la banda',
    logo: '🔧',
    type: SPONSOR_CATEGORIES.AMIGO,
    contact: null,
    benefits: 'Service gratuito para miembros del equipo',
  },
  {
    id: 8,
    name: 'Peluquería "El Tigre"',
    category: 'Servicios',
    description: 'Nos deja presentables para las fotos del equipo',
    logo: '✂️',
    type: SPONSOR_CATEGORIES.AMIGO,
    contact: null,
    benefits: 'Corte gratis el día del partido',
  },
];

/**
 * Category labels and icons
 */
export const SPONSOR_CATEGORY_INFO = {
  [SPONSOR_CATEGORIES.PRINCIPAL]: {
    label: 'Los Grandes de Siempre',
    icon: '🏆',
    badgeText: 'Principal',
  },
  [SPONSOR_CATEGORIES.COLABORADOR]: {
    label: 'Los Colaboradores de Corazón',
    icon: '🤝',
    badgeText: 'Colaborador',
  },
  [SPONSOR_CATEGORIES.AMIGO]: {
    label: 'Amigos del Club',
    icon: '💚',
    badgeText: 'Amigo',
  },
};

/**
 * Sponsor benefits for new sponsors
 */
export const NEW_SPONSOR_BENEFITS = [
  {
    icon: '📢',
    text: 'Publicidad en nuestras redes sociales',
  },
  {
    icon: '👕',
    text: 'Logo en nuestras camisetas de entrenamiento',
  },
  {
    icon: '🎯',
    text: 'Acceso directo a 50+ clientes potenciales',
  },
  {
    icon: '🤝',
    text: 'Networking con otros comerciantes del barrio',
  },
];
