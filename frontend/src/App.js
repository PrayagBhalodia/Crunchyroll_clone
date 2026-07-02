import React from 'react'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Anime from './pages/Anime';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";


export default function App() {
  return (
    <>
      <Router>
        <div>
          <Navbar loggedIn={true} />
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/profile" element={<div>Profile Page</div>} />
            <Route path="/watchlist" element={<div>Watchlist Page</div>} />
            <Route path="/watch2gether" element={<div>Watch2Gether Page</div>} />
            <Route path="/random" element={<div>Random Page</div>} />
            <Route path="/anime" element={<div><Anime/></div>} />
            <Route path="/" element ={<Home />} />
          </Routes>
        </div>
      </Router>
    </>

  )
}

