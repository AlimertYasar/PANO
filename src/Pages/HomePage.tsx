import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-3xl border bg-white p-8">
        <h1 className="text-3xl font-bold text-slate-900">PANO</h1>
        <p className="mt-3 text-slate-700 leading-relaxed">
        PANO, React + TypeScript + Tailwind ile geliştirilmiş, 
        TODO benzeri bir görev takip uygulamasıdır.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/todos"
            className="rounded-xl bg-slate-900 px-4 py-2 text-white hover:opacity-90"
          >
            Todo Sayfasına Git
          </Link>
          <a
            href="https://www.netlify.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-slate-100 px-4 py-2 text-slate-900 hover:bg-slate-200"
          >
            Netlify (bilgi)
          </a>
        </div>
      </div>
    </div>
  );
}
