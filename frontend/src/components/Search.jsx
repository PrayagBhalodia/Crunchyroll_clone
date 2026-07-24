import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function Search() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Keep the box in sync with the URL so the current query stays visible on the
  // results page (and clears when navigating away).
  useEffect(() => {
    setQuery(searchParams.get('q') || '')
  }, [searchParams])

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form className='align-center' onSubmit={handleSubmit}>
      <input
        className='inputBox'
        placeholder='Search Anime...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  )
}
