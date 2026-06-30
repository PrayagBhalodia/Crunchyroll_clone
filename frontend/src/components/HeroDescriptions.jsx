import React from 'react'
import Watchlist from './Watchlist'
import PlayBtn from './PlayBtn';

export default function HeroDescriptions(props) {
    const cleanSynopsis = props.currentAnime.synopsis ? props.currentAnime.synopsis.split(/\[|\(/)[0].trim() : "No synopsis available.";

    return (
        <>
            <div className='flex' >
                <div className='flex ' style={{ width: '65%', color: 'white', justifyContent: 'space-around', flexDirection: 'column', }}>
                    <div style={{ paddingTop: '20%', marginLeft: '20px' }}>
                        <h2 className='heroName'>{props.currentAnime.title_english || props.currentAnime.title}</h2>
                        <h6 className='heroDescription'>{cleanSynopsis}</h6>
                    </div>
                    <div>
                        <div className="flex g-10" style={{ marginBottom: '15px', marginLeft: '20px' }}>
                            {props.currentAnime.genres.map((genre) => (
                                <span
                                    key={genre.mal_id}
                                    style={{
                                        background: 'grey',
                                        padding: '10px',
                                        borderRadius: '5px',
                                        fontSize: '20px'
                                    }}
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>
                        <div className="flex">
                            {props.currentAnime.trailer.embed_url &&
                                <button 
                                    className='watchNow-btn align-center g-10'
                                    onClick={() => (props.setIsTrailerOpen(true))}
                                >
                                    <PlayBtn fill='#000000'/>
                                    Trailer
                                </button>
                            }
                            <button className='watchNow-btn align-center g-10'>
                                <PlayBtn fill={'#000000'}/>
                                Start Watching
                            </button>
                            <Watchlist text={'Add to WatchList'} />
                        </div>
                    </div>
                </div>
                <div className='hero-image-container'>
                    <img className='hero-image' src={props.currentAnime.images.jpg.large_image_url} alt={props.currentAnime.title} />
                </div>
            </div>
            {props.isTrailerOpen && (
                <div className="trailer-modal-overlay" onClick={() => props.setIsTrailerOpen(false)}>
                    <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={() => props.setIsTrailerOpen(false)}>✖</button>
                        <iframe 
                            width="100%" 
                            height="100%" 
                            src={props.currentAnime.trailer.embed_url} 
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
