import React from 'react'
import WatchlistBtn from './WatchlistBtn'
import PlayBtn from './PlayBtn';

export default function HeroDescriptions({ currentAnime, isTrailerOpen, setIsTrailerOpen, onMenuToggle }) {
    const attributes = currentAnime.attributes;
    const cleanSynopsis = attributes.synopsis ? attributes.synopsis.split(/\[|\(/)[0].trim() : "No synopsis available.";
    const trailerUrl = attributes.youtubeVideoId ? `https://www.youtube.com/embed/${attributes.youtubeVideoId}` : null;

    return (
        <>
            <div className='flex'>
                <div className='hero-text flex'>
                    <div className='hero-heading'>
                        <h2 className='heroName'>{attributes.titles?.en || attributes.titles?.en_us || attributes.canonicalTitle}</h2>
                        <h6 className='heroDescription'>{cleanSynopsis}</h6>
                    </div>
                    <div>
                        <div className="hero-genres flex g-10">
                            {attributes.genres.slice(0, 5).map((genre) => (
                                <span key={genre.id} className="genre-pill">{genre.name}</span>
                            ))}
                        </div>
                        <div className="flex">
                            {trailerUrl &&
                                <button
                                    className='watchNow-btn align-center g-10'
                                    onClick={() => setIsTrailerOpen(true)}
                                >
                                    <PlayBtn fill='#000000' />
                                    Trailer
                                </button>
                            }
                            <button className='watchNow-btn align-center g-10'>
                                <PlayBtn fill={'#000000'} />
                                Start Watching
                            </button>
                            <WatchlistBtn
                                dropdown
                                anime={currentAnime}
                                text={'Add to WatchList'}
                                onMenuToggle={onMenuToggle}
                            />
                        </div>
                    </div>
                </div>
                <div className='hero-image-container'>
                    <img className='hero-image' src={attributes.posterImage?.large} alt={attributes.canonicalTitle} />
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
        </>
    )
}
