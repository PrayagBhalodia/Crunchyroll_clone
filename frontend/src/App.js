import React from 'react'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Anime from './pages/Anime';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

export default function App() {

  const anime = {
    "mal_id": 57555,
    "url": "https://myanimelist.net/anime/57555/Chainsaw_Man_Movie__Reze-hen",
    "images": {
      "jpg": {
        "image_url": "https://cdn.myanimelist.net/images/anime/1763/150638.jpg",
        "small_image_url": "https://cdn.myanimelist.net/images/anime/1763/150638t.jpg",
        "large_image_url": "https://cdn.myanimelist.net/images/anime/1763/150638l.jpg"
      },
      "webp": {
        "image_url": "https://cdn.myanimelist.net/images/anime/1763/150638.webp",
        "small_image_url": "https://cdn.myanimelist.net/images/anime/1763/150638t.webp",
        "large_image_url": "https://cdn.myanimelist.net/images/anime/1763/150638l.webp"
      }
    },
    "trailer": {
      "youtube_id": null,
      "url": null,
      "embed_url": "https://www.youtube-nocookie.com/embed/pv8A7eubPQQ?enablejsapi=1&wmode=opaque&autoplay=1",
      "images": {
        "image_url": null,
        "small_image_url": null,
        "medium_image_url": null,
        "large_image_url": null,
        "maximum_image_url": null
      }
    },
    "approved": true,
    "titles": [
      {
        "type": "Default",
        "title": "Chainsaw Man Movie: Reze-hen"
      },
      {
        "type": "Synonym",
        "title": "Gekijouban Chainsaw Man: Reze-hen"
      },
      {
        "type": "Japanese",
        "title": "劇場版 チェンソーマン レゼ篇"
      },
      {
        "type": "English",
        "title": "Chainsaw Man – The Movie: Reze Arc"
      }
    ],
    "title": "Chainsaw Man Movie: Reze-hen",
    "title_english": "Chainsaw Man – The Movie: Reze Arc",
    "title_japanese": "劇場版 チェンソーマン レゼ篇",
    "title_synonyms": [
      "Gekijouban Chainsaw Man: Reze-hen"
    ],
    "type": "Movie",
    "source": "Manga",
    "episodes": 1,
    "status": "Finished Airing",
    "airing": false,
    "aired": {
      "from": "2025-09-19T00:00:00+00:00",
      "to": null,
      "prop": {
        "from": {
          "day": 19,
          "month": 9,
          "year": 2025
        },
        "to": {
          "day": null,
          "month": null,
          "year": null
        }
      },
      "string": "Sep 19, 2025"
    },
    "duration": "1 hr 39 min",
    "rating": "R - 17+ (violence & profanity)",
    "score": 9.06,
    "scored_by": 328255,
    "rank": 6,
    "popularity": 520,
    "members": 508650,
    "favorites": 14487,
    "synopsis": "Despite the immediate challenges following becoming a devil hunter with the Public Safety Bureau, Denji has quickly adapted to his new life and responsibilities. As the chaos of Denji's first ordeal with Public Safety settles down, the elite devil hunter Makima decides to take Denji out on a date. Although the date strengthens his affection for Makima and he swears to not fall in love with anyone else, Denji soon finds himself in a tricky situation when he meets a seemingly innocent cafe worker named Reze.\n\nWith her forward and flirty demeanor, Reze immediately captures Denji's heart, driving him to frequent the cafe where she works and deepen his relationship with her. However, Denji is completely oblivious to the fact that meeting Reze might have grave consequences beyond simply deciding which woman his heart belongs to. \n\n[Written by MAL Rewrite]",
    "background": "",
    "season": null,
    "year": null,
    "broadcast": {
      "day": null,
      "time": null,
      "timezone": null,
      "string": null
    },
    "producers": [],
    "licensors": [],
    "studios": [
      {
        "mal_id": 569,
        "type": "anime",
        "name": "MAPPA",
        "url": "https://myanimelist.net/anime/producer/569/MAPPA"
      }
    ],
    "genres": [
      {
        "mal_id": 1,
        "type": "anime",
        "name": "Action",
        "url": "https://myanimelist.net/anime/genre/1/Action"
      },
      {
        "mal_id": 10,
        "type": "anime",
        "name": "Fantasy",
        "url": "https://myanimelist.net/anime/genre/10/Fantasy"
      }
    ],
    "explicit_genres": [],
    "themes": [
      {
        "mal_id": 58,
        "type": "anime",
        "name": "Gore",
        "url": "https://myanimelist.net/anime/genre/58/Gore"
      },
      {
        "mal_id": 82,
        "type": "anime",
        "name": "Urban Fantasy",
        "url": "https://myanimelist.net/anime/genre/82/Urban_Fantasy"
      }
    ],
    "demographics": [
      {
        "mal_id": 27,
        "type": "anime",
        "name": "Shounen",
        "url": "https://myanimelist.net/anime/genre/27/Shounen"
      }
    ]
  }


  return (
    <>
      <Router>
        <div>
          <Navbar loggedIn={true} />
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/profile" element={<div>Profile Page</div>} />
            <Route path="/watchlist" element={<div>Watchlist Page</div>} />
            <Route path="/watch2gether" element={<div>Watch2Gether Page</div>} />
            <Route path="/random" element={<div>Random Page</div>} />
            <Route path="/anime" element={<div><Anime anime={anime} /></div>} />
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

