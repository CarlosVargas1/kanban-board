import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Column from './Column'
import NewTaskModal from './NewTaskModal'
import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core'

const COLUMNS = [
  { id: 'todo', label: 'To Do' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'in_review', label: 'In Review' },
  { id: 'done', label: 'Done' },
]

export default function Board({ userId }) {
  const [tasks, setTasks] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [activeTask, setActiveTask] = useState(null)

  const fetchTasks = async () => {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: true })
    if (data) setTasks(data)
  }

  useEffect(() => { fetchTasks() }, [])

  const handleDragStart = (event) => {
    const task = tasks.find(t => t.id === event.active.id)
    setActiveTask(task)
  }

  const handleDragEnd = async (event) => {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return

    const taskId = active.id
    const newStatus = over.id

    if (!COLUMNS.find(c => c.id === newStatus)) return

    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))

    await supabase.from('tasks').update({ status: newStatus }).eq('id', taskId)
  }

  return (
    <div className="board-container">
      <div className="board-toolbar">
        <button className="new-task-btn" onClick={() => setShowModal(true)}>
          + New Task
        </button>
      </div>
      <DndContext collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="board">
          {COLUMNS.map(col => (
            <Column
              key={col.id}
              column={col}
              tasks={tasks.filter(t => t.status === col.id)}
            />
          ))}
        </div>
      </DndContext>
      {showModal && (
        <NewTaskModal
          userId={userId}
          onClose={() => setShowModal(false)}
          onCreated={fetchTasks}
        />
      )}
    </div>
  )
}