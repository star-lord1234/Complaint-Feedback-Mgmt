import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Submit(){
  const [type, setType] = useState('complaint')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    const ticket = {
      id: Date.now(),
      type, title, description, status: 'Open', createdAt: new Date().toISOString()
    }
    const raw = localStorage.getItem('tickets')
    const arr = raw ? JSON.parse(raw) : []
    arr.unshift(ticket)
    localStorage.setItem('tickets', JSON.stringify(arr))
    alert('Ticket submitted!')
    navigate('/')
  }

  return (
    <div className="container">
      <h2>Submit Complaint / Feedback</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Type
          <select value={type} onChange={e=>setType(e.target.value)}>
            <option value="complaint">Complaint</option>
            <option value="feedback">Feedback</option>
          </select>
        </label>
        <label>Title
          <input value={title} onChange={e=>setTitle(e.target.value)} required />
        </label>
        <label>Description
          <textarea value={description} onChange={e=>setDescription(e.target.value)} required />
        </label>
        <div className="form-actions">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}
