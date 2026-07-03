import React , { useState } from 'react'
import AnimeBanner from '../components/AnimeBanner'

export default function Anime(props) {

    const [isTrailerOpen,setIsTrailerOpen] = useState(false);

    return (
        <>
            <AnimeBanner anime = {props.anime} setIsTrailerOpen={setIsTrailerOpen} isTrailerOpen={isTrailerOpen}/>
        </>
    )
}
