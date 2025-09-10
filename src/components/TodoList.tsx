import type { Todo } from './types'
import TodoItem from './TodoItem'

interface Props {
  todos: Todo[]
  toggle: (id: number) => void
}

export default function TodoList({ todos, toggle }: Props) {
  return (
    <div className="w-full max-w-md">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} toggle={toggle} />
      ))}
    </div>
  )
}
