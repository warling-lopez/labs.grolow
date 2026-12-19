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
      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/12 bg-[#0b1111] px-4 py-3">
        <div className="flex items-center gap-3">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              started ? "bg-[#bef264]" : "bg-[#06e0da]"
            }`}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
            {started ? "Instancia WebGL 2 activa" : "Listo para iniciar · ~156 MB"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {started && (
            <>
              <button
                type="button"
                onClick={handleReload}
                className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/80 hover:border-[#06e0da] hover:text-[#06e0da] transition-colors cursor-pointer"
              >
                Reiniciar
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#06e0da] text-black hover:bg-white transition-colors cursor-pointer"
              >
                Pantalla completa
              </button>
            </>
          )}
          <a
            href="/games/simulation/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/80 hover:border-[#bef264] hover:text-[#bef264] transition-colors"
          >
            Abrir pestaña ↗
          </a>
        </div>
      </div>

      <div
        ref={frameWrapRef}
        className="relative w-full aspect-video min-h-[420px] bg-black border border-white/15 overflow-hidden"
      >
        {!started ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(60%_55%_at_50%_45%,rgba(190,242,100,0.10),rgba(6,224,218,0.06)_45%,transparent_75%)]">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#bef264] mb-4">
              Godot 4.7.2 · WebGL 2 · Escritorio
            </span>
            <h2 className="font-h1 uppercase text-[clamp(3rem,8vw,6rem)] leading-[0.88] text-white mb-4">
              Simulación
            </h2>
            <p className="max-w-md text-sm md:text-base text-[#eef3f2]/75 leading-relaxed mb-8">
              Al pulsar el botón se descargará el motor (38 MB) y los datos del mundo en 3 partes (118 MB en total) directamente en tu navegador.
            </p>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="inline-flex items-center justify-center min-h-14 px-8 py-4 bg-[#bef264] text-black text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer"
            >
              Cargar y jugar (~156 MB) →
            </button>
            <p className="mt-5 font-mono text-[11px] text-white/50">
              Recomendado en ordenador con Chrome, Edge o Firefox actualizados.
            </p>
          </div>
        ) : (
          <iframe
            key={reloadKey}
            src="/games/simulation/index.html"
            title="Simulación — Grolow Labs"
            allow="autoplay; fullscreen; gamepad; pointer-lock"
            allowFullScreen
            className="w-full h-full border-0 bg-black"
          />
        )}
      </div>
    </div>
  );
}
