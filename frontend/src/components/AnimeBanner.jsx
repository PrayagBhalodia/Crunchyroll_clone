import React from 'react'
import { Link } from 'react-router-dom';
import bannerImage from './AnimeBannerBackground.png';
import WatchlistBtn from './WatchlistBtn';
import PlayBtn from './PlayBtn';

export default function AnimeBanner({ anime, isTrailerOpen, setIsTrailerOpen }) {

    const attributes = anime.attributes;
    const title = attributes.titles?.en || attributes.canonicalTitle;
    const cleanSynopsis = attributes.synopsis ? attributes.synopsis.split(/\[|\(/)[0].trim() : "No synopsis available.";
    const rating = attributes.averageRating ? (attributes.averageRating / 10).toFixed(2) : 'N/A';
    const duration = attributes.episodeLength ? `${attributes.episodeLength} min per ep` : 'Unknown';
    const trailerUrl = attributes.youtubeVideoId ? `https://www.youtube.com/embed/${attributes.youtubeVideoId}` : null;

    const renderNames = (names) =>
        names && names.length > 0
            ? names.map((item) => <span key={item.id} className="meta-name">{item.name}</span>)
            : <span style={{ marginLeft: '5px' }}>N/A</span>;

    return (
        <div>
            <img src={bannerImage} className='AnimeBannerBackground' alt="Anime Banner Background" />

            <div className="anime-banner-content flex align-center g-30">
                <div className="anime-banner-poster">
                    <img src={attributes.posterImage?.large} alt={title} />
                </div>

                <div className="flex g-30" style={{ flexDirection: 'column' }}>
                    <div className="anime-banner-breadcrumb">
                        <Link className='home-btn' to="/">Home</Link>
                        <span>|</span>
                        <span>{attributes.subtype}</span>
                        <span>|</span>
                        <span className="anime-banner-title-muted">{title}</span>
                    </div>

                    <h2>{title}</h2>
                    <div className="container f-grey anime-banner-synopsis">{cleanSynopsis}</div>

                    <div className="flex g-30">
                        <button className="animeBanner-btn" onClick={() => setIsTrailerOpen(true)}>
                            <PlayBtn fill={'black'} />
                            Watch Trailer
                        </button>
                        <button className="animeBanner-btn">
                            <PlayBtn fill={'black'} />
                            Watch Now
                        </button>
                        <button className="animeBanner-btn">
                            <WatchlistBtn fill={'black'} />
                            Add to Watchlist
                        </button>
                    </div>
                </div>

                <div className="anime-banner-meta flex g-10 justify-center">
                    <div className="flex">
                        <span className="meta-label">Duration : </span>
                        <span style={{ marginLeft: '5px' }}>{duration}</span>
                    </div>
                    <div className="flex">
                        <span className="meta-label">Status : </span>
                        <span style={{ marginLeft: '5px' }}>{attributes.status}</span>
                    </div>
                    <div className="meta-genres flex g-10">
                        <span className="meta-label align-center">Genres : </span>
                        {attributes.genres.map((genre) => (
                            <span key={genre.id} className="genre-tag">{genre.name}</span>
                        ))}
                    </div>
                    <div>
                        <span className="meta-label">Rating : </span>
                        <span style={{ marginLeft: '5px' }}>{rating}</span>
                    </div>
                    <div>
                        <span className="meta-label">Studios : </span>
                        {renderNames(attributes.studios)}
                    </div>
                    <div>
                        <span className="meta-label">Producers : </span>
                        {renderNames(attributes.producers)}
                    </div>
                </div>
            </div>

            {isTrailerOpen && (
                <div className="trailer-modal-overlay" onClick={() => setIsTrailerOpen(false)}>
                    <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={() => setIsTrailerOpen(false)}>✖</button>
                        <iframe
                            width="100%"
                            height="100%"
                            src={trailerUrl}
                            title="Anime Trailer"
                            frameBorder="0"
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    )
}
