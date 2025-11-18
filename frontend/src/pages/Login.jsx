import React, {useState} from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('')
  const nav = useNavigate()
  async function doLogin(e){ e.preventDefault(); try{
    const fd = new FormData(); fd.append('username',email); fd.append('password',password)
    const r = await API.post('/auth/token', fd)
    localStorage.setItem('token', r.data.access_token)
    nav('/dashboard')
  }catch(err){ alert('Login failed: '+(err?.response?.data?.detail||err.message)) } }
  return (<form onSubmit={doLogin} style={{padding:20}}>
    <h2>Login</h2>
    <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br />
    <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br />
    <button>Login</button>
  </form>)
}
