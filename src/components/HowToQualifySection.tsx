"use client";

import React, { useState } from "react";
import {
  type CupPlaque,
  type PointsRule,
  SITE_CONFIG,
  getOrganizerWhatsappLink,
} from "@/data/pesArenaData";

interface HowToQualifySectionProps {
  pointsRules: PointsRule[];
  cupPlaques: CupPlaque[];
}

export default function HowToQualifySection({
  pointsRules,
  cupPlaques,
}: HowToQualifySectionProps) {
  const [dreamNick, setDreamNick] = useState("");
  const topFourRules = pointsRules.slice(0, 4);
  const participationRule = pointsRules[4];

  const previewChampion2027 = dreamNick.trim()
    ? dreamNick.trim().toUpperCase().slice(0, 18)
    : "¿TU NOMBRE?";

  return (
    <section className="section-qualify" id="como-clasificar">
      <div className="container-arena">
        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-label">REGLAMENTO Y METODOLOGÍA DE CLASIFICACIÓN</span>
          <span className="eyebrow-line" />
        </div>

        <h2 className="arena-section-title centered">
          PARA CLASIFICAR AL <em>PES ARENA</em>
          <br />
          TENÉS QUE SUMAR PUNTOS
        </h2>
        <p className="arena-section-sub centered">
          No importa de qué ciudad o país seas: cada semana tenés una nueva oportunidad de ganar{" "}
          <strong>{SITE_CONFIG.microTournamentPrizeFormatted}</strong> y escalar posiciones hacia la
          Gran Final de <strong>{SITE_CONFIG.grandFinalDateLabel}</strong>.
        </p>

        {/* GRILLA DE PUNTOS (4 arriba + 1 centrada abajo, fiel al boceto manuscrito hoja 2) */}
        <div className="points-pyramid-wrapper">
          <div className="points-top-row">
            {topFourRules.map((rule) => (
              <div
                key={rule.id}
                className={`point-tier-card accent-${rule.accentColor}`}
              >
                <div className="pt-card-icon">{rule.icono}</div>
                <h3 className="pt-card-title">{rule.titulo}</h3>
                <div className="pt-card-score">+{rule.puntos} PTS</div>
                {rule.premioExtra && (
                  <div className="pt-card-cash">{rule.premioExtra}</div>
                )}
                <p className="pt-card-sub">{rule.subtitulo}</p>
              </div>
            ))}
          </div>

          {participationRule && (
            <div className="points-bottom-row">
              <div className="point-tier-card participation-card accent-slate">
                <div className="pt-card-icon">{participationRule.icono}</div>
                <div className="pt-participation-copy">
                  <h3 className="pt-card-title">{participationRule.titulo}</h3>
                  <p className="pt-card-sub">
                    ¡Solo por anotarte y disputar el torneo ya sumás en la tabla anual!
                  </p>
                </div>
                <div className="pt-card-score">+{participationRule.puntos} PTS</div>
              </div>
            </div>
          )}
        </div>

        {/* EXPLICACIÓN DEL CAMINO ANUAL */}
        <div className="pathway-explainer-grid">
          <div className="pathway-step">
            <span className="pathway-num">01</span>
            <h3>Torneos Todas las Semanas</h3>
            <p>
              Durante todo el año se realizan <strong>microtorneos online semanales</strong> y
              fechas especiales presenciales abiertas a jugadores de <strong>cualquier país</strong>.
            </p>
          </div>

          <div className="pathway-step">
            <span className="pathway-num">02</span>
            <h3>{SITE_CONFIG.microTournamentPrizeFormatted} por Fecha + Puntos</h3>
            <p>
              El campeón de cada microtorneo se lleva{" "}
              <strong>{SITE_CONFIG.microTournamentPrizeFormatted} en efectivo</strong> y además
              todos los competidores suman puntos según la ronda alcanzada.
            </p>
          </div>

          <div className="pathway-step">
            <span className="pathway-num">03</span>
            <h3>Gran Final · {SITE_CONFIG.grandFinalDateLabel}</h3>
            <p>
              En <strong>{SITE_CONFIG.grandFinalDateLabel}</strong> se disputa el{" "}
              <strong>PES Arena 2</strong> en el Microestadio de Garín con los{" "}
              <strong>16 mejores de la tabla</strong> por un premio estelar de{" "}
              <strong>{SITE_CONFIG.grandFinalPrizeFormatted}</strong>.
            </p>
          </div>
        </div>

        {/* LA COPA PES ARENA + CHAPAS DE CAMPEÓN (Fiel al boceto de la Copa de ValenFulvo) */}
        <div className="copa-showcase-card" id="la-copa">
          <div className="copa-visual-col">
            <div className="copa-halo" aria-hidden="true" />
            <svg
              className="copa-svg"
              viewBox="0 0 320 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Trofeo Oficial La Copa PES Arena con chapas de campeones"
            >
              <defs>
                <linearGradient id="cupGold" x1="80" y1="20" x2="240" y2="230" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF7B8" />
                  <stop offset="35%" stopColor="#FFD700" />
                  <stop offset="75%" stopColor="#C9960C" />
                  <stop offset="100%" stopColor="#8A6200" />
                </linearGradient>
                <linearGradient id="cupSilver" x1="95" y1="30" x2="225" y2="170" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#DCE3F0" />
                  <stop offset="100%" stopColor="#8B96AD" />
                </linearGradient>
                <linearGradient id="woodBase" x1="60" y1="230" x2="260" y2="400" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2B1E1A" />
                  <stop offset="50%" stopColor="#1A1210" />
                  <stop offset="100%" stopColor="#0E0A09" />
                </linearGradient>
              </defs>

              {/* Asas / Orejas laterales de la Copa */}
              <path
                d="M104 78C64 78 58 134 98 152L116 160"
                stroke="url(#cupGold)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M216 78C256 78 262 134 222 152L204 160"
                stroke="url(#cupGold)"
                strokeWidth="9"
                strokeLinecap="round"
              />

              {/* Esfera Superior Clásica (Estilo boceto de ValenFulvo / Libertadores) */}
              <circle
                cx="160"
                cy="98"
                r="62"
                fill="url(#cupGold)"
                stroke="#FFF5B5"
                strokeWidth="2.5"
              />
              {/* Costuras sutiles de balón y reflejo */}
              <ellipse cx="160" cy="98" rx="58" ry="20" stroke="#8A6200" strokeOpacity="0.35" strokeWidth="1.5" />
              <path
                d="M122 64C136 50 158 46 178 52"
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <text
                x="160"
                y="103"
                textAnchor="middle"
                fill="#4A3200"
                fontFamily="Bebas Neue, sans-serif"
                fontSize="22"
                letterSpacing="3"
              >
                PES ARENA
              </text>

              {/* Cuello / Columna del trofeo */}
              <path d="M132 156H188L198 222H122L132 156Z" fill="url(#cupSilver)" />
              <rect x="112" y="220" width="96" height="14" rx="4" fill="url(#cupGold)" />

              {/* Pedestal escalonado con grilla de chapas de campeón */}
              <rect
                x="76"
                y="234"
                width="168"
                height="146"
                rx="8"
                fill="url(#woodBase)"
                stroke="#FFD700"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              <rect x="64" y="378" width="192" height="18" rx="5" fill="url(#cupGold)" />

              {/* Fila 1 de Chapas en el trofeo: 2026 CUBILLA (Dorada) y 2027 TU NOMBRE */}
              <g>
                {/* Chapa 2026: CUBILLA */}
                <rect x="88" y="248" width="68" height="34" rx="3" fill="url(#cupGold)" />
                <text x="122" y="261" textAnchor="middle" fill="#1A1200" fontSize="7.5" fontWeight="800">
                  2026 · CAMPEÓN
                </text>
                <text
                  x="122"
                  y="275"
                  textAnchor="middle"
                  fill="#000000"
                  fontFamily="Bebas Neue, sans-serif"
                  fontSize="13"
                  letterSpacing="1"
                >
                  CUBILLA
                </text>

                {/* Chapa 2027: Interactiva */}
                <rect
                  x="164"
                  y="248"
                  width="68"
                  height="34"
                  rx="3"
                  fill={dreamNick.trim() ? "url(#cupGold)" : "#2A2438"}
                  stroke="#5AF2B8"
                  strokeWidth="1.5"
                />
                <text
                  x="198"
                  y="261"
                  textAnchor="middle"
                  fill={dreamNick.trim() ? "#1A1200" : "#5AF2B8"}
                  fontSize="7.5"
                  fontWeight="800"
                >
                  2027 · EDICIÓN II
                </text>
                <text
                  x="198"
                  y="275"
                  textAnchor="middle"
                  fill={dreamNick.trim() ? "#000000" : "#FFFFFF"}
                  fontFamily="Bebas Neue, sans-serif"
                  fontSize="11"
                  letterSpacing="0.6"
                >
                  {previewChampion2027.slice(0, 11)}
                </text>
              </g>

              {/* Filas inferiores de chapas futuras vacías (como la cuadrícula del dibujo) */}
              {[292, 334].map((yPos, rIdx) => (
                <g key={yPos}>
                  {[88, 138, 188].map((xPos, cIdx) => (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={xPos}
                      y={yPos}
                      width="44"
                      height="30"
                      rx="2.5"
                      fill="#231D28"
                      stroke="#FFFFFF"
                      strokeOpacity="0.16"
                      strokeWidth="1"
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>

          <div className="copa-info-col">
            <span className="copa-tag">🏆 EL TROFEO SAGRADO DE LA COMUNIDAD</span>
            <h3 className="copa-heading">LA COPA PES ARENA</h3>
            <blockquote className="copa-quote">
              &ldquo;Esta es la Copa PES Arena. Una vez por año tiene una nueva chapa de campeón.
              <br />
              <strong>¿Te gustaría que tenga tu nombre?</strong>
              <br />
              Solo los que salen campeones del PES Arena tienen ese privilegio.&rdquo;
            </blockquote>

            {/* Simulador interactivo de grabado en la chapa 2027 */}
            <div className="plaque-simulator-box">
              <label htmlFor="dream-nick-input" className="simulator-label">
                ✨ Probá cómo se vería tu nick grabado en la chapa de {SITE_CONFIG.grandFinalDateLabel}:
              </label>
              <input
                id="dream-nick-input"
                type="text"
                maxLength={18}
                value={dreamNick}
                onChange={(e) => setDreamNick(e.target.value)}
                placeholder="Escribí tu nombre o nick acá..."
                className="simulator-input"
              />
            </div>

            {/* Muro de Chapas Históricas y Futuras */}
            <div className="plaques-grid">
              {cupPlaques.slice(0, 4).map((plaque) => {
                const isEngraved = plaque.status === "ENGRAVED";
                const isNext = plaque.status === "NEXT_EDITION";

                return (
                  <div
                    key={plaque.year}
                    className={`plaque-metal-item ${
                      isEngraved
                        ? "plaque-gold-engraved"
                        : isNext
                        ? "plaque-next-2027"
                        : "plaque-future"
                    }`}
                  >
                    <span className="plaque-screw tl" />
                    <span className="plaque-screw tr" />
                    <span className="plaque-screw bl" />
                    <span className="plaque-screw br" />
                    <span className="plaque-year">
                      {plaque.year} · {plaque.edition}
                    </span>
                    <strong className="plaque-champ">
                      {isEngraved
                        ? `👑 ${plaque.champion}`
                        : isNext
                        ? previewChampion2027
                        : "VACANTE"}
                    </strong>
                    <span className="plaque-sub">
                      {isEngraved
                        ? `${plaque.team} · ${plaque.city}`
                        : isNext
                        ? `Gran Final ${SITE_CONFIG.grandFinalDateLabel} · ${SITE_CONFIG.grandFinalPrizeFormatted}`
                        : "Reservado para la gloria"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTÓN FINAL WHATSAPP DEL ORGANIZADOR (Fiel al cierre de la hoja 2 manuscrita) */}
        <div className="whatsapp-organizer-cta-wrap">
          <a
            href={getOrganizerWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-organizer"
          >
            <span className="wa-icon-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.72 1.46h.01c6.55 0 11.89-5.34 11.9-11.9a11.82 11.82 0 0 0-3.44-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
              </svg>
            </span>
            <span className="wa-btn-copy">
              <span className="wa-btn-title">QUIERO ANOTARME AL PRÓXIMO TORNEO</span>
              <span className="wa-btn-sub">WhatsApp del Organizador · Inscripción Directa</span>
            </span>
            <span className="wa-btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
