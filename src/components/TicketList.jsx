import React from 'react'

export default function TicketList({tickets}){
  if(!tickets || tickets.length===0) return <p>No tickets found.</p>
  return (
    <div className="ticket-list">
      {tickets.map(t=>(
        <div className="ticket" key={t.id}>
          <div className="ticket-header">
            <strong>{t.title}</strong> <span className="badge">{t.type}</span>
          </div>
          <div className="ticket-body">
            <p>{t.description}</p>
            <div className="meta">Status: {t.status} — {new Date(t.createdAt).toLocaleString()}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
