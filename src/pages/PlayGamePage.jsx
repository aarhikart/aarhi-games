import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  Maximize2,
  Minimize2,
  ExternalLink,
  Info,
  AlertCircle,
  Loader2,
  Gamepad2,
} from 'lucide-react';

export default function PlayGamePage({ game, onNavigate, onViewDetails }) {
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setLoading(true);
    setLoadError(false);
  }, [game?.slug, reloadKey]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!game) {
    return (
      <div className="min-h-screen bg-[#F4F6FA] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E6EAF2] shadow-panel p-8 text-center">
          <Gamepad2 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h1 className="font-display font-bold text-xl text-slate-900">Game not found</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            This game route does not match any game in your collection.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Aarhi Games
          </button>
        </div>
      </div>
    );
  }

  const handleLoad = () => {
    setLoading(false);
    try {
      iframeRef.current?.contentWindow?.focus();
    } catch {
      // ignore focus restrictions
    }
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable in some browsers
    }
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex flex-col bg-slate-950">
      {/* Slim clean white launcher bar */}
      <header className="h-14 shrink-0 bg-white border-b border-[#E6EAF2] px-3 sm:px-5 flex items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate(`/game/${game.slug}`)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          <div className="min-w-0">
            <h1 className="font-display font-bold text-sm sm:text-base text-slate-900 truncate leading-tight">
              {game.name}
            </h1>
            <p className="hidden sm:block text-[11px] font-medium text-slate-400 truncate">
              {game.category} · Original Game
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onViewDetails(game)}
            title="Game Details & Controls"
            className="w-9 h-9 rounded-xl border border-[#E6EAF2] bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
          >
            <Info className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Reload Game"
            className="w-9 h-9 rounded-xl border border-[#E6EAF2] bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleToggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            className="hidden sm:flex w-9 h-9 rounded-xl border border-[#E6EAF2] bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 items-center justify-center transition cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <a
            href={game.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Standalone Game"
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden md:inline">New Tab</span>
          </a>
        </div>
      </header>

      {/* Full-bleed game frame */}
      <div className="relative flex-1 bg-white overflow-hidden">
        {loading && !loadError && (
          <div className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center gap-3 p-6 text-center">
            <Loader2 className="w-9 h-9 text-blue-600 animate-spin" />
            <div>
              <p className="font-display font-bold text-base text-slate-900">
                Launching {game.name}...
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Loading the original game directly from Games-all
              </p>
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h2 className="font-display font-bold text-lg text-slate-900">
              Unable to load game inside frame
            </h2>
            <p className="text-sm text-slate-500 max-w-sm">
              You can retry or open the original game directly in a new browser tab.
            </p>
            <div className="flex items-center gap-2.5 mt-2">
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
              >
                Retry
              </button>
              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
              >
                Open Game Directly
              </a>
            </div>
          </div>
        )}

        <iframe
          key={`${game.slug}-${reloadKey}`}
          ref={iframeRef}
          src={game.playUrl}
          title={game.name}
          onLoad={handleLoad}
          onError={() => {
            setLoading(false);
            setLoadError(true);
          }}
          allow="fullscreen; autoplay; gamepad"
          className="w-full h-full border-0 block"
        />
      </div>
    </div>
  );
}
