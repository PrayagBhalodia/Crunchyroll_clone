import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWatchlist, WATCHLIST_STATUSES } from '../watchlistStore'
import WatchlistMenu from '../components/WatchlistMenu'

const FILTERS = [{ value: 'all', label: 'All' }, ...WATCHLIST_STATUSES];

function WatchlistCard({ anime }) {
    const navigate = useNavigate();

    return (
        <div className="watchlist-card">
            <div className="watchlist-card-poster" onClick={() => navigate(`/anime/${anime.id}`)}>
                <img src={anime.poster} alt={anime.title} />

                {anime.episodeCount != null && (
                    <span className="watchlist-card-badge">{anime.episodeCount}</span>
                )}
            </div>

            {/* Kept outside .watchlist-card-poster so the dropdown isn't clipped
                by the poster's overflow: hidden. */}
            <WatchlistMenu
                anime={anime}
                menuAlign="right"
                wrapperClassName="watchlist-menu-wrapper watchlist-card-menu-wrapper"
                renderTrigger={({ toggle }) => (
                    <button
                        type="button"
                        className="watchlist-card-menu"
                        onClick={(e) => { e.stopPropagation(); toggle(); }}
                    >
                        &#8942;
                    </button>
                )}
            />

            <div className="watchlist-card-title">{anime.title}</div>
            <div className="watchlist-card-meta">
                <span>{anime.subtype || 'Unknown'}</span>
                <span className="watchlist-card-dot">•</span>
                <span>{anime.episodeLength ? `${anime.episodeLength}m` : 'Unknown'}</span>
            </div>
        </div>
    );
}

export default function WatchList() {
    const items = useWatchlist();
    const [filter, setFilter] = useState('all');

    const visible = filter === 'all'
        ? items
        : items.filter((item) => item.status === filter);

    return (
        <div className="watchlist-page">
            <div className="watchlist-filters">
                {FILTERS.map((f) => (
                    <button
                        key={f.value}
                        className={`watchlist-filter ${filter === f.value ? 'is-active' : ''}`}
                        onClick={() => setFilter(f.value)}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {visible.length === 0 ? (
                <div className="watchlist-empty">
                    {items.length === 0
                        ? 'Your watchlist is empty. Add anime from the home page or a series page.'
                        : 'Nothing in this category yet.'}
                </div>
            ) : (
                <div className="watchlist-grid">
                    {visible.map(({ anime }) => (
                        <WatchlistCard key={anime.id} anime={anime} />
                    ))}
                </div>
            )}
        </div>
    );
}
