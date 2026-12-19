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
    <div className="min-h-screen bg-black text-[#eef3f2]">
      <LabsHeader />

      <main className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] mb-4">
                <Link href="/" className="text-white/55 hover:text-[#06e0da]">
                  Labs
                </Link>
                <span className="text-white/30">/</span>
                <Link href="/games" className="text-white/55 hover:text-[#bef264]">
                  Juegos
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-[#bef264]">Simulación</span>
              </div>

              <h1 className="font-h1 uppercase leading-[0.88] tracking-tight text-[clamp(3rem,7vw,5.4rem)] text-white">
                Simulación
              </h1>
              <p className="mt-3 text-sm md:text-base text-[#eef3f2]/70 max-w-2xl">
                Versión web (escritorio) exportada con Godot 4.7.2 (renderizador Compatibility / WebGL 2). Haz clic dentro de la ventana del juego una vez cargado para capturar el ratón.
              </p>
            </div>

            <Link
              href="/games"
              className="inline-flex items-center self-start md:self-auto px-5 py-3 border border-white/20 text-xs font-bold uppercase tracking-[0.16em] text-white/80 hover:border-[#06e0da] hover:text-[#06e0da] transition-colors"
            >
              ← Todos los juegos
            </Link>
          </div>

          <SimulationPlayer />

          {/* Info & Known limitations from LEEME.txt */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <section className="rounded-xl border border-white/12 bg-[#0b1111] p-7">
              <h2 className="font-display text-lg font-extrabold uppercase tracking-wide text-[#06e0da] mb-4">
                Cómo jugar y detalles técnicos
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#eef3f2]/75">
                <li>• Diseñado para <strong className="text-white">ordenador</strong> (ratón y teclado).</li>
                <li>• Haz clic dentro del canvas del juego al iniciar para capturar el ratón.</li>
                <li>• Exportado sin hilos (no requiere cabeceras COOP/COEP especiales).</li>
                <li>• Peso total: ~156 MB (motor 38 MB + paquete de mundo dividido en 3 partes de 39 MB).</li>
              </ul>
            </section>

            <section className="rounded-xl border border-white/12 bg-[#0b1111] p-7">
              <h2 className="font-display text-lg font-extrabold uppercase tracking-wide text-[#bef264] mb-4">
                Limitaciones conocidas (versión web)
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[#eef3f2]/75">
                <li>• Las texturas van sin compresión ETC2/ASTC, por lo que en móviles puede no cargar o ir lento.</li>
                <li>• En el renderizador web algunos pinos y árboles pueden verse negros (pendiente de corrección).</li>
                <li>• Las voces con IA requieren un servidor local; en la web los diálogos aparecen en pantalla («Guion sin conexión»).</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <LabsFooter />
    </div>
  );
}
