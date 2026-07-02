import React from 'react'
import Logo from './Logo'
import Search from './Search'
import Watch2Gether from './Watch2Gether'
import Random from './Random'
import Watchlist from './Watchlist'
import Profile from './Profile'

export default function Navbar(props) {
  return (
    <>
      <div className=' bg-grey flex ' style={{justifyContent:'space-between' , position:'sticky' , top:'0' , zIndex:'1000000000000000000000'}}>

        <div className='flex g-10'>
          <div className='flex g-10'>
            <div className='align-center ' style={{ cursor: 'pointer' , padding:'10px' , paddingLeft:'20px'}}>
              <Logo />
            </div>
            <div className='align-center p-10'>
              <Search />
            </div>
          </div>

          <div className='flex g-30 px-10'>
            <Watch2Gether />
            <Random/>
            <Watchlist text={'My WatchList'}/>
          </div>
        </div>

        
        {!props.loggedIn && <div className='align-center p-10'>
          <button className='login-btn'>Login</button>
        </div>}
        
        {props.loggedIn && <div className='align-center p-5'>
          <Profile/>
        </div>}

      </div>
    </>
  )
}
