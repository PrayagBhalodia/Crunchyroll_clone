import React from 'react'
import bannerImage from './AnimeBannerBackground.png';

export default function AnimeBanner(props) {
    return (
        <div>
            <img src={bannerImage} className='AnimeBannerBackground' alt="Anime Banner Background" />
            <div className="flex align-center" style={{ justifyContent: 'space-around' }} >
                <div classNam="flex" >
                    <div className="flex" style={{ flexDirection: 'column', justifyContent: 'start' }}>
                        image placeholder
                    </div>
                    <div>
                        anime details placeholder
                    </div>
                </div>
                <div>
                    Status / Genres / Studio / Production placeholder
                </div>
            </div>
        </div>
    )
}
