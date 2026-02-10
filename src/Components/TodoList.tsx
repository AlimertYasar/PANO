import type { Todo } from "../Interfaces/Todo";
import TodoItem from "./TodoItem";

type Props = {
  todos: Todo[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
};

export default function TodoList({ todos, onDelete, onUpdate }: Props) {
  return (
    <ul className="space-y-3 mt-4">
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
