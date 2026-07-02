import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnimeGrid from './components/AnimeGrid';

export default function App() {
  return (
    <div>
      <Navbar loggedIn={true} />
      <Hero />
      <div className='flex' style={{ flexDirection: 'column' , gap:'2rem' , marginTop: '30px' }}>
        <AnimeGrid url={'https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&limit=25'} title={'Most Popular Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=1'} title={'Top Action Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=4'} title={'Top Comedy Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=8'} title={'Top Drama Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=10'} title={'Top Fantasy Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=22'} title={'Top Romance Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=41'} title={'Top Suspense Anime'} />
        <AnimeGrid url={'https://api.jikan.moe/v4/anime?type=tv&order_by=popularity&sort=asc&genres=37'} title={'Top Supernatural Anime'} />
      </div>
    </div>
  )
}

