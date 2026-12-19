import React, { useState } from 'react';
import { Play, Info, Heart, Star, ImageOff } from 'lucide-react';

export default function GameCard({
  game,
  isFavorite,
  onToggleFavorite,
  onPlayGame,
  onViewDetails,
  layout = 'grid',
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (layout === 'list') {
    return (
      <article className="group bg-white rounded-2xl border border-[#E6EAF2] shadow-card hover:shadow-card-hover hover:border-blue-200/80 transition-all p-3 sm:p-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center animate-fade-up">
        {/* Thumbnail */}
        <button
          type="button"
          onClick={() => onViewDetails(game)}
          className="relative w-full sm:w-48 md:w-56 aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 shrink-0 cursor-pointer text-left"
          aria-label={`View details for ${game.name}`}
        >
          {!imgLoaded && !imgError && <div className="absolute inset-0 skeleton" />}
          {imgError ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1">
              <ImageOff className="w-6 h-6" />
              <span className="text-[11px] font-medium">Preview unavailable</span>
            </div>
          ) : (
            <img
              src={game.image}
              alt={game.name}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          {game.featured && (
            <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-amber-700 text-[10px] font-bold shadow-xs">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              Featured
            </span>
          )}
        </button>

        {/* Details */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center flex-wrap gap-2 mb-1">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${game.accent.bg} ${game.accent.border} ${game.accent.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${game.accent.dot}`} />
                {game.category}
              </span>
              <span className="text-[11px] font-medium text-slate-400">{game.levelsLabel}</span>
            </div>
            <button
              type="button"
              onClick={() => onViewDetails(game)}
              className="text-left cursor-pointer"
            >
              <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">
                {game.name}
              </h3>
            </button>
            <p className="mt-1 text-sm text-slate-600 line-clamp-2">{game.shortDescription}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex sm:flex-col items-center sm:items-stretch gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <button
            type="button"
            onClick={() => onPlayGame(game)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm shadow-blue-600/20 active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            Play Now
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(game)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-[#E6EAF2] text-slate-700 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <Info className="w-3.5 h-3.5" />
              View Details
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(game.slug)}
              aria-label={isFavorite ? `Remove ${game.name} from favorites` : `Add ${game.name} to favorites`}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer shrink-0 ${
                isFavorite
                  ? 'bg-rose-50 border-rose-200 text-rose-500'
                  : 'bg-white border-[#E6EAF2] text-slate-400 hover:text-rose-500 hover:border-rose-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-2xl border border-[#E6EAF2] shadow-card hover:shadow-card-hover hover:border-blue-200/80 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden animate-fade-up">
      {/* Thumbnail container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <button
          type="button"
          onClick={() => onViewDetails(game)}
          aria-label={`View details for ${game.name}`}
          className="block w-full h-full cursor-pointer text-left"
        >
          {!imgLoaded && !imgError && <div className="absolute inset-0 skeleton" />}
          {imgError ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1.5 bg-slate-50">
              <ImageOff className="w-7 h-7" />
              <span className="text-xs font-medium">Image failed to load</span>
            </div>
          ) : (
            <img
              src={game.image}
              alt={`${game.name} gameplay thumbnail`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          {/* Subtle bottom hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        {/* Top badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
          {game.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-amber-700 text-[11px] font-bold shadow-sm border border-amber-100">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              Featured
            </span>
          )}
        </div>

        {/* Favorite toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game.slug);
          }}
          aria-label={isFavorite ? `Remove ${game.name} from favorites` : `Save ${game.name} to favorites`}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full backdrop-blur-xs flex items-center justify-center shadow-sm transition cursor-pointer ${
            isFavorite
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-slate-500 hover:bg-white hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${game.accent.bg} ${game.accent.border} ${game.accent.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${game.accent.dot}`} />
            {game.category}
          </span>
          <span className="text-[11px] font-medium text-slate-400 truncate">
            {game.secondaryTag}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(game)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-display font-bold text-[17px] text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
            {game.name}
          </h3>
        </button>

        <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {game.shortDescription}
        </p>

        {/* Action buttons */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPlayGame(game)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm shadow-blue-600/20 hover:shadow-md hover:shadow-blue-600/25 active:scale-[0.98] transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Play Now
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(game)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-[#E6EAF2] text-slate-700 hover:text-slate-900 text-xs font-semibold active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
          >
            <Info className="w-3.5 h-3.5" />
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
