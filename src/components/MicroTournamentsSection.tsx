import React from "react";
import {
  type MicroTournament,
  SITE_CONFIG,
  getOrganizerWhatsappLink,
} from "@/data/pesArenaData";

interface MicroTournamentsSectionProps {
  tournaments: MicroTournament[];
}

export default function MicroTournamentsSection({
  tournaments,
}: MicroTournamentsSectionProps) {
  return (
    <section className="section-microtorneos" id="torneos">
      <div className="container-arena">
        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-label">CIRCUITO ANUAL · ONLINE Y PRESENCIAL</span>
          <span className="eyebrow-line" />
        </div>

        <h2 className="arena-section-title centered">
          FECHAS Y <em>MICROTORNEOS</em>
        </h2>
        <p className="arena-section-sub centered">
          Durante todo el año se disputan torneos semanales online y paradas presenciales. En{" "}
          <strong>cada microtorneo el campeón gana {SITE_CONFIG.microTournamentPrizeFormatted}</strong>{" "}
          en efectivo y todos los participantes suman puntos vitales para la Tabla General.
        </p>

        <div className="tournaments-grid">
          {tournaments.map((t) => {
            const isOpen = t.estado === "INSCRIPCIONES_ABIERTAS";
            const isFinished = t.estado === "FINALIZADO";
            const progressPct = Math.min(100, Math.round((t.inscriptos / t.cuposMax) * 100));

            return (
              <article
                key={t.id}
                className={`tournament-card ${
                  isOpen ? "card-open" : isFinished ? "card-finished" : "card-upcoming"
                }`}
              >
                <div className="t-card-top">
                  <span
                    className={`modality-pill ${
                      t.modalidad === "ONLINE" ? "mod-online" : "mod-presencial"
                    }`}
                  >
                    {t.modalidad === "ONLINE" ? "🌐 ONLINE" : "🏟️ PRESENCIAL"}
                  </span>

                  <span
                    className={`status-pill ${
                      isOpen ? "st-open" : isFinished ? "st-finished" : "st-soon"
                    }`}
                  >
                    {isOpen
                      ? "🟢 INSCRIPCIONES ABIERTAS"
                      : isFinished
                      ? "✓ FINALIZADO"
                      : "⏳ PRÓXIMAMENTE"}
                  </span>
                </div>

                <h3 className="t-card-title">{t.titulo}</h3>

                <div className="t-prize-highlight">
                  <span className="t-prize-label">PREMIO AL CAMPEÓN + 10 PTS</span>
                  <span className="t-prize-amount">
                    ${t.premioCampeonArs.toLocaleString("es-AR")} ARS
                  </span>
                </div>

                <ul className="t-details-list">
                  <li>
                    <span>📅 Fecha:</span>
                    <strong>
                      {t.fecha} · {t.hora}
                    </strong>
                  </li>
                  <li>
                    <span>📍 Modalidad / Sede:</span>
                    <strong>{t.sede}</strong>
                  </li>
                  {isFinished && t.campeonNick ? (
                    <li className="winner-row">
                      <span>👑 Campeón (+10 pts):</span>
                      <strong className="gold-text">{t.campeonNick}</strong>
                    </li>
                  ) : (
                    <li>
                      <span>👥 Cupos ocupados:</span>
                      <strong>
                        {t.inscriptos} / {t.cuposMax} jugadores ({progressPct}%)
                      </strong>
                    </li>
                  )}
                </ul>

                {!isFinished && (
                  <div className="slots-progress-bar" aria-hidden="true">
                    <div className="slots-progress-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                )}

                <div className="t-card-footer">
                  {isOpen ? (
                    <a
                      href={getOrganizerWhatsappLink(
                        `¡Hola! Quiero inscribirme al ${t.titulo} (${t.modalidad}) para competir por los $100.000 y sumar puntos al PES Arena 2 🎮⚽`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-t-register"
                    >
                      📲 INSCRIBIRME POR WHATSAPP →
                    </a>
                  ) : isFinished ? (
                    <a href="#tabla" className="btn-t-secondary">
                      VER IMPACTO EN LA TABLA ↑
                    </a>
                  ) : (
                    <a
                      href={getOrganizerWhatsappLink(
                        `¡Hola! Quiero reservar mi lugar o recibir aviso para el ${t.titulo} 🎮`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-t-secondary"
                    >
                      🔔 CONSULTAR CUPOS
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
