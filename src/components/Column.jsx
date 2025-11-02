/* Column.jsx */
import React from 'react'
import TaskCard from './TaskCard.jsx'

export default function Column({ title, tasks, onDropTask, onEdit, onDelete }){
  return (
    <div className="column"
      onDragOver={(e)=>e.preventDefault()}
      onDrop={(e)=>{
        const id = e.dataTransfer.getData('text/plain')
        onDropTask(id, title)
      }}>
      <h3>{title}</h3>
      {tasks.length === 0 ? <div className="empty">Sem tarefas</div> : null}
      {tasks.map(t => (
        <TaskCard key={t.id} task={t} onEdit={onEdit} onDelete={onDelete}/>
      ))}
    </div>
  )
}