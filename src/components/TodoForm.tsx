import type { ChangeEvent } from 'react'

interface TodoFormProps {
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  onAdd: () => void
}

function TodoForm({ value, onChange, onAdd }: TodoFormProps) {
  return (
    <div>
      <input
        type="text"
        placeholder="Todoを入力"
        value={value}
        onChange={onChange}
      />
      <button type="button" onClick={onAdd}>追加</button>
    </div>
  )
}

export default TodoForm
