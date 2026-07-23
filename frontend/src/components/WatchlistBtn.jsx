import React from 'react'
import { useNavigate } from 'react-router-dom'
import WatchlistMenu from './WatchlistMenu'
import { statusLabel } from '../watchlistStore'

// The bookmark path is two sub-paths combined with fillRule="evenodd": the
// second one cuts a hole out of the first, giving the hollow/outline look.
// Dropping the second sub-path leaves a solid (filled) bookmark.
const OUTLINE_D = "M19.0001 20.5858C19.0001 21.4767 17.9229 21.9229 17.293 21.2929L12.0001 16L6.7071 21.2929C6.07714 21.9229 5 21.4767 5 20.5858L5.00006 3H19.0001V20.5858ZM7.00001 18.1716L7.00006 5H17.0001V18.1716L12.0001 13.1716L7.00001 18.1716Z";
const FILLED_D = "M19.0001 20.5858C19.0001 21.4767 17.9229 21.9229 17.293 21.2929L12.0001 16L6.7071 21.2929C6.07714 21.9229 5 21.4767 5 20.5858L5.00006 3H19.0001V20.5858Z";

export function BookmarkIcon({ filled = false, fill = '#F47521', size = '35' }) {
    return (
        <svg
            fill={fill}
            height={size}
            width={size}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            style={{ cursor: 'pointer' }}
        >
            <path fillRule="evenodd" clipRule="evenodd" d={filled ? FILLED_D : OUTLINE_D}></path>
        </svg>
    );
}

export default function WatchlistBtn(props) {
    const size = props.size || "35";
    const fill = props.fill || "#F47521";
    const navigate = useNavigate();

    // Dropdown mode: only the Hero banner and Anime detail banner opt in.
    if (props.dropdown) {
        return (
            <WatchlistMenu
                anime={props.anime}
                onOpenChange={props.onMenuToggle}
                renderTrigger={({ status, toggle }) => (
                    <button
                        type="button"
                        className={props.className || 'nav-img'}
                        onClick={toggle}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', ...props.style }}
                    >
                        <BookmarkIcon filled={!!status} fill={fill} size={size} />
                        <span className="watchlist-btn-label">{status ? statusLabel(status) : props.text}</span>
                    </button>
                )}
            />
        );
    }

    // Plain mode: icon-only (AnimeCard, Anime sidebar) or a simple link (Navbar).
    return (
        <button
            type="button"
            className="nav-img"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={props.to ? () => navigate(props.to) : undefined}
        >
            <BookmarkIcon fill={fill} size={size} />
            {props.text && <p className="nav-img-name">{props.text}</p>}
        </button>
    );
}
