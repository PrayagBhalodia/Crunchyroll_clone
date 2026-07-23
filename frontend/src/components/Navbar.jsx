import React from 'react'
import Logo from './Logo'
import Search from './Search'
import Watch2Gether from './Watch2Gether'
import Random from './Random'
import WatchlistBtn from './WatchlistBtn'
import Profile from './Profile'

export default function Navbar(props) {
  return (
    <>
      <div className='bg-grey flex navbar'>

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
            <WatchlistBtn text={'My WatchList'} to={'/watchlist'}/>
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
