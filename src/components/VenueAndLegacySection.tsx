import React from "react";
import { SITE_CONFIG } from "@/data/pesArenaData";

export default function VenueAndLegacySection() {
  const { venue, defendingChampion } = SITE_CONFIG;

  return (
    <>
      {/* SECCIÓN SEDE OFICIAL: MICROESTADIO DE GARÍN */}
      <section className="section-venue" id="sede">
        <div className="container-arena">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-label">LA CATEDRAL DEL TORNEO FINAL · {SITE_CONFIG.grandFinalDateLabel}</span>
            <span className="eyebrow-line" />
          </div>

          <div className="venue-split-grid">
            <div className="venue-info-col">
              <h2 className="arena-section-title">
                EL DESTINO DE LOS 16:
                <br />
                <em>MICROESTADIO DE GARÍN</em>
              </h2>
              <p className="venue-lead">
                Después de un año entero de batallas en cada microtorneo, solo los{" "}
                <strong>16 mejores del ranking</strong> pisarán el escenario principal del{" "}
                <strong>{venue.name}</strong> en {SITE_CONFIG.grandFinalDateLabel} para competir
                frente a tribunas llenas por <strong>{SITE_CONFIG.grandFinalPrizeFormatted}</strong>.
              </p>

              <ul className="venue-feature-list">
                <li>
                  <span className="vf-icon">📍</span>
                  <div>
                    <strong>Ubicación Oficial</strong>
                    <p>{venue.address}</p>
                    <a
                      href={venue.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="venue-maps-link"
                    >
                      Abrir ubicación en Google Maps ↗
                    </a>
                  </div>
                </li>
                <li>
                  <span className="vf-icon">📺</span>
                  <div>
                    <strong>Pantallas Gigantes, Shows y Stands</strong>
                    <p>
                      Escenario profesional, relatos en vivo de {SITE_CONFIG.organizer} y su equipo,
                      zona gamer libre, música en vivo y transmisión estelar por Kick.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="vf-icon">❤️</span>
                  <div>
                    <strong>Espíritu Solidario</strong>
                    <p>Entrada general al evento final con {venue.charityAdmission}.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="venue-gallery-col">
              <div className="venue-main-photo">
                <img
                  src={venue.images[1].src}
                  alt={venue.images[1].caption}
                />
                <div className="venue-photo-badge">
                  <span>GRAN FINAL · {SITE_CONFIG.grandFinalDateLabel}</span>
                </div>
              </div>

              <div className="venue-sub-photos">
                <div className="venue-sub-card">
                  <img src={venue.images[0].src} alt={venue.images[0].caption} />
                  <span>Vista Exterior</span>
                </div>
                <div className="venue-sub-card">
                  <img src={venue.images[2].src} alt={venue.images[2].caption} />
                  <span>Complejo Garín</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN ANTECEDENTE EDICIÓN I (SIN FOTOS DE JUGADORES) */}
      <section className="section-legacy" id="legado">
        <div className="container-arena">
          <div className="legacy-banner-card">
            <div className="legacy-photo-col">
              <div
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  border: "3px solid #256BE6",
                  background: "radial-gradient(circle, #FFFFFF 0%, #DFE7F6 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "4.2rem",
                  boxShadow: "0 14px 32px rgba(30, 37, 94, 0.16)",
                }}
                aria-hidden="true"
              >
                🏆
              </div>
              <span className="legacy-crown-badge">👑 CAMPEÓN EDICIÓN I</span>
            </div>

            <div className="legacy-copy-col">
              <span className="legacy-eyebrow">
                HISTORIA VIVA · {defendingChampion.date.toUpperCase()}
              </span>
              <h2 className="legacy-title">
                EL PRIMER REY: <span>{defendingChampion.nick}</span>
              </h2>
              <div className="legacy-tags">
                <span className="l-tag">⚽ {defendingChampion.team}</span>
                <span className="l-tag">📍 {defendingChampion.city}</span>
                <span className="l-tag gold">🏆 Chapa #1 en la Copa PES Arena</span>
              </div>
              <p className="legacy-quote">&ldquo;{defendingChampion.quote}&rdquo;</p>
              <p className="legacy-challenge">
                En <strong>PES Arena 2</strong> el trono vuelve a ponerse en juego. ¿Podrá{" "}
                <strong>{defendingChampion.nick}</strong> defender la corona o habrá un nuevo
                campeón del millón?
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
