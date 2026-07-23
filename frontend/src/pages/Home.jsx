import React from 'react'
import Hero from '../components/Hero';
import AnimeGrid from '../components/AnimeGrid';

export default function Home() {
    return (
        <div>
            <Hero />
            <div className='flex' style={{ flexDirection: 'column', gap: '2rem', marginTop: '30px' }}>
                <AnimeGrid url={'/anime?filter[subtype]=TV&sort=popularityRank&page[limit]=20'} title={'Most Popular Anime'} />
                <AnimeGrid url={'/anime?filter[status]=upcoming&sort=-userCount&page[limit]=20'} title={'Upcoming Anime'} />
                <AnimeGrid url={'/anime?filter[subtype]=movie&sort=-averageRating&page[limit]=20'} title={'Top Anime Movies'} />
                <AnimeGrid url={'/anime?filter[categories]=action&sort=-userCount&page[limit]=15'} title={'Top Action Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=drama&sort=-userCount&page[limit]=15'} title={'Top Drama Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=romance&sort=-userCount&page[limit]=15'} title={'Top Romance Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=suspense&sort=-userCount&page[limit]=15'} title={'Top Suspense Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=sports&sort=-userCount&page[limit]=15'} title={'Top Sports Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=slice-of-life&sort=-userCount&page[limit]=15'} title={'Top Slice of Life Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=fantasy&sort=-userCount&page[limit]=15'} title={'Top Fantasy Anime'} />
                <AnimeGrid url={'/anime?filter[categories]=supernatural&sort=-userCount&page[limit]=15'} title={'Top Supernatural Anime'} />
            </div>
        </div>
    )
}
