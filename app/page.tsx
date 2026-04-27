"use client";

import { useState, useEffect } from "react";
import LandingPage from "@/components/landing/LandingPage";
import EditorPage from "@/components/editor/editor";
import VanguardDossier from "@/components/vanguard/VanguardDossier";
import VanguardCore from "@/components/vanguard/VanguardCore";
import VanguardTerminal from "@/components/vanguard/VanguardTerminal";

type VanguardStage = "dossier" | "reveal" | "terminal";

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);
  const [showVanguard, setShowVanguard] = useState(false);
  const [vanguardStage, setVanguardStage] =
    useState<VanguardStage>("dossier");

  const [initialFile, setInitialFile] = useState<File | undefined>();
  const [vibe, setVibe] = useState("cyber");

  const startEditor = (file?: File, selectedVibe?: string) => {
    if (selectedVibe) setVibe(selectedVibe);
    setInitialFile(file);
    setIsStarted(true);
    setShowVanguard(false);
  };

  const enterVanguard = () => {
    setShowVanguard(true);
    setIsStarted(false);
    setVanguardStage("dossier");
  };

  const handleDossierComplete = () => {
    setShowVanguard(true);
    setIsStarted(false);
    setVanguardStage("reveal");
  };

  const enterTerminalFromReveal = () => {
    setShowVanguard(true);
    setIsStarted(false);
    setVanguardStage("terminal");
  };

  const returnToLanding = () => {
    setShowVanguard(false);
    setIsStarted(false);
    setVanguardStage("dossier");
  };

  const openEditorFromTerminal = () => {
    setShowVanguard(false);
    setIsStarted(true);
  };

  const openTerminalFromEditor = () => {
    setIsStarted(false);
    setShowVanguard(true);
    setVanguardStage("terminal");
  };

  useEffect(() => {
    const saved = localStorage.getItem("shiftframe_vanguard");

    if (saved) {
      setShowVanguard(true);
      setIsStarted(false);
      setVanguardStage("terminal");
    }
  }, []);

  return (
    <main>
      {showVanguard ? (
        vanguardStage === "dossier" ? (
          <VanguardDossier onComplete={handleDossierComplete} />
        ) : vanguardStage === "reveal" ? (
          <VanguardCore onEnterTerminal={enterTerminalFromReveal} />
        ) : (
          <VanguardTerminal
            onExit={returnToLanding}
            onOpenEditor={openEditorFromTerminal}
          />
        )
      ) : !isStarted ? (
        <LandingPage onStart={startEditor} onVanguard={enterVanguard} />
      ) : (
        <EditorPage
          initialFile={initialFile}
          themeVibe={vibe}
          onBackToTerminal={openTerminalFromEditor}
          onExitToLanding={returnToLanding}
        />
      )}
    </main>
  );
}