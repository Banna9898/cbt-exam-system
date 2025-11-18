import React, {useEffect, useState} from 'react'
import API from '../api'
import { Link } from 'react-router-dom'
export default function Dashboard(){
  const [dash,setDash]=useState({}); useEffect(()=>{ API.get('/analytics/dashboard').then(r=>setDash(r.data)).catch(()=>{}) },[])
  return (<div style={{padding:20}}>
    <h1>Dashboard</h1>
    <div style={{display:'flex',gap:20}}>
      <div>Users: {dash.users||0}</div>
      <div>Topics: {dash.topics||0}</div>
      <div>Exams: {dash.exams||0}</div>
      <div>Attempts: {dash.attempts||0}</div>
      <div>Avg Score: {dash.avg_score||0}</div>
    </div>
    <Link to='/'>Back</Link>
  </div>)
}
