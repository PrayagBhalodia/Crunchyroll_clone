import React from 'react'
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AnimeGrid from '../components/AnimeGrid';

export default function Home() {
    return (
        <div>
            <Hero />
            <div className='flex' style={{ flexDirection: 'column', gap: '2rem', marginTop: '30px' }}>
                <AnimeGrid url={'https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&limit=25'} title={'Most Popular Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/seasons/upcoming?limit=25'} title={'Upcoming Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/top/anime?type=movie&limit&=20&duplicate=1'} title={'Top Anime Movies'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=1'} title={'Top Action Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=4'} title={'Top Comedy Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=8'} title={'Top Drama Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=22'} title={'Top Romance Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=41'} title={'Top Suspense Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=30'} title={'Top Sports Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=36'} title={'Top Slice of Life Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=40'} title={'Top Psychological Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=17'} title={'Top Martial Arts Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=10'} title={'Top Fantasy Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=37'} title={'Top Supernatural Anime'} />
            </div>
        </div>
    )
}
