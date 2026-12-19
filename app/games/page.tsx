import type { Metadata } from "next";
import Link from "next/link";
import { LabsFooter, LabsHeader } from "../components/LabsShell";
import { GAMES } from "../lib/catalog";

export const metadata: Metadata = {
  title: "Juegos",
  description:
    "Lista de juegos web, prototipos jugables y experimentos interactivos publicados en Grolow Labs.",
};

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-black text-[#eef3f2]">
      <LabsHeader />

      <main className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mb-14">
            <Link
              href="/"
              className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#06e0da] hover:text-white mb-6"
            >
              ← Volver a Labs
            </Link>
            <h1 className="font-h1 uppercase leading-[0.88] tracking-tight text-[clamp(3.2rem,8vw,6.4rem)] text-white">
              Juegos en <span className="text-[#bef264]">Grolow Labs</span>
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#eef3f2]/75">
              Experiencias y prototipos construidos en el estudio, listos para probarse directo en el navegador sin descargas ni instaladores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {GAMES.map((game) => (
              <article
                key={game.slug}
                className={`rounded-xl border p-8 flex flex-col justify-between ${
                  game.status === "playable"
                    ? "border-[#bef264]/45 bg-[#0b1111]"
                    : "border-white/12 bg-[#070a0a] opacity-85"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06e0da]">
                      {game.engine}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                        game.status === "playable"
                          ? "bg-[#bef264] text-black"
                          : "border border-white/20 text-white/60"
                      }`}
                    >
                      {game.statusLabel}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-white mb-3">
                    {game.title}
                  </h2>
                  <p className="text-sm font-semibold text-[#eef3f2]/90 mb-3">
                    {game.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-[#eef3f2]/70 mb-6">
                    {game.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-white/15 text-white/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="font-mono text-[11px] text-white/50">
                    <span>{game.platform}</span>
                    {game.size ? <span> · {game.size}</span> : null}
                  </div>
                  {game.href ? (
                    <Link
                      href={game.href}
                      className="inline-flex items-center justify-center px-5 py-3 bg-[#bef264] text-black text-xs font-extrabold uppercase tracking-[0.16em] hover:bg-white transition-colors"
                    >
                      Jugar ahora →
                    </Link>
                  ) : (
                    <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                      Próximamente
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <LabsFooter />
    </div>
  );
}
