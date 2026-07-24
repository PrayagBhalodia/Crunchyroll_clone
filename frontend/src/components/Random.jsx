import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { kitsuClient } from '../kitsuClient'

// Pick from the ~1000 most-watched anime so "Random" always lands on something
// real and recognizable rather than an obscure entry with no poster/synopsis.
const RANDOM_POOL_SIZE = 1000

export default function Random() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleClick = async () => {
        if (loading) return
        setLoading(true)
        try {
            const offset = Math.floor(Math.random() * RANDOM_POOL_SIZE)
            const data = await kitsuClient.enqueue(
                `/anime?sort=-userCount&page[limit]=1&page[offset]=${offset}`
            )
            const anime = data.data?.[0]
            if (anime) navigate(`/anime/${anime.id}`)
        } catch (err) {
            console.error('Error fetching random anime:', err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div
            className="nav-img"
            onClick={handleClick}
            style={{ opacity: loading ? 0.6 : 1, pointerEvents: loading ? 'none' : 'auto' }}
        >
                <svg
                    fill="#F47521"
                    height="35"
                    width="35"
                    viewBox="-51.2 -51.2 614.40 614.40"
                    stroke="#F47521"
                    style={{ cursor: "pointer" }}
                >
                    <g strokeWidth="0"></g>
                    <g strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC" strokeWidth="2.048"></g>
                    <g>
                        <g>
                            <g> <path d="M512,387.67L405.406,281.024v84.694h-10.435c-48.766,0-80.203-28.752-108.698-68.925 c-7.856,12.825-16.14,26.159-25.113,39.387c32.329,41.052,73.081,73.424,133.81,73.424h10.435v84.686L512,387.67z"></path> </g>
                        </g>
                        <g>
                            <g> <path d="M512,124.355L405.406,17.71v84.695h-10.435c-92.763,0-138.917,75.524-179.637,142.158 c-39.73,65.009-74.04,121.155-142.191,121.155H0v43.886h73.143c92.763,0,138.917-75.524,179.637-142.158 c39.73-65.011,74.04-121.157,142.191-121.157h10.435v84.686L512,124.355z"></path> </g>
                        </g>
                        <g>
                            <g> <path d="M73.143,102.404H0v43.886h73.143c48.766,0,80.203,28.752,108.698,68.925c7.856-12.825,16.14-26.159,25.113-39.387 C174.624,134.774,133.872,102.404,73.143,102.404z"></path> </g>
                        </g>
                    </g>
                </svg>
            <p className="nav-img-name">Random</p>
        </div>
    )
}
