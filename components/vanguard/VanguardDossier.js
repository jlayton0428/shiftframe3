"use client";

import React, { useState } from "react";
import { useVanguard } from "../../context/VanguardContext";

/**
 * SHIFTFRAME_VANGUARD_DOSSIER_V2_0
 * Unified intake: collects handle + DNA and finalizes the calculated identity profile.
 */
const VanguardDossier = ({ onComplete }) => {
  const { dna, setDna, theme, finalizeIdentityProfile } = useVanguard();
  const [currentSector, setCurrentSector] = useState(0);

  const sectors = [
    {
      id: "00_HANDLE",
      title: "IDENTITY_HANDLE_CAPTURE",
      question: "Define the handle the network will recognize as your signal.",
      key: "handle",
      placeholder: "ENTER_HANDLE...",
    },
    {
      id: "01_ERA",
      title: "ERA_ANCHOR_CALIBRATION",
      question: "Identify the decade or aesthetic moment that defines your baseline.",
      key: "era",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "02_SPECTRUM",
      title: "PRIMARY_SPECTRUM_SYNC",
      question: "Define your essential colors (e.g., Electric Blue, Obsidian).",
      key: "spectrum",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "03_INTENT",
      title: "MECHANICAL_INTENT_SCAN",
      question: "Do you require a SURGICAL (clean/dense) or VISCERAL (worn/heavy) interface?",
      key: "intent",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "04_GHOST",
      title: "GHOST_IN_THE_MACHINE",
      question: "Which non-design influence fuels your work (Movie/Sound/Feeling)?",
      key: "ghost",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "05_ANATOMY",
      title: "CORE_ANATOMY_MAPPING",
      question: "Define your recurring geometry (Aggressive Spikes vs. Organic Curves).",
      key: "anatomy",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "06_ANTIDOTE",
      title: "CLOUT_ANTIDOTE_PROTOCOL",
      question: "Identify the specific social media factor that hinders your focus.",
      key: "antidote",
      placeholder: "ENTER_DATA_STRING...",
    },
    {
      id: "07_GOAL",
      title: "VANGUARD_OBJECTIVE",
      question: 'State your "Impossible Project" in a single sentence.',
      key: "goal",
      placeholder: "ENTER_DATA_STRING...",
    },
  ];

  const activeSector = sectors[currentSector];

  const handleInputChange = (e) => {
    setDna({
      ...dna,
      [activeSector.key]: e.target.value,
    });
  };

  const nextSector = () => {
    const currentValue = dna[activeSector.key]?.trim?.() || "";

    if (!currentValue) return;

    if (currentSector < sectors.length - 1) {
      setCurrentSector(currentSector + 1);
      return;
    }

    const finalProfile = finalizeIdentityProfile();

    if (onComplete) {
      onComplete(finalProfile);
    }
  };

  const previousSector = () => {
    if (currentSector > 0) {
      setCurrentSector(currentSector - 1);
    }
  };

  const styles = {
    shell: {
      minHeight: "100vh",
      backgroundColor: "#000000",
      color: theme.primary,
      fontFamily: '"Courier New", Courier, monospace',
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "48px 24px",
    },
    ambientGrid: {
      position: "absolute",
      inset: 0,
      backgroundImage:
        "linear-gradient(rgba(163,230,53,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.06) 1px, transparent 1px)",
      backgroundSize: "42px 42px",
      opacity: 0.08,
      pointerEvents: "none",
    },
    ambientGlow: {
      position: "absolute",
      width: "700px",
      height: "700px",
      borderRadius: "999px",
      background: `${theme.primary}10`,
      filter: "blur(120px)",
      opacity: 0.18,
      pointerEvents: "none",
    },
    container: {
      backgroundColor: "#000000",
      color: theme.primary,
      width: "100%",
      maxWidth: "760px",
      minHeight: "540px",
      border: `1px solid ${theme.primary}`,
      clipPath:
        "polygon(0% 0%, 96% 0%, 100% 5%, 100% 100%, 4% 100%, 0% 95%)",
      position: "relative",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      boxShadow: `0 0 45px ${theme.primary}18`,
      backgroundImage:
        "linear-gradient(to bottom, rgba(255,255,255,0.02), rgba(0,0,0,0))",
      zIndex: 2,
    },
    inner: {
      padding: "38px 36px 32px 36px",
      display: "flex",
      flexDirection: "column",
      minHeight: "540px",
    },
    header: {
      borderBottom: `1px solid ${theme.primary}`,
      paddingBottom: "16px",
      marginBottom: "34px",
      fontSize: "0.8rem",
      letterSpacing: "3px",
      display: "flex",
      justifyContent: "space-between",
      opacity: 0.84,
      textTransform: "uppercase",
    },
    questionArea: {
      flexGrow: 1,
      display: "flex",
      flexDirection: "column",
      gap: "26px",
      justifyContent: "center",
    },
    title: {
      fontSize: "0.78rem",
      opacity: 0.62,
      textTransform: "uppercase",
      letterSpacing: "2px",
    },
    question: {
      fontSize: "2.1rem",
      lineHeight: "1.35",
      fontWeight: "bold",
      maxWidth: "560px",
      letterSpacing: "0.2px",
    },
    inputWrap: {
      marginTop: "10px",
      paddingBottom: "10px",
      borderBottom: `1px solid ${theme.primary}`,
    },
    input: {
      backgroundColor: "transparent",
      border: "none",
      color: activeSector.key === "handle" ? "#d9d9d9" : theme.primary,
      fontSize: "1.35rem",
      outline: "none",
      width: "100%",
      padding: "10px 0 6px 0",
      fontFamily: '"Courier New", Courier, monospace',
    },
    footer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "40px",
      gap: "20px",
    },
    buttonRow: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
    },
    ghostButton: {
      backgroundColor: "transparent",
      color: theme.primary,
      border: `1px solid ${theme.primary}66`,
      padding: "14px 20px",
      fontWeight: "700",
      cursor: "pointer",
      textTransform: "uppercase",
      fontSize: "0.78rem",
      letterSpacing: "1.5px",
      opacity: currentSector === 0 ? 0.3 : 0.8,
    },
    button: {
      backgroundColor: theme.primary,
      color: "#000000",
      border: "none",
      padding: "16px 28px",
      fontWeight: "900",
      cursor: "pointer",
      textTransform: "uppercase",
      fontSize: "0.88rem",
      letterSpacing: "1.4px",
      transition: "opacity 0.2s",
      minWidth: "210px",
    },
    progress: {
      fontSize: "0.76rem",
      letterSpacing: "2px",
      opacity: 0.72,
      textTransform: "uppercase",
    },
    helper: {
      fontSize: "0.72rem",
      opacity: 0.45,
      letterSpacing: "1.2px",
      textTransform: "uppercase",
    },
  };

  return (
    <div style={styles.shell}>
      <div style={styles.ambientGrid} />
      <div style={{ ...styles.ambientGlow, top: "-180px", left: "-140px" }} />
      <div style={{ ...styles.ambientGlow, bottom: "-220px", right: "-160px" }} />

      <div style={styles.container}>
        <div style={styles.inner}>
          <div style={styles.header}>
            <span>VANGUARD_RECRUIT_SYNC</span>
            <span>ID: {activeSector.id}</span>
          </div>

          <div style={styles.questionArea}>
            <div style={styles.title}>SCANNING: {activeSector.title}</div>
            <div style={styles.question}>{activeSector.question}</div>

            <div style={styles.inputWrap}>
              <input
                autoFocus
                style={styles.input}
                value={dna[activeSector.key] || ""}
                onChange={handleInputChange}
                placeholder={activeSector.placeholder}
                onKeyDown={(e) => e.key === "Enter" && nextSector()}
              />
            </div>

            <div style={styles.helper}>
              {activeSector.key === "handle"
                ? "This will become your visible signal inside the terminal."
                : "Input will be fused into your creative DNA profile."}
            </div>
          </div>

          <div style={styles.footer}>
            <div style={styles.progress}>
              CALIBRATION: {Math.round(((currentSector + 1) / sectors.length) * 100)}%
            </div>

            <div style={styles.buttonRow}>
              <button
                type="button"
                style={styles.ghostButton}
                onClick={previousSector}
                disabled={currentSector === 0}
              >
                PREV_SECTOR
              </button>

              <button
                type="button"
                style={styles.button}
                onClick={nextSector}
                onMouseOver={(e) => {
                  e.currentTarget.style.opacity = "0.86";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
              >
                {currentSector === sectors.length - 1
                  ? "INITIATE_CORE"
                  : "NEXT_SECTOR"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VanguardDossier;