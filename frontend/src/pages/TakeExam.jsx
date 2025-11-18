import React, {useEffect, useState} from 'react'
import API from '../api'
import { useParams } from 'react-router-dom'

export default function TakeExam(){
  const {id} = useParams(); const [data,setData]=useState(null); const [answers,setAnswers]=useState({})
  useEffect(()=>{ API.get('/exams/'+id+'/take').then(r=>setData(r.data)).catch(()=>{}) },[id])
  if(!data) return <div>Loading...</div>
  const submit = async ()=>{
    const list = data.questions.map(q=> answers[q.id] ?? -1)
    const r = await API.post('/exams/attempts/?user_id=0', { exam_id: data.exam.id, answers: list })
    alert('Score: '+r.data.score+'/'+r.data.total)
  }
  return (<div style={{padding:20}}>
    <h2>{data.exam.title}</h2>
    {data.questions.map(q=> (<div key={q.id} style={{marginBottom:10}}>
      <div>{q.text}</div>
      {q.options.map((o,idx)=>(<label key={idx}><input type='radio' name={'q'+q.id} onChange={()=>setAnswers({...answers,[q.id]:idx})}/> {o}</label>))}
    </div>))}
    <button onClick={submit}>Submit</button>
  </div>)
}
