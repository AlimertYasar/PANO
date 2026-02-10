import { useState } from "react";
import type { Todo } from "../Interfaces/Todo";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // EKLE
  function addTodo(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTodos((prev) => [newTodo, ...prev]);
  }

  // SİL
  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  // GÜNCELLE
  function updateTodo(id: string, title: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t))
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-3xl border bg-white p-8">
        <h2 className="text-2xl font-bold">PANO</h2>
        <p className="text-slate-600 mt-2">
          Ekle, Listele, Güncelle ve Sil işlemleri çalışıyor ✅
        </p>

        <div className="mt-6">
          <TodoForm onAdd={addTodo} />
        </div>

        <TodoList todos={todos} onDelete={deleteTodo} onUpdate={updateTodo} />
      </div>
    </div>
  );
}
