import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

const COLUMN_COLORS = {
  todo: '#6366f1',
  in_progress: '#f59e0b',
  in_review: '#3b82f6',
  done: '#10b981',
}

export default function Column({ column, tasks }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className={`column ${isOver ? 'column-over' : ''}`}>
      <div className="column-header" style={{ borderColor: COLUMN_COLORS[column.id] }}>
        <span className="column-title">{column.label}</span>
        <span className="column-count" style={{ background: COLUMN_COLORS[column.id] }}>
          {tasks.length}
        </span>
      </div>
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className="column-body">
          {tasks.length === 0 && (
            <div className="empty-state">No tasks yet</div>
          )}
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}