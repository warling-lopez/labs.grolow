import Link from "next/link";
import Brand from "./Brand";

export function LabsHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-baseline gap-2 text-white hover:opacity-90 transition-opacity"
        >
          <Brand className="text-xl tracking-normal" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#bef264]">
            Labs
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7 text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
          <Link href="/" className="hover:text-[#06e0da] transition-colors">
            Inicio
          </Link>
          <Link href="/games" className="hover:text-[#bef264] transition-colors">
            Juegos
          </Link>
          <Link href="/#experimentos" className="hidden sm:inline hover:text-[#06e0da] transition-colors">
            Experimentos
          </Link>
          <a
            href="https://studio.grolow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline text-[#06e0da] hover:text-white transition-colors"
          >
            Studio ↗
          </a>
        </nav>

        <Link
          href="/games/simulation"
          className="inline-flex items-center rounded-full bg-[#bef264] text-black text-[11px] font-extrabold uppercase tracking-wider px-4 min-h-9 hover:bg-white transition-colors whitespace-nowrap"
        >
          Jugar Simulación
        </Link>
      </div>
    </header>
  );
}

export function LabsFooter() {
  return (
    <footer className="bg-black text-white border-t border-white/10 overflow-hidden">
      <div className="wordmark-glow border-b border-white/10 py-6 md:py-9 overflow-hidden">
        <p className="font-brand text-center text-[18vw] leading-[0.82] tracking-tight text-white/90 select-none">
          Grolow
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#bef264] mb-3">
            Grolow Labs
          </p>
          <p className="text-sm text-white/70 leading-relaxed max-w-xs">
            Experimentos públicos, demos interactivas, juegos en el navegador y herramientas gratuitas de Grolow Studio.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
            Explorar
          </h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-[#06e0da]">
                Portada Labs
              </Link>
            </li>
            <li>
              <Link href="/games" className="hover:text-[#bef264]">
                Lista de juegos
              </Link>
            </li>
            <li>
              <Link href="/games/simulation" className="hover:text-[#bef264]">
                Jugar Simulación
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
            Ecosistema
          </h3>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>
              <a href="https://studio.grolow.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#06e0da]">
                studio.grolow.com ↗
              </a>
            </li>
            <li>
              <a href="https://www.grolow.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#06e0da]">
                grolow.com ↗
              </a>
            </li>
            <li>
              <a href="mailto:warling@grolow.com" className="hover:text-[#06e0da]">
                warling@grolow.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs uppercase tracking-wider text-white/50">
          <p>© {new Date().getFullYear()} <Brand /> Labs. Experimentos abiertos.</p>
          <p className="font-mono text-[10px]">Santo Domingo · RD</p>
        </div>
      </div>
    </footer>
  );
}
