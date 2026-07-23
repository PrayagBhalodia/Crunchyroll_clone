import React, { useEffect, useRef, useState } from 'react';
import {
    WATCHLIST_STATUSES,
    useWatchlistStatus,
    setStatus,
    removeFromWatchlist,
} from '../watchlistStore';

// A self-contained status dropdown. The caller supplies the trigger element via
// `renderTrigger`, so the same menu backs both the bookmark button (Hero /
// AnimeBanner) and the three-dot menu on the watchlist page.
//
// `onOpenChange` is optional — the Hero passes it to pause its carousel while
// the menu is open; call sites without a carousel simply omit it.
export default function WatchlistMenu({
    anime,
    onOpenChange,
    renderTrigger,
    wrapperClassName = 'watchlist-menu-wrapper',
    menuAlign = 'left',
}) {
    const [open, setOpen] = useState(false);
    const status = useWatchlistStatus(anime?.id);
    const wrapperRef = useRef(null);

    const setOpenState = (value) => {
        setOpen(value);
        onOpenChange?.(value);
    };

    // Close on outside click — listener only lives while the menu is open, and
    // is torn down in cleanup so it never fires after the menu closes/unmounts.
    useEffect(() => {
        if (!open) return;
        const handleOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpenState(false);
            }
        };
        document.addEventListener('mousedown', handleOutside);
        return () => document.removeEventListener('mousedown', handleOutside);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const choose = (value) => {
        setStatus(anime, value);
        setOpenState(false);
    };

    const remove = () => {
        removeFromWatchlist(anime.id);
        setOpenState(false);
    };

    return (
        <div className={wrapperClassName} ref={wrapperRef}>
            {renderTrigger({ open, status, toggle: () => setOpenState(!open) })}

            {open && (
                <ul
                    className={`watchlist-menu ${menuAlign === 'right' ? 'watchlist-menu-right' : ''}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {WATCHLIST_STATUSES.map((s) => (
                        <li
                            key={s.value}
                            className={`watchlist-menu-item ${status === s.value ? 'is-active' : ''}`}
                            onClick={() => choose(s.value)}
                        >
                            {s.label}
                        </li>
                    ))}
                    {status && (
                        <>
                            <li className="watchlist-menu-divider" />
                            <li
                                className="watchlist-menu-item watchlist-menu-remove"
                                onClick={remove}
                            >
                                Remove from Watchlist
                            </li>
                        </>
                    )}
                </ul>
            )}
        </div>
    );
}
