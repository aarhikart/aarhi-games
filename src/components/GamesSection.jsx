import React from 'react';
import {
  LayoutGrid,
  List,
  SearchX,
  RotateCcw,
  Star,
  Gamepad2,
  SlidersHorizontal,
} from 'lucide-react';
import GameCard from './GameCard.jsx';

export default function GamesSection({
  id,
  title,
  subtitle,
  icon = 'grid',
  games,
  categories,
  activeFilter,
  onSelectFilter,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onResetFilters,
  showViewAll = false,
  onViewAll,
  showFilterBar = true,
  isFavorite,
  onToggleFavorite,
  onPlayGame,
  onViewDetails,
}) {
  const filterTabs = ['All', 'Featured', 'Recent', ...categories.filter((c) => c !== 'All')];

  const getTabLabel = (tab) => {
    if (tab === 'Recent') return 'Recently Added';
    return tab;
  };

  return (
    <section id={id} className="space-y-4">
      {/* Header row (matching reference "All slots" + right pill button layout) */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
              icon === 'star'
                ? 'bg-amber-50 border-amber-200/80 text-amber-500'
                : 'bg-blue-50 border-blue-200/80 text-blue-600'
            }`}
          >
            {icon === 'star' ? (
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            ) : (
              <Gamepad2 className="w-4 h-4" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-tight">
                {title}
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200/70 text-xs font-bold text-slate-600 tabular-nums">
                {games.length}
              </span>
            </div>
            {subtitle && <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>}
          </div>
        </div>

        {showViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="px-4 py-1.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold shadow-xs transition active:scale-95 cursor-pointer"
          >
            View all
          </button>
        )}
      </div>

      {/* Filter pill tabs + Sort + View toggle */}
      {showFilterBar && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E6EAF2] rounded-2xl p-2 shadow-card">
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0"
            role="tablist"
            aria-label="Filter games by category"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {getTabLabel(tab)}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <div className="inline-flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-xl bg-slate-50 border border-[#E6EAF2]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                aria-label="Sort games"
                className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Sort: Featured</option>
                <option value="recent">Sort: Recently Added</option>
                <option value="name">Sort: Name (A–Z)</option>
              </select>
            </div>

            <div className="inline-flex items-center rounded-xl bg-slate-50 border border-[#E6EAF2] p-0.5">
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-blue-600 shadow-xs'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                aria-label="List view"
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-blue-600 shadow-xs'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results grid or empty state */}
      {games.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E6EAF2] shadow-card p-10 sm:p-14 text-center">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
            <SearchX className="w-7 h-7" />
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900">No games found</h3>
          <p className="mt-1.5 text-sm text-slate-500 max-w-sm mx-auto">
            {searchQuery
              ? `No games match "${searchQuery}" in this view. Try another title or clear your filters.`
              : 'No games match the currently selected category.'}
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      ) : viewMode === 'list' ? (
        <div className="flex flex-col gap-3">
          {games.map((game) => (
            <GameCard
              key={game.slug}
              game={game}
              layout="list"
              isFavorite={isFavorite(game.slug)}
              onToggleFavorite={onToggleFavorite}
              onPlayGame={onPlayGame}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {games.map((game) => (
            <GameCard
              key={game.slug}
              game={game}
              layout="grid"
              isFavorite={isFavorite(game.slug)}
              onToggleFavorite={onToggleFavorite}
              onPlayGame={onPlayGame}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </section>
  );
}
