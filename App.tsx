import React, { useState, useEffect } from 'react';
import Wheel from './components/Wheel';
import ProbabilityModal from './components/ProbabilityModal';
import RedirectOverlay from './components/RedirectOverlay';
import GameFrame from './components/GameFrame';
import GameManager from './components/GameManager';
import { Game, ModalType, SoundSettings } from './types';
import { DEFAULT_GAMES } from './constants';
import { audioManager } from './utils/sound';
import { Volume2, VolumeX, Play, BookOpen, Settings } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [games, setGames] = useState<Game[]>(() => {
    const saved = localStorage.getItem('ghw_games');
    return saved ? JSON.parse(saved) : DEFAULT_GAMES;
  });
  
  const [soundSettings, setSoundSettings] = useState<SoundSettings>(() => {
    const saved = localStorage.getItem('ghw_sound');
    // Default music and sfx to TRUE
    return saved ? JSON.parse(saved) : { music: true, sfx: true };
  });

  const [isSpinning, setIsSpinning] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.NONE);
  const [winner, setWinner] = useState<Game | null>(null);
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  // Persistence Effects
  useEffect(() => { localStorage.setItem('ghw_sound', JSON.stringify(soundSettings)); }, [soundSettings]);
  useEffect(() => { localStorage.setItem('ghw_games', JSON.stringify(games)); }, [games]);

  // Audio manager sync
  useEffect(() => {
    audioManager.setSfxEnabled(soundSettings.sfx);
    audioManager.setMusicEnabled(soundSettings.music);
  }, [soundSettings]);

  // Initialize Audio on first interaction (to bypass autoplay policies)
  useEffect(() => {
    const handleInteraction = () => {
      audioManager.resumeContext();
    };
    
    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    
    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  // Handlers
  const handleSpinStart = () => {
    if (isSpinning || winner) return;
    audioManager.resumeContext(); // Ensure context is ready
    setIsSpinning(true);
    setWinner(null);
  };

  const handleSpinComplete = (game: Game) => {
    setIsSpinning(false);
    setWinner(game);
    if (soundSettings.sfx) audioManager.play('win');
  };

  const toggleSound = () => {
    setSoundSettings(prev => {
      const newState = !prev.sfx; // Toggle based on SFX for now
      return { music: newState, sfx: newState };
    });
  };

  const handleGameLaunch = () => {
    if (winner) {
      setActiveGame(winner);
      setWinner(null);
    }
  };

  const handleAddGame = (game: Game) => {
    setGames(prev => [...prev, game]);
  };

  const handleRemoveGame = (id: string) => {
    setGames(prev => prev.filter(g => g.id !== id));
  };

  // If playing a game, render the GameFrame overlay
  if (activeGame) {
    return <GameFrame game={activeGame} onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="h-screen w-screen bg-arcade-bg text-white font-rajdhani selection:bg-neon-pink selection:text-white flex flex-col overflow-hidden relative">
      
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-blue/5 blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neon-pink/5 blur-[100px] animate-pulse delay-1000"></div>
      </div>

      {/* Navbar / Header - Increased Z-Index to 50 to ensure clickability */}
      <header className="relative z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-slate-900/80 backdrop-blur-md shrink-0 h-16">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-gradient-to-br from-neon-pink to-purple-600 rounded rotate-12 flex items-center justify-center shadow-[0_0_10px_#bc13fe]">
             <span className="text-white font-bold -rotate-12 text-sm">XI</span>
           </div>
           <h1 className="text-2xl font-orbitron font-black tracking-widest text-white">
             CLASS <span className="text-neon-pink">XI A</span> STALL
           </h1>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleSound} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            title="Toggle Sound"
          >
            {soundSettings.sfx ? <Volume2 className="text-neon-blue" /> : <VolumeX className="text-gray-500" />}
          </button>
          <button 
            onClick={() => setActiveModal(ModalType.GAMES)} 
            className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            title="Edit Wheel Links"
          >
            <Settings className="text-gray-400 hover:text-neon-pink transition-colors" />
          </button>
        </div>
      </header>

      {/* Main Content Area - No Scroll, Centered Layout */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 md:p-0 w-full max-w-7xl mx-auto h-[calc(100vh-4rem)]">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full h-full">
          
          {/* Left Panel: Intro & Branding */}
          <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 max-w-md px-4">
            <div>
              <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-2 leading-none tracking-tight">
                PROBABILITY <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-green">IN PLAY</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                Experience the math behind the magic. Spin the wheel to explore probability concepts through interactive games.
              </p>
            </div>

            <button 
              onClick={() => setActiveModal(ModalType.PROBABILITY)}
              className="flex items-center gap-3 px-8 py-4 bg-slate-800/80 border border-neon-pink rounded-lg hover:bg-slate-700 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)] transition-all group w-fit"
            >
              <div className="bg-neon-pink p-1 rounded text-black">
                <BookOpen size={20} />
              </div>
              <span className="font-orbitron font-bold text-lg tracking-wide">MORE ABOUT</span>
            </button>
          </div>

          {/* Right Panel: The Wheel */}
          <div className="flex-1 flex flex-col items-center justify-center relative h-full max-h-[600px]">
            <div className="scale-75 md:scale-100 relative">
              {/* Glow backdrop for wheel */}
              <div className="absolute inset-0 bg-neon-blue/10 blur-[70px] rounded-full animate-pulse"></div>
              
              <Wheel 
                games={games} 
                isSpinning={isSpinning} 
                onSpinComplete={handleSpinComplete} 
                soundEnabled={soundSettings.sfx}
              />

              {/* SPIN BUTTON */}
              <div className="flex justify-center mt-10">
                <button
                  onClick={handleSpinStart}
                  disabled={isSpinning}
                  className={`
                    relative group
                    px-14 py-5
                    font-orbitron font-black text-2xl tracking-widest
                    text-slate-900 
                    transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${isSpinning ? 'scale-95 grayscale' : 'hover:scale-105'}
                  `}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-pink rounded skew-x-[-12deg] shadow-[0_0_30px_rgba(0,243,255,0.5)] group-hover:shadow-[0_0_50px_rgba(0,243,255,0.8)] transition-shadow"></div>
                  <div className="absolute inset-1 bg-white/20 rounded skew-x-[-12deg] group-hover:bg-white/40 transition-colors"></div>
                  <span className="relative flex items-center gap-2">
                    {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
                    {!isSpinning && <Play className="fill-slate-900 w-6 h-6" />}
                  </span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Modals */}
      {winner && (
        <RedirectOverlay 
          game={winner} 
          onCancel={() => setWinner(null)}
          onComplete={handleGameLaunch}
        />
      )}
      
      {activeModal === ModalType.PROBABILITY && (
        <ProbabilityModal onClose={() => setActiveModal(ModalType.NONE)} />
      )}

      {activeModal === ModalType.GAMES && (
        <GameManager 
          games={games}
          onAddGame={handleAddGame}
          onRemoveGame={handleRemoveGame}
          onClose={() => setActiveModal(ModalType.NONE)}
        />
      )}

      {/* Minimal Footer */}
      <div className="absolute bottom-2 w-full text-center text-[10px] text-gray-700 font-mono pointer-events-none z-0">
        CLASS XI A STALL PROJECT
      </div>
    </div>
  );
};

export default App;