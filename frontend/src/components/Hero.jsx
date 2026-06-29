import React, { useEffectEvent } from 'react'
import { useState, useEffect } from 'react'

export default function Hero() {

    const [trendingAnime, setTrendingAnime] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                let url = "https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&filter=airing&limit=7";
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
        if (trendingAnime.length === 0) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                if (prevIndex === trendingAnime.length - 1) {
                    return 0;
                } 
                else {
                    return prevIndex + 1;
                }
            });

        }, 5000);

        return () => {
            clearInterval(timer);
        };

    }, [trendingAnime.length]);

    if (trendingAnime.length === 0) {
        return <div style={{ color: 'white' }}>Loading ...</div>;
    }

    const currentAnime = trendingAnime[currentIndex];

    return (
        <>
            <div style={{ color: 'white', padding: '20px' }}>
                <h1>{currentAnime.title_english || currentAnime.title}</h1>
            </div>
        </>
    )
}
