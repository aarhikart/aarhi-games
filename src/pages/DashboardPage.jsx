import React from 'react';
import HeroBanner from '../components/HeroBanner.jsx';
import RecentlyAddedRow from '../components/RecentlyAddedRow.jsx';
import GamesSection from '../components/GamesSection.jsx';

export default function DashboardPage({
  heroGame,
  totalGames,
  recentlyAddedGames,
  featuredGames,
  filteredGames,
  categories,
  activeFilter,
  onSelectFilter,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onResetFilters,
  isFavorite,
  onToggleFavorite,
  onPlayGame,
  onViewDetails,
  onPlayRandom,
  onNavigate,
  isDefaultHome,
}) {
  const showEditorialSections = isDefaultHome && !searchQuery.trim();

  return (
    <div className="space-y-8">
      {/* Hero Banner + Center Floating Play Button */}
      {showEditorialSections && (
        <HeroBanner
          heroGame={heroGame}
          totalGames={totalGames}
          onPlayGame={onPlayGame}
          onViewDetails={onViewDetails}
          onPlayRandom={onPlayRandom}
        />
      )}

      {/* Recently Added Games horizontal spotlight strip (matches reference 6-card row) */}
      {showEditorialSections && (
        <RecentlyAddedRow
          games={recentlyAddedGames}
          onViewDetails={onViewDetails}
          onViewAll={() => {
            onSelectFilter('Recent');
            onNavigate('/games');
          }}
        />
      )}

      {/* Featured Games band (compact highlight when on Home) */}
      {showEditorialSections && featuredGames.length > 0 && (
        <GamesSection
          id="featured-games"
          title="Featured Games"
          subtitle="Hand-picked favorites with rich visuals and smooth gameplay"
          icon="star"
          games={featuredGames.slice(0, 6)}
          categories={categories}
          activeFilter={activeFilter}
          onSelectFilter={onSelectFilter}
          sortBy={sortBy}
          onSortChange={onSortChange}
          viewMode="grid"
          onViewModeChange={onViewModeChange}
          searchQuery={searchQuery}
          showViewAll
          showFilterBar={false}
          onViewAll={() => {
            onSelectFilter('Featured');
            onNavigate('/games');
          }}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onPlayGame={onPlayGame}
          onViewDetails={onViewDetails}
        />
      )}

      {/* Main Catalog / All Games with search, category filter tabs, sort, grid/list */}
      <GamesSection
        id="all-games"
        title={
          searchQuery.trim()
            ? `Search Results`
            : activeFilter === 'All'
            ? 'All Games'
            : activeFilter === 'Featured'
            ? 'Featured Games'
            : activeFilter === 'Recent'
            ? 'Recently Added Games'
            : `${activeFilter} Games`
        }
        subtitle={
          searchQuery.trim()
            ? `Showing matches for "${searchQuery.trim()}"`
            : 'Explore every game in your Games-all collection'
        }
        icon={activeFilter === 'Featured' ? 'star' : 'grid'}
        games={filteredGames}
        categories={categories}
        activeFilter={activeFilter}
        onSelectFilter={onSelectFilter}
        sortBy={sortBy}
        onSortChange={onSortChange}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        searchQuery={searchQuery}
        onResetFilters={onResetFilters}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        onPlayGame={onPlayGame}
        onViewDetails={onViewDetails}
      />
    </div>
  );
}
