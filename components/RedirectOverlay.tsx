import React, { useEffect, useState } from 'react';
import { Game } from '../types';
import { ExternalLink, Play } from 'lucide-react';

interface RedirectOverlayProps {
  game: Game;
  onCancel: () => void;
  onComplete: () => void;
}

const RedirectOverlay: React.FC<RedirectOverlayProps> = ({ game, onCancel, onComplete }) => {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handlePlayNow = () => {
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-arcade-panel border-2 border-neon-green rounded-2xl shadow-[0_0_100px_rgba(34,197,94,0.4)] p-8 text-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon-green/10 blur-3xl rounded-full animate-pulse"></div>

        <h2 className="text-neon-green font-orbitron text-xl tracking-widest mb-2 uppercase">We have a Winner!</h2>
        
        <h1 className="text-4xl md:text-5xl font-black text-white font-orbitron mb-6 drop-shadow-lg">
          {game.name}
        </h1>

        <div className="relative z-10 space-y-6">
          <div className="text-6xl font-black text-white font-orbitron tabular-nums">
            {countdown > 0 ? countdown : <Play size={60} className="mx-auto animate-pulse text-neon-green" />}
          </div>
          
          <p className="text-gray-400">Launching game environment...</p>

          <div className="flex flex-col gap-3">
            <button 
              onClick={handlePlayNow}
              className="bg-neon-green text-black font-bold py-3 px-6 rounded hover:bg-green-400 transition-transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Play size={20} fill="black" /> PLAY NOW
            </button>
            
            <button 
              onClick={onCancel}
              className="text-gray-500 hover:text-white text-sm underline decoration-gray-600 underline-offset-4"
            >
              Cancel & Spin Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedirectOverlay;