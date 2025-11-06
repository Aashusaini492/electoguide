import React from 'react'
import { useParams, Link } from 'react-router-dom'
import data from '../data/componentsData.json'
import Quiz from '../components/Quiz'

export default function ComponentDetail(){
  const { id } = useParams()
  const item = data.find(d=> d.id === id)
  if(!item) return <div><p>Component not found. <Link to="/components">Back to list</Link></p></div>

  return (
    <div>
      <div className="detail">
        <div>
          <div className="card">
            <img src={item.image} alt={item.name}/>
            <h2>{item.name}</h2>
            <p style={{color:'#9aa4b2'}}>{item.short}</p>
            <h3 style={{marginTop:12}}>Working</h3>
            <p>{item.working}</p>
          </div>

          <div style={{marginTop:12}} className="card">
            <h3>Applications</h3>
            <ul style={{color:'#9aa4b2'}}>
              {item.applications.map((a,i)=><li key={i}>{a}</li>)}
            </ul>
          </div>
        </div>

        <aside>
          <div className="specs card">
            <h3>Symbol</h3>
            <img src={item.symbol} alt={item.name + ' symbol'} style={{height:120}}/>
            <h3 style={{marginTop:8}}>Specifications</h3>
            <ul>
              {item.specs.map((s,i)=><li key={i}>{s}</li>)}
            </ul>
          </div>

          <div style={{marginTop:12}}>
            <Quiz questions={item.quiz} />
          </div>
        </aside>
      </div>
      <div style={{marginTop:12}}><Link to="/components" className="btn">Back</Link></div>
    </div>
  )
}
