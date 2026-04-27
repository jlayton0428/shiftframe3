"use client";

import React, { useState, useRef } from "react";

// // ADDED: Prop type for onVanguard to trigger the portal
interface LandingProps {
  onStart: (file?: File, vibe?: string) => void;
  onVanguard: () => void; 
}

const VIBES = [
  { id: 'vandal', label: 'Vandal', color: '#ff0000', tag: 'Aggressive/Mono' },
  { id: 'cyber', label: 'Cyber', color: '#10cfcf', tag: 'Technical/Neon' },
  { id: 'void', label: 'Void', color: '#ffffff', tag: 'Minimal/Dark' }
];

export default function LandingPage({ onStart, onVanguard }: LandingProps) {
  const [selectedVibe, setSelectedVibe] = useState('cyber');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeColor = VIBES.find(v => v.id === selectedVibe)?.color;

  return (
    <main style={{...styles.page, borderTop: `8px solid ${activeColor}`}}>
      <header style={styles.header}>
        <div style={styles.brandBlock}>
          <div style={{...styles.wordmark, color: activeColor}}>SHIFTFRAME</div>
        </div>

        <div style={styles.vibeSelector}>
          <p style={styles.tagline}>CHOOSE YOUR DNA</p>
          <div style={styles.vibeGrid}>
            {VIBES.map(v => (
              <button 
                key={v.id} 
                onClick={() => setSelectedVibe(v.id)}
                style={{
                  ...styles.vibeBtn, 
                  borderColor: selectedVibe === v.id ? v.color : '#333',
                  color: selectedVibe === v.id ? '#000' : '#888',
                  background: selectedVibe === v.id ? v.color : '#1a1a1a'
                }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.ctaRow}>
          <button onClick={() => onStart(undefined, selectedVibe)} style={{...styles.btn, background: activeColor, color: '#000'}}>
            Open Editor →
          </button>
          <button onClick={() => fileInputRef.current?.click()} style={{...styles.btn, background: '#fff', color: '#000'}}>
            Upload Asset
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={(e) => onStart(e.target.files?.[0], selectedVibe)} 
            style={{display:'none'}} 
            accept="image/*"
          />
        </div>
      </header>

      {/* // BOLTED ON: THE VANGUARD BRIDGE FOOTER */}
      <footer style={styles.footer}>
        <button 
          onClick={onVanguard}
          style={styles.vanguardTrigger}
        >
          [ Access_Vanguard_Portal ]
        </button>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: "100vh", padding: "60px 20px", background: "#0a0a0a", color: "#fff", fontFamily: "sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: 'space-between' },
  header: { width: "100%", maxWidth: 800, textAlign: "center", marginTop: '10vh' },
  brandBlock: { marginBottom: "40px" },
  wordmark: { fontWeight: 900, fontSize: "clamp(40px, 8vw, 80px)", letterSpacing: "0.1em", transition: '0.3s' },
  vibeSelector: { marginBottom: "40px" },
  tagline: { fontSize: "12px", letterSpacing: "0.3em", opacity: 0.6, marginBottom: "15px" },
  vibeGrid: { display: "flex", gap: "10px", justifyContent: "center" },
  vibeBtn: { padding: "12px 24px", borderRadius: "4px", cursor: "pointer", fontWeight: 800, border: "2px solid", transition: '0.2s' },
  ctaRow: { display: "flex", gap: "15px", justifyContent: "center" },
  btn: { padding: "15px 30px", borderRadius: "4px", fontWeight: 900, cursor: "pointer", border: "none" },
  
  // // MODIFICATION: Added Footer and Tactical Button Styles
  footer: { paddingBottom: "40px" },
  vanguardTrigger: { 
    background: 'transparent', 
    border: '1px solid rgba(163, 230, 53, 0.2)', 
    color: 'rgba(163, 230, 53, 0.5)', 
    padding: '8px 20px', 
    fontSize: '10px', 
    letterSpacing: '0.5em', 
    cursor: 'pointer',
    fontFamily: 'monospace',
    transition: '0.3s'
  }
};