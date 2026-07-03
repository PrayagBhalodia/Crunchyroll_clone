import React from 'react'
import PlayBtn from './PlayBtn'
import Watchlist from './Watchlist'
import { useNavigate } from 'react-router-dom';

export default function AnimeCard(props) {

    const navigate = useNavigate() ;
    
    const scored_by_fun = (x) => {
        if (!x) return "0"

        if (x >= 1000000) {
            return (x / 1000000).toFixed(2) + 'M';;
        }
        else if (x >= 1000) {
            return (x / 1000).toFixed(2) + 'K';
        }
        else {
            return x;
        }
    }

    const displayTitle = props.anime.title_english || props.anime.title;

    return (
        <>
            <div className='anime-card' onClick={() => navigate(`/anime/${props.anime.mal_id}`)} style={{overflow:'hidden'}}>
                <div className='anime-card-image-wrapper'>
                    <img className='anime-card-image' src={props.anime.images.jpg.large_image_url} alt={props.anime.title} />
                </div>
                <div className="anime-card-description flex" style={{ flexDirection: 'column', justifyContent: 'space-between', color: 'white' }}>
                    <div>
                        <span>{props.anime.title_english}</span>
                        <div className="flex g-10 f-grey" >
                            <span className='align-center'>{props.anime.score}</span>
                            <div className='align-center'>
                                <svg style={{ width: '20px', height: '20px', margin: '3px 0px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
                                </svg>
                            </div>
                            <span style={{ margin: '3px 0px' }}>{scored_by_fun(props.anime.scored_by)}</span>
                        </div>
                        <div className='f-grey'>Episodes : {props.anime.episodes}</div>
                        <div className='f-grey'>Status : {props.anime.status} ({props.anime.year})</div>
                        <div className='anime-card-description-detail'>{props.anime.synopsis}</div>
                    </div>
                    <div className='flex g-10'>
                        <PlayBtn fill={'#F47521'} size={"50"} />
                        <Watchlist size={"50"} />
                    </div>
                </div>
                <h3 className="anime-card-bottom-title">{displayTitle}</h3>
            </div>

        </>

    )
}
