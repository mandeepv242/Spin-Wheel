import React from 'react';
import { Game } from '../types';
import { Play, X, Gamepad2, Car, Rocket, Puzzle, Ghost, Gem, Sword, Dice1 } from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Car, Rocket, Puzzle, Ghost, Gem, Sword, Dice1
};

interface GamesListModalProps {
  games: Game[];
  onClose: () => void;
  onPlay: (game: Game) => void;
}

const GamesListModal: React.FC<GamesListModalProps> = ({ games, onClose, onPlay }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-md p-4" onClick={onClose}>
      <div className="w-full max-w-5xl bg-arcade-panel border border-neon-pink rounded-xl shadow-[0_0_50px_rgba(188,19,254,0.15)] overflow-hidden flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-arcade-panel border-b border-white/10 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <Gamepad2 className="text-neon-pink w-8 h-8" />
            <h2 className="text-3xl font-orbitron text-white font-bold tracking-wider">AVAILABLE GAMES</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl cursor-pointer bg-transparent border-none"
          >
            <X size={32} />
          </button>
        </div>

        {/* Games Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => {
            const Icon = ICON_MAP[game.icon || 'Dice1'] || Gamepad2;
            return (
              <div 
                key={game.id} 
                className="bg-slate-800/40 border border-white/5 rounded-xl p-5 flex flex-col hover:bg-slate-800 hover:border-white/20 transition-all group relative overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className="absolute top-0 left-0 w-full h-1 opacity-50" style={{ backgroundColor: game.color }}></div>
                
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-slate-900 shadow-inner text-white" style={{ color: game.color }}>
                    <Icon size={28} />
                  </div>
                  <div className="px-2 py-1 rounded bg-white/5 text-[10px] font-orbitron text-gray-400 border border-white/5">
                    BROWSER GAME
                  </div>
                </div>

                <h3 className="font-orbitron font-bold text-white text-xl mb-2 tracking-wide group-hover:text-neon-blue transition-colors">
                  {game.name}
                </h3>
                
                <p className="text-gray-400 text-sm font-rajdhani mb-6 flex-1 leading-relaxed">
                  {game.description || "Test your skills in this probability based challenge."}
                </p>

                <button
                  onClick={() => onPlay(game)}
                  className="w-full py-3 bg-slate-700 hover:bg-neon-green hover:text-black text-white font-bold rounded-lg border border-white/10 hover:border-neon-green transition-all flex items-center justify-center gap-2 uppercase tracking-widest font-orbitron text-sm shadow-lg"
                >
                  <Play size={16} fill="currentColor" /> PLAY NOW
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GamesListModal;