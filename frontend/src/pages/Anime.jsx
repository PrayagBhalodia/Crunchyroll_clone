import React, { useState, useEffect } from 'react'
import { kitsuClient } from '../kitsuClient';
import { useParams, useNavigate } from 'react-router-dom';
import AnimeBanner from '../components/AnimeBanner'
import AnimeCard from '../components/AnimeCard'
import PlayBtn from '../components/PlayBtn';
import WatchlistBtn from '../components/WatchlistBtn';

const RECOMMENDED_URL = '/anime?sort=-userCount&page[limit]=20';
const POPULAR_AIRING_URL = '/anime?filter[status]=current&sort=popularityRank&page[limit]=10';

function PopularAiringItem({ anime }) {
    const navigate = useNavigate();
    const attributes = anime.attributes;
    const title = attributes.titles?.en || attributes.canonicalTitle;
    const goToAnime = () => navigate(`/anime/${anime.id}`);

    return (
        <div className='popular-airing-item'>
            <img className='popular-airing-img' src={attributes.posterImage?.small} alt={title} onClick={goToAnime} />
            <div className='flex' style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
                <span onClick={goToAnime}>{title}</span>
                <div className='flex g-10 align-center'>
                    <PlayBtn />
                    <WatchlistBtn />
                </div>
            </div>
        </div>
    );
}

export default function Anime() {

    const { id } = useParams();
    const [targetAnime, setTargetAnime] = useState(null);
    const [recommended, setRecommended] = useState([]);
    const [popularAiring, setPopularAiring] = useState([]);
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const targetData = await kitsuClient.enqueue(`/anime/${id}?include=categories,animeProductions.producer`);
                setTargetAnime(targetData.data);
                const recommendedData = await kitsuClient.enqueue(RECOMMENDED_URL);
                setRecommended(recommendedData.data);
                const popularAiringData = await kitsuClient.enqueue(POPULAR_AIRING_URL);
                setPopularAiring(popularAiringData.data);
            }
            catch (error) {
                console.error("Error fetching anime:", error);
            }
        }
        fetchData();
        window.scrollTo(0, 0);
    }, [id]);

    if (!targetAnime) {
        return (
            <div className="loading-screen flex align-center justify-center">
                Loading Anime Data...
            </div>
        );
    }

    return (
        <>
            <AnimeBanner anime={targetAnime} setIsTrailerOpen={setIsTrailerOpen} isTrailerOpen={isTrailerOpen} />
            <div className='anime-page flex'>
                <div className='recommended-section'>
                    <h2 className='recommended-heading'>Recommended For You</h2>
                    <div className='recommended-grid flex g-30'>
                        {recommended.map((anime) => (
                            <AnimeCard key={anime.id} anime={anime} />
                        ))}
                    </div>
                </div>
                <div className='popular-airing-panel'>
                    <h4 className='popular-airing-heading'>Most Popular Airings</h4>
                    <div className='popular-airing-list flex g-30 my-10'>
                        {popularAiring.slice(0, 10).map((anime) => (
                            <PopularAiringItem key={anime.id} anime={anime} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
