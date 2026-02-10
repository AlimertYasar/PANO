import { useState } from "react";

type Props = {
  onAdd: (title: string) => void;
};

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (title.trim().length < 2) return;

    onAdd(title.trim());
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Yeni todo yaz..."
        className="w-full rounded-xl border px-4 py-2"
      />

      <button className="rounded-xl bg-slate-900 px-4 py-2 text-white">
        Ekle
      </button>
    </form>
  );
}
