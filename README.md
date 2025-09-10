# To-Do List

## Sobre o Projeto
Esta é uma aplicação de lista de tarefas (To-Do List) desenvolvida com React, TypeScript e TailwindCSS.
O usuário pode adicionar tarefas, visualizar a lista, e marcar/desmarcar tarefas como concluídas.
Tarefas concluídas ficam com texto riscado, checkmark e mudança de cor.

O projeto não possui persistência, então ao atualizar a página, a lista é resetada.

## Tecnologias Utilizadas
- React
- TypeScript
- Vite
- TailwindCSS

## Estrutura de Componentes
- **App.tsx**: Componente principal que gerencia o estado da lista de tarefas (`todos`) e do input (`newTodo`).
- **TodoInput.tsx**: Componente responsável pelo input de novas tarefas e botão de adicionar. Recebe `newTodo`, `setNewTodo` e `addTodo` via props.
- **types.ts**: Define a interface `Todo` com `id`, `text` e `completed`.

## Gerenciamento de Estado (useState)
- `todos: Todo[]` → Array de tarefas.
- `newTodo: string` → Valor do input de nova tarefa.

Exemplo de atualização de estado:

```ts
const toggleTodo = (id: number) => {
  setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
};

Tipagem com TypeScript

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

Efeitos Visuais

Checkmark aparece ao lado da tarefa concluída.

Texto riscado indica que a tarefa foi concluída.

Mudança de cor do botão:

Pendentes: cinza escuro (bg-gray-800)

Concluídas: verde/azul (bg-green-500 ou bg-blue-600)

Tudo feito apenas com TailwindCSS.

Como Executar

Clone o repositório:

git clone https://github.com/GabrielLopes930/To-Do-List.git


Instale as dependências:

npm install


Rode o projeto:

npm run dev


Abra http://localhost:5173
 no navegador.

Observações

A aplicação não salva os dados; ao atualizar a página, a lista será limpa.

O projeto segue boas práticas de React e TypeScript, com componentes reutilizáveis e tipagem segura.

# To-Do-List
