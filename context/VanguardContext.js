"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const VanguardContext = createContext(null);

const DEFAULT_THEME = {
  primary: "#A3E635",
  secondary: "#000000",
};

const EMPTY_DNA = {
  handle: "",
  era: "",
  spectrum: "",
  intent: "",
  ghost: "",
  anatomy: "",
  antidote: "",
  goal: "",
};

function inferRoleFromDna(dna) {
  const text = [
    dna.era,
    dna.spectrum,
    dna.intent,
    dna.ghost,
    dna.anatomy,
    dna.antidote,
    dna.goal,
  ]
    .join(" ")
    .toLowerCase();

  const scores = {
    Sprout: 0,
    Cortex: 0,
    Architect: 0,
    Founder: 0,
    Catalyst: 0,
  };

  // Architect
  if (
    text.includes("clean") ||
    text.includes("dense") ||
    text.includes("precise") ||
    text.includes("surgical") ||
    text.includes("grid") ||
    text.includes("blueprint") ||
    text.includes("structure")
  ) {
    scores.Architect += 2;
  }

  // Catalyst
  if (
    text.includes("chaos") ||
    text.includes("visceral") ||
    text.includes("heavy") ||
    text.includes("raw") ||
    text.includes("punk") ||
    text.includes("mutant") ||
    text.includes("aggressive")
  ) {
    scores.Catalyst += 2;
  }

  // Founder
  if (
    text.includes("system") ||
    text.includes("world") ||
    text.includes("brand") ||
    text.includes("movement") ||
    text.includes("community") ||
    text.includes("platform") ||
    text.includes("build")
  ) {
    scores.Founder += 2;
  }

  // Cortex
  if (
    text.includes("logic") ||
    text.includes("machine") ||
    text.includes("signal") ||
    text.includes("cyber") ||
    text.includes("network") ||
    text.includes("intelligence") ||
    text.includes("analysis")
  ) {
    scores.Cortex += 2;
  }

  // Sprout
  if (
    text.includes("growth") ||
    text.includes("learn") ||
    text.includes("heal") ||
    text.includes("explore") ||
    text.includes("organic") ||
    text.includes("curves") ||
    text.includes("evolve")
  ) {
    scores.Sprout += 2;
  }

  // Light fallback weighting so empty-ish answers still produce something
  if (dna.intent.toLowerCase().includes("surgical")) scores.Architect += 1;
  if (dna.intent.toLowerCase().includes("visceral")) scores.Catalyst += 1;
  if (dna.goal.toLowerCase().includes("build")) scores.Founder += 1;
  if (dna.ghost.toLowerCase().includes("sound")) scores.Cortex += 1;
  if (dna.anatomy.toLowerCase().includes("organic")) scores.Sprout += 1;

  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return winner;
}

function getBadgeForRole(role) {
  const mapping = {
    Sprout: "/assets/badge-1.png",
    Cortex: "/assets/badge-2.png",
    Architect: "/assets/badge-3.png",
    Founder: "/assets/badge-4.png",
    Catalyst: "/assets/badge-5.png",
  };

  return mapping[role] || "/assets/badge-1.png";
}

export const VanguardProvider = ({ children }) => {
  const [dna, setDna] = useState(EMPTY_DNA);
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [identityProfile, setIdentityProfile] = useState(null);

  useEffect(() => {
    if (dna.spectrum) {
      const input = dna.spectrum.toLowerCase();
      const colorMap = {
        cobalt: "#0047AB",
        "neon cobalt": "#4D4DFF",
        charcoal: "#36454F",
        "matte charcoal": "#28282B",
        copper: "#B87333",
        "oxidized copper": "#527E72",
        "toxic lime": "#A3E635",
        "electric blue": "#7DF9FF",
        obsidian: "#0B0B0B",
      };

      const foundColor = Object.keys(colorMap).find((key) =>
        input.includes(key)
      );

      if (foundColor) {
        setTheme((prev) => ({ ...prev, primary: colorMap[foundColor] }));
      } else {
        setTheme((prev) => ({ ...prev, primary: DEFAULT_THEME.primary }));
      }
    } else {
      setTheme((prev) => ({ ...prev, primary: DEFAULT_THEME.primary }));
    }
  }, [dna.spectrum]);

  const finalizeIdentityProfile = () => {
    const normalizedHandle = dna.handle?.trim()
      ? dna.handle.startsWith("@")
        ? dna.handle.trim()
        : `@${dna.handle.trim()}`
      : "@unknown";

    const calculatedRole = inferRoleFromDna(dna);

    const finalProfile = {
      handle: normalizedHandle,
      role: calculatedRole,
      badgeUrl: getBadgeForRole(calculatedRole),
      dna: { ...dna },
      createdAt: new Date().toISOString(),
    };

    setIdentityProfile(finalProfile);
    return finalProfile;
  };

  const resetVanguardProfile = () => {
    setDna(EMPTY_DNA);
    setTheme(DEFAULT_THEME);
    setIdentityProfile(null);
    localStorage.removeItem("shiftframe_vanguard");
  };

  return (
    <VanguardContext.Provider
      value={{
        dna,
        setDna,
        theme,
        identityProfile,
        setIdentityProfile,
        finalizeIdentityProfile,
        resetVanguardProfile,
      }}
    >
      {children}
    </VanguardContext.Provider>
  );
};

export const useVanguard = () => {
  const context = useContext(VanguardContext);

  if (!context) {
    return {
      dna: EMPTY_DNA,
      setDna: () => {},
      theme: DEFAULT_THEME,
      identityProfile: null,
      setIdentityProfile: () => {},
      finalizeIdentityProfile: () => null,
      resetVanguardProfile: () => {},
    };
  }

  return context;
};