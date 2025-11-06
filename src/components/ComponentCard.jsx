import React from 'react'
import { Link } from 'react-router-dom'

export default function ComponentCard({item}){
  return (
    <div className="card">
      <img src={item.image} alt={item.name}/>
      <h3>{item.name}</h3>
      <p>{item.short}</p>
      <Link to={'/components/'+item.id} className="btn">Read</Link>
    </div>
  )
}
