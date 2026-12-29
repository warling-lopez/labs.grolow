import type { Metadata } from "next";
import Image from "next/image";
import { LabsFooter, LabsHeader } from "../../components/LabsShell";
import TaoGallery from "../../components/TaoGallery";
import TaoInvite, { TAO_GAME_URL } from "../../components/TaoInvite";

const description =
  "Duelos privados y cooperativo de 2 a 4 jugadores en el navegador. Crea una sala, comparte el enlace y pelea en la Isla del Loto.";

export const metadata: Metadata = {
  title: "El Libro del Tao: La Isla",
  description,
  alternates: { canonical: "/games/tao" },
  openGraph: {
    title: "El Libro del Tao: La Isla",
    description,
    url: "/games/tao",
    images: [{ url: "/games/tao/fotos/compartir.jpg", width: 1200, height: 630 }],
  },
};

const MODES = [
  {
    title: "Duelo privado",
    players: "2 a 4 jugadores",
    text: "Dos juegan uno contra uno, tres pelean todos contra todos y cuatro se reparten en dos equipos. Cada uno pelea con el nivel, los puntos y el equipo que consiguió en la isla.",
  },
  {
    title: "Cooperativo",
    players: "2 a 4 jugadores",
    text: "Cuatro oleadas de enemigos, cada vez más grandes según cuántos sean, y al final los jefes.",
  },
  {
    title: "Aventura",
    players: "1 jugador",
    text: "Una isla abierta con historia, misiones, mazmorras con guardián y cofre, eventos a cada hora en punto, día y noche, y títulos ocultos por descubrir.",
  },
  {
    title: "Desafío rápido",
    players: "1 jugador",
    text: "Cinco mundos distintos, con sus oleadas y su jefe.",
  },
];

const STEPS = [
  "Abre el juego, elige tu clase y pon tu nombre. Después entra en Duelo privado o Cooperativo y elige el mundo.",
  "Pulsa Crear sala y después Copiar invitación. Manda el enlace a tus amigos.",
  "Cuando aparezcan todos en la lista, el anfitrión inicia el combate.",
];

const CONTROLS = [
  ["Moverse", "WASD o flechas"],
  ["Combo", "F o clic izquierdo"],
  ["Técnica 1", "1 o J"],
  ["Técnica 2 y sustitución", "2, K o clic derecho"],
  ["Definitiva en armonía", "3 o Q"],
  ["Impulso", "Mayús o E"],
  ["Salto doble", "Espacio dos veces"],
  ["Cambiar objetivo", "Tab"],
  ["Abrir la bolsa", "B"],
  ["Hablar, abrir cofres y encender sellos", "G"],
  ["Beber una calabaza", "H"],
  ["Ver las misiones", "N"],
  ["Cámara libre", "P"],
  ["Liberar el cursor", "Esc"],
];

export default function TaoPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col">
      <LabsHeader />

      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-white/10">
          <Image
            src="/games/tao/jugar/arte/isla.jpg"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover object-top opacity-50"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#09090b]/55 via-[#09090b]/85 to-[#09090b]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14 sm:pb-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <h1 className="font-display font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-6xl text-white">
                  El Libro del Tao: <span className="text-[#06e0da] whitespace-nowrap">La Isla</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-200">
                  Crea una sala, comparte el enlace y pelea con tus amigos. De 2 a 4 jugadores, sin instalar nada.
                </p>
              </div>
              <a
                href={TAO_GAME_URL}
                target="_blank"
                className="shrink-0 inline-flex w-full sm:w-auto items-center justify-center min-h-14 px-10 rounded-xl bg-[#06e0da] text-[#09090b] text-base font-extrabold hover:bg-white transition-colors"
              >
                Jugar ahora ↗
              </a>
            </div>

            <TaoGallery />

            <div className="mt-10 max-w-2xl rounded-2xl border border-white/15 bg-[#0b0c10]/85 p-5">
              <h2 className="text-sm font-bold text-white mb-3">¿Te invitaron a una sala?</h2>
              <TaoInvite />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14 sm:space-y-20">
          <section>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight mb-7">
              Cuatro formas de jugar
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MODES.map((m) => (
                <article key={m.title} className="labs-card rounded-2xl p-6">
                  <p className="font-mono text-xs text-[#06e0da] mb-2">{m.players}</p>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{m.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-300">{m.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-6">
                Cómo jugar con amigos
              </h2>
              <ol className="space-y-4">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex gap-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#06e0da]/15 border border-[#06e0da]/40 font-mono text-sm font-bold text-[#06e0da]">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-relaxed text-zinc-400">
                Los jugadores se conectan directamente entre sí, así que juega con gente que conozcas. El anfitrión debe mantener su pestaña abierta y a la vista. Algunas redes de oficina o escuela pueden bloquear la conexión.
              </p>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-6">
                Controles
              </h2>
              <dl className="rounded-2xl border border-white/10 bg-[#121318] divide-y divide-white/8">
                {CONTROLS.map(([action, keys]) => (
                  <div key={action} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                    <dt className="text-zinc-300">{action}</dt>
                    <dd className="font-mono text-xs text-white text-right">{keys}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Todos empiezan con estos mismos controles. En el juego, el menú Configuración deja cambiarlos, y también el volumen de cada sonido y el tamaño de los botones.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                También se juega en el teléfono, con sus propios botones. Desde el menú del juego puedes guardarlo en la pantalla de inicio y abrirlo sin las barras del navegador.
              </p>
            </div>
          </section>
        </div>
      </main>

      <LabsFooter />
    </div>
  );
}
