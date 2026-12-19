import React, { useState } from 'react';
import { Play, Info, Shuffle, Sparkles } from 'lucide-react';

export default function HeroBanner({
  heroGame,
  totalGames,
  onPlayGame,
  onViewDetails,
  onPlayRandom,
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative pb-7 sm:pb-9" aria-label="Featured Aarhi Games banner">
      <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F5] bg-gradient-to-br from-white via-[#F1F6FF] to-[#DFECFF] shadow-panel min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex items-center">
        {/* Right-side hero artwork */}
        {!imgError && (
          <div className="hidden md:block absolute inset-y-0 right-0 w-[62%] pointer-events-none select-none overflow-hidden">
            {!imgLoaded && <div className="absolute inset-0 skeleton opacity-60" />}
            <img
              src="/images/hub-hero.jpg"
              alt="Aarhi Games 3D gaming collection"
              loading="eager"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover object-right transition-opacity duration-500 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* Smooth white-blue fade so left typography always has crisp contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F4F8FF] via-[#F4F8FF]/65 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EAF2FF]/60 to-transparent" />
          </div>
        )}

        {/* Decorative subtle glow orbs */}
        <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 right-1/3 w-56 h-56 rounded-full bg-emerald-200/30 blur-3xl" />

        {/* Left text content */}
        <div className="relative z-10 w-full md:max-w-[58%] lg:max-w-[52%] p-6 sm:p-9 lg:p-11">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-blue-200/80 text-blue-700 text-[11px] font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            {totalGames} Original Browser Games
          </div>

          <h1 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-tight text-slate-900">
            All Your Games,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              One Clean Hub
            </span>
          </h1>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
            Discover 3D runners, minimalist logic puzzles, and physics challenges from your{' '}
            <span className="font-semibold text-slate-800">Games-all</span> collection. Instant play,
            zero installs, ready on every device.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {heroGame && (
              <>
                <button
                  type="button"
                  onClick={() => onPlayGame(heroGame)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/30 active:scale-[0.98] transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play {heroGame.name}
                </button>
                <button
                  type="button"
                  onClick={() => onViewDetails(heroGame)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white hover:bg-slate-50 border border-[#D5DCE8] text-slate-700 hover:text-slate-900 text-sm font-semibold shadow-xs active:scale-[0.98] transition cursor-pointer"
                >
                  <Info className="w-4 h-4" />
                  View Details
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating center-bottom circular Quick-Play button (clean white-theme homage to reference) */}
      <div className="flex justify-center -mt-8 sm:-mt-10 relative z-20 pointer-events-none">
        <button
          type="button"
          onClick={onPlayRandom}
          aria-label="Play a random game"
          title="Shuffle & launch a random game"
          className="group pointer-events-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-2 shadow-spin-ring border border-blue-100 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
        >
          <span className="animate-soft-pulse w-full h-full rounded-full bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white shadow-inner">
            <Shuffle className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-180 transition-transform duration-500" />
            <span className="mt-0.5 text-[10px] sm:text-[11px] font-extrabold tracking-widest uppercase">
              Play
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
