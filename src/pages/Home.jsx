import React from 'react'
import { Link } from 'react-router-dom'
import data from '../data/componentsData.json'

export default function Home(){
  const featured = data.slice(0,4)
  return (
    <div>
      <div className="hero">
        <div className="hero-card">
          <h1>ElectroGuide</h1>
          <p>Interactive learning app for basic electronic components — symbols, working, and applications.</p>
          <div style={{marginTop:12}}>
            <Link to="/components" className="btn">Start Learning</Link>
          </div>
        </div>
        <div>
          <div className="card">
            <h3>Featured Components</h3>
            <div className="grid" style={{marginTop:10}}>
              {featured.map(item=>(
                <div key={item.id} style={{background:'transparent'}}>
                  <img src={item.image} alt={item.name} style={{height:80}}/>
                  <div style={{marginTop:6}}>{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section style={{marginTop:20}}>
        <h2>Quick Quiz</h2>
        <p style={{color:'#9aa4b2'}}>Test your basics with a short 2-question quiz.</p>
      </section>
    </div>
  )
}
