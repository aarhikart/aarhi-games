import React, { useEffect, useRef } from 'react';
import {
  Menu,
  Search,
  X,
  Gamepad2,
  Star,
  Heart,
  Shuffle,
  User,
} from 'lucide-react';

export default function TopBar({
  totalGames,
  favoritesCount,
  searchQuery,
  onSearchChange,
  onOpenSidebar,
  onNavigate,
  onSelectFilter,
  onPlayRandom,
  route,
  activeFilter,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearch = (value) => {
    onSearchChange(value);
    if (route.name !== 'dashboard' && route.name !== 'all' && value.trim()) {
      onNavigate('/games');
    }
  };

  return (
    <header className="sticky top-0 z-30 lg:top-4 bg-white/95 backdrop-blur-md border border-[#E6EAF2] rounded-2xl shadow-panel px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
      {/* Left: Hamburger + pill nav links + Search */}
      <div className="flex items-center gap-2 sm:gap-2.5 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open menu"
          className="lg:hidden w-9 h-9 rounded-xl border border-[#E6EAF2] bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Top quick pills matching reference header */}
        <div className="hidden xl:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onSelectFilter('All');
              onNavigate('/');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              route.name === 'dashboard' && activeFilter === 'All'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            Originals
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectFilter('Featured');
              onNavigate('/games');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              activeFilter === 'Featured'
                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
            }`}
          >
            <Star className="w-3.5 h-3.5 text-amber-500" />
            Featured
          </button>
        </div>

        {/* Search input */}
        <div className="relative flex-1 max-w-md min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search games by name..."
            aria-label="Search games by name"
            className="w-full h-9 pl-9 pr-8 rounded-full bg-slate-50 border border-[#E6EAF2] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-400 focus:ring-3 focus:ring-blue-500/10 transition"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Right: Total Games pill + utility circles + profile pill */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Total Games Counter Pill (structural match to reference balance pill) */}
        <div
          className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 h-9 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800"
          title="Total playable games discovered in Games-all"
        >
          <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
            <Gamepad2 className="w-3 h-3" />
          </span>
          <span className="text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
            {totalGames} <span className="hidden sm:inline font-semibold text-emerald-700">Games</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/favorites')}
          aria-label="Saved favorites"
          title="Favorites"
          className={`relative w-9 h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
            route.name === 'favorites'
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-slate-50 border-[#E6EAF2] text-slate-600 hover:bg-slate-100 hover:text-rose-500'
          }`}
        >
          <Heart className="w-4 h-4" />
          {favoritesCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
              {favoritesCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onPlayRandom}
          aria-label="Play a random game"
          title="Shuffle & Play Random Game"
          className="hidden sm:flex w-9 h-9 rounded-full border border-[#E6EAF2] bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-slate-600 hover:text-blue-600 items-center justify-center transition cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/games')}
          className="hidden md:inline-flex items-center gap-2 pl-1.5 pr-3 h-9 rounded-full border border-[#E6EAF2] bg-slate-50 hover:bg-slate-100 transition cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center">
            <User className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
            Player Hub
          </span>
        </button>
      </div>
    </header>
  );
}
