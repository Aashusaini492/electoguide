import React from 'react'
import { Routes, Route, Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ComponentsList from './pages/ComponentsList'
import ComponentDetail from './pages/ComponentDetail'
import About from './pages/About'
import './index.css'
import SearchBar from './pages/SearchBar'

export default function App(){
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/components' element={<ComponentsList />} />
          <Route path='/components/:id' element={<ComponentDetail />} />
          <Route path='/about' element={<About />} />
          {/* <Router path='/SearchBar' element={<SearchBar/>}/> */}
        </Routes>
      </main>
      <footer className="footer">
        <p>© ElectroGuide • Learn Electronics</p>
      </footer>
    </div>
  )
}
