import React from 'react'
import { useState, useEffect } from 'react'
import HeroDescriptions from './HeroDescriptions';

export default function Hero() {

    const [trendingAnime, setTrendingAnime] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                let url = "https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&filter=airing&limit=10";
                let response = await fetch(url);
                let data = await response.json();
                setTrendingAnime(data.data);

            }
            catch (error) {
                console.error("Error fetching anime:", error);
            }
        };
        fetchTrending();
    }, []);

    useEffect(() => {
        if (trendingAnime.length === 0 || isTrailerOpen) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                if (prevIndex === trendingAnime.length - 1) {
                    return 0;
                }
                else {
                    return prevIndex + 1;
                }
            });

        }, 7000);

        return () => {
            clearInterval(timer);
        };

    }, [trendingAnime.length , isTrailerOpen]);

    if (trendingAnime.length === 0) {
        return <div style={{ color: 'white' }}>Loading ...</div>;
    }

    const currentAnime = trendingAnime[currentIndex];

    return (
        <HeroDescriptions 
        currentAnime={currentAnime}
        isTrailerOpen={isTrailerOpen} 
        setIsTrailerOpen={setIsTrailerOpen}/>
    )
}
