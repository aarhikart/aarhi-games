import React, { useState } from 'react';
import {
  Gamepad2,
  Home,
  LayoutGrid,
  Star,
  Clock,
  Heart,
  Shuffle,
  ChevronDown,
  ChevronUp,
  Puzzle,
  Zap,
  Compass,
  Flame,
  Target,
  Keyboard,
  X,
  Sparkles,
} from 'lucide-react';

const CATEGORY_ICONS = {
  Puzzle: Puzzle,
  Arcade: Zap,
  'Endless Runner': Compass,
  Action: Flame,
  Skill: Target,
};

export default function Sidebar({
  open,
  onClose,
  route,
  activeFilter,
  categories,
  totalGames,
  favoritesCount,
  onNavigate,
  onSelectFilter,
  onPlayRandom,
  onOpenControls,
}) {
  const [libraryOpen, setLibraryOpen] = useState(true);
  const [moreOpen, setMoreOpen] = useState(true);

  const handleNav = (fn) => {
    fn();
    onClose?.();
  };

  const navItemClass = (active) =>
    `w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
      active
        ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-100 shadow-xs'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
    }`;

  return (
    <>
      {/* Mobile / Tablet backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-[2px] lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[252px] bg-white border-r border-[#E6EAF2] flex flex-col transition-transform duration-300 ease-out lg:static lg:translate-x-0 lg:z-auto lg:rounded-3xl lg:border lg:shadow-panel lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4 ${
          open ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
        aria-label="Primary sidebar navigation"
      >
        {/* Top brand bar */}
        <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-100">
          <button
            type="button"
            onClick={() => handleNav(() => { onSelectFilter('All'); onNavigate('/'); })}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-600/25 group-hover:scale-105 transition-transform">
              <Gamepad2 className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-extrabold text-[15px] text-slate-900 tracking-tight">
                Aarhi Games
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Gaming Hub
              </span>
            </div>
          </button>

          <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {totalGames}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable nav content */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {/* Primary two quick-nav buttons (structural match to reference) */}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => handleNav(() => { onSelectFilter('All'); onNavigate('/'); })}
              className={navItemClass(route.name === 'dashboard' && activeFilter === 'All')}
            >
              <span className="flex items-center gap-2.5">
                <Home className="w-4 h-4 shrink-0" />
                Dashboard
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(() => { onSelectFilter('All'); onNavigate('/games'); })}
              className={navItemClass(route.name === 'all')}
            >
              <span className="flex items-center gap-2.5">
                <LayoutGrid className="w-4 h-4 shrink-0" />
                All Games
              </span>
              <span className="text-xs font-semibold text-slate-400">{totalGames}</span>
            </button>
          </div>

          {/* Highlighted Quick-Pick Promo Card (structural match to reference promo tile) */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 p-4 text-white shadow-sm shadow-blue-600/20">
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/15 blur-lg pointer-events-none" />
            <div className="absolute -right-2 -bottom-4 opacity-20 pointer-events-none">
              <Sparkles className="w-20 h-20" />
            </div>
            <p className="relative text-[10px] font-bold uppercase tracking-widest text-blue-100">
              Quick Pick
            </p>
            <p className="relative mt-1 font-display font-bold text-[15px] leading-snug">
              Jump into a random game now
            </p>
            <button
              type="button"
              onClick={() => handleNav(onPlayRandom)}
              className="relative mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold transition active:scale-95 cursor-pointer shadow-sm"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Play Random
            </button>
          </div>

          {/* Collapsible Section 1: Library / Categories */}
          <div className="rounded-2xl border border-[#E6EAF2] bg-slate-50/60 p-2">
            <button
              type="button"
              onClick={() => setLibraryOpen((v) => !v)}
              className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <span>Categories</span>
              {libraryOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
            {libraryOpen && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => handleNav(() => { onSelectFilter('Featured'); onNavigate('/games'); })}
                  className={navItemClass(activeFilter === 'Featured')}
                >
                  <span className="flex items-center gap-2.5">
                    <Star className="w-4 h-4 text-amber-500 shrink-0" />
                    Featured
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNav(() => { onSelectFilter('Recent'); onNavigate('/games'); })}
                  className={navItemClass(activeFilter === 'Recent')}
                >
                  <span className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                    Recently Added
                  </span>
                </button>
                {categories
                  .filter((c) => c !== 'All')
                  .map((category) => {
                    const Icon = CATEGORY_ICONS[category] || Gamepad2;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() =>
                          handleNav(() => {
                            onSelectFilter(category);
                            onNavigate('/games');
                          })
                        }
                        className={navItemClass(activeFilter === category)}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-blue-500 shrink-0" />
                          {category}
                        </span>
                      </button>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Collapsible Section 2: Quick Access */}
          <div className="rounded-2xl border border-[#E6EAF2] bg-slate-50/60 p-2">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <span>Quick Access</span>
              {moreOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
            {moreOpen && (
              <div className="mt-1 space-y-1">
                <button
                  type="button"
                  onClick={() => handleNav(() => onNavigate('/favorites'))}
                  className={navItemClass(route.name === 'favorites')}
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                    Favorites
                  </span>
                  {favoritesCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[11px] font-bold">
                      {favoritesCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav(onOpenControls)}
                  className={navItemClass(false)}
                >
                  <span className="flex items-center gap-2.5">
                    <Keyboard className="w-4 h-4 text-slate-500 shrink-0" />
                    Controls Guide
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom sidebar footer */}
        <div className="px-4 py-3 border-t border-slate-100 text-[11px] text-slate-400">
          © {new Date().getFullYear()} Aarhi Games. All rights reserved.
        </div>
      </aside>
    </>
  );
}
