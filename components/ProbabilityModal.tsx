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
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-rajdhani text-gray-300">
          
          {/* Math Match */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-orange-500/30 transition-colors">
            <h3 className="text-xl font-bold text-orange-500 mb-3 flex items-center gap-2">
              <Calculator size={20} /> Math Match (Game Theory)
            </h3>
            <p className="mb-3">
              A strategic "Nim" style game. Players take turns adding or subtracting numbers <strong>1 to 3</strong> to reach a secret target number.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-orange-200 mb-2">
              Strategy: Backward Induction
            </div>
            <p className="text-sm text-gray-400">
              To win, you must leave your opponent at a number where any valid move forces them into a losing position. Since the step range is 1-3, if you can end your turn on a multiple of 4 (the "magic number"), you can force a win regardless of what they play.
            </p>
          </div>

          {/* Monty Hall */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-pink/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-pink mb-3 flex items-center gap-2">
              <HelpCircle size={20} /> The Monty Hall Problem
            </h3>
            <p className="mb-3">
              A counter-intuitive probability puzzle. You pick 1 of 3 doors (1/3 chance). The host opens a losing door from the remaining two.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-green-400 mb-2">
              Should you switch? YES.
            </div>
            <ul className="list-disc list-inside text-sm space-y-1 text-gray-400">
              <li>Sticking = 1/3 chance of winning.</li>
              <li>Switching = 2/3 chance of winning.</li>
            </ul>
          </div>

          {/* Minesweeper */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-blue/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-blue mb-3 flex items-center gap-2">
              <Sigma size={20} /> Minesweeper Logic
            </h3>
            <p className="mb-3">
              Minesweeper is a game of deductive reasoning and probability management.
            </p>
            <ul className="list-disc list-inside text-sm space-y-1 text-gray-400">
              <li><strong>P(Mine) = Remaining Mines / Unknown Squares</strong></li>
              <li>Advanced play involves calculating probabilities for "ambiguous" patterns where logic alone cannot solve the board.</li>
            </ul>
          </div>

          {/* Cup Shuffle */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-yellow/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-yellow mb-3 flex items-center gap-2">
              <Eye size={20} /> The Shell Game (Cup Shuffle)
            </h3>
            <p className="mb-3">
              Often a confidence trick, but mathematically a simple permutation problem.
            </p>
            <div className="bg-black/40 p-3 rounded text-sm font-mono text-yellow-200 mb-2">
              Base Probability: 1/3 (33.3%)
            </div>
            <p className="text-sm text-gray-400">
              If the shuffle is truly random, your expected value is neutral only if the payout is 2:1.
            </p>
          </div>

          {/* Wheel Mechanics */}
          <div className="bg-slate-900/50 p-5 rounded-lg border border-white/5 hover:border-neon-green/30 transition-colors">
            <h3 className="text-xl font-bold text-neon-green mb-3 flex items-center gap-2">
              <Sigma size={20} /> Wheel Randomization
            </h3>
            <p className="mb-3">
              How do we ensure this wheel is fair?
            </p>
            <p className="text-sm text-gray-400">
              We use <code className="text-white">Math.random()</code> (Pseudo-Random Number Generator). In a perfect circle of 360°, each game occupies exactly <code className="text-white">360 / N</code> degrees.
              <br/><br/>
              The probability of landing on any specific game is exactly <strong>1/N</strong>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProbabilityModal;