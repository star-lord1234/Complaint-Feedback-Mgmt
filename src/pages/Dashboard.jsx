import React, {useEffect, useState} from 'react'
import TicketList from '../components/TicketList'

export default function Dashboard(){
  const [tickets, setTickets] = useState([])

  useEffect(()=>{
    const raw = localStorage.getItem('tickets')
    setTickets(raw ? JSON.parse(raw) : [])
  },[])

  return (
    <div className="container">
      <h2>My Tickets</h2>
      <TicketList tickets={tickets} />
    </div>
  )
}
