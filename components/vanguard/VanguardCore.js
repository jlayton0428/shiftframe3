"use client";

import React, { useState, useEffect } from "react";
import { useVanguard } from "../../context/VanguardContext";
import VanguardHUD from "./VanguardHUD";

/**
 * SHIFTFRAME_VANGUARD_CORE_V4_1
 * Reveal bridge between Dossier and Terminal.
 */
const VanguardCore = ({ onEnterTerminal }) => {
  const { theme, identityProfile, resetVanguardProfile } = useVanguard();

  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState("intro");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (identityProfile) {
      setUserData(identityProfile);
      localStorage.setItem(
        "shiftframe_vanguard",
        JSON.stringify(identityProfile)
      );
      setPhase("intro");
      return;
    }

    const saved = localStorage.getItem("shiftframe_vanguard");

    if (saved) {
      const parsed = JSON.parse(saved);
      setUserData(parsed);
      setPhase("portal");
    }
  }, [mounted, identityProfile]);

  const beginSync = () => {
    setPhase("sync");

    setTimeout(() => {
      setPhase("portal");
    }, 1900);
  };

  const handleDisconnect = () => {
    resetVanguardProfile();
    window.location.reload();
  };

  if (!mounted) return null;
  if (!userData) return null;

  return (
    <div
      className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center font-mono relative overflow-hidden"
      style={{ color: theme?.primary }}
    >
      <VanguardHUD />

      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-20 pointer-events-none"
        style={{ backgroundColor: theme?.primary }}
      />

      {phase === "intro" && (
        <div className="relative z-10 flex flex-col items-center space-y-12 animate-fadeIn px-6 text-center">
          <div className="relative">
            <div className="absolute -inset-10 border border-current/15 animate-spin-slow" />
            <div className="absolute -inset-4 border border-current/20 animate-reverse-spin" />
            <div className="w-64 h-64 md:w-72 md:h-72 border-2 border-current flex items-center justify-center bg-black/75 shadow-[0_0_45px_rgba(0,0,0,0.7)]">
              <span className="text-6xl md:text-7xl font-black italic tracking-tight">
                SF_01
              </span>
            </div>
          </div>

          <div className="space-y-4 max-w-[760px]">
            <p className="text-xs md:text-sm uppercase tracking-[0.45em] opacity-60">
              SIGNAL_LOCKED
            </p>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-[0.2em]">
              {userData.handle} // {userData.role}
            </h2>
            <p className="text-sm md:text-base leading-relaxed opacity-75 max-w-[640px] mx-auto">
              Your intake sequence is complete. Creative DNA has been fused into
              the ShiftFrame network and a terminal construct is ready for
              activation.
            </p>
          </div>

          <button
            onClick={beginSync}
            className="px-12 py-5 border-2 border-current hover:bg-current hover:text-black transition-all font-black tracking-[0.18em] uppercase text-sm md:text-base"
          >
            ESTABLISH CONNECTION
          </button>
        </div>
      )}

      {phase === "sync" && (
        <div className="relative z-10 w-[94%] max-w-[720px] border-2 border-current bg-black/90 px-8 md:px-10 py-8 md:py-10 animate-fadeIn shadow-[0_0_35px_rgba(0,0,0,0.65)]">
          <div className="border-b border-current/20 pb-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase">
              // INTAKE_SEQUENCER
            </h2>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.3em] opacity-55 mt-2">
              Vanguard Bridge Layer
            </p>
          </div>

          <div className="space-y-7">
            <p className="text-lg md:text-xl uppercase tracking-[0.5em] opacity-85 animate-pulse">
              SYNCING_DNA...
            </p>

            <div className="h-3 border border-current/40 bg-black overflow-hidden">
              <div className="h-full w-full bg-current animate-loadBar" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] md:text-xs uppercase tracking-[0.16em] opacity-70">
              <div className="border border-current/10 p-3 bg-black/40">
                HANDLE_LOCKED: {userData.handle}
              </div>
              <div className="border border-current/10 p-3 bg-black/40">
                AUTH_CLASS: {userData.role}
              </div>
              <div className="border border-current/10 p-3 bg-black/40">
                CHROMA_SYNC: {userData.dna?.spectrum || "UNSPECIFIED"}
              </div>
            </div>
          </div>
        </div>
      )}

      {phase === "portal" && (
        <div className="relative z-10 w-[96%] max-w-[1260px] min-h-[86vh] border-2 border-current bg-black/95 p-6 md:p-10 flex flex-col animate-fadeIn shadow-[0_0_60px_rgba(0,0,0,0.85)]">
          <div className="flex flex-col md:flex-row justify-between md:items-start gap-6 border-b border-current/30 pb-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter">
                VANDAL_ARMADA_TERMINAL
              </h1>
              <p className="text-[12px] md:text-[13px] opacity-70 mt-3 uppercase tracking-[0.18em] leading-relaxed">
                SECURE_LINE: {userData.handle} <br className="md:hidden" />
                <span className="hidden md:inline"> // </span>
                AUTH_CLASS: {userData.role}
              </p>
            </div>

            <button
              onClick={handleDisconnect}
              className="text-[11px] border-2 border-current px-4 py-3 font-black hover:bg-current hover:text-black transition-colors uppercase tracking-[0.14em] self-start"
            >
              DISCONNECT
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center justify-center flex-grow">
            <div className="relative group flex-shrink-0">
              <div className="absolute -inset-8 border-2 border-current/10 animate-spin-slow group-hover:border-current/30 transition-all" />
              <div className="absolute -inset-3 border border-current/20 animate-reverse-spin group-hover:border-current/40 transition-all" />
              <div
                className="absolute inset-0 rounded-full blur-[50px] opacity-20 group-hover:opacity-30 transition-all"
                style={{ backgroundColor: theme?.primary }}
              />
              <img
                src={userData.badgeUrl}
                alt="Vanguard Badge"
                className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.06)] relative z-10"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/300?text=BADGE_LOAD_ERROR";
                }}
              />
            </div>

            <div className="w-full max-w-[620px] flex flex-col justify-center">
              <div className="space-y-8 mb-10">
                <div className="space-y-4">
                  <h3 className="font-black text-2xl md:text-3xl uppercase tracking-[0.16em]">
                    Construct Established.
                  </h3>

                  <p className="text-base md:text-xl leading-relaxed font-bold opacity-90">
                    Welcome to the Armada. You are now recognized as a{" "}
                    <span className="text-current underline decoration-2 underline-offset-4">
                      {userData.role}
                    </span>
                    . This badge is your cryptographic key, binding your
                    creative DNA to the ShiftFrame network.
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-current/10">
                  <h4 className="text-sm font-black uppercase tracking-widest opacity-60">
                    Sequence_Next:
                  </h4>

                  <p className="text-[15px] md:text-base leading-relaxed italic opacity-75">
                    Your personal terminal is initializing. Beyond this gate
                    lies your customizable workspace—a raw construct ready to
                    house your creative work and future system modifications.
                  </p>

                  <div className="grid grid-cols-1 gap-3 text-[11px] md:text-xs uppercase tracking-[0.14em] opacity-70 pt-3">
                    <div className="border border-current/10 p-3 bg-black/45">
                      ERA_ANCHOR: {userData.dna?.era || "UNSPECIFIED"}
                    </div>
                    <div className="border border-current/10 p-3 bg-black/45">
                      PRIMARY_SPECTRUM:{" "}
                      {userData.dna?.spectrum || "UNSPECIFIED"}
                    </div>
                    <div className="border border-current/10 p-3 bg-black/45">
                      OBJECTIVE: {userData.dna?.goal || "UNSPECIFIED"}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={onEnterTerminal}
                className="group relative w-full py-6 border-2 border-current overflow-hidden transition-all active:scale-[0.98]"
              >
                <span className="relative z-10 font-black tracking-[0.28em] uppercase text-lg md:text-xl group-hover:text-black transition-colors">
                  Initialize_Construct
                </span>
                <div className="absolute top-0 left-0 h-full w-0 bg-current group-hover:w-full transition-all duration-300" />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:text-black transition-all text-2xl font-black z-10">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes reverse-spin {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-reverse-spin {
          animation: reverse-spin 15s linear infinite;
        }

        @keyframes loadBar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .animate-loadBar {
          animation: loadBar 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default VanguardCore;