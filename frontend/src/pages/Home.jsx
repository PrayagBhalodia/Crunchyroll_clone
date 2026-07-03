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
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=1&limit=15'} title={'Top Action Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=8&limit=15'} title={'Top Drama Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=22&limit=15'} title={'Top Romance Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=41&limit=15'} title={'Top Suspense Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=30&limit=15'} title={'Top Sports Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=36&limit=15'} title={'Top Slice of Life Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=10&limit=15'} title={'Top Fantasy Anime'} />
                <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=37&limit=15'} title={'Top Supernatural Anime'} />
            </div>
        </div>
    )
}
