import React, { useEffect, useState } from 'react'
import AnimeCard from './AnimeCard';
import { jikanQueue } from '../jikanQueue';

export default function AnimeGrid(props) {

    const [list, setList] = useState([]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                let data = await jikanQueue.enqueue(props.url);
                setList(data.data);
            }
            catch (error) {
                console.error("Error fetching anime:", error);
            }
        }
        fetchData();
    }, [props.url]);

    if (list.length === 0) {
        return <></>;
    }

    const handleLeftClick = () => {
        setIndex((index - 5 + list.length) % list.length);
    };

    const handleRightClick = () => {
        setIndex((index + 5) % list.length);
    };

    return (
        <>
            <div style={{ marginLeft: '4%', color: 'white', fontSize: '40px', fontWeight: 'bold' }}>{props.title}</div>
            <div style={{ position: 'relative', overflow: 'hidden', padding: '20px 0' }} >

                <button className='left-right-btn' style={{ left: '0' }} onClick={handleLeftClick}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="white" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0" />
                    </svg>
                </button>

                {index > 0 && (
                    <div className="peeking-card-wrapper" style={{ left: '-15%' }}>
                        <AnimeCard anime={list[index - 1]} />
                    </div>
                )}

                <div className='flex g-30' style={{ justifyContent: 'center', alignItems: 'center' }}>
                    {list.slice(index, index + 5).map((anime) => (
                        <AnimeCard key={anime.mal_id} anime={anime} />
                    ))}
                </div>

                {index + 5 < list.length && (
                    <div className="peeking-card-wrapper" style={{ right: '-97.5%' }}>
                        <AnimeCard anime={list[index + 5]} />
                    </div>
                )}

                <button className='left-right-btn' style={{ right: '0' }} onClick={handleRightClick}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="white" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708" />
                    </svg>
                </button>

            </div>
        </>
    )
}
