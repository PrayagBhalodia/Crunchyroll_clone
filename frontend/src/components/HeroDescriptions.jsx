import React from 'react'
import Watchlist from './Watchlist'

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
                                    <svg
                                        fill="#000000"
                                        width="35"
                                        height="35"
                                        viewBox="0 0 512 512"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <g>
                                            <path className="st0" d="M256,0C114.625,0,0,114.625,0,256c0,141.374,114.625,256,256,256c141.374,0,256-114.626,256-256 C512,114.625,397.374,0,256,0z M351.062,258.898l-144,85.945c-1.031,0.626-2.344,0.657-3.406,0.031 c-1.031-0.594-1.687-1.702-1.687-2.937v-85.946v-85.946c0-1.218,0.656-2.343,1.687-2.938c1.062-0.609,2.375-0.578,3.406,0.031 l144,85.962c1.031,0.586,1.641,1.718,1.641,2.89C352.703,257.187,352.094,258.297,351.062,258.898z" />
                                        </g>
                                    </svg>
                                    Trailer
                                </button>
                            }
                            <button className='watchNow-btn align-center g-10'>
                                <svg
                                    fill="#000000"
                                    width="35"
                                    height="35"
                                    viewBox="0 0 512 512"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <g>
                                        <path className="st0" d="M256,0C114.625,0,0,114.625,0,256c0,141.374,114.625,256,256,256c141.374,0,256-114.626,256-256 C512,114.625,397.374,0,256,0z M351.062,258.898l-144,85.945c-1.031,0.626-2.344,0.657-3.406,0.031 c-1.031-0.594-1.687-1.702-1.687-2.937v-85.946v-85.946c0-1.218,0.656-2.343,1.687-2.938c1.062-0.609,2.375-0.578,3.406,0.031 l144,85.962c1.031,0.586,1.641,1.718,1.641,2.89C352.703,257.187,352.094,258.297,351.062,258.898z" />
                                    </g>
                                </svg>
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
