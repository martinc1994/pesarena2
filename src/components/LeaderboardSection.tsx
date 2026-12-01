"use client";

import React, { useMemo, useState } from "react";
import { type PlayerStanding, SITE_CONFIG } from "@/data/pesArenaData";

interface LeaderboardSectionProps {
  standings: PlayerStanding[];
}

export default function LeaderboardSection({ standings }: LeaderboardSectionProps) {
  const [filter, setFilter] = useState<"ALL" | "TOP16" | "CHASING">("ALL");
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerStanding | null>(null);

  const filteredStandings = useMemo(() => {
    return standings.filter((player) => {
      const matchesFilter =
        filter === "ALL"
          ? true
          : filter === "TOP16"
          ? player.puesto <= SITE_CONFIG.qualifiedSlots
          : player.puesto > SITE_CONFIG.qualifiedSlots;

      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        player.nombre.toLowerCase().includes(q) ||
        player.equipo.toLowerCase().includes(q) ||
        player.ciudad.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [standings, filter, search]);

  return (
    <section className="section-leaderboard" id="tabla">
      <div className="container-arena">
        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-label">RANKING OFICIAL ANUAL · TEMPORADA 2027</span>
          <span className="eyebrow-line" />
        </div>

        <h2 className="arena-section-title centered">
          TABLA DE <em>CLASIFICACIÓN</em>
        </h2>
        <p className="arena-section-sub centered">
          Todos suman puntos en cada microtorneo semanal online o presencial. Al llegar a{" "}
          <strong>{SITE_CONFIG.grandFinalDateLabel}</strong>, únicamente los{" "}
          <strong>16 primeros puestos</strong> ingresan al cuadro final por{" "}
          <strong>{SITE_CONFIG.grandFinalPrizeFormatted}</strong> en el Microestadio de Garín.
        </p>

        {/* Barra de búsqueda y filtros */}
        <div className="leaderboard-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filtrar tabla">
            <button
              type="button"
              className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
              onClick={() => setFilter("ALL")}
            >
              Todos ({standings.length})
            </button>
            <button
              type="button"
              className={`filter-tab gold ${filter === "TOP16" ? "active" : ""}`}
              onClick={() => setFilter("TOP16")}
            >
              🟢 Top 16 Clasificados
            </button>
            <button
              type="button"
              className={`filter-tab ${filter === "CHASING" ? "active" : ""}`}
              onClick={() => setFilter("CHASING")}
            >
              🔥 En Persecución (#17+)
            </button>
          </div>

          <div className="search-box-wrap">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar jugador, club o ciudad..."
              className="leaderboard-search-input"
              aria-label="Buscar jugador en la tabla"
            />
          </div>
        </div>

        {/* Aviso sutil de modo Demo Hardcodeado listo para Supabase */}
        <div className="season-status-banner">
          <div className="status-left">
            <span className="status-live-indicator" />
            <span>
              <strong>CIRCUITO EN CURSO:</strong> Hacé clic en cualquier jugador para ver su
              historial de puntos y premios ganados.
            </span>
          </div>
          <span className="cutoff-legend">
            <span className="legend-dot qualified" /> Puestos 1° al 16° clasifican a Garín
          </span>
        </div>

        {/* TABLA PRINCIPAL (Fiel al diseño de columnas: Puesto | Nombre | Torneos Jugados | Pts) */}
        <div className="leaderboard-card">
          <div className="leaderboard-table-scroll">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th className="col-puesto">PUESTO</th>
                  <th className="col-nombre">NOMBRE</th>
                  <th className="col-pj">TORNEOS JUGADOS</th>
                  <th className="col-pts">PTS</th>
                </tr>
              </thead>
              <tbody>
                {filteredStandings.map((player, idx) => {
                  const isQualified = player.puesto <= SITE_CONFIG.qualifiedSlots;
                  const prevPlayer = idx > 0 ? filteredStandings[idx - 1] : null;
                  const showCutoffDivider =
                    filter === "ALL" &&
                    !search.trim() &&
                    prevPlayer &&
                    prevPlayer.puesto <= SITE_CONFIG.qualifiedSlots &&
                    player.puesto > SITE_CONFIG.qualifiedSlots;

                  return (
                    <React.Fragment key={player.id}>
                      {showCutoffDivider && (
                        <tr className="cutoff-divider-row">
                          <td colSpan={4}>
                            <div className="cutoff-banner">
                              <span className="cutoff-line" />
                              <span className="cutoff-badge">
                                ⚡ LÍNEA DE CORTE · SOLO LOS TOP 16 CLASIFICAN AL PES ARENA 2 ⚡
                              </span>
                              <span className="cutoff-line" />
                            </div>
                          </td>
                        </tr>
                      )}

                      <tr
                        onClick={() => setSelectedPlayer(player)}
                        className={`standing-row ${
                          isQualified ? "row-qualified" : "row-chasing"
                        } ${player.puesto <= 3 ? `row-podium-${player.puesto}` : ""}`}
                      >
                        {/* COLUMNA 1: PUESTO */}
                        <td className="col-puesto">
                          <div className="rank-badge-wrap">
                            <span
                              className={`rank-pill ${
                                player.puesto === 1
                                  ? "rank-1"
                                  : player.puesto === 2
                                  ? "rank-2"
                                  : player.puesto === 3
                                  ? "rank-3"
                                  : isQualified
                                  ? "rank-top16"
                                  : "rank-out"
                              }`}
                            >
                              {player.puesto}
                            </span>
                          </div>
                        </td>

                        {/* COLUMNA 2: NOMBRE (100% genérico, sin fotos) */}
                        <td className="col-nombre">
                          <div className="player-cell">
                            <div className="player-avatar-ring" aria-hidden="true">
                              <span className="player-avatar-fallback">🎮</span>
                            </div>

                            <div className="player-meta">
                              <div className="player-name-line">
                                <span className="player-nick">{player.nombre}</span>
                                {player.titulos > 0 && (
                                  <span className="micro-titles-tag">
                                    🏆 ×{player.titulos}
                                  </span>
                                )}
                              </div>
                              <div className="player-sub-line">
                                <span className="player-club">⚽ {player.equipo}</span>
                                <span className="dot-sep">·</span>
                                <span className="player-city">📍 {player.ciudad}</span>
                                <span className="dot-sep hide-sm">·</span>
                                <span className="player-last-res hide-sm">
                                  {player.ultimoResultado}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* COLUMNA 3: TORNEOS JUGADOS */}
                        <td className="col-pj">
                          <div className="pj-cell">
                            <span className="pj-number">{player.torneosJugados}</span>
                            <span className="pj-label">fechas</span>
                          </div>
                        </td>

                        {/* COLUMNA 4: PTS */}
                        <td className="col-pts">
                          <div className="pts-cell">
                            <span className="pts-value">{player.pts}</span>
                            <span className="pts-unit">PTS</span>
                          </div>
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}

                {filteredStandings.length === 0 && (
                  <tr>
                    <td colSpan={4} className="empty-standings-msg">
                      No se encontraron jugadores para &ldquo;{search}&rdquo;. ¡Anotate al próximo
                      torneo y aparecés en la tabla!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* BOTÓN DESTACADO DEBAJO DE LA TABLA (Fiel al boceto hoja 1 de ValenFulvo) */}
        <div className="want-to-participate-box">
          <a href="#como-clasificar" className="btn-quiero-participar">
            <span className="qp-main">QUIERO PARTICIPAR</span>
            <span className="qp-sub">(Cómo clasificar al PES Arena 2)</span>
          </a>
        </div>
      </div>

      {/* MODAL DETALLE DE JUGADOR */}
      {selectedPlayer && (
        <div
          className="player-modal-backdrop"
          onClick={() => setSelectedPlayer(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="player-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedPlayer(null)}
              aria-label="Cerrar detalle"
            >
              ✕
            </button>

            <div className="modal-player-header">
              <div className="modal-avatar-box" aria-hidden="true">
                <div className="modal-avatar-placeholder">🎮</div>
              </div>

              <div className="modal-title-info">
                <div className="modal-rank-chip">
                  {selectedPlayer.puesto <= SITE_CONFIG.qualifiedSlots
                    ? `🟢 PUESTO #${selectedPlayer.puesto} · EN ZONA DE CLASIFICACIÓN`
                    : `🔥 PUESTO #${selectedPlayer.puesto} · A ${
                        standings[SITE_CONFIG.qualifiedSlots - 1].pts - selectedPlayer.pts + 1
                      } PTS DEL TOP 16`}
                </div>
                <h3>{selectedPlayer.nombre}</h3>
                <p>
                  ⚽ {selectedPlayer.equipo} · 📍 {selectedPlayer.ciudad} ({selectedPlayer.pais})
                </p>
              </div>
            </div>

            <div className="modal-stats-grid">
              <div className="m-stat">
                <span className="m-val gold">{selectedPlayer.pts}</span>
                <span className="m-lbl">Puntos Totales</span>
              </div>
              <div className="m-stat">
                <span className="m-val">{selectedPlayer.torneosJugados}</span>
                <span className="m-lbl">Torneos Jugados</span>
              </div>
              <div className="m-stat">
                <span className="m-val">{selectedPlayer.titulos}</span>
                <span className="m-lbl">Microtorneos Ganados</span>
              </div>
              <div className="m-stat">
                <span className="m-val neon">
                  ${selectedPlayer.premiosAcumuladosArs.toLocaleString("es-AR")}
                </span>
                <span className="m-lbl">Premios Ganados</span>
              </div>
            </div>

            <div className="modal-history-block">
              <h4>ÚLTIMAS PARTICIPACIONES REGISTRADAS</h4>
              {selectedPlayer.historial.length > 0 ? (
                <ul className="modal-history-list">
                  {selectedPlayer.historial.map((h, i) => (
                    <li key={i} className="modal-history-item">
                      <div>
                        <strong>{h.tournamentTitle}</strong>
                        <span className="h-meta">
                          {h.modality} · {h.date}
                        </span>
                      </div>
                      <div className="h-right">
                        <span className="h-pts">+{h.points} PTS</span>
                        {h.prizeArs && (
                          <span className="h-prize">
                            +${h.prizeArs.toLocaleString("es-AR")}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="modal-history-note">
                  Suma {selectedPlayer.pts} puntos en {selectedPlayer.torneosJugados} fechas
                  disputadas del circuito anual ({selectedPlayer.ultimoResultado}).
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
