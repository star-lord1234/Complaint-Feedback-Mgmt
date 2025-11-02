import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Submit from './pages/Submit'
import Admin from './pages/Admin'

export default function App(){
  return (
    <div className="app">
      <nav className="topnav">
        <h1>Complaint & Feedback</h1>
        <div>
          <Link to="/">Dashboard</Link>
          <Link to="/submit">Submit</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  )
}
