/* NewTaskModal.jsx */
import React, { useState, useEffect } from 'react'

export default function NewTaskModal({ initial, onCancel, onSave }){
  const [title,setTitle] = useState(initial?.title || '')
  const [description,setDescription] = useState(initial?.description || '')
  const [priority,setPriority] = useState(initial?.priority || 'Média')
  const [hours,setHours] = useState(initial?.hours ?? 1)
  const [points,setPoints] = useState(initial?.points ?? 10)

  useEffect(()=>{
    const esc = (e)=> e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onCancel])

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <h3>{initial ? 'Editar tarefa' : 'Nova tarefa'}</h3>
        <label>Título</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Ex: Estudar ED2" />

        <label style={{marginTop:8}}>Descrição</label>
        <textarea rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Opcional"></textarea>

        <div className="row" style={{marginTop:8}}>
          <div>
            <label>Prioridade</label>
            <select className="select" value={priority} onChange={(e)=>setPriority(e.target.value)}>
              <option>Alta</option>
              <option>Média</option>
              <option>Baixa</option>
            </select>
          </div>
          <div>
            <label>Horas</label>
            <input type="number" min="0" step="0.5" value={hours} onChange={(e)=>setHours(e.target.value)} />
          </div>
        </div>

        <div className="row" style={{marginTop:8}}>
          <div>
            <label>Pontos</label>
            <input type="number" min="0" step="1" value={points} onChange={(e)=>setPoints(e.target.value)} />
          </div>
          <div></div>
        </div>

        <div className="footer">
          <button className="button secondary" onClick={onCancel}>Cancelar</button>
          <button className="button" onClick={()=> onSave({
            ...initial,
            title: title.trim(),
            description: description.trim(),
            priority,
            hours: Number(hours),
            points: Number(points),
          })} disabled={!title.trim()}>Salvar</button>
        </div>
      </div>
    </div>
  )
}