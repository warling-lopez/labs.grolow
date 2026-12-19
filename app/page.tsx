import Link from "next/link";
import { LabsFooter, LabsHeader } from "./components/LabsShell";
import LabsFilterGrid from "./components/LabsFilterGrid";

export default function LabsHomePage() {
  return (
    <div className="min-h-screen bg-black text-[#eef3f2]">
      <LabsHeader />

      <main>
        {/* ── Hero ── */}
        <section className="home-dark border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#bef264] mb-6">
                  Grolow Labs · Experimentos, demos, juegos y herramientas gratis
                </p>

                <h1 className="font-h1 uppercase leading-[0.86] tracking-tight text-[clamp(3.6rem,9.5vw,7.4rem)]">
                  <span className="block text-white hero-line">
                    <span className="inline-block hero-line__inner" style={{ ["--line" as string]: 0 }}>
                      Probamos ideas
                    </span>
                  </span>
                  <span className="block text-[#bef264] hero-line">
                    <span className="inline-block hero-line__inner" style={{ ["--line" as string]: 1 }}>
                      en público.
                    </span>
                  </span>
                  <span className="block text-[#06e0da] hero-line">
                    <span className="inline-block hero-line__inner" style={{ ["--line" as string]: 2 }}>
                      Juega y úsalas.
                      <span className="hero-caret" aria-hidden="true" />
                    </span>
                  </span>
                </h1>

                <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-[#eef3f2]/75">
                  Es el laboratorio abierto de Grolow Studio. Aquí soltamos prototipos interactivos, videojuegos en el navegador, demos funcionales y utilidades gratuitas antes o fuera de los proyectos comerciales.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/games/simulation"
                    className="inline-flex items-center justify-center min-h-12 px-6 py-4 bg-[#bef264] text-black text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] hover:bg-white transition-colors"
                  >
                    Jugar Simulación →
                  </Link>
                  <Link
                    href="/games"
                    className="inline-flex items-center justify-center min-h-12 px-6 py-4 border border-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:border-[#06e0da] hover:text-[#06e0da] transition-colors"
                  >
                    Ver lista de juegos
                  </Link>
                </div>
              </div>

              {/* Featured playable highlight */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#bef264]/45 bg-[#0b1111] p-8 relative overflow-hidden">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#bef264]">
                      ● Destacado en Labs
                    </span>
                    <span className="rounded-full bg-[#bef264] text-black px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                      Jugable
                    </span>
                  </div>

                  <h2 className="font-display text-4xl font-black uppercase tracking-tight text-white mb-3">
                    Simulación
                  </h2>
                  <p className="text-sm leading-relaxed text-[#eef3f2]/75 mb-6">
                    Export web en Godot 4.7.2 (WebGL 2). Optimizado en partes para cargarse directo desde <span className="font-mono text-[#06e0da]">labs.grolow.com/games/simulation</span> sin instalar nada.
                  </p>

                  <dl className="grid grid-cols-2 gap-4 py-5 border-y border-white/10 text-xs mb-6">
                    <div>
                      <dt className="font-mono uppercase text-white/45 mb-1">Motor</dt>
                      <dd className="font-bold text-white">Godot 4.7.2</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-white/45 mb-1">Peso web</dt>
                      <dd className="font-bold text-white">~156 MB (stream)</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-white/45 mb-1">Plataforma</dt>
                      <dd className="font-bold text-white">Escritorio</dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase text-white/45 mb-1">Ruta</dt>
                      <dd className="font-mono text-[#06e0da]">/games/simulation</dd>
                    </div>
                  </dl>

                  <Link
                    href="/games/simulation"
                    className="w-full inline-flex items-center justify-center min-h-12 py-3.5 bg-[#06e0da] text-black text-xs font-extrabold uppercase tracking-[0.18em] hover:bg-white transition-colors"
                  >
                    Abrir reproductor →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Filterable Experiments & Free Tools ── */}
        <section id="experimentos" className="home-dark py-24 md:py-28 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="max-w-3xl mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#06e0da] mb-4">
                Catálogo abierto
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.98] text-[clamp(2rem,5vw,4rem)] text-white">
                Juegos, demos y herramientas
              </h2>
              <p className="mt-4 text-base md:text-lg text-[#eef3f2]/70">
                Todo lo que estamos experimentando y liberando desde Grolow Studio.
              </p>
            </div>

            <LabsFilterGrid />
          </div>
        </section>

        {/* ── Cream bridge to Studio ── */}
        <section className="home-cream py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#004643] mb-3">
                ¿Quieres un producto así para tu idea?
              </p>
              <h2 className="font-display font-black uppercase tracking-tight text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.98] text-[#0e1512]">
                Los experimentos nacen aquí. Los productos viven en Studio.
              </h2>
              <p className="mt-4 text-base text-[#0e1512]/75">
                Si buscas construir un SaaS, una herramienta interna, una aplicación o un videojuego a medida, hablemos en <span className="font-semibold text-[#004643]">studio.grolow.com</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://studio.grolow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-12 px-7 py-4 bg-[#004643] text-[#f6f1e2] text-xs font-extrabold uppercase tracking-[0.16em] hover:bg-[#002b29] transition-colors"
              >
                Ir a Grolow Studio ↗
              </a>
              <a
                href="https://www.grolow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-12 px-7 py-4 border border-[#0e1512]/25 text-[#0e1512] text-xs font-extrabold uppercase tracking-[0.16em] hover:border-[#004643] hover:text-[#004643] transition-colors"
              >
                Ver grolow.com ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <LabsFooter />
    </div>
  );
}
