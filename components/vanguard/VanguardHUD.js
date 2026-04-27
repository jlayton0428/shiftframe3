"use client";

import React from "react";
import { useVanguard } from "../../context/VanguardContext";

/**
 * SHIFTFRAME_VANGUARD_HUD_V3
 * Preserves all existing HUD atmosphere while upgrading the terminal stream
 * into a denser seamless matrix-style vertical scrawl.
 */
const VanguardHUD = () => {
  const { theme, dna, identityProfile } = useVanguard();

  const primary = theme?.primary || "#A3E635";

  const streamPackets = [
    `unit_01 // ${identityProfile?.handle || "@signal"}`,
    `auth_class // ${identityProfile?.role || "unassigned"}`,
    `era_anchor // ${dna?.era || "unspecified"}`,
    `primary_spectrum // ${dna?.spectrum || "unspecified"}`,
    `intent_vector // ${dna?.intent || "unspecified"}`,
    `ghost_signal // ${dna?.ghost || "unspecified"}`,
    `anatomy_map // ${dna?.anatomy || "unspecified"}`,
    `clout_antidote // ${dna?.antidote || "unspecified"}`,
    `objective // ${dna?.goal || "unspecified"}`,
    `shiftframe // network live`,
    `vandal_armada // signal locked`,
    `construct // stable`,
    `protocol // terminal stream`,
    `signal_noise // controlled`,
    `surveillance // passive`,
    `sequence // scrolling`,
  ];

  const columns = Array.from({ length: 9 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden font-mono">
      {/* Terminal Stream Field */}
      <div className="absolute inset-0 opacity-[0.14]">
        {columns.map((col) => {
          const repeatedPackets = Array.from({ length: 7 }, () => streamPackets).flat();
          const columnText = [...repeatedPackets, ...repeatedPackets];

          return (
            <div
              key={col}
              className="absolute top-0 h-full overflow-hidden"
              style={{
                left: `${4 + col * 10.5}%`,
                width: "10.5%",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
              }}
            >
              <div
                className="terminal-stream-wrapper animate-terminalScrawl"
                style={{
                  animationDuration: `${18 + (col % 5) * 2.5}s`,
                  animationDelay: `${col * 0.75}s`,
                }}
              >
                {columnText.map((line, index) => {
                  const opacityCycle = [0.3, 0.22, 0.16, 0.26, 0.18];
                  const opacity = opacityCycle[index % opacityCycle.length];

                  return (
                    <div
                      key={`${col}-${index}`}
                      className="terminal-stream-line text-[9px] md:text-[10px] uppercase whitespace-nowrap"
                      style={{
                        color: primary,
                        opacity,
                        textShadow: `0 0 6px ${primary}`,
                      }}
                    >
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* CRT Scanline Texture */}
      <div className="absolute inset-0 crt-overlay" />

      {/* Corner Brackets */}
      <div
        className="absolute top-6 left-6 w-14 h-14 border-t-2 border-l-2 opacity-50"
        style={{ borderColor: primary }}
      />
      <div
        className="absolute top-6 right-6 w-14 h-14 border-t-2 border-r-2 opacity-50"
        style={{ borderColor: primary }}
      />
      <div
        className="absolute bottom-6 left-6 w-14 h-14 border-b-2 border-l-2 opacity-50"
        style={{ borderColor: primary }}
      />
      <div
        className="absolute bottom-6 right-6 w-14 h-14 border-b-2 border-r-2 opacity-50"
        style={{ borderColor: primary }}
      />

      {/* Side Data Bars */}
      <div
        className="absolute left-5 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-5 opacity-40 text-[10px] tracking-[0.22em] vertical-text"
        style={{ color: primary }}
      >
        <span>SYST_CALIBRATION_0.98</span>
        <span>DNA_RESONANCE_SYNCED</span>
        <span>LATENCY_12MS</span>
        <span>VANDAL_SIGNAL_LOCK</span>
      </div>

      <div
        className="absolute right-5 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-5 opacity-30 text-[10px] tracking-[0.22em] vertical-text"
        style={{ color: primary }}
      >
        <span>AUTH_LAYER_ACTIVE</span>
        <span>INTAKE_SEQUENCE_BOUND</span>
        <span>NETWORK_FIELD_STABLE</span>
      </div>

      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 h-[1px] w-full opacity-30"
        style={{
          background: `linear-gradient(90deg, transparent, ${primary}, transparent)`,
        }}
      />

      {/* Sweeping scan line */}
      <div
        className="absolute w-full h-[2px] top-0 opacity-20 animate-scan"
        style={{
          background: `linear-gradient(90deg, transparent, ${primary}, transparent)`,
          boxShadow: `0 0 12px ${primary}`,
        }}
      />

      {/* Soft center glow */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          background: `radial-gradient(circle at center, ${primary} 0%, transparent 60%)`,
        }}
      />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgba(0,0,0,0.45)_100%)]" />

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }

        .terminal-stream-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          padding: 1rem 0.65rem;
          will-change: transform;
        }

        .terminal-stream-line {
          letter-spacing: 0.18em;
          line-height: 1.75;
        }

        .crt-overlay::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              rgba(18, 16, 16, 0) 50%,
              rgba(0, 0, 0, 0.24) 50%
            ),
            linear-gradient(
              90deg,
              rgba(255, 0, 0, 0.045),
              rgba(0, 255, 0, 0.02),
              rgba(0, 0, 255, 0.045)
            );
          background-size: 100% 2px, 3px 100%;
          pointer-events: none;
          mix-blend-mode: screen;
          opacity: 0.45;
        }

        @keyframes scan {
          0% {
            top: 0%;
          }
          100% {
            top: 100%;
          }
        }

        .animate-scan {
          animation: scan 8s linear infinite;
        }

        @keyframes terminalScrawl {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-50%);
          }
        }

        .animate-terminalScrawl {
          animation-name: terminalScrawl;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};

export default VanguardHUD;