import React, {useEffect, useState} from 'react'
import API from '../api'
import { Link } from 'react-router-dom'

export default function Home(){
  const [topics,setTopics]=useState([])
  useEffect(()=>{ API.get('/topics/').then(r=>setTopics(r.data)).catch(()=>{}) },[])
  return (<div style={{padding:20,fontFamily:'Inter, sans-serif'}}>
    <h1 style={{fontFamily:'Playfair Display'}}>CBT Exams</h1>
    <Link to='/login'>Login</Link>
    <h2>Topics</h2>
    <ul>{topics.map(t=> <li key={t.id}><b>{t.title}</b> - <Link to={'/dashboard'}>View Exams</Link></li>)}</ul>
  </div>)
}
