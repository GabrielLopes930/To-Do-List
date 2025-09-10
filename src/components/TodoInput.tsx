import type { Dispatch, SetStateAction } from "react";

interface TodoInputProps {
  newTodo: string;
  setNewTodo: Dispatch<SetStateAction<string>>;
  addTodo: () => void;
}

export default function TodoInput({ newTodo, setNewTodo, addTodo }: TodoInputProps) {
  return (
    <div className="flex w-full max-w-md gap-2">
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Digite uma nova tarefa"
        className="flex-1 p-3 rounded border border-gray-700 bg-gray-800 text-white focus:outline-none focus:border-blue-500"
      />
      <button
        onClick={addTodo}
        className="p-3 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors"
      >
        Adicionar
      </button>
    </div>
  );
}
