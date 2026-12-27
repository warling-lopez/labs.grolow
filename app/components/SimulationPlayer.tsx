"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LabsFooter, LabsHeader } from "./LabsShell";

export default function SimulationPlayer() {
  const [started, setStarted] = useState(false);
  const [immersive, setImmersive] = useState(false);
  const [hudOpen, setHudOpen] = useState(false);
  const [isNativeFs, setIsNativeFs] = useState(false);
  const [rotateDismissed, setRotateDismissed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onFsChange() {
      setIsNativeFs(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!immersive) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [immersive]);

  async function tryEnterNativeFullscreen() {
    const target = stageRef.current ?? document.documentElement;
    try {
      if (!document.fullscreenElement && target.requestFullscreen) {
        await target.requestFullscreen();
      }
    } catch {
      // iOS Safari lacks div Fullscreen API; fixed inset-0 100dvh still fills 100% of screen without nav/footer.
    }
    try {
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (mode: string) => Promise<void>;
      };
      if (orientation?.lock) {
        await orientation.lock("landscape");
      }
    } catch {
      // Ignore on browsers restricting orientation lock
    }
  }

  async function handleStartImmersive() {
    setStarted(true);
    setImmersive(true);
    setHudOpen(false);
    await tryEnterNativeFullscreen();
  }

  async function handleToggleNativeFs() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await tryEnterNativeFullscreen();
      }
    } catch {
      // Ignore
    }
    setHudOpen(false);
  }

  async function handleExitImmersive() {
    setImmersive(false);
    setHudOpen(false);
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore
    }
  }

  function handleReload() {
    setStarted(true);
    setReloadKey((k) => k + 1);
    setHudOpen(false);
  }

  const activeImmersive = started && immersive;

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      {/* Hide site navbar completely when playing in immersive mode */}
      {!activeImmersive && <LabsHeader />}

      <main className={activeImmersive ? "flex-1" : "flex-1 py-8 sm:py-12 lg:py-16"}>
        <div
          className={
            activeImmersive
              ? ""
              : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
          }
        >
          {/* Breadcrumbs & Page Title — completely hidden while playing */}
          {!activeImmersive && (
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
                  Versión web exportada con Godot 4.7.2 (WebGL 2). Al pulsar jugar entra directo a <strong>pantalla completa real sin barra de navegación ni bordes</strong>.
                </p>
              </div>

              <Link
                href="/games"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-white/15 bg-[#141519] text-xs font-bold text-zinc-200 hover:border-[#06e0da] hover:text-[#06e0da] transition-colors shrink-0"
              >
                ← Todos los juegos
              </Link>
            </div>
          )}

          <div className={activeImmersive ? "" : "space-y-4"}>
            {/* Mobile Advisory (only before entering immersive mode) */}
            {!activeImmersive && (
              <div className="md:hidden rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-200">
                <strong className="font-bold text-amber-300">Modo móvil a pantalla completa:</strong>{" "}
                Al iniciar se ocultará toda la web para aprovechar el 100% de tu pantalla. Ten presente que el juego pesa ~134 MB y está optimizado principalmente para ordenador.
              </div>
            )}

            {/* Windowed Toolbar (only shown if user exited immersive mode while game stays alive) */}
            {started && !activeImmersive && (
              <div className="rounded-xl border border-white/10 bg-[#121318] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#bef264]" />
                  <span className="font-mono text-xs text-zinc-200">
                    Juego en pausa/ventana · Vuelve a pantalla completa sin recargar
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleStartImmersive}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-extrabold bg-[#bef264] text-[#09090b] hover:bg-white transition-colors cursor-pointer"
                  >
                    Pantalla completa total ⛶
                  </button>
                  <button
                    type="button"
                    onClick={handleReload}
                    className="flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-bold border border-white/15 bg-[#181a20] text-zinc-200 hover:border-[#06e0da] cursor-pointer"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>
            )}

            {/* Persistent Game Stage (never unmounts iframe when toggling immersive <-> windowed!) */}
            <div
              ref={stageRef}
              className={
                activeImmersive
                  ? "fixed inset-0 z-[9999] w-screen h-[100dvh] bg-black overflow-hidden select-none"
                  : `relative w-full rounded-2xl border border-white/15 bg-black overflow-hidden ${
                      started ? "aspect-video min-h-[260px] sm:min-h-[460px]" : ""
                    }`
              }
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
                    Al pulsar jugar se quitará toda la navegación y bordes para ocupar el <strong>100% de tu pantalla</strong> mientras descarga el motor (38 MB) y el mundo (97 MB).
                  </p>

                  <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={handleStartImmersive}
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-12 px-7 py-3.5 rounded-xl bg-[#bef264] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors cursor-pointer"
                    >
                      Jugar a pantalla completa →
                    </button>
                    <a
                      href="/games/simulation/index.html?v=20261227a"
                      className="w-full sm:w-auto inline-flex items-center justify-center min-h-12 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 text-zinc-200 text-xs font-bold hover:border-white/35 transition-colors"
                    >
                      Abrir canvas directo
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <iframe
                    key={reloadKey}
                    src="/games/simulation/index.html?v=20261227a"
                    title="Simulación — Grolow Labs"
                    allow="autoplay; fullscreen; gamepad; pointer-lock"
                    allowFullScreen
                    className="w-full h-full border-0 bg-black block"
                  />

                  {/* Minimal Floating Corner Pill in Immersive Mode */}
                  {activeImmersive && (
                    <>
                      <div
                        className="fixed z-20"
                        style={{
                          top: "max(0.6rem, env(safe-area-inset-top))",
                          left: "max(0.6rem, env(safe-area-inset-left))",
                        }}
                      >
                        {!hudOpen ? (
                          <button
                            type="button"
                            onClick={() => setHudOpen(true)}
                            aria-label="Opciones del juego"
                            className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-white/15 bg-black/45 backdrop-blur-md text-xs font-mono text-white/75 hover:bg-black/85 hover:text-white active:scale-95 transition cursor-pointer shadow-md"
                          >
                            ☰
                          </button>
                        ) : (
                          <div className="rounded-2xl border border-white/20 bg-[#0b0c10]/95 backdrop-blur-xl p-2 shadow-2xl flex flex-wrap items-center gap-1.5 max-w-[calc(100vw-1.25rem)]">
                            <button
                              type="button"
                              onClick={handleExitImmersive}
                              className="px-3 py-2 rounded-xl bg-white/10 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
                            >
                              ← Salir
                            </button>
                            <button
                              type="button"
                              onClick={handleReload}
                              className="px-3 py-2 rounded-xl bg-white/10 text-xs font-bold text-zinc-200 hover:bg-white/20 cursor-pointer"
                            >
                              Reiniciar
                            </button>
                            <button
                              type="button"
                              onClick={handleToggleNativeFs}
                              className="px-3 py-2 rounded-xl bg-[#06e0da] text-xs font-extrabold text-[#09090b] hover:bg-white cursor-pointer"
                            >
                              {isNativeFs ? "Salir FS nativo" : "FS nativo"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setHudOpen(false)}
                              aria-label="Cerrar menú"
                              className="px-2.5 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-white cursor-pointer"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>

                      {!rotateDismissed && (
                        <div
                          className="sm:hidden portrait:flex hidden fixed inset-x-3 z-10 items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/75 backdrop-blur-md px-3.5 py-2 text-[11px] text-zinc-200"
                          style={{
                            bottom: "max(0.75rem, env(safe-area-inset-bottom))",
                          }}
                        >
                          <span>↻ Gira tu teléfono en horizontal para jugar mejor</span>
                          <button
                            type="button"
                            onClick={() => setRotateDismissed(true)}
                            className="font-mono text-zinc-400 px-1.5 py-0.5"
                            aria-label="Cerrar aviso"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Technical Notes — completely hidden while playing */}
          {!activeImmersive && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-2">
              <section className="rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#06e0da] mb-3.5">
                  Pantalla completa e interfaz limpia
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  <li>
                    • Al jugar desaparecen la barra superior, títulos y pie de página para cubrir el 100% de la pantalla (compatible con iOS Safari y Android).
                  </li>
                  <li>
                    • Toca el botón discreto <strong className="text-white">☰</strong> en la esquina superior izquierda si necesitas salir o reiniciar sin perder la partida.
                  </li>
                  <li>
                    • En ordenador, haz clic en el juego para capturar el ratón (<code className="text-zinc-200">Esc</code> libera el cursor).
                  </li>
                </ul>
              </section>

              <section className="rounded-2xl border border-white/10 bg-[#121318] p-5 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#bef264] mb-3.5">
                  Notas de esta versión experimental
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  <li>
                    • Incluye texturas comprimidas para móvil y controles táctiles. En teléfonos con poca memoria aún puede tardar en abrir o cerrarse.
                  </li>
                  <li>
                    • Versión 0.9: diez actos, creador de personaje y conversaciones con decisiones que cambian la historia.
                  </li>
                  <li>
                    • Las voces van grabadas dentro del juego y suenan sin servidor. Escribir tu propia respuesta con IA no está disponible en la web.
                  </li>
                </ul>
              </section>
            </div>
          )}
        </div>
      </main>

      {/* Hide footer completely when playing in immersive mode */}
      {!activeImmersive && <LabsFooter />}
    </div>
  );
}
