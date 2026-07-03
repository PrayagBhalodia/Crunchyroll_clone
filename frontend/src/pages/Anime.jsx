import React, { useState, useEffect } from 'react'
import { jikanQueue } from '../jikanQueue';
import { useParams ,useNavigate } from 'react-router-dom';
import AnimeBanner from '../components/AnimeBanner'
import AnimeCard from '../components/AnimeCard'
import PlayBtn from '../components/PlayBtn';
import Watchlist from '../components/Watchlist';

export default function Anime() {

    const navigate = useNavigate() ;
    const { id } = useParams();
    const [targetAnime, setTargetAnime] = useState(null);

    const [isTrailerOpen, setIsTrailerOpen] = useState(false);
    const [list, setList] = useState([]);
    const [list2, setList2] = useState([]);

    const url = `https://api.jikan.moe/v4/top/anime?&filter=favorite&limit=25`;
    const url2 = `https://api.jikan.moe/v4/anime?type=tv&status=airing&order_by=popularity&limit=10`;

    useEffect(() => {
        const fetchData = async () => {
            try {
                let targetData = await jikanQueue.enqueue(`https://api.jikan.moe/v4/anime/${id}/full`);
                setTargetAnime(targetData.data);
                let data = await jikanQueue.enqueue(url);
                setList(data.data);
                let data2 = await jikanQueue.enqueue(url2);
                setList2(data2.data);
            }
            catch (error) {
                console.error("Error fetching anime:", error);
            }
        }
        fetchData();
        window.scrollTo(0, 0);
    }, [id,url, url2]);

    if (!targetAnime) {
        return (
            <div className="flex align-center justify-center" style={{ height: '100vh', color: '#F47521', fontSize: '2rem' }}>
                Loading Anime Data...
            </div>
        );
    }

    return (
        <>
            <AnimeBanner anime={targetAnime} setIsTrailerOpen={setIsTrailerOpen} isTrailerOpen={isTrailerOpen} />
            <div className='flex' style={{ marginTop: '50px' }}>
                <div style={{ width: '75%' }}>
                    <h2 style={{ marginLeft: '4vw', marginBottom: '40px' }}>Recommended For You</h2>
                    <div className='flex g-30' style={{ flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                        {list.map((anime) => (
                            <AnimeCard key={anime.mal_id} anime={anime} />
                        ))}
                    </div>
                </div>
                <div style={{ width: '25%', padding: '10px', borderRadius: '20px', marginRight: '3vw' }}>
                    <h4 style={{ marginLeft: '4vw', marginTop: '20px' }}>Most Popular Airings</h4>
                    <div className='flex g-30 my-10' style={{ borderRadius: '20px', padding: '30px', flexDirection: 'column', backgroundColor: '#1a1818' }}>
                        {list2.slice(0, 9).map((anime) => (
                            <div style={{ borderBottom: '1px solid grey' }} key={anime.mal_id} >
                                <div className='flex g-30 ' style={{ height: '18vh', paddingBottom: '40px', borderBottom: '1px solid grey' }}>
                                    <img style={{ width: '6vw', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }}
                                        src={anime.images.jpg.image_url} alt={anime.english_title || anime.title} 
                                        onClick={() => navigate(`/anime/${anime.mal_id}`)}/>
                                    <div className='flex' style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
                                        <span onClick={() => navigate(`/anime/${anime.mal_id}`)}>{anime.english_title || anime.title}</span>
                                        <div className='flex g-10' style={{ justifyContent: 'start', alignItems: 'center' }}>
                                            <PlayBtn />
                                            <Watchlist />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {list2.length>0 && <div>
                            <div className='flex g-30 ' style={{ height: '18vh', paddingBottom: '40px'}}>
                                <img style={{ width: '6vw', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }}
                                    src={list2[9].images.jpg.image_url} alt={list2[9].english_title || list2[9].title} 
                                    onClick={() => navigate(`/anime/${list2[9].mal_id}`)}/>
                                <div className='flex' style={{ flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <span onClick={() => navigate(`/anime/${list2[9].mal_id}`)} >{list2[9].english_title || list2[9].title}</span>
                                    <div className='flex g-10' style={{ justifyContent: 'start', alignItems: 'center' }}>
                                        <PlayBtn />
                                        <Watchlist />
                                    </div>
                                </div>
                            </div>
                        </div>}
                    </div>
                </div>
            </div>
        </>
    )
}
