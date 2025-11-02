import React, {useEffect, useState} from 'react'

export default function Admin(){
  const [tickets, setTickets] = useState([])

  useEffect(()=>{
    const raw = localStorage.getItem('tickets')
    setTickets(raw ? JSON.parse(raw) : [])
  },[])

  function updateStatus(id, status){
    const raw = JSON.parse(localStorage.getItem('tickets')||'[]')
    const updated = raw.map(t=> t.id===id ? {...t,status} : t)
    localStorage.setItem('tickets', JSON.stringify(updated))
    setTickets(updated)
  }

  return (
    <div className="container">
      <h2>Admin - Ticket Centre</h2>
      {tickets.length===0 ? <p>No tickets yet.</p> :
        <table className="table">
          <thead><tr><th>Type</th><th>Title</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {tickets.map(t=>(
              <tr key={t.id}>
                <td>{t.type}</td>
                <td>{t.title}</td>
                <td>{t.status}</td>
                <td>
                  <button onClick={()=>updateStatus(t.id,'In Progress')}>In Progress</button>
                  <button onClick={()=>updateStatus(t.id,'Resolved')}>Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </div>
  )
}
