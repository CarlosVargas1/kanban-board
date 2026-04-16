import { useState } from 'react'
import { supabase } from './supabaseClient'

export default function NewTaskModal({ userId, onClose, onCreated }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('normal')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!title.trim()) return
    setLoading(true)
    await supabase.from('tasks').insert({
      title,
      description,
      priority,
      due_date: dueDate || null,
      status: 'todo',
      user_id: userId,
    })
    setLoading(false)
    onCreated()
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>New Task</h2>
        <input
          className="modal-input"
          placeholder="Task title *"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          className="modal-input"
          placeholder="Description (optional)"
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
        />
        <select className="modal-input" value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Low Priority</option>
          <option value="normal">Normal Priority</option>
          <option value="high">High Priority</option>
        </select>
        <input
          className="modal-input"
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-create" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  )
}