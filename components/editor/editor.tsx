"use client";

import React, { useEffect, useRef, useState } from "react";
import { checkManifesto } from "../../lib/shiftframe/manifesto";

type EditorPageProps = {
  initialFile?: File;
  themeVibe?: string;
  onBackToTerminal?: () => void;
  onExitToLanding?: () => void;
};

type Layer = {
  id: number;
  name: string;
  visible: boolean;
};

const toolModes = ["Selection", "Mask", "AI Shift", "Frame", "Signal"];

export default function EditorPage({
  initialFile,
  themeVibe = "cyber",
  onBackToTerminal,
  onExitToLanding,
}: EditorPageProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState("Selection");
  const [layers, setLayers] = useState<Layer[]>([
    { id: 1, name: "Background", visible: true },
  ]);
  const [intent, setIntent] = useState("");
  const [projectTitle, setProjectTitle] = useState("Untitled Signal");
  const [isLocked, setIsLocked] = useState(false);
  const [status, setStatus] = useState("EDITOR_READY");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const accentColor =
    themeVibe === "vandal"
      ? "#ff3131"
      : themeVibe === "void"
      ? "#ffffff"
      : "#22d3ee";

  const processFile = (file: File) => {
    const url = URL.createObjectURL(file);

    setPreviewUrl(url);
    setLayers((prev) => [
      { id: Date.now(), name: file.name || "Uploaded Asset", visible: true },
      ...prev,
    ]);
    setStatus("ASSET_IMPORTED");
  };

  useEffect(() => {
    if (initialFile instanceof File) {
      processFile(initialFile);
    }
  }, [initialFile]);

  const toggleLayer = (id: number) => {
    setLayers((prev) =>
      prev.map((layer) =>
        layer.id === id ? { ...layer, visible: !layer.visible } : layer
      )
    );
  };

  const handleSaveProject = () => {
    const payload = {
      projectTitle,
      intent,
      activeTool,
      layers,
      themeVibe,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem("shiftframe_editor_project", JSON.stringify(payload));

    setSavedAt(new Date().toLocaleTimeString());
    setStatus("PROJECT_SAVED");
  };

  const handleExport = () => {
    if (!intent.trim()) {
      setStatus("INTENT_REQUIRED");
      alert("MANIFESTO ERROR: Define the Project Intent before exporting.");
      return;
    }

    const check = checkManifesto(intent);

    if (!check.isClean) {
      setIsLocked(true);
      setStatus("INTEGRITY_LOCKED");
      alert(
        `INTEGRITY BREACH: "${check.violations.join(
          ", "
        )}" detected. Align the project intent before export.`
      );
      return;
    }

    setIsLocked(false);
    setStatus("EXPORT_VERIFIED");
    alert("INTEGRITY VERIFIED. Project validated for beta export.");
  };

  return (
    <main
      style={{
        ...styles.container,
        ["--accent" as any]: accentColor,
      }}
    >
      <style>{css}</style>

      <input
        type="file"
        ref={fileInputRef}
        onChange={(event) =>
          event.target.files?.[0] && processFile(event.target.files[0])
        }
        style={{ display: "none" }}
        accept="image/*"
      />

      <header className="editorTopbar">
        <div className="brandBlock">
          <p>SHIFTFRAME</p>
          <span>VANGUARD EDITOR // BETA</span>
        </div>

        <nav className="toolTabs">
          {toolModes.map((tool) => (
            <button
              key={tool}
              onClick={() => {
                setActiveTool(tool);
                setStatus(`${tool.toUpperCase()}_MODE_ACTIVE`);
              }}
              className={activeTool === tool ? "active" : ""}
            >
              {tool}
            </button>
          ))}
        </nav>

        <div className="topActions">
          <button onClick={onBackToTerminal}>← Terminal</button>
          <button onClick={onExitToLanding}>Exit</button>
          <button onClick={() => fileInputRef.current?.click()} className="solid">
            + Upload
          </button>
        </div>
      </header>

      <section className="editorLayout">
        <aside className="leftRail">
          {[
            ["T", "Type"],
            ["B", "Badge"],
            ["C", "Crop"],
            ["M", "Mask"],
            ["S", "Signal"],
          ].map(([icon, label]) => (
            <button
              key={label}
              onClick={() => {
                setActiveTool(label);
                setStatus(`${label.toUpperCase()}_TOOL_SELECTED`);
              }}
              className={activeTool === label ? "active" : ""}
              title={label}
            >
              {icon}
            </button>
          ))}
        </aside>

        <section className="workspace">
          <div className="workspaceHeader">
            <div>
              <label>PROJECT TITLE</label>
              <input
                value={projectTitle}
                onChange={(event) => setProjectTitle(event.target.value)}
              />
            </div>

            <div className="statusPill">
              <span>{status}</span>
            </div>
          </div>

          <div
            className={`canvas ${isLocked ? "locked" : ""}`}
            onClick={() => !previewUrl && fileInputRef.current?.click()}
          >
            {previewUrl && layers.some((layer) => layer.id !== 1 && layer.visible) ? (
              <div className="imageWrapper">
                <img src={previewUrl} alt="Uploaded project asset" />
                <div className="modeTag">
                  {isLocked ? "INTEGRITY LOCK" : `${activeTool} MODE`}
                </div>
              </div>
            ) : (
              <div className="emptyCanvas">
                <p>CANVAS EMPTY</p>
                <span>CLICK TO UPLOAD YOUR FIRST ASSET</span>
              </div>
            )}
          </div>

          <div className="bottomConsole">
            <p>
              <b>ACTIVE TOOL:</b> {activeTool}
            </p>
            <p>
              <b>PROJECT STATUS:</b> {status}
            </p>
            <p>
              <b>SAVED:</b> {savedAt || "NOT YET"}
            </p>
          </div>
        </section>

        <aside className="inspector">
          <section className="panel">
            <label>PROJECT INTENT</label>
            <textarea
              value={intent}
              onChange={(event) => {
                setIntent(event.target.value);
                setIsLocked(false);
                setStatus("INTENT_EDITING");
              }}
              placeholder="What is the mission of this piece?"
              className={isLocked ? "danger" : ""}
            />
            {isLocked && <p className="warning">VIOLATION DETECTED</p>}
          </section>

          <section className="panel">
            <label>RESONANCE CHECK</label>
            <div className="resonanceBox">
              <p>Manifesto alignment is required before export.</p>
              <p>
                Current mode: <b>{activeTool}</b>
              </p>
            </div>
          </section>

          <section className="panel layerPanel">
            <label>LAYERS</label>
            <div className="layerStack">
              {layers.map((layer) => (
                <div key={layer.id} className="layerItem">
                  <button onClick={() => toggleLayer(layer.id)}>
                    {layer.visible ? "👁" : "○"}
                  </button>
                  <span>
                    {layer.name.length > 22
                      ? layer.name.slice(0, 22) + "..."
                      : layer.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="panel actionsPanel">
            <button onClick={handleSaveProject}>SAVE PROJECT</button>
            <button onClick={handleExport} className={isLocked ? "disabled" : "export"}>
              VALIDATE & EXPORT
            </button>
          </section>
        </aside>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    background: "#050505",
    color: "#f4f4f5",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflow: "hidden",
  },
};

const css = `
.editorTopbar {
  height: 68px;
  display: grid;
  grid-template-columns: 280px 1fr 420px;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,.12);
  background: rgba(5,5,5,.96);
}

.brandBlock {
  padding-left: 20px;
}

.brandBlock p {
  margin: 0;
  color: var(--accent);
  font-weight: 950;
  letter-spacing: .2em;
  font-size: 17px;
}

.brandBlock span {
  color: rgba(255,255,255,.45);
  font-size: 10px;
  letter-spacing: .18em;
  font-weight: 900;
}

.toolTabs {
  height: 100%;
  display: flex;
  justify-content: center;
  gap: 26px;
}

.toolTabs button,
.topActions button,
.leftRail button,
.actionsPanel button {
  background: transparent;
  color: white;
  border: 1px solid transparent;
  font-weight: 900;
  letter-spacing: .12em;
  cursor: pointer;
}

.toolTabs button {
  border-bottom: 2px solid transparent;
}

.toolTabs button.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.topActions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-right: 18px;
}

.topActions button {
  border-color: rgba(255,255,255,.16);
  padding: 10px 14px;
  font-size: 11px;
}

.topActions button:hover,
.leftRail button:hover,
.actionsPanel button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.topActions .solid {
  background: var(--accent);
  color: #020202;
  border-color: var(--accent);
}

.editorLayout {
  height: calc(100vh - 68px);
  display: grid;
  grid-template-columns: 72px 1fr 340px;
}

.leftRail {
  background: #0d0d0d;
  border-right: 1px solid rgba(255,255,255,.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding-top: 22px;
}

.leftRail button {
  width: 44px;
  height: 44px;
  background: #181818;
  border-color: rgba(255,255,255,.08);
}

.leftRail button.active {
  color: #020202;
  background: var(--accent);
  border-color: var(--accent);
}

.workspace {
  background:
    radial-gradient(circle at center, rgba(255,255,255,.035), transparent 55%),
    #111;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.workspaceHeader {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: end;
}

.workspaceHeader label,
.panel label {
  display: block;
  margin-bottom: 8px;
  color: var(--accent);
  font-size: 11px;
  letter-spacing: .22em;
  font-weight: 950;
}

.workspaceHeader input {
  width: 420px;
  background: #050505;
  color: white;
  border: 1px solid rgba(255,255,255,.14);
  padding: 12px;
  outline: none;
  font-weight: 900;
  letter-spacing: .08em;
}

.workspaceHeader input:focus {
  border-color: var(--accent);
}

.statusPill {
  border: 1px solid rgba(255,255,255,.14);
  color: var(--accent);
  padding: 12px 16px;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: .16em;
}

.canvas {
  flex: 1;
  min-height: 0;
  border: 1px solid rgba(255,255,255,.12);
  background:
    linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px),
    #202020;
  background-size: 36px 36px;
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.canvas.locked {
  border-color: #ff3131;
}

.imageWrapper {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  position: relative;
}

.imageWrapper img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.modeTag {
  position: absolute;
  top: 20px;
  left: 20px;
  background: var(--accent);
  color: #020202;
  padding: 8px 12px;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: .14em;
}

.emptyCanvas {
  text-align: center;
  letter-spacing: .2em;
  font-weight: 950;
  opacity: .7;
}

.emptyCanvas span {
  color: var(--accent);
  font-size: 11px;
}

.bottomConsole {
  display: flex;
  gap: 24px;
  border: 1px solid rgba(255,255,255,.1);
  background: rgba(0,0,0,.55);
  padding: 12px 14px;
  font-size: 11px;
  letter-spacing: .12em;
  color: rgba(255,255,255,.7);
}

.bottomConsole b {
  color: var(--accent);
}

.inspector {
  background: #0b0b0b;
  border-left: 1px solid rgba(255,255,255,.1);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.panel {
  border: 1px solid rgba(255,255,255,.1);
  background: rgba(0,0,0,.45);
  padding: 16px;
}

.panel textarea {
  width: 100%;
  height: 116px;
  background: #020202;
  color: white;
  border: 1px solid rgba(255,255,255,.16);
  padding: 12px;
  outline: none;
  resize: none;
}

.panel textarea:focus {
  border-color: var(--accent);
}

.panel textarea.danger {
  border-color: #ff3131;
  color: #ff3131;
}

.warning {
  color: #ff3131;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: .15em;
}

.resonanceBox {
  color: rgba(255,255,255,.7);
  font-size: 13px;
  line-height: 1.45;
}

.resonanceBox b {
  color: var(--accent);
}

.layerPanel {
  flex: 1;
  min-height: 0;
}

.layerStack {
  overflow-y: auto;
  max-height: 220px;
}

.layerItem {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #171717;
  border-left: 3px solid var(--accent);
  padding: 12px;
  margin-bottom: 8px;
  font-size: 12px;
}

.layerItem button {
  background: transparent;
  border: none;
  color: var(--accent);
  cursor: pointer;
}

.actionsPanel {
  display: grid;
  gap: 10px;
}

.actionsPanel button {
  width: 100%;
  padding: 14px;
  border-color: rgba(255,255,255,.14);
}

.actionsPanel .export {
  background: var(--accent);
  color: #020202;
  border-color: var(--accent);
}

.actionsPanel .disabled {
  background: #333;
  color: #777;
  cursor: not-allowed;
}

@media (max-width: 1100px) {
  .editorTopbar {
    grid-template-columns: 1fr;
    height: auto;
    gap: 14px;
    padding: 14px;
  }

  .brandBlock {
    padding-left: 0;
  }

  .topActions {
    justify-content: flex-start;
    padding-right: 0;
  }

  .editorLayout {
    grid-template-columns: 60px 1fr;
  }

  .inspector {
    grid-column: 1 / -1;
    border-left: none;
    border-top: 1px solid rgba(255,255,255,.1);
  }
}
`;