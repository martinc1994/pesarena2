"use client";

import React, { useEffect, useState } from "react";
import { SITE_CONFIG, getOrganizerWhatsappLink } from "@/data/pesArenaData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`arena-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="arena-nav-inner">
        <a href="#inicio" className="arena-brand" onClick={closeMobile}>
          <span className="brand-vf">VF</span>
          <span className="brand-pes">PES6</span>
          <span className="brand-two">ARENA II</span>
        </a>

        <nav className={`arena-nav-links ${mobileOpen ? "open" : ""}`} aria-label="Navegación principal">
          <a href="#tabla" onClick={closeMobile}>
            Tabla Top 16
          </a>
          <a href="#como-clasificar" onClick={closeMobile}>
            Cómo Clasificar
          </a>
          <a href="#torneos" onClick={closeMobile}>
            Microtorneos
          </a>
          <a href="#la-copa" onClick={closeMobile}>
            La Copa
          </a>
          <a href="#sede" onClick={closeMobile}>
            Sede Garín
          </a>
        </nav>

        <div className="arena-nav-actions">
          <a
            href={SITE_CONFIG.kickStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-kick-link"
          >
            <span className="kick-dot-sm" /> KICK
          </a>
          <a
            href={getOrganizerWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-register-btn"
          >
            ANOTARME
          </a>

          <button
            type="button"
            className="nav-burger-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
