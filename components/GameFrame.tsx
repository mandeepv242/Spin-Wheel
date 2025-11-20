import React from 'react';
import { Game } from '../types';
import { ArrowLeft, ExternalLink, AlertCircle } from 'lucide-react';

interface GameFrameProps {
  game: Game;
  onBack: () => void;
}

const GameFrame: React.FC<GameFrameProps> = ({ game, onBack }) => {
  return (
    <div className="fixed inset-0 z-[200] bg-slate-900 flex flex-col animate-in fade-in duration-500">
      {/* Header / Toolbar */}
      <div className="h-16 bg-slate-900 border-b border-neon-blue/30 flex items-center justify-between px-4 shadow-[0_0_20px_rgba(0,0,0,0.5)] relative z-20">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 bg-slate-800 hover:bg-neon-blue/10 border border-slate-700 hover:border-neon-blue text-neon-blue hover:text-white transition-all px-4 py-2 rounded-full font-orbitron font-bold text-sm md:text-base"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
          RETURN TO WHEEL
        </button>
        
        <div className="flex flex-col items-center mx-2">
          <span className="font-orbitron text-white font-bold truncate max-w-[150px] md:max-w-md text-sm md:text-lg tracking-wide">
            {game.name}
          </span>
          <span className="text-[10px] text-gray-500 font-mono hidden md:block">PLAYING NOW</span>
        </div>

        <a 
          href={game.url} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 text-gray-400 hover:text-white text-xs md:text-sm bg-white/5 hover:bg-white/10 px-3 py-2 rounded transition-colors"
          title="Open in new tab if game doesn't load"
        >
          <span className="hidden md:inline">Open Externally</span>
          <ExternalLink size={14} />
        </a>
      </div>

      {/* Iframe Container */}
      <div className="flex-1 relative w-full h-full bg-black overflow-hidden">
        {/* Fallback background in case iframe fails or is loading */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 z-0 p-8 text-center">
          <div className="w-16 h-16 mb-4 rounded-full bg-slate-800 flex items-center justify-center animate-pulse">
             <ExternalLink className="text-slate-600" />
          </div>
          <p className="mb-2 font-orbitron text-xl text-white">Loading Game...</p>
          <div className="max-w-md bg-slate-800/80 p-4 rounded-lg border border-white/10 backdrop-blur-sm">
            <div className="flex items-start gap-3 text-left">
              <AlertCircle className="text-yellow-500 shrink-0 mt-1" size={20} />
              <div className="text-sm text-gray-300 space-y-2">
                <p>If the screen remains blank or grey, this game site might prevent being embedded inside our Hub.</p>
                <p>
                  <strong className="text-white">Don't worry!</strong> You can still play by clicking the <span className="text-white border-b border-white/30">Open Externally</span> button in the top right corner.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <iframe 
          src={game.url} 
          className="absolute inset-0 w-full h-full z-10 bg-transparent"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; gamepad"
          allowFullScreen
          sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-presentation"
        />
      </div>
    </div>
  );
};

export default GameFrame;