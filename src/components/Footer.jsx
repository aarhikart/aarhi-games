import React from 'react';
import { Gamepad2, Heart } from 'lucide-react';

export default function Footer({
  totalGames,
  categories,
  onNavigate,
  onSelectFilter,
  onOpenControls,
}) {
  return (
    <footer className="mt-10 bg-white border border-[#E6EAF2] rounded-3xl shadow-card px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="sm:col-span-2 lg:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-extrabold text-base text-slate-900 leading-tight">
                Aarhi Games
              </p>
              <p className="text-[11px] font-medium text-slate-400">
                Centralized Browser Gaming Dashboard
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            A clean, unified launcher bringing all {totalGames} original games from{' '}
            <code className="text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
              Games-all
            </code>{' '}
            together with custom artwork, game guides, and instant full-screen play.
          </p>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">
            Explore
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>
              <button
                type="button"
                onClick={() => {
                  onSelectFilter('All');
                  onNavigate('/');
                }}
                className="hover:text-blue-600 transition cursor-pointer"
              >
                Dashboard Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onSelectFilter('Featured');
                  onNavigate('/games');
                }}
                className="hover:text-blue-600 transition cursor-pointer"
              >
                Featured Games
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/favorites')}
                className="hover:text-blue-600 transition cursor-pointer inline-flex items-center gap-1"
              >
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                Saved Favorites
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenControls}
                className="hover:text-blue-600 transition cursor-pointer"
              >
                Controls Guide
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">
            Categories
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectFilter(cat);
                    onNavigate('/games');
                  }}
                  className="hover:text-blue-600 transition cursor-pointer"
                >
                  {cat === 'All' ? `All Games (${totalGames})` : cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Aarhi Games. All rights reserved.</p>
        <p>{totalGames} Playable Original Games · Aarhi Games</p>
      </div>
    </footer>
  );
}
