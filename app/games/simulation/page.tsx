import type { Metadata } from "next";
import Link from "next/link";
import { LabsFooter, LabsHeader } from "../../components/LabsShell";
import SimulationPlayer from "../../components/SimulationPlayer";

export const metadata: Metadata = {
  title: "Simulación",
  description:
    "Juega Simulación directamente en el navegador. Versión web exportada desde Godot 4.7.2 (WebGL 2) en Grolow Labs.",
};

export default function SimulationPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      <LabsHeader />

      <main className="flex-1 py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header & Breadcrumbs */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400 mb-3"
              >
                <Link href="/" className="hover:text-[#06e0da]">
                  Labs
                </Link>
                <span className="text-zinc-600">/</span>
                <Link href="/games" className="hover:text-[#bef264]">
                  Juegos
                </Link>
                <span className="text-zinc-600">/</span>
                <span className="text-[#bef264] font-semibold">Simulación</span>
              </nav>

              <h1 className="font-display font-extrabold tracking-tight text-3xl sm:text-5xl text-white">
                Simulación
              </h1>
              <p className="mt-2 text-sm sm:text-base text-zinc-300 max-w-2xl">
                Versión web de escritorio exportada con Godot 4.7.2 (WebGL 2). Una vez cargado el mundo, haz clic dentro del juego para capturar el puntero del ratón.
              </p>
            </div>

            <Link
              href="/games"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-white/15 bg-[#141519] text-xs font-bold text-zinc-200 hover:border-[#06e0da] hover:text-[#06e0da] transition-colors shrink-0"
            >
              ← Todos los juegos
            </Link>
          </div>

          {/* Responsive Game Player */}
          <SimulationPlayer />

          {/* Technical Notes & Known Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-2">
            <section className="rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#06e0da] mb-3.5">
                Controles y especificaciones
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                <li>
                  • Optimizado para <strong className="text-white">ordenador</strong> con teclado y ratón.
                </li>
                <li>
                  • Haz clic en el área del juego al terminar la carga para activar la cámara con el ratón (`Esc` libera el cursor).
                </li>
                <li>
                  • Exportado sin hilos (compatible con cualquier navegador moderno sin cabeceras especiales).
                </li>
                <li>
                  • Tamaño total: ~156 MB (motor 38 MB + paquete de datos en 3 partes de 39.5 MiB).
                </li>
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#bef264] mb-3.5">
                Notas de esta versión experimental
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                <li>
                  • Las texturas no llevan compresión móvil ETC2/ASTC, por lo que en teléfonos o tablets con poca memoria puede no iniciar.
                </li>
                <li>
                  • En el renderizador WebGL 2 algunos pinos y árboles pueden mostrarse oscuros (pendiente de ajuste de shader).
                </li>
                <li>
                  • Sin servidor local de voz IA, los diálogos se leen directamente en pantalla («Guion sin conexión»).
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <LabsFooter />
    </div>
  );
}
