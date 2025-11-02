/* StatsPanel.jsx */
import React from 'react'

export default function StatsPanel({ tasks }){
  const total = tasks.length
  const done = tasks.filter(t => t.status === 'Feito').length
  const percent = total ? Math.round((done/total)*100) : 0
  const hours = tasks.filter(t => t.status === 'Feito').reduce((acc,t)=>acc + (Number(t.hours)||0),0)
  const points = tasks.filter(t => t.status === 'Feito').reduce((acc,t)=>acc + (Number(t.points)||0),0)

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="label">Tarefas</div>
        <div className="value">{done}/{total}</div>
      </div>
      <div className="stat-card">
        <div className="label">% Concluído</div>
        <div className="value">{percent}%</div>
      </div>
      <div className="stat-card">
        <div className="label">Horas dedicadas</div>
        <div className="value">{hours}</div>
      </div>
      <div className="stat-card">
        <div className="label">Pontos</div>
        <div className="value">{points}</div>
      </div>
    </div>
  )
}