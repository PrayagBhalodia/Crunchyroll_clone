import React from 'react'
import { useState, useEffect } from 'react'
import HeroDescriptions from './HeroDescriptions';
import { kitsuClient } from '../kitsuClient';

export default function Hero() {

    const [trendingAnime, setTrendingAnime] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                let url = "/anime?filter[status]=current&sort=popularityRank&page[limit]=10&include=categories";
                let data = await kitsuClient.enqueue(url);
                setTrendingAnime(data.data);

            }
            catch (error) {
                console.error("Error fetching anime:", error);
            }
        };
        fetchTrending();
    }, []);

    useEffect(() => {
        if (trendingAnime.length === 0 || isTrailerOpen || isMenuOpen) return;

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

    }, [trendingAnime.length , isTrailerOpen, isMenuOpen]);

    if (trendingAnime.length === 0) {
        return <></>;
    }

    const currentAnime = trendingAnime[currentIndex];

    return (
        <HeroDescriptions
        currentAnime={currentAnime}
        isTrailerOpen={isTrailerOpen}
        setIsTrailerOpen={setIsTrailerOpen}
        onMenuToggle={setIsMenuOpen}/>
    )
}
