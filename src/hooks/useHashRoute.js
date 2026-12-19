import { useEffect, useState, useCallback } from 'react';

function parseHash() {
  const raw = window.location.hash || '#/';
  const path = raw.startsWith('#') ? raw.slice(1) : raw;
  const clean = path.split('?')[0] || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return { name: 'dashboard', slug: null };
  if (parts[0] === 'game' && parts[1]) {
    return { name: 'details', slug: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === 'play' && parts[1]) {
    return { name: 'play', slug: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === 'favorites') return { name: 'favorites', slug: null };
  if (parts[0] === 'games') return { name: 'all', slug: null };
  return { name: 'dashboard', slug: null };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to) => {
    const normalized = to.startsWith('#') ? to : `#${to}`;
    if (window.location.hash === normalized) {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = normalized;
  }, []);

  return { route, navigate };
}
