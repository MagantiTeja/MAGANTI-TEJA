import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col items-center justify-center py-12 px-4">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-cyan/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="mb-8 text-center z-10">
        <h1 
          className="text-7xl md:text-9xl font-digital tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] glitch-text uppercase"
          data-text="CYBERSNAKE"
        >
          CYBERSNAKE
        </h1>
        <p 
          className="text-neon-cyan font-digital mt-4 tracking-[0.3em] text-xl md:text-2xl glitch-text-sub uppercase"
          data-text="RETRO ARCADE // BEATS EDITION"
        >
          RETRO ARCADE // BEATS EDITION
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col xl:flex-row items-center justify-center gap-12 w-full max-w-6xl z-10">
        
        {/* Left/Center: Game */}
        <div className="flex-1 flex justify-center">
          <SnakeGame />
        </div>

        {/* Right/Bottom: Music Player */}
        <div className="flex flex-col items-center xl:items-start gap-6 w-full max-w-md">
          <div className="w-full">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
              <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse shadow-[0_0_8px_rgba(255,0,255,0.8)]"></span>
              NOW PLAYING
            </h2>
            <MusicPlayer />
          </div>
          
          <div className="w-full bg-gray-900/40 border border-gray-800 rounded-xl p-5 backdrop-blur-sm">
            <h3 className="text-neon-cyan font-mono text-sm mb-2">SYSTEM STATUS</h3>
            <ul className="text-gray-400 text-xs font-mono space-y-2">
              <li className="flex justify-between"><span>AUDIO_ENGINE:</span> <span className="text-neon-green">ONLINE</span></li>
              <li className="flex justify-between"><span>GAME_LOOP:</span> <span className="text-neon-green">ACTIVE</span></li>
              <li className="flex justify-between"><span>AESTHETIC:</span> <span className="text-neon-pink">MAXIMUM</span></li>
            </ul>
          </div>
        </div>

      </main>
    </div>
  );
}
