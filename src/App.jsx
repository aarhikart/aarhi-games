import React, { useMemo, useState, useCallback } from 'react';
import {
  GAMES_CATALOG,
  CATEGORIES,
  HERO_GAME,
  FEATURED_GAMES,
  RECENTLY_ADDED_GAMES,
  getGameBySlug,
  getRelatedGames,
} from './data/gamesCatalog.js';
import { useFavorites } from './hooks/useFavorites.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import ControlsModal from './components/ControlsModal.jsx';
import Footer from './components/Footer.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import GameDetailsPage from './pages/GameDetailsPage.jsx';
import PlayGamePage from './pages/PlayGamePage.jsx';
import GamesSection from './components/GamesSection.jsx';

export default function App() {
  const { route, navigate } = useHashRoute();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const handlePlayGame = useCallback(
    (game) => {
      if (!game) return;
      navigate(`/play/${game.slug}`);
    },
    [navigate]
  );

  const handleViewDetails = useCallback(
    (game) => {
      if (!game) return;
      navigate(`/game/${game.slug}`);
    },
    [navigate]
  );

  const handlePlayRandom = useCallback(() => {
    if (GAMES_CATALOG.length === 0) return;
    const pick = GAMES_CATALOG[Math.floor(Math.random() * GAMES_CATALOG.length)];
    navigate(`/play/${pick.slug}`);
  }, [navigate]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('All');
    setSortBy('featured');
  }, []);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = GAMES_CATALOG.filter((game) => {
      if (activeFilter === 'Featured' && !game.featured) return false;
      if (activeFilter === 'Recent' && !game.recentlyAdded) return false;
      if (
        activeFilter !== 'All' &&
        activeFilter !== 'Featured' &&
        activeFilter !== 'Recent' &&
        game.category !== activeFilter
      ) {
        return false;
      }

      if (!q) return true;
      return (
        game.name.toLowerCase().includes(q) ||
        game.subtitle.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.shortDescription.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      list = [...list].sort((a, b) => a.addedRank - b.addedRank);
    } else {
      list = [...list].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.addedRank - b.addedRank;
      });
    }

    return list;
  }, [searchQuery, activeFilter, sortBy]);

  const favoriteGames = useMemo(
    () => GAMES_CATALOG.filter((g) => favorites.includes(g.slug)),
    [favorites]
  );

  // Full-screen dedicated Play view
  if (route.name === 'play') {
    const playGame = getGameBySlug(route.slug);
    return (
      <PlayGamePage
        game={playGame}
        onNavigate={navigate}
        onViewDetails={handleViewDetails}
      />
    );
  }

  const activeDetailsGame = route.name === 'details' ? getGameBySlug(route.slug) : null;

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-slate-900">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 py-3 sm:py-4 flex gap-4 lg:gap-5 items-start">
        {/* Left Navigation Sidebar */}
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          route={route}
          activeFilter={activeFilter}
          categories={CATEGORIES}
          totalGames={GAMES_CATALOG.length}
          favoritesCount={favorites.length}
          onNavigate={navigate}
          onSelectFilter={setActiveFilter}
          onPlayRandom={handlePlayRandom}
          onOpenControls={() => setControlsOpen(true)}
        />

        {/* Right Main Content Column */}
        <div className="flex-1 min-w-0 flex flex-col gap-5 sm:gap-6">
          <TopBar
            totalGames={GAMES_CATALOG.length}
            favoritesCount={favorites.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenSidebar={() => setSidebarOpen(true)}
            onNavigate={navigate}
            onSelectFilter={setActiveFilter}
            onPlayRandom={handlePlayRandom}
            route={route}
            activeFilter={activeFilter}
          />

          <main className="flex-1 min-w-0">
            {route.name === 'details' ? (
              <GameDetailsPage
                game={activeDetailsGame}
                relatedGames={getRelatedGames(activeDetailsGame, 3)}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onPlayGame={handlePlayGame}
                onViewDetails={handleViewDetails}
                onNavigate={navigate}
                onSelectFilter={setActiveFilter}
              />
            ) : route.name === 'favorites' ? (
              <GamesSection
                id="favorites-section"
                title="Saved Favorites"
                subtitle="Quickly return to the games you bookmarked"
                icon="star"
                games={favoriteGames}
                categories={CATEGORIES}
                activeFilter={activeFilter}
                onSelectFilter={setActiveFilter}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                searchQuery=""
                showFilterBar={false}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onPlayGame={handlePlayGame}
                onViewDetails={handleViewDetails}
                onResetFilters={() => navigate('/')}
              />
            ) : (
              <DashboardPage
                heroGame={HERO_GAME}
                totalGames={GAMES_CATALOG.length}
                recentlyAddedGames={RECENTLY_ADDED_GAMES}
                featuredGames={FEATURED_GAMES}
                filteredGames={filteredGames}
                categories={CATEGORIES}
                activeFilter={activeFilter}
                onSelectFilter={setActiveFilter}
                sortBy={sortBy}
                onSortChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                searchQuery={searchQuery}
                onResetFilters={handleResetFilters}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onPlayGame={handlePlayGame}
                onViewDetails={handleViewDetails}
                onPlayRandom={handlePlayRandom}
                onNavigate={navigate}
                isDefaultHome={route.name === 'dashboard' && activeFilter === 'All'}
              />
            )}
          </main>

          <Footer
            totalGames={GAMES_CATALOG.length}
            categories={CATEGORIES}
            onNavigate={navigate}
            onSelectFilter={setActiveFilter}
            onOpenControls={() => setControlsOpen(true)}
          />
        </div>
      </div>

      <ControlsModal
        open={controlsOpen}
        onClose={() => setControlsOpen(false)}
        games={GAMES_CATALOG}
        onPlayGame={handlePlayGame}
      />
    </div>
  );
}
