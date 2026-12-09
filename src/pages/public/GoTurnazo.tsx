import { useEffect } from "react";
import { useParams } from "react-router-dom";

// La liga y los torneos de Off-Side ahora se ven en Turnazo. Las páginas públicas de esta app
// mandan directo a la página nueva; el panel de /admin sigue andando.
const BASE = "https://turnazo.pages.dev/c/offside";
const NEW_PATHS: Record<string, string> = { "super-liga-off-side": "/torneo/super-liga" };

export function GoTurnazo() {
  const { slug } = useParams<{ slug?: string }>();
  const url = BASE + ((slug && NEW_PATHS[slug]) || "");
  useEffect(() => { window.location.replace(url); }, [url]);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold">La liga se mudó</h1>
      <p className="max-w-sm text-zinc-400">Ahora los partidos, los resultados, la tabla y el ranking están en la página nueva. Te llevamos en un segundo.</p>
      <a href={url} className="rounded-lg bg-white px-5 py-3 font-semibold text-black">Ir a la página nueva</a>
    </main>
  );
}
