import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AnimeCard from '../components/AnimeCard'
import { kitsuClient } from '../kitsuClient'

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') || '').trim()

  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!query) {
      setList([])
      return
    }

    let cancelled = false
    const fetchData = async () => {
      setLoading(true)
      setError(false)
      try {
        const data = await kitsuClient.enqueue(
          `/anime?filter[text]=${encodeURIComponent(query)}&page[limit]=20`
        )
        if (!cancelled) setList(data.data)
      } catch (err) {
        console.error('Error searching anime:', err)
        if (!cancelled) setError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchData()

    return () => {
      cancelled = true
    }
  }, [query])

  const heading = query
    ? <>Results for <span style={{ color: '#F47521' }}>“{query}”</span></>
    : 'Search Anime'

  return (
    <div style={{ padding: '30px 0' }}>
      <div style={{ margin: '0 4% 20px', color: 'white', fontSize: '40px', fontWeight: 'bold' }}>
        {heading}
      </div>

      {loading && (
        <div style={{ margin: '0 4%', color: '#a0a0a0', fontSize: '20px' }}>Searching…</div>
      )}

      {!loading && error && (
        <div style={{ margin: '0 4%', color: '#a0a0a0', fontSize: '20px' }}>
          Something went wrong. Please try again.
        </div>
      )}

      {!loading && !error && query && list.length === 0 && (
        <div style={{ margin: '0 4%', color: '#a0a0a0', fontSize: '20px' }}>
          No anime found for “{query}”.
        </div>
      )}

      {!loading && !error && list.length > 0 && (
        <div
          className='flex g-30'
          style={{ flexWrap: 'wrap', rowGap: '40px', justifyContent: 'flex-start', margin: '0 4%' }}
        >
          {list.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  )
}
