import React from 'react'
import ComponentCard from '../components/ComponentCard'
import data from '../data/componentsData.json'

export default function ComponentsList(){
  return (
    <div>
      <h2>Electronic Components</h2>
      <p style={{color:'#9aa4b2'}}>Browse common electronic components and learn their purpose.</p>
      <div className="grid" style={{marginTop:12}}>
        {data.map(item=> <ComponentCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}
