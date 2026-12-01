import {
  CUP_PLAQUES,
  HARDCODED_STANDINGS,
  HARDCODED_TOURNAMENTS,
  POINTS_RULES,
  SITE_CONFIG,
  type CupPlaque,
  type MicroTournament,
  type PlayerStanding,
  type PointsRule,
} from "@/data/pesArenaData";

/**
 * Capa de acceso a datos desacoplada para PES Arena 2.
 * Actualmente sirve los datos hardcodeados de `pesArenaData.ts`.
 * Cuando se conecte Supabase, solo hay que reemplazar el retorno de estas funciones
 * por consultas a `supabase.from('leaderboard_standings').select('*')`, etc.
 */
export async function getLeaderboardStandings(): Promise<PlayerStanding[]> {
  return HARDCODED_STANDINGS;
}

export async function getMicroTournaments(): Promise<MicroTournament[]> {
  return HARDCODED_TOURNAMENTS;
}

export async function getPointsRules(): Promise<PointsRule[]> {
  return POINTS_RULES;
}

export async function getCupPlaques(): Promise<CupPlaque[]> {
  return CUP_PLAQUES;
}

export function getSiteConfig() {
  return SITE_CONFIG;
}
