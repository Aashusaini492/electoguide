import React from 'react'
import { NavLink } from 'react-router-dom'
import SearchBar from '../pages/SearchBar'

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="logo">
        <div className="bolt">⚡</div>
        <div>
          <div>ElectroGuide</div>
         
          <div style={{fontSize:12,color:'#9aa4b2'}}>Learn Electronics</div>
        </div>
      </div>
      <div className="nav-links">
        
        <NavLink to="/" end className={({isActive})=> isActive? 'active':''}>Home</NavLink>
        <NavLink to="/components" className={({isActive})=> isActive? 'active':''}>Components</NavLink>
        <NavLink to="/about" className={({isActive})=> isActive? 'active':''}>About</NavLink>
      </div>
    </nav>
  )
}
