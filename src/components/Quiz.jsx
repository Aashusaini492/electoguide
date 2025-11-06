import React, {useState} from 'react'

export default function Quiz({questions}){
  const [index,setIndex] = useState(0)
  const [score,setScore] = useState(0)
  const [finished,setFinished] = useState(false)

  function answer(choice){
    if(choice === questions[index].answer) setScore(s=>s+1)
    const next = index+1
    if(next < questions.length) setIndex(next)
    else setFinished(true)
  }

  if(!questions || questions.length===0) return null

  if(finished){
    return (
      <div className="quiz">
        <h3>Quiz Completed</h3>
        <p>Your score: {score} / {questions.length}</p>
        <button className="btn" onClick={()=>{ setIndex(0); setScore(0); setFinished(false)}}>Retry</button>
      </div>
    )
  }

  const q = questions[index]
  return (
    <div className="quiz">
      <h4>{q.q}</h4>
      <div style={{marginTop:8,display:'grid',gap:8}}>
        {q.choices.map((c,i)=>(
          <button key={i} className="btn" onClick={()=>answer(c)} style={{background:'#ffd',color:'#062226'}}>{c}</button>
        ))}
      </div>
      <p style={{color:'#9aa4b2',marginTop:8}}>Question {index+1} of {questions.length}</p>
    </div>
  )
}
