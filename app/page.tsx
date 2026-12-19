import Link from "next/link";
import { LabsFooter, LabsHeader } from "./components/LabsShell";
import LabsFilterGrid from "./components/LabsFilterGrid";

export default function LabsHomePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      <LabsHeader />

      <main className="flex-1">
        {/* ── Hero: Distinct R&D Lab & Interactive Playground ── */}
        <section className="labs-dots-bg border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#bef264]/35 bg-[#bef264]/10 px-3.5 py-1.5 mb-5">
                  <span className="h-2 w-2 rounded-full bg-[#bef264] animate-pulse" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#bef264]">
                    Grolow Labs · R&D Abierto
                  </span>
                </div>

                <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-3xl sm:text-5xl lg:text-[3.5rem] text-white">
                  Experimentos, demos,{" "}
                  <span className="text-[#bef264]">juegos web</span> y{" "}
                  <span className="text-[#06e0da]">herramientas gratis.</span>
                </h1>

                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                  El patio de pruebas público de Grolow Studio. Aquí publicamos prototipos jugables en el navegador, herramientas open-source como OpenWally y utilidades gratuitas para probar ideas reales sin fricción.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    href="/games/simulation"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 rounded-xl bg-[#bef264] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors"
                  >
                    <span>Jugar Simulación</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/games"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 rounded-xl border border-white/15 bg-[#141519] text-white text-sm font-semibold hover:border-[#06e0da] hover:text-[#06e0da] transition-colors"
                  >
                    <span>Explorar juegos</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Featured Playable Release Card */}
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl border border-[#bef264]/35 bg-[#111217] p-5 sm:p-7 shadow-[0_24px_80px_-20px_rgba(190,242,100,0.16)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-xs font-bold text-[#bef264]">
                      ● DESTACADO · GAME-01
                    </span>
                    <span className="rounded-full bg-[#bef264] text-[#09090b] px-3 py-1 text-[11px] font-extrabold">
                      Jugable en navegador
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    Simulación
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-300 mb-6">
                    Exportación WebGL 2 desde Godot 4.7.2 con carga por streaming en 3 bloques para jugarse directo desde <span className="font-mono text-[#06e0da] break-all">labs.grolow.com/games/simulation</span>.
                  </p>

                  <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/8 bg-[#090a0d] p-4 text-xs mb-6">
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-zinc-500 mb-0.5">
                        Motor
                      </dt>
                      <dd className="font-semibold text-white">Godot 4.7.2</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-zinc-500 mb-0.5">
                        Streaming
                      </dt>
                      <dd className="font-semibold text-white">~156 MB</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-zinc-500 mb-0.5">
                        Dispositivo
                      </dt>
                      <dd className="font-semibold text-white">Escritorio</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-zinc-500 mb-0.5">
                        Acceso
                      </dt>
                      <dd className="font-semibold text-[#bef264]">Gratis · Web</dd>
                    </div>
                  </dl>

                  <Link
                    href="/games/simulation"
                    className="w-full inline-flex items-center justify-center min-h-11 py-3 px-5 rounded-xl bg-[#06e0da] text-[#09090b] text-xs sm:text-sm font-extrabold hover:bg-white transition-colors"
                  >
                    Abrir reproductor WebGL 2 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Filterable Catalog ── */}
        <section id="experimentos" className="py-16 sm:py-20 lg:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#06e0da] mb-2.5">
                Índice del laboratorio
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                Todo lo que estamos probando y liberando
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                Filtra entre videojuegos web, herramientas open-source y demos interactivas.
              </p>
            </div>

            <LabsFilterGrid />
          </div>
        </section>

        {/* ── Bridge Card to Grolow Studio ── */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#06e0da]/30 bg-gradient-to-br from-[#0e191d] via-[#0d1218] to-[#111317] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#06e0da]">
                  Grolow Studio
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-2">
                  ¿Buscas construir un SaaS, app, herramienta o juego a medida?
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Los experimentos nacen aquí en Labs. Los productos completos para empresas y fundadores los construimos en{" "}
                  <span className="text-white font-semibold">studio.grolow.com</span>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="https://studio.grolow.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl bg-[#06e0da] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors"
                >
                  Ir a Grolow Studio ↗
                </a>
                <a
                  href="https://www.grolow.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-xl border border-white/15 bg-black/30 text-white text-sm font-semibold hover:border-white/40 transition-colors"
                >
                  grolow.com ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LabsFooter />
    </div>
  );
}
