"use client";

import { useRef, useState } from "react";

export default function SimulationPlayer() {
  const [started, setStarted] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const frameWrapRef = useRef<HTMLDivElement>(null);

  function handleFullscreen() {
    const el = frameWrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  }

  function handleReload() {
    setStarted(true);
    setReloadKey((k) => k + 1);
  }

  return (
    <div className="space-y-4">
      {/* Mobile / Small-Screen Advisory Banner */}
      <div className="md:hidden rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
        <strong className="font-bold text-amber-300">Aviso para móvil:</strong>{" "}
        Esta build WebGL 2 está pensada para <strong>ordenador</strong> (ratón + teclado y ~156 MB de RAM/datos). En teléfonos puede no cargar por memoria de texturas.
      </div>

      {/* Responsive Toolbar */}
      <div className="rounded-xl border border-white/10 bg-[#121318] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`h-2.5 w-2.5 rounded-full shrink-0 ${
              started ? "bg-[#bef264]" : "bg-[#06e0da]"
            }`}
          />
          <span className="font-mono text-xs text-zinc-200 truncate">
            {started ? "Motor Godot 4.7.2 en ejecución" : "Listo para cargar · ~156 MB (3 bloques)"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {started && (
            <>
              <button
                type="button"
                onClick={handleReload}
                className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-bold border border-white/15 bg-[#181a20] text-zinc-200 hover:border-[#06e0da] hover:text-[#06e0da] transition-colors cursor-pointer"
              >
                Reiniciar
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-bold bg-[#06e0da] text-[#09090b] hover:bg-white transition-colors cursor-pointer"
              >
                Pantalla completa
              </button>
            </>
          )}
          <a
            href="/games/simulation/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none text-center px-3.5 py-2 rounded-lg text-xs font-bold border border-white/15 bg-[#181a20] text-zinc-200 hover:border-[#bef264] hover:text-[#bef264] transition-colors"
          >
            Abrir ventana sola ↗
          </a>
        </div>
      </div>

      {/* Viewport Container: fluid auto-height before start (never clips on mobile!), 16:9 once playing */}
      <div
        ref={frameWrapRef}
        className={`relative w-full rounded-2xl border border-white/15 bg-black overflow-hidden ${
          started ? "aspect-video min-h-[260px] sm:min-h-[460px]" : ""
        }`}
      >
        {!started ? (
          <div className="px-5 py-10 sm:px-10 sm:py-16 lg:py-24 flex flex-col items-center justify-center text-center bg-[radial-gradient(65%_60%_at_50%_40%,rgba(190,242,100,0.12),rgba(6,224,218,0.06)_50%,transparent_80%)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bef264]/35 bg-[#bef264]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#bef264] mb-4">
              GAME-01 · Godot 4.7.2 · WebGL 2
            </span>

            <h2 className="font-display font-black uppercase text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-3">
              Simulación
            </h2>

            <p className="max-w-lg text-sm sm:text-base text-zinc-300 leading-relaxed mb-7">
              Al iniciar se descargará el motor WebAssembly (38 MB) y los datos del mundo en 3 partes verificadas (118 MB en total) directamente en tu navegador.
            </p>

            <button
              type="button"
              onClick={() => setStarted(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-12 px-7 py-3.5 rounded-xl bg-[#bef264] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors cursor-pointer"
            >
              Cargar y jugar (~156 MB) →
            </button>

            <p className="mt-4 font-mono text-[11px] text-zinc-400">
              Ordenador recomendado · Chrome, Edge o Firefox con aceleración WebGL 2
            </p>
          </div>
        ) : (
          <iframe
            key={reloadKey}
            src="/games/simulation/index.html"
            title="Simulación — Grolow Labs"
            allow="autoplay; fullscreen; gamepad; pointer-lock"
            allowFullScreen
            className="w-full h-full border-0 bg-black block"
          />
        )}
      </div>
    </div>
  );
}
