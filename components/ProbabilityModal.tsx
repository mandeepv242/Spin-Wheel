import React from 'react';
import { Brain, Sigma, Eye, HelpCircle, Calculator } from 'lucide-react';

interface ProbabilityModalProps {
  onClose: () => void;
}

const ProbabilityModal: React.FC<ProbabilityModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-md p-4" onClick={onClose}>
      <div className="w-full max-w-4xl bg-arcade-panel border border-neon-blue rounded-xl shadow-[0_0_50px_rgba(0,243,255,0.15)] overflow-hidden flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 to-arcade-panel border-b border-white/10 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <Brain className="text-neon-pink w-8 h-8" />
            <h2 className="text-3xl font-orbitron text-white font-bold tracking-wider">THE MATH BEHIND THE GAMES</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-rajdhani text-gray-300">
          
          {/* Guess that Num */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors">
            <h3 className="text-xl font-bold text-orange-500 mb-3 flex items-center gap-2">
              <Calculator size={20} /> Guess that Num
            </h3>
            <p className="mb-3">
              A number guessing game that demonstrates the efficiency of <strong>Binary Search</strong>.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-orange-200 mb-2">
              Optimal Strategy: Halving
            </div>
            <p className="text-sm text-gray-400">
              By constantly guessing the middle number of the remaining range, you eliminate half of the possibilities with every guess, finding the target in O(log n) steps.
            </p>
          </div>

          {/* Luck Trade */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-pink/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-pink mb-3 flex items-center gap-2">
              <HelpCircle size={20} /> Luck Trade (Up/Down)
            </h3>
            <p className="mb-3">
              Predicting market trends or random walks.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-green-400 mb-2">
              Probability: 50% (Independent)
            </div>
            <p className="text-sm text-gray-400">
              In a truly random walk, past performance does not predict future results (Gambler's Fallacy). Each 'Up' or 'Down' is an independent 50/50 event.
            </p>
          </div>

          {/* Neon Mine */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-blue/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-blue mb-3 flex items-center gap-2">
              <Sigma size={20} /> Neon Mine Logic
            </h3>
            <p className="mb-3">
              Based on Minesweeper, this is a game of deductive reasoning and probability management.
            </p>
            <ul className="list-disc list-inside text-sm space-y-1 text-gray-400">
              <li><strong>P(Mine) = Remaining Mines / Unknown Squares</strong></li>
              <li>It requires calculating probabilities for "ambiguous" patterns where logic alone cannot solve the board.</li>
            </ul>
          </div>

          {/* Cup Shuffle */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-yellow/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-yellow mb-3 flex items-center gap-2">
              <Eye size={20} /> Cup Shuffle
            </h3>
            <p className="mb-3">
              A permutation tracking challenge.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-yellow-200 mb-2">
              Base Probability: 1/3 (33.3%)
            </div>
            <p className="text-sm text-gray-400">
              If you lose track, your chance of guessing correctly resets to pure random chance (1 in 3).
            </p>
          </div>

          {/* Treasure Roulette */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-blue-400/30 transition-colors">
            <h3 className="text-xl font-bold text-blue-400 mb-3 flex items-center gap-2">
              <Sigma size={20} /> Treasure Roulette
            </h3>
            <p className="mb-3">
              Classic probability distribution.
            </p>
            <p className="text-sm text-gray-400">
              Demonstrates how outcomes are distributed over a set of possibilities. In a fair system, every treasure chest has an equal probability of being selected.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProbabilityModal;