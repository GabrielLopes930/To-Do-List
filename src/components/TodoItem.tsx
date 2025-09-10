import type { Todo } from './types'

interface Props {
  todo: Todo
  toggle: (id: number) => void
}

export default function TodoItem({ todo, toggle }: Props) {
  return (
    <div
      onClick={() => toggle(todo.id)}
      className={`w-full cursor-pointer px-4 py-2 mb-2 rounded select-none transition
        ${todo.completed
          ? 'line-through text-gray-400 bg-gray-800'
          : 'bg-gray-700 text-white hover:bg-gray-600 border border-gray-500'}`}
      style={{ userSelect: 'none' }}
      tabIndex={0} // permite foco via teclado
      role="button"
      aria-pressed={todo.completed}
    >
      {todo.text}
    </div>
  )
}