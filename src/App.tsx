import { useState } from "react";
import TodoInput from "./components/TodoInput";
import type { Todo } from "./components/types";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center p-8">
      <h1 className="text-3xl text-white mb-6">Minha To-Do List</h1>

      <TodoInput newTodo={newTodo} setNewTodo={setNewTodo} addTodo={addTodo} />

      <div className="mt-6 w-full max-w-md flex flex-col gap-2">
        {todos.map((todo) => (
          <button
            key={todo.id}
            onClick={() => toggleTodo(todo.id)}
            className={`flex items-center p-3 rounded transition-colors duration-300 text-left w-full
              ${todo.completed
                ? "bg-green-500 text-white line-through"
                : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
          >
            {todo.completed && (
              <span className="mr-3 text-white text-xl">✔</span>
            )}
            <span>{todo.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
