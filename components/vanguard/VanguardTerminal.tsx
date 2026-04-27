"use client";

import { useMemo, useState } from "react";

type PanelMode =
  | "dashboard"
  | "create"
  | "customize"
  | "mirror"
  | "modules"
  | "objectives";

type VanguardTerminalProps = {
  onExit: () => void;
  onOpenEditor: () => void;
};

const themes = [
  { id: "neo", name: "Neo Tokyo", src: "/assets/theme-neo-tokyo.png" },
  {
    id: "desert",
    name: "Desert Wasteland",
    src: "/assets/theme-desert-wasteland.png",
  },
  {
    id: "industrial",
    name: "Industrial Ruins",
    src: "/assets/theme-industrial-ruins.png",
  },
  { id: "hive", name: "Bio-Organic Hive", src: "/assets/theme-bio-hive.png" },
];

const accents = [
  { id: "lime", name: "Lime", value: "#A3E635" },
  { id: "red", name: "Red", value: "#EF4444" },
  { id: "cyan", name: "Cyan", value: "#22D3EE" },
  { id: "violet", name: "Violet", value: "#8B5CF6" },
];

const weakSignals = [
  "just",
  "small",
  "maybe",
  "idk",
  "not sure",
  "nothing crazy",
  "only trying",
];

export default function VanguardTerminal({
  onExit,
  onOpenEditor,
}: VanguardTerminalProps) {
  const dossier = {
    handle: "VANDAL",
    id: "VG-17-A7F8-3XC2",
    className: "SPROUT",
    level: 1,
    clearance: 1,
    sector: "NEO-TOKYO",
    mission:
      "Build a creative identity system that helps users turn sparks into finished work.",
  };

  const [theme, setTheme] = useState(themes[0]);
  const [accent, setAccent] = useState(accents[0]);
  const [panel, setPanel] = useState<PanelMode>("dashboard");
  const [mirrorInput, setMirrorInput] = useState(
    "I’m just trying to make a small graffiti clothing brand"
  );
  const [mirrorResult, setMirrorResult] = useState<string | null>(null);

  const completedObjectives = useMemo(() => {
    let count = 0;
    if (mirrorResult) count++;
    if (theme.id !== "neo" || accent.id !== "lime") count++;
    return count;
  }, [mirrorResult, theme, accent]);

  function runMirror() {
    const cleaned = weakSignals.reduce((text, word) => {
      return text
        .replace(new RegExp(word, "gi"), "")
        .replace(/\s+/g, " ")
        .trim();
    }, mirrorInput);

    setMirrorResult(
      `You are building ${cleaned}. Through the ${dossier.className} lens, this becomes part of your larger mission: ${dossier.mission}`
    );

    setPanel("mirror");
  }

  return (
    <main style={{ ...styles.shell, ["--accent" as any]: accent.value }}>
      <style>{css}</style>

      <section className="terminalGrid">
        <aside className="sidePanel">
          <div className="brandRow">
            <div className="mark">◆</div>
            <div>
              <h1>VANGUARD</h1>
              <p>TERMINAL</p>
            </div>
          </div>

          <button className="escapeButton" onClick={onExit}>
            EXIT TERMINAL →
          </button>

          <div className="worldCard" style={{ backgroundImage: `url(${theme.src})` }}>
            <div className="worldOverlay" />
            <div className="worldContent">
              <label>IDENTITY</label>
              <h2>{dossier.handle}</h2>
              <p>
                {dossier.className} // LEVEL {dossier.level}
              </p>

              <label>SECTOR</label>
              <h3>{dossier.sector}</h3>

              <label>CLEARANCE</label>
              <h3>LEVEL {dossier.clearance}</h3>
            </div>
          </div>

          <div className="controlBox">
            <label>THEME</label>
            <div className="themeGrid">
              {themes.map((item) => (
                <button
                  key={item.id}
                  className={`themeButton ${theme.id === item.id ? "active" : ""}`}
                  style={{ backgroundImage: `url(${item.src})` }}
                  onClick={() => setTheme(item)}
                />
              ))}
            </div>
            <p className="tiny">ACTIVE: {theme.name}</p>
          </div>

          <div className="controlBox">
            <label>ACCENT COLOR</label>
            <div className="accentRow">
              {accents.map((item) => (
                <button
                  key={item.id}
                  className={`accentButton ${accent.id === item.id ? "active" : ""}`}
                  style={{ backgroundColor: item.value }}
                  onClick={() => setAccent(item)}
                  title={item.name}
                />
              ))}
            </div>
          </div>
        </aside>

        <section className="mainPanel">
          <header className="heroPanel">
            <p>WELCOME BACK,</p>
            <h2>{dossier.handle}</h2>
            <span>ID: {dossier.id}</span>
            <span>CLASS: {dossier.className}</span>
            <span>SECTOR: {dossier.sector}</span>
          </header>

          <section className="actionPanel">
            <h3>WHAT DO YOU WANT TO DO?</h3>

            <div className="actionGrid">
              <ActionButton
                title="CREATE"
                icon="✎"
                text="Open the editor entry point and begin your first beta piece."
                button="ENTER CREATE MODE"
                onClick={onOpenEditor}
              />
              <ActionButton
                title="CUSTOMIZE"
                icon="◇"
                text="Change your theme, accent color, and terminal feel."
                button="CUSTOMIZE TERMINAL"
                onClick={() => setPanel("customize")}
              />
              <ActionButton
                title="REFLECT"
                icon="≋"
                text="Run the Silent Mirror and reveal the stronger signal."
                button="RUN MIRROR"
                onClick={runMirror}
              />
            </div>
          </section>

          <DynamicPanel
            panel={panel}
            mirrorInput={mirrorInput}
            setMirrorInput={setMirrorInput}
            runMirror={runMirror}
            mirrorResult={mirrorResult}
            theme={theme.name}
            accent={accent.name}
            onOpenEditor={onOpenEditor}
          />

          <section className="modulePanel">
            <div className="panelHeader">
              <h3>MODULES</h3>
              <button onClick={() => setPanel("modules")}>MANAGE MODULES</button>
            </div>

            <div className="moduleGrid">
              <Module
                title="DASHBOARD"
                text="System Overview"
                active
                onClick={() => setPanel("dashboard")}
              />
              <Module
                title="CREATE"
                text="Start Creating"
                active
                onClick={onOpenEditor}
              />
              <Module
                title="MIRROR"
                text="Reflection Core"
                active={Boolean(mirrorResult)}
                onClick={() => setPanel("mirror")}
              />
              <Module title="AI CORE" text="Clearance Lv. 2" locked />
              <Module title="ARCHIVE" text="Clearance Lv. 3" locked />
              <Module title="COLLAB" text="Clearance Lv. 4" locked />
            </div>
          </section>

          <section className="feedPanel">
            <div className="panelHeader">
              <h3>SIGNAL FEED</h3>
              <span>LIVE FEED ●</span>
            </div>
            <p>
              <b>08:47:12</b> SYSTEM CHECK ........ ALL SYSTEMS NOMINAL
            </p>
            <p>
              <b>08:47:18</b> WELCOME BACK, {dossier.handle}
            </p>
            <p>
              <b>08:47:24</b> CLASS PATTERN DETECTED: {dossier.className}
            </p>
            <p>
              <b>08:47:31</b> TERMINAL THEME: {theme.name}
            </p>
            <p>
              <b>08:47:39</b> MIRROR CORE: {mirrorResult ? "ACTIVE" : "DORMANT"}
            </p>
          </section>
        </section>

        <aside className="rightPanel">
          <InfoBox title="CLEARANCE LEVEL">
            <div className="clearance">
              <strong>{dossier.clearance}</strong>
              <div className="bars">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className={i < 3 ? "filled" : ""} />
                ))}
              </div>
              <em>/ 5</em>
            </div>
            <p>120 XP TO LEVEL 2</p>
          </InfoBox>

          <InfoBox title="ACTIVE OBJECTIVES">
            <Objective
              complete={false}
              title="CREATE YOUR FIRST PIECE"
              text="Open Create Mode and begin something original."
            />
            <Objective
              complete={completedObjectives > 1}
              title="CUSTOMIZE YOUR TERMINAL"
              text="Change your theme or accent color."
            />
            <Objective
              complete={Boolean(mirrorResult)}
              title="RUN YOUR FIRST REFLECTION"
              text="Activate the Silent Mirror."
            />
            <button className="wideButton" onClick={() => setPanel("objectives")}>
              VIEW ALL OBJECTIVES →
            </button>
          </InfoBox>

          <InfoBox title="AI CORE">
            <div className="aiOrb">{mirrorResult ? "◉" : "⌁"}</div>
            <h4>AI CORE [{mirrorResult ? "MIRROR ACTIVE" : "DORMANT"}]</h4>
            <p>
              Learning your patterns. Preparing resonance layer for activation.
            </p>
            <button className="wideButton" onClick={runMirror}>
              ACTIVATE MIRROR
            </button>
          </InfoBox>

          <InfoBox title="SYSTEM STATUS">
            <p>
              <b>●</b> ALL SYSTEMS OPERATIONAL
            </p>
          </InfoBox>
        </aside>
      </section>
    </main>
  );
}

function ActionButton({ title, icon, text, button, onClick }: any) {
  return (
    <article className="actionCard">
      <div className="actionIcon">{icon}</div>
      <h4>{title}</h4>
      <p>{text}</p>
      <button onClick={onClick}>{button} →</button>
    </article>
  );
}

function DynamicPanel({
  panel,
  mirrorInput,
  setMirrorInput,
  runMirror,
  mirrorResult,
  theme,
  accent,
  onOpenEditor,
}: any) {
  if (panel === "create") {
    return (
      <section className="dynamicPanel">
        <h3>CREATE MODE</h3>
        <p>
          This beta entry point connects directly to the editor so the user can
          begin their first project.
        </p>
        <button onClick={onOpenEditor}>OPEN EDITOR ROUTE →</button>
      </section>
    );
  }

  if (panel === "customize") {
    return (
      <section className="dynamicPanel">
        <h3>CUSTOMIZE TERMINAL</h3>
        <p>
          Active theme: <b>{theme}</b>
        </p>
        <p>
          Active accent: <b>{accent}</b>
        </p>
        <p>
          Use the left panel controls to change the visual identity of your
          terminal.
        </p>
      </section>
    );
  }

  if (panel === "modules") {
    return (
      <section className="dynamicPanel">
        <h3>MANAGE MODULES</h3>
        <p>
          Beta modules are dashboard, create, mirror, objectives, and signal
          feed. Locked modules tease post-beta growth.
        </p>
      </section>
    );
  }

  if (panel === "objectives") {
    return (
      <section className="dynamicPanel">
        <h3>OBJECTIVE LOG</h3>
        <p>
          Complete your first creation, customize your terminal, and run your
          first reflection to finish beta onboarding.
        </p>
      </section>
    );
  }

  return (
    <section className="dynamicPanel mirrorPanel">
      <h3>SILENT MIRROR</h3>
      <textarea
        value={mirrorInput}
        onChange={(e) => setMirrorInput(e.target.value)}
      />
      <button onClick={runMirror}>REFLECT SIGNAL →</button>

      {mirrorResult && (
        <div className="mirrorGrid">
          <div>
            <h4>RAW SIGNAL</h4>
            <p>{mirrorInput}</p>
          </div>
          <div>
            <h4>RADIANT REFLECTION</h4>
            <p>{mirrorResult}</p>
            <strong>NEXT MOVE: CREATE THE FIRST VISIBLE PROOF.</strong>
          </div>
        </div>
      )}
    </section>
  );
}

function Module({ title, text, active, locked, onClick }: any) {
  return (
    <button
      className={`moduleCard ${locked ? "locked" : ""}`}
      onClick={onClick}
      disabled={locked}
    >
      <span>{active ? "ACTIVE" : locked ? "LOCKED" : "READY"}</span>
      <h4>{title}</h4>
      <p>{text}</p>
    </button>
  );
}

function InfoBox({ title, children }: any) {
  return (
    <section className="infoBox">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Objective({ title, text, complete }: any) {
  return (
    <div className="objective">
      <h4>
        {complete ? "✓" : "○"} {title}
      </h4>
      <p>{text}</p>
    </div>
  );
}

const styles = {
  shell: {
    minHeight: "100vh",
    background: "#020202",
    color: "#f4f4f5",
    padding: "18px",
    fontFamily: "Arial, Helvetica, sans-serif",
  },
};

const css = `
.terminalGrid {
  display: grid;
  grid-template-columns: 310px minmax(680px, 1fr) 360px;
  gap: 16px;
  max-width: 1760px;
  margin: 0 auto;
}

.sidePanel, .mainPanel, .rightPanel {
  min-width: 0;
}

.sidePanel, .heroPanel, .actionPanel, .dynamicPanel, .modulePanel, .feedPanel, .infoBox, .controlBox {
  background: rgba(0,0,0,.82);
  border: 1px solid rgba(163,230,53,.25);
  box-shadow: 0 0 30px rgba(0,0,0,.65);
}

.brandRow {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border: 1px solid rgba(163,230,53,.25);
  margin-bottom: 14px;
}

.brandRow h1 {
  margin: 0;
  font-size: 28px;
  line-height: 1;
  font-weight: 900;
}

.brandRow p, label {
  color: var(--accent);
  letter-spacing: .28em;
  font-size: 12px;
  font-weight: 900;
}

.mark {
  color: var(--accent);
  font-size: 34px;
}

.escapeButton {
  width: 100%;
  margin-bottom: 14px;
  border-color: rgba(255,255,255,.25);
  color: #aaa;
}

.escapeButton:hover {
  border-color: var(--accent);
  color: #020202;
  background: var(--accent);
}

.worldCard {
  height: 520px;
  position: relative;
  background-size: cover;
  background-position: center;
  overflow: hidden;
}

.worldOverlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,.25), rgba(0,0,0,.2), rgba(0,0,0,.92));
}

.worldContent {
  position: relative;
  z-index: 2;
  padding: 18px;
}

.worldContent h2 {
  margin: 12px 0 4px;
  font-size: 25px;
}

.worldContent h3 {
  margin: 6px 0 24px;
}

.controlBox {
  margin-top: 14px;
  padding: 15px;
}

.themeGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 12px;
}

.themeButton {
  height: 72px;
  border: 2px solid rgba(255,255,255,.18);
  background-size: cover;
  background-position: center;
  cursor: pointer;
}

.themeButton.active {
  border-color: var(--accent);
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 40%, transparent);
}

.accentRow {
  display: flex;
  gap: 14px;
  margin-top: 14px;
}

.accentButton {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 3px solid rgba(255,255,255,.25);
  cursor: pointer;
}

.accentButton.active {
  border-color: white;
  box-shadow: 0 0 16px var(--accent);
}

.tiny {
  color: #aaa;
  font-size: 11px;
  letter-spacing: .12em;
}

.mainPanel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.heroPanel {
  padding: 24px;
}

.heroPanel p {
  margin: 0;
  letter-spacing: .3em;
  color: #aaa;
}

.heroPanel h2 {
  font-size: 58px;
  margin: 6px 0 12px;
  line-height: .95;
}

.heroPanel span {
  margin-right: 22px;
  color: #aaa;
  font-size: 12px;
  letter-spacing: .16em;
}

.actionPanel, .dynamicPanel, .modulePanel, .feedPanel, .infoBox {
  padding: 18px;
}

h3 {
  margin: 0 0 16px;
  letter-spacing: .25em;
  font-size: 14px;
}

.actionGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.actionCard {
  border: 1px solid rgba(255,255,255,.14);
  padding: 22px;
  background: rgba(10,10,10,.9);
  text-align: center;
}

.actionIcon {
  color: var(--accent);
  font-size: 44px;
  margin-bottom: 12px;
}

.actionCard h4 {
  color: var(--accent);
  font-size: 19px;
}

.actionCard p {
  min-height: 54px;
  color: #cfcfcf;
  line-height: 1.45;
}

button {
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
  padding: 11px 14px;
  font-weight: 900;
  letter-spacing: .14em;
  cursor: pointer;
}

button:hover {
  background: var(--accent);
  color: #020202;
}

button:disabled {
  cursor: not-allowed;
}

textarea {
  width: 100%;
  min-height: 98px;
  background: #050505;
  color: white;
  border: 1px solid rgba(255,255,255,.22);
  padding: 14px;
  margin-bottom: 12px;
  resize: vertical;
}

.mirrorGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;
}

.mirrorGrid > div {
  border: 1px solid rgba(255,255,255,.14);
  padding: 16px;
}

.mirrorGrid h4 {
  color: var(--accent);
  letter-spacing: .2em;
}

.mirrorGrid strong {
  display: block;
  color: var(--accent);
  margin-top: 12px;
  letter-spacing: .16em;
}

.panelHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.moduleGrid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.moduleCard {
  text-align: left;
  min-height: 130px;
  border-color: rgba(255,255,255,.18);
  color: white;
}

.moduleCard span {
  color: #020202;
  background: var(--accent);
  padding: 3px 6px;
  font-size: 10px;
}

.moduleCard h4 {
  margin-top: 24px;
}

.moduleCard.locked {
  opacity: .45;
  border-style: dashed;
}

.feedPanel p {
  font-size: 13px;
  color: #ccc;
}

.feedPanel b, .infoBox b {
  color: var(--accent);
}

.rightPanel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.clearance {
  display: flex;
  align-items: center;
  gap: 14px;
}

.clearance strong {
  font-size: 48px;
}

.bars {
  display: flex;
  gap: 5px;
}

.bars span {
  width: 22px;
  height: 12px;
  background: #222;
}

.bars span.filled {
  background: var(--accent);
}

.objective {
  border-bottom: 1px solid rgba(255,255,255,.12);
  padding: 12px 0;
}

.objective h4 {
  margin: 0;
  font-size: 13px;
}

.objective p {
  color: #aaa;
  font-size: 13px;
}

.wideButton {
  width: 100%;
  margin-top: 12px;
}

.aiOrb {
  width: 110px;
  height: 110px;
  border: 1px solid var(--accent);
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: var(--accent);
  font-size: 42px;
  margin-bottom: 14px;
  box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 25%, transparent);
}

@media (max-width: 1300px) {
  .terminalGrid {
    grid-template-columns: 280px 1fr;
  }

  .rightPanel {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .actionGrid {
    grid-template-columns: 1fr;
  }

  .moduleGrid {
    grid-template-columns: repeat(3, 1fr);
  }
}
`;