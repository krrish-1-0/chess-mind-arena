import React, { useEffect, useState } from 'react';
import { Brain, Crown, Grid2X2, MessageSquare, Volume2, VolumeX } from 'lucide-react';
import { ChessArena } from './components/chess/ChessArena';
import { QuartoGame } from './components/mindgames/QuartoGame';
import { OthelloGame } from './components/mindgames/OthelloGame';
import { ChatRoom } from './components/chat/ChatRoom';
import { sound } from './utils/sound';
import { useSyncedState } from './utils/syncedStorage';

type ActiveGame = 'chess' | 'quarto' | 'othello';

interface AppPreferencesState {
  activeGame: ActiveGame;
  soundEnabled: boolean;
}

const DEFAULT_PREFS = (): AppPreferencesState => ({
  activeGame: 'chess',
  soundEnabled: true,
});

function isValidPrefs(candidate: unknown): candidate is AppPreferencesState {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Record<string, unknown>;
  return (
    (obj.activeGame === 'chess' ||
      obj.activeGame === 'quarto' ||
      obj.activeGame === 'othello') &&
    typeof obj.soundEnabled === 'boolean'
  );
}

export const App: React.FC = () => {
  const { state: prefs, setSyncedState: setPrefs } = useSyncedState<AppPreferencesState>(
    'cma:app-prefs:v1',
    DEFAULT_PREFS,
    isValidPrefs
  );

  const [chatOpen, setChatOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const { activeGame, soundEnabled } = prefs;

  useEffect(() => {
    sound.enabled = soundEnabled;
  }, [soundEnabled]);

  const setActiveGame = (game: ActiveGame) => {
    setPrefs((prev) => ({ ...prev, activeGame: game }));
  };

  const toggleSound = () => {
    setPrefs((prev) => {
      const next = !prev.soundEnabled;
      sound.enabled = next;
      return { ...prev, soundEnabled: next };
    });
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

          {/* Sync Status, Chat Room & Audio Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-medium text-emerald-300"
              title="Game progress & chat are saved in your browser and auto-refresh across all open tabs every 2 seconds"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Saved • Sync 2s</span>
            </div>

            <button
              onClick={() => setChatOpen((o) => !o)}
              className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                chatOpen
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow'
                  : 'bg-slate-900 border-slate-800 text-slate-200 hover:text-amber-300 hover:border-slate-700'
              }`}
              title="Toggle Player Chat Room"
              aria-label="Toggle Player Chat Room"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Chat</span>
              {!chatOpen && unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-bold flex items-center justify-center shadow">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleSound}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 transition-colors cursor-pointer"
              title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>
          </div>
        </div>
      </header>

      {/* Active Arena Content */}
      <main className="relative z-10 flex-1">
        {activeGame === 'chess' && <ChessArena />}
        {activeGame === 'quarto' && <QuartoGame />}
        {activeGame === 'othello' && <OthelloGame />}
      </main>

      {/* Live Synced Player Chat Room */}
      <ChatRoom
        activeGame={activeGame}
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onUnreadCountChange={setUnreadCount}
      />
    </div>
  );
};

export default App;
