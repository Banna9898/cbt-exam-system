import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import TakeExam from './pages/TakeExam'

function App(){ return (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
      <Route path='/exam/:id' element={<TakeExam/>} />
    </Routes>
  </BrowserRouter>
)}

createRoot(document.getElementById('root')).render(<App />)
