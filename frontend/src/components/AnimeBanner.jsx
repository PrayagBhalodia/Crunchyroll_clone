import React from 'react'
import { Link } from 'react-router-dom';
import bannerImage from './AnimeBannerBackground.png';
import Watchlist from './Watchlist';
import PlayBtn from './PlayBtn';


export default function AnimeBanner(props) {

    const title = props.anime.title_english || props.anime.title;
    const cleanSynopsis = props.anime.synopsis ? props.anime.synopsis.split(/\[|\(/)[0].trim() : "No synopsis available."

    return (
        <div>
            <img src={bannerImage} className='AnimeBannerBackground' alt="Anime Banner Background" />

            <div className="flex align-center g-30" style={{ marginTop: '5vh', height: '70vh', justifyContent: 'space-around' }} >
                <div className="flex g-30 align-center justify-center" style={{ flexDirection: 'column', justifyContent: 'start' }}>
                    <div style={{ boxShadow: '0px 0px 20px rgba(0,0,0,0.5)' ,height: '100%' }}>
                        <img style ={{ borderRadius: '20px' }} src={props.anime.images.jpg.large_image_url} alt={title} />
                    </div>
                </div>
                <div className="flex g-30" style={{ flexDirection: 'column', justifyContent: 'start' }}>

                    <div className="flex-g-30" >
                        <Link className='home-btn' to="/">Home</Link>
                        <span>{'   |   '}</span>
                        <span>{props.anime.type}</span>
                        <span>{'   |   '}</span>
                        <span style={{ color: 'grey' }}>{title}</span>
                    </div>

                    <h2>{title}</h2>
                    <div className="container f-grey" style={{ width: '50vw' , textAlign: 'justify' }}>
                        {cleanSynopsis}
                    </div>
                    <div className="flex g-30">
                        <button className="animeBanner-btn" 
                            onClick={() => (props.setIsTrailerOpen(true))}
                        >
                            <PlayBtn fill={'black'} />
                            Watch Trailer
                        </button>
                        <button className="animeBanner-btn">
                            <PlayBtn fill={'black'} />
                            Watch Now
                        </button>
                        <button className="animeBanner-btn" >
                            <Watchlist fill={'black'} />
                            Add to Watchlist
                        </button>
                    </div>

                </div>
                <div className="flex g-10 justify-center " style={{ marginRight: '8vh', flexDirection: 'column', height: '100%', alignItems: 'start' }}>
                    <div className="flex" >
                        <span style={{ fontWeight: 'bold' }}>Duration : </span>
                        <span style={{ marginLeft: '5px' }}> {props.anime.duration}</span>
                    </div>
                    <div className="flex" >
                        <span style={{ fontWeight: 'bold' }}>Status : </span>
                        <span style={{ marginLeft: '5px' }}> {props.anime.status}</span>
                    </div>
                    <div className="flex g-10" style={{ borderBottom: '1px solid grey', borderTop: '1px solid grey', width: '100%' }}>
                        <span className="align-center" style={{ fontWeight: 'bold' }}>Genres : </span>
                        {props.anime.genres.map((genre) => (
                            <span
                                key={genre.mal_id}
                                style={{
                                    margin: '10px 0px',
                                    background: '#2b2525',
                                    padding: '5px',
                                    borderRadius: '5px',
                                    fontSize: '15px'
                                }}
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>Rating : </span>
                        <span style={{ marginLeft: '5px' }}> {props.anime.score}</span>
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>Studios : </span>
                        {props.anime.studios && props.anime.studios.map((studios) => (
                            <span
                                key={studios.mal_id}
                                style={{
                                    margin: '10px 0px',
                                    padding: '10px',
                                }}
                            >
                                {studios.name}
                            </span>
                        ))}
                        {props.anime.studios.length === 0 && <span style={{ marginLeft: '5px' }}>N/A</span>}
                    </div>
                    <div>
                        <span style={{ fontWeight: 'bold' }}>Producers : </span>
                        {props.anime.producers && props.anime.producers.map((producers) => (
                            <span
                                key={producers.mal_id}
                                style={{
                                    margin: '10px 0px',
                                    padding: '10px',
                                }}
                            >
                                {producers.name}
                            </span>
                        ))}
                        {props.anime.producers.length === 0 && <span style={{ marginLeft: '5px' }}>N/A</span>}
                    </div>
                </div>
            </div>
            {props.isTrailerOpen && (
                <div className="trailer-modal-overlay" onClick={() => props.setIsTrailerOpen(false)}>
                    <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={() => props.setIsTrailerOpen(false)}>✖</button>
                        <iframe
                            width="100%"
                            height="100%"
                            src={props.anime.trailer.embed_url}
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
