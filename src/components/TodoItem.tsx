import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.title}
      </span>
      <button type="button" onClick={() => onDelete(todo.id)}>削除</button>
    </li>
  )
}

export default TodoItem
