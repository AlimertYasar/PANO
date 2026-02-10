import { useState } from "react";
import type { Todo } from "../Interfaces/Todo";

type Props = {
  todo: Todo;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
};

export default function TodoItem({ todo, onDelete, onUpdate }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  function save() {
    if (draft.trim().length < 2) return;
    onUpdate(todo.id, draft.trim());
    setIsEditing(false);
  }

  return (
    <li className="flex justify-between items-center rounded-xl border p-3">
      {!isEditing ? (
        <span className="font-medium">{todo.title}</span>
      ) : (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="border px-2 py-1 rounded-lg"
        />
      )}

      <div className="flex gap-2">
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 rounded-lg bg-slate-200"
          >
            Güncelle
          </button>
        ) : (
          <button
            onClick={save}
            className="px-3 py-1 rounded-lg bg-emerald-600 text-white"
          >
            Kaydet
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          className="px-3 py-1 rounded-lg bg-rose-600 text-white"
        >
          Sil
        </button>
      </div>
    </li>
  );
}
