import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import MovieList from './Components/MovieList/MovieList'
import './App.css'
const App = () => {
  return (
    <div className="app">
      <Navbar/>
      <MovieList/>
       
    </div>
  )
}

export default App