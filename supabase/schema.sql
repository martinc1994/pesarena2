-- ============================================================================
-- PES ARENA 2 · ESQUEMA BASE PARA SUPABASE (PostgreSQL)
-- Camino a Noviembre 2027 · Ranking Anual Top 16 + Microtorneos
-- ============================================================================

-- 1. Tabla de Jugadores registrados en el circuito anual
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  nickname text not null unique,
  full_name text,
  favorite_team text default 'Selección Libre',
  city text,
  country text default 'Argentina',
  avatar_url text,
  is_defending_champion boolean default false,
  created_at timestamptz default now()
);

-- 2. Tabla de Microtorneos (Online semanales y Presenciales especiales)
create table if not exists public.micro_tournaments (
  id uuid primary key default gen_random_uuid(),
  edition_number int not null,
  title text not null,
  modality text not null check (modality in ('ONLINE', 'PRESENCIAL')),
  prize_ars int not null default 100000,
  event_date date not null,
  location text default 'Servidor Online Sudamérica',
  status text not null default 'UPCOMING' check (status in ('OPEN', 'IN_PROGRESS', 'FINISHED', 'UPCOMING')),
  max_slots int default 32,
  winner_player_id uuid references public.players(id),
  stream_url text default 'https://kick.com/valenfulvo',
  created_at timestamptz default now()
);

-- 3. Resultados por jugador en cada Microtorneo
-- Escala oficial:
-- CAMPEON = 10 pts | SUBCAMPEON = 7 pts | TERCER_PUESTO = 5 pts | CUARTOS = 3 pts | PARTICIPACION = 1 pt
create table if not exists public.tournament_results (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.micro_tournaments(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete cascade,
  stage_reached text not null check (
    stage_reached in ('CAMPEON', 'SUBCAMPEON', 'TERCER_PUESTO', 'CUARTOS', 'PARTICIPACION')
  ),
  points_awarded int not null check (points_awarded in (10, 7, 5, 3, 1)),
  prize_won_ars int not null default 0,
  created_at timestamptz default now(),
  unique (tournament_id, player_id)
);

-- 4. Chapas históricas de La Copa PES Arena
create table if not exists public.cup_plaques (
  id serial primary key,
  year int not null unique,
  edition_label text not null,
  champion_nick text,
  champion_team text,
  prize_label text,
  is_claimed boolean default false
);

-- 5. Vista automática de Tabla General (Top 16 clasifican al PES Arena 2)
create or replace view public.leaderboard_standings as
select
  row_number() over (
    order by coalesce(sum(tr.points_awarded), 0) desc,
             count(tr.id) filter (where tr.stage_reached = 'CAMPEON') desc,
             count(tr.id) desc,
             p.nickname asc
  ) as puesto,
  p.id as player_id,
  p.nickname as nombre,
  p.favorite_team,
  p.city,
  p.country,
  p.avatar_url,
  p.is_defending_champion,
  count(tr.id)::int as torneos_jugados,
  count(tr.id) filter (where tr.stage_reached = 'CAMPEON')::int as titulos,
  count(tr.id) filter (where tr.stage_reached in ('CAMPEON', 'SUBCAMPEON', 'TERCER_PUESTO'))::int as podios,
  coalesce(sum(tr.points_awarded), 0)::int as pts,
  coalesce(sum(tr.prize_won_ars), 0)::int as premios_acumulados_ars
from public.players p
left join public.tournament_results tr on tr.player_id = p.id
group by p.id;

-- 6. Row Level Security (Lectura pública para el frontend)
alter table public.players enable row level security;
alter table public.micro_tournaments enable row level security;
alter table public.tournament_results enable row level security;
alter table public.cup_plaques enable row level security;

create policy "Public read players" on public.players for select using (true);
create policy "Public read tournaments" on public.micro_tournaments for select using (true);
create policy "Public read results" on public.tournament_results for select using (true);
create policy "Public read plaques" on public.cup_plaques for select using (true);
