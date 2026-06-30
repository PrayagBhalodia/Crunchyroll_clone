import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnimeGrid from './components/AnimeGrid';

export default function App() {
  return (
    <div>
      <Navbar loggedIn={true} />
      <Hero />
      <AnimeGrid url = {'https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&limit=25'} />
    </div>
  )
}

