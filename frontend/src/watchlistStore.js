// Watchlist store.
//
// Persistence is localStorage only — this app has no backend or global store.
// Everything lives under a single key as a map keyed by anime id:
//
//   { [id]: { status, anime: <snapshot> } }
//
// We keep a trimmed snapshot of the anime (title, poster, subtype, ...) so the
// /watchlist page can render its cards without re-fetching Kitsu for every item.
//
// Writes go through a tiny pub/sub so open dropdowns and the watchlist page
// re-render immediately (localStorage does not emit events in the same tab).

import { useEffect, useState } from 'react';

const KEY = 'crunchyroll-watchlist';

// The status options, shared by the dropdown menu and the page filter bar.
export const WATCHLIST_STATUSES = [
  { value: 'watching', label: 'Watching' },
  { value: 'on-hold', label: 'On-Hold' },
  { value: 'plan-to-watch', label: 'Plan to Watch' },
  { value: 'dropped', label: 'Dropped' },
  { value: 'completed', label: 'Completed' },
];

export function statusLabel(value) {
  return WATCHLIST_STATUSES.find((s) => s.value === value)?.label || value;
}

// --- storage helpers --------------------------------------------------------

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function write(map) {
  localStorage.setItem(KEY, JSON.stringify(map));
  emit();
}

// Accept either a raw Kitsu resource ({ id, attributes }) coming from a button,
// or an already-trimmed snapshot coming back from the watchlist page.
function toSnapshot(anime) {
  if (anime.attributes) {
    const a = anime.attributes;
    return {
      id: anime.id,
      title: a.titles?.en || a.canonicalTitle,
      poster: a.posterImage?.medium || a.posterImage?.small || a.posterImage?.large,
      subtype: a.subtype,
      episodeCount: a.episodeCount,
      episodeLength: a.episodeLength,
    };
  }
  return anime;
}

// --- pub/sub ----------------------------------------------------------------

const listeners = new Set();
function emit() {
  listeners.forEach((cb) => cb());
}
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

// --- public API -------------------------------------------------------------

export function getWatchlistItems() {
  return Object.values(read());
}

export function getStatus(id) {
  return read()[id]?.status || null;
}

export function setStatus(anime, status) {
  const snapshot = toSnapshot(anime);
  const map = read();
  map[snapshot.id] = { status, anime: snapshot };
  write(map);
}

export function removeFromWatchlist(id) {
  const map = read();
  delete map[id];
  write(map);
}

// --- hooks ------------------------------------------------------------------

// Live status for a single anime — re-renders when that anime's status changes.
export function useWatchlistStatus(id) {
  const [status, setStatusState] = useState(() => (id ? getStatus(id) : null));

  useEffect(() => {
    const sync = () => setStatusState(id ? getStatus(id) : null);
    sync();
    return subscribe(sync);
  }, [id]);

  return status;
}

// Live list of every saved item — used by the watchlist page.
export function useWatchlist() {
  const [items, setItems] = useState(() => getWatchlistItems());

  useEffect(() => {
    const sync = () => setItems(getWatchlistItems());
    return subscribe(sync);
  }, []);

  return items;
}
