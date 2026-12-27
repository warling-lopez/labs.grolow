import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LabsFooter, LabsHeader } from "../components/LabsShell";
import { GAMES } from "../lib/catalog";

export const metadata: Metadata = {
  title: "Juegos",
  description:
    "Catálogo de videojuegos web, prototipos jugables y experiencias interactivas en Grolow Labs.",
};

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      <LabsHeader />

      <main className="flex-1 py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#06e0da] hover:text-white mb-4"
            >
              <span>←</span>
              <span>Volver a Grolow Labs</span>
            </Link>

            <h1 className="font-display font-extrabold tracking-tight text-3xl sm:text-5xl text-white">
              Juegos en <span className="text-[#06e0da]">Grolow Labs</span>
            </h1>
            <p className="mt-4 text-sm sm:text-lg leading-relaxed text-zinc-300">
              Prototipos y experiencias interactivas creadas por nuestro estudio para jugarse
              directo desde el navegador, sin descargas ni instaladores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {GAMES.map((game) => {
              const playable = game.status === "playable";
              return (
                <article
                  key={game.slug}
                  className={`rounded-2xl border overflow-hidden ${
                    game.image ? "md:col-span-2 lg:grid lg:grid-cols-2" : ""
                  } ${
                    playable ? "border-[#06e0da]/40 bg-[#121318]" : "border-white/10 bg-[#0d0e12]"
                  }`}
                >
                  {game.image && (
                    <Link
                      href={game.href ?? "/games"}
                      className="relative block aspect-video lg:aspect-auto"
                    >
                      <Image
                        src={game.image}
                        alt={`Captura de ${game.title}`}
                        fill
                        preload
                        sizes="(min-width: 1024px) 608px, 100vw"
                        className="object-cover"
                      />
                    </Link>
                  )}
                  <div className="flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-xs text-[#06e0da]">
                          {game.code} · {game.engine}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                            playable
                              ? "bg-[#06e0da] text-[#09090b]"
                              : "border border-white/15 text-zinc-400"
                          }`}
                        >
                          {game.statusLabel}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                        {game.title}
                      </h2>
                      <p className="text-sm font-semibold text-zinc-100 mb-2.5">{game.tagline}</p>
                      <p className="text-sm leading-relaxed text-zinc-300 mb-6">
                        {game.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {game.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="font-mono text-xs text-zinc-400">
                        <span>{game.platform}</span>
                        {game.size ? <span> · {game.size}</span> : null}
                      </div>

                      {game.href ? (
                        <Link
                          href={game.href}
                          className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-xl bg-[#06e0da] text-[#09090b] text-xs font-extrabold uppercase tracking-wider hover:bg-white transition-colors"
                        >
                          Jugar ahora →
                        </Link>
                      ) : (
                        <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                          Próximamente
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <LabsFooter />
    </div>
  );
}
