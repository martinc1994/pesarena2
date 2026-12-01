export type StageReached =
  | "CAMPEON"
  | "SUBCAMPEON"
  | "TERCER_PUESTO"
  | "CUARTOS"
  | "PARTICIPACION";

export interface TournamentHistoryEntry {
  tournamentTitle: string;
  modality: "ONLINE" | "PRESENCIAL";
  date: string;
  stage: StageReached;
  points: number;
  prizeArs?: number;
}

export interface PlayerStanding {
  id: string;
  puesto: number;
  nombre: string;
  equipo: string;
  ciudad: string;
  pais: string;
  torneosJugados: number;
  titulos: number;
  podios: number;
  pts: number;
  premiosAcumuladosArs: number;
  ultimoResultado: string;
  historial: TournamentHistoryEntry[];
}

export interface PointsRule {
  id: StageReached;
  titulo: string;
  subtitulo: string;
  puntos: number;
  premioExtra?: string;
  icono: string;
  accentColor: "gold" | "silver" | "bronze" | "cyan" | "slate";
}

export interface MicroTournament {
  id: string;
  edicion: number;
  titulo: string;
  modalidad: "ONLINE" | "PRESENCIAL";
  fecha: string;
  hora: string;
  sede: string;
  premioCampeonArs: number;
  cuposMax: number;
  inscriptos: number;
  estado: "INSCRIPCIONES_ABIERTAS" | "FINALIZADO" | "PROXIMAMENTE";
  campeonNick?: string;
}

export interface CupPlaque {
  year: number;
  edition: string;
  champion: string | null;
  team?: string;
  city?: string;
  status: "ENGRAVED" | "NEXT_EDITION" | "FUTURE";
}

export const SITE_CONFIG = {
  eventName: "PES ARENA 2",
  brandTagline: "EL CAMINO A LA GLORIA · EDICIÓN II",
  organizer: "ValenFulvo",
  grandFinalDateLabel: "NOVIEMBRE 2027",
  grandFinalPrizeArs: 1_000_000,
  grandFinalPrizeFormatted: "$1.000.000",
  microTournamentPrizeArs: 100_000,
  microTournamentPrizeFormatted: "$100.000",
  qualifiedSlots: 16,
  kickStreamUrl: "https://kick.com/valenfulvo",
  instagramUrl: "https://www.instagram.com/valenfulvo/",
  // Reemplazar por el número oficial de inscripción de ValenFulvo / Organización
  organizerWhatsappNumber:
    process.env.NEXT_PUBLIC_ORGANIZER_WHATSAPP || "5491100000000",
  organizerWhatsappMessage:
    "¡Hola! Quiero anotarme al próximo Microtorneo clasificatorio para sumar puntos camino al PES Arena 2 🎮⚽",
  developerCredit: {
    name: "Martín Castillo",
    whatsappUrl:
      "https://wa.me/543816232650?text=Hola%20Mart%C3%ADn!%20Vi%20tu%20trabajo%20en%20la%20p%C3%A1gina%20de%20ValenFulvo%20y%20me%20gustar%C3%ADa%20consultar%20por%20tus%20servicios%20de%20desarrollo.",
  },
  venue: {
    name: "Microestadio Municipal de Garín",
    address: "Boulevard Presidente Perón 450, Garín, Buenos Aires",
    googleMapsUrl: "https://maps.app.goo.gl/xgT5NWWxgguvCuZa7",
    charityAdmission: "1 Alimento No Perecedero por persona",
    images: [
      {
        src: "/recursos/microestadioexterior.jpeg",
        caption: "Exterior del Microestadio de Garín",
      },
      {
        src: "/recursos/microestadiointerior.jpeg",
        caption: "Arena Principal y Tribunas",
      },
      {
        src: "/recursos/garinestadio2.jpg",
        caption: "Complejo Deportivo Municipal",
      },
    ],
  },
  defendingChampion: {
    nick: "CUBILLA",
    team: "Inter de Milán",
    city: "Edición I · 2026",
    date: "22 de Noviembre 2026",
    quote:
      "El primer campeón del PES6 Arena se consagró ante un Microestadio de Garín repleto e inauguró la primera chapa histórica de la Copa.",
  },
};

export function getOrganizerWhatsappLink(customMessage?: string): string {
  const msg = encodeURIComponent(
    customMessage || SITE_CONFIG.organizerWhatsappMessage
  );
  return `https://wa.me/${SITE_CONFIG.organizerWhatsappNumber}?text=${msg}`;
}

// ============================================================================
// ESCALA OFICIAL DE PUNTOS (Fiel al reglamento manuscrito de ValenFulvo)
// ============================================================================
export const POINTS_RULES: PointsRule[] = [
  {
    id: "CAMPEON",
    titulo: "CAMPEÓN",
    subtitulo: "1° Puesto + Premio en Efectivo",
    puntos: 10,
    premioExtra: "+ $100.000 ARS",
    icono: "🏆",
    accentColor: "gold",
  },
  {
    id: "SUBCAMPEON",
    titulo: "SUBCAMPEÓN",
    subtitulo: "Finalista del Microtorneo",
    puntos: 7,
    icono: "🥈",
    accentColor: "silver",
  },
  {
    id: "TERCER_PUESTO",
    titulo: "TERCER PUESTO",
    subtitulo: "Podio del Microtorneo",
    puntos: 5,
    icono: "🥉",
    accentColor: "bronze",
  },
  {
    id: "CUARTOS",
    titulo: "CUARTOS",
    subtitulo: "Top 8 del Microtorneo",
    puntos: 3,
    icono: "⚡",
    accentColor: "cyan",
  },
  {
    id: "PARTICIPACION",
    titulo: "PARTICIPACIÓN",
    subtitulo: "Por jugar cualquier fecha oficial",
    puntos: 1,
    icono: "🎮",
    accentColor: "slate",
  },
];

// ============================================================================
// CHAPAS DE LA COPA PES ARENA (Privilegio exclusivo de los campeones anuales)
// ============================================================================
export const CUP_PLAQUES: CupPlaque[] = [
  {
    year: 2026,
    edition: "PES ARENA I",
    champion: "CUBILLA",
    team: "Campeón Edición I",
    city: "Garín 2026",
    status: "ENGRAVED",
  },
  {
    year: 2027,
    edition: "PES ARENA II",
    champion: null,
    status: "NEXT_EDITION",
  },
  {
    year: 2028,
    edition: "PES ARENA III",
    champion: null,
    status: "FUTURE",
  },
  {
    year: 2029,
    edition: "PES ARENA IV",
    champion: null,
    status: "FUTURE",
  },
  {
    year: 2030,
    edition: "PES ARENA V",
    champion: null,
    status: "FUTURE",
  },
  {
    year: 2031,
    edition: "PES ARENA VI",
    champion: null,
    status: "FUTURE",
  },
];

// ============================================================================
// TABLA DE CLASIFICACIÓN CON DATOS 100% GENÉRICOS (SIN FOTOS)
// Lista para conectarse 1:1 con la vista `leaderboard_standings` en Supabase
// ============================================================================
export const HARDCODED_STANDINGS: PlayerStanding[] = [
  {
    id: "player-01",
    puesto: 1,
    nombre: "JUGADOR_01",
    equipo: "Inter de Milán",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 6,
    titulos: 2,
    podios: 4,
    pts: 40,
    premiosAcumuladosArs: 200000,
    ultimoResultado: "🏆 Campeón Fecha #6",
    historial: [
      { tournamentTitle: "Microtorneo #6 Online", modality: "ONLINE", date: "Fecha 6", stage: "CAMPEON", points: 10, prizeArs: 100000 },
      { tournamentTitle: "Microtorneo #5 Presencial", modality: "PRESENCIAL", date: "Fecha 5", stage: "SUBCAMPEON", points: 7 },
      { tournamentTitle: "Microtorneo #4 Online", modality: "ONLINE", date: "Fecha 4", stage: "CAMPEON", points: 10, prizeArs: 100000 },
      { tournamentTitle: "Microtorneo #3 Online", modality: "ONLINE", date: "Fecha 3", stage: "TERCER_PUESTO", points: 5 },
      { tournamentTitle: "Microtorneo #2 Online", modality: "ONLINE", date: "Fecha 2", stage: "TERCER_PUESTO", points: 5 },
      { tournamentTitle: "Microtorneo #1 Online", modality: "ONLINE", date: "Fecha 1", stage: "CUARTOS", points: 3 },
    ],
  },
  {
    id: "player-02",
    puesto: 2,
    nombre: "NICK_PES_02",
    equipo: "Brasil",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 6,
    titulos: 2,
    podios: 3,
    pts: 36,
    premiosAcumuladosArs: 200000,
    ultimoResultado: "🥈 Subcampeón Fecha #6",
    historial: [
      { tournamentTitle: "Microtorneo #6 Online", modality: "ONLINE", date: "Fecha 6", stage: "SUBCAMPEON", points: 7 },
      { tournamentTitle: "Microtorneo #5 Presencial", modality: "PRESENCIAL", date: "Fecha 5", stage: "CAMPEON", points: 10, prizeArs: 100000 },
      { tournamentTitle: "Microtorneo #3 Online", modality: "ONLINE", date: "Fecha 3", stage: "CAMPEON", points: 10, prizeArs: 100000 },
    ],
  },
  {
    id: "player-03",
    puesto: 3,
    nombre: "PLAYER_99",
    equipo: "AC Milan",
    ciudad: "Uruguay",
    pais: "UY",
    torneosJugados: 6,
    titulos: 1,
    podios: 3,
    pts: 31,
    premiosAcumuladosArs: 100000,
    ultimoResultado: "🥉 3° Puesto Fecha #6",
    historial: [],
  },
  {
    id: "player-04",
    puesto: 4,
    nombre: "GAMER_FC_04",
    equipo: "FC Barcelona",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 6,
    titulos: 1,
    podios: 2,
    pts: 28,
    premiosAcumuladosArs: 100000,
    ultimoResultado: "⚡ Cuartos Fecha #6",
    historial: [],
  },
  {
    id: "player-05",
    puesto: 5,
    nombre: "COMPETIDOR_05",
    equipo: "Arsenal",
    ciudad: "Chile",
    pais: "CL",
    torneosJugados: 5,
    titulos: 0,
    podios: 3,
    pts: 25,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #6",
    historial: [],
  },
  {
    id: "player-06",
    puesto: 6,
    nombre: "USER_PES6_06",
    equipo: "Francia",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 6,
    titulos: 0,
    podios: 2,
    pts: 23,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🥉 3° Puesto Fecha #5",
    historial: [],
  },
  {
    id: "player-07",
    puesto: 7,
    nombre: "JUGADOR_07",
    equipo: "Real Madrid",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 2,
    pts: 21,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #6",
    historial: [],
  },
  {
    id: "player-08",
    puesto: 8,
    nombre: "NICK_DEMO_08",
    equipo: "Manchester United",
    ciudad: "Perú",
    pais: "PE",
    torneosJugados: 6,
    titulos: 0,
    podios: 1,
    pts: 19,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #5",
    historial: [],
  },
  {
    id: "player-09",
    puesto: 9,
    nombre: "PLAYER_09",
    equipo: "Chelsea",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 1,
    pts: 18,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
  {
    id: "player-10",
    puesto: 10,
    nombre: "JUGADOR_10",
    equipo: "Argentina",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 1,
    pts: 17,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #4",
    historial: [],
  },
  {
    id: "player-11",
    puesto: 11,
    nombre: "GAMER_11",
    equipo: "Juventus",
    ciudad: "Colombia",
    pais: "CO",
    torneosJugados: 6,
    titulos: 0,
    podios: 1,
    pts: 16,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
  {
    id: "player-12",
    puesto: 12,
    nombre: "NICK_PES_12",
    equipo: "Italia",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 4,
    titulos: 0,
    podios: 1,
    pts: 14,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #5",
    historial: [],
  },
  {
    id: "player-13",
    puesto: 13,
    nombre: "COMPETIDOR_13",
    equipo: "Inglaterra",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 0,
    pts: 13,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #3",
    historial: [],
  },
  {
    id: "player-14",
    puesto: 14,
    nombre: "USER_PES6_14",
    equipo: "Países Bajos",
    ciudad: "Paraguay",
    pais: "PY",
    torneosJugados: 5,
    titulos: 0,
    podios: 0,
    pts: 11,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
  {
    id: "player-15",
    puesto: 15,
    nombre: "JUGADOR_15",
    equipo: "España",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 4,
    titulos: 0,
    podios: 0,
    pts: 10,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #2",
    historial: [],
  },
  {
    id: "player-16",
    puesto: 16,
    nombre: "PLAYER_16",
    equipo: "Portugal",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 0,
    pts: 9,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
  // --- ZONA DE PERSECUCIÓN (FUERA DEL TOP 16 POR AHORA) ---
  {
    id: "player-17",
    puesto: 17,
    nombre: "JUGADOR_17",
    equipo: "Bayern Múnich",
    ciudad: "Chile",
    pais: "CL",
    torneosJugados: 4,
    titulos: 0,
    podios: 0,
    pts: 8,
    premiosAcumuladosArs: 0,
    ultimoResultado: "⚡ Cuartos Fecha #1",
    historial: [],
  },
  {
    id: "player-18",
    puesto: 18,
    nombre: "NICK_PES_18",
    equipo: "Alemania",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 5,
    titulos: 0,
    podios: 0,
    pts: 7,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
  {
    id: "player-19",
    puesto: 19,
    nombre: "GAMER_19",
    equipo: "Costa de Marfil",
    ciudad: "Uruguay",
    pais: "UY",
    torneosJugados: 4,
    titulos: 0,
    podios: 0,
    pts: 6,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #5",
    historial: [],
  },
  {
    id: "player-20",
    puesto: 20,
    nombre: "COMPETIDOR_20",
    equipo: "Olympique Lyon",
    ciudad: "Argentina",
    pais: "AR",
    torneosJugados: 4,
    titulos: 0,
    podios: 0,
    pts: 4,
    premiosAcumuladosArs: 0,
    ultimoResultado: "🎮 Participación Fecha #6",
    historial: [],
  },
];

// ============================================================================
// AGENDA DE MICROTORNEOS (Online semanales + Presenciales especiales)
// ============================================================================
export const HARDCODED_TOURNAMENTS: MicroTournament[] = [
  {
    id: "mt-07",
    edicion: 7,
    titulo: "Microtorneo #7 · Clasificatorio Semanal",
    modalidad: "ONLINE",
    fecha: "Domingo Próximo",
    hora: "19:00 HS (ARG)",
    sede: "Online · Sin restricción de país",
    premioCampeonArs: 100_000,
    cuposMax: 64,
    inscriptos: 46,
    estado: "INSCRIPCIONES_ABIERTAS",
  },
  {
    id: "mt-08",
    edicion: 8,
    titulo: "Microtorneo #8 · Fecha Especial Presencial",
    modalidad: "PRESENCIAL",
    fecha: "Próximo Mes",
    hora: "15:00 HS (ARG)",
    sede: "Zona Norte · Buenos Aires",
    premioCampeonArs: 100_000,
    cuposMax: 32,
    inscriptos: 18,
    estado: "PROXIMAMENTE",
  },
  {
    id: "mt-06",
    edicion: 6,
    titulo: "Microtorneo #6 · Copa Nocturna Online",
    modalidad: "ONLINE",
    fecha: "Fecha Finalizada",
    hora: "20:00 HS (ARG)",
    sede: "Online · Transmisión Kick",
    premioCampeonArs: 100_000,
    cuposMax: 64,
    inscriptos: 64,
    estado: "FINALIZADO",
    campeonNick: "JUGADOR_01",
  },
  {
    id: "mt-05",
    edicion: 5,
    titulo: "Microtorneo #5 · Parada Callejera",
    modalidad: "PRESENCIAL",
    fecha: "Fecha Finalizada",
    hora: "16:00 HS (ARG)",
    sede: "Buenos Aires",
    premioCampeonArs: 100_000,
    cuposMax: 32,
    inscriptos: 32,
    estado: "FINALIZADO",
    campeonNick: "NICK_PES_02",
  },
];
