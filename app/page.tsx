import Image from "next/image";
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
              <div className="lg:col-span-6 min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#06e0da]/35 bg-[#06e0da]/10 px-3.5 py-1.5 mb-5">
                  <span className="h-2 w-2 rounded-full bg-[#06e0da] animate-pulse" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#06e0da]">
                    Grolow Labs · R&D Abierto
                  </span>
                </div>

                <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-3xl sm:text-5xl lg:text-[3.5rem] text-white">
                  Experimentos, demos,{" "}
                  <span className="text-[#06e0da]">juegos web</span> y{" "}
                  <span className="text-[#06e0da]">herramientas gratis.</span>
                </h1>

                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                  El patio de pruebas público de Grolow Studio. Aquí publicamos prototipos jugables en el navegador, herramientas open-source como OpenWally y utilidades gratuitas para probar ideas reales sin fricción.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    href="/games/tao"
                    className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3.5 rounded-xl bg-[#06e0da] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors"
                  >
                    <span>Jugar El Libro del Tao</span>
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

              {/* Right Column: Featured Game */}
              <div className="lg:col-span-6 min-w-0">
                <Link
                  href="/games/tao"
                  className="group block overflow-hidden rounded-2xl border border-[#06e0da]/35 bg-[#111217] shadow-[0_24px_80px_-20px_rgba(6,224,218,0.35)] hover:border-[#06e0da] transition-colors"
                >
                  <div className="relative aspect-video">
                    <Image
                      src="/games/tao/capturas/tres-contra-el-coloso.webp"
                      alt="Tres jugadores pelean contra el Guardián Acorazado de Jade"
                      fill
                      preload
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-1 pt-1">
                    {["invocadora", "rugido-oni", "isla-abierta"].map((shot) => (
                      <div key={shot} className="relative aspect-video">
                        <Image
                          src={`/games/tao/capturas/${shot}.webp`}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 200px, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="font-mono text-xs font-bold text-[#06e0da] mb-2">
                      Nuevo · Multijugador de 2 a 4
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                      El Libro del Tao: La Isla
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-300">
                      Duelos entre amigos o todos contra un jefe. Se juega gratis en el navegador.
                    </p>
                    <span className="mt-5 flex w-full items-center justify-center min-h-11 rounded-xl bg-[#06e0da] text-[#09090b] text-sm font-extrabold group-hover:bg-white transition-colors">
                      Ver y jugar →
                    </span>
                  </div>
                </Link>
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
