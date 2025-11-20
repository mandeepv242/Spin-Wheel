import React from 'react';
import { BookOpen, ShieldCheck, Dna } from 'lucide-react';

interface RulesModalProps {
  onClose: () => void;
}

const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-lg bg-arcade-panel border border-neon-blue rounded-xl shadow-[0_0_40px_rgba(0,243,255,0.2)] overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-900/40 to-transparent">
          <h2 className="text-2xl font-orbitron text-neon-blue">HOW IT WORKS</h2>
          <button onClick={onClose} className="text-white hover:text-neon-blue text-xl">✕</button>
        </div>
        
        <div className="p-6 space-y-6 text-gray-300 font-rajdhani text-lg max-h-[70vh] overflow-y-auto">
          
          <section>
            <h3 className="flex items-center gap-2 text-white font-bold text-xl mb-2">
              <BookOpen className="text-neon-pink" size={20} />
              How to Play
            </h3>
            <p>
              1. Enter your player name at the top right.<br/>
              2. Hit the glowing <strong className="text-neon-green">SPIN NOW</strong> button.<br/>
              3. Wait for the wheel to land on a game.<br/>
              4. You will be automatically redirected to play!
            </p>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-white font-bold text-xl mb-2">
              <Dna className="text-neon-yellow" size={20} />
              Fair Randomization
            </h3>
            <p>
              The wheel uses a cryptographic-strength random number generator to determine the rotation angle. 
              Every spin is independent, and every game has an equal slice size (probability).
              <br/><br/>
              <code className="bg-slate-900 p-1 rounded text-xs text-gray-400">Index = Floor(Rotation % 360 / SliceAngle)</code>
            </p>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-white font-bold text-xl mb-2">
              <ShieldCheck className="text-neon-green" size={20} />
              Scoring System
            </h3>
            <p>
              When you finish a game, if the game supports the <strong>GameHub API</strong>, your score is sent back automatically and recorded on the Global Leaderboard.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default RulesModal;