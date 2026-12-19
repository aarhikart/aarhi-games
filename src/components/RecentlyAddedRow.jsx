import React from 'react';
import { Clock, ArrowUpRight } from 'lucide-react';

function MiniTileImage({ src, alt }) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">
        {alt.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
  );
}

export default function RecentlyAddedRow({ games, onViewDetails, onViewAll }) {
  return (
    <section aria-labelledby="recently-added-heading" className="space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h2
              id="recently-added-heading"
              className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-tight"
            >
              Recently Added Games
            </h2>
            <p className="text-xs text-slate-500 hidden sm:block">
              Latest playable releases ready right from your dashboard
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
        >
          See all
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Horizontal 6-tile spotlight row mirroring reference card strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {games.map((game) => (
          <button
            key={game.slug}
            type="button"
            onClick={() => onViewDetails(game)}
            className={`group text-left rounded-2xl border ${game.accent.border} bg-gradient-to-br ${game.accent.softGradient} p-2.5 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col`}
          >
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-white/80">
              <MiniTileImage src={game.image} alt={game.name} />
              <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-white/95 backdrop-blur-xs text-[10px] font-bold text-slate-800 shadow-xs">
                NEW
              </span>
            </div>
            <div className="mt-2.5 px-0.5 min-w-0">
              <h3 className="font-display font-bold text-[13px] text-slate-900 truncate group-hover:text-blue-700 transition-colors">
                {game.name}
              </h3>
              <p className={`text-[11px] font-medium truncate ${game.accent.text}`}>
                {game.category}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
