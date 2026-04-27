// PAGE: KROX_SPECIMEN_VAULT.TSX
// MODIFICATION: Removed color-stripping filters; added Glow-Up drop-shadows.
// TAG: // COLOR_SYNC - NEON_GLOW_ACTIVE

"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const KroxVault = () => {
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);

  const handleDownload = () => {
    setIsExtracting(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setExtractionProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExtracting(false);
          setExtractionProgress(0);
          alert("// DATA_EXTRACTION_COMPLETE: Specimen_08_Dossier.pdf moved to secure storage.");
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-black text-lime-500 font-mono p-4 md:p-8 overflow-hidden relative selection:bg-lime-500 selection:text-black">
      {/* // CRT SCANLINE OVERLAY */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-50 opacity-30"></div>

      {/* // HEADER SECTION */}
      <header className="flex flex-col items-center mb-12 animate-[fadeIn_1s_ease-out]">
        <img 
          src="/assets/krox-font.png" 
          alt="KROX" 
          className="w-64 md:w-96 drop-shadow-[0_0_25px_#a3e635] mb-2" // // MODIFICATION: Pure color + Glow
        />
        <div className="flex items-center gap-12 text-[10px] tracking-[0.4em] font-black uppercase">
          <span className="opacity-70">Sector_08</span>
          <img src="/assets/biohazard.png" alt="Bio" className="w-6 h-6 animate-pulse drop-shadow-[0_0_10px_#a3e635]" />
          <span className="opacity-70">Lvl_Omega</span>
        </div>
      </header>

      {/* // MAIN_CONTAINMENT_UNIT */}
      <main className="max-w-6xl mx-auto grid grid-cols-12 gap-6 border-y border-lime-900/40 py-10 relative">
        
        {/* LEFT_TECH_READOUT */}
        <div className="hidden lg:flex col-span-1 border-r border-lime-900/30 text-[9px] [writing-mode:vertical-lr] opacity-40 space-y-8 py-4 tracking-widest uppercase italic">
          <p>CRC_CHECK_77492_SUCCESS</p>
          <p>SHIF_FRAME_SHIELD_ACTIVE</p>
        </div>

        {/* SPECIMEN_DISPLAY_CORE */}
        <div className="col-span-12 lg:col-span-8 relative">
          <div className="border-2 border-lime-500 p-2 bg-lime-950/5 relative overflow-hidden shadow-[0_0_30px_rgba(163,230,53,0.15)]">
             {/* // THE_SPECIMEN: Color Restored & Glowing */}
            <img 
              src="/assets/krox.png" 
              alt="MALAKOR_SPECIMEN" 
              className="w-full h-auto brightness-110 contrast-110 drop-shadow-[0_0_40px_rgba(163,230,53,0.3)]"
            />
            
            {/* SCANNER LINE */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-lime-400 shadow-[0_0_15px_#a3e635] animate-[scan_4s_linear_infinite] z-20"></div>
            
            <div className="absolute bottom-6 right-6 text-[11px] font-black tracking-[0.2em] italic text-lime-400 drop-shadow-[0_0_8px_black]">
              {isExtracting ? `EXTRACTING_INTEL: ${extractionProgress}%` : "SCANNING_BIO_SIGNATURE..."}
            </div>
          </div>
        </div>

        {/* RIGHT_DATA_FIELD */}
        <div className="col-span-12 lg:col-span-3 space-y-8">
          <div className="border border-lime-900 p-3 bg-black/80 shadow-inner">
            <p className="text-[10px] font-black mb-3 border-b border-lime-900 pb-1 tracking-widest uppercase text-lime-700">Live_Biometry_v08</p>
            <div className="h-32 flex items-end gap-1.5 p-1">
               {[60, 85, 45, 95, 70, 88, 55].map((h, i) => (
                 <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-lime-500/30 border-t border-lime-400 animate-[pulse_2s_infinite]"></div>
               ))}
            </div>
          </div>

          <div className="text-[10px] leading-relaxed space-y-3 text-lime-900/80 uppercase font-bold">
            <p className="text-lime-400 tracking-tighter border-l-2 border-lime-500 pl-2">VANGUARD_CLASSIFIED:</p>
            <p className="pl-3">{`> SUB_TYPE: AGGRESSOR`}</p>
            <p className="pl-3">{`> ORIGIN: VANDAL_ARMADA_CORE`}</p>
            <p className="pl-3">{`> THREAT: LVL_CALAMITY`}</p>
          </div>
        </div>
      </main>

      {/* // FOOTER_INTERFACE */}
      <footer className="mt-16 flex flex-col items-center gap-10 pb-24">
        <div className={`text-sm font-black tracking-[0.6em] italic transition-all duration-300 ${isExtracting ? 'text-red-500 animate-pulse' : 'text-lime-500'}`}>
          {isExtracting ? ">>> SYSTEM_OVERRIDE_IN_PROGRESS <<<" : "MALAKOR _ SPECIMEN _ 08"}
        </div>
        
        <div className="relative w-full flex flex-col md:flex-row justify-between items-center max-w-6xl gap-12">
          {/* THE SKULL BADGE */}
          <div className="relative">
            <img 
              src="/assets/krox-skull.png" 
              alt="SKULL_BADGE" 
              className={`w-32 md:w-40 transition-all duration-700 drop-shadow-[0_0_20px_#a3e635] ${isExtracting ? 'scale-125 rotate-12 brightness-200' : 'hover:scale-110'}`} 
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
            <button 
              onClick={handleDownload}
              disabled={isExtracting}
              className={`border-2 px-12 py-4 text-[11px] font-black tracking-[0.4em] uppercase transition-all duration-500 ${
                isExtracting 
                ? 'border-red-600 text-red-600 shadow-[0_0_20px_red]' 
                : 'border-lime-500 hover:bg-lime-500 hover:text-black shadow-[0_0_15px_#a3e635]'
              }`}
            >
              {isExtracting ? "ACCESSING_DATA..." : "Download_Intel"}
            </button>

            <Link href="/">
              <button className="border-2 border-lime-900 px-12 py-4 text-[11px] font-black hover:border-lime-500 hover:text-lime-400 transition-all duration-500 tracking-[0.4em] uppercase bg-black/40">
                Back _ To _ Core
              </button>
            </Link>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes scan { 0% { top: 0%; opacity: 0.8; } 50% { top: 100%; opacity: 1; } 100% { top: 0%; opacity: 0.8; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default KroxVault;