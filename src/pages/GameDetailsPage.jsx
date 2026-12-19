import React, { useState } from 'react';
import {
  ArrowLeft,
  Play,
  ExternalLink,
  Heart,
  Star,
  BookOpen,
  Keyboard,
  CheckCircle2,
  Layers,
  Users,
  Gauge,
  Cpu,
  ChevronRight,
  ImageOff,
  Gamepad2,
} from 'lucide-react';
import GameCard from '../components/GameCard.jsx';

export default function GameDetailsPage({
  game,
  relatedGames,
  isFavorite,
  onToggleFavorite,
  onPlayGame,
  onViewDetails,
  onNavigate,
  onSelectFilter,
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!game) {
    return (
      <div className="bg-white rounded-3xl border border-[#E6EAF2] shadow-panel p-12 text-center animate-fade-up">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
          <Gamepad2 className="w-7 h-7" />
        </div>
        <h1 className="font-display font-bold text-2xl text-slate-900">Game not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          We couldn&apos;t locate that game inside <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">Games-all</code>.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>
    );
  }

  const fav = isFavorite(game.slug);

  const infoStats = [
    { icon: Layers, label: 'Mode', value: game.levelsLabel },
    { icon: Users, label: 'Players', value: game.playersLabel },
    { icon: Gauge, label: 'Difficulty', value: game.difficulty },
    { icon: Cpu, label: 'Engine', value: game.tech },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Breadcrumb & Back */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-blue-600 transition cursor-pointer"
          >
            Aarhi Games
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <button
            type="button"
            onClick={() => {
              onSelectFilter(game.category);
              onNavigate('/games');
            }}
            className="hover:text-blue-600 transition cursor-pointer"
          >
            {game.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-900 font-semibold">{game.name}</span>
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-[#E6EAF2] text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-xs transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Hub
        </button>
      </div>

      {/* Main Details Hero Card */}
      <section className="bg-white rounded-3xl border border-[#E6EAF2] shadow-panel overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Large generated game thumbnail */}
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-slate-100 overflow-hidden group">
            {!imgLoaded && !imgError && <div className="absolute inset-0 skeleton" />}
            {imgError ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                <ImageOff className="w-10 h-10" />
                <span className="text-sm font-medium">Thumbnail unavailable</span>
              </div>
            ) : (
              <img
                src={game.image}
                alt={`${game.name} artwork`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Quick centered play overlay */}
            <button
              type="button"
              onClick={() => onPlayGame(game)}
              aria-label={`Play ${game.name} now`}
              className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 flex items-center justify-center transition cursor-pointer"
            >
              <span className="w-16 h-16 rounded-full bg-white/95 text-blue-600 shadow-xl flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                <Play className="w-7 h-7 fill-current ml-0.5" />
              </span>
            </button>

            <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
              {game.featured && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-amber-700 text-xs font-bold shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  Featured
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-sm">
                Instant Play
              </span>
            </div>
          </div>

          {/* Right info panel */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${game.accent.bg} ${game.accent.border} ${game.accent.text}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${game.accent.dot}`} />
                  {game.category}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(game.slug)}
                  aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    fav
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-slate-50 border-[#E6EAF2] text-slate-600 hover:border-rose-200 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
                  {fav ? 'Saved' : 'Save'}
                </button>
              </div>

              <h1 className="mt-4 font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                {game.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-blue-600">{game.subtitle}</p>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {game.description}
              </p>

              {/* Quick meta grid */}
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {infoStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-slate-50 border border-[#E6EAF2] px-3 py-2.5"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        <Icon className="w-3.5 h-3.5" />
                        {stat.label}
                      </div>
                      <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-slate-800 truncate">
                        {stat.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onPlayGame(game)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-bold shadow-md shadow-blue-600/25 hover:shadow-lg active:scale-[0.98] transition cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                Play Now
              </button>
              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-[#E6EAF2] text-slate-700 text-sm font-semibold transition whitespace-nowrap"
                title="Open original game directly in a new tab"
              >
                <ExternalLink className="w-4 h-4" />
                New Tab
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions & Controls grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Game Instructions */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-[#E6EAF2] shadow-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">How to Play</h2>
              <p className="text-xs text-slate-500">Step-by-step instructions to get started</p>
            </div>
          </div>

          <ol className="space-y-3">
            {game.instructions.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Available Controls */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-[#E6EAF2] shadow-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Controls</h2>
              <p className="text-xs text-slate-500">Desktop, mouse, and touch inputs</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {game.controls.map((control, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-[#E6EAF2] px-3.5 py-3"
              >
                <span className="text-sm font-medium text-slate-700">{control.label}</span>
                <div className="flex items-center gap-1.5 flex-wrap justify-end shrink-0">
                  {control.keys.map((key) => (
                    <span key={key} className="kbd-chip">
                      {key}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Game Features */}
      <section className="bg-white rounded-3xl border border-[#E6EAF2] shadow-card p-6 sm:p-7">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-500 flex items-center justify-center">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900">Game Features</h2>
            <p className="text-xs text-slate-500">Highlights built into the original game</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {game.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 border border-[#E6EAF2] p-3.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700 leading-snug">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Games */}
      {relatedGames.length > 0 && (
        <section className="space-y-4 pt-2">
          <h2 className="font-display font-bold text-xl text-slate-900">More Games You&apos;ll Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {relatedGames.map((rel) => (
              <GameCard
                key={rel.slug}
                game={rel}
                isFavorite={isFavorite(rel.slug)}
                onToggleFavorite={onToggleFavorite}
                onPlayGame={onPlayGame}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
