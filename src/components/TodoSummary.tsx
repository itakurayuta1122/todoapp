import type { Todo } from '../types/todo'

interface TodoSummaryProps {
  todos: Todo[]
}

function TodoSummary({ todos }: TodoSummaryProps) {
  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = todos.filter((todo) => !todo.completed).length

  return (
    <div>
      <p>すべてのタスク: {totalCount}</p>
      <p>完了: {completedCount}</p>
      <p>未完了: {activeCount}</p>
    </div>
  )
}

export default TodoSummary
