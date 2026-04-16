import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const PRIORITY_COLORS = {
  low: '#10b981',
  normal: '#6366f1',
  high: '#ef4444',
}

export default function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const isOverdue = task.due_date && new Date(task.due_date) < new Date()

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="task-card">
      <div className="task-top">
        <span className="task-title">{task.title}</span>
        {task.priority && (
          <span className="priority-badge" style={{ background: PRIORITY_COLORS[task.priority] }}>
            {task.priority}
          </span>
        )}
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      {task.due_date && (
        <div className={`due-date ${isOverdue ? 'overdue' : ''}`}>
          📅 {new Date(task.due_date).toLocaleDateString()}
          {isOverdue && ' — Overdue'}
        </div>
      )}
    </div>
  )
}