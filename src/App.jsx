import React, { useEffect, useMemo, useState } from 'react'
import KanbanBoard from './components/KanbanBoard.jsx'
import StatsPanel from './components/StatsPanel.jsx'
import { load, save, uid } from './storage.js'

const DEFAULT = {
  boards: [
    {
      id: 'b_demo',
      name: 'Acadêmico',
      tasks: [
        { id: 't1', title:'Entregar AEP', description:'Resumo + Desenvolvimento', priority:'Alta', hours:3, points:20, status:'Fazendo' },
        { id: 't2', title:'Estudar ED2', description:'Grafos e Dijkstra', priority:'Média', hours:2, points:15, status:'A Fazer' }
      ]
    }
  ],
  activeBoardId: 'b_demo'
}

export default function App(){
  const [data, setData] = useState(()=> load() || DEFAULT)
  const active = useMemo(()=> data.boards.find(b=>b.id === data.activeBoardId) || data.boards[0], [data])

  useEffect(()=>{ save(data) }, [data])

  function newBoard(){
    const name = prompt('Nome do quadro:', 'Pessoal')
    if(!name) return
    const b = { id: uid('b'), name, tasks: [] }
    setData(prev => ({ ...prev, boards: [...prev.boards, b], activeBoardId: b.id }))
  }

  function renameBoard(){
    const name = prompt('Novo nome do quadro:', active?.name || 'Quadro')
    if(!name) return
    setData(prev => ({
      ...prev,
      boards: prev.boards.map(b => b.id === active.id ? { ...b, name } : b)
    }))
  }

  function deleteBoard(){
    if(!active) return
    if(!confirm('Excluir este quadro e suas tarefas?')) return
    setData(prev => {
      const boards = prev.boards.filter(b => b.id !== active.id)
      const activeBoardId = boards[0]?.id || null
      return { ...prev, boards, activeBoardId }
    })
  }

  function setActive(id){
    setData(prev => ({ ...prev, activeBoardId: id }))
  }

  function updateBoard(nextBoard){
    setData(prev => ({
      ...prev,
      boards: prev.boards.map(b => b.id === nextBoard.id ? nextBoard : b)
    }))
  }

  const allTasks = active ? active.tasks : []

  return (
    <div className="app">
      <div className="header">
        <div className="logo">Dev Planner Pessoal — MVP</div>
        <div className="board-controls">
          <select className="select" value={active?.id || ''} onChange={(e)=>setActive(e.target.value)}>
            {data.boards.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <button className="button" onClick={newBoard}>+ Quadro</button>
          <button className="button secondary" onClick={renameBoard}>Renomear</button>
          <button className="button secondary" onClick={deleteBoard}>Excluir</button>
        </div>
      </div>

      {active ? <KanbanBoard board={active} onUpdateBoard={updateBoard}/> : <div className="empty">Crie um quadro para começar</div>}

      <StatsPanel tasks={allTasks} />
    </div>
  )
}