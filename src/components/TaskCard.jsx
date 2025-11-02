/* TaskCard.jsx */
import React from 'react'

export default function TaskCard({ task, onEdit, onDelete, draggable=true }){
  const prioClass = task.priority === 'Alta' ? 'prio-alta' :
                    task.priority === 'Média' ? 'prio-media' : 'prio-baixa'

  return (
    <div className="task" draggable={draggable}
         onDragStart={(e)=>{
           e.dataTransfer.setData('text/plain', task.id);
         }}>
      <div className="title">{task.title}</div>
      {task.description && <div className="desc">{task.description}</div>}
      <div className="badges">
        <span className={`badge ${'prio-' + prioClass}`}>Prioridade: {task.priority}</span>
        <span className="badge">Horas: {task.hours}</span>
        <span className="badge">Pontos: {task.points}</span>
      </div>
      <div className="actions">
        <button className="small" onClick={()=>onEdit(task)}>Editar</button>
        <button className="small" onClick={()=>onDelete(task.id)}>Excluir</button>
      </div>
    </div>
  )
}