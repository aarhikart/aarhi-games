import React, { useEffect } from 'react';
import { X, Keyboard, Play } from 'lucide-react';

export default function ControlsModal({ open, onClose, games, onPlayGame }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="controls-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] bg-white rounded-3xl border border-[#E6EAF2] shadow-2xl flex flex-col overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="controls-guide-title"
                className="font-display font-bold text-lg text-slate-900 leading-tight"
              >
                Quick Controls Guide
              </h2>
              <p className="text-xs text-slate-500">
                Keyboard, mouse, and touch controls for every game
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close controls guide"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {games.map((game) => (
            <div
              key={game.slug}
              className="rounded-2xl border border-[#E6EAF2] bg-slate-50/60 p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm text-slate-900 truncate">
                    {game.name}
                  </h3>
                  <p className={`text-[11px] font-semibold ${game.accent.text}`}>
                    {game.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onPlayGame(game);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition cursor-pointer shrink-0"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Play
                </button>
              </div>
              <div className="space-y-2">
                {game.controls.map((ctrl, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600">{ctrl.label}</span>
                    <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
                      {ctrl.keys.map((key) => (
                        <span key={key} className="kbd-chip text-[10px]">
                          {key}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
