"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Project = {
  id: string;
  title: string;
  userId: string;
};

export default function ArmadaVision() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const SUPABASE_URL = "https://ourefmnnobeglewkcnpq.supabase.co";
  const K = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im91cmVmbW5ub2JlZ2xld2tjbnBxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTgxNTIsImV4cCI6MjA4OTI3NDE1Mn0.b2dTqaj1WQ7j44hMEdIR8qMinO_tdjybWOrQUDwQncI";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/project?select=*`, {
          method: 'GET',
          headers: {
            'apikey': K,
            'Authorization': `Bearer ${K}`,
            'Content-Type': 'application/json'
          }
        });
        const data = await res.json();
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Supabase Sync Failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-[#020202] text-white p-6 md:p-16 font-mono relative overflow-hidden flex flex-col items-center">
      
      {/* // SACRED FEATURE: THE ODD_BACKGROUND // */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-25">
        <img 
          src="/assets/odd.png" 
          alt="ritual-background" 
          className="w-full h-full object-cover grayscale brightness-50"
          style={{ filter: 'grayscale(100%) brightness(35%) sepia(100%) hue-rotate(-50deg) saturate(600%)' }}
        />
      </div>

      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-50 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      {/* // MODIFICATION: LOCKED WIDTH FOR HEADER INTEGRITY // */}
      <header className="relative z-10 border-b-8 border-red-600 pb-14 mb-24 w-full max-w-[1400px]">
        <h1 className="text-8xl md:text-9xl font-black uppercase tracking-[-0.08em] italic text-red-600 leading-[0.8] animate-pulse">
          Vandal<br/>Armada
        </h1>
        <div className="mt-10 flex justify-between items-center">
          <p className="text-[11px] tracking-[1.5em] text-gray-700 uppercase font-black italic">Workspace_v1.0_Glitched</p>
          <span className="text-red-900 text-[11px] uppercase font-bold tracking-widest">Malakor_Engine_Live</span>
        </div>
      </header>

      {/* // MODIFICATION: GRID LOCKDOWN // */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1400px] relative z-10">
        
        {/* // SACRED FEATURE: THE KROX GATEWAY // */}
        <Link href="/specimen/krox" className="block h-full">
          <div className="group relative bg-black p-10 border border-lime-500/30 hover:border-lime-500 cursor-crosshair overflow-hidden transition-all duration-100 shadow-[0_0_20px_rgba(163,230,53,0.1)] h-full min-h-[320px] flex flex-col justify-between">
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="absolute inset-0 bg-lime-950/20 animate-pulse"></div>
              <div className="absolute top-0 left-0 w-full h-[2px] bg-lime-400 animate-[glitch-line_2.5s_linear_infinite]"></div>
            </div>
            <div className="relative z-10">
              <p className="text-[9px] text-lime-900 uppercase font-black group-hover:text-lime-400">Fragment_ID: SPECIMEN_08</p>
              <h3 className="text-5xl font-black uppercase italic mt-8 mb-16 leading-none group-hover:animate-[jitter_0.2s_infinite] group-hover:text-lime-400 group-hover:drop-shadow-[3px_0_lime,-3px_0_green]">
                KROX
              </h3>
            </div>
            <div className="relative z-10 border-t border-white/10 pt-6 flex justify-between items-center">
              <span className="text-[9px] text-lime-900 uppercase italic font-bold">Status: Level_Omega</span>
              <div className="w-3 h-3 bg-lime-600 group-hover:bg-lime-400 group-hover:shadow-[0_0_15px_lime]"></div>
            </div>
          </div>
        </Link>

        {/* DYNAMIC SUPABASE PROJECTS */}
        {!loading && projects.map((project) => (
          <div key={project.id} className="group relative bg-black p-10 border border-white/5 cursor-crosshair overflow-hidden transition-all duration-100 hover:border-red-600/50 min-h-[320px] flex flex-col justify-between">
             <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 bg-red-950/20 animate-pulse"></div>
                <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500 animate-[glitch-line_2.5s_linear_infinite]"></div>
              </div>
              <div className="relative z-10">
                <p className="text-[9px] text-gray-800 uppercase font-black group-hover:text-red-900">Fragment_ID: {project.id.slice(0, 8)}</p>
                <h3 className="text-5xl font-black uppercase italic mt-8 mb-16 leading-none group-hover:animate-[jitter_0.2s_infinite] group-hover:text-red-500 group-hover:drop-shadow-[3px_0_red,-3px_0_blue]">
                  {project.title}
                </h3>
              </div>
              <div className="relative z-10 border-t border-white/10 pt-6 flex justify-between items-center">
                <span className="text-[9px] text-gray-600 uppercase italic font-bold">Status: Secure</span>
                <div className="w-3 h-3 bg-red-600 group-hover:bg-red-400 group-hover:shadow-[0_0_15px_red]"></div>
              </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes jitter {
          0% { transform: translate(0); }
          25% { transform: translate(1px, -1px); }
          50% { transform: translate(-1px, 1px); }
          75% { transform: translate(1px, 1px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-line {
          0% { top: -10%; }
          100% { top: 110%; }
        }
      `}</style>
    </div>
  );
} // // MODIFICATION: FIXED MISSING TERMINAL BRACE