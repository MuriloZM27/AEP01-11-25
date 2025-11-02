/* KanbanBoard.jsx */
import React, { useMemo, useState } from 'react'
import Column from './Column.jsx'
import NewTaskModal from './NewTaskModal.jsx'
import { uid } from '../storage.js'

const COLUMNS = ['A Fazer','Fazendo','Feito']

export default function KanbanBoard({ board, onUpdateBoard }){
  const [editing, setEditing] = useState(null)
  const tasksBy = useMemo(()=>{
    const map = { 'A Fazer':[], 'Fazendo':[], 'Feito':[] }
    for(const t of board.tasks){
      const key = COLUMNS.includes(t.status) ? t.status : 'A Fazer'
      map[key].push(t)
    }
    return map
  }, [board.tasks])

  function handleDropTask(id, status){
    const idx = board.tasks.findIndex(t => t.id === id)
    if(idx === -1) return
    const next = structuredClone(board)
    next.tasks[idx].status = status
    onUpdateBoard(next)
  }

  function addTask(){
    setEditing({})
  }

  function editTask(task){
    setEditing(task)
  }

  function removeTask(id){
    const next = { ...board, tasks: board.tasks.filter(t => t.id !== id) }
    onUpdateBoard(next)
  }

  function saveTask(data){
    if(data.id){ // update
      const next = structuredClone(board)
      const idx = next.tasks.findIndex(t => t.id === data.id)
      next.tasks[idx] = { ...next.tasks[idx], ...data }
      onUpdateBoard(next)
    }else{ // create
      const next = structuredClone(board)
      next.tasks.push({
        id: uid('t'),
        title: data.title,
        description: data.description,
        priority: data.priority,
        hours: Number(data.hours)||0,
        points: Number(data.points)||0,
        status: 'A Fazer'
      })
      onUpdateBoard(next)
    }
    setEditing(null)
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', margin:'8px 0 12px'}}>
        <div style={{opacity:.8, fontSize:13}}>Quadro: <b>{board.name}</b></div>
        <button className="button" onClick={addTask}>+ Nova tarefa</button>
      </div>
      <div className="grid">
        {COLUMNS.map(col => (
          <Column key={col}
                  title={col}
                  tasks={tasksBy[col]}
                  onDropTask={handleDropTask}
                  onEdit={editTask}
                  onDelete={removeTask}/>
        ))}
      </div>

      {editing ? <NewTaskModal initial={editing.id ? editing : null}
                               onCancel={()=>setEditing(null)}
                               onSave={saveTask}/> : null}
    </div>
  )
}