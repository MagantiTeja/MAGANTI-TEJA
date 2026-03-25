import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "Neon Drive (AI Synthwave)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "Cyberpunk City (AI Darksynth)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "Digital Dreams (AI Chillwave)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-md border border-neon-purple/50 rounded-xl p-6 shadow-[0_0_30px_rgba(176,38,255,0.15)] w-full max-w-md flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-full bg-neon-purple/20 text-neon-purple ${isPlaying ? 'animate-pulse shadow-[0_0_15px_rgba(176,38,255,0.5)]' : ''}`}>
            <Music size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] truncate max-w-[200px]">
              {currentTrack.title}
            </h3>
            <p className="text-neon-cyan text-sm font-mono">AI Generated Track</p>
          </div>
        </div>
        
        {/* Fake Visualizer */}
        <div className="flex items-end gap-1 h-8">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="w-1.5 bg-neon-cyan rounded-t-sm transition-all duration-100"
              style={{ 
                height: isPlaying ? `${Math.random() * 100}%` : '10%',
                boxShadow: isPlaying ? '0 0 8px rgba(0,243,255,0.8)' : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-neon-purple to-neon-pink transition-all duration-300 ease-linear"
          style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(255,0,255,0.8)' }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2 text-gray-400">
          <button onClick={() => setIsMuted(!isMuted)} className="hover:text-neon-cyan transition-colors">
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-20 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
          />
        </div>

        <div className="flex items-center gap-4">
          <button onClick={handlePrev} className="text-gray-300 hover:text-neon-pink transition-colors drop-shadow-[0_0_5px_rgba(255,0,255,0)] hover:drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]">
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button 
            onClick={togglePlay} 
            className="w-12 h-12 flex items-center justify-center rounded-full bg-neon-pink text-black hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,0,255,0.6)]"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="text-gray-300 hover:text-neon-pink transition-colors drop-shadow-[0_0_5px_rgba(255,0,255,0)] hover:drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]">
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
    </div>
  );
}
