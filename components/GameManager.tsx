import React, { useState } from 'react';
import { Game } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface GameManagerProps {
  games: Game[];
  onAddGame: (game: Game) => void;
  onRemoveGame: (id: string) => void;
  onClose: () => void;
}

const GameManager: React.FC<GameManagerProps> = ({ games, onAddGame, onRemoveGame, onClose }) => {
  const [newGame, setNewGame] = useState<Partial<Game>>({
    name: '',
    url: '',
    color: '#3b82f6',
    icon: 'Dice1',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGame.name || !newGame.url) return;

    const game: Game = {
      id: crypto.randomUUID(),
      name: newGame.name,
      url: newGame.url,
      color: newGame.color || '#3b82f6',
      icon: 'Dice1',
      description: newGame.description || 'New Custom Game'
    };

    onAddGame(game);
    setNewGame({ name: '', url: '', color: '#3b82f6', icon: 'Dice1', description: '' });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-4xl bg-arcade-panel border border-neon-pink rounded-xl shadow-[0_0_40px_rgba(188,19,254,0.2)] overflow-hidden flex flex-col md:flex-row max-h-[85vh]" onClick={e => e.stopPropagation()}>
        
        {/* Form Section */}
        <div className="p-6 md:w-1/3 border-b md:border-b-0 md:border-r border-white/10 bg-slate-900/50">
          <h2 className="text-2xl font-orbitron text-neon-pink mb-6">ADD GAME</h2>
          <form onSubmit={handleSubmit} className="space-y-4 font-rajdhani">
            <div>
              <label className="block text-gray-400 mb-1">Game Name</label>
              <input 
                required
                type="text" 
                value={newGame.name}
                onChange={e => setNewGame({...newGame, name: e.target.value})}
                className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white focus:border-neon-pink outline-none"
                placeholder="e.g. Space Invaders"
              />
            </div>
            <div>
              <label className="block text-gray-400 mb-1">URL</label>
              <input 
                required
                type="url" 
                value={newGame.url}
                onChange={e => setNewGame({...newGame, url: e.target.value})}
                className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white focus:border-neon-pink outline-none"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Slice Color</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={newGame.color}
                  onChange={e => setNewGame({...newGame, color: e.target.value})}
                  className="h-10 w-10 rounded cursor-pointer bg-transparent border-none"
                />
                <span className="text-xs text-gray-500 self-center">{newGame.color}</span>
              </div>
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Description</label>
              <textarea 
                value={newGame.description}
                onChange={e => setNewGame({...newGame, description: e.target.value})}
                className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white focus:border-neon-pink outline-none h-20"
                placeholder="Short description..."
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-neon-pink text-white font-bold py-2 rounded hover:bg-fuchsia-600 transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <Plus size={18} /> ADD SLICE
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="p-6 md:w-2/3 flex flex-col overflow-hidden bg-arcade-panel">
          <div className="flex justify-between items-center mb-4">
             <h2 className="text-xl font-orbitron text-white">ACTIVE GAMES ({games.length})</h2>
             <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
          </div>
          
          <div className="overflow-y-auto flex-1 space-y-2 pr-2">
            {games.map(game => (
              <div key={game.id} className="flex items-center justify-between p-3 bg-slate-800 rounded border border-white/5 hover:border-neon-blue/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full shadow-lg" style={{ backgroundColor: game.color }}></div>
                  <div>
                    <div className="font-bold text-white">{game.name}</div>
                    <div className="text-xs text-gray-500 truncate max-w-[200px]">{game.url}</div>
                  </div>
                </div>
                {games.length > 2 && (
                  <button 
                    onClick={() => onRemoveGame(game.id)}
                    className="text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded transition-colors"
                    title="Remove Game"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
            {games.length <= 2 && (
              <p className="text-yellow-500 text-sm text-center mt-4 bg-yellow-500/10 p-2 rounded">
                Minimum 2 games required to spin.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default GameManager;