import React, { useState, useEffect } from 'react';
import { Trophy, Clock, User } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  onClose: () => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ entries, onClose }) => {
  // Sort entries by score descending
  const sortedEntries = [...entries].sort((a, b) => b.score - a.score);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-arcade-panel border border-neon-yellow rounded-xl shadow-[0_0_40px_rgba(255,230,0,0.2)] overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-yellow-900/50 to-arcade-panel border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Trophy className="text-neon-yellow w-8 h-8" />
            <h2 className="text-3xl font-orbitron text-white font-bold tracking-wider">GLOBAL HALL OF FAME</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 p-4 bg-slate-900/50 text-xs md:text-sm font-orbitron text-neon-blue uppercase tracking-widest border-b border-white/5">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-4">Player</div>
          <div className="col-span-3 text-right">Score</div>
          <div className="col-span-4 text-right">Game</div>
        </div>

        {/* List */}
        <div className="overflow-y-auto flex-1 p-0 scrollbar-thin scrollbar-thumb-gray-700">
          {sortedEntries.length === 0 ? (
            <div className="p-8 text-center text-gray-500 font-rajdhani text-lg">
              No scores recorded yet. Be the first to conquer the wheel!
            </div>
          ) : (
            sortedEntries.map((entry, idx) => (
              <div 
                key={entry.id} 
                className={`grid grid-cols-12 gap-2 p-4 border-b border-white/5 hover:bg-white/5 transition-colors font-rajdhani text-lg items-center ${idx < 3 ? 'text-white' : 'text-gray-300'}`}
              >
                <div className="col-span-1 text-center font-bold">
                  {idx === 0 && '🥇'}
                  {idx === 1 && '🥈'}
                  {idx === 2 && '🥉'}
                  {idx > 2 && idx + 1}
                </div>
                <div className="col-span-4 font-bold truncate flex items-center gap-2">
                  <User size={16} className="text-gray-500" />
                  {entry.playerName}
                </div>
                <div className="col-span-3 text-right text-neon-green font-mono font-bold">
                  {entry.score.toLocaleString()}
                </div>
                <div className="col-span-4 text-right text-gray-400 text-sm truncate">
                  {entry.gameName}
                  <div className="text-[10px] text-gray-600 flex items-center justify-end gap-1">
                    <Clock size={10} />
                    {new Date(entry.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;