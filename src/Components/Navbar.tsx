import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "px-3 py-2 rounded-lg text-sm font-medium transition",
      isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100",
    ].join(" ");

  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <div className="font-bold text-slate-900">PANO</div>

        <nav className="flex gap-2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/todos" className={linkClass}>
            Todos
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
