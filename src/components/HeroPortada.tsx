"use client";

import React, { useEffect, useRef, useState } from "react";
import { SITE_CONFIG, getOrganizerWhatsappLink } from "@/data/pesArenaData";

type PadButtonId =
  | "up"
  | "right"
  | "down"
  | "left"
  | "triangle"
  | "circle"
  | "cross"
  | "square"
  | "l1"
  | "r1";

interface ClickReaction {
  buttons: PadButtonId[];
  stickOffset: { lx: number; ly: number; rx: number; ry: number };
  accent: string;
}

const BUTTON_REACTIONS: Record<PadButtonId, ClickReaction> = {
  up: { buttons: ["up"], stickOffset: { lx: 0, ly: -9, rx: 0, ry: -4 }, accent: "#ffd700" },
  down: { buttons: ["down"], stickOffset: { lx: 0, ly: 9, rx: 0, ry: 4 }, accent: "#ffd700" },
  left: { buttons: ["left"], stickOffset: { lx: -9, ly: 0, rx: -4, ry: 0 }, accent: "#ffd700" },
  right: { buttons: ["right"], stickOffset: { lx: 9, ly: 0, rx: 4, ry: 0 }, accent: "#ffd700" },
  triangle: { buttons: ["triangle"], stickOffset: { lx: 6, ly: -6, rx: 3, ry: -3 }, accent: "#ffd700" },
  circle: { buttons: ["circle"], stickOffset: { lx: 7, ly: 4, rx: 5, ry: -2 }, accent: "#38bdf8" },
  cross: { buttons: ["cross"], stickOffset: { lx: 4, ly: 5, rx: 0, ry: 4 }, accent: "#5af2b8" },
  square: { buttons: ["square"], stickOffset: { lx: 9, ly: -4, rx: -5, ry: 3 }, accent: "#ff2a5f" },
  l1: { buttons: ["l1", "triangle"], stickOffset: { lx: 5, ly: -7, rx: 0, ry: -4 }, accent: "#5af2b8" },
  r1: { buttons: ["r1", "square"], stickOffset: { lx: 10, ly: -3, rx: 6, ry: -2 }, accent: "#ff2a5f" },
};

const SHELL_CLICK_PRESETS: PadButtonId[] = ["square", "triangle", "circle", "cross", "r1"];

export default function HeroPortada() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pressTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeReaction, setActiveReaction] = useState<ClickReaction | null>(null);
  const [clickSeed, setClickSeed] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    return () => {
      if (pressTimeoutRef.current) clearTimeout(pressTimeoutRef.current);
    };
  }, []);

  // Partículas luminosas y líneas sutiles de estadio en Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.max(window.innerHeight, 760));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.max(window.innerHeight, 760);
    };
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 44 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.8,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.55 - 0.15,
      alpha: Math.random() * 0.35 + 0.12,
      hue: Math.random() > 0.45 ? "37, 107, 230" : "16, 191, 165",
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Círculo central táctico sobre superficie platino
      ctx.save();
      ctx.strokeStyle = "rgba(30, 37, 94, 0.075)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.46, Math.min(width, 640) * 0.38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(37, 107, 230, 0.07)";
      ctx.beginPath();
      ctx.moveTo(0, height * 0.46);
      ctx.lineTo(width, height * 0.46);
      ctx.stroke();
      ctx.restore();

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 12).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const triggerButtonClick = (btn: PadButtonId, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (pressTimeoutRef.current) clearTimeout(pressTimeoutRef.current);

    setActiveReaction(BUTTON_REACTIONS[btn]);
    setClickSeed((prev) => prev + 1);

    pressTimeoutRef.current = setTimeout(() => {
      setActiveReaction(null);
    }, 440);
  };

  const handleJoystickBodyClick = () => {
    const nextBtn = SHELL_CLICK_PRESETS[clickSeed % SHELL_CLICK_PRESETS.length];
    triggerButtonClick(nextBtn);
  };

  const isActive = (btn: PadButtonId) =>
    Boolean(activeReaction && activeReaction.buttons.includes(btn));

  const currentStick = activeReaction?.stickOffset ?? { lx: 0, ly: 0, rx: 0, ry: 0 };
  const currentAccent = activeReaction?.accent ?? "#10BFA5";
  const isPressed = Boolean(activeReaction);

  return (
    <section className="hero-portada" id="inicio">
      {/* Fondo estadio real + reflectores + partículas */}
      <div className="hero-stadium-bg" aria-hidden="true" />
      <div className="hero-floodlights" aria-hidden="true">
        <span className="beam beam-left" />
        <span className="beam beam-right" />
        <span className="beam beam-center" />
      </div>
      <canvas ref={canvasRef} className="hero-particles-canvas" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-container">
        {/* Eyebrow superior + Kick En Vivo */}
        <div className="hero-top-pills">
          <div className="eyebrow-badge">
            <span className="live-dot" />
            <span>RUMBO A {SITE_CONFIG.grandFinalDateLabel} · MICROESTADIO DE GARÍN</span>
          </div>

          <a
            href={SITE_CONFIG.kickStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="kick-pill"
          >
            <span className="kick-dot" />
            <span className="kick-brand">KICK</span>
            <span className="kick-sep">·</span>
            <span>VALENFULVO</span>
            <span className="kick-arrow">↗</span>
          </a>
        </div>

        {/* ESCENARIO CENTRAL ANIMADO: LOGO PES 6 ARENA II + JOYSTICK */}
        <div
          ref={stageRef}
          className="emblem-joystick-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={`hero-3d-rig ${isPressed ? "burst-active" : ""}`}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              ["--combo-accent" as string]: currentAccent,
            }}
          >
            {/* Halo energético detrás del emblema y joystick */}
            <div className="energy-orbit orbit-outer" aria-hidden="true" />
            <div className="energy-orbit orbit-inner" aria-hidden="true" />

            {/* EMBLEMA LAURELES + LETRAS ESTILO PES 6 + ARENA II */}
            <div className="pes6-crest-block">
              <div className="laurel-crest-row">
                {/* Rama de laurel izquierda (inspirada en el boceto de ValenFulvo) */}
                <svg className="laurel-svg left" viewBox="0 0 64 120" fill="none" aria-hidden="true">
                  <path
                    d="M52 112C28 95 16 68 20 34C22 20 30 10 38 4"
                    stroke="url(#goldGradL)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path d="M22 86C11 82 8 71 16 66C23 72 24 80 22 86Z" fill="url(#goldGradL)" />
                  <path d="M18 66C7 60 6 48 15 45C21 52 21 60 18 66Z" fill="url(#goldGradL)" />
                  <path d="M20 46C11 38 12 26 22 25C26 32 24 40 20 46Z" fill="url(#goldGradL)" />
                  <path d="M27 27C21 18 25 9 34 10C35 17 32 23 27 27Z" fill="url(#goldGradL)" />
                  <path d="M32 94C38 85 37 74 28 71C24 78 26 88 32 94Z" fill="url(#goldGradL)" opacity="0.85" />
                  <path d="M26 73C34 65 34 55 25 51C21 58 22 67 26 73Z" fill="url(#goldGradL)" opacity="0.85" />
                  <defs>
                    <linearGradient id="goldGradL" x1="0" y1="0" x2="64" y2="120" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#256BE6" />
                      <stop offset="0.5" stopColor="#1E255E" />
                      <stop offset="1" stopColor="#10BFA5" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="pes6-logo-lockup">
                  <span className="lockup-organizer">VALENFULVO PRESENTA</span>
                  <div className="pes6-wordmark-row">
                    <span className="pes-metallic-letters" data-text="PES">
                      PES
                    </span>
                    <span className="pes-six-shield">
                      <span className="pes-six-number">6</span>
                    </span>
                  </div>
                  <div className="arena-two-banner">
                    <span className="arena-word">ARENA</span>
                    <span className="arena-roman">II</span>
                  </div>
                </div>

                {/* Rama de laurel derecha */}
                <svg className="laurel-svg right" viewBox="0 0 64 120" fill="none" aria-hidden="true">
                  <path
                    d="M12 112C36 95 48 68 44 34C42 20 34 10 26 4"
                    stroke="url(#goldGradR)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path d="M42 86C53 82 56 71 48 66C41 72 40 80 42 86Z" fill="url(#goldGradR)" />
                  <path d="M46 66C57 60 58 48 49 45C43 52 43 60 46 66Z" fill="url(#goldGradR)" />
                  <path d="M44 46C53 38 52 26 42 25C38 32 40 40 44 46Z" fill="url(#goldGradR)" />
                  <path d="M37 27C43 18 39 9 30 10C29 17 32 23 37 27Z" fill="url(#goldGradR)" />
                  <path d="M32 94C26 85 27 74 36 71C40 78 38 88 32 94Z" fill="url(#goldGradR)" opacity="0.85" />
                  <path d="M38 73C30 65 30 55 39 51C43 58 42 67 38 73Z" fill="url(#goldGradR)" opacity="0.85" />
                  <defs>
                    <linearGradient id="goldGradR" x1="64" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#256BE6" />
                      <stop offset="0.5" stopColor="#1E255E" />
                      <stop offset="1" stopColor="#10BFA5" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* JOYSTICK VECTORIAL INTERACTIVO (SOLO REACCIONA AL HACER CLIC) */}
            <div
              className={`joystick-showcase-wrap ${isPressed ? "is-clicked" : ""}`}
              onClick={handleJoystickBodyClick}
            >
              {/* Haz de luz proyectado desde la barra LED del joystick hacia el logo */}
              <div className="joystick-light-cone" aria-hidden="true" />

              <svg
                className="joystick-hero-svg"
                viewBox="0 0 680 430"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Joystick interactivo PES 6 Arena 2"
              >
                <defs>
                  <linearGradient id="padBody" x1="120" y1="40" x2="560" y2="410" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2B3580" />
                    <stop offset="52%" stopColor="#212968" />
                    <stop offset="100%" stopColor="#161C4A" />
                  </linearGradient>
                  <linearGradient id="padShadow" x1="340" y1="220" x2="340" y2="420" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#151B47" />
                    <stop offset="100%" stopColor="#0E1233" />
                  </linearGradient>
                  <radialGradient id="stickBlue" cx="50%" cy="40%" r="55%">
                    <stop offset="0%" stopColor="#4DA3FF" />
                    <stop offset="65%" stopColor="#256BE6" />
                    <stop offset="100%" stopColor="#17449E" />
                  </radialGradient>
                  <filter id="neonMintGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="activeComboGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="9" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Gatillos Superiores L1 / R1 interactivos */}
                <path
                  onClick={(e) => triggerButtonClick("l1", e)}
                  className={`pad-btn ${isActive("l1") ? "is-lit" : ""}`}
                  d="M142 54C162 34 214 34 236 52L244 68H132L142 54Z"
                  fill={isActive("l1") ? "#5AF2B8" : "#24317D"}
                  stroke="#5AF2B8"
                  strokeOpacity={isActive("l1") ? "1" : "0.45"}
                  strokeWidth="2"
                />
                <path
                  onClick={(e) => triggerButtonClick("r1", e)}
                  className={`pad-btn ${isActive("r1") ? "is-lit" : ""}`}
                  d="M538 54C518 34 466 34 444 52L436 68H548L538 54Z"
                  fill={isActive("r1") ? "#FF2A5F" : "#24317D"}
                  stroke="#5AF2B8"
                  strokeOpacity={isActive("r1") ? "1" : "0.45"}
                  strokeWidth="2"
                />

                {/* Sombra base ergonómica */}
                <path
                  d="M140 62C195 52 268 56 340 56C412 56 485 52 540 62C585 70 618 128 634 212C650 296 636 376 592 404C554 426 510 398 486 344L456 278H224L194 344C170 398 126 426 88 404C44 376 30 296 46 212C62 128 95 70 140 62Z"
                  fill="url(#padShadow)"
                />

                {/* Carcasa Principal Azul Marino Profundo */}
                <path
                  d="M146 56C200 47 270 50 340 50C410 50 480 47 534 56C578 64 610 120 625 202C640 284 625 362 584 388C548 410 509 384 486 332L456 266H224L194 332C171 384 132 410 96 388C55 362 40 284 55 202C70 120 102 64 146 56Z"
                  fill="url(#padBody)"
                  stroke="#4B5BD4"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />

                {/* Líneas laterales curvas Neón Menta en los grips */}
                <path
                  d="M52 194C96 226 114 292 100 388"
                  stroke="#5AF2B8"
                  strokeWidth="8"
                  strokeLinecap="round"
                  filter="url(#neonMintGlow)"
                />
                <path
                  d="M628 194C584 226 566 292 580 388"
                  stroke="#5AF2B8"
                  strokeWidth="8"
                  strokeLinecap="round"
                  filter="url(#neonMintGlow)"
                />

                {/* Matriz Touchpad Central */}
                <g opacity="0.9">
                  {Array.from({ length: 5 }).map((_, row) =>
                    Array.from({ length: 13 }).map((__, col) => (
                      <circle
                        key={`dot-${row}-${col}`}
                        cx={268 + col * 12}
                        cy={78 + row * 12}
                        r="2.4"
                        fill={
                          isPressed && (row + col + clickSeed) % 3 === 0
                            ? "#5AF2B8"
                            : "#151B49"
                        }
                      />
                    ))
                  )}
                </g>

                {/* Botones Share / Options */}
                <rect x="226" y="72" width="16" height="30" rx="8" fill="#2A7BF6" />
                <rect x="438" y="72" width="16" height="30" rx="8" fill="#2A7BF6" />

                {/* Barra LED Central Reactiva + Botón Central */}
                <rect
                  x="266"
                  y="156"
                  width="148"
                  height="24"
                  rx="12"
                  fill={currentAccent}
                  filter="url(#neonMintGlow)"
                  className="led-bar-rect"
                />
                <rect x="308" y="196" width="64" height="22" rx="11" fill="#10BFA5" opacity="0.9" />

                {/* Escudo Mini Pelota PES6 en el centro */}
                <circle cx="340" cy="207" r="7" fill="#0B102E" stroke="#FFD700" strokeWidth="1.5" />

                {/* ARO IZQUIERDO: D-PAD CRUCETA */}
                <circle cx="154" cy="144" r="66" fill="#313C8F" stroke="#4D5CE0" strokeOpacity="0.35" strokeWidth="2" />

                {/* Cruceta Arriba */}
                <path
                  onClick={(e) => triggerButtonClick("up", e)}
                  className={`pad-btn ${isActive("up") ? "is-lit" : ""}`}
                  d="M140 92C140 87.5 143.5 84 148 84H160C164.5 84 168 87.5 168 92V120L154 132L140 120V92Z"
                  fill={isActive("up") ? "#FFD700" : "#5AF2B8"}
                  filter={isActive("up") ? "url(#activeComboGlow)" : undefined}
                />
                {/* Cruceta Abajo */}
                <path
                  onClick={(e) => triggerButtonClick("down", e)}
                  className={`pad-btn ${isActive("down") ? "is-lit" : ""}`}
                  d="M140 196C140 200.5 143.5 204 148 204H160C164.5 204 168 200.5 168 196V168L154 156L140 168V196Z"
                  fill={isActive("down") ? "#FFD700" : "#5AF2B8"}
                  filter={isActive("down") ? "url(#activeComboGlow)" : undefined}
                />
                {/* Cruceta Izquierda */}
                <path
                  onClick={(e) => triggerButtonClick("left", e)}
                  className={`pad-btn ${isActive("left") ? "is-lit" : ""}`}
                  d="M102 130C97.5 130 94 133.5 94 138V150C94 154.5 97.5 158 102 158H130L142 144L130 130H102Z"
                  fill={isActive("left") ? "#FFD700" : "#5AF2B8"}
                  filter={isActive("left") ? "url(#activeComboGlow)" : undefined}
                />
                {/* Cruceta Derecha */}
                <path
                  onClick={(e) => triggerButtonClick("right", e)}
                  className={`pad-btn ${isActive("right") ? "is-lit" : ""}`}
                  d="M206 130C210.5 130 214 133.5 214 138V150C214 154.5 210.5 158 206 158H178L166 144L178 130H206Z"
                  fill={isActive("right") ? "#FFD700" : "#5AF2B8"}
                  filter={isActive("right") ? "url(#activeComboGlow)" : undefined}
                />

                {/* ARO DERECHO: BOTONES DE ACCIÓN (△ ○ ✕ □) */}
                <circle cx="526" cy="144" r="66" fill="#313C8F" stroke="#4D5CE0" strokeOpacity="0.35" strokeWidth="2" />

                {/* Triángulo (Arriba) */}
                <g
                  onClick={(e) => triggerButtonClick("triangle", e)}
                  className={`pad-btn ${isActive("triangle") ? "is-lit" : ""}`}
                >
                  <circle
                    cx="526"
                    cy="102"
                    r="18"
                    fill={isActive("triangle") ? "#FFD700" : "#5AF2B8"}
                    filter={isActive("triangle") ? "url(#activeComboGlow)" : undefined}
                  />
                  <polygon
                    points="526,92 517,108 535,108"
                    fill="none"
                    stroke="#141A46"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Círculo (Derecha) */}
                <g
                  onClick={(e) => triggerButtonClick("circle", e)}
                  className={`pad-btn ${isActive("circle") ? "is-lit" : ""}`}
                >
                  <circle
                    cx="568"
                    cy="144"
                    r="18"
                    fill={isActive("circle") ? "#38BDF8" : "#5AF2B8"}
                    filter={isActive("circle") ? "url(#activeComboGlow)" : undefined}
                  />
                  <circle cx="568" cy="144" r="8.5" fill="none" stroke="#141A46" strokeWidth="2.6" />
                </g>

                {/* Equis (Abajo) */}
                <g
                  onClick={(e) => triggerButtonClick("cross", e)}
                  className={`pad-btn ${isActive("cross") ? "is-lit" : ""}`}
                >
                  <circle
                    cx="526"
                    cy="186"
                    r="18"
                    fill={isActive("cross") ? "#FFFFFF" : "#5AF2B8"}
                    filter={isActive("cross") ? "url(#activeComboGlow)" : undefined}
                  />
                  <path
                    d="M519 179L533 193M533 179L519 193"
                    stroke="#141A46"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>

                {/* Cuadrado (Izquierda) */}
                <g
                  onClick={(e) => triggerButtonClick("square", e)}
                  className={`pad-btn ${isActive("square") ? "is-lit" : ""}`}
                >
                  <circle
                    cx="484"
                    cy="144"
                    r="18"
                    fill={isActive("square") ? "#FF2A5F" : "#5AF2B8"}
                    filter={isActive("square") ? "url(#activeComboGlow)" : undefined}
                  />
                  <rect
                    x="476.5"
                    y="136.5"
                    width="15"
                    height="15"
                    rx="2"
                    fill="none"
                    stroke={isActive("square") ? "#FFFFFF" : "#141A46"}
                    strokeWidth="2.6"
                  />
                </g>

                {/* STICK ANALÓGICO IZQUIERDO (se mueve al hacer clic) */}
                <g onClick={(e) => triggerButtonClick("right", e)} className="pad-btn">
                  <circle cx="242" cy="244" r="54" fill="#141B4D" stroke="#2D3B94" strokeWidth="3" />
                  <g
                    style={{
                      transform: `translate(${currentStick.lx}px, ${currentStick.ly}px)`,
                      transition: "transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                  >
                    <circle cx="242" cy="244" r="39" fill="url(#stickBlue)" />
                    <path
                      d="M222 224C232 215 248 214 259 221"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* STICK ANALÓGICO DERECHO (se mueve al hacer clic) */}
                <g onClick={(e) => triggerButtonClick("triangle", e)} className="pad-btn">
                  <circle cx="438" cy="244" r="54" fill="#141B4D" stroke="#2D3B94" strokeWidth="3" />
                  <g
                    style={{
                      transform: `translate(${currentStick.rx}px, ${currentStick.ry}px)`,
                      transition: "transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}
                  >
                    <circle cx="438" cy="244" r="39" fill="url(#stickBlue)" />
                    <path
                      d="M418 224C428 215 444 214 455 221"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* LEMA OFICIAL MANUSCRITO POR VALENFULVO */}
        <div className="hero-headline-box">
          <h1 className="hero-main-claim">
            TORNEO DE PES 6 POR{" "}
            <span className="prize-million-highlight">{SITE_CONFIG.grandFinalPrizeFormatted}</span>
          </h1>
          <p className="hero-sub-claim">
            Todos pueden intentarlo, pero <strong>solo clasifican 16</strong>.
          </p>
          <p className="hero-description">
            Jugá los microtorneos semanales online y presenciales durante todo el año rumbo a{" "}
            <strong>{SITE_CONFIG.grandFinalDateLabel}</strong>. Cada campeón de fecha se lleva{" "}
            <span className="text-gold-strong">{SITE_CONFIG.microTournamentPrizeFormatted}</span> y todos
            suman puntos para meterse entre los 16 elegidos del Microestadio de Garín.
          </p>
        </div>

        {/* BOTONES DE ACCIÓN PRINCIPALES */}
        <div className="hero-cta-row">
          <a href="#tabla" className="btn-arena-gold">
            <span>🏆 VER TABLA DE CLASIFICACIÓN</span>
          </a>
          <a href="#como-clasificar" className="btn-arena-neon">
            <span>🎮 QUIERO PARTICIPAR</span>
          </a>
          <a
            href={getOrganizerWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-arena-ghost"
          >
            <span>📲 ANOTARME AL PRÓXIMO TORNEO</span>
          </a>
        </div>

        {/* MÉTRICAS CLAVE DEL CIRCUITO */}
        <div className="hero-metrics-strip">
          <div className="metric-pill">
            <span className="metric-value">{SITE_CONFIG.grandFinalPrizeFormatted}</span>
            <span className="metric-label">Premio Gran Final · Nov 2027</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-pill">
            <span className="metric-value">{SITE_CONFIG.microTournamentPrizeFormatted}</span>
            <span className="metric-label">Campeón por Microtorneo</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-pill">
            <span className="metric-value">TOP 16</span>
            <span className="metric-label">Clasifican al PES Arena 2</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-pill">
            <span className="metric-value">🌎 LIBRE</span>
            <span className="metric-label">Abierto a todos los países</span>
          </div>
        </div>
      </div>
    </section>
  );
}
