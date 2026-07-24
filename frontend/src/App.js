import React from 'react'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Anime from './pages/Anime';
import WatchList from './pages/WatchList';
import SearchPage from './pages/Search';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

export default function App() {
  return (
    <Router>
      <Navbar loggedIn={true} />
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route path="/profile" element={<div>Profile Page</div>} />
        <Route path="/watchlist" element={<WatchList />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/watch2gether" element={<div>Watch2Gether Page</div>} />
        <Route path="/random" element={<div>Random Page</div>} />
        <Route path="/anime/:id" element={<Anime />} />
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  )
}
