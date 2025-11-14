import { PLAYER_STATUS, POSITIONS } from '../../config/constants';

/**
 * Team members data
 */
export const teamMembers = [
  // Arqueros
  {
    id: 1,
    name: 'Fede "La Muralla"',
    position: 'Arquero',
    positionCode: POSITIONS.GK.code,
    age: 28,
    nickname: 'La Muralla',
    description: 'El loco que se tira a todo lo que viene. 300 penales atajados y contando.',
    stats: { saves: 145, cleanSheets: 8, penaltiesSaved: 12 },
    funFact: 'Nunca perdió un asado post-partido',
    avatar: '🧤',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 2,
    name: 'Nico "El Gato"',
    position: 'Arquero',
    positionCode: POSITIONS.GK.code,
    age: 24,
    nickname: 'El Gato',
    description: 'Suplente que siempre está listo para saltar al arco.',
    stats: { saves: 67, cleanSheets: 3, penaltiesSaved: 4 },
    funFact: 'Estudia Veterinaria',
    avatar: '🐱',
    status: PLAYER_STATUS.SUBSTITUTE,
  },

  // Defensores
  {
    id: 3,
    name: 'El Toti Rodríguez',
    position: 'Defensor',
    positionCode: POSITIONS.DEF.code,
    age: 35,
    nickname: 'El Toti',
    description: 'Fundador, capitán y asador oficial. El corazón del equipo.',
    stats: { tackles: 89, blocks: 34, assists: 12 },
    funFact: 'Cocinó más de 100 asados para la banda',
    avatar: '👑',
    status: PLAYER_STATUS.CAPTAIN,
  },
  {
    id: 4,
    name: 'Maxi "La Roca"',
    position: 'Defensor',
    positionCode: POSITIONS.DEF.code,
    age: 30,
    nickname: 'La Roca',
    description: 'Central que no pasa una. Trabaja en construcción y se nota.',
    stats: { tackles: 112, blocks: 67, headers: 45 },
    funFact: 'Nunca fue expulsado',
    avatar: '🗿',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 5,
    name: 'Gonza "El Velocista"',
    position: 'Defensor',
    positionCode: POSITIONS.DEF.code,
    age: 22,
    nickname: 'El Velocista',
    description: 'Lateral derecho que sube como un cohete y vuelve igual.',
    stats: { sprints: 156, crosses: 78, assists: 18 },
    funFact: 'Corrió una maratón',
    avatar: '💨',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 6,
    name: 'Charly "El Zurdo"',
    position: 'Defensor',
    positionCode: POSITIONS.DEF.code,
    age: 26,
    nickname: 'El Zurdo',
    description: 'Lateral izquierdo con un centro que es un manjar.',
    stats: { crosses: 92, tackles: 67, assists: 14 },
    funFact: 'Toca la guitarra en una banda',
    avatar: '🎸',
    status: PLAYER_STATUS.STARTER,
  },

  // Mediocampistas
  {
    id: 7,
    name: 'Juan "El Profe"',
    position: 'Mediocampista',
    positionCode: POSITIONS.MID.code,
    age: 42,
    nickname: 'El Profe',
    description: 'DT, motivador y el cerebro del equipo. 10 copas ganadas.',
    stats: { passes: 234, assists: 28, goals: 8 },
    funFact: 'Es profesor de educación física',
    avatar: '🎓',
    status: PLAYER_STATUS.COACH,
  },
  {
    id: 8,
    name: 'Seba "El Motor"',
    position: 'Mediocampista',
    positionCode: POSITIONS.MID.code,
    age: 27,
    nickname: 'El Motor',
    description: 'Volante central que no para de correr en todo el partido.',
    stats: { passes: 198, tackles: 87, assists: 16 },
    funFact: 'Nunca se cansó en un partido',
    avatar: '⚡',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 9,
    name: 'Pato "El Mago"',
    position: 'Mediocampista',
    positionCode: POSITIONS.MID.code,
    age: 29,
    nickname: 'El Mago',
    description: 'Enganche puro. Cuando toca la pelota, pasan cosas lindas.',
    stats: { assists: 23, keyPasses: 156, goals: 12 },
    funFact: 'Trabajó en un circo de chico',
    avatar: '🎩',
    status: PLAYER_STATUS.STARTER,
  },

  // Delanteros
  {
    id: 10,
    name: 'El Flaco "Goleador"',
    position: 'Delantero',
    positionCode: POSITIONS.FWD.code,
    age: 25,
    nickname: 'Goleador',
    description: 'Centro delantero que la mete de todas las formas posibles.',
    stats: { goals: 34, shots: 89, assists: 11 },
    funFact: 'Hizo 5 goles en un partido',
    avatar: '⚽',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 11,
    name: 'Coki "El Rayo"',
    position: 'Delantero',
    positionCode: POSITIONS.FWD.code,
    age: 23,
    nickname: 'El Rayo',
    description: 'Extremo derecho que engancha para adentro y la clava al ángulo.',
    stats: { goals: 18, dribbles: 67, assists: 19 },
    funFact: 'Juega con los dos pies igual',
    avatar: '⚡',
    status: PLAYER_STATUS.STARTER,
  },
  {
    id: 12,
    name: 'Mati "El Piña"',
    position: 'Delantero',
    positionCode: POSITIONS.FWD.code,
    age: 31,
    nickname: 'El Piña',
    description: 'Extremo izquierdo veterano con experiencia de sobra.',
    stats: { goals: 15, crosses: 78, assists: 22 },
    funFact: 'Jugó en inferiores de Talleres',
    avatar: '🍍',
    status: PLAYER_STATUS.STARTER,
  },
];

/**
 * Stat label translations
 */
export const STAT_LABELS = {
  goals: 'Goles',
  assists: 'Asistencias',
  saves: 'Atajadas',
  tackles: 'Tackles',
  passes: 'Pases',
  cleanSheets: 'Valla Invicta',
  penaltiesSaved: 'Penales',
  blocks: 'Bloqueos',
  headers: 'Cabezazos',
  sprints: 'Piques',
  crosses: 'Centros',
  keyPasses: 'Pases Clave',
  shots: 'Remates',
  dribbles: 'Gambetas',
};

/**
 * Status badge configuration
 */
export const STATUS_BADGES = {
  [PLAYER_STATUS.CAPTAIN]: { text: 'Capitán', class: 'captain' },
  [PLAYER_STATUS.COACH]: { text: 'DT', class: 'coach' },
  [PLAYER_STATUS.STARTER]: { text: 'Titular', class: 'starter' },
  [PLAYER_STATUS.SUBSTITUTE]: { text: 'Suplente', class: 'substitute' },
  active: { text: 'Activo', class: 'active' },
  inactive: { text: 'Inactivo', class: 'inactive' },
  injured: { text: '🚑 Lesionado', class: 'injured' },
};

/**
 * Team statistics
 */
export const teamStats = {
  activePlayers: 15,
  averageAge: 27.5,
  tournamentPosition: '3°',
  willToPlay: '100%',
};
