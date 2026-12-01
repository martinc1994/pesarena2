import React from "react";
import { SITE_CONFIG, getOrganizerWhatsappLink } from "@/data/pesArenaData";

export default function Footer() {
  return (
    <footer className="arena-footer">
      <div className="container-arena footer-inner">
        <div className="footer-brand-row">
          <span className="brand-vf">VF</span>
          <span className="brand-pes">PES6</span>
          <span className="brand-two">ARENA II</span>
        </div>

        <p className="footer-sub">
          El circuito competitivo de PES 6 más grande de la historia · Rumbo a{" "}
          {SITE_CONFIG.grandFinalDateLabel} en el {SITE_CONFIG.venue.name}
        </p>

        <div className="footer-links-row">
          <a href="#inicio">Inicio</a>
          <a href="#tabla">Tabla Top 16</a>
          <a href="#como-clasificar">Sistema de Puntos</a>
          <a href="#torneos">Microtorneos</a>
          <a href="#la-copa">La Copa</a>
          <a href="#sede">Microestadio Garín</a>
          <a
            href={SITE_CONFIG.kickStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kick Oficial ↗
          </a>
          <a
            href={getOrganizerWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Inscripciones WhatsApp ↗
          </a>
        </div>

        <div className="footer-bottom-bar">
          <span className="footer-copy">
            © 2026–2027 ValenFulvo · PES Arena 2. Todos los derechos reservados.
          </span>

          <a
            href={SITE_CONFIG.developerCredit.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-dev-credit"
          >
            Desarrollado por <strong>{SITE_CONFIG.developerCredit.name}</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
