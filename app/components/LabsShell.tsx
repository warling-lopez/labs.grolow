"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";

export function LabsHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isTao = pathname?.startsWith("/games/tao");
  const isGames = pathname?.startsWith("/games") && !isTao;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-w-0 text-white hover:opacity-90 transition-opacity"
        >
          <img
            src="/brand/grolow-mark.png"
            alt="Grolow"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full shrink-0"
          />
          <div className="flex items-baseline gap-1.5 truncate">
            <Brand className="text-lg sm:text-xl leading-none" />
            <span className="rounded-md bg-[#bef264]/15 border border-[#bef264]/40 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#bef264]">
              Labs
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-zinc-300">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === "/" ? "text-[#bef264]" : "hover:text-white"
            }`}
          >
            Experimentos
          </Link>
          <Link
            href="/games"
            className={`transition-colors ${
              isGames ? "text-[#bef264]" : "hover:text-white"
            }`}
          >
            Juegos
          </Link>
          <Link
            href="/games/tao"
            className={`transition-colors ${
              isTao ? "text-[#bef264]" : "hover:text-white"
            }`}
          >
            Libro del Tao
          </Link>
          <a
            href="https://github.com/warling-lopez/OpenWally"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#06e0da] transition-colors"
          >
            OpenWally ↗
          </a>
          <a
            href="https://studio.grolow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#06e0da] hover:text-white transition-colors"
          >
            Grolow Studio ↗
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/games/simulation"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#bef264] text-[#09090b] text-xs font-extrabold px-4 min-h-10 hover:bg-white transition-colors whitespace-nowrap"
          >
            Jugar Simulación
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-[#141519] text-white cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#101115] px-4 sm:px-6 py-4 space-y-1 shadow-2xl">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center min-h-11 px-3 rounded-lg text-sm font-semibold text-zinc-100 hover:bg-white/5"
          >
            Portada Labs
          </Link>
          <Link
            href="/games"
            onClick={() => setMenuOpen(false)}
            className="flex items-center min-h-11 px-3 rounded-lg text-sm font-semibold text-zinc-100 hover:bg-white/5"
          >
            Lista de juegos
          </Link>
          <Link
            href="/games/tao"
            onClick={() => setMenuOpen(false)}
            className="flex items-center min-h-11 px-3 rounded-lg text-sm font-semibold text-zinc-100 hover:bg-white/5"
          >
            Libro del Tao · Multijugador
          </Link>
          <a
            href="https://github.com/warling-lopez/OpenWally"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between min-h-11 px-3 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5"
          >
            <span>OpenWally (GitHub)</span>
            <span>↗</span>
          </a>
          <a
            href="https://studio.grolow.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between min-h-11 px-3 rounded-lg text-sm font-semibold text-[#06e0da] hover:bg-white/5"
          >
            <span>Grolow Studio</span>
            <span>↗</span>
          </a>
          <div className="pt-2">
            <Link
              href="/games/simulation"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center min-h-11 rounded-lg bg-[#bef264] text-[#09090b] text-sm font-extrabold"
            >
              Jugar Simulación →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function LabsFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#060608] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/brand/grolow-mark.png"
                alt="Grolow"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full shrink-0"
              />
              <div className="flex items-baseline gap-1.5">
                <Brand className="text-lg text-white" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#bef264]">
                  Labs
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md">
              El playground experimental de Grolow Studio: videojuegos jugables en el navegador, herramientas open-source, demos interactivas y utilidades gratuitas.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 mb-3">
              Rutas en Labs
            </h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-[#bef264] transition-colors">
                  Experimentos
                </Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-[#bef264] transition-colors">
                  Catálogo de juegos
                </Link>
              </li>
              <li>
                <Link href="/games/simulation" className="hover:text-[#bef264] transition-colors">
                  Simulación (WebGL 2)
                </Link>
              </li>
              <li>
                <Link href="/games/tao" className="hover:text-[#bef264] transition-colors">
                  El Libro del Tao (multijugador)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 mb-3">
              Ecosistema
            </h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href="https://studio.grolow.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06e0da] transition-colors"
                >
                  studio.grolow.com ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.grolow.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06e0da] transition-colors"
                >
                  grolow.com ↗
                </a>
              </li>
              <li>
                <a
                  href="mailto:warling@grolow.com"
                  className="hover:text-white transition-colors"
                >
                  warling@grolow.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Grolow Labs · Experimentos abiertos.</p>
          <p className="font-mono text-[11px]">Santo Domingo · RD</p>
        </div>
      </div>
    </footer>
  );
}
