import React, { useEffect, useState } from 'react'
import AnimeCard from './AnimeCard';
import { jikanQueue } from '../jikanQueue';

export default function AnimeGrid(props) {

    const [list, setList] = useState([]);
    const [index,setIndex] = useState(0);
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                let data = await jikanQueue.enqueue(props.url);
                setList(data.data);
            }
            catch(error){
                console.error("Error fetching anime:", error);
            }
        }
        fetchData();
    }, [props.url]);

    if (list.length === 0) {
        return <></>;
    }

    return (
        <div className='flex m-30 g-30'>
            <AnimeCard anime={list[index]}/>
            <AnimeCard anime={list[index+1]}/>
            <AnimeCard anime={list[index+2]}/>
            <AnimeCard anime={list[index+3]}/>
            <AnimeCard anime={list[index+4]}/>
        </div>
    )
}
