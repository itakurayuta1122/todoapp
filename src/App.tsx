import { useState } from 'react'
import type { Todo } from './types/todo'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoSummary from './components/TodoSummary'

function App() {
  const [title, setTitle] = useState('')
  const [todos, setTodos] = useState<Todo[]>([])

  const handleAdd = () => {
    if (title.trim() === '') return

    const newTodo: Todo = {
      id: Date.now(),
      title: title,
      completed: false,
    }

    setTodos([...todos, newTodo])
    setTitle('')
  }

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  return (
    <div>
      <h1>Todo App</h1>

      <TodoForm
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onAdd={handleAdd}
      />
      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
      <TodoSummary todos={todos} />
    </div>
  )
}

export default App
