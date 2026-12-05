import React, { useState } from 'react';
import { Brain, Crown, Grid2X2, Volume2, VolumeX } from 'lucide-react';
import { ChessArena } from './components/chess/ChessArena';
import { QuartoGame } from './components/mindgames/QuartoGame';
import { OthelloGame } from './components/mindgames/OthelloGame';
import { sound } from './utils/sound';

type ActiveGame = 'chess' | 'quarto' | 'othello';

export const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<ActiveGame>('chess');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = () => {
    const next = !soundEnabled;
    sound.enabled = next;
    setSoundEnabled(next);
  };

  return (
    <div className="min-h-screen bg-[#080b12] text-slate-100 relative overflow-x-hidden flex flex-col">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(245, 158, 11, 0.12), transparent 42%), radial-gradient(circle at 82% 85%, rgba(16, 185, 129, 0.10), transparent 45%)',
        }}
      />

      {/* Top Navigation Header */}
      <header className="relative z-20 border-b border-slate-800/80 bg-[#080b12]/85 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base font-extrabold tracking-wide text-white truncate">
                GRANDMASTER <span className="text-amber-400">MIND ARENA</span>
              </h1>
              <p className="text-[10px] sm:text-[11px] text-slate-400 hidden sm:block">
                Official FIDE Chess &amp; 2-Player Strategy Mind Games
              </p>
            </div>
          </div>

          {/* Game Switcher Tabs */}
          <nav className="flex items-center gap-1 sm:gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveGame('chess')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeGame === 'chess'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>Real Chess</span>
            </button>

            <button
              onClick={() => setActiveGame('quarto')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeGame === 'quarto'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Quarto</span>
              <span className="hidden md:inline-block px-1.5 py-0.2 rounded text-[9px] uppercase bg-black/20">
                2P Mind
              </span>
            </button>

            <button
              onClick={() => setActiveGame('othello')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeGame === 'othello'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              <span>Othello</span>
              <span className="hidden md:inline-block px-1.5 py-0.2 rounded text-[9px] uppercase bg-black/20">
                2P Flip
              </span>
            </button>
          </nav>

          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 transition-colors cursor-pointer shrink-0"
            title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
        </div>
      </header>

      {/* Active Arena Content */}
      <main className="relative z-10 flex-1">
        {activeGame === 'chess' && <ChessArena />}
        {activeGame === 'quarto' && <QuartoGame />}
        {activeGame === 'othello' && <OthelloGame />}
      </main>
    </div>
  );
};

export default App;
